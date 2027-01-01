/**
 * =========================================================================
 * MOROCCAN MATE — FOOD (EAT) LISTINGS: OUARZAZATE
 * =========================================================================
 * MASTER TEMPLATE REFERENCE & ALLOWED ARRAY OPTIONS BIBLE
 * Canonical Bible File: src/listings/eat/template.eat.ts
 *
 * This file strictly adheres to the schema and values defined in template.eat.ts.
 * Any new option MUST first be added to the canonical Bible in template.eat.ts.
 *
 * ALLOWED OPTIONS BIBLE:
 * - id:                  'e-[city]-[id]' | 'eat-[city]-[slug]' (e.g., 'e-ouarzazate-1' or 'eat-ouarzazate-restaurant')
 * - lifestyle:           'lean' | 'balanced' | 'premium'
 * - groupTypes:          'solo' | 'couple' | 'family' | 'friends' | 'large-groups' | 'seniors' | 'business-friendly' | 'kids-friendly' | 'nature-lover'
 * - mealTypes:           'breakfast' | 'lunch' | 'dinner' | 'late-night' | 'snack' | 'brunch' | 'drinks' | 'afternoon-tea' | 'flexible'
 * - experienceTypes:     'street-food' | 'fine-dining' | 'casual' | 'cafes-tea' | 'hidden-gem' | 'rooftop' | 'traditional' | 'market-stall' | 'beach-club' | 'lounge' | 'romantic' | 'seafood' | 'bistro' | 'bakery'
 * - foodStyles:          'Moroccan' | 'Seafood' | 'Berber' | 'Tagine & Couscous' | 'French-Moroccan' | 'Italian' | 'Mediterranean' | 'Middle Eastern' | 'Cafe & Pastry' | 'Grill & BBQ' | 'Vegetarian/Vegan' | 'International'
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
 * - isTemporarilyHidden: boolean
 * - tags:                'moroccan' | 'halal' | 'vegetarian' | 'vegan' | 'gluten-free' | 'alcohol' | 'dry' | 'breakfast' | 'brunch' | 'lunch' | 'dinner' | 'late-night' | 'afternoon-tea' | 'drinks' | 'snack' | 'seafood' | 'street-food' | 'fine-dining' | 'traditional' | 'cafes-tea' | 'cafe-pastry' | 'coffee' | 'tea' | 'juice' | 'cocktails' | 'steakhouse' | 'grill' | 'rooftop' | 'terrace' | 'courtyard' | 'sunset-view' | 'live-music' | 'wifi' | 'ac' | 'medina' | 'beach' | 'delivery' | 'parking' | 'family' | 'family-friendly' | 'couple' | 'friends' | 'wheelchair-accessible' | 'step-free' | 'budget' | 'fine' | 'price-budget' | 'price-mid' | 'price-premium' | 'hidden-gem' | 'hole-in-wall' | 'local-favorite' | 'authentic' | 'ramadan-friendly'
 * =========================================================================
 */

import type { EatListing } from '../types';

export const ouarzazateEat: EatListing[] = [
  {
    id: 'e-ouarzazate-1',
    city: 'ouarzazate',

    // ── 1. QUIZ ──
    quiz: {
      lifestyle: 'premium',
      groupTypes: ['couple', 'family', 'kids-friendly', 'friends', 'seniors', 'large-groups'],
      mealTypes: ['lunch', 'dinner'],
      experienceTypes: ['fine-dining', 'traditional', 'hidden-gem', 'romantic'],
      foodStyles: ['Moroccan', 'French-Moroccan', 'Mediterranean', 'International'],
      cuisineTags: ['moroccan-traditional', 'international'],
      archetypeAffinity: ['luxury-curator', 'sensory-seeker', 'history-weaver', 'luxury', 'culture', 'first-timer'],
      vibeTags: ['romantic', 'intimate', 'courtyard', 'tranquil'],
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
      wheelchairAccessible: false,
      hasDelivery: false,
      hasParking: true,
      nearMedina: true,
      nearBeach: false,
      nearCenter: false,
      hasEnglishStaff: true,
      hasFrenchStaff: true,
      ramadanFriendly: 'special-ftour',
      closedDays: ['sunday'],
      seatingTypes: ['indoor', 'courtyard'],
      paymentMethods: ['cash', 'credit_card'],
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
        'sunset-view',
        'wifi',
        'ac',
        'medina',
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

    // ── 3. UI ──
    ui: {
      name: 'La Kasbah des Sables',
      neighborhood: 'Kasbah Taourirt',
      description:
        "An extraordinary gourmet destination located in Ouarzazate's historic Ait Kdif quarter beside Kasbah Taourirt. Built like an opulent desert palace, it features distinct dining salons, a central plunge pool, and intricate Amazigh craftsmanship.",
      customStory:
        'Tucked inside the historic Ait Kdif quarter beside Kasbah Taourirt, La Kasbah des Sables pairs lantern-lit plunge-pool courtyards with French-Moroccan culinary craft.',
      tip: 'Sit around the central pool in the evening. Note that it closes on Sundays and pauses between lunch (12:00–14:30) and dinner (19:00–00:00).',
      badge: 'splurge',
      bestDishes: [
        'Lamb Chops with Potato Purée',
        'Argan-Infused Lamb Tagine',
        'Pastilla with Almond Milk'
      ],
      pros: [
        'Atmospheric lantern-lit courtyard and plunge pool setting',
        'Polished, attentive multilingual service',
        'Wide mix of Moroccan classics, prime steaks, and wine'
      ],
      cons: [
        'Closed on Sundays and split lunch/dinner service hours',
        'Higher price point than central Ouarzazate eateries',
        'Surrounding residential streets are dimly lit at night'
      ],
      knowBeforeYouGo: [
        'Closed every Sunday; lunch runs 12:00–14:30 and dinner runs 19:00–00:00.',
        'Arrive by taxi at night as surrounding Ait Kdif lanes are residential.',
        'Credit cards are accepted.'
      ],
      viewType: 'courtyard',
      languagesSpoken: ['Arabic', 'French', 'English'],
      bestTimeToVisit: 'Evening from 19:00 for candlelit courtyard ambiance',
      averageWaitMinutes: 10,
      exactAddressAndCoordinates: {
        address: 'Ait Kdif, beside Kasbah Taourirt, Ouarzazate 45000, Morocco',
        lat: 30.9182,
        lng: -6.9012
      },
      googleRating: 4.5,
      googleReviewCount: 497,
      tripadvisorRating: 4.6,
      tripadvisorReviewCount: 579,
      theforkRating: 4.5,
      theforkReviewCount: 80,
      restaurantguruRating: 4.8,
      restaurantguruReviewCount: 1070,
      openTime: '12:00',
      closeTime: '00:00',
      weeklySchedule: [
        { day: 'Monday', openTime: '12:00', closeTime: '00:00', isClosed: false },
        { day: 'Tuesday', openTime: '12:00', closeTime: '00:00', isClosed: false },
        { day: 'Wednesday', openTime: '12:00', closeTime: '00:00', isClosed: false },
        { day: 'Thursday', openTime: '12:00', closeTime: '00:00', isClosed: false },
        { day: 'Friday', openTime: '12:00', closeTime: '00:00', isClosed: false },
        { day: 'Saturday', openTime: '12:00', closeTime: '00:00', isClosed: false },
        { day: 'Sunday', openTime: '00:00', closeTime: '00:00', isClosed: true }
      ],
      seasonalHoursNote: 'Closed Sundays; Mon–Sat split hours 12:00–14:30 & 19:00–00:00.',
      googleMapsUrl: 'https://maps.google.com/?q=La+Kasbah+des+Sables+Ouarzazate',
      reservationMethod: ['phone', 'email'],
      reservationContact: '+212524885428',
      bookingUrl: '',
      whatsappNumber: '',
      website: 'not-available',
      instagram: 'https://www.instagram.com/kasbah_des_sables',
      menu: {
        currency: 'MAD',
        lastUpdated: '2026-12-12',
        serviceChargeIncluded: true,
        sections: [
          {
            id: 'gourmet-moroccan-french-plates',
            title: 'Gourmet Moroccan & French Plates',
            items: [
              { id: 'argan-infused-lamb-tagine', name: 'Argan-Infused Lamb Tagine', price: 240, description: 'Slow-braised lamb shoulder glazed with roasted argan oil and prunes.' },
              { id: 'lamb-chops-with-potato-puree', name: 'Lamb Chops with Potato Purée', price: 260, description: 'Seared Moroccan herb-crusted lamb cutlets with velvety purée.' },
              { id: 'pastilla-with-almond-milk', name: 'Pastilla with Almond Milk', price: 95, description: 'Crisp warqa pastry layered with toasted almonds and orange blossom cream.' }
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
        tag: 'Upscale & Card OK',
        tagColor: 'money',
        tone: 'good',
        description:
          'Printed menu pricing is clear and credit cards are accepted, though mains and wine place it among Ouarzazate’s pricier splurge venues.',
        state: 'verified'
      },
      {
        id: 'health-safety',
        title: 'Health & Safety',
        icon: 'droplets',
        tag: 'High Hygiene',
        tagColor: 'water',
        tone: 'good',
        description:
          'Well-maintained gourmet kitchen with strong traveler feedback on freshness, clean restrooms, and properly chilled drinks.',
        state: 'verified'
      },
      {
        id: 'culinary-authenticity',
        title: 'Culinary Authenticity',
        icon: 'chef',
        tag: 'French-Moroccan Fusion',
        tagColor: 'food',
        tone: 'good',
        description:
          'Combines traditional Moroccan tagines and pastillas with French steaks and seafood; likely halal food with alcohol served separately.',
        state: 'verified'
      },
      {
        id: 'comfort-environment',
        title: 'Comfort & Atmosphere',
        icon: 'megaphone',
        tag: 'Candlelit Oasis',
        tagColor: 'safety',
        tone: 'good',
        description:
          'Quiet, intimate lantern-lit courtyard inside with AC; can get lively when full, and the exterior alley is unassuming—arrive by taxi at night.',
        state: 'verified'
      },
      {
        id: 'service-expectations',
        title: 'Service Expectations',
        icon: 'clock',
        tag: 'Polished & Unhurried',
        tagColor: 'safety',
        tone: 'good',
        description:
          'Gracious, unhurried hospitality where staff speak French and English well. Book ahead for poolside tables and avoid Sundays when it is closed.',
        state: 'verified'
      }
    ],
    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: 'e-ouarzazate-2',
    city: 'ouarzazate',

    // ── 1. QUIZ ──
    quiz: {
      lifestyle: 'balanced',
      groupTypes: ['solo', 'couple', 'family', 'kids-friendly', 'friends', 'seniors'],
      mealTypes: ['lunch', 'dinner', 'late-night'],
      experienceTypes: ['casual', 'traditional'],
      foodStyles: ['Mediterranean', 'French-Moroccan', 'Moroccan', 'Italian'],
      cuisineTags: ['international', 'moroccan-traditional'],
      archetypeAffinity: ['history-weaver', 'social-collector', 'culture', 'first-timer'],
      vibeTags: ['authentic', 'bustling', 'local-favorite'],
      crowdLevel: 'bustling'
    },

    // ── 2. FILTER ──
    filter: {
      pricePerPerson: 13,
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
      seatingTypes: ['indoor', 'terrace', 'courtyard'],
      paymentMethods: ['cash', 'credit_card'],
      tags: [
        'moroccan',
        'halal',
        'vegetarian',
        'alcohol',
        'lunch',
        'dinner',
        'late-night',
        'traditional',
        'terrace',
        'courtyard',
        'wifi',
        'ac',
        'delivery',
        'parking',
        'family',
        'wheelchair-accessible',
        'step-free',
        'price-mid',
        'authentic',
        'ramadan-friendly'
      ],
      isHiddenGem: false,
      isTemporarilyHidden: true,
      verificationStatus: 'possibly-closed'
    },

    // ── 3. UI ──
    ui: {
      name: 'Chez Dimitri',
      neighborhood: 'Centre-Ville',
      description:
        "Ouarzazate's oldest and most legendary restaurant, operating since 1928. Originally a Foreign Legion post, it is decorated with decades of signed movie star photos, from Orson Welles and Ridley Scott to Michael Douglas.",
      customStory:
        'Founded in 1928 by Dimitri Tsouras on Avenue Mohammed V, this storied canteen served Lawrence of Arabia and Gladiator crews for nearly a century before facing closure reports in 2026.',
      tip: 'Status Alert: Multiple 2026 directories report the historic property was put up for sale and marked permanently closed. Confirm locally before heading there.',
      badge: 'local-favorite',
      bestDishes: [
        'Classic French Steak Frites',
        'Lamb Tagine with Prunes',
        'Handmade Thin Crust Pizza'
      ],
      pros: [
        'Iconic 1928 film-history decor and central Avenue Mohammed V address',
        'Broad European-Moroccan menu with licensed bar',
        'Shaded terrace and air-conditioned indoor dining room'
      ],
      cons: [
        'Reported permanently closed / property up for sale in 2026',
        'Mixed late-era reviews regarding service consistency',
        'Can feel tourist-oriented during peak tour bus hours'
      ],
      knowBeforeYouGo: [
        'Property is flagged as up for sale / possibly closed in 2026—kept hidden on UI until verified reopened.'
      ],
      viewType: 'street',
      languagesSpoken: ['Arabic', 'French', 'English'],
      bestTimeToVisit: 'Verify current opening status before visiting',
      averageWaitMinutes: 10,
      exactAddressAndCoordinates: {
        address: 'Avenue Mohammed V, Centre-Ville, Ouarzazate 45000, Morocco',
        lat: 30.9195,
        lng: -6.9096
      },
      googleRating: 4.0,
      googleReviewCount: 480,
      tripadvisorRating: 4.0,
      tripadvisorReviewCount: 360,
      theforkRating: 4.0,
      theforkReviewCount: 90,
      restaurantguruRating: 4.1,
      restaurantguruReviewCount: 650,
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
      seasonalHoursNote: 'Flagged as possibly closed / for sale in 2026; verify locally.',
      googleMapsUrl: 'https://maps.google.com/?q=Chez+Dimitri+Ouarzazate',
      reservationMethod: ['phone'],
      reservationContact: '+212524887346',
      bookingUrl: '',
      whatsappNumber: '',
      website: 'https://www.restaurantchezdimitri.com',
      instagram: 'not-available',
      menu: {
        currency: 'MAD',
        lastUpdated: '2026-12-12',
        serviceChargeIncluded: true,
        sections: [
          {
            id: 'classic-film-crew-favorites',
            title: 'Classic Film-Crew Favorites',
            items: [
              { id: 'classic-french-steak-frites', name: 'Classic French Steak Frites', price: 145, description: 'Pan-seared beef steak with peppercorn sauce and crispy fries.' },
              { id: 'lamb-tagine-with-prunes', name: 'Lamb Tagine with Prunes', price: 120, description: 'Slow-braised lamb tagine with prunes and toasted sesame.' }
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
        tag: 'Mid-Range / Verify',
        tagColor: 'money',
        tone: 'caution',
        description:
          'Historically offered printed menus and card payment, though mid-range pricing reflected its landmark film-history status.',
        state: 'caution'
      },
      {
        id: 'health-safety',
        title: 'Health & Safety',
        icon: 'droplets',
        tag: 'Standard Bistro',
        tagColor: 'water',
        tone: 'caution',
        description:
          'Long-running established kitchen with indoor AC, though due to 2026 closure reports, verify active operations before dining.',
        state: 'caution'
      },
      {
        id: 'culinary-authenticity',
        title: 'Culinary Authenticity',
        icon: 'chef',
        tag: 'Old-School Franco-Moroccan',
        tagColor: 'food',
        tone: 'good',
        description:
          'Known more for classic French bistro plates, pizzas, and nostalgia than cutting-edge local home cooking.',
        state: 'verified'
      },
      {
        id: 'comfort-environment',
        title: 'Comfort & Atmosphere',
        icon: 'megaphone',
        tag: 'Vintage Film Museum',
        tagColor: 'safety',
        tone: 'good',
        description:
          'Walls covered in signed celebrity portraits create a lively museum vibe, with both AC dining and street-side terrace seating.',
        state: 'verified'
      },
      {
        id: 'service-expectations',
        title: 'Service Expectations',
        icon: 'clock',
        tag: 'Check Closure Status',
        tagColor: 'safety',
        tone: 'caution',
        description:
          'Currently flagged as possibly permanently closed in 2026; call ahead or verify on site before planning a meal here.',
        state: 'caution'
      }
    ],
    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: 'e-ouarzazate-3',
    city: 'ouarzazate',

    // ── 1. QUIZ ──
    quiz: {
      lifestyle: 'premium',
      groupTypes: ['couple', 'family', 'kids-friendly', 'friends', 'business-friendly'],
      mealTypes: ['lunch', 'dinner'],
      experienceTypes: ['fine-dining', 'romantic'],
      foodStyles: ['Moroccan', 'French-Moroccan', 'Mediterranean', 'International'],
      cuisineTags: ['moroccan-traditional', 'international'],
      archetypeAffinity: ['luxury-curator', 'sensory-seeker', 'luxury', 'culture'],
      vibeTags: ['romantic', 'intimate', 'courtyard', 'quiet'],
      crowdLevel: 'balanced'
    },

    // ── 2. FILTER ──
    filter: {
      pricePerPerson: 21,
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
      closedDays: ['monday'],
      seatingTypes: ['indoor', 'courtyard'],
      paymentMethods: ['cash', 'credit_card'],
      tags: [
        'moroccan',
        'halal',
        'vegetarian',
        'alcohol',
        'lunch',
        'dinner',
        'fine-dining',
        'courtyard',
        'sunset-view',
        'wifi',
        'ac',
        'parking',
        'family',
        'couple',
        'wheelchair-accessible',
        'step-free',
        'fine',
        'price-mid',
        'ramadan-friendly'
      ],
      isHiddenGem: false,
      isTemporarilyHidden: true,
      verificationStatus: 'possibly-closed'
    },

    // ── 3. UI ──
    ui: {
      name: 'Jardin des Arômes',
      neighborhood: 'Centre-Ville',
      description:
        'A stylish and refined French-Moroccan fusion restaurant. It offers an upscale dining experience with beautifully presented stews and modern steaks inside a chic Moroccan salon and fragrant garden.',
      customStory:
        'Celebrated for bringing lighter French culinary plating to Ouarzazate classics inside a central garden villa; currently kept hidden due to late-2026 temporary closure reports.',
      tip: 'Status Alert: Travel guides in late 2026 note reports of temporary closure and inconsistent hours (traditionally closed Mondays). Call +212 524 88 88 02 to confirm before going.',
      badge: 'local-favorite',
      bestDishes: [
        'Gourmet Chicken Pastilla',
        'Slow-Cooked Beef Tagine',
        'Chocolate Fondant'
      ],
      pros: [
        'Delicate French-Moroccan fusion that feels lighter than typical tourist menus',
        'Chic salon and peaceful garden ambiance in the city center',
        'Good wine pairings and attentive plating'
      ],
      cons: [
        'Reports of temporary closure and unpredictable hours in late 2026',
        'Traditionally closed on Mondays',
        'Premium pricing by Ouarzazate standards'
      ],
      knowBeforeYouGo: [
        'Traditionally closed Mondays; verify active reopening by calling +212 524 88 88 02.'
      ],
      viewType: 'garden',
      languagesSpoken: ['Arabic', 'French', 'English'],
      bestTimeToVisit: 'Verify open status first; evenings around 19:30',
      averageWaitMinutes: 10,
      exactAddressAndCoordinates: {
        address: 'Centre-Ville, Ouarzazate 45000, Morocco',
        lat: 30.9199,
        lng: -6.9068
      },
      googleRating: 4.5,
      googleReviewCount: 450,
      tripadvisorRating: 4.5,
      tripadvisorReviewCount: 510,
      theforkRating: 4.4,
      theforkReviewCount: 70,
      restaurantguruRating: 4.5,
      restaurantguruReviewCount: 950,
      openTime: '12:00',
      closeTime: '23:00',
      weeklySchedule: [
        { day: 'Monday', openTime: '00:00', closeTime: '00:00', isClosed: true },
        { day: 'Tuesday', openTime: '12:00', closeTime: '23:00', isClosed: false },
        { day: 'Wednesday', openTime: '12:00', closeTime: '23:00', isClosed: false },
        { day: 'Thursday', openTime: '12:00', closeTime: '23:00', isClosed: false },
        { day: 'Friday', openTime: '12:00', closeTime: '23:00', isClosed: false },
        { day: 'Saturday', openTime: '12:00', closeTime: '23:00', isClosed: false },
        { day: 'Sunday', openTime: '12:00', closeTime: '23:00', isClosed: false }
      ],
      seasonalHoursNote: 'Closed Mondays; flagged for possible temporary closure in late 2026.',
      googleMapsUrl: 'https://maps.google.com/?q=Jardin+des+Aromes+Ouarzazate',
      reservationMethod: ['phone'],
      reservationContact: '+212524888802',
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
            id: 'french-moroccan-fusion',
            title: 'French-Moroccan Fusion',
            items: [
              { id: 'gourmet-chicken-pastilla', name: 'Gourmet Chicken Pastilla', price: 110, description: 'Lightly crisped warqa parcel with saffron chicken and toasted almonds.' },
              { id: 'slow-cooked-beef-tagine', name: 'Slow-Cooked Beef Tagine', price: 160, description: 'Refined tender beef braised with caramelized shallots and prunes.' },
              { id: 'warm-chocolate-fondant', name: 'Warm Chocolate Fondant', price: 70, description: 'Rich molten dark chocolate cake with vanilla ice cream.' }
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
        tag: 'Fine Dining Value',
        tagColor: 'money',
        tone: 'good',
        description:
          'Higher prices than casual Ouarzazate spots, yet consistently praised as good value compared with European fine dining; cards accepted.',
        state: 'verified'
      },
      {
        id: 'health-safety',
        title: 'Health & Safety',
        icon: 'droplets',
        tag: 'High Kitchen Standards',
        tagColor: 'water',
        tone: 'good',
        description:
          'Refined preparation using fresh seasonal produce in a clean, air-conditioned salon environment.',
        state: 'verified'
      },
      {
        id: 'culinary-authenticity',
        title: 'Culinary Authenticity',
        icon: 'chef',
        tag: 'Refined Fusion',
        tagColor: 'food',
        tone: 'good',
        description:
          'Elevates Moroccan classics with French culinary technique rather than rustic street-style cooking; serves wine and beer.',
        state: 'verified'
      },
      {
        id: 'comfort-environment',
        title: 'Comfort & Atmosphere',
        icon: 'megaphone',
        tag: 'Peaceful & Romantic',
        tagColor: 'safety',
        tone: 'good',
        description:
          'Quiet, tasteful garden and salon setting well-suited for couples, families, and business dinners away from street noise.',
        state: 'verified'
      },
      {
        id: 'service-expectations',
        title: 'Service Expectations',
        icon: 'clock',
        tag: 'Confirm Hours First',
        tagColor: 'safety',
        tone: 'caution',
        description:
          'Normally closed Mondays and flagged for possible temporary closure in late 2026—call +212 524 88 88 02 before visiting.',
        state: 'caution'
      }
    ],
    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: 'e-ouarzazate-4',
    city: 'ouarzazate',

    // ── 1. QUIZ ──
    quiz: {
      lifestyle: 'balanced',
      groupTypes: ['couple', 'friends', 'seniors', 'business-friendly'],
      mealTypes: ['lunch', 'dinner'],
      experienceTypes: ['fine-dining', 'bistro', 'hidden-gem'],
      foodStyles: ['French-Moroccan', 'Mediterranean', 'International'],
      cuisineTags: ['international'],
      archetypeAffinity: ['history-weaver', 'luxury-curator', 'culture', 'luxury'],
      vibeTags: ['intimate', 'hidden-gem', 'quiet'],
      crowdLevel: 'balanced'
    },

    // ── 2. FILTER ──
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
        'lunch',
        'dinner',
        'fine-dining',
        'sunset-view',
        'wifi',
        'ac',
        'parking',
        'couple',
        'fine',
        'price-mid',
        'hidden-gem',
        'ramadan-friendly'
      ],
      isHiddenGem: true,
      isTemporarilyHidden: true,
      verificationStatus: 'possibly-closed'
    },

    // ── 3. UI ──
    ui: {
      name: 'Le Relais de Saint-Exupéry',
      neighborhood: 'Centre-Ville',
      description:
        'A cozy French bistro celebrating the writer-aviator Antoine de Saint-Exupéry. Managed by a Bordeaux chef, it serves classic French delicacies and dromedary steak using fresh local products.',
      customStory:
        'Themed around early Sahara mail-flight aviation on Boulevard Moulay Abdellah, this intimate Bordeaux-run bistro is currently marked temporarily closed on Google Maps.',
      tip: 'Located at 13 Boulevard Moulay Abdellah. Currently flagged as temporarily closed on Google Maps and Restaurant Guru—call +212 524 88 77 79 to verify before visiting.',
      badge: 'hidden-gem',
      bestDishes: [
        'Dromedary Meat with Mashed Vegetables',
        'Duck Confit',
        'Warm Apple Tarte Tatin'
      ],
      pros: [
        'Intimate French aviation decor and curated Moroccan wine list',
        'Distinctive menu featuring duck confit, seafood pasta, and camel steak',
        'Quiet central location with indoor climate control'
      ],
      cons: [
        'Flagged as temporarily closed on Google Maps in late 2026',
        'Limited capacity and no outdoor terrace seating',
        'Not wheelchair accessible'
      ],
      knowBeforeYouGo: [
        'Flagged temporarily closed on Google Maps as of late 2026; call ahead to confirm reopening.'
      ],
      viewType: 'interior',
      languagesSpoken: ['Arabic', 'French', 'English'],
      bestTimeToVisit: 'Confirm status first; evenings after 20:00',
      averageWaitMinutes: 10,
      exactAddressAndCoordinates: {
        address: '13 Boulevard Moulay Abdellah, Centre-Ville, Ouarzazate 45000, Morocco',
        lat: 30.9206,
        lng: -6.9082
      },
      googleRating: 4.3,
      googleReviewCount: 180,
      tripadvisorRating: 4.4,
      tripadvisorReviewCount: 140,
      theforkRating: 4.3,
      theforkReviewCount: 40,
      restaurantguruRating: 4.3,
      restaurantguruReviewCount: 340,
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
      seasonalHoursNote: 'Marked temporarily closed on Google Maps in late 2026; verify by phone.',
      googleMapsUrl: 'https://maps.google.com/?q=Le+Relais+de+Saint-Exupery+Ouarzazate',
      reservationMethod: ['phone'],
      reservationContact: '+212524887779',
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
            id: 'french-aviation-bistro-classics',
            title: 'French Aviation Bistro Classics',
            items: [
              { id: 'dromedary-meat-with-mashed-vegetables', name: 'Dromedary Meat with Mashed Vegetables', price: 155, description: 'Pan-seared desert camel fillet with silky mashed root vegetables.' },
              { id: 'duck-confit', name: 'Duck Confit', price: 165, description: 'Slow-cooked crispy duck leg with garlic roasted potatoes.' }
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
        tag: 'Fair Bistro Pricing',
        tagColor: 'money',
        tone: 'good',
        description:
          'Transparent menu pricing in the mid-to-upper bracket with card payment accepted; wine adds noticeably to the final bill.',
        state: 'verified'
      },
      {
        id: 'health-safety',
        title: 'Health & Safety',
        icon: 'droplets',
        tag: 'Chef-Run Kitchen',
        tagColor: 'water',
        tone: 'good',
        description:
          'French-managed kitchen focused on fresh market ingredients and made-to-order plates.',
        state: 'verified'
      },
      {
        id: 'culinary-authenticity',
        title: 'Culinary Authenticity',
        icon: 'chef',
        tag: 'French Bistro Focus',
        tagColor: 'food',
        tone: 'good',
        description:
          'Ideal when you want authentic French cuisine rather than traditional Moroccan tagines; serves alcohol.',
        state: 'verified'
      },
      {
        id: 'comfort-environment',
        title: 'Comfort & Atmosphere',
        icon: 'megaphone',
        tag: 'Cozy & Nostalgic',
        tagColor: 'safety',
        tone: 'good',
        description:
          'Small, quiet aviation-themed dining room with AC; no outdoor terrace and limited accessibility for wheelchairs.',
        state: 'verified'
      },
      {
        id: 'service-expectations',
        title: 'Service Expectations',
        icon: 'clock',
        tag: 'Verify Open Status',
        tagColor: 'safety',
        tone: 'caution',
        description:
          'Marked temporarily closed on Google Maps & Restaurant Guru—call +212 524 88 77 79 before making the trip.',
        state: 'caution'
      }
    ],
    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: 'e-ouarzazate-5',
    city: 'ouarzazate',

    // ── 1. QUIZ ──
    quiz: {
      lifestyle: 'lean',
      groupTypes: ['solo', 'couple', 'family', 'kids-friendly', 'friends'],
      mealTypes: ['lunch', 'dinner', 'flexible'],
      experienceTypes: ['casual', 'street-food', 'traditional'],
      foodStyles: ['Moroccan', 'Grill & BBQ'],
      cuisineTags: ['moroccan-traditional'],
      archetypeAffinity: ['modern-nomad', 'social-collector', 'budget', 'adventure', 'first-timer'],
      vibeTags: ['authentic', 'hole-in-wall', 'bustling', 'local-favorite'],
      crowdLevel: 'bustling'
    },

    // ── 2. FILTER ──
    filter: {
      pricePerPerson: 4.5,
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
      hasEnglishStaff: false,
      hasFrenchStaff: true,
      ramadanFriendly: 'closed',
      closedDays: [],
      seatingTypes: ['indoor', 'outdoor', 'street-side'],
      paymentMethods: ['cash'],
      tags: [
        'moroccan',
        'halal',
        'vegetarian',
        'dry',
        'lunch',
        'dinner',
        'street-food',
        'traditional',
        'grill',
        'delivery',
        'family',
        'budget',
        'price-budget',
        'hole-in-wall',
        'local-favorite',
        'authentic'
      ],
      isHiddenGem: false,
      isTemporarilyHidden: false,
      verificationStatus: 'verified'
    },

    // ── 3. UI ──
    ui: {
      name: 'El Bahja',
      neighborhood: 'Centre-Ville',
      description:
        'A classic, no-frills local canteen in the Douar Cheums edge of Centre-Ville on Avenue Moulay Tahar Ben Abdelkarim. Always humming with locals and desert drivers, it serves charcoal-grilled meats, rotisserie chicken, and spiced bean stews.',
      customStory:
        'Humming with local workers and desert bus drivers day and night, this smoky charcoal-grill institution on Avenue Moulay Tahar Ben Abdelkarim delivers unbeatable everyday Moroccan value.',
      tip: 'Order their famous "loubia" (spiced white beans) alongside a mixed charcoal grill. Note: there is also a newer "Snack Spécial Grillades El Bahja" on Av. Mohammed V; this listing is the traditional Douar Cheums canteen.',
      badge: 'local-favorite',
      bestDishes: [
        'Mixed Charcoal Grill Platter',
        'Spiced Loubia (White Beans)',
        'Rotisserie Chicken with Olives'
      ],
      pros: [
        'Unbeatable local prices (~40–50 MAD per person)',
        'Fast turnover so grilled meats and stews are piping hot',
        'Genuine neighborhood atmosphere favored by locals'
      ],
      cons: [
        'Very basic decor with no AC, Wi-Fi, or English menus',
        'Cash only',
        'Often closed during Ramadan daytime hours'
      ],
      knowBeforeYouGo: [
        'Carry small dirham cash bills; cards are not accepted.',
        'English is limited—point at the grill or order in simple French/Darija.',
        'Closes during daytime hours throughout Ramadan.'
      ],
      viewType: 'street',
      languagesSpoken: ['Arabic', 'Berber / Amazigh', 'French'],
      bestTimeToVisit: 'Lunch around 13:00 or early dinner around 19:30',
      averageWaitMinutes: 5,
      exactAddressAndCoordinates: {
        address: 'Avenue Moulay Tahar Ben Abdelkarim, Douar Cheums, Centre-Ville, Ouarzazate 45000',
        lat: 30.9180,
        lng: -6.9125
      },
      googleRating: 4.0,
      googleReviewCount: 816,
      tripadvisorRating: 4.2,
      tripadvisorReviewCount: 210,
      theforkRating: 4.0,
      theforkReviewCount: 50,
      restaurantguruRating: 4.0,
      restaurantguruReviewCount: 826,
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
      seasonalHoursNote: 'Closed during daytime in Ramadan; reopens after sunset Ftour.',
      googleMapsUrl: 'https://maps.google.com/?q=Restaurant+Bahja+Ouarzazate',
      reservationMethod: ['walk-in'],
      reservationContact: '',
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
            id: 'charcoal-grills-local-stews',
            title: 'Charcoal Grills & Local Stews',
            items: [
              { id: 'mixed-charcoal-grill-platter', name: 'Mixed Charcoal Grill Platter', price: 45, description: 'Beef, liver, and kefta skewers grilled hot with cumin salt and khobz.' },
              { id: 'spiced-loubia-white-beans', name: 'Spiced Loubia (White Beans)', price: 18, description: 'Hearty tomato-simmered white beans cooked with cumin and olive oil.' },
              { id: 'quarter-half-rotisserie-chicken', name: 'Quarter / Half Rotisserie Chicken', price: 35, description: 'Spit-roasted herb chicken served with fries and green olives.' }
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
        tag: 'Ultra-Budget Cash',
        tagColor: 'money',
        tone: 'good',
        description:
          'Local canteen prices around 40–60 MAD per meal; bring small Moroccan dirham bills as it is strictly cash only.',
        state: 'verified'
      },
      {
        id: 'health-safety',
        title: 'Health & Safety',
        icon: 'droplets',
        tag: 'High-Turnover Grill',
        tagColor: 'water',
        tone: 'good',
        description:
          'Very high local foot traffic keeps charcoal meats and stews moving fast; stick to freshly cooked hot dishes and bottled water.',
        state: 'verified'
      },
      {
        id: 'culinary-authenticity',
        title: 'Culinary Authenticity',
        icon: 'chef',
        tag: '100% Local Canteen',
        tagColor: 'food',
        tone: 'good',
        description:
          'Everyday Moroccan working-class food—charcoal brochettes, rotisserie chicken, and loubia—cooked for locals rather than tourists.',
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
          'Simple plastic/laminate seating with street noise and no air conditioning; best enjoyed for quick, casual meals.',
        state: 'caution'
      },
      {
        id: 'service-expectations',
        title: 'Service Expectations',
        icon: 'clock',
        tag: 'Fast & French/Darija',
        tagColor: 'safety',
        tone: 'good',
        description:
          'Walk-in only with brisk service. English is limited, so pointing at the grill or ordering in basic French/Darija works best.',
        state: 'verified'
      }
    ],
    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: 'e-ouarzazate-6',
    city: 'ouarzazate',

    // ── 1. QUIZ ──
    quiz: {
      lifestyle: 'balanced',
      groupTypes: ['solo', 'couple', 'family', 'kids-friendly', 'friends', 'seniors'],
      mealTypes: ['lunch', 'dinner'],
      experienceTypes: ['casual', 'traditional', 'rooftop'],
      foodStyles: ['Moroccan', 'Tagine & Couscous'],
      cuisineTags: ['moroccan-traditional'],
      archetypeAffinity: ['history-weaver', 'sensory-seeker', 'first-timer', 'culture'],
      vibeTags: ['rooftop', 'sunset-view', 'authentic', 'local-favorite'],
      crowdLevel: 'balanced'
    },

    // ── 2. FILTER ──
    filter: {
      pricePerPerson: 9.5,
      isHalal: true,
      halalStatus: 'likely-halal-food',
      isVegetarianFriendly: true,
      servesAlcohol: true,
      alcoholPolicy: 'serves-alcohol',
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
      closedDays: ['wednesday'],
      seatingTypes: ['indoor', 'rooftop'],
      paymentMethods: ['cash', 'credit_card'],
      tags: [
        'moroccan',
        'halal',
        'vegetarian',
        'vegan',
        'gluten-free',
        'alcohol',
        'lunch',
        'dinner',
        'traditional',
        'rooftop',
        'terrace',
        'sunset-view',
        'wifi',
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

    // ── 3. UI ──
    ui: {
      name: 'Restaurant Douyria',
      neighborhood: 'Kasbah Taourirt',
      description:
        'A cozy traditional Moroccan restaurant on Avenue Mohammed V featuring Berber carpets and a scenic rooftop terrace overlooking Kasbah Taourirt. Trusted for Friday couscous, pigeon pastilla, and camel or goat tagines.',
      customStory:
        'Facing the earthen crenellations of Kasbah Taourirt, Douyria serves adventurous southern specialties like dromedary tagine and pigeon pastilla alongside cold Moroccan wine on its sunset rooftop.',
      tip: 'Closed on Wednesdays! Grab a rooftop table around 18:45 for sunset views over Kasbah Taourirt; note split service hours (11:30–15:00 and 18:45–22:30).',
      badge: 'local-favorite',
      bestDishes: [
        'Dromedary Meat Tagine',
        'Pigeon Pastilla with Almonds',
        'Friday Seven-Vegetable Couscous'
      ],
      pros: [
        'Rooftop terrace with direct sunset views of Kasbah Taourirt',
        'English-speaking staff and licensed alcohol service',
        'Adventurous regional dishes like camel tagine and marinated liver'
      ],
      cons: [
        'Closed every Wednesday and split lunch/dinner service hours',
        'Service can slow down considerably during busy dinner rushes',
        'No AC and stairs required for rooftop seating'
      ],
      knowBeforeYouGo: [
        'Closed on Wednesdays; open Thu–Tue in two shifts (11:30–15:00 and 18:45–22:30).',
        'Check your itemized bill before paying, especially if ordering wine/beer.'
      ],
      viewType: 'city',
      languagesSpoken: ['Arabic', 'Berber / Amazigh', 'French', 'English'],
      bestTimeToVisit: 'Sunset around 18:45 for rooftop seating (closed Wednesdays)',
      averageWaitMinutes: 10,
      exactAddressAndCoordinates: {
        address: 'Avenue Mohammed V (facing Kasbah Taourirt), Ouarzazate 45000, Morocco',
        lat: 30.9199,
        lng: -6.9001
      },
      googleRating: 4.5,
      googleReviewCount: 741,
      tripadvisorRating: 4.2,
      tripadvisorReviewCount: 360,
      theforkRating: 4.2,
      theforkReviewCount: 80,
      restaurantguruRating: 4.4,
      restaurantguruReviewCount: 850,
      openTime: '11:30',
      closeTime: '22:30',
      weeklySchedule: [
        { day: 'Monday', openTime: '11:30', closeTime: '22:30', isClosed: false },
        { day: 'Tuesday', openTime: '11:30', closeTime: '22:30', isClosed: false },
        { day: 'Wednesday', openTime: '00:00', closeTime: '00:00', isClosed: true },
        { day: 'Thursday', openTime: '11:30', closeTime: '22:30', isClosed: false },
        { day: 'Friday', openTime: '11:30', closeTime: '22:30', isClosed: false },
        { day: 'Saturday', openTime: '11:30', closeTime: '22:30', isClosed: false },
        { day: 'Sunday', openTime: '11:30', closeTime: '22:30', isClosed: false }
      ],
      seasonalHoursNote: 'Closed Wednesdays; open Thu–Tue 11:30–15:00 & 18:45–22:30.',
      googleMapsUrl: 'https://maps.google.com/?q=Restaurant+Douyria+Ouarzazate',
      reservationMethod: ['phone', 'walk-in'],
      reservationContact: '+212524885288',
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
            id: 'starters-pastilla',
            title: 'Moroccan Salads & Traditional Pastilla',
            titleEn: 'Moroccan Salads & Traditional Pastilla',
            description: 'Homemade starters served overlooking Kasbah Taourirt.',
            items: [
              { id: 'douyria-pigeon-pastilla', name: 'Pigeon Pastilla with Almonds', nameEn: 'Traditional Pigeon & Almond Pastilla', localName: 'Pastilla au Pigeon', translations: { ar: 'بسطيلة الحمام باللوز والقرفة', en: 'Traditional Pigeon & Almond Pastilla', es: 'Pastela Tradicional de Pichón y Almendras', de: 'Traditionelle Tauben-Mandel-Pastilla' }, description: 'Flaky warqa pastry layered with spiced shredded pigeon, scrambled eggs, roasted almonds, and cinnamon sugar.', price: 95, isSignature: true, dietary: ['halal'] },
              { id: 'douyria-moroccan-salads', name: 'Assorted Cooked & Fresh Moroccan Salads', nameEn: 'Selection of Moroccan Salads', translations: { ar: 'تشكيلة سلطات مغربية تقليدية', en: 'Selection of Moroccan Salads', es: 'Surtido de Ensaladas Marroquíes', de: 'Auswahl Marokkanischer Salate' }, description: 'Smoky zaalouk, roasted pepper taktouka, spiced carrots, and fresh tomato-cucumber salad.', price: 50, dietary: ['halal', 'vegan', 'gluten-free'] }
            ]
          },
          {
            id: 'tagines-couscous',
            title: 'Desert Tagines, Couscous & Grills',
            titleEn: 'Desert Tagines, Couscous & Grills',
            description: "Main courses starting around 60 MAD, including Ouarzazate's signature camel tagine.",
            items: [
              { id: 'douyria-dromedary-tagine', name: 'Dromedary Meat Tagine', nameEn: 'Slow-Cooked Dromedary Camel Tagine', localName: 'Tajine de Dromadaire', translations: { ar: 'طاجين لحم الجمل الصحراوي', en: 'Slow-Cooked Dromedary Camel Tagine', es: 'Tajín de Carne de Dromedario', de: 'Geschmorte Dromedar-Tajine' }, description: 'Tender desert camel meat slow-simmered in saffron, ginger, caramelized onions, and warm clay-pot spices.', price: 110, isSignature: true, dietary: ['halal', 'gluten-free'] },
              { id: 'douyria-friday-couscous', name: 'Friday Seven-Vegetable Couscous', nameEn: 'Seven-Vegetable & Meat Couscous', translations: { ar: 'كسكس بالسبع خضار واللحم', en: 'Seven-Vegetable & Meat Couscous', es: 'Cuscús de Siete Verduras', de: 'Couscous mit Sieben Gemüsesorten' }, description: 'Hand-rolled semolina steamed over tender beef or lamb with seven seasonal market vegetables and chickpeas.', price: 90, isSignature: true, dietary: ['halal'] },
              { id: 'douyria-chicken-lemon-tagine', name: 'Chicken & Preserved Lemon Tagine', nameEn: 'Chicken Tagine with Olives & Preserved Lemon', translations: { ar: 'طاجين الدجاج بالزيتون والحامض المصير', en: 'Chicken Tagine with Olives & Preserved Lemon', es: 'Tajín de Pollo con Aceitunas y Limón', de: 'Hähnchen-Tajine mit Oliven & Salzzitrone' }, description: 'Classic saffron-turmeric braised chicken with green olives and preserved lemon peel.', price: 70, dietary: ['halal', 'gluten-free'] },
              { id: 'douyria-veg-tagine', name: 'Berber Vegetable Tagine', nameEn: 'Berber Seasonal Vegetable Tagine', translations: { ar: 'طاجين الخضار البربري', en: 'Berber Seasonal Vegetable Tagine', es: 'Tajín Vegetariano Bereber', de: 'Berber-Gemüse-Tajine' }, description: 'Zucchini, potatoes, carrots, turnips, and tomatoes simmered slowly with olive oil and cumin.', price: 60, dietary: ["halal", "vegan", "gluten-free"] }
            ]
          },
          {
            id: 'drinks-desserts',
            title: 'Desserts, Mint Tea & Licensed Bar',
            titleEn: 'Desserts, Mint Tea & Licensed Bar',
            description: 'Moroccan sweets, fresh fruit, tea, and local wines/beer.',
            items: [
              { id: 'douyria-orange-cinnamon', name: 'Sliced Oranges with Cinnamon & Pastries', nameEn: 'Moroccan Cinnamon Oranges & Pastries', translations: { ar: 'برتقال بالقرفة مع حلويات مغربية', en: 'Moroccan Cinnamon Oranges & Pastries', es: 'Naranjas con Canela y Pasteles', de: 'Orangen mit Zimt & Gebäck' }, description: 'Chilled sweet Moroccan oranges dusted with cinnamon and orange blossom water.', price: 35, dietary: ['halal', 'vegan', 'gluten-free'] },
              { id: 'douyria-mint-tea', name: 'Moroccan Mint Tea / Local Wine Glass', nameEn: 'Mint Tea or Moroccan Wine', translations: { ar: 'أتاي بالنعناع أو مشروب', en: 'Mint Tea or Moroccan Wine', es: 'Té a la Menta o Vino Marroquí', de: 'Minztee oder Marokkanischer Wein' }, description: 'Freshly steeped mint tea (20 MAD) or licensed Moroccan beer and wine selections (65 MAD+).', price: 20, dietary: ['halal', 'vegan', 'gluten-free'] }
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
        tag: 'Tourist-Priced / Clarify Bill',
        tagColor: 'money',
        tone: 'caution',
        description:
          'Higher than neighborhood canteens due to its Kasbah view; cards are accepted, though a few diners note brisk payment handling—check your bill.',
        state: 'caution'
      },
      {
        id: 'health-safety',
        title: 'Health & Safety',
        icon: 'droplets',
        tag: 'Reliable Kitchen',
        tagColor: 'water',
        tone: 'good',
        description:
          'Clean, well-kept traditional dining room popular with international travelers; tagines arrive piping hot in clay pots.',
        state: 'verified'
      },
      {
        id: 'culinary-authenticity',
        title: 'Culinary Authenticity',
        icon: 'chef',
        tag: 'Regional Specialties',
        tagColor: 'food',
        tone: 'good',
        description:
          'Strong showcase of southern Moroccan dishes including camel, baby goat, and pigeon pastilla, though chicken tagines occasionally run dry.',
        state: 'verified'
      },
      {
        id: 'comfort-environment',
        title: 'Comfort & Atmosphere',
        icon: 'megaphone',
        tag: 'Scenic Rooftop',
        tagColor: 'safety',
        tone: 'good',
        description:
          'Beautiful Moroccan carpet decor and breezy rooftop views over Kasbah Taourirt; no AC indoors and stairs required for the terrace.',
        state: 'verified'
      },
      {
        id: 'service-expectations',
        title: 'Service Expectations',
        icon: 'clock',
        tag: 'Closed Wed / Slow Peak',
        tagColor: 'safety',
        tone: 'caution',
        description:
          'Friendly, English-speaking waiters, though kitchen wait times stretch when tour groups arrive. Closed Wednesdays; arrive at 18:45 for a rooftop table.',
        state: 'caution'
      }
    ],
    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: 'e-ouarzazate-7',
    city: 'ouarzazate',

    // ── 1. QUIZ ──
    quiz: {
      lifestyle: 'balanced',
      groupTypes: ['solo', 'couple', 'family', 'kids-friendly', 'friends', 'business-friendly'],
      mealTypes: ['breakfast', 'lunch', 'dinner', 'brunch', 'flexible'],
      experienceTypes: ['casual', 'cafes-tea'],
      foodStyles: ['Mediterranean', 'Italian', 'Moroccan', 'Cafe & Pastry'],
      cuisineTags: ['international', 'moroccan-traditional'],
      archetypeAffinity: ['modern-nomad', 'social-collector', 'sensory-seeker', 'first-timer', 'nomad', 'budget'],
      vibeTags: ['family-friendly', 'step-free', 'local-favorite', 'shaded'],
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
      hasParking: true,
      nearMedina: false,
      nearBeach: false,
      nearCenter: false,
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
        'dry',
        'breakfast',
        'brunch',
        'lunch',
        'dinner',
        'cafes-tea',
        'cafe-pastry',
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
      name: 'The Full Sun',
      neighborhood: 'Kasbah Taourirt',
      description:
        'A contemporary, spotless restaurant and cafe at N° 706 Avenue Moulay Rachid near the Ibis Hotel. Celebrated for fresh salads, burgers, homemade pizzas, fruit-and-nut tagines, and attentive hospitality.',
      customStory:
        'Holding Ouarzazate’s highest volume of glowing reviews (2,400+ on Google Maps), The Full Sun sets the standard for spotless hygiene, summer terrace water-misters, and crisp modern Moroccan-Mediterranean dining.',
      tip: 'Accepts credit cards and features indoor AC plus outdoor cooling mist sprays in summer. Open daily from 09:30 to 23:30.',
      badge: 'local-favorite',
      bestDishes: [
        'Chicken Tagine with Preserved Lemon',
        'Build-Your-Own Fresh Salad',
        'Homemade Beef Burger'
      ],
      pros: [
        "Ouarzazate's highest review volume and consistency (4.7+ across 2,400+ reviews)",
        'Spotless facilities, full wheelchair accessibility, AC, and cooling patio misters',
        'Accepts credit cards with multilingual staff'
      ],
      cons: [
        'Alcohol-free venue',
        'Located in the hotel corridor slightly east of the central square',
        'Popular with tour groups at dinner'
      ],
      knowBeforeYouGo: [
        'Full credit card acceptance and step-free wheelchair accessibility.',
        'Alcohol-free (100% dry & halal).'
      ],
      viewType: 'street',
      languagesSpoken: ['Arabic', 'Berber / Amazigh', 'French', 'English', 'Spanish'],
      bestTimeToVisit: 'Late morning or dinner around 19:30',
      averageWaitMinutes: 5,
      exactAddressAndCoordinates: {
        address: 'N° 706 Avenue Moulay Rachid (near Ibis Hotel), Ouarzazate 45000, Morocco',
        lat: 30.9235,
        lng: -6.8938
      },
      googleRating: 4.7,
      googleReviewCount: 2401,
      tripadvisorRating: 4.8,
      tripadvisorReviewCount: 685,
      theforkRating: 4.7,
      theforkReviewCount: 110,
      restaurantguruRating: 5.0,
      restaurantguruReviewCount: 3128,
      openTime: '09:30',
      closeTime: '23:30',
      weeklySchedule: [
        { day: 'Monday', openTime: '09:30', closeTime: '23:30', isClosed: false },
        { day: 'Tuesday', openTime: '09:30', closeTime: '23:30', isClosed: false },
        { day: 'Wednesday', openTime: '09:30', closeTime: '23:30', isClosed: false },
        { day: 'Thursday', openTime: '09:30', closeTime: '23:30', isClosed: false },
        { day: 'Friday', openTime: '09:30', closeTime: '23:30', isClosed: false },
        { day: 'Saturday', openTime: '09:30', closeTime: '23:30', isClosed: false },
        { day: 'Sunday', openTime: '09:30', closeTime: '23:30', isClosed: false }
      ],
      seasonalHoursNote: 'Open daily 09:30–23:30; terrace mist cooling runs through warm months.',
      googleMapsUrl: 'https://maps.google.com/maps/search/the+full+sun/data=!4m2!3m1!1s0xdbb11af5c33d9d1:0x1dd6d72562b6f877',
      reservationMethod: ['phone', 'website', 'walk-in'],
      reservationContact: '+212808588562',
      bookingUrl: 'https://www.the-fullsun.com',
      whatsappNumber: '',
      website: 'https://www.the-fullsun.com',
      instagram: 'not-available',
      menu: {
        currency: 'MAD',
        lastUpdated: '2026-12-25',
        serviceChargeIncluded: true,
        sections: [
          {
            id: 'fullsun-moroccan',
            title: 'Moroccan Tagines & Pastilla',
            description: 'Verified items and MAD prices from The Full Sun delivery menu (Glovo).',
            items: [
              { id: 'fullsun-tajine-chevreau', name: 'Tajine de Chevreau (Kid Goat Tagine)', price: 156, isSignature: true, dietary: ['halal', 'gluten-free'] },
              { id: 'fullsun-tajine-fruits-secs', name: 'Tajine Viande aux Fruits Secs', price: 150, dietary: ['halal', 'gluten-free'] },
              { id: 'fullsun-tajine-kefta', name: 'Tajine Viande Hachée (Kefta)', price: 138, dietary: ['halal', 'gluten-free'] },
              { id: 'fullsun-tajine-veg', name: 'Tajine Végétarienne', price: 114, dietary: ['halal', 'vegetarian', 'gluten-free'] },
              { id: 'fullsun-tajine-poulet', name: 'Tajine de Poulet aux Citrons Confits', price: 108, isSignature: true, dietary: ['halal', 'gluten-free'] },
              { id: 'fullsun-pastilla-poulet', name: 'Pastilla Poulet', price: 96, dietary: ['halal'] }
            ]
          },
          {
            id: 'fullsun-classics',
            title: 'Classic Mains & Gambas',
            items: [
              { id: 'fullsun-gambas-pil-pil', name: 'Gambas Pil Pil', price: 120, isSignature: true, dietary: ['halal', 'gluten-free'] },
              { id: 'fullsun-emince-boeuf', name: 'Plat Émincé de Bœuf', price: 120, dietary: ['halal'] },
              { id: 'fullsun-cordon-bleu', name: 'Plat Cordon Bleu', price: 96, dietary: ['halal'] },
              { id: 'fullsun-emince-poulet', name: 'Plat Émincé de Poulet', price: 90, dietary: ['halal'] }
            ]
          },
          {
            id: 'fullsun-pasta',
            title: 'Pasta',
            items: [
              { id: 'fullsun-pasta-bolognaise', name: 'Pasta Bolognaise', price: 96, dietary: ['halal'] },
              { id: 'fullsun-pasta-carbonara', name: 'Pasta Carbonara', price: 96, dietary: ['halal'] },
              { id: 'fullsun-pasta-poulet', name: 'Pasta Poulet', price: 90, dietary: ['halal'] },
              { id: 'fullsun-pasta-veg', name: 'Pasta Végétarienne', price: 84, dietary: ['halal', 'vegetarian'] },
              { id: 'fullsun-pasta-napolitaine', name: 'Pasta Napolitaine', price: 78, dietary: ['halal', 'vegetarian'] }
            ]
          },
          {
            id: 'fullsun-pizzas',
            title: 'Pizzas',
            items: [
              { id: 'fullsun-pizza-signature', name: 'Pizza Full Sun', price: 108, isSignature: true, dietary: ['halal'] },
              { id: 'fullsun-pizza-4fromages', name: 'Pizza 4 Fromages', price: 90, dietary: ['halal', 'vegetarian'] },
              { id: 'fullsun-pizza-pepperoni', name: 'Pizza Pepperoni', price: 90, dietary: ['halal'] },
              { id: 'fullsun-pizza-veg', name: 'Pizza Végétarienne', price: 84, dietary: ['halal', 'vegetarian'] }
            ]
          },
          {
            id: 'fullsun-tacos',
            title: 'French Tacos',
            items: [
              { id: 'fullsun-tacos-signature', name: 'Tacos The Full Sun', price: 108, isSignature: true, dietary: ['halal'] },
              { id: 'fullsun-tacos-mixte', name: 'Tacos Mixte', price: 72, dietary: ['halal'] },
              { id: 'fullsun-tacos-kefta', name: 'Tacos Viande Hachée', price: 66, dietary: ['halal'] },
              { id: 'fullsun-tacos-nuggets', name: 'Tacos Nuggets', price: 66, dietary: ['halal'] },
              { id: 'fullsun-tacos-poulet', name: 'Tacos Poulet', price: 60, dietary: ['halal'] }
            ]
          },
          {
            id: 'fullsun-drinks',
            title: 'Coffee, Mocktails & Soft Drinks',
            items: [
              { id: 'fullsun-milkshakes', name: 'Milkshakes', price: 54, dietary: ['halal', 'vegetarian'] },
              { id: 'fullsun-mojito', name: 'Mojitos / Piña Colada (Alcohol-Free)', price: 54, dietary: ['halal', 'vegan'] },
              { id: 'fullsun-nespresso', name: 'Nespresso / Cappuccino', price: 30, dietary: ['halal', 'vegetarian'] },
              { id: 'fullsun-mint-tea', name: 'Thé à la Menthe / Café au Lait', price: 24, dietary: ['halal', 'vegetarian'] },
              { id: 'fullsun-sodas', name: 'Sodas', price: 24, dietary: ['halal', 'vegan'] },
              { id: 'fullsun-water', name: 'Eau Minérale (50cl)', price: 18, dietary: ['halal', 'vegan', 'gluten-free'] }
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
        tag: 'Transparent & Card OK',
        tagColor: 'money',
        tone: 'good',
        description:
          'Clear printed menus, generous portions, and reliable credit card acceptance with no hidden tourist markups.',
        state: 'verified'
      },
      {
        id: 'health-safety',
        title: 'Health & Safety',
        icon: 'droplets',
        tag: 'Spotless Hygiene',
        tagColor: 'water',
        tone: 'good',
        description:
          'Frequently singled out by travelers as one of the cleanest kitchens and restrooms in Ouarzazate, even for raw salads and smoothies.',
        state: 'verified'
      },
      {
        id: 'culinary-authenticity',
        title: 'Culinary Authenticity',
        icon: 'chef',
        tag: 'Modern Crowd-Pleaser',
        tagColor: 'food',
        tone: 'good',
        description:
          'Blends well-executed Moroccan tagines and harira with burgers, tacos, and Italian plates; 100% halal and alcohol-free.',
        state: 'verified'
      },
      {
        id: 'comfort-environment',
        title: 'Comfort & Atmosphere',
        icon: 'megaphone',
        tag: 'Cool & Accessible',
        tagColor: 'safety',
        tone: 'good',
        description:
          'Indoor AC, shaded terrace with summer water-mist cooling, wheelchair access, and reliable Wi-Fi make it effortless in any weather.',
        state: 'verified'
      },
      {
        id: 'service-expectations',
        title: 'Service Expectations',
        icon: 'clock',
        tag: 'Proactive Hospitality',
        tagColor: 'safety',
        tone: 'good',
        description:
          'Hands-on owner and fluent English/French/Arabic staff known for adjusting blinds at sunset and keeping wait times short.',
        state: 'verified'
      }
    ],
    reviewsData: {
      sources: [
        { source: 'Google Maps', rating: 4.7, maxRating: 5, reviewCount: 2400, url: 'https://maps.google.com/maps/search/the+full+sun/data=!4m2!3m1!1s0xdbb11af5c33d9d1:0x1dd6d72562b6f877' },
        { source: 'Restaurant Guru', rating: 5.0, maxRating: 5 }
      ],
      reviews: [
        {
          id: 'fs-oua-rev-1',
          author: 'Google Maps Guest',
          gender: 'other',
          postedDate: '2026-09-24',
          source: 'Google Maps',
          rating: 5,
          sentiment: 'good',
          tags: ['Hospitality', 'Moroccan Food', 'Value'],
          text: "Le meilleur restaurant à Ouarzazate ! Accueil chaleureux, tous les plats sont savoureux ! Allez y sans hésiter."
        },
        {
          id: 'fs-oua-rev-2',
          author: 'Tripadvisor Traveler',
          gender: 'other',
          postedDate: '2026-08-23',
          source: 'Tripadvisor',
          rating: 5,
          sentiment: 'good',
          tags: ['Service', 'Consistency', 'Staff'],
          text: "Nous avons mangé plusieurs fois cette semaine dans ce restaurant, la nourriture est très bonne et le service irréprochable avec un personnel très souriant."
        },
        {
          id: 'fs-oua-rev-3',
          author: 'Restaurant Guru Diner',
          gender: 'other',
          postedDate: '2026-10-13',
          source: 'Restaurant Guru',
          rating: 5,
          sentiment: 'good',
          tags: ['Burgers', 'International', 'Quality'],
          text: "Ordered the burger and to our surprise it was one of the better burgers we have eaten in any country!"
        },
        {
          id: 'fs-oua-rev-4',
          author: 'Restaurant Guru Diner',
          gender: 'other',
          postedDate: '2026-09-19',
          source: 'Restaurant Guru',
          rating: 5,
          sentiment: 'good',
          tags: ['Pasta', 'Salad', 'Western Dishes'],
          text: "We had a fantastic dinner at The Full Sun Restaurant and can highly recommend it. We had a Niçoise salad, vegetarian Bolognese spaghetti, and another pasta dish — everything was fresh, perfectly seasoned, and beautifully prepared. Among the best Western meals I've had here."
        },
        {
          id: 'fs-oua-rev-5',
          author: 'Restaurant Guru Diner',
          gender: 'other',
          postedDate: '2026-09-03',
          source: 'Restaurant Guru',
          rating: 5,
          sentiment: 'good',
          tags: ['Service', 'Hospitality', 'Staff'],
          text: "Our waiter was incredibly friendly, attentive, and made us feel very welcome throughout the evening."
        },
        {
          id: 'fs-oua-rev-6',
          author: 'Restaurant Guru Diner',
          gender: 'other',
          postedDate: '2026-08-29',
          source: 'Restaurant Guru',
          rating: 5,
          sentiment: 'good',
          tags: ['Pizza', 'Thin Crust', 'French Review'],
          text: "Nourriture vraiment délicieuse, pizza pâte fine exceptionnelle, avec une carte variée et de très bonnes options."
        },
        {
          id: 'fs-oua-rev-7',
          author: 'Restaurant Guru Diner',
          gender: 'other',
          postedDate: '2026-10-04',
          source: 'Restaurant Guru',
          rating: 5,
          sentiment: 'good',
          tags: ['Terrace', 'View', 'Cleanliness'],
          text: "Beautiful view kissed by sunshine, with indoor, outdoor terrace, and veranda seating. Restaurant propre, aimable, je recommande !"
        },
        {
          id: 'fs-oua-rev-8',
          author: 'Restaurant Guru Diner',
          gender: 'other',
          postedDate: '2026-09-11',
          source: 'Restaurant Guru',
          rating: 5,
          sentiment: 'good',
          tags: ['Hospitality', 'Service', 'Convivial'],
          text: "Service et cuisine excellents, très convivial avec un accueil chaleureux et une équipe souriante."
        },
        {
          id: 'fs-oua-rev-9',
          author: 'Wanderlog Traveler',
          gender: 'other',
          postedDate: '2026-09-28',
          source: 'Wanderlog',
          rating: 5,
          sentiment: 'good',
          tags: ['Fresh Juices', 'Mint Tea', 'Credit Card'],
          text: "Outdoor terrace with views of the city and Atlas Mountains, delicious and healthy food options, fresh juices, refreshing mint tea, generous portions, reasonable prices, and credit card payments accepted."
        },
        {
          id: 'fs-oua-rev-10',
          author: 'Tripadvisor Traveler',
          gender: 'other',
          postedDate: '2026-10-09',
          source: 'Tripadvisor',
          rating: 5,
          sentiment: 'good',
          tags: ['Tagine', 'Friday Couscous', 'Family Friendly'],
          text: "Popular stop on Avenue Moulay Rachid near the Ibis Hotel blending traditional Moroccan tagines, Friday couscous, and pastillas with homemade pizzas, burgers, and pastas."
        }
      ]
    }
  },

  {
    id: 'e-ouarzazate-8',
    city: 'ouarzazate',

    // ── 1. QUIZ ──
    quiz: {
      lifestyle: 'balanced',
      groupTypes: ['couple', 'family', 'kids-friendly', 'seniors', 'nature-lover'],
      mealTypes: ['breakfast', 'dinner'],
      experienceTypes: ['fine-dining', 'hidden-gem', 'romantic'],
      foodStyles: ['Moroccan', 'Mediterranean'],
      cuisineTags: ['moroccan-traditional', 'international'],
      archetypeAffinity: ['quiet-mystic', 'luxury-curator', 'sensory-seeker', 'luxury', 'culture', 'adventure'],
      vibeTags: ['tranquil', 'quiet', 'romantic', 'hidden-gem', 'shaded'],
      crowdLevel: 'quiet'
    },

    // ── 2. FILTER ──
    filter: {
      pricePerPerson: 18,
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
      ramadanFriendly: 'special-ftour',
      closedDays: [],
      seatingTypes: ['indoor', 'outdoor', 'terrace'],
      paymentMethods: ['cash', 'credit_card', 'visa', 'mastercard'],
      tags: [
        'moroccan',
        'halal',
        'vegetarian',
        'alcohol',
        'breakfast',
        'dinner',
        'fine-dining',
        'terrace',
        'sunset-view',
        'wifi',
        'parking',
        'family',
        'couple',
        'fine',
        'price-mid',
        'hidden-gem',
        'ramadan-friendly'
      ],
      isHiddenGem: true,
      isTemporarilyHidden: false,
      verificationStatus: 'verified'
    },

    // ── 3. UI ──
    ui: {
      name: 'Dar Chamaa Restaurant',
      neighborhood: 'Tabount',
      description:
        'A peaceful boutique riad restaurant offering poolside dining surrounded by olive and palm trees in Tajda (Tarmigt/Tabount area). Known for romantic evening set menus under the stars with Atlas views.',
      customStory:
        'Set amidst olive trees and date palms 3 km south of town in Tabount/Tajda, Dar Chamaa delivers candlelit poolside set dinners with Moroccan wines and crisp High Atlas vistas.',
      tip: 'About 3 km south of Centre-Ville in the palm grove. Reserve ahead for non-staying dinner guests and enjoy their Moroccan wine and beer selection by the pool.',
      badge: 'hidden-gem',
      bestDishes: [
        'Beef Tagine with Caramelized Prunes',
        'Vegetable Medley & Cheese Feuilleté',
        'Crème Brûlée'
      ],
      pros: [
        'Tranquil poolside palm-grove ambiance away from town traffic',
        'Accommodating kitchen happy to prepare vegetarian or kid-friendly plates',
        'Accepts Visa/Mastercard and serves wine and beer'
      ],
      cons: [
        'Requires a short taxi or car ride outside Centre-Ville',
        'Evening dining typically follows a fixed set menu rather than vast à la carte',
        'Walk-in availability can be limited when the riad is full'
      ],
      knowBeforeYouGo: [
        'Reserve ahead via phone or website if you are not an overnight guest.',
        'Visa and Mastercard accepted; free on-site parking available.'
      ],
      viewType: 'garden',
      languagesSpoken: ['Arabic', 'French', 'English', 'Spanish'],
      bestTimeToVisit: 'Sunset around 18:30 for poolside dinner',
      averageWaitMinutes: 5,
      exactAddressAndCoordinates: {
        address: 'Douar Tajda, Tabount / Tarmigt, Ouarzazate 45000, Morocco',
        lat: 30.9032,
        lng: -6.9085
      },
      googleRating: 4.6,
      googleReviewCount: 736,
      tripadvisorRating: 4.6,
      tripadvisorReviewCount: 935,
      theforkRating: 4.5,
      theforkReviewCount: 60,
      restaurantguruRating: 4.6,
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
      seasonalHoursNote: 'Open daily 08:00–22:30; reserve non-resident dinner tables ahead.',
      googleMapsUrl: 'https://maps.google.com/?q=Dar+Chamaa+Ouarzazate',
      reservationMethod: ['phone', 'website'],
      reservationContact: '+212524854954',
      bookingUrl: 'https://www.darchamaa.com',
      whatsappNumber: '',
      website: 'https://www.darchamaa.com',
      instagram: 'not-available',
      menu: {
        currency: 'MAD',
        lastUpdated: '2026-12-12',
        serviceChargeIncluded: true,
        sections: [
          {
            id: 'evening-poolside-set-menu',
            title: 'Evening Poolside Set Menu',
            items: [
              { id: 'vegetable-cheese-feuillete', name: 'Vegetable & Cheese Feuilleté', price: 65, description: 'Crisp baked pastry starter filled with seasonal vegetables and goat cheese.' },
              { id: 'beef-tagine-with-caramelized-prunes', name: 'Beef Tagine with Caramelized Prunes', price: 155, description: 'Slow-cooked tender beef finished with almonds and sesame.' },
              { id: 'three-course-riad-set-dinner', name: 'Three-Course Riad Set Dinner', price: 210, description: 'Starter, signature tagine or Mediterranean main, and crème brûlée.' }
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
        tag: 'Set Menu & Cards OK',
        tagColor: 'money',
        tone: 'good',
        description:
          'Set-menu pricing is transparent and Visa/Mastercard are accepted, with free on-site parking if driving.',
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
          'Consistently top-scored by hotel and dining guests (9.3 cleanliness ratings) for fresh, freshly plated evening meals.',
        state: 'verified'
      },
      {
        id: 'culinary-authenticity',
        title: 'Culinary Authenticity',
        icon: 'chef',
        tag: 'Refined Home-Style',
        tagColor: 'food',
        tone: 'good',
        description:
          'Blends homemade Moroccan dishes with European classics; very accommodating for vegetarian or custom requests, with alcohol available.',
        state: 'verified'
      },
      {
        id: 'comfort-environment',
        title: 'Comfort & Atmosphere',
        icon: 'megaphone',
        tag: 'Quiet Palm Grove',
        tagColor: 'safety',
        tone: 'good',
        description:
          'Serene poolside and olive-garden setting with Atlas Mountain backdrops, far from the bustle of main avenues.',
        state: 'verified'
      },
      {
        id: 'service-expectations',
        title: 'Service Expectations',
        icon: 'clock',
        tag: 'Warm & Multilingual',
        tagColor: 'safety',
        tone: 'good',
        description:
          'Staff speak English, French, Spanish, and Arabic; call ahead if you are not an overnight guest so they can set a table.',
        state: 'verified'
      }
    ],
    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: 'e-ouarzazate-9',
    city: 'ouarzazate',

    // ── 1. QUIZ ──
    quiz: {
      lifestyle: 'balanced',
      groupTypes: ['couple', 'family', 'kids-friendly', 'friends', 'seniors'],
      mealTypes: ['lunch', 'dinner'],
      experienceTypes: ['casual', 'traditional'],
      foodStyles: ['Moroccan', 'Tagine & Couscous'],
      cuisineTags: ['moroccan-traditional'],
      archetypeAffinity: ['history-weaver', 'modern-nomad', 'first-timer', 'budget', 'culture'],
      vibeTags: ['authentic', 'relaxed', 'local-favorite'],
      crowdLevel: 'balanced'
    },

    // ── 2. FILTER ──
    filter: {
      pricePerPerson: 11,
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
      nearCenter: true,
      hasEnglishStaff: true,
      hasFrenchStaff: true,
      ramadanFriendly: 'special-ftour',
      closedDays: [],
      seatingTypes: ['indoor', 'terrace', 'street-side'],
      paymentMethods: ['cash', 'credit_card'],
      tags: [
        'moroccan',
        'halal',
        'vegetarian',
        'dry',
        'lunch',
        'dinner',
        'traditional',
        'tea',
        'terrace',
        'sunset-view',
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

    // ── 3. UI ──
    ui: {
      name: 'Restaurant 3 Thés',
      neighborhood: 'Centre-Ville',
      description:
        'A charming Moroccan riad-style restaurant and cafe at 1 Avenue Moulay Rachid near the CTM bus station. Features wrought-iron sidewalk seating, cozy Moroccan salons, affordable tagines, and fragrant teas.',
      customStory:
        'Right behind the CTM bus terminal on Avenue Moulay Rachid, 3 Thés welcomes arriving bus travelers with wrought-iron terrace seating, cozy indoor salons, and fragrant spiced teas.',
      tip: 'Right behind the CTM terminal—ideal for a relaxed meal or mint tea while waiting for your bus. Confirm card terminal availability before ordering as cash is preferred.',
      badge: 'local-favorite',
      bestDishes: [
        'Berber Tagine with Vegetables',
        'Meat Tagine with Figs & Prunes',
        'Chicken Pastilla'
      ],
      pros: [
        'Very convenient location beside the CTM bus terminal',
        'Affordable mains (often 35–65 MAD) and welcoming tea service',
        'Cozy indoor salon plus shaded street-side terrace'
      ],
      cons: [
        'No air conditioning or dedicated Wi-Fi',
        'Smaller scale and modest amenities compared with modern bistros',
        'Sidewalk tables face regular city-center traffic'
      ],
      knowBeforeYouGo: [
        'Let staff know if you have a bus departure time so they pace your tagine.',
        'Cash preferred; confirm if card machine is active beforehand.'
      ],
      viewType: 'city',
      languagesSpoken: ['Arabic', 'Berber / Amazigh', 'French', 'English'],
      bestTimeToVisit: 'Lunch or early evening before 20:00',
      averageWaitMinutes: 10,
      exactAddressAndCoordinates: {
        address: '1 Avenue Moulay Rachid (near CTM Station), Centre-Ville, Ouarzazate 45000',
        lat: 30.9230,
        lng: -6.9158
      },
      googleRating: 4.2,
      googleReviewCount: 260,
      tripadvisorRating: 4.0,
      tripadvisorReviewCount: 140,
      theforkRating: 4.1,
      theforkReviewCount: 30,
      restaurantguruRating: 4.1,
      restaurantguruReviewCount: 280,
      openTime: '11:30',
      closeTime: '22:30',
      weeklySchedule: [
        { day: 'Monday', openTime: '11:30', closeTime: '22:30', isClosed: false },
        { day: 'Tuesday', openTime: '11:30', closeTime: '22:30', isClosed: false },
        { day: 'Wednesday', openTime: '11:30', closeTime: '22:30', isClosed: false },
        { day: 'Thursday', openTime: '11:30', closeTime: '22:30', isClosed: false },
        { day: 'Friday', openTime: '11:30', closeTime: '22:30', isClosed: false },
        { day: 'Saturday', openTime: '11:30', closeTime: '22:30', isClosed: false },
        { day: 'Sunday', openTime: '11:30', closeTime: '22:30', isClosed: false }
      ],
      seasonalHoursNote: 'Open daily 11:30–22:30 right next to the CTM station.',
      googleMapsUrl: 'https://maps.google.com/?q=Restaurant+3+Thes+Ouarzazate',
      reservationMethod: ['phone', 'walk-in'],
      reservationContact: '+212524886363',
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
            id: 'tagines-pastilla-teas',
            title: 'Tagines, Pastilla & Teas',
            items: [
              { id: 'berber-vegetable-tagine', name: 'Berber Vegetable Tagine', price: 50, description: 'Seasonal root vegetables and olives simmered in clay.' },
              { id: 'meat-tagine-with-figs-prunes', name: 'Meat Tagine with Figs & Prunes', price: 65, description: 'Slow-cooked beef topped with sweet figs and prunes.' },
              { id: 'chicken-pastilla', name: 'Chicken Pastilla', price: 60, description: 'Flaky savory-sweet chicken pastry dusted with cinnamon.' }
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
        tag: 'Budget-Friendly',
        tagColor: 'money',
        tone: 'good',
        description:
          'Reasonable set menus and main dishes with upfront prices; carry cash as backup in case the card machine is offline.',
        state: 'verified'
      },
      {
        id: 'health-safety',
        title: 'Health & Safety',
        icon: 'droplets',
        tag: 'Traditional Kitchen',
        tagColor: 'water',
        tone: 'good',
        description:
          'Long-established central eatery serving freshly simmered tagines and hot mint tea; choose cooked dishes over raw sides.',
        state: 'verified'
      },
      {
        id: 'culinary-authenticity',
        title: 'Culinary Authenticity',
        icon: 'chef',
        tag: 'Classic Moroccan',
        tagColor: 'food',
        tone: 'good',
        description:
          'Straightforward, comforting Moroccan tagines, pastilla, and salads with a couple of casual burger/snack options; dry and halal.',
        state: 'verified'
      },
      {
        id: 'comfort-environment',
        title: 'Comfort & Atmosphere',
        icon: 'megaphone',
        tag: 'Cozy Cafe Vibe',
        tagColor: 'safety',
        tone: 'caution',
        description:
          'Artistic, relaxed interior and Parisian-style sidewalk chairs; lacks AC during peak summer afternoons.',
        state: 'caution'
      },
      {
        id: 'service-expectations',
        title: 'Service Expectations',
        icon: 'clock',
        tag: 'Relaxed Pace',
        tagColor: 'safety',
        tone: 'good',
        description:
          'Friendly, unhurried service; let staff know if you have a CTM bus departure so they prioritize your order.',
        state: 'verified'
      }
    ],
    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: 'e-ouarzazate-10',
    city: 'ouarzazate',

    // ── 1. QUIZ ──
    quiz: {
      lifestyle: 'lean',
      groupTypes: ['solo', 'couple', 'family', 'kids-friendly', 'friends'],
      mealTypes: ['breakfast', 'lunch', 'dinner', 'brunch', 'flexible'],
      experienceTypes: ['casual', 'cafes-tea'],
      foodStyles: ['Moroccan', 'Cafe & Pastry', 'Italian'],
      cuisineTags: ['cafe-pastry', 'international', 'moroccan-traditional'],
      archetypeAffinity: ['modern-nomad', 'social-collector', 'budget', 'first-timer'],
      vibeTags: ['bustling', 'relaxed'],
      crowdLevel: 'bustling'
    },

    // ── 2. FILTER ──
    filter: {
      pricePerPerson: 6,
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
        'breakfast',
        'brunch',
        'lunch',
        'dinner',
        'cafes-tea',
        'cafe-pastry',
        'coffee',
        'tea',
        'juice',
        'terrace',
        'wifi',
        'ac',
        'delivery',
        'family',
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
      name: 'Kasbah Tafarnout',
      neighborhood: 'Centre-Ville',
      description:
        'A large three-level café-restaurant at 74 Avenue Mohammed V serving quick Moroccan breakfasts, tagines, grills, pizzas, and juices in the heart of town.',
      customStory:
        'Occupying a prominent three-floor corner at 74 Avenue Mohammed V, Kasbah Tafarnout keeps long hours from dawn until midnight for quick espressos and orange juice.',
      tip: 'Best treated as a convenient coffee, juice, or quick breakfast stop on Avenue Mohammed V; recent traveler ratings for full meals are mixed.',
      badge: 'local',
      bestDishes: [
        'Moroccan Breakfast Board',
        'Chicken Tagine',
        'Fresh Orange Juice'
      ],
      pros: [
        'Long daily hours (07:00–00:00) on central Avenue Mohammed V',
        'Spacious multi-level seating with AC',
        'Wide selection from morning coffee to late-evening meals'
      ],
      cons: [
        'Low recent visitor scores on Restaurant Guru (1.8/5) and mixed feedback on food quality',
        'Cash only',
        'Can feel impersonal during busy tourist periods'
      ],
      knowBeforeYouGo: [
        'Cash only in Moroccan dirhams.',
        'Stick to coffee, fresh juice, and simple breakfast plates for the most consistent experience.'
      ],
      viewType: 'street',
      languagesSpoken: ['Arabic', 'Berber / Amazigh', 'French', 'English'],
      bestTimeToVisit: 'Morning coffee or juice stop',
      averageWaitMinutes: 10,
      exactAddressAndCoordinates: {
        address: '74 Avenue Mohammed V, Centre-Ville, Ouarzazate 45000, Morocco',
        lat: 30.9194,
        lng: -6.9110
      },
      googleRating: 3.8,
      googleReviewCount: 370,
      tripadvisorRating: 3.9,
      tripadvisorReviewCount: 180,
      theforkRating: 3.9,
      theforkReviewCount: 40,
      restaurantguruRating: 1.8,
      restaurantguruReviewCount: 135,
      openTime: '07:00',
      closeTime: '00:00',
      weeklySchedule: [
        { day: 'Monday', openTime: '07:00', closeTime: '00:00', isClosed: false },
        { day: 'Tuesday', openTime: '07:00', closeTime: '00:00', isClosed: false },
        { day: 'Wednesday', openTime: '07:00', closeTime: '00:00', isClosed: false },
        { day: 'Thursday', openTime: '07:00', closeTime: '00:00', isClosed: false },
        { day: 'Friday', openTime: '07:00', closeTime: '00:00', isClosed: false },
        { day: 'Saturday', openTime: '07:00', closeTime: '00:00', isClosed: false },
        { day: 'Sunday', openTime: '07:00', closeTime: '00:00', isClosed: false }
      ],
      seasonalHoursNote: 'Open daily 07:00–00:00; serves post-Ftour evening coffee and snacks during Ramadan.',
      googleMapsUrl: 'https://maps.google.com/?q=Kasbah+Tafarnout+Ouarzazate',
      reservationMethod: ['walk-in', 'phone'],
      reservationContact: '+212524883416',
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
            id: 'breakfast-drinks',
            title: 'Moroccan Breakfast, Coffee & Fresh Juices',
            titleEn: 'Moroccan Breakfast, Coffee & Fresh Juices',
            description: 'All-day café drinks and morning breakfast boards on Avenue Mohammed V.',
            items: [
              { id: 'kasbah-tafarnout-breakfast', name: 'Moroccan Breakfast Board', nameEn: 'Traditional Moroccan Breakfast Board', localName: 'Ftour Beldi', translations: { ar: 'فطور مغربي تقليدي', en: 'Traditional Moroccan Breakfast Board', es: 'Desayuno Marroquí Completo', de: 'Marokkanisches Frühstücksbrett' }, description: 'Msemen, bread, olive oil, butter, jam, cheese, boiled egg, fresh juice, and mint tea or coffee.', price: 45, isSignature: true, dietary: ['halal', 'vegetarian'] },
              { id: 'kasbah-tafarnout-orange-juice', name: 'Fresh Orange Juice', nameEn: 'Freshly Squeezed Orange Juice', translations: { ar: 'عصير البرتقال الطازج', en: 'Freshly Squeezed Orange Juice', es: 'Zumo de Naranja Natural', de: 'Frisch Gepresster Orangensaft' }, description: 'Chilled sweet Moroccan oranges squeezed fresh to order.', price: 18, isSignature: true, dietary: ['halal', 'vegan', 'gluten-free'] },
              { id: 'kasbah-tafarnout-mint-tea', name: 'Moroccan Mint Tea / Espresso', nameEn: 'Mint Tea or Coffee', translations: { ar: 'أتاي بالنعناع أو قهوة إسبريسو', en: 'Mint Tea or Coffee', es: 'Té a la Menta o Café', de: 'Minztee oder Espresso' }, description: 'Classic sweet mint tea pot or café crème.', price: 15, dietary: ['halal', 'vegetarian', 'gluten-free'] }
            ]
          },
          {
            id: 'tagines-couscous-grills',
            title: 'Tagines, Couscous & Skewers',
            titleEn: 'Tagines, Couscous & Skewers',
            description: 'Honest-priced Moroccan staples, lamb apricot tagines, and kebabs.',
            items: [
              { id: 'kasbah-tafarnout-chicken-tagine', name: 'Chicken Tagine', nameEn: 'Chicken & Preserved Lemon Tagine', translations: { ar: 'طاجين الدجاج بالليمون والزيتون', en: 'Chicken & Preserved Lemon Tagine', es: 'Tajín de Pollo al Limón', de: 'Hähnchen-Tajine mit Zitrone' }, description: 'Traditional clay-pot chicken simmered with olives, potatoes, and preserved lemon.', price: 55, isSignature: true, dietary: ['halal', 'gluten-free'] },
              { id: 'kasbah-tafarnout-lamb-apricot', name: 'Lamb Tagine with Apricots & Almonds', nameEn: 'Sweet & Savory Lamb Apricot Tagine', translations: { ar: 'طاجين اللحم بالمشمش واللوز', en: 'Sweet & Savory Lamb Apricot Tagine', es: 'Tajín de Cordero con Albaricoques', de: 'Lamm-Tajine mit Aprikosen & Mandeln' }, description: 'Slow-braised lamb finished with honeyed dried apricots and toasted almonds.', price: 75, dietary: ['halal', 'gluten-free'] },
              { id: 'kasbah-tafarnout-couscous-royale', name: 'Couscous Royale / Berber Tagine', nameEn: 'Royal Meat & Vegetable Couscous', translations: { ar: 'كسكس ملكي أو طاجين بربري', en: 'Royal Meat & Vegetable Couscous', es: 'Cuscús Real o Tajín Bereber', de: 'Couscous Royale' }, description: 'Steamed semolina topped with seasonal vegetables, chickpeas, beef, and grilled skewer.', price: 75, dietary: ['halal'] },
              { id: 'kasbah-tafarnout-kefta-skewers', name: 'Kefta & Beef Brochettes with Salad', nameEn: 'Grilled Kefta or Meat Skewers', translations: { ar: 'أسياخ الكفتة واللحم المشوي', en: 'Grilled Kefta or Meat Skewers', es: 'Brochetas de Kefta y Ternera', de: 'Gegrillte Kefta- und Fleischspieße' }, description: 'Char-grilled spiced skewers served with Moroccan salad, fries, and warm bread.', price: 65, dietary: ['halal'] }
            ]
          },
          {
            id: 'pizzas-sweets',
            title: 'Pizzas, Soups & Baklava',
            titleEn: 'Pizzas, Soups & Baklava',
            description: 'Quick pizzas, harira soup, and honeyed pastries.',
            items: [
              { id: 'kasbah-tafarnout-harira', name: 'Traditional Harira Soup', nameEn: 'Moroccan Harira Tomato & Lentil Soup', translations: { ar: 'شوربة الحريرة المغربية', en: 'Moroccan Harira Tomato & Lentil Soup', es: 'Sopa Harira Tradicional', de: 'Traditionelle Harira-Suppe' }, description: 'Hearty tomato, chickpea, and lentil soup seasoned with cilantro and ginger.', price: 25, dietary: ['halal', 'vegetarian'] },
              { id: 'kasbah-tafarnout-baklava', name: 'Assorted Baklava & Moroccan Pastries', nameEn: 'Almond & Honey Baklava', translations: { ar: 'بقلاوة بالعسل واللوز', en: 'Almond & Honey Baklava', es: 'Baklava de Miel y Almendras', de: 'Mandel-Honig-Baklava' }, description: 'Crisp layered filo pastries filled with roasted nuts and orange blossom honey.', price: 30, dietary: ['halal', 'vegetarian'] }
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
        tag: 'Check Menu Prices',
        tagColor: 'money',
        tone: 'caution',
        description:
          'Cash-only central venue; check the printed menu prices before ordering as value perception among recent diners is mixed.',
        state: 'caution'
      },
      {
        id: 'health-safety',
        title: 'Health & Safety',
        icon: 'droplets',
        tag: 'Stick to Hot Basics',
        tagColor: 'water',
        tone: 'caution',
        description:
          'Given uneven recent reviews, stick to hot coffee, tea, freshly squeezed juices, or freshly baked items rather than complex dishes.',
        state: 'caution'
      },
      {
        id: 'culinary-authenticity',
        title: 'Culinary Authenticity',
        icon: 'chef',
        tag: 'Standard Tourist Menu',
        tagColor: 'food',
        tone: 'good',
        description:
          'Broad multi-cuisine menu covering Moroccan staples, grills, and pizza rather than standout regional home cooking.',
        state: 'verified'
      },
      {
        id: 'comfort-environment',
        title: 'Comfort & Atmosphere',
        icon: 'megaphone',
        tag: 'Spacious & Central',
        tagColor: 'safety',
        tone: 'good',
        description:
          'Three floors right on busy Avenue Mohammed V with air conditioning indoors; bustling street-level vibe.',
        state: 'verified'
      },
      {
        id: 'service-expectations',
        title: 'Service Expectations',
        icon: 'clock',
        tag: 'Mixed Recent Reviews',
        tagColor: 'safety',
        tone: 'caution',
        description:
          'Easy walk-in access all day, though service attentiveness and food consistency receive frequent criticism online.',
        state: 'caution'
      }
    ],
    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: 'e-ouarzazate-11',
    city: 'ouarzazate',

    // ── 1. QUIZ ──
    quiz: {
      lifestyle: 'lean',
      groupTypes: ['solo', 'couple', 'family', 'kids-friendly', 'friends'],
      mealTypes: ['breakfast', 'lunch', 'dinner', 'flexible'],
      experienceTypes: ['casual', 'traditional', 'rooftop'],
      foodStyles: ['Moroccan', 'Berber', 'Tagine & Couscous'],
      cuisineTags: ['moroccan-traditional'],
      archetypeAffinity: ['history-weaver', 'sensory-seeker', 'budget', 'first-timer', 'culture'],
      vibeTags: ['authentic', 'rooftop', 'family-friendly', 'local-favorite'],
      crowdLevel: 'balanced'
    },

    // ── 2. FILTER ──
    filter: {
      pricePerPerson: 7.5,
      isHalal: true,
      halalStatus: 'likely-halal-food',
      isVegetarianFriendly: true,
      servesAlcohol: false,
      alcoholPolicy: 'dry',
      wiFi: false,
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
      seatingTypes: ['indoor', 'terrace', 'rooftop'],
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
        'traditional',
        'rooftop',
        'terrace',
        'ac',
        'medina',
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
      name: 'Restaurant Sabrine',
      neighborhood: 'Kasbah Taourirt',
      description:
        'A beloved family-run cafe and restaurant directly opposite Kasbah Taourirt on Avenue Mohammed V. Known for rooftop/terrace views of the kasbah walls, slow-cooked Berber tagines, fluffy couscous, and warm hospitality.',
      customStory:
        'Facing the historic mud-brick gate of Kasbah Taourirt, Sabrine wins loyal praise for honest family pricing, fluffy couscous, and unhurried terrace tea breaks.',
      tip: 'Ask for a seat on the upper terrace overlooking Kasbah Taourirt. Great budget value—just remember to bring cash and ask for the bill a bit early when busy.',
      badge: 'local',
      bestDishes: [
        'Tender Lamb Couscous',
        'Kefta Egg Tagine',
        'Berber Omelette'
      ],
      pros: [
        'Direct views of Kasbah Taourirt from the terrace',
        'Generous portions and slow-cooked flavor at very fair prices',
        'Warm, attentive family hospitality and vegan/halal options'
      ],
      cons: [
        'Cash only',
        'Getting the bill can take a few extra minutes',
        'No Wi-Fi'
      ],
      knowBeforeYouGo: [
        'Cash only in Moroccan dirhams.',
        'Request the bill a little early if you are heading into a guided tour.'
      ],
      viewType: 'panoramic',
      languagesSpoken: ['Arabic', 'Berber / Amazigh', 'French', 'English'],
      bestTimeToVisit: 'Lunch or late afternoon overlooking the kasbah',
      averageWaitMinutes: 5,
      exactAddressAndCoordinates: {
        address: 'Avenue Mohammed V (opposite Kasbah Taourirt), Ouarzazate 45000, Morocco',
        lat: 30.9201,
        lng: -6.8998
      },
      googleRating: 4.6,
      googleReviewCount: 520,
      tripadvisorRating: 4.4,
      tripadvisorReviewCount: 84,
      theforkRating: 4.6,
      theforkReviewCount: 50,
      restaurantguruRating: 4.7,
      restaurantguruReviewCount: 584,
      openTime: '08:00',
      closeTime: '23:00',
      weeklySchedule: [
        { day: 'Monday', openTime: '08:00', closeTime: '23:00', isClosed: false },
        { day: 'Tuesday', openTime: '08:00', closeTime: '23:00', isClosed: false },
        { day: 'Wednesday', openTime: '08:00', closeTime: '23:00', isClosed: false },
        { day: 'Thursday', openTime: '08:00', closeTime: '23:00', isClosed: false },
        { day: 'Friday', openTime: '08:00', closeTime: '23:00', isClosed: false },
        { day: 'Saturday', openTime: '08:30', closeTime: '23:30', isClosed: false },
        { day: 'Sunday', openTime: '09:00', closeTime: '23:00', isClosed: false }
      ],
      seasonalHoursNote: 'Mon–Fri 08:00–23:00, Sat 08:30–23:30, Sun 09:00–23:00.',
      googleMapsUrl: 'https://maps.google.com/?q=Restaurant+Sabrine+Ouarzazate',
      reservationMethod: ['walk-in', 'phone'],
      reservationContact: '+212661948640',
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
            id: 'berber-tagines-couscous-breakfast',
            title: 'Berber Tagines, Couscous & Breakfast',
            items: [
              { id: 'tender-lamb-couscous', name: 'Tender Lamb Couscous', price: 75, description: 'Steamed semolina topped with tender lamb and seasonal vegetables.' },
              { id: 'kefta-egg-tagine', name: 'Kefta Egg Tagine', price: 55, description: 'Spiced beef meatballs poached in tomato sauce with eggs.' },
              { id: 'berber-omelette', name: 'Berber Omelette', price: 30, description: 'Herb-seasoned tomato and egg tagine skillet with fresh khobz.' }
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
        tag: 'Honest Budget Value',
        tagColor: 'money',
        tone: 'good',
        description:
          'Very fair prices (typically 40–80 MAD per person) with generous portions; cash only, so carry small dirham notes.',
        state: 'verified'
      },
      {
        id: 'health-safety',
        title: 'Health & Safety',
        icon: 'droplets',
        tag: 'Freshly Simmered',
        tagColor: 'water',
        tone: 'good',
        description:
          'High 4.6–4.7/5 traveler ratings highlight fresh Berber omelettes, hot slow-cooked tagines, and clean terrace dining.',
        state: 'verified'
      },
      {
        id: 'culinary-authenticity',
        title: 'Culinary Authenticity',
        icon: 'chef',
        tag: 'Home-Style Berber',
        tagColor: 'food',
        tone: 'good',
        description:
          'Authentic family cooking—tender meat couscous, kefta tagine, and eggplant salad—100% halal and dry.',
        state: 'verified'
      },
      {
        id: 'comfort-environment',
        title: 'Comfort & Atmosphere',
        icon: 'megaphone',
        tag: 'Peaceful Kasbah View',
        tagColor: 'safety',
        tone: 'good',
        description:
          'Relaxed, unhurried terrace overlooking Kasbah Taourirt and street life, with indoor AC seating below.',
        state: 'verified'
      },
      {
        id: 'service-expectations',
        title: 'Service Expectations',
        icon: 'clock',
        tag: 'Warm & Laid-Back',
        tagColor: 'safety',
        tone: 'good',
        description:
          'Friendly staff who let you linger over tea; bringing the check can be slow, so request it slightly ahead of time.',
        state: 'verified'
      }
    ],
    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: 'e-ouarzazate-12',
    city: 'ouarzazate',

    // ── 1. QUIZ ──
    quiz: {
      lifestyle: 'lean',
      groupTypes: ['solo', 'couple', 'family', 'kids-friendly', 'friends'],
      mealTypes: ['breakfast', 'lunch', 'brunch', 'afternoon-tea', 'flexible'],
      experienceTypes: ['casual', 'cafes-tea', 'rooftop'],
      foodStyles: ['Mediterranean', 'Italian', 'Cafe & Pastry', 'Moroccan'],
      cuisineTags: ['international', 'cafe-pastry'],
      archetypeAffinity: ['modern-nomad', 'social-collector', 'nomad', 'budget', 'first-timer'],
      vibeTags: ['rooftop', 'bustling', 'relaxed', 'local-favorite'],
      crowdLevel: 'bustling'
    },

    // ── 2. FILTER ──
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
      hasParking: false,
      nearMedina: false,
      nearBeach: false,
      nearCenter: true,
      hasEnglishStaff: true,
      hasFrenchStaff: true,
      ramadanFriendly: 'special-ftour',
      closedDays: [],
      seatingTypes: ['indoor', 'terrace', 'rooftop'],
      paymentMethods: ['cash', 'credit_card'],
      tags: [
        'moroccan',
        'halal',
        'vegetarian',
        'dry',
        'breakfast',
        'brunch',
        'lunch',
        'afternoon-tea',
        'cafes-tea',
        'cafe-pastry',
        'coffee',
        'juice',
        'rooftop',
        'terrace',
        'sunset-view',
        'wifi',
        'delivery',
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

    // ── 3. UI ──
    ui: {
      name: 'La Terrasse Café & Restaurant',
      neighborhood: 'Centre-Ville',
      description:
        'A lively cafe and restaurant on Avenue Mohammed V known for its breezy terrace, cozy fireplace corner, diverse healthy/Moroccan breakfasts, mocktails, and light Italian dishes.',
      customStory:
        'Anchor of the Avenue Mohammed V morning scene, La Terrasse blends Moroccan breakfast boards with healthy oat bowls, avocado-almond shakes, and breezy open-air seating.',
      tip: 'Great morning stop for varied breakfast boards and fresh avocado-almond shakes, or evening hangout for mocktails and espresso.',
      badge: 'local',
      bestDishes: [
        'Moroccan & Healthy Breakfast Boards',
        'Fresh Avocado Almond Shake',
        'Alfredo Penne Pasta'
      ],
      pros: [
        'Consistently high ratings (4.3 Google / 4.8 Restaurant Guru)',
        'Great coffee, mocktails, and diverse breakfast menus',
        'Open early until late with Wi-Fi'
      ],
      cons: [
        'No dedicated AC and stairs to upper seating',
        'Can be bustling and noisy along Avenue Mohammed V',
        'Limited parking right outside'
      ],
      knowBeforeYouGo: [
        'Bring cash backup in case card terminals are offline.',
        'Ideal between 08:30 and 10:30 for morning breakfast boards.'
      ],
      viewType: 'city',
      languagesSpoken: ['Arabic', 'Berber / Amazigh', 'French', 'English'],
      bestTimeToVisit: 'Early morning (08:30–10:30) for breakfast',
      averageWaitMinutes: 5,
      exactAddressAndCoordinates: {
        address: 'Avenue Mohammed V, Centre-Ville, Ouarzazate 45000, Morocco',
        lat: 30.9197,
        lng: -6.9102
      },
      googleRating: 4.3,
      googleReviewCount: 480,
      tripadvisorRating: 4.2,
      tripadvisorReviewCount: 110,
      theforkRating: 4.2,
      theforkReviewCount: 30,
      restaurantguruRating: 4.8,
      restaurantguruReviewCount: 458,
      openTime: '08:00',
      closeTime: '00:00',
      weeklySchedule: [
        { day: 'Monday', openTime: '08:00', closeTime: '00:00', isClosed: false },
        { day: 'Tuesday', openTime: '08:00', closeTime: '00:00', isClosed: false },
        { day: 'Wednesday', openTime: '08:00', closeTime: '00:00', isClosed: false },
        { day: 'Thursday', openTime: '08:00', closeTime: '00:00', isClosed: false },
        { day: 'Friday', openTime: '08:00', closeTime: '00:00', isClosed: false },
        { day: 'Saturday', openTime: '08:00', closeTime: '00:00', isClosed: false },
        { day: 'Sunday', openTime: '08:00', closeTime: '00:00', isClosed: false }
      ],
      seasonalHoursNote: 'Open daily 08:00–00:00 year-round.',
      googleMapsUrl: 'https://maps.google.com/?q=La+Terrasse+Cafe+Ouarzazate',
      reservationMethod: ['walk-in', 'phone'],
      reservationContact: '+212524883361',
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
            id: 'breakfast-pancakes',
            title: 'Moroccan & Healthy Breakfast Boards',
            titleEn: 'Moroccan & Healthy Breakfast Boards',
            description: 'Signature morning sets, pancakes, and pastries on the breezy Avenue Mohammed V terrace.',
            items: [
              { id: 'terrasse-breakfast-boards', name: 'Moroccan & Healthy Breakfast Boards', nameEn: 'Moroccan or Healthy Oat & Fruit Breakfast Board', translations: { ar: 'أطباق الفطور المغربي والصحي', en: 'Moroccan or Healthy Oat & Fruit Breakfast Board', es: 'Tablas de Desayuno Marroquí y Saludable', de: 'Marokkanisches & Gesundes Frühstücksbrett' }, description: 'Choose traditional msemen, eggs, honey, and amlou, or healthy oats, yogurt, fresh fruit, juice, and coffee.', price: 45, isSignature: true, dietary: ['halal', 'vegetarian'] },
              { id: 'terrasse-pancakes', name: 'Fluffy Pancakes (Honey, Amlou or Nutella)', nameEn: 'Warm Pancakes with Honey, Amlou or Nutella', translations: { ar: 'بان كيك بالعسل أو الأملو أو النوتيلا', en: 'Warm Pancakes with Honey, Amlou or Nutella', es: 'Tortitas con Miel, Amlou o Nutella', de: 'Pfannkuchen mit Honig, Amlou oder Nutella' }, description: 'Stack of three warm golden pancakes topped with fruit and your choice of sauce.', price: 35, dietary: ['halal', 'vegetarian'] }
            ]
          },
          {
            id: 'italian-moroccan-mains',
            title: 'Pastas, Tagines & Bistro Plates',
            titleEn: 'Pastas, Tagines & Bistro Plates',
            description: 'Indicative cafe-bistro plates (typical meal spend 90–150 MAD per person; mains ~50–90 MAD).',
            items: [
              { id: 'terrasse-alfredo-penne', name: 'Alfredo Penne Pasta', nameEn: 'Creamy Chicken & Mushroom Alfredo Penne', translations: { ar: 'بيني باستا ألفريدو بالدجاج', en: 'Creamy Chicken & Mushroom Alfredo Penne', es: 'Penne Alfredo con Pollo y Champiñones', de: 'Penne Alfredo mit Hähnchen & Pilzen' }, description: 'Penne pasta coated in rich garlic parmesan cream with grilled chicken strips.', price: 65, isSignature: true, dietary: ['halal'] },
              { id: 'terrasse-tagine', name: 'Traditional Chicken or Beef Tagine', nameEn: 'Traditional Moroccan Tagine', translations: { ar: 'طاجين مغربي تقليدي', en: 'Traditional Moroccan Tagine', es: 'Tajín Marroquí Tradicional', de: 'Traditionelle Marokkanische Tajine' }, description: 'Slow-simmered clay-pot tagine with olives, seasonal vegetables, and warm bread.', price: 75, dietary: ['halal', 'gluten-free'] },
              { id: 'terrasse-burger-salad', name: 'La Terrasse Burger & Crispy Fries', nameEn: 'Grilled Bistro Burger & Fries', translations: { ar: 'برغر لا تيراس مع البطاطس', en: 'Grilled Bistro Burger & Fries', es: 'Hamburguesa La Terrasse con Patatas', de: 'La Terrasse Burger mit Pommes' }, description: 'Seared beef or chicken patty on toasted brioche with cheddar, greens, and fries.', price: 60, dietary: ['halal'] },
              { id: 'terrasse-salad-starters', name: 'Moroccan & Mediterranean Salads', nameEn: 'Fresh Starter Salads', description: 'Seasonal vegetable salads, olives, and light starters.', price: 50, portionNotes: 'Indicative price (~40–60 MAD range online); confirm on site.', dietary: ['halal', 'vegetarian'] },
              { id: 'terrasse-pizza-panini', name: 'Pizzas, Paninis & Light Grills', nameEn: 'Casual Pizzas & Grilled Plates', description: 'Classic cafe pizzas, paninis, and grilled chicken plates.', price: 70, portionNotes: 'Indicative price (~50–90 MAD range online); confirm on site.', dietary: ['halal'] }
            ]
          },
          {
            id: 'shakes-mocktails-coffee',
            title: 'Avocado Shakes, Mocktails & Espresso',
            titleEn: 'Avocado Shakes, Mocktails & Espresso',
            description: 'Freshly blended Moroccan avocado shakes, iced coffees, and fruit mocktails (drinks ~15–35 MAD).',
            items: [
              { id: 'terrasse-avocado-shake', name: 'Fresh Avocado Almond Shake', nameEn: 'Avocado, Date & Almond Smoothie', localName: "Zaâzaâ / Jus d'Avocat", translations: { ar: 'عصير الأفوكادو باللوز والتمر', en: 'Avocado, Date & Almond Smoothie', es: 'Batido de Aguacate y Almendras', de: 'Avocado-Mandel-Shake' }, description: 'Thick, creamy Moroccan avocado shake topped with roasted almonds and sweet dates.', price: 28, isSignature: true, dietary: ['halal', 'vegetarian', 'gluten-free'] },
              { id: 'terrasse-espresso-mocktail', name: 'Double Espresso / Virgin Mojito', nameEn: 'Double Espresso or Fresh Mint Mojito', translations: { ar: 'إسبريسو مزدوج أو موهيتو منعش', en: 'Double Espresso or Fresh Mint Mojito', es: 'Espresso Doble o Mojito Sin Alcohol', de: 'Doppelter Espresso oder Virgin Mojito' }, description: 'Italian roast espresso (18 MAD) or chilled lime-mint mocktail (30 MAD).', price: 25, dietary: ['halal', 'vegan', 'gluten-free'] },
              { id: 'terrasse-mint-tea-juice', name: 'Moroccan Mint Tea & Fresh Orange Juice', nameEn: 'Mint Tea & Fresh Citrus Juice', description: 'Classic hot mint tea or freshly squeezed orange juice.', price: 20, portionNotes: 'Indicative price (~15–35 MAD drink range online).', dietary: ['halal', 'vegan', 'gluten-free'] }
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
        tag: 'Affordable Cafe',
        tagColor: 'money',
        tone: 'good',
        description:
          'Well-priced breakfasts, coffees, and mains clearly printed on menus; bring cash backup if card terminals are busy.',
        state: 'verified'
      },
      {
        id: 'health-safety',
        title: 'Health & Safety',
        icon: 'droplets',
        tag: 'Fresh Ingredients',
        tagColor: 'water',
        tone: 'good',
        description:
          'Praised by visitors for fresh juices, clean coffee bar prep, and well-presented breakfast plates.',
        state: 'verified'
      },
      {
        id: 'culinary-authenticity',
        title: 'Culinary Authenticity',
        icon: 'chef',
        tag: 'Moroccan-Cafe Mix',
        tagColor: 'food',
        tone: 'good',
        description:
          'Combines traditional Moroccan breakfast spreads with European cafe staples, pastas, and non-alcoholic mocktails.',
        state: 'verified'
      },
      {
        id: 'comfort-environment',
        title: 'Comfort & Atmosphere',
        icon: 'megaphone',
        tag: 'Lively Terrace',
        tagColor: 'safety',
        tone: 'good',
        description:
          'Breezy terrace and fireplace indoor seating with Wi-Fi; vibrant street energy means it is livelier than a quiet riad.',
        state: 'verified'
      },
      {
        id: 'service-expectations',
        title: 'Service Expectations',
        icon: 'clock',
        tag: 'Easy Walk-In',
        tagColor: 'safety',
        tone: 'good',
        description:
          'Quick, accommodating service for solo travelers and groups from early morning through late evening.',
        state: 'verified'
      }
    ],
    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: 'e-ouarzazate-13',
    city: 'ouarzazate',

    // ── 1. QUIZ ──
    quiz: {
      lifestyle: 'lean',
      groupTypes: ['solo', 'couple', 'family', 'kids-friendly', 'friends'],
      mealTypes: ['breakfast', 'lunch', 'dinner', 'flexible'],
      experienceTypes: ['casual', 'cafes-tea'],
      foodStyles: ['Moroccan', 'Italian', 'Grill & BBQ', 'Cafe & Pastry'],
      cuisineTags: ['moroccan-traditional', 'international', 'cafe-pastry'],
      archetypeAffinity: ['modern-nomad', 'social-collector', 'budget', 'nomad'],
      vibeTags: ['bustling', 'relaxed', 'shaded'],
      crowdLevel: 'bustling'
    },

    // ── 2. FILTER ──
    filter: {
      pricePerPerson: 6,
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
      seatingTypes: ['indoor', 'terrace', 'street-side'],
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
        'cafe-pastry',
        'coffee',
        'grill',
        'terrace',
        'delivery',
        'family',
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
      name: 'Afoulki Café Restaurant',
      neighborhood: 'Centre-Ville',
      description:
        'A casual neighborhood cafe-restaurant at 356 Avenue Al Maghrib Al Arabi with shaded terrace seating, indoor fireplace, coffee, desserts, grilled meats, pizzas, and paninis.',
      customStory:
        'Sitting on Avenue Al Maghrib Al Arabi rather than the tourist avenue, Afoulki draws local regulars for shaded tea breaks, grilled snacks, and late-evening coffee.',
      tip: 'Located on Avenue Al Maghrib Al Arabi (not Avenue Mohammed V). Best suited for coffee, tea, or simple snacks; food consistency varies.',
      badge: 'local',
      bestDishes: [
        'Msemen with Honey & Mint Tea',
        'Spiced Charcoal Mixed Grill',
        'Margherita Pizza'
      ],
      pros: [
        'Low prices and long opening hours (09:00–00:00) for casual tea or snacks',
        'Shaded street terrace plus indoor fireplace in winter',
        'Convenient neighborhood spot near central avenues'
      ],
      cons: [
        'Mixed directory ratings (4.2 Google vs 2.9 Restaurant Guru)',
        'Cash only, no AC, and no Wi-Fi',
        'Food and service consistency varies noticeably'
      ],
      knowBeforeYouGo: [
        'Cash only in Moroccan dirhams.',
        'Outdoor terrace frequently has local smokers.'
      ],
      viewType: 'street',
      languagesSpoken: ['Arabic', 'Berber / Amazigh', 'French', 'English'],
      bestTimeToVisit: 'Evening tea or coffee',
      averageWaitMinutes: 10,
      exactAddressAndCoordinates: {
        address: '356 Avenue Al Maghrib Al Arabi, Centre-Ville, Ouarzazate 45000',
        lat: 30.9212,
        lng: -6.9145
      },
      googleRating: 4.2,
      googleReviewCount: 447,
      tripadvisorRating: 3.8,
      tripadvisorReviewCount: 90,
      theforkRating: 3.8,
      theforkReviewCount: 20,
      restaurantguruRating: 2.9,
      restaurantguruReviewCount: 449,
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
      googleMapsUrl: 'https://maps.google.com/?q=Afoulki+Cafe+Ouarzazate',
      reservationMethod: ['walk-in', 'phone'],
      reservationContact: '+212524890019',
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
            id: 'cafe-snacks-grills',
            title: 'Cafe Snacks & Grills',
            items: [
              { id: 'msemen-with-honey-mint-tea', name: 'Msemen with Honey & Mint Tea', price: 20, description: 'Flaky griddled Moroccan pancake with honey and hot mint tea.' },
              { id: 'spiced-charcoal-mixed-grill', name: 'Spiced Charcoal Mixed Grill', price: 65, description: 'Assorted skewers grilled over embers with fries and bread.' },
              { id: 'margherita-pizza', name: 'Margherita Pizza', price: 45, description: 'Classic tomato and mozzarella personal pizza.' }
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
        tag: 'Low-Cost Cash Only',
        tagColor: 'money',
        tone: 'good',
        description:
          'Inexpensive local cafe pricing; bring cash and verify totals on simple handwritten checks.',
        state: 'verified'
      },
      {
        id: 'health-safety',
        title: 'Health & Safety',
        icon: 'droplets',
        tag: 'Basic Cafe Standards',
        tagColor: 'water',
        tone: 'caution',
        description:
          'With uneven visitor reviews across platforms, stick to hot tea, coffee, bottled drinks, and well-cooked grilled items.',
        state: 'caution'
      },
      {
        id: 'culinary-authenticity',
        title: 'Culinary Authenticity',
        icon: 'chef',
        tag: 'Everyday Snack Menu',
        tagColor: 'food',
        tone: 'good',
        description:
          'Standard Moroccan cafe fare (msemen, paninis, pizzas, grills) catering primarily to neighborhood regulars; dry and halal.',
        state: 'verified'
      },
      {
        id: 'comfort-environment',
        title: 'Comfort & Atmosphere',
        icon: 'megaphone',
        tag: 'Street-Side & Smokers',
        tagColor: 'safety',
        tone: 'caution',
        description:
          'Lively local cafe with street noise, outdoor terrace seating, and a cozy indoor fireplace on cool nights, but no AC.',
        state: 'caution'
      },
      {
        id: 'service-expectations',
        title: 'Service Expectations',
        icon: 'clock',
        tag: 'Variable Pacing',
        tagColor: 'safety',
        tone: 'caution',
        description:
          'Walk-in friendly; service can be slow or inattentive at peak hours, so keep expectations simple.',
        state: 'caution'
      }
    ],
    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: 'e-ouarzazate-14',
    city: 'ouarzazate',

    // ── 1. QUIZ ──
    quiz: {
      lifestyle: 'lean',
      groupTypes: ['solo', 'couple', 'family', 'kids-friendly', 'friends'],
      mealTypes: ['breakfast', 'lunch', 'dinner', 'afternoon-tea', 'flexible'],
      experienceTypes: ['casual', 'cafes-tea', 'bakery'],
      foodStyles: ['Moroccan', 'Cafe & Pastry', 'Tagine & Couscous'],
      cuisineTags: ['moroccan-traditional', 'cafe-pastry'],
      archetypeAffinity: ['social-collector', 'sensory-seeker', 'budget', 'first-timer', 'culture'],
      vibeTags: ['bustling', 'step-free', 'local-favorite'],
      crowdLevel: 'bustling'
    },

    // ── 2. FILTER ──
    filter: {
      pricePerPerson: 5.5,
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
      nearMedina: false,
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
        'vegetarian',
        'dry',
        'breakfast',
        'lunch',
        'dinner',
        'afternoon-tea',
        'cafes-tea',
        'cafe-pastry',
        'tea',
        'terrace',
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
      name: 'Restaurant Habous',
      neighborhood: 'Al Mouahidine',
      description:
        'A landmark bakery, pastry shop, and multi-level restaurant on Place Al-Mouahidine. Famous for Moroccan pastries, chicken pastilla, zaalouk, and prime square-facing terraces.',
      customStory:
        'Anchoring the corner of Place Al-Mouahidine, Habous draws families for evening promenade pastries, flaky chicken pastilla, and tea overlooking the square.',
      tip: 'You can pick pastries directly at the bakery counter and enjoy them on the terrace with mint tea. Come early for the freshest baked goods; service slows down when the square fills up.',
      badge: 'local',
      bestDishes: [
        'Chicken Pastilla',
        'Almond Ghriba & Moroccan Pastries',
        'Zaalouk & Kefta Tagine'
      ],
      pros: [
        'Unbeatable people-watching location right on Place Al-Mouahidine',
        'Wheelchair-accessible ground level and very affordable prices',
        'Huge selection from morning pastries to evening pastilla and tagines'
      ],
      cons: [
        'Slow, sometimes disorganized service during busy evening rushes',
        'Indoor cooling/AC is often weak or off on hot days',
        'Cash only, and occasional complaints about day-old counter pastries'
      ],
      knowBeforeYouGo: [
        'Cash only in Moroccan dirhams.',
        'Pick fresh morning batches directly at the pastry counter before ordering tea on the terrace.'
      ],
      viewType: 'city',
      languagesSpoken: ['Arabic', 'Berber / Amazigh', 'French', 'English'],
      bestTimeToVisit: 'Morning for fresh pastries or evening for square atmosphere',
      averageWaitMinutes: 10,
      exactAddressAndCoordinates: {
        address: 'Place Al-Mouahidine, Al Mouahidine, Ouarzazate 45000, Morocco',
        lat: 30.9188,
        lng: -6.9114
      },
      googleRating: 4.0,
      googleReviewCount: 1098,
      tripadvisorRating: 4.0,
      tripadvisorReviewCount: 380,
      theforkRating: 4.1,
      theforkReviewCount: 60,
      restaurantguruRating: 4.5,
      restaurantguruReviewCount: 1105,
      openTime: '07:00',
      closeTime: '00:00',
      weeklySchedule: [
        { day: 'Monday', openTime: '07:00', closeTime: '00:00', isClosed: false },
        { day: 'Tuesday', openTime: '07:00', closeTime: '00:00', isClosed: false },
        { day: 'Wednesday', openTime: '07:00', closeTime: '00:00', isClosed: false },
        { day: 'Thursday', openTime: '07:00', closeTime: '00:00', isClosed: false },
        { day: 'Friday', openTime: '07:00', closeTime: '00:00', isClosed: false },
        { day: 'Saturday', openTime: '07:00', closeTime: '00:00', isClosed: false },
        { day: 'Sunday', openTime: '07:00', closeTime: '00:00', isClosed: false }
      ],
      seasonalHoursNote: 'Open daily 07:00–00:00; lively post-sunset square crowd during Ramadan.',
      googleMapsUrl: 'https://maps.google.com/?q=Restaurant+Cafe+Habous+Ouarzazate',
      reservationMethod: ['walk-in', 'phone'],
      reservationContact: '+212661394402',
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
            id: 'bakery-pastilla-tagines',
            title: 'Bakery, Pastilla & Tagines',
            items: [
              { id: 'chicken-pastilla', name: 'Chicken Pastilla', price: 55, description: 'Traditional cinnamon-sugar dusted chicken and almond filo pie.' },
              { id: 'almond-ghriba-pastry-plate', name: 'Almond Ghriba & Pastry Plate', price: 30, description: 'Assorted traditional Moroccan honey and almond pastries.' },
              { id: 'zaalouk-kefta-tagine', name: 'Zaalouk & Kefta Tagine', price: 50, description: 'Smoky eggplant salad paired with spiced minced beef tagine.' }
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
        tag: 'Affordable Square Spot',
        tagColor: 'money',
        tone: 'good',
        description:
          'Budget-friendly pastry and bistro prices despite its prime Place Al-Mouahidine address; bring cash as cards aren’t supported.',
        state: 'verified'
      },
      {
        id: 'health-safety',
        title: 'Health & Safety',
        icon: 'droplets',
        tag: 'Pick Fresh Batches',
        tagColor: 'water',
        tone: 'caution',
        description:
          'Busy high-volume bakery and kitchen; pick fast-moving morning pastries or freshly cooked hot pastillas and tagines.',
        state: 'caution'
      },
      {
        id: 'culinary-authenticity',
        title: 'Culinary Authenticity',
        icon: 'chef',
        tag: 'Classic Pastries & Pastilla',
        tagColor: 'food',
        tone: 'good',
        description:
          'Popular for Moroccan almond cookies, zaalouk, and chicken pastilla alongside fast-food pizzas and shawarma; dry and halal.',
        state: 'verified'
      },
      {
        id: 'comfort-environment',
        title: 'Comfort & Atmosphere',
        icon: 'megaphone',
        tag: 'Vibrant Main Square',
        tagColor: 'safety',
        tone: 'good',
        description:
          'Calm by day and lively after dusk on Place Al-Mouahidine; wheelchair accessible downstairs, though indoor cooling can lag in heat.',
        state: 'verified'
      },
      {
        id: 'service-expectations',
        title: 'Service Expectations',
        icon: 'clock',
        tag: 'Can Be Slow & Chaotic',
        tagColor: 'safety',
        tone: 'caution',
        description:
          'High customer volume frequently causes delays and communication hiccups between bakery and terrace waiters—avoid if in a rush.',
        state: 'caution'
      }
    ],
    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: 'e-ouarzazate-15',
    city: 'ouarzazate',

    // ── 1. QUIZ ──
    quiz: {
      lifestyle: 'lean',
      groupTypes: ['solo', 'couple', 'family', 'kids-friendly', 'friends'],
      mealTypes: ['breakfast', 'lunch', 'dinner', 'flexible'],
      experienceTypes: ['casual', 'cafes-tea'],
      foodStyles: ['Mediterranean', 'Italian', 'Cafe & Pastry'],
      cuisineTags: ['international', 'cafe-pastry'],
      archetypeAffinity: ['modern-nomad', 'quiet-mystic', 'nomad', 'budget'],
      vibeTags: ['quiet', 'relaxed', 'step-free'],
      crowdLevel: 'balanced'
    },

    // ── 2. FILTER ──
    filter: {
      pricePerPerson: 8,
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
        'lunch',
        'dinner',
        'cafes-tea',
        'cafe-pastry',
        'coffee',
        'wifi',
        'ac',
        'delivery',
        'parking',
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
      name: 'Restaurant César',
      neighborhood: 'Centre-Ville',
      description:
        'A calm, contemporary cafe and bistro on Boulevard Moulay Abdellah. Serves budget-friendly breakfasts (20–30 MAD), espresso, teas, burgers, and Italian-inspired pasta with a dedicated non-smoking zone.',
      customStory:
        'One of Centre-Ville’s calmest air-conditioned indoor cafes, César stands out for offering a true non-smoking zone, fast Wi-Fi, and 20–30 MAD breakfast sets.',
      tip: 'One of the few modern cafes in Centre-Ville with a designated non-smoking section, reliable AC, and Wi-Fi for remote work.',
      badge: 'local',
      bestDishes: [
        'Full Morning Breakfast Set',
        'Italian Double Espresso',
        'Chicken Alfredo Pasta'
      ],
      pros: [
        'Clean, calm interior with AC, Wi-Fi, and dedicated non-smoking area',
        'Very affordable morning breakfast sets (20–30 MAD)',
        'Wheelchair accessible with parking nearby'
      ],
      cons: [
        'Occasional stockouts that can cause 15–20 minute waits',
        'Indoor-only vibe lacks scenic views',
        'Modest review volume compared with older landmarks'
      ],
      knowBeforeYouGo: [
        'Step-free ground access and dedicated non-smoking section inside.',
        'Cards and cash accepted.'
      ],
      viewType: 'interior',
      languagesSpoken: ['Arabic', 'French', 'English'],
      bestTimeToVisit: 'Morning from 08:00 for quiet breakfast',
      averageWaitMinutes: 5,
      exactAddressAndCoordinates: {
        address: 'Boulevard Moulay Abdellah, Centre-Ville, Ouarzazate 45000',
        lat: 30.9208,
        lng: -6.9090
      },
      googleRating: 4.0,
      googleReviewCount: 130,
      tripadvisorRating: 4.0,
      tripadvisorReviewCount: 40,
      theforkRating: 4.0,
      theforkReviewCount: 15,
      restaurantguruRating: 3.9,
      restaurantguruReviewCount: 125,
      openTime: '07:30',
      closeTime: '23:30',
      weeklySchedule: [
        { day: 'Monday', openTime: '07:30', closeTime: '23:30', isClosed: false },
        { day: 'Tuesday', openTime: '07:30', closeTime: '23:30', isClosed: false },
        { day: 'Wednesday', openTime: '07:30', closeTime: '23:30', isClosed: false },
        { day: 'Thursday', openTime: '07:30', closeTime: '23:30', isClosed: false },
        { day: 'Friday', openTime: '07:30', closeTime: '23:30', isClosed: false },
        { day: 'Saturday', openTime: '07:30', closeTime: '23:30', isClosed: false },
        { day: 'Sunday', openTime: '07:30', closeTime: '23:30', isClosed: false }
      ],
      seasonalHoursNote: 'Open daily 07:30–23:30.',
      googleMapsUrl: 'https://maps.google.com/?q=Cesar+Cafe+Ouarzazate',
      reservationMethod: ['walk-in', 'phone'],
      reservationContact: '+212524884129',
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
            id: 'breakfasts-coffee-pastas',
            title: 'Breakfasts, Coffee & Pastas',
            items: [
              { id: 'full-morning-breakfast-set', name: 'Full Morning Breakfast Set', price: 30, description: 'Bread, pastries, egg, juice, and hot espresso or mint tea.' },
              { id: 'italian-double-espresso', name: 'Italian Double Espresso', price: 18, description: 'Freshly pulled double shot espresso.' },
              { id: 'chicken-alfredo-pasta', name: 'Chicken Alfredo Pasta', price: 65, description: 'Creamy garlic parmesan pasta with seared chicken strips.' }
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
        tag: 'Great Breakfast Value',
        tagColor: 'money',
        tone: 'good',
        description:
          'Full breakfast menus with drinks run roughly 20–30 MAD; printed menu prices and credit cards accepted.',
        state: 'verified'
      },
      {
        id: 'health-safety',
        title: 'Health & Safety',
        icon: 'droplets',
        tag: 'Clean Modern Cafe',
        tagColor: 'water',
        tone: 'good',
        description:
          'Tidy modern kitchen and clean restrooms; food is cooked fresh to order.',
        state: 'verified'
      },
      {
        id: 'culinary-authenticity',
        title: 'Culinary Authenticity',
        icon: 'chef',
        tag: 'Modern Bistro Fare',
        tagColor: 'food',
        tone: 'good',
        description:
          'Focuses on espresso, tea selections, burgers, and pastas rather than traditional clay-pot Moroccan cuisine; dry and halal.',
        state: 'verified'
      },
      {
        id: 'comfort-environment',
        title: 'Comfort & Atmosphere',
        icon: 'megaphone',
        tag: 'Calm & Smoke-Free Option',
        tagColor: 'safety',
        tone: 'good',
        description:
          'Quiet, family-friendly modern room with air conditioning, Wi-Fi, wheelchair access, and a dedicated non-smoking section.',
        state: 'verified'
      },
      {
        id: 'service-expectations',
        title: 'Service Expectations',
        icon: 'clock',
        tag: 'Polite / Occasional Delay',
        tagColor: 'safety',
        tone: 'caution',
        description:
          'Friendly staff, though missing breakfast items can occasionally mean a 15–20 minute wait while they restock.',
        state: 'caution'
      }
    ],
    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: 'e-ouarzazate-16',
    city: 'ouarzazate',

    // ── 1. QUIZ ──
    quiz: {
      lifestyle: 'balanced',
      groupTypes: ['couple', 'family', 'kids-friendly', 'friends', 'seniors'],
      mealTypes: ['lunch', 'dinner'],
      experienceTypes: ['traditional', 'casual'],
      foodStyles: ['Moroccan', 'Tagine & Couscous'],
      cuisineTags: ['moroccan-traditional'],
      archetypeAffinity: ['history-weaver', 'first-timer', 'culture'],
      vibeTags: ['authentic', 'family-friendly', 'step-free'],
      crowdLevel: 'balanced'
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
      hasDelivery: false,
      hasParking: true,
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
        'dry',
        'lunch',
        'dinner',
        'traditional',
        'wifi',
        'ac',
        'medina',
        'parking',
        'family',
        'wheelchair-accessible',
        'step-free',
        'price-mid',
        'authentic',
        'ramadan-friendly'
      ],
      isHiddenGem: false,
      isTemporarilyHidden: true,
      verificationStatus: 'unverified'
    },

    // ── 3. UI ──
    ui: {
      name: 'Restaurant Oasis',
      neighborhood: 'Kasbah Taourirt',
      description:
        'Listed as a traditional Moroccan dining room near Taourirt Kasbah serving classic tagines, pastillas, and couscous for families and groups.',
      customStory:
        'Legacy directory entry near Kasbah Taourirt; kept hidden until an active in-town kitchen and phone number can be confirmed independently of Oasis de Fint.',
      tip: 'Verification Alert: Could not be confirmed at an active Ait Kdif / Kasbah Taourirt address in 2026 searches (most "Oasis" restaurants are in Fint Oasis or Aït Benhaddou). Hidden until verified.',
      badge: 'local-favorite',
      bestDishes: [
        'Chicken Couscous with Seven Vegetables',
        'Beef Tagine with Almonds',
        'Traditional Harira Soup'
      ],
      pros: [
        'Designed for group and family Moroccan meals near Taourirt',
        'Alcohol-free traditional menu'
      ],
      cons: [
        'Unverified active status and missing contact phone number',
        'Easy to confuse with Oasis de Fint (20 km away)'
      ],
      knowBeforeYouGo: [
        'Unverified in 2026 checks—confirm locally before visiting.'
      ],
      viewType: 'interior',
      languagesSpoken: ['Arabic', 'French', 'English'],
      bestTimeToVisit: 'Verify active location before visiting',
      averageWaitMinutes: 10,
      exactAddressAndCoordinates: {
        address: 'Near Kasbah Taourirt, Ouarzazate 45000, Morocco (Unverified)',
        lat: 30.9195,
        lng: -6.9005
      },
      googleRating: 4.1,
      googleReviewCount: 260,
      tripadvisorRating: 4.0,
      tripadvisorReviewCount: 120,
      theforkRating: 4.0,
      theforkReviewCount: 30,
      restaurantguruRating: 4.1,
      restaurantguruReviewCount: 260,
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
      seasonalHoursNote: 'Status unverified in 2026; hidden pending on-site confirmation.',
      googleMapsUrl: 'https://maps.google.com/?q=Restaurant+Oasis+Ouarzazate',
      reservationMethod: ['walk-in'],
      reservationContact: '',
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
            id: 'traditional-group-staples',
            title: 'Traditional Group Staples',
            items: [
              { id: 'seven-vegetable-chicken-couscous', name: 'Seven-Vegetable Chicken Couscous', price: 95, description: 'Steamed semolina topped with chicken and vegetables.' },
              { id: 'beef-tagine-with-almonds', name: 'Beef Tagine with Almonds', price: 110, description: 'Slow-cooked beef garnished with toasted almonds.' }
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
        tag: 'Unverified Listing',
        tagColor: 'money',
        tone: 'caution',
        description:
          'Listed around mid-range group menu prices, though current menu pricing and card acceptance remain unverified.',
        state: 'caution'
      },
      {
        id: 'health-safety',
        title: 'Health & Safety',
        icon: 'droplets',
        tag: 'Pending Verification',
        tagColor: 'water',
        tone: 'caution',
        description:
          'Hygiene and active kitchen operations could not be independently confirmed in 2026 checks.',
        state: 'caution'
      },
      {
        id: 'culinary-authenticity',
        title: 'Culinary Authenticity',
        icon: 'chef',
        tag: 'Group Moroccan Staples',
        tagColor: 'food',
        tone: 'good',
        description:
          'Traditional couscous, harira, and tagines aimed at visiting families and tour groups; dry and halal.',
        state: 'verified'
      },
      {
        id: 'comfort-environment',
        title: 'Comfort & Atmosphere',
        icon: 'megaphone',
        tag: 'Indoor Salon',
        tagColor: 'safety',
        tone: 'good',
        description:
          'Traditional zellige and arched indoor dining room suited for groups, without verified outdoor seating.',
        state: 'verified'
      },
      {
        id: 'service-expectations',
        title: 'Service Expectations',
        icon: 'clock',
        tag: 'Confirm Locally First',
        tagColor: 'safety',
        tone: 'caution',
        description:
          'No verified phone contact on file and possible confusion with Oasis de Fint—confirm locally before heading over.',
        state: 'caution'
      }
    ],
    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: 'e-ouarzazate-17',
    city: 'ouarzazate',

    // ── 1. QUIZ ──
    quiz: {
      lifestyle: 'balanced',
      groupTypes: ['solo', 'couple', 'family', 'kids-friendly', 'friends', 'business-friendly'],
      mealTypes: ['lunch', 'dinner'],
      experienceTypes: ['casual', 'hidden-gem'],
      foodStyles: ['Italian', 'Moroccan', 'Mediterranean'],
      cuisineTags: ['international', 'moroccan-traditional'],
      archetypeAffinity: ['sensory-seeker', 'social-collector', 'first-timer', 'culture'],
      vibeTags: ['relaxed', 'hidden-gem', 'step-free', 'local-favorite'],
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
      hasParking: true,
      nearMedina: false,
      nearBeach: false,
      nearCenter: true,
      hasEnglishStaff: true,
      hasFrenchStaff: true,
      ramadanFriendly: 'serves-lunch',
      closedDays: [],
      seatingTypes: ['indoor', 'terrace'],
      paymentMethods: ['cash', 'credit_card'],
      tags: [
        'vegetarian',
        'alcohol',
        'lunch',
        'dinner',
        'terrace',
        'wifi',
        'ac',
        'delivery',
        'parking',
        'family',
        'wheelchair-accessible',
        'step-free',
        'price-mid',
        'hidden-gem',
        'local-favorite',
        'ramadan-friendly'
      ],
      isHiddenGem: true,
      isTemporarilyHidden: false,
      verificationStatus: 'verified'
    },

    // ── 3. UI ──
    ui: {
      name: 'Restaurant Phoenix',
      neighborhood: 'Centre-Ville',
      description:
        "A welcoming Italian-Moroccan restaurant run by Nordine on Rue de l'ONEP behind Ouarzazate's City Hall (Hôtel de Ville). Loved by travelers needing a break from tagines for its fresh house-made ravioli, pesto gnocchi, roast lamb chops, and licensed wine.",
      customStory:
        'Tucked on quiet Rue de l’ONEP behind City Hall, host Nordine grows fresh garden basil on site to pair handmade Italian ravioli and gnocchi with chilled Moroccan wines.',
      tip: 'Located behind City Hall in Centre-Ville (not at Atlas Studios). Halal caution: a 2026 diner review noted ham served in a starter salad—halal-strict diners should confirm ingredients before ordering.',
      badge: 'local-favorite',
      bestDishes: [
        'House-Made Ravioli',
        'Fresh Garden Basil Pesto Pasta',
        'Roasted Lamb Chops'
      ],
      pros: [
        'Fresh house-made pasta, gnocchi, and basil picked from their garden',
        'Warm, accommodating host (Nordine) and prompt service even off-peak',
        'Plenty of parking, terrace views, and wine/beer available'
      ],
      cons: [
        'Not strictly halal (a recent review reported ham in a starter salad)',
        'Tucked behind City Hall, away from the main pedestrian avenue',
        'Mixed scores across directories (4.6 Google vs 3.1–3.9 Restaurant Guru)'
      ],
      knowBeforeYouGo: [
        'Not strictly halal—halal-observant guests should ask specifically about meat/charcuterie ingredients.',
        'Easy parking right outside behind Hôtel de Ville.'
      ],
      viewType: 'street',
      languagesSpoken: ['Arabic', 'French', 'English', 'Italian'],
      bestTimeToVisit: 'Lunch or dinner when craving handmade Italian food',
      averageWaitMinutes: 10,
      exactAddressAndCoordinates: {
        address: "Rue de l'ONEP (behind Hôtel de Ville), Centre-Ville, Ouarzazate 45000",
        lat: 30.9218,
        lng: -6.9078
      },
      googleRating: 4.6,
      googleReviewCount: 165,
      tripadvisorRating: 4.0,
      tripadvisorReviewCount: 60,
      theforkRating: 4.1,
      theforkReviewCount: 20,
      restaurantguruRating: 3.9,
      restaurantguruReviewCount: 166,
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
      seasonalHoursNote: 'Open daily 11:30–23:00, including lunches during Ramadan.',
      googleMapsUrl: 'https://maps.google.com/?q=Restaurant+Phoenix+Ouarzazate',
      reservationMethod: ['phone', 'email'],
      reservationContact: '+212524888313',
      bookingUrl: '',
      whatsappNumber: '',
      website: 'https://restaurant-phoenix.jimdo.com',
      instagram: 'not-available',
      menu: {
        currency: 'MAD',
        lastUpdated: '2026-12-12',
        serviceChargeIncluded: true,
        sections: [
          {
            id: 'house-made-pasta-grills',
            title: 'House-Made Pasta & Grills',
            items: [
              { id: 'house-made-ravioli', name: 'House-Made Ravioli', price: 110, description: 'Handmade stuffed pasta in fresh tomato-basil or cream sauce.' },
              { id: 'fresh-garden-basil-pesto-pasta', name: 'Fresh Garden Basil Pesto Pasta', price: 95, description: 'Gnocchi or spaghetti tossed in basil pesto picked from the garden.' },
              { id: 'roasted-lamb-chops', name: 'Roasted Lamb Chops', price: 150, description: 'Herb-seared lamb chops with roasted vegetables and wine jus.' }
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
        tag: 'Fair Value / Wine Extra',
        tagColor: 'money',
        tone: 'good',
        description:
          'Reasonably priced pastas and mains with plenty of parking; note that wine or multi-course dinners can run 300–400 MAD.',
        state: 'verified'
      },
      {
        id: 'health-safety',
        title: 'Health & Safety',
        icon: 'droplets',
        tag: 'Freshly Prepared',
        tagColor: 'water',
        tone: 'good',
        description:
          'Known for made-to-order pasta and herbs harvested from their small garden; clean terrace and indoor dining.',
        state: 'verified'
      },
      {
        id: 'culinary-authenticity',
        title: 'Culinary Authenticity',
        icon: 'chef',
        tag: 'Italian & Alcohol / Halal Check',
        tagColor: 'food',
        tone: 'caution',
        description:
          'Authentic house-made Italian pasta alongside Moroccan plates. Serves wine/beer, and a 2026 guest noted ham in a starter—verify if strict halal.',
        state: 'caution'
      },
      {
        id: 'comfort-environment',
        title: 'Comfort & Atmosphere',
        icon: 'megaphone',
        tag: 'Cozy & Quiet Street',
        tagColor: 'safety',
        tone: 'good',
        description:
          'Relaxed valley/river-facing terrace on a quiet street behind City Hall with easy parking and wheelchair access.',
        state: 'verified'
      },
      {
        id: 'service-expectations',
        title: 'Service Expectations',
        icon: 'clock',
        tag: 'Generous Hospitality',
        tagColor: 'safety',
        tone: 'good',
        description:
          'Prompt, creative staff; travelers praise Nordine for warmly welcoming guests even between peak meal hours.',
        state: 'verified'
      }
    ],
    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: 'e-ouarzazate-18',
    city: 'ouarzazate',

    // ── 1. QUIZ ──
    quiz: {
      lifestyle: 'balanced',
      groupTypes: ['couple', 'family', 'kids-friendly', 'seniors', 'large-groups'],
      mealTypes: ['lunch', 'dinner'],
      experienceTypes: ['traditional', 'casual'],
      foodStyles: ['Moroccan', 'Berber', 'Tagine & Couscous'],
      cuisineTags: ['moroccan-traditional'],
      archetypeAffinity: ['history-weaver', 'culture', 'first-timer'],
      vibeTags: ['authentic', 'relaxed'],
      crowdLevel: 'balanced'
    },

    // ── 2. FILTER ──
    filter: {
      pricePerPerson: 13,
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
        'alcohol',
        'lunch',
        'dinner',
        'traditional',
        'parking',
        'family',
        'price-mid',
        'authentic',
        'ramadan-friendly'
      ],
      isHiddenGem: false,
      isTemporarilyHidden: true,
      verificationStatus: 'unverified'
    },

    // ── 3. UI ──
    ui: {
      name: "Restaurant L'Étoile du Sud",
      neighborhood: 'Centre-Ville',
      description:
        'A long-standing traditional Moroccan restaurant historically operating in Centre-Ville (dating back to 1968), decorated with caidal velvet tents and Berber carpets and serving classic couscous, tagines, and Moroccan wines.',
      customStory:
        'Dating back to 1968 with velvet caidal salon decor, L’Étoile du Sud lacks verified 2025–2026 activity in Ouarzazate and remains hidden pending confirmation.',
      tip: 'Verification Alert: Only appears in legacy directories with no active 2025–2026 Ouarzazate reviews (modern results point to Tafraoute or Tinghir). Temporarily hidden pending verification.',
      badge: 'local-favorite',
      bestDishes: [
        'Royal Lamb Couscous',
        'Spiced Berber Beef Tagine',
        'Warm Harira with Dates'
      ],
      pros: [
        'Traditional caidal tent decor and licensed Moroccan wine selection',
        'Classic central Moroccan banquet-style dishes'
      ],
      cons: [
        'Unverified current operating status in Ouarzazate (no recent reviews)',
        'No verified phone contact, Wi-Fi, or AC listed'
      ],
      knowBeforeYouGo: [
        'Currently hidden on UI because active Ouarzazate operations cannot be confirmed.'
      ],
      viewType: 'interior',
      languagesSpoken: ['Arabic', 'French', 'English'],
      bestTimeToVisit: 'Verify open status locally before visiting',
      averageWaitMinutes: 10,
      exactAddressAndCoordinates: {
        address: 'Centre-Ville, Ouarzazate 45000, Morocco (Unverified)',
        lat: 30.9192,
        lng: -6.9118
      },
      googleRating: 4.1,
      googleReviewCount: 310,
      tripadvisorRating: 4.0,
      tripadvisorReviewCount: 180,
      theforkRating: 4.0,
      theforkReviewCount: 40,
      restaurantguruRating: 4.1,
      restaurantguruReviewCount: 310,
      openTime: '11:30',
      closeTime: '22:30',
      weeklySchedule: [
        { day: 'Monday', openTime: '11:30', closeTime: '22:30', isClosed: false },
        { day: 'Tuesday', openTime: '11:30', closeTime: '22:30', isClosed: false },
        { day: 'Wednesday', openTime: '11:30', closeTime: '22:30', isClosed: false },
        { day: 'Thursday', openTime: '11:30', closeTime: '22:30', isClosed: false },
        { day: 'Friday', openTime: '11:30', closeTime: '22:30', isClosed: false },
        { day: 'Saturday', openTime: '11:30', closeTime: '22:30', isClosed: false },
        { day: 'Sunday', openTime: '11:30', closeTime: '22:30', isClosed: false }
      ],
      seasonalHoursNote: 'Unverified in 2026; hidden pending on-site confirmation.',
      googleMapsUrl: 'https://maps.google.com/?q=L+Etoile+du+Sud+Ouarzazate',
      reservationMethod: ['walk-in'],
      reservationContact: '',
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
            id: 'banquet-moroccan-classics',
            title: 'Banquet Moroccan Classics',
            items: [
              { id: 'royal-lamb-couscous', name: 'Royal Lamb Couscous', price: 130, description: 'Steamed semolina with braised lamb and seven vegetables.' },
              { id: 'spiced-berber-beef-tagine', name: 'Spiced Berber Beef Tagine', price: 120, description: 'Clay-pot beef stewed with traditional spices.' }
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
        tag: 'Unverified Status',
        tagColor: 'money',
        tone: 'caution',
        description:
          'Legacy mid-range pricing; current menu prices and card acceptance cannot be verified without recent 2025–2026 reviews.',
        state: 'caution'
      },
      {
        id: 'health-safety',
        title: 'Health & Safety',
        icon: 'droplets',
        tag: 'Pending Verification',
        tagColor: 'water',
        tone: 'caution',
        description:
          'Active operations in Ouarzazate are currently unconfirmed, so hygiene cannot be recently benchmarked.',
        state: 'caution'
      },
      {
        id: 'culinary-authenticity',
        title: 'Culinary Authenticity',
        icon: 'chef',
        tag: 'Classic Caidal Dining',
        tagColor: 'food',
        tone: 'good',
        description:
          'Historically focused on ceremonial Moroccan couscous, harira, and tagines with licensed local wine.',
        state: 'verified'
      },
      {
        id: 'comfort-environment',
        title: 'Comfort & Atmosphere',
        icon: 'megaphone',
        tag: 'Traditional Tent Decor',
        tagColor: 'safety',
        tone: 'good',
        description:
          'Indoor velvet caidal salon atmosphere; no verified AC, outdoor terrace, or step-free access.',
        state: 'verified'
      },
      {
        id: 'service-expectations',
        title: 'Service Expectations',
        icon: 'clock',
        tag: 'Check Before Going',
        tagColor: 'safety',
        tone: 'caution',
        description:
          'No confirmed phone number and no recent traveler feedback in Ouarzazate—verify on the ground before planning a meal.',
        state: 'caution'
      }
    ],
    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: 'e-ouarzazate-19',
    city: 'ouarzazate',

    // ── 1. QUIZ ──
    quiz: {
      lifestyle: 'balanced',
      groupTypes: ['solo', 'couple', 'family', 'kids-friendly', 'friends'],
      mealTypes: ['breakfast', 'lunch', 'dinner', 'brunch'],
      experienceTypes: ['casual', 'rooftop'],
      foodStyles: ['Moroccan', 'Mediterranean', 'Berber'],
      cuisineTags: ['moroccan-traditional', 'international', 'cafe-pastry'],
      archetypeAffinity: ['sensory-seeker', 'history-weaver', 'adventure', 'first-timer', 'culture'],
      vibeTags: ['rooftop', 'sunset-view', 'step-free', 'local-favorite'],
      crowdLevel: 'balanced'
    },

    // ── 2. FILTER ──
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
      nearCenter: false,
      hasEnglishStaff: true,
      hasFrenchStaff: true,
      ramadanFriendly: 'serves-lunch',
      closedDays: [],
      seatingTypes: ['indoor', 'outdoor', 'rooftop', 'terrace'],
      paymentMethods: ['cash', 'credit_card'],
      tags: [
        'moroccan',
        'halal',
        'vegetarian',
        'alcohol',
        'breakfast',
        'brunch',
        'lunch',
        'dinner',
        'cafe-pastry',
        'rooftop',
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
      isTemporarilyHidden: true,
      verificationStatus: 'wrong-city'
    },

    // ── 3. UI ──
    ui: {
      name: 'Restaurant Bagdad Café',
      neighborhood: 'Aït Benhaddou',
      description:
        'A popular guesthouse restaurant located 200 meters from the famous Ksar of Aït Benhaddou (~32 km from Ouarzazate). Celebrated for film-inspired retro decor, poolside courtyard seating, rooftop terrace, and Berber dishes.',
      customStory:
        'Steps from the UNESCO Ksar of Aït Benhaddou (~32 km northwest of Ouarzazate), Bagdad Café mixes retro movie memorabilia with rooftop Ksar views.',
      tip: 'Location Note: Located in Aït Benhaddou (a 30–35 min drive from Ouarzazate), so it is hidden from city-center Ouarzazate results. Ideal lunch or sunset dinner stop when visiting the Ksar.',
      badge: 'local-favorite',
      bestDishes: [
        'Spiced Berber Egg Tagine',
        'Traditional Chicken Tagine with Almonds',
        'Fresh Melon Salad'
      ],
      pros: [
        '200m walk from Aït Benhaddou Ksar with rooftop, garden, and pool views',
        'Outstanding guest ratings (4.8 Tripadvisor / 9.5–9.6 hotel platforms)',
        'Licensed bar/lounge, free on-site parking, and warm staff'
      ],
      cons: [
        '32 km outside Ouarzazate—not reachable without a car/taxi/tour',
        'Busy midday when Aït Benhaddou day-trippers arrive',
        'Slightly higher than roadside village cafés'
      ],
      knowBeforeYouGo: [
        'Located in Aït Benhaddou (~32 km from Ouarzazate); flagged wrong-city so it stays hidden from Ouarzazate town searches.'
      ],
      viewType: 'mountain',
      languagesSpoken: ['Arabic', 'Berber / Amazigh', 'French', 'English'],
      bestTimeToVisit: 'Sunset or post-Ksar lunch around 14:00',
      averageWaitMinutes: 10,
      exactAddressAndCoordinates: {
        address: '200m from Ksar Aït Benhaddou, Aït Benhaddou 45122 (~32 km NW of Ouarzazate)',
        lat: 31.0458,
        lng: -7.1292
      },
      googleRating: 4.6,
      googleReviewCount: 520,
      tripadvisorRating: 4.8,
      tripadvisorReviewCount: 609,
      theforkRating: 4.7,
      theforkReviewCount: 50,
      restaurantguruRating: 4.7,
      restaurantguruReviewCount: 650,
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
      seasonalHoursNote: 'Flagged wrong-city (Aït Benhaddou, 32 km NW of Ouarzazate).',
      googleMapsUrl: 'https://maps.google.com/?q=Restaurant+Bagdad+Cafe+Ait+Benhaddou',
      reservationMethod: ['phone', 'walk-in'],
      reservationContact: '+212662771218',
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
            id: 'ksar-day-trip-plates',
            title: 'Ksar Day-Trip Plates',
            items: [
              { id: 'spiced-berber-egg-tagine', name: 'Spiced Berber Egg Tagine', price: 75, description: 'Tomato-pepper tagine baked with spiced herbs and eggs.' },
              { id: 'chicken-tagine-with-almonds', name: 'Chicken Tagine with Almonds', price: 115, description: 'Slow-cooked chicken glazed with roasted almonds.' }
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
        tag: 'Fair Day-Trip Value',
        tagColor: 'money',
        tone: 'good',
        description:
          'Praised for exceptional value near a UNESCO site; free parking on site and clear pricing, though carry cash as backup.',
        state: 'verified'
      },
      {
        id: 'health-safety',
        title: 'Health & Safety',
        icon: 'droplets',
        tag: 'Clean Guesthouse Kitchen',
        tagColor: 'water',
        tone: 'good',
        description:
          'Well-maintained boutique guesthouse kitchen with strong cleanliness reviews and freshly prepared meals.',
        state: 'verified'
      },
      {
        id: 'culinary-authenticity',
        title: 'Culinary Authenticity',
        icon: 'chef',
        tag: 'Berber & Bar Options',
        tagColor: 'food',
        tone: 'good',
        description:
          'Serves authentic Berber tagines, couscous, and breakfasts alongside a licensed bar/lounge for cold beer or wine.',
        state: 'verified'
      },
      {
        id: 'comfort-environment',
        title: 'Comfort & Atmosphere',
        icon: 'megaphone',
        tag: '32 km Out / Pool & Roof',
        tagColor: 'safety',
        tone: 'caution',
        description:
          'Charming film-themed decor with pool, garden, and rooftop terrace—just note it is in Aït Benhaddou, 30+ minutes from Ouarzazate.',
        state: 'caution'
      },
      {
        id: 'service-expectations',
        title: 'Service Expectations',
        icon: 'clock',
        tag: 'Friendly Multilingual Team',
        tagColor: 'safety',
        tone: 'good',
        description:
          'Warm, multilingual hospitality with wheelchair-accessible parking; call ahead if arriving with a larger group.',
        state: 'verified'
      }
    ],
    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: 'e-ouarzazate-20',
    city: 'ouarzazate',

    // ── 1. QUIZ ──
    quiz: {
      lifestyle: 'premium',
      groupTypes: ['couple', 'family', 'kids-friendly', 'seniors', 'business-friendly'],
      mealTypes: ['breakfast', 'lunch', 'dinner'],
      experienceTypes: ['fine-dining', 'traditional', 'romantic'],
      foodStyles: ['Moroccan', 'Mediterranean', 'International'],
      cuisineTags: ['moroccan-traditional', 'international'],
      archetypeAffinity: ['luxury-curator', 'quiet-mystic', 'luxury', 'culture'],
      vibeTags: ['quiet', 'tranquil', 'step-free', 'courtyard'],
      crowdLevel: 'quiet'
    },

    // ── 2. FILTER ──
    filter: {
      pricePerPerson: 38,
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
      seatingTypes: ['indoor', 'terrace', 'courtyard'],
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
        'courtyard',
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
      isTemporarilyHidden: true,
      verificationStatus: 'wrong-city'
    },

    // ── 3. UI ──
    ui: {
      name: 'Restaurant Riad Ksar Ighnda',
      neighborhood: 'Aït Benhaddou',
      description:
        'An opulent, fortress-style riad restaurant in Douar Asfalou on the edge of the Aït Benhaddou desert valley (~28 km from Ouarzazate). Serves chef-elevated Moroccan stews, international dishes, and cocktails overlooking the High Atlas.',
      customStory:
        'Rising like an adobe desert citadel in Douar Asfalou near Aït Benhaddou, Ksar Ighnda pairs High Atlas sunsets with gourmet dining (~28 km from Ouarzazate).',
      tip: 'Location Note: Located in Douar Asfalou near Aït Benhaddou, not inside Ouarzazate city. Ideal luxury dinner or sunset drink stop after touring the UNESCO Ksar.',
      badge: 'splurge',
      bestDishes: [
        'Slow-Cooked Lamb Shoulder',
        'Saffron Braised Chicken',
        'Traditional Moroccan Salad Medley'
      ],
      pros: [
        'Dramatic kasbah-fortress architecture and High Atlas valley vistas',
        'Full cocktail bar, Moroccan wine list, pool courtyard, and spa amenities',
        'Warm front-of-house staff and refined plating'
      ],
      cons: [
        'Located ~28 km outside Ouarzazate in Douar Asfalou (requires transport)',
        'High splurge pricing compared with local Aït Benhaddou eateries',
        'Some 2026 guests note minor property maintenance/pool-heating gaps'
      ],
      knowBeforeYouGo: [
        'Located ~28 km northwest of Ouarzazate near Aït Benhaddou; flagged wrong-city for Ouarzazate city search.'
      ],
      viewType: 'mountain',
      languagesSpoken: ['Arabic', 'French', 'English'],
      bestTimeToVisit: 'Sunset cocktails and dinner from 18:30',
      averageWaitMinutes: 5,
      exactAddressAndCoordinates: {
        address: 'Douar Asfalou, Aït Benhaddou 45122 (~28 km NW of Ouarzazate)',
        lat: 31.0124,
        lng: -7.1225
      },
      googleRating: 4.4,
      googleReviewCount: 822,
      tripadvisorRating: 4.8,
      tripadvisorReviewCount: 528,
      theforkRating: 4.6,
      theforkReviewCount: 80,
      restaurantguruRating: 4.6,
      restaurantguruReviewCount: 822,
      openTime: '07:30',
      closeTime: '23:30',
      weeklySchedule: [
        { day: 'Monday', openTime: '07:30', closeTime: '23:30', isClosed: false },
        { day: 'Tuesday', openTime: '07:30', closeTime: '23:30', isClosed: false },
        { day: 'Wednesday', openTime: '07:30', closeTime: '23:30', isClosed: false },
        { day: 'Thursday', openTime: '07:30', closeTime: '23:30', isClosed: false },
        { day: 'Friday', openTime: '07:30', closeTime: '23:30', isClosed: false },
        { day: 'Saturday', openTime: '07:30', closeTime: '23:30', isClosed: false },
        { day: 'Sunday', openTime: '07:30', closeTime: '23:30', isClosed: false }
      ],
      seasonalHoursNote: 'Flagged wrong-city (Douar Asfalou / Aït Benhaddou).',
      googleMapsUrl: 'https://maps.google.com/?q=Ksar+Ighnda+Ait+Benhaddou',
      reservationMethod: ['phone', 'website'],
      reservationContact: '+212641114555',
      bookingUrl: 'https://www.ksarighnda.com',
      whatsappNumber: '',
      website: 'https://www.ksarighnda.com',
      instagram: 'not-available',
      menu: {
        currency: 'MAD',
        lastUpdated: '2026-12-12',
        serviceChargeIncluded: true,
        sections: [
          {
            id: 'gourmet-atlas-dining',
            title: 'Gourmet Atlas Dining',
            items: [
              { id: 'slow-cooked-lamb-shoulder', name: 'Slow-Cooked Lamb Shoulder', price: 280, description: 'Confit desert lamb shoulder with saffron jus.' },
              { id: 'saffron-braised-chicken', name: 'Saffron Braised Chicken', price: 210, description: 'Free-range chicken braised with Taliouine saffron.' }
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
        tag: 'Luxury Resort Pricing',
        tagColor: 'money',
        tone: 'good',
        description:
          'Resort-level pricing (~$35–40+ per person plus cocktails/wine); credit cards accepted and free private parking provided.',
        state: 'verified'
      },
      {
        id: 'health-safety',
        title: 'Health & Safety',
        icon: 'droplets',
        tag: 'High Resort Standards',
        tagColor: 'water',
        tone: 'caution',
        description:
          'Professional hotel kitchen using fresh local produce, though a few recent 2026 visitors noted general grounds maintenance could be sharper.',
        state: 'caution'
      },
      {
        id: 'culinary-authenticity',
        title: 'Culinary Authenticity',
        icon: 'chef',
        tag: 'Elevated Moroccan-Fusion',
        tagColor: 'food',
        tone: 'good',
        description:
          'Chef-plated Moroccan lamb, saffron chicken, and international dishes alongside a full cocktail and wine bar.',
        state: 'verified'
      },
      {
        id: 'comfort-environment',
        title: 'Comfort & Atmosphere',
        icon: 'megaphone',
        tag: '28 km Out / Quiet Oasis',
        tagColor: 'safety',
        tone: 'caution',
        description:
          'Serene desert fortress terrace with Atlas views, AC, and Wi-Fi—just remember it sits near Aït Benhaddou rather than Ouarzazate town.',
        state: 'caution'
      },
      {
        id: 'service-expectations',
        title: 'Service Expectations',
        icon: 'clock',
        tag: 'Reserve Ahead',
        tagColor: 'safety',
        tone: 'good',
        description:
          'Attentive, polite dining staff; non-staying guests should book via +212 641 114 555 or ksarighnda.com beforehand.',
        state: 'verified'
      }
    ],
    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: 'e-ouarzazate-21',
    city: 'ouarzazate',

    // ── 1. QUIZ ──
    quiz: {
      lifestyle: 'balanced',
      groupTypes: ['solo', 'couple', 'family', 'kids-friendly', 'friends', 'large-groups'],
      mealTypes: ['breakfast', 'lunch', 'dinner', 'drinks'],
      experienceTypes: ['casual', 'fine-dining'],
      foodStyles: ['Moroccan', 'International', 'Mediterranean'],
      cuisineTags: ['moroccan-traditional', 'international'],
      archetypeAffinity: ['social-collector', 'sensory-seeker', 'first-timer', 'culture', 'adventure'],
      vibeTags: ['step-free', 'relaxed', 'shaded', 'family-friendly'],
      crowdLevel: 'balanced'
    },

    // ── 2. FILTER ──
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
      seatingTypes: ['indoor', 'terrace', 'outdoor'],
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
        'terrace',
        'wifi',
        'ac',
        'parking',
        'family',
        'family-friendly',
        'wheelchair-accessible',
        'step-free',
        'price-mid',
        'ramadan-friendly'
      ],
      isHiddenGem: false,
      isTemporarilyHidden: false,
      verificationStatus: 'verified'
    },

    // ── 3. UI ──
    ui: {
      name: 'Wall of Fame (Oscar Hotel by Atlas Studios)',
      neighborhood: 'Cinema Studios',
      description:
        'Located inside the 4-star Oscar Hotel right beside Atlas Film Studios on Km 5 Route de Marrakech. Pairs cinema-set decor with a shaded poolside terrace, Red Carpet bar, Moroccan tagines, and international brasserie dishes.',
      customStory:
        'Just 100 meters from the gates of Atlas Film Studios, Wall of Fame lets movie-set visitors step straight off the backlot into air-conditioned comfort, poolside grills, and cold drinks.',
      tip: 'Ideal lunch or evening drink stop right after touring Atlas Studios. Free private parking and full credit card acceptance on site.',
      badge: 'local-favorite',
      bestDishes: [
        'Beef Tagine with Prunes',
        'Grilled Chicken Brochettes',
        'Breakfast Buffet Spread'
      ],
      pros: [
        '100m walk from Atlas Film Studios with ample free private parking',
        'Shaded poolside terrace, air-conditioned dining hall, and licensed bar',
        'Accepts Visa, Mastercard, and cash with multilingual hotel staff'
      ],
      cons: [
        'Hotel restaurant pricing is higher than central Ouarzazate eateries',
        '5 km west of Centre-Ville (requires taxi or car)',
        'Menu leans toward standardized hotel fare when tour groups arrive'
      ],
      knowBeforeYouGo: [
        'Easy walking distance from Atlas Film Studios; free private parking.',
        'Visa and Mastercard accepted; serves beer and wine at the Red Carpet bar.'
      ],
      viewType: 'pool',
      languagesSpoken: ['Arabic', 'French', 'English'],
      bestTimeToVisit: 'Lunch around 13:00 after an Atlas Studios tour',
      averageWaitMinutes: 10,
      exactAddressAndCoordinates: {
        address: 'Oscar Hotel by Atlas Studios, Km 5 Route de Marrakech, Ouarzazate 45000',
        lat: 30.9412,
        lng: -6.9565
      },
      googleRating: 4.0,
      googleReviewCount: 555,
      tripadvisorRating: 4.1,
      tripadvisorReviewCount: 320,
      theforkRating: 4.1,
      theforkReviewCount: 30,
      restaurantguruRating: 4.2,
      restaurantguruReviewCount: 240,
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
      seasonalHoursNote: 'Open daily 07:00–23:00, including lunches during Ramadan.',
      googleMapsUrl: 'https://maps.google.com/?q=Oscar+Hotel+by+Atlas+Studios+Ouarzazate',
      reservationMethod: ['phone', 'email', 'website'],
      reservationContact: '+212524882212',
      bookingUrl: 'https://oscarhotelbyatlasstudios.com',
      whatsappNumber: '',
      website: 'https://oscarhotelbyatlasstudios.com',
      instagram: 'not-available',
      menu: {
        currency: 'MAD',
        lastUpdated: '2026-12-12',
        serviceChargeIncluded: true,
        sections: [
          {
            id: 'studio-terrace-hotel-classics',
            title: 'Studio Terrace & Hotel Classics',
            items: [
              { id: 'beef-tagine-with-prunes', name: 'Beef Tagine with Prunes', price: 145, description: 'Slow-cooked beef with caramelized prunes and toasted almonds.' },
              { id: 'grilled-chicken-brochettes', name: 'Grilled Chicken Brochettes', price: 130, description: 'Charcoal skewers with spiced rice, grilled tomato, and fries.' },
              { id: 'breakfast-buffet-spread', name: 'Breakfast Buffet Spread', price: 110, description: 'Moroccan and continental breakfast buffet.' }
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
        tag: '4-Star Hotel Pricing',
        tagColor: 'money',
        tone: 'good',
        description:
          'Printed hotel pricing with Visa/Mastercard accepted and free on-site parking, though pricier than downtown cafes.',
        state: 'verified'
      },
      {
        id: 'health-safety',
        title: 'Health & Safety',
        icon: 'droplets',
        tag: 'Clean Hotel Kitchen',
        tagColor: 'water',
        tone: 'good',
        description:
          'International 4-star hotel food-safety standards, clean restrooms, and bottled drinks.',
        state: 'verified'
      },
      {
        id: 'culinary-authenticity',
        title: 'Culinary Authenticity',
        icon: 'chef',
        tag: 'Moroccan-International',
        tagColor: 'food',
        tone: 'good',
        description:
          'Reliable Moroccan classics alongside burgers, salads, and pastas; likely halal food with alcohol served at the Red Carpet bar.',
        state: 'verified'
      },
      {
        id: 'comfort-environment',
        title: 'Comfort & Atmosphere',
        icon: 'megaphone',
        tag: 'Cinema Decor & Pool',
        tagColor: 'safety',
        tone: 'good',
        description:
          'Film memorabilia inside, breezy shaded poolside patio outside, AC, Wi-Fi, and easy studio proximity.',
        state: 'verified'
      },
      {
        id: 'service-expectations',
        title: 'Service Expectations',
        icon: 'clock',
        tag: 'Professional Staff',
        tagColor: 'safety',
        tone: 'good',
        description:
          'English- and French-speaking reception and restaurant staff used to studio crews and international tour schedules.',
        state: 'verified'
      }
    ],
    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: 'e-ouarzazate-22',
    city: 'ouarzazate',

    // ── 1. QUIZ ──
    quiz: {
      lifestyle: 'balanced',
      groupTypes: ['couple', 'family', 'kids-friendly', 'friends', 'seniors'],
      mealTypes: ['dinner', 'afternoon-tea'],
      experienceTypes: ['traditional', 'rooftop', 'hidden-gem'],
      foodStyles: ['Moroccan', 'Berber', 'Tagine & Couscous'],
      cuisineTags: ['moroccan-traditional'],
      archetypeAffinity: ['history-weaver', 'quiet-mystic', 'sensory-seeker', 'culture', 'first-timer', 'adventure'],
      vibeTags: ['authentic', 'rooftop', 'sunset-view', 'hidden-gem', 'quiet'],
      crowdLevel: 'quiet'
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
      seatingTypes: ['indoor', 'rooftop', 'terrace'],
      paymentMethods: ['cash'],
      tags: [
        'moroccan',
        'halal',
        'vegetarian',
        'dry',
        'dinner',
        'afternoon-tea',
        'traditional',
        'rooftop',
        'terrace',
        'sunset-view',
        'wifi',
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

    // ── 3. UI ──
    ui: {
      name: 'La Table du Berbère (Riad Chay)',
      neighborhood: 'Cinema Studios',
      description:
        'An acclaimed Amazigh home-cooking table inside Riad Chay near Tifoultoute, five minutes from Atlas Studios. Ranked #1 in local 2026 culinary guides for garden-grown vegetables, hand-rolled couscous, rfissa, and slow-cooked clay-pot tagines.',
      customStory:
        'Set on the edge of Tifoultoute five minutes from Atlas Studios, Riad Chay’s intimate kitchen harvests garden herbs for reserved 3-course Amazigh feasts.',
      tip: 'Dinner (18:00–22:00) is by reservation only via WhatsApp (+212 661 70 38 86) or website, priced around 150–200 MAD for a 3-course set menu. The rooftop tea terrace is open from 08:00 to 22:00.',
      badge: 'hidden-gem',
      bestDishes: [
        'Hand-Rolled Seven-Vegetable Couscous',
        'Traditional Berber Chicken Rfissa',
        'Sweet & Savory Chicken Pastilla'
      ],
      pros: [
        'Authentic small-batch farm-to-table Berber dishes cooked fresh to order',
        'Great value 3-course regional menu (150–200 MAD)',
        'Warm family-style hospitality and quiet rooftop views near Tifoultoute'
      ],
      cons: [
        'Dinner requires advance reservation (walk-ins rarely accommodated)',
        'Cash only and about 5–10 minutes west of Centre-Ville',
        'Dinner service starts at 18:00 only'
      ],
      knowBeforeYouGo: [
        'WhatsApp +212 661 70 38 86 earlier in the day to reserve your 3-course dinner.',
        'Cash only in Moroccan dirhams.'
      ],
      viewType: 'mountain',
      languagesSpoken: ['Arabic', 'Berber / Amazigh', 'French', 'English'],
      bestTimeToVisit: 'Sunset tea at 17:30 followed by reserved 18:30 dinner',
      averageWaitMinutes: 5,
      exactAddressAndCoordinates: {
        address: 'Riad Chay, Tifoultoute (5 min from Atlas Studios), Ouarzazate 45000',
        lat: 30.9255,
        lng: -6.9885
      },
      googleRating: 4.9,
      googleReviewCount: 185,
      tripadvisorRating: 4.9,
      tripadvisorReviewCount: 95,
      theforkRating: 4.8,
      theforkReviewCount: 25,
      restaurantguruRating: 4.9,
      restaurantguruReviewCount: 160,
      openTime: '18:00',
      closeTime: '22:00',
      weeklySchedule: [
        { day: 'Monday', openTime: '18:00', closeTime: '22:00', isClosed: false },
        { day: 'Tuesday', openTime: '18:00', closeTime: '22:00', isClosed: false },
        { day: 'Wednesday', openTime: '18:00', closeTime: '22:00', isClosed: false },
        { day: 'Thursday', openTime: '18:00', closeTime: '22:00', isClosed: false },
        { day: 'Friday', openTime: '18:00', closeTime: '22:00', isClosed: false },
        { day: 'Saturday', openTime: '18:00', closeTime: '22:00', isClosed: false },
        { day: 'Sunday', openTime: '18:00', closeTime: '22:00', isClosed: false }
      ],
      seasonalHoursNote: 'Reserved dinners 18:00–22:00 daily; rooftop tea terrace open 08:00–22:00.',
      googleMapsUrl: 'https://maps.google.com/?q=La+Table+du+Berbere+Riad+Chay+Ouarzazate',
      reservationMethod: ['whatsapp', 'phone', 'website', 'email'],
      reservationContact: '+212661703886',
      bookingUrl: 'https://latableduberbere.com',
      whatsappNumber: '+212661703886',
      website: 'https://latableduberbere.com',
      instagram: 'not-available',
      menu: {
        currency: 'MAD',
        lastUpdated: '2026-12-12',
        serviceChargeIncluded: true,
        sections: [
          {
            id: 'reserved-3-course-amazigh-feast',
            title: 'Reserved 3-Course Amazigh Feast',
            items: [
              { id: 'hand-rolled-seven-vegetable-couscous', name: 'Hand-Rolled Seven-Vegetable Couscous', price: 160, description: 'Small-batch hand-rolled semolina steamed over seasonal garden vegetables.' },
              { id: 'traditional-berber-chicken-rfissa', name: 'Traditional Berber Chicken Rfissa', price: 180, description: 'Slow-cooked fenugreek and lentil chicken served over shredded msemen.' },
              { id: '3-course-berber-set-dinner', name: '3-Course Berber Set Dinner', price: 190, description: 'Homemade soup or salads, signature Berber main, dessert, and mint tea.' }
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
        tag: 'Fixed 150–200 MAD Set',
        tagColor: 'money',
        tone: 'good',
        description:
          'Clear 3-course menu pricing confirmed upon WhatsApp booking; carry Moroccan dirhams in cash for payment.',
        state: 'verified'
      },
      {
        id: 'health-safety',
        title: 'Health & Safety',
        icon: 'droplets',
        tag: 'Fresh Garden Ingredients',
        tagColor: 'water',
        tone: 'good',
        description:
          'Meals are cooked fresh per reservation using local produce and garden herbs in a spotless boutique riad kitchen.',
        state: 'verified'
      },
      {
        id: 'culinary-authenticity',
        title: 'Culinary Authenticity',
        icon: 'chef',
        tag: 'Genuine Amazigh Kitchen',
        tagColor: 'food',
        tone: 'good',
        description:
          'Rare chance to taste authentic rfissa, hand-rolled couscous, and slow clay-pot tagines rather than tourist-strip repeats; 100% halal and dry.',
        state: 'verified'
      },
      {
        id: 'comfort-environment',
        title: 'Comfort & Atmosphere',
        icon: 'megaphone',
        tag: 'Quiet Riad & Rooftop',
        tagColor: 'safety',
        tone: 'good',
        description:
          'Peaceful rural-edge riad atmosphere with panoramic terrace views, away from city traffic.',
        state: 'verified'
      },
      {
        id: 'service-expectations',
        title: 'Service Expectations',
        icon: 'clock',
        tag: 'Reservation Required',
        tagColor: 'safety',
        tone: 'caution',
        description:
          'Message via WhatsApp (+212 661 70 38 86) earlier in the day or the day before so they prepare your dishes fresh.',
        state: 'caution'
      }
    ],
    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: 'e-ouarzazate-23',
    city: 'ouarzazate',

    // ── 1. QUIZ ──
    quiz: {
      lifestyle: 'premium',
      groupTypes: ['couple', 'family', 'kids-friendly', 'seniors', 'business-friendly'],
      mealTypes: ['lunch', 'dinner', 'drinks'],
      experienceTypes: ['fine-dining', 'traditional'],
      foodStyles: ['Moroccan', 'Tagine & Couscous'],
      cuisineTags: ['moroccan-traditional'],
      archetypeAffinity: ['luxury-curator', 'history-weaver', 'luxury', 'culture'],
      vibeTags: ['tranquil', 'step-free', 'quiet', 'authentic'],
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
      paymentMethods: ['cash', 'credit_card', 'visa', 'mastercard'],
      tags: [
        'moroccan',
        'halal',
        'vegetarian',
        'alcohol',
        'drinks',
        'lunch',
        'dinner',
        'fine-dining',
        'traditional',
        'terrace',
        'wifi',
        'ac',
        'parking',
        'family',
        'couple',
        'wheelchair-accessible',
        'step-free',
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
      name: 'La Maison Arabe (Le Berbère Palace)',
      neighborhood: 'Hay Al Mansour',
      description:
        "The flagship à la carte Moroccan dining salon inside Ouarzazate's historic 5-star Berbère Palace in Quartier Mansour Eddahbi. Features hand-painted zouaque ceilings, refined Moroccan classics, and access to the hotel's piano bar.",
      customStory:
        'Set inside Ouarzazate’s storied 5-star movie-star hotel, La Maison Arabe serves classic pastilla and saffron tagines beneath hand-painted cedarwood zouaque ceilings.',
      tip: 'Best for travelers seeking 5-star hotel comfort, licensed cocktails/wine, and wheelchair accessibility; note that hotel dining prices are steep compared to town.',
      badge: 'splurge',
      bestDishes: [
        'Royal Lamb & Vegetable Couscous',
        'Almond Chicken Pastilla',
        'Saffron Beef Tagine'
      ],
      pros: [
        'Grand 5-star Moroccan salon with AC, Wi-Fi, valet/free parking, and wheelchair access',
        'Licensed wine and cocktail service (plus poolside Italian restaurant and piano bar on site)',
        'Convenient split hours for lunch (11:00–15:00) and dinner (19:00–23:00)'
      ],
      cons: [
        '5-star luxury pricing with occasional guest critiques on value-for-money',
        'Can feel formal or quiet outside peak tour season',
        'Better suited to relaxed luxury evenings than quick meals'
      ],
      knowBeforeYouGo: [
        'Lunch runs 11:00–15:00 and dinner runs 19:00–23:00.',
        'Visa and Mastercard accepted; call ahead if arriving as non-residents.'
      ],
      viewType: 'garden',
      languagesSpoken: ['Arabic', 'French', 'English'],
      bestTimeToVisit: 'Dinner from 19:30 with a pre-dinner drink at the piano bar',
      averageWaitMinutes: 10,
      exactAddressAndCoordinates: {
        address: 'Le Berbère Palace, Quartier Mansour Eddahbi, Hay Al Mansour, Ouarzazate 45000',
        lat: 30.9218,
        lng: -6.9175
      },
      googleRating: 4.2,
      googleReviewCount: 380,
      tripadvisorRating: 4.1,
      tripadvisorReviewCount: 290,
      theforkRating: 4.2,
      theforkReviewCount: 35,
      restaurantguruRating: 4.2,
      restaurantguruReviewCount: 210,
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
      seasonalHoursNote: 'Lunch 11:00–15:00 and dinner 19:00–23:00 daily.',
      googleMapsUrl: 'https://maps.google.com/?q=Le+Berbere+Palace+Ouarzazate',
      reservationMethod: ['phone', 'website'],
      reservationContact: '+212524883105',
      bookingUrl: 'https://www.berberepalace.com',
      whatsappNumber: '',
      website: 'https://www.berberepalace.com',
      instagram: 'not-available',
      menu: {
        currency: 'MAD',
        lastUpdated: '2026-12-12',
        serviceChargeIncluded: true,
        sections: [
          {
            id: 'palace-moroccan-dining',
            title: 'Palace Moroccan Dining',
            items: [
              { id: 'royal-lamb-vegetable-couscous', name: 'Royal Lamb & Vegetable Couscous', price: 240, description: 'Classic palace couscous with tender lamb and sweet caramelized tfaya.' },
              { id: 'almond-chicken-pastilla', name: 'Almond Chicken Pastilla', price: 165, description: 'Crisp filo pie filled with spiced chicken and toasted almonds.' },
              { id: 'saffron-beef-tagine', name: 'Saffron Beef Tagine', price: 250, description: 'Slow-cooked beef braised with Taliouine saffron and prunes.' }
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
        tag: '5-Star Splurge Pricing',
        tagColor: 'money',
        tone: 'good',
        description:
          'Expect 5-star hotel rates and wine markups; credit cards are accepted and billing is itemized.',
        state: 'verified'
      },
      {
        id: 'health-safety',
        title: 'Health & Safety',
        icon: 'droplets',
        tag: '5-Star Hygiene',
        tagColor: 'water',
        tone: 'good',
        description:
          'Large luxury resort kitchen operating under strict hygiene protocols with spotless facilities.',
        state: 'verified'
      },
      {
        id: 'culinary-authenticity',
        title: 'Culinary Authenticity',
        icon: 'chef',
        tag: 'Classic Hotel Moroccan',
        tagColor: 'food',
        tone: 'good',
        description:
          'Refined Moroccan standards (pastilla, tagines, couscous) tailored for international luxury travelers; serves alcohol.',
        state: 'verified'
      },
      {
        id: 'comfort-environment',
        title: 'Comfort & Atmosphere',
        icon: 'megaphone',
        tag: 'Ornate & Accessible',
        tagColor: 'safety',
        tone: 'good',
        description:
          'Plush air-conditioned salon with painted cedarwood ceilings, Wi-Fi, wheelchair access, and serene palm-courtyard grounds.',
        state: 'verified'
      },
      {
        id: 'service-expectations',
        title: 'Service Expectations',
        icon: 'clock',
        tag: 'Formal & Polished',
        tagColor: 'safety',
        tone: 'good',
        description:
          'Multilingual hotel dining service; call +212 524 88 31 05 if arriving as non-staying dinner guests.',
        state: 'verified'
      }
    ],
    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: 'e-ouarzazate-24',
    city: 'ouarzazate',

    // ── 1. QUIZ ──
    quiz: {
      lifestyle: 'premium',
      groupTypes: ['couple', 'family', 'kids-friendly', 'friends', 'seniors'],
      mealTypes: ['breakfast', 'lunch', 'dinner', 'drinks'],
      experienceTypes: ['fine-dining', 'hidden-gem', 'rooftop', 'romantic'],
      foodStyles: ['Moroccan', 'International', 'Mediterranean'],
      cuisineTags: ['moroccan-traditional', 'international'],
      archetypeAffinity: ['luxury-curator', 'sensory-seeker', 'quiet-mystic', 'luxury', 'culture'],
      vibeTags: ['tranquil', 'courtyard', 'rooftop', 'hidden-gem', 'step-free'],
      crowdLevel: 'quiet'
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
      seatingTypes: ['indoor', 'courtyard', 'rooftop', 'terrace'],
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
        'rooftop',
        'terrace',
        'courtyard',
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
        'hidden-gem',
        'ramadan-friendly'
      ],
      isHiddenGem: true,
      isTemporarilyHidden: false,
      verificationStatus: 'verified'
    },

    // ── 3. UI ──
    ui: {
      name: 'Out of Africa (Le Temple des Arts)',
      neighborhood: 'Al Wahda',
      description:
        'The gastronomic restaurant inside boutique cinema-hotel Le Temple des Arts at 173–174 Rue Al Bouhayra in Hay Al Wahda. Built by renowned film-set artisans, it offers Moroccan-international fusion beside a Hollywood-style pool and rooftop terrace.',
      customStory:
        'Crafted by legendary Moroccan film-set builders in quiet Hay Al Wahda, this 7-suite cinema retreat offers an atmospheric, wine-licensed pool courtyard.',
      tip: 'Reserve ahead for dinner as the property is an intimate 7-suite boutique retreat. Great replacement if you wanted upscale cinema-themed dining with wine.',
      badge: 'hidden-gem',
      bestDishes: [
        "Chef's Saffron Lamb Tagine",
        'Moroccan Salad Trio',
        'Grilled Sea Bass with Herbs'
      ],
      pros: [
        'Extraordinary cinema-set craftsmanship and tranquil pool courtyard',
        'Consistently high guest satisfaction (8.8–8.9/10 across platforms)',
        'Licensed bar/lounge, rooftop terrace, AC, Wi-Fi, and airport proximity'
      ],
      cons: [
        'Intimate 7-suite boutique property—advance booking recommended for non-guests',
        'Residential Hay Al Wahda setting requires a short taxi from Kasbah Taourirt',
        'Upscale boutique pricing'
      ],
      knowBeforeYouGo: [
        'Message WhatsApp +212 661 33 08 04 or call beforehand for non-resident dining.',
        'Visa and Mastercard accepted; step-free ground-floor layout.'
      ],
      viewType: 'pool',
      languagesSpoken: ['Arabic', 'French', 'English'],
      bestTimeToVisit: 'Evening from 19:00 for poolside dining',
      averageWaitMinutes: 5,
      exactAddressAndCoordinates: {
        address: '173–174 Rue Al Bouhayra, Hay Al Wahda, Ouarzazate 45000',
        lat: 30.9295,
        lng: -6.9052
      },
      googleRating: 4.6,
      googleReviewCount: 210,
      tripadvisorRating: 4.6,
      tripadvisorReviewCount: 165,
      theforkRating: 4.5,
      theforkReviewCount: 25,
      restaurantguruRating: 4.6,
      restaurantguruReviewCount: 190,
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
      seasonalHoursNote: 'Open daily 08:00–23:00; reserve ahead for non-staying guests.',
      googleMapsUrl: 'https://maps.google.com/?q=Le+Temple+des+Arts+Ouarzazate',
      reservationMethod: ['phone', 'whatsapp', 'email', 'website'],
      reservationContact: '+212524888831',
      bookingUrl: 'https://www.templedesarts-ouarzazate.com',
      whatsappNumber: '+212661330804',
      website: 'https://www.templedesarts-ouarzazate.com',
      instagram: 'not-available',
      menu: {
        currency: 'MAD',
        lastUpdated: '2026-12-12',
        serviceChargeIncluded: true,
        sections: [
          {
            id: 'boutique-moroccan-international-plates',
            title: 'Boutique Moroccan-International Plates',
            items: [
              { id: 'chef-s-saffron-lamb-tagine', name: "Chef's Saffron Lamb Tagine", price: 195, description: 'Slow-braised lamb finished with Taliouine saffron and prunes.' },
              { id: 'grilled-sea-bass-with-herbs', name: 'Grilled Sea Bass with Herbs', price: 220, description: 'Pan-seared sea bass fillet with citrus olive oil and seasonal vegetables.' },
              { id: 'moroccan-salad-trio', name: 'Moroccan Salad Trio', price: 85, description: 'Refined tasting plate of smoky zaalouk, taktouka, and marinated carrots.' }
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
        tag: 'Boutique Upscale',
        tagColor: 'money',
        tone: 'good',
        description:
          'Transparent luxury boutique pricing with credit cards accepted; confirm set-dinner rates when booking by phone or WhatsApp.',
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
          'Consistently praised in 2026 verified stays for impeccable cleanliness, fresh plating, and calm standards.',
        state: 'verified'
      },
      {
        id: 'culinary-authenticity',
        title: 'Culinary Authenticity',
        icon: 'chef',
        tag: 'Chef Fusion & Wine',
        tagColor: 'food',
        tone: 'good',
        description:
          'Blends refined Moroccan dishes with international plates curated by a Moroccan chef; serves wine and cocktails.',
        state: 'verified'
      },
      {
        id: 'comfort-environment',
        title: 'Comfort & Atmosphere',
        icon: 'megaphone',
        tag: 'Serene Film-Set Oasis',
        tagColor: 'safety',
        tone: 'good',
        description:
          'Birdsong by the pool, rooftop terrace, AC indoors, Wi-Fi, and accessible ground-floor layout far from street noise.',
        state: 'verified'
      },
      {
        id: 'service-expectations',
        title: 'Service Expectations',
        icon: 'clock',
        tag: 'Personal & Attentive',
        tagColor: 'safety',
        tone: 'good',
        description:
          'Because it is a small 7-suite luxury house, call +212 524 88 88 31 or WhatsApp +212 661 33 08 04 before arriving.',
        state: 'verified'
      }
    ],
    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: 'e-ouarzazate-25',
    city: 'ouarzazate',

    // ── 1. QUIZ ──
    quiz: {
      lifestyle: 'balanced',
      groupTypes: ['couple', 'family', 'kids-friendly', 'solo', 'seniors'],
      mealTypes: ['breakfast', 'dinner'],
      experienceTypes: ['traditional', 'hidden-gem', 'rooftop'],
      foodStyles: ['Moroccan', 'Berber', 'Tagine & Couscous'],
      cuisineTags: ['moroccan-traditional'],
      archetypeAffinity: ['quiet-mystic', 'history-weaver', 'sensory-seeker', 'culture', 'first-timer'],
      vibeTags: ['tranquil', 'quiet', 'hidden-gem', 'authentic', 'rooftop'],
      crowdLevel: 'quiet'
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
      hasParking: true,
      nearMedina: false,
      nearBeach: false,
      nearCenter: false,
      hasEnglishStaff: true,
      hasFrenchStaff: true,
      ramadanFriendly: 'special-ftour',
      closedDays: [],
      seatingTypes: ['indoor', 'courtyard', 'rooftop', 'terrace'],
      paymentMethods: ['cash', 'credit_card'],
      tags: [
        'moroccan',
        'halal',
        'vegetarian',
        'dry',
        'breakfast',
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

    // ── 3. UI ──
    ui: {
      name: 'Riad Dar Rita Restaurant',
      neighborhood: 'Tassoumaat',
      description:
        'An intimate, warmly run guesthouse table tucked inside the historic mud-brick quarter of Tassoumaat (39 Rue de la Mosquée). Known for homemade Moroccan 3-course dinners, vegetarian tagines, and peaceful rooftop views over the oasis.',
      customStory:
        'Hidden inside the traditional earthen lanes of Tassoumaat, Dar Rita’s hosts prepare small-batch 3-course Moroccan dinners served beneath sunset skies overlooking the palm oasis.',
      tip: 'Dinner is prepared fresh daily—message +212 654 16 47 26 by early afternoon if you are not staying overnight.',
      badge: 'hidden-gem',
      bestDishes: [
        'Home-Cooked Vegetarian & Lamb Tagines',
        'Traditional Moroccan Pastilla',
        'Fresh Terrace Breakfast Spread'
      ],
      pros: [
        'Exceptional 9.3/10 guest review consensus across 1,500+ reviews',
        'Authentic Tassoumaat mud-brick neighborhood atmosphere away from tourist crowds',
        'Warm, bilingual hosts happy to tailor vegetarian or dietary meals'
      ],
      cons: [
        'Advance booking needed for outside dinner guests',
        'Tucked inside narrow Tassoumaat lanes (save host phone for easy drop-off)',
        'Alcohol-free venue'
      ],
      knowBeforeYouGo: [
        'Message WhatsApp +212 654 16 47 26 by early afternoon to reserve dinner.',
        'Save the host’s phone number so your taxi can confirm the Tassoumaat lane drop-off.'
      ],
      viewType: 'city',
      languagesSpoken: ['Arabic', 'Berber / Amazigh', 'French', 'English'],
      bestTimeToVisit: 'Sunset rooftop drinks (tea) and 19:30 home-cooked dinner',
      averageWaitMinutes: 5,
      exactAddressAndCoordinates: {
        address: '39 Rue de la Mosquée, Tassoumaat, Ouarzazate 45000, Morocco',
        lat: 30.9135,
        lng: -6.9015
      },
      googleRating: 4.8,
      googleReviewCount: 310,
      tripadvisorRating: 4.8,
      tripadvisorReviewCount: 420,
      theforkRating: 4.7,
      theforkReviewCount: 25,
      restaurantguruRating: 4.8,
      restaurantguruReviewCount: 290,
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
      seasonalHoursNote: 'Home-cooked dinners prepared daily by advance booking.',
      googleMapsUrl: 'https://maps.google.com/?q=Riad+Dar+Rita+Ouarzazate',
      reservationMethod: ['phone', 'whatsapp', 'website'],
      reservationContact: '+212654164726',
      bookingUrl: 'https://www.darrita.com',
      whatsappNumber: '+212654164726',
      website: 'https://www.darrita.com',
      instagram: 'not-available',
      menu: {
        currency: 'MAD',
        lastUpdated: '2026-12-12',
        serviceChargeIncluded: true,
        sections: [
          {
            id: 'home-cooked-riad-dinner',
            title: 'Home-Cooked Riad Dinner',
            items: [
              { id: '3-course-home-cooked-tagine-dinner', name: '3-Course Home-Cooked Tagine Dinner', price: 165, description: 'Fresh Moroccan salad starter, vegetarian or lamb clay-pot tagine, and seasonal dessert.' },
              { id: 'traditional-moroccan-pastilla', name: 'Traditional Moroccan Pastilla', price: 140, description: 'Handmade sweet-savory chicken and almond pastilla.' }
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
        tag: 'Honest Riad Set Menu',
        tagColor: 'money',
        tone: 'good',
        description:
          'Fixed 3-course dinner pricing is clear upfront when booking; carry cash as backup though cards are often supported.',
        state: 'verified'
      },
      {
        id: 'health-safety',
        title: 'Health & Safety',
        icon: 'droplets',
        tag: 'Top Cleanliness Scores',
        tagColor: 'water',
        tone: 'good',
        description:
          'Maintains 9.5+ cleanliness ratings in a freshly cooked family-run kitchen.',
        state: 'verified'
      },
      {
        id: 'culinary-authenticity',
        title: 'Culinary Authenticity',
        icon: 'chef',
        tag: 'True Home Cooking',
        tagColor: 'food',
        tone: 'good',
        description:
          'Homemade Moroccan dinners cooked slowly for small numbers rather than mass-catered menus; dry and halal.',
        state: 'verified'
      },
      {
        id: 'comfort-environment',
        title: 'Comfort & Atmosphere',
        icon: 'megaphone',
        tag: 'Quiet Tassoumaat Oasis',
        tagColor: 'safety',
        tone: 'good',
        description:
          'Peaceful patio and rooftop terrace overlooking traditional earthen roofs; stairs required for the terrace.',
        state: 'verified'
      },
      {
        id: 'service-expectations',
        title: 'Service Expectations',
        icon: 'clock',
        tag: 'Book Ahead for Dinner',
        tagColor: 'safety',
        tone: 'caution',
        description:
          'Warm hosts who gladly share local tips; book ahead via WhatsApp +212 654 16 47 26 so ingredients are shopped fresh.',
        state: 'caution'
      }
    ],
    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: 'e-ouarzazate-26',
    city: 'ouarzazate',

    // ── 1. QUIZ ──
    quiz: {
      lifestyle: 'lean',
      groupTypes: ['solo', 'couple', 'family', 'kids-friendly', 'friends'],
      mealTypes: ['breakfast', 'lunch', 'dinner', 'flexible'],
      experienceTypes: ['casual', 'traditional', 'hidden-gem'],
      foodStyles: ['Moroccan', 'Tagine & Couscous', 'Vegetarian/Vegan'],
      cuisineTags: ['moroccan-traditional'],
      archetypeAffinity: ['modern-nomad', 'history-weaver', 'sensory-seeker', 'budget', 'first-timer', 'culture'],
      vibeTags: ['authentic', 'hidden-gem', 'local-favorite', 'hole-in-wall'],
      crowdLevel: 'balanced'
    },

    // ── 2. FILTER ──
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
      hasDelivery: false,
      hasParking: true,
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
        'vegetarian',
        'vegan',
        'dry',
        'breakfast',
        'lunch',
        'dinner',
        'traditional',
        'terrace',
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
      name: 'Restaurant Toudgha',
      neighborhood: 'Tabount',
      description:
        'An unassuming, ultra-popular neighborhood eatery at 506 Oued Eddahab (Tabount / Kasbah border) run by friendly owner Rashid. Celebrated for comforting home-cooked Moroccan lentils, white beans, couscous, chicken tagines, and crisp salads.',
      customStory:
        'With 750+ five-star Google reviews despite a tiny, unassuming storefront on Oued Eddahab, Rashid’s kitchen proves that sincere English hospitality and home-cooked loubia beat tourist gimmicks every time.',
      tip: 'Look for the simple entrance at 506 Oued Eddahab—this is where locals and savvy travelers go for generous 50–100 MAD meals with fluent English service.',
      badge: 'hidden-gem',
      bestDishes: [
        'Traditional Couscous',
        'Spiced Lentils & White Beans (Loubia)',
        'Chicken with Rice & Fresh Salad'
      ],
      pros: [
        'Remarkable 4.9/5 rating across 750+ reviews',
        'Honest local prices (50–100 MAD) with generous home-style portions',
        'Fluent English-speaking host (Rashid) who welcomes solo travelers and vegetarians'
      ],
      cons: [
        'Very modest, simple dining room with no AC or Wi-Fi',
        'Cash only',
        'Fills up quickly during lunch and dinner hours'
      ],
      knowBeforeYouGo: [
        'Cash only in Moroccan dirhams.',
        'Opens as early as 06:00 for morning travelers and serves continuously through midnight.'
      ],
      viewType: 'interior',
      languagesSpoken: ['Arabic', 'Berber / Amazigh', 'French', 'English'],
      bestTimeToVisit: 'Lunch around 13:00 or early dinner around 19:00',
      averageWaitMinutes: 5,
      exactAddressAndCoordinates: {
        address: '506 Avenue Oued Eddahab, Tabount, Ouarzazate 45000',
        lat: 30.9125,
        lng: -6.9062
      },
      googleRating: 4.9,
      googleReviewCount: 750,
      tripadvisorRating: 4.9,
      tripadvisorReviewCount: 240,
      theforkRating: 4.8,
      theforkReviewCount: 30,
      restaurantguruRating: 4.9,
      restaurantguruReviewCount: 695,
      openTime: '06:00',
      closeTime: '00:00',
      weeklySchedule: [
        { day: 'Monday', openTime: '06:00', closeTime: '00:00', isClosed: false },
        { day: 'Tuesday', openTime: '06:00', closeTime: '00:00', isClosed: false },
        { day: 'Wednesday', openTime: '06:00', closeTime: '00:00', isClosed: false },
        { day: 'Thursday', openTime: '06:00', closeTime: '00:00', isClosed: false },
        { day: 'Friday', openTime: '06:00', closeTime: '00:00', isClosed: false },
        { day: 'Saturday', openTime: '06:00', closeTime: '00:00', isClosed: false },
        { day: 'Sunday', openTime: '06:00', closeTime: '00:00', isClosed: false }
      ],
      seasonalHoursNote: 'Open daily 06:00–00:00.',
      googleMapsUrl: 'https://maps.google.com/?q=Restaurant+Toudgha+Ouarzazate',
      reservationMethod: ['walk-in', 'phone'],
      reservationContact: '+212670887995',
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
            id: 'home-cooked-everyday-classics',
            title: 'Home-Cooked Everyday Classics',
            items: [
              { id: 'spiced-lentils-white-beans-loubia', name: 'Spiced Lentils & White Beans (Loubia)', price: 25, description: 'Comforting Moroccan lentils or white beans simmered with tomato, cumin, and olive oil.' },
              { id: 'traditional-couscous', name: 'Traditional Couscous', price: 60, description: 'Steamed semolina topped with seasonal vegetables and tender meat.' },
              { id: 'chicken-with-rice-fresh-salad', name: 'Chicken with Rice & Fresh Salad', price: 55, description: 'Seasoned roasted chicken plate with spiced rice and crisp greens.' }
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
        tag: 'Rock-Solid Local Value',
        tagColor: 'money',
        tone: 'good',
        description:
          'Consistently praised for honest 50–100 MAD pricing with zero tourist markups; bring Moroccan cash.',
        state: 'verified'
      },
      {
        id: 'health-safety',
        title: 'Health & Safety',
        icon: 'droplets',
        tag: 'Clean Home Kitchen',
        tagColor: 'water',
        tone: 'good',
        description:
          '700+ glowing reviews emphasize how clean the kitchen and fresh salads are compared with typical budget spots.',
        state: 'verified'
      },
      {
        id: 'culinary-authenticity',
        title: 'Culinary Authenticity',
        icon: 'chef',
        tag: 'Pure Everyday Moroccan',
        tagColor: 'food',
        tone: 'good',
        description:
          'Homemade lentils, beans, tagines, and couscous cooked daily without shortcuts; halal, dry, and great for vegetarians.',
        state: 'verified'
      },
      {
        id: 'comfort-environment',
        title: 'Comfort & Atmosphere',
        icon: 'megaphone',
        tag: 'Simple & Welcoming',
        tagColor: 'safety',
        tone: 'good',
        description:
          'Modest, no-frills neighborhood dining room without AC, made warm by friendly conversation.',
        state: 'verified'
      },
      {
        id: 'service-expectations',
        title: 'Service Expectations',
        icon: 'clock',
        tag: 'Fluent English Host',
        tagColor: 'safety',
        tone: 'good',
        description:
          'Rashid explains every dish clearly in English and keeps service prompt and personal.',
        state: 'verified'
      }
    ],
    reviewsData: { sources: [], reviews: [] }
  },
  {
    id: 'e-ouarzazate-27',
    city: 'ouarzazate',

    // ── 1. QUIZ ──
    quiz: {
      lifestyle: 'balanced',
      groupTypes: ['solo', 'couple', 'family', 'kids-friendly', 'friends'],
      mealTypes: ['lunch', 'dinner', 'late-night'],
      experienceTypes: ['casual', 'seafood', 'hidden-gem'],
      foodStyles: ['Seafood', 'Mediterranean', 'International'],
      cuisineTags: ['seafood', 'international'],
      archetypeAffinity: ['sensory-seeker', 'social-collector', 'first-timer', 'adventure'],
      vibeTags: ['step-free', 'relaxed', 'hidden-gem', 'local-favorite'],
      crowdLevel: 'balanced'
    },

    // ── 2. FILTER ──
    filter: {
      pricePerPerson: 15,
      isHalal: true,
      halalStatus: 'likely-halal-food',
      isVegetarianFriendly: false,
      servesAlcohol: false,
      alcoholPolicy: 'dry',
      wiFi: false,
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
      seatingTypes: ['indoor', 'terrace'],
      paymentMethods: ['cash', 'credit_card'],
      tags: [
        'moroccan',
        'halal',
        'dry',
        'lunch',
        'dinner',
        'late-night',
        'seafood',
        'terrace',
        'ac',
        'delivery',
        'parking',
        'family',
        'wheelchair-accessible',
        'step-free',
        'price-mid',
        'hidden-gem',
        'local-favorite',
        'ramadan-friendly'
      ],
      isHiddenGem: true,
      isTemporarilyHidden: false,
      verificationStatus: 'verified'
    },

    // ── 3. UI ──
    ui: {
      name: 'Plateau de Mer',
      neighborhood: 'Tabount',
      description:
        "Ouarzazate's dedicated seafood destination near Hay Elmassira / Tabount, run by a Moroccan-Dutch host. Serves grilled fresh fish platters, calamari, prawns, and fried seafood far in the desert interior.",
      customStory:
        'Bringing coastal Moroccan fried and grilled fish to desert Ouarzazate, this spotless Moroccan-Dutch-run spot in Tabount stays open late until 01:00.',
      tip: 'If ordering fresh whole fish sold by weight, confirm the exact price per kilo with the waiter before grilling. Open very late until 01:00.',
      badge: 'local-favorite',
      bestDishes: [
        'Mixed Fried & Grilled Seafood Platter',
        'Grilled Sea Bream with Salad',
        'Garlic Prawns'
      ],
      pros: [
        'Rare dedicated seafood menu in desert Ouarzazate',
        'Praised for spotless cleanliness and hospitable Moroccan-Dutch owner',
        'Long daily hours (08:00–01:00)'
      ],
      cons: [
        'Fresh fish sold by weight can surprise diners if prices aren’t confirmed first',
        'Located slightly south of the main tourist avenues',
        'Alcohol-free venue'
      ],
      knowBeforeYouGo: [
        'Confirm exact per-kilo pricing before grilling whole fresh fish.',
        'Step-free ground seating with indoor A/C and parking.'
      ],
      viewType: 'interior',
      languagesSpoken: ['Arabic', 'French', 'English'],
      bestTimeToVisit: 'Dinner from 19:30 onward',
      averageWaitMinutes: 10,
      exactAddressAndCoordinates: {
        address: 'Hay Elmassira / Tabount, Ouarzazate 45000, Morocco',
        lat: 30.9112,
        lng: -6.9080
      },
      googleRating: 4.3,
      googleReviewCount: 275,
      tripadvisorRating: 4.2,
      tripadvisorReviewCount: 45,
      theforkRating: 4.2,
      theforkReviewCount: 15,
      restaurantguruRating: 4.3,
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
      seasonalHoursNote: 'Open daily 08:00–01:00; popular for late evening seafood dinners.',
      googleMapsUrl: 'https://maps.google.com/?q=Plateau+de+Mer+Ouarzazate',
      reservationMethod: ['walk-in', 'phone'],
      reservationContact: '+212808682492',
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
            id: 'coastal-seafood-platters',
            title: 'Coastal Seafood Platters',
            items: [
              { id: 'mixed-fried-grilled-seafood-platter', name: 'Mixed Fried & Grilled Seafood Platter', price: 150, description: 'Calamari, white fish, shrimp, and sardines with Moroccan salads and fries.' },
              { id: 'grilled-sea-bream-with-salad', name: 'Grilled Sea Bream with Salad', price: 130, description: 'Whole herb-grilled sea bream with fresh tomato-onion salad.' },
              { id: 'garlic-prawns', name: 'Garlic Prawns', price: 120, description: 'Sautéed Atlantic prawns in garlic, parsley, and olive oil.' }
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
        tag: 'Confirm Fish Weight Price',
        tagColor: 'money',
        tone: 'caution',
        description:
          'Set seafood platters are fairly priced, but confirm the exact total beforehand if picking whole fish sold by weight.',
        state: 'caution'
      },
      {
        id: 'health-safety',
        title: 'Health & Safety',
        icon: 'droplets',
        tag: 'Very Clean Seafood Prep',
        tagColor: 'water',
        tone: 'good',
        description:
          'Frequently complimented for tidy kitchen standards, crisp frying oil, and fresh-tasting fish deliveries.',
        state: 'verified'
      },
      {
        id: 'culinary-authenticity',
        title: 'Culinary Authenticity',
        icon: 'chef',
        tag: 'Moroccan Coastal Style',
        tagColor: 'food',
        tone: 'good',
        description:
          'Delivers coastal Moroccan fried and grilled fish platters plus fries and salads in a dry, halal setting.',
        state: 'verified'
      },
      {
        id: 'comfort-environment',
        title: 'Comfort & Atmosphere',
        icon: 'megaphone',
        tag: 'Clean & Air-Conditioned',
        tagColor: 'safety',
        tone: 'good',
        description:
          'Comfortable, bright indoor room and terrace tables with AC; relaxed neighborhood atmosphere.',
        state: 'verified'
      },
      {
        id: 'service-expectations',
        title: 'Service Expectations',
        icon: 'clock',
        tag: 'Attentive Owner',
        tagColor: 'safety',
        tone: 'good',
        description:
          'Friendly service with Dutch/French/English/Arabic spoken by the management; open late until 01:00.',
        state: 'verified'
      }
    ],
    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: 'e-ouarzazate-28',
    city: 'ouarzazate',

    // ── 1. QUIZ ──
    quiz: {
      lifestyle: 'lean',
      groupTypes: ['solo', 'couple', 'friends'],
      mealTypes: ['breakfast', 'brunch', 'afternoon-tea', 'snack'],
      experienceTypes: ['cafes-tea', 'hidden-gem', 'casual'],
      foodStyles: ['Cafe & Pastry', 'Vegetarian/Vegan', 'Moroccan'],
      cuisineTags: ['cafe-pastry', 'moroccan-traditional'],
      archetypeAffinity: ['modern-nomad', 'quiet-mystic', 'sensory-seeker', 'nomad', 'budget', 'first-timer'],
      vibeTags: ['quiet', 'relaxed', 'hidden-gem', 'local-favorite'],
      crowdLevel: 'quiet'
    },

    // ── 2. FILTER ──
    filter: {
      pricePerPerson: 6,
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
      nearMedina: false,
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
        'vegetarian',
        'vegan',
        'dry',
        'breakfast',
        'brunch',
        'afternoon-tea',
        'snack',
        'cafes-tea',
        'cafe-pastry',
        'coffee',
        'juice',
        'wifi',
        'ac',
        'budget',
        'price-budget',
        'hidden-gem',
        'local-favorite',
        'ramadan-friendly'
      ],
      isHiddenGem: true,
      isTemporarilyHidden: false,
      verificationStatus: 'verified'
    },

    // ── 3. UI ──
    ui: {
      name: 'Anwal Coffee Kitchen',
      neighborhood: 'Centre-Ville',
      description:
        "Ouarzazate's #1 specialty coffee house on Rue Figuig, blending industrial-chic decor with cozy corners. Famed for iced oat-milk lattes, seed-packed smoothie bowls, avocado toast, ginger shots, and msemen with eggs.",
      customStory:
        'Tucked onto Rue Figuig, Anwal Coffee Kitchen brought third-wave specialty espresso, oat milk, and vibrant smoothie bowls to Ouarzazate, earning a rare 5.0/5 rating.',
      tip: 'Best spot in town for plant-based milk (oat milk) coffees, healthy brunch bowls, and charging your phone in a calm space. Small kitchen—allow an extra few minutes during morning rush.',
      badge: 'hidden-gem',
      bestDishes: [
        'Iced Oat Milk Latte',
        'Fruit & Seed Smoothie Bowl',
        'Avocado Toast & Msemen with Eggs'
      ],
      pros: [
        '5.0/5 Google rating across 230+ reviews (#1 coffee shop in Ouarzazate)',
        'Rare oat milk, specialty iced coffee, and fresh smoothie bowls',
        'Quiet nooks, phone charging outlets, and friendly English-speaking baristas'
      ],
      cons: [
        'Small kitchen means brunch items can take a few extra minutes when busy',
        'Cash only',
        'Focused on brunch/coffee rather than heavy dinner meals'
      ],
      knowBeforeYouGo: [
        'Cash only in Moroccan dirhams.',
        'Ideal morning remote-work cafe with power outlets, AC, and Wi-Fi.'
      ],
      viewType: 'interior',
      languagesSpoken: ['Arabic', 'Berber / Amazigh', 'French', 'English'],
      bestTimeToVisit: 'Morning 08:30–11:00 for brunch or afternoon iced coffee',
      averageWaitMinutes: 10,
      exactAddressAndCoordinates: {
        address: 'Rue Figuig, Centre-Ville, Ouarzazate 45000, Morocco',
        lat: 30.9204,
        lng: -6.9106
      },
      googleRating: 5.0,
      googleReviewCount: 230,
      tripadvisorRating: 4.9,
      tripadvisorReviewCount: 35,
      theforkRating: 4.9,
      theforkReviewCount: 15,
      restaurantguruRating: 4.9,
      restaurantguruReviewCount: 243,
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
      seasonalHoursNote: 'Open daily 08:00–23:00.',
      googleMapsUrl: 'https://maps.google.com/?q=Anwal+Coffee+Kitchen+Ouarzazate',
      reservationMethod: ['walk-in'],
      reservationContact: '',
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
            id: 'specialty-coffee-healthy-brunch',
            title: 'Specialty Coffee & Healthy Brunch',
            items: [
              { id: 'iced-oat-milk-latte', name: 'Iced Oat Milk Latte', price: 32, description: 'Double specialty espresso poured over chilled oat milk.' },
              { id: 'fruit-seed-smoothie-bowl', name: 'Fruit & Seed Smoothie Bowl', price: 55, description: 'Blended banana-berry base topped with chia, granola, and seasonal fruit.' },
              { id: 'avocado-toast-msemen-with-eggs', name: 'Avocado Toast & Msemen with Eggs', price: 50, description: 'Artisan toast with avocado or warm Moroccan msemen with farm eggs.' }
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
        tag: 'Fair Specialty Cafe',
        tagColor: 'money',
        tone: 'good',
        description:
          'Reasonable cafe prices for specialty coffees, juices, and brunch bowls; carry cash as payment is cash-only.',
        state: 'verified'
      },
      {
        id: 'health-safety',
        title: 'Health & Safety',
        icon: 'droplets',
        tag: 'Fresh & Health-Conscious',
        tagColor: 'water',
        tone: 'good',
        description:
          'Travelers rave about fresh fruit smoothie bowls, ginger shots, and clean espresso equipment—great for sensitive stomachs.',
        state: 'verified'
      },
      {
        id: 'culinary-authenticity',
        title: 'Culinary Authenticity',
        icon: 'chef',
        tag: 'Third-Wave & Msemen',
        tagColor: 'food',
        tone: 'good',
        description:
          'Pairs modern international cafe staples (oat lattes, avocado toast) with Moroccan msemen and mint tea; dry and vegan-friendly.',
        state: 'verified'
      },
      {
        id: 'comfort-environment',
        title: 'Comfort & Atmosphere',
        icon: 'megaphone',
        tag: 'Calm, Cozy & Plugs',
        tagColor: 'safety',
        tone: 'good',
        description:
          'Spacious yet quiet industrial-cozy corners with AC, Wi-Fi, and power outlets for charging phones or working.',
        state: 'verified'
      },
      {
        id: 'service-expectations',
        title: 'Service Expectations',
        icon: 'clock',
        tag: 'Kind & Made-to-Order',
        tagColor: 'safety',
        tone: 'good',
        description:
          'Warm, welcoming baristas; everything is prepared fresh, so expect a gentle 10–15 minute wait during peak brunch.',
        state: 'verified'
      }
    ],
    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: 'e-ouarzazate-29',
    city: 'ouarzazate',

    // ── 1. QUIZ ──
    quiz: {
      lifestyle: 'lean',
      groupTypes: ['solo', 'couple', 'family', 'kids-friendly', 'friends'],
      mealTypes: ['lunch', 'dinner', 'snack'],
      experienceTypes: ['casual'],
      foodStyles: ['Italian', 'International'],
      cuisineTags: ['international'],
      archetypeAffinity: ['social-collector', 'modern-nomad', 'budget', 'first-timer'],
      vibeTags: ['bustling', 'step-free', 'local-favorite', 'family-friendly'],
      crowdLevel: 'bustling'
    },

    // ── 2. FILTER ──
    filter: {
      pricePerPerson: 7.5,
      isHalal: true,
      halalStatus: 'likely-halal-food',
      isVegetarianFriendly: true,
      servesAlcohol: false,
      alcoholPolicy: 'dry',
      wiFi: false,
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
      closedDays: ['monday'],
      seatingTypes: ['indoor', 'terrace'],
      paymentMethods: ['cash'],
      tags: [
        'halal',
        'vegetarian',
        'dry',
        'lunch',
        'dinner',
        'snack',
        'terrace',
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
      name: 'Pasto Four à Bois',
      neighborhood: 'Al Mouahidine',
      description:
        "Ouarzazate's favorite wood-fired pizzeria right on Place Al-Mouahidine. Serves crisp, thin-crust pizzas baked in a traditional wood oven alongside pasticcio, pastas, tacos, and smoothies.",
      customStory:
        'Anchored right off Place Al-Mouahidine, Pasto Four à Bois fires thin-crust pizzas in a genuine wood-burning oven for families and travelers craving a break from stews.',
      tip: 'Closed on Mondays. Best stop in central Ouarzazate when you need a crisp, non-tagine dinner right off the main square.',
      badge: 'local-favorite',
      bestDishes: [
        'Wood-Fired Napoli Pizza',
        'Chicken Pasticcio Gratin',
        'Fresh Fruit Smoothies'
      ],
      pros: [
        'Real wood-fired pizza oven with 4.6–4.8/5 traveler consensus',
        'Fast-casual prices right on Place Al-Mouahidine',
        'Great non-tagine option for families, kids, and vegetarians'
      ],
      cons: [
        'Closed on Mondays',
        'Cash only and busy during evening peak hours',
        'Compact seating when large groups arrive'
      ],
      knowBeforeYouGo: [
        'Closed every Monday.',
        'Cash only in Moroccan dirhams.'
      ],
      viewType: 'street',
      languagesSpoken: ['Arabic', 'French', 'English'],
      bestTimeToVisit: 'Dinner from 19:30 onward (Tuesday–Sunday)',
      averageWaitMinutes: 10,
      exactAddressAndCoordinates: {
        address: 'Place Al-Mouahidine, Al Mouahidine, Ouarzazate 45000, Morocco',
        lat: 30.9189,
        lng: -6.9112
      },
      googleRating: 4.6,
      googleReviewCount: 313,
      tripadvisorRating: 4.6,
      tripadvisorReviewCount: 45,
      theforkRating: 4.6,
      theforkReviewCount: 20,
      restaurantguruRating: 4.8,
      restaurantguruReviewCount: 320,
      openTime: '12:00',
      closeTime: '23:00',
      weeklySchedule: [
        { day: 'Monday', openTime: '00:00', closeTime: '00:00', isClosed: true },
        { day: 'Tuesday', openTime: '12:00', closeTime: '23:00', isClosed: false },
        { day: 'Wednesday', openTime: '12:00', closeTime: '23:00', isClosed: false },
        { day: 'Thursday', openTime: '12:00', closeTime: '23:00', isClosed: false },
        { day: 'Friday', openTime: '12:00', closeTime: '23:00', isClosed: false },
        { day: 'Saturday', openTime: '12:00', closeTime: '23:00', isClosed: false },
        { day: 'Sunday', openTime: '12:00', closeTime: '23:00', isClosed: false }
      ],
      seasonalHoursNote: 'Closed Mondays; open Tue–Sun 12:00–23:00.',
      googleMapsUrl: 'https://maps.google.com/?q=Pasto+Four+a+Bois+Ouarzazate',
      reservationMethod: ['walk-in', 'phone'],
      reservationContact: '+212696484281',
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
            id: 'wood-fired-pizzas-pastas',
            title: 'Wood-Fired Pizzas & Pastas',
            items: [
              { id: 'wood-fired-napoli-pizza', name: 'Wood-Fired Napoli Pizza', price: 55, description: 'Thin crisp wood-oven pizza topped with tomato, mozzarella, and anchovies or olives.' },
              { id: 'chicken-pasticcio-gratin', name: 'Chicken Pasticcio Gratin', price: 50, description: 'Baked cream, fries, shredded chicken, and melted mozzarella casserole.' },
              { id: 'fresh-fruit-smoothies', name: 'Fresh Fruit Smoothies', price: 25, description: 'Chilled seasonal mango, strawberry, or avocado smoothies.' }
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
        tag: 'Fast-Casual Prices',
        tagColor: 'money',
        tone: 'good',
        description:
          'Clear menu board pricing (~40–75 MAD per pizza/dish); carry cash as cards are not accepted.',
        state: 'verified'
      },
      {
        id: 'health-safety',
        title: 'Health & Safety',
        icon: 'droplets',
        tag: 'Blistering Wood Oven',
        tagColor: 'water',
        tone: 'good',
        description:
          'Pizzas are stretched fresh and baked to order at high heat in the visible wood oven.',
        state: 'verified'
      },
      {
        id: 'culinary-authenticity',
        title: 'Culinary Authenticity',
        icon: 'chef',
        tag: 'Wood-Fired Pizza',
        tagColor: 'food',
        tone: 'good',
        description:
          'Crisp wood-oven crusts, Italian-style pastas, and Moroccan-French pasticcio; 100% halal and dry.',
        state: 'verified'
      },
      {
        id: 'comfort-environment',
        title: 'Comfort & Atmosphere',
        icon: 'megaphone',
        tag: 'Lively Square Side',
        tagColor: 'safety',
        tone: 'good',
        description:
          'Casual, energetic spot on Place Al-Mouahidine with indoor AC and easy pedestrian access.',
        state: 'verified'
      },
      {
        id: 'service-expectations',
        title: 'Service Expectations',
        icon: 'clock',
        tag: 'Fast Oven Turnaround',
        tagColor: 'safety',
        tone: 'good',
        description:
          'Pizzas bake quickly, though evening queues happen around 20:30. Remember it is closed on Mondays.',
        state: 'verified'
      }
    ],
    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: 'e-ouarzazate-30',
    city: 'ouarzazate',

    // ── 1. QUIZ ──
    quiz: {
      lifestyle: 'balanced',
      groupTypes: ['solo', 'couple', 'family', 'kids-friendly', 'friends'],
      mealTypes: ['breakfast', 'lunch', 'dinner', 'afternoon-tea'],
      experienceTypes: ['casual', 'rooftop'],
      foodStyles: ['Grill & BBQ', 'Moroccan', 'Cafe & Pastry', 'Italian'],
      cuisineTags: ['moroccan-traditional', 'international', 'cafe-pastry'],
      archetypeAffinity: ['social-collector', 'modern-nomad', 'sensory-seeker', 'first-timer', 'nomad'],
      vibeTags: ['rooftop', 'sunset-view', 'step-free', 'family-friendly'],
      crowdLevel: 'balanced'
    },

    // ── 2. FILTER ──
    filter: {
      pricePerPerson: 11,
      isHalal: true,
      halalStatus: 'likely-halal-food',
      isVegetarianFriendly: true,
      servesAlcohol: false,
      alcoholPolicy: 'dry',
      wiFi: false,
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
      seatingTypes: ['indoor', 'terrace', 'rooftop'],
      paymentMethods: ['cash', 'visa'],
      tags: [
        'moroccan',
        'halal',
        'vegetarian',
        'dry',
        'breakfast',
        'lunch',
        'dinner',
        'afternoon-tea',
        'cafe-pastry',
        'grill',
        'rooftop',
        'terrace',
        'sunset-view',
        'ac',
        'delivery',
        'parking',
        'family',
        'family-friendly',
        'wheelchair-accessible',
        'step-free',
        'price-mid',
        'ramadan-friendly'
      ],
      isHiddenGem: false,
      isTemporarilyHidden: false,
      verificationStatus: 'verified'
    },

    // ── 3. UI ──
    ui: {
      name: 'La Grilla : Café, Restaurant, Grillade',
      neighborhood: 'Al Wahda',
      description:
        'A trendy café, patisserie, and grill at 13 Avenue Al-Maghreb Al-Arabi featuring a golden-hour terrace overlooking the rooftops. Serves grilled fillet steaks, fresh salmon salads, harira, pastilla, mocktails, and tiramisu.',
      customStory:
        'A contemporary Al Wahda favorite pairing rooftop golden-hour mocktails and patisserie desserts with flame-grilled fillet steaks and crisp salmon salads.',
      tip: 'Visit at golden hour for the rooftop terrace light, and check your itemized bill carefully at checkout; Visa cards and cash are accepted.',
      badge: 'local-favorite',
      bestDishes: [
        'Grilled Beef Fillet Steak',
        'Fresh Salmon Salad',
        'Blue Mojito Mocktail & Tiramisu'
      ],
      pros: [
        'Calm golden-hour rooftop terrace over the neighborhood',
        'Halal modern menu covering salads, steaks, tacos, harira, and pastries',
        'Wheelchair accessible with parking and high chairs for families'
      ],
      cons: [
        'Wait times can stretch at peak dinner hours',
        'A few guests report occasional billing errors or modest burger portions',
        'Seafood pastilla can occasionally run dry'
      ],
      knowBeforeYouGo: [
        'Double-check itemized receipt before paying.',
        'Visa and cash accepted; step-free ground-floor access.'
      ],
      viewType: 'rooftop',
      languagesSpoken: ['Arabic', 'French', 'English'],
      bestTimeToVisit: 'Golden hour around 18:30 on the upper terrace',
      averageWaitMinutes: 15,
      exactAddressAndCoordinates: {
        address: '13 Avenue Al-Maghreb Al-Arabi, Al Wahda, Ouarzazate 45000',
        lat: 30.9242,
        lng: -6.9115
      },
      googleRating: 4.2,
      googleReviewCount: 272,
      tripadvisorRating: 4.1,
      tripadvisorReviewCount: 35,
      theforkRating: 4.2,
      theforkReviewCount: 15,
      restaurantguruRating: 4.8,
      restaurantguruReviewCount: 310,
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
      googleMapsUrl: 'https://maps.google.com/?q=La+Grilla+Ouarzazate',
      reservationMethod: ['walk-in', 'phone'],
      reservationContact: '+212524887373',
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
            id: 'grills-salads-patisserie',
            title: 'Grills, Salads & Patisserie',
            items: [
              { id: 'grilled-beef-fillet-steak', name: 'Grilled Beef Fillet Steak', price: 130, description: 'Seared beef tenderloin with mushroom or pepper sauce and roasted potatoes.' },
              { id: 'fresh-salmon-salad', name: 'Fresh Salmon Salad', price: 85, description: 'Mixed greens with smoked salmon, avocado, citrus, and toasted seeds.' },
              { id: 'blue-mojito-mocktail-tiramisu', name: 'Blue Mojito Mocktail & Tiramisu', price: 65, description: 'Chilled citrus-mint mocktail paired with homemade espresso tiramisu.' }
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
        tag: 'Check Itemized Bill',
        tagColor: 'money',
        tone: 'caution',
        description:
          'Fair mid-range prices with Visa and cash accepted, though a few travelers mention occasional billing mix-ups—double-check your receipt.',
        state: 'caution'
      },
      {
        id: 'health-safety',
        title: 'Health & Safety',
        icon: 'droplets',
        tag: 'Clean Modern Kitchen',
        tagColor: 'water',
        tone: 'good',
        description:
          'Well-regarded for fresh salmon salads, carrot juices, and clean dining areas.',
        state: 'verified'
      },
      {
        id: 'culinary-authenticity',
        title: 'Culinary Authenticity',
        icon: 'chef',
        tag: 'Trendy Grill & Cafe',
        tagColor: 'food',
        tone: 'good',
        description:
          'Modern Moroccan-Western menu (steaks, skewers, salads, tiramisu, mocktails) rather than rustic traditional dining; dry and halal.',
        state: 'verified'
      },
      {
        id: 'comfort-environment',
        title: 'Comfort & Atmosphere',
        icon: 'megaphone',
        tag: 'Golden-Hour Terrace',
        tagColor: 'safety',
        tone: 'good',
        description:
          'Stylish, family-friendly seating with calm rooftop sunset views, wheelchair access, and parking.',
        state: 'verified'
      },
      {
        id: 'service-expectations',
        title: 'Service Expectations',
        icon: 'clock',
        tag: 'Visit Off-Peak',
        tagColor: 'safety',
        tone: 'caution',
        description:
          'Friendly waitstaff for groups, though kitchen pacing slows noticeably during peak dinner hours.',
        state: 'caution'
      }
    ],
    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: 'e-ouarzazate-31',
    city: 'ouarzazate',

    // ── 1. QUIZ ──
    quiz: {
      lifestyle: 'balanced',
      groupTypes: ['solo', 'couple', 'family', 'kids-friendly', 'friends', 'seniors'],
      mealTypes: ['breakfast', 'lunch', 'dinner'],
      experienceTypes: ['traditional', 'casual', 'hidden-gem'],
      foodStyles: ['Moroccan', 'French-Moroccan', 'Tagine & Couscous'],
      cuisineTags: ['moroccan-traditional', 'international'],
      archetypeAffinity: ['history-weaver', 'sensory-seeker', 'culture', 'first-timer', 'budget'],
      vibeTags: ['authentic', 'hidden-gem', 'local-favorite', 'relaxed'],
      crowdLevel: 'balanced'
    },

    // ── 2. FILTER ──
    filter: {
      pricePerPerson: 11,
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
        'traditional',
        'terrace',
        'parking',
        'family',
        'price-mid',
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
      name: 'La Gironde',
      neighborhood: 'Centre-Ville',
      description:
        'An unassuming yet deeply beloved restaurant at 83 Rue des FAR near the Marché Couvert. Run by a warm, talkative French-speaking owner with ties to Gironde, it delights travelers with intensely flavorful Moroccan and Franco-Moroccan cooking.',
      customStory:
        'A beloved secret on Rue des FAR near the Marché Couvert, La Gironde lets flavor do all the talking—offering rich sauces, warm French storytelling, and zero tourist flash.',
      tip: "Don't judge it by its simple storefront—this is a genuine local-meets-bistro favorite and a top replacement for closed central French-Moroccan classics.",
      badge: 'hidden-gem',
      bestDishes: [
        'Slow-Simmered Oriental Tagine',
        'Traditional Moroccan Couscous',
        'Spiced Kefta & Salads'
      ],
      pros: [
        'Outstanding 4.6–4.8/5 rating across 417–564+ reviews',
        'Passionate, welcoming owner happy to share regional stories in fluent French',
        'Rich, authentic flavors at honest mid-range prices'
      ],
      cons: [
        'Simple, modest interior decor',
        'Cash only and limited English compared with French',
        'No Wi-Fi or dedicated AC listed'
      ],
      knowBeforeYouGo: [
        'Cash only in Moroccan dirhams.',
        'Open 09:00–22:30 (slightly earlier close at 22:00 on Fridays).'
      ],
      viewType: 'interior',
      languagesSpoken: ['Arabic', 'French', 'English'],
      bestTimeToVisit: 'Lunch around 13:00 or dinner around 19:30',
      averageWaitMinutes: 10,
      exactAddressAndCoordinates: {
        address: '83 Rue des FAR (near Marché Couvert), Centre-Ville, Ouarzazate 45000',
        lat: 30.9182,
        lng: -6.9128
      },
      googleRating: 4.6,
      googleReviewCount: 417,
      tripadvisorRating: 4.6,
      tripadvisorReviewCount: 145,
      theforkRating: 4.5,
      theforkReviewCount: 20,
      restaurantguruRating: 4.8,
      restaurantguruReviewCount: 564,
      openTime: '09:00',
      closeTime: '22:30',
      weeklySchedule: [
        { day: 'Monday', openTime: '09:00', closeTime: '22:30', isClosed: false },
        { day: 'Tuesday', openTime: '09:00', closeTime: '22:30', isClosed: false },
        { day: 'Wednesday', openTime: '09:00', closeTime: '22:30', isClosed: false },
        { day: 'Thursday', openTime: '09:00', closeTime: '22:30', isClosed: false },
        { day: 'Friday', openTime: '09:00', closeTime: '22:00', isClosed: false },
        { day: 'Saturday', openTime: '09:00', closeTime: '22:30', isClosed: false },
        { day: 'Sunday', openTime: '09:00', closeTime: '22:30', isClosed: false }
      ],
      seasonalHoursNote: 'Open 09:00–22:30 Sat–Thu, and 09:00–22:00 on Fridays.',
      googleMapsUrl: 'https://maps.google.com/?q=Restaurant+La+Gironde+Ouarzazate',
      reservationMethod: ['walk-in', 'phone'],
      reservationContact: '+212524883372',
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
            id: 'franco-moroccan-bistro-plates',
            title: 'Franco-Moroccan Bistro Plates',
            items: [
              { id: 'slow-simmered-oriental-tagine', name: 'Slow-Simmered Oriental Tagine', price: 95, description: 'Richly spiced slow-cooked beef or lamb tagine with caramelized onions.' },
              { id: 'traditional-moroccan-couscous', name: 'Traditional Moroccan Couscous', price: 85, description: 'Fluffy semolina with seven vegetables and savory broth.' },
              { id: 'spiced-kefta-salads', name: 'Spiced Kefta & Salads', price: 75, description: 'Seared spiced minced beef served with Moroccan cooked salads.' }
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
        tag: 'Honest Bistro Value',
        tagColor: 'money',
        tone: 'good',
        description:
          'Very good quality-to-price ratio off the main tourist strip; bring cash for payment.',
        state: 'verified'
      },
      {
        id: 'health-safety',
        title: 'Health & Safety',
        icon: 'droplets',
        tag: 'Trusted Longtime Kitchen',
        tagColor: 'water',
        tone: 'good',
        description:
          'Long-established Rue des FAR favorite with 400+ positive diner reviews praising fresh ingredients.',
        state: 'verified'
      },
      {
        id: 'culinary-authenticity',
        title: 'Culinary Authenticity',
        icon: 'chef',
        tag: 'Flavor-First Cooking',
        tagColor: 'food',
        tone: 'good',
        description:
          'Rich Moroccan spices and French-inspired attention to sauces and preparation; dry and halal.',
        state: 'verified'
      },
      {
        id: 'comfort-environment',
        title: 'Comfort & Atmosphere',
        icon: 'megaphone',
        tag: 'Modest & Warm',
        tagColor: 'safety',
        tone: 'good',
        description:
          'Sober, simple dining room without fancy decor, elevated by genuine warmth from the host.',
        state: 'verified'
      },
      {
        id: 'service-expectations',
        title: 'Service Expectations',
        icon: 'clock',
        tag: 'Personal Host Service',
        tagColor: 'safety',
        tone: 'good',
        description:
          'Unrushed hospitality led by the owner himself; French speakers in particular will enjoy chatting about Ouarzazate.',
        state: 'verified'
      }
    ],
    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: 'e-ouarzazate-32',
    city: 'ouarzazate',

    // ── 1. QUIZ ──
    quiz: {
      lifestyle: 'balanced',
      groupTypes: ['solo', 'couple', 'family', 'kids-friendly', 'friends', 'large-groups'],
      mealTypes: ['lunch', 'dinner'],
      experienceTypes: ['casual', 'traditional'],
      foodStyles: ['Moroccan', 'Tagine & Couscous', 'International', 'Grill & BBQ'],
      cuisineTags: ['moroccan-traditional', 'international'],
      archetypeAffinity: ['social-collector', 'history-weaver', 'first-timer', 'culture', 'budget'],
      vibeTags: ['authentic', 'family-friendly', 'local-favorite'],
      crowdLevel: 'balanced'
    },

    // ── 2. FILTER ──
    filter: {
      pricePerPerson: 11,
      isHalal: true,
      halalStatus: 'likely-halal-food',
      isVegetarianFriendly: true,
      servesAlcohol: false,
      alcoholPolicy: 'dry',
      wiFi: false,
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
        'grill',
        'terrace',
        'ac',
        'medina',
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

    // ── 3. UI ──
    ui: {
      name: 'Restaurant Chez Nabil',
      neighborhood: 'Tabount',
      description:
        'A highly rated Moroccan and international restaurant on Avenue Moulay Rachid (Tabount / Kasbah corridor). Praised for its fast, all-female kitchen and service team, generous Friday couscous, tagines, pastas, and grills.',
      customStory:
        'Run by an attentive all-female kitchen and service crew along Avenue Moulay Rachid, Chez Nabil is renowned for rapid, heartfelt hospitality and standout Friday couscous.',
      tip: 'Visit on Friday for their celebrated traditional couscous, or book via restaurantcheznabil.com if traveling with a larger group.',
      badge: 'local-favorite',
      bestDishes: [
        'Friday Traditional Couscous',
        'Chicken & Lemon Tagine',
        'Mixed Grill Plate'
      ],
      pros: [
        'Stellar 4.9/5 rating across 128–241+ reviews',
        'Fast, attentive service and group-friendly seating',
        'Blends authentic Friday couscous with pastas and grills for mixed groups'
      ],
      cons: [
        'Alcohol-free venue',
        'Cash preferred',
        'Slightly east of the central Place Al-Mouahidine square'
      ],
      knowBeforeYouGo: [
        'Cash preferred in Moroccan dirhams.',
        'Book online via restaurantcheznabil.com if arriving with a large family or tour group.'
      ],
      viewType: 'street',
      languagesSpoken: ['Arabic', 'Berber / Amazigh', 'French', 'English'],
      bestTimeToVisit: 'Friday lunch for traditional couscous or dinner around 19:30',
      averageWaitMinutes: 5,
      exactAddressAndCoordinates: {
        address: 'Avenue Moulay Rachid, Tabount / Kasbah Corridor, Ouarzazate 45000',
        lat: 30.9168,
        lng: -6.8988
      },
      googleRating: 4.9,
      googleReviewCount: 128,
      tripadvisorRating: 4.8,
      tripadvisorReviewCount: 65,
      theforkRating: 4.7,
      theforkReviewCount: 20,
      restaurantguruRating: 4.9,
      restaurantguruReviewCount: 241,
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
      seasonalHoursNote: 'Open daily 11:00–23:00; Friday couscous served midday.',
      googleMapsUrl: 'https://maps.google.com/?q=Restaurant+Chez+Nabil+Ouarzazate',
      reservationMethod: ['phone', 'website', 'walk-in'],
      reservationContact: '+212662304525',
      bookingUrl: 'https://www.restaurantcheznabil.com',
      whatsappNumber: '',
      website: 'https://www.restaurantcheznabil.com',
      instagram: 'not-available',
      menu: {
        currency: 'MAD',
        lastUpdated: '2026-12-12',
        serviceChargeIncluded: true,
        sections: [
          {
            id: 'tagines-couscous-mixed-grills',
            title: 'Tagines, Couscous & Mixed Grills',
            items: [
              { id: 'friday-traditional-couscous', name: 'Friday Traditional Couscous', price: 95, description: 'Steamed semolina topped with seven seasonal vegetables and tender meat.' },
              { id: 'chicken-lemon-tagine', name: 'Chicken & Lemon Tagine', price: 85, description: 'Braised chicken simmered with olives and preserved lemon.' },
              { id: 'mixed-grill-plate', name: 'Mixed Grill Plate', price: 110, description: 'Assorted charcoal skewers with Moroccan salads and fries.' }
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
        tag: 'Moderate & Transparent',
        tagColor: 'money',
        tone: 'good',
        description:
          'Clear menu pricing in the moderate mid-range bracket; bring cash as backup.',
        state: 'verified'
      },
      {
        id: 'health-safety',
        title: 'Health & Safety',
        icon: 'droplets',
        tag: 'Very Clean Kitchen',
        tagColor: 'water',
        tone: 'good',
        description:
          '4.9/5 traveler consensus praises fresh, well-cooked plates and clean dining conditions.',
        state: 'verified'
      },
      {
        id: 'culinary-authenticity',
        title: 'Culinary Authenticity',
        icon: 'chef',
        tag: 'Authentic & Group-Safe',
        tagColor: 'food',
        tone: 'good',
        description:
          'Standout Moroccan tagines and Friday couscous alongside pastas and sandwiches for picky eaters; dry and halal.',
        state: 'verified'
      },
      {
        id: 'comfort-environment',
        title: 'Comfort & Atmosphere',
        icon: 'megaphone',
        tag: 'Warm & Group-Friendly',
        tagColor: 'safety',
        tone: 'good',
        description:
          'Relaxed, welcoming dining room and outdoor seating suitable for both couples and larger tour groups.',
        state: 'verified'
      },
      {
        id: 'service-expectations',
        title: 'Service Expectations',
        icon: 'clock',
        tag: 'Prompt & Gracious',
        tagColor: 'safety',
        tone: 'good',
        description:
          'Frequently singled out for unusually fast, warm hospitality without feeling rushed.',
        state: 'verified'
      }
    ],
    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: 'e-ouarzazate-33',
    city: 'ouarzazate',

    // ── 1. QUIZ ──
    quiz: {
      lifestyle: 'lean',
      groupTypes: ['solo', 'couple', 'family', 'kids-friendly', 'friends'],
      mealTypes: ['lunch', 'dinner', 'late-night'],
      experienceTypes: ['casual'],
      foodStyles: ['Italian', 'International'],
      cuisineTags: ['international'],
      archetypeAffinity: ['modern-nomad', 'social-collector', 'budget', 'first-timer'],
      vibeTags: ['bustling', 'local-favorite', 'relaxed'],
      crowdLevel: 'balanced'
    },

    // ── 2. FILTER ──
    filter: {
      pricePerPerson: 5.5,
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
        'halal',
        'vegetarian',
        'dry',
        'lunch',
        'dinner',
        'late-night',
        'medina',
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

    // ── 3. UI ──
    ui: {
      name: 'Il Postino Ouarzazate',
      neighborhood: 'Centre-Ville',
      description:
        "A friendly, budget-priced pizzeria on Avenue Annasr near Kasbah Taourirt. Open through 01:00 (01:30 on Saturdays), making it Ouarzazate's go-to spot for late-night crispy thin-crust pizzas and Glovo delivery.",
      customStory:
        'A family-run neighborhood pizzeria on Avenue Annasr that bridges midday lunches through 01:00 late-night cravings with crisp 40 MAD thin-crust pizzas.',
      tip: 'Pizzas average around 40 MAD with abundant street parking outside. Also delivers late via Glovo or +212 524 88 69 69 (Friday opens at 16:00).',
      badge: 'local',
      bestDishes: [
        'Pizza Quattro Formaggi',
        'Pizza Diavolo',
        'Pizza Pescatore (Tuna & Olives)'
      ],
      pros: [
        'Open until 01:00 (01:30 Sat)—fills the late-night dinner gap in Ouarzazate',
        'Very affordable (~40 MAD pizzas) with crispy crust and Glovo delivery',
        'Easy street parking and attentive, kind family service'
      ],
      cons: [
        'Opens later on Fridays (16:00–01:00)',
        'Occasional people outside asking for leftovers after meals',
        'Cash only at the restaurant; no AC or Wi-Fi'
      ],
      knowBeforeYouGo: [
        'Opens at 11:30 most days, and at 16:00 on Fridays.',
        'Cash only when dining in; Glovo delivery available.'
      ],
      viewType: 'street',
      languagesSpoken: ['Arabic', 'French', 'English'],
      bestTimeToVisit: 'Late evening from 21:00 to 00:30',
      averageWaitMinutes: 10,
      exactAddressAndCoordinates: {
        address: 'Avenue Annasr (near Kasbah Taourirt), Centre-Ville, Ouarzazate 45000',
        lat: 30.9195,
        lng: -6.9032
      },
      googleRating: 4.2,
      googleReviewCount: 290,
      tripadvisorRating: 4.2,
      tripadvisorReviewCount: 40,
      theforkRating: 4.2,
      theforkReviewCount: 10,
      restaurantguruRating: 4.2,
      restaurantguruReviewCount: 284,
      openTime: '11:30',
      closeTime: '01:00',
      weeklySchedule: [
        { day: 'Monday', openTime: '11:30', closeTime: '01:00', isClosed: false },
        { day: 'Tuesday', openTime: '11:30', closeTime: '01:00', isClosed: false },
        { day: 'Wednesday', openTime: '11:30', closeTime: '01:00', isClosed: false },
        { day: 'Thursday', openTime: '11:30', closeTime: '01:00', isClosed: false },
        { day: 'Friday', openTime: '16:00', closeTime: '01:00', isClosed: false },
        { day: 'Saturday', openTime: '11:30', closeTime: '01:30', isClosed: false },
        { day: 'Sunday', openTime: '11:30', closeTime: '01:00', isClosed: false }
      ],
      seasonalHoursNote: 'Mon–Thu & Sun 11:30–01:00, Fri 16:00–01:00, Sat 11:30–01:30.',
      googleMapsUrl: 'https://maps.google.com/?q=Il+Postino+Ouarzazate',
      reservationMethod: ['walk-in', 'phone'],
      reservationContact: '+212524886969',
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
            id: 'crispy-thin-crust-pizzas',
            title: 'Crispy Thin-Crust Pizzas',
            items: [
              { id: 'pizza-quattro-formaggi', name: 'Pizza Quattro Formaggi', price: 42, description: 'Four-cheese thin-crust pizza baked crisp.' },
              { id: 'pizza-diavolo', name: 'Pizza Diavolo', price: 45, description: 'Spiced beef pepperoni and chili pepper pizza.' },
              { id: 'pizza-pescatore-tuna-olives', name: 'Pizza Pescatore (Tuna & Olives)', price: 40, description: 'Classic Moroccan-style tuna, mozzarella, and black olive pizza.' }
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
        tag: '~40 MAD Pizzas',
        tagColor: 'money',
        tone: 'good',
        description:
          'Super transparent budget pricing (around 40 MAD per pizza); bring cash when dining in or order via Glovo.',
        state: 'verified'
      },
      {
        id: 'health-safety',
        title: 'Health & Safety',
        icon: 'droplets',
        tag: 'Clean Owner-Run Shop',
        tagColor: 'water',
        tone: 'good',
        description:
          'Owner takes visible pride in keeping tables and the prep counter clean and fresh.',
        state: 'verified'
      },
      {
        id: 'culinary-authenticity',
        title: 'Culinary Authenticity',
        icon: 'chef',
        tag: 'Moroccan-Style Pizzeria',
        tagColor: 'food',
        tone: 'good',
        description:
          'Freshly baked thin-crust pizzas made with local halal meats and cheeses rather than imported Italian deli cuts; dry.',
        state: 'verified'
      },
      {
        id: 'comfort-environment',
        title: 'Comfort & Atmosphere',
        icon: 'megaphone',
        tag: 'Simple & Easy Parking',
        tagColor: 'safety',
        tone: 'caution',
        description:
          'Casual, unpretentious dining room with easy parking near Taourirt; note occasional panhandling outside street tables.',
        state: 'caution'
      },
      {
        id: 'service-expectations',
        title: 'Service Expectations',
        icon: 'clock',
        tag: 'Open Late Until 01:00',
        tagColor: 'safety',
        tone: 'good',
        description:
          'Polite, sincere service from 11:30 (16:00 Fridays) until 01:00–01:30; visit outside the 20:30–21:30 rush for fastest oven times.',
        state: 'verified'
      }
    ],
    reviewsData: { sources: [], reviews: [] }
  }
];
