/**
 * =========================================================================
 * MOROCCAN MATE — ACCOMMODATIONS (SLEEP) LISTINGS: AGADIR
 * =========================================================================
 * MASTER TEMPLATE REFERENCE & ALLOWED ARRAY OPTIONS BIBLE
 * Canonical Bible File: src/listings/sleep/template.sleep.ts
 *
 * When updating or generating new stay entries with external AI or web search,
 * you MUST strictly adhere to the following allowed array values:
 *
 * ALLOWED OPTIONS BIBLE:
 * - type:             'riad' | 'dar' | 'hotel' | 'kasbah' | 'desert-camp' | 'guesthouse' | 'hostel' | 'resort' | 'apartment' | 'villa' | 'lodge'
 * - lifestyle:        'lean' | 'balanced' | 'premium'
 * - locationFeel:     'medina-heart' | 'ville-nouvelle' | 'countryside'
 * - groupTypes:       'solo' | 'couple' | 'family' | 'friends' | 'large-groups' | 'seniors' | 'business-friendly' | 'nature-lover'
 * - safetyLevel:      1 | 2 | 3 | 4 | 5
 * - paymentMethods:   'cash' | 'credit_card' | 'visa' | 'mastercard' | 'cmi' | 'apple_pay' | 'google_pay' | 'bank_transfer'
 * - amenities:        'pool' | 'heated-pool' | 'indoor-pool' | 'hammam' | 'spa' | 'sauna' | 'garden' | 'breakfast' | 'ac' | 'heating' | 'wifi' | 'rooftop' | 'ensuite' | 'restaurant' | 'bar' | 'nightclub' | 'gym' | 'tennis' | 'yoga' | 'surf' | 'water-park' | 'kids-club' | 'all-inclusive' | 'beachfront' | 'private-beach' | 'swim-up-rooms' | 'parking' | 'kitchen' | 'kitchenette' | 'shared-kitchen' | 'elevator' | 'laundry' | 'room-service' | 'pet-friendly' | 'airport-transfer' | 'workspace' | '24h-reception' | 'concierge' | 'tour-desk' | 'halal' | 'vegetarian-friendly' | 'vegan-friendly' | 'gluten-free'
 * - dietaryOptions:   'halal' | 'vegetarian' | 'vegan' | 'gluten-free'
 * - coupleIdPolicy:   'marriage-cert-for-moroccans' | 'all-welcome-id-required' | 'check-directly'
 * - roomFeatures:     'soundproof' | 'workspace' | 'balcony' | 'terrace' | 'fireplace' | 'courtyard-view' | 'garden-view' | 'pool-view' | 'city-view' | 'mountain-view' | 'sea-view' | 'desert-view' | 'patio-access' | 'rooftop-access' | 'elevator-access' | 'shared-bathrooms' | 'bunk-beds' | 'lockers' | 'privacy-curtains' | 'seating-area' | 'living-area' | 'minibar' | 'safe' | 'tv'
 * - languagesSpoken:  'Arabic' | 'French' | 'English' | 'Spanish' | 'German' | 'Italian' | 'Portuguese' | 'Berber / Tamazight'
 * - archetypeAffinity:'first-timer' | 'culture' | 'adventure' | 'relaxed' | 'foodie' | 'budget' | 'luxury'
 *
 * FIT CHECK & STAY PAGE CONSISTENCY RULES:
 * - neighborhood: use exact names from touristic_organization.md for this city.
 * - locationFeel & nearMedina: set nearMedina: false when locationFeel is 'ville-nouvelle' or 'countryside'.
 * - Stay-Fit booleans (hasHeatedPool, hasAirportTransfer, acceptsCmiCard, has24hReception, hasWorkspace):
 *   use true/false ONLY when verified; leave as null (and coupleIdPolicy: 'check-directly') when unconfirmed.
 * - Keep description, vibeTags, and roomTypes[].view descriptive even when normalizing array tokens.
 *
 * BLANK COPY-PASTE TEMPLATE FOR NEW ENTRIES:
 * {
 *   id: 'stay-[city]-[slug]',
 *   city: 'agadir',
 *   name: '',
 *   neighborhood: 'Medina',
 *   description: '',
 *   pricePerNight: 850,
 *   lifestyle: 'balanced',
 *   type: 'riad',
 *   locationFeel: 'medina-heart',
 *   safetyLevel: 5,
 *   groupTypes: ['solo', 'couple', 'friends'],
 *   amenities: ['breakfast', 'ac', 'heating', 'wifi', 'rooftop', 'ensuite'],
 *   hasPool: false,
 *   hasBreakfast: true,
 *   hasAC: true,
 *   hasHeating: true,
 *   hasRooftop: true,
 *   hasEnsuite: true,
 *   hasRestaurant: false,
 *   hasBar: false,
 *   servesAlcohol: false,
 *   hasGym: false,
 *   hasElevator: false,
 *   hasLaundryService: true,
 *   hasRoomService: false,
 *   petFriendly: false,
 *   isWheelchairAccessible: false,
 *   accessibilityDetails: '',
 *   taxesIncluded: true,
 *   freeCancellation: true,
 *   kidsStayFree: false,
 *   nearMedina: true,
 *   nearBeach: false,
 *   nearMosque: true,
 *   isHiddenGem: false,
 *   images: [],
 *   tip: '',
 *   archetypeAffinity: ['first-timer', 'culture'],
 *   vibeTags: ['historic', 'intimate', 'tranquil'],
 *   tags: ['riad', 'medina', 'breakfast', 'rooftop', 'ac', 'wifi'],
 *   locationSummary: 'Medina',
 *   googleMapsUrl: 'https://maps.google.com/?q=',
 *   contactWhatsApp: '',
 *   bookingUrl: '',
 *   paymentMethods: ['credit_card', 'cash'],
 *   languagesSpoken: ['Arabic', 'French', 'English'],
 *   logistics: {
 *     checkIn: '14:00',
 *     checkOut: '11:00',
 *     luggageStorage: 'Available free of charge',
 *     parking: 'Public parking available nearby',
 *     airportTransfer: 'Available upon request',
 *     contact: ''
 *   },
 *   roomFeatures: ['courtyard-view', 'soundproof'],
 *   roomTypes: [{ name: 'Standard Double Room', view: 'Courtyard view', price: 850, beds: '1 Double bed', size: '20 sqm', available: true }],
 *   coordinates: { lat: 31.6295, lng: -7.9811 },
 *   googleRating: 4.7,
 *   googleReviewCount: 200,
 *   // Stay-Fit Quiz fields (null / 'check-directly' = unconfirmed, ask host)
 *   hasHeatedPool: null, // true | false | null
 *   hasAirportTransfer: null, // true | false | null
 *   acceptsCmiCard: null, // true | false | null (Moroccan CMI local bank cards)
 *   has24hReception: null, // true | false | null
 *   hasWorkspace: null, // true | false | null
 *   dietaryOptions: [], // 'halal' | 'vegetarian' | 'vegan' | 'gluten-free'
 *   coupleIdPolicy: 'check-directly', // 'marriage-cert-for-moroccans' | 'all-welcome-id-required' | 'check-directly'
 *   // Multi-platform reviews holder (hidden on UI until populated)
 *   reviewsData: { sources: [], reviews: [] }
 * }
 * =========================================================================
 */
import type { SleepListing } from '../types'

/**
 * SLEEP LISTING DATA TEMPLATE (Copy this for your search agent)
 * -------------------------------------------------------------
 * {
 *   'id': 'city-sleep-XX',
 *   'name': '',
 *   'type': 'riad | dar | hotel | kasbah | desert-camp | guesthouse | hostel | resort | apartment | villa | lodge',
 *   'neighborhood': '', // MUST match exact name from touristic_organization.md for this city
 *   'city': '[city]',
 *   'description': '', // Keep rich details (hammam, spa, garden, tours, pool) even when amenities use tokens
 *   'pricePerNight': 0,
 *   'lifestyle': 'lean | balanced | premium',
 *
 *   // ═══════════════════════════════════════════════════
 *   // IMAGES — now fetched from Google Places API via googlePlaceId
 *   // ═══════════════════════════════════════════════════
 *   // REMOVED: images: ['url1', 'url2', 'url3']
 *   // Instead, just add: // googlePlaceId: 'ChIJ...'
 *   // Frontend uses googlePlaceId to call Google Places API → gets photo_reference → builds <img> URLs
 *
 *   // ═══════════════════════════════════════════════════
 *   // RATINGS — organized per source (replaces single rating/reviewCount)
 *   // ═══════════════════════════════════════════════════
 *   // Search for real ratings from Google, TripAdvisor, Booking.com, and HotelGuru.
 *   // If you cannot find a rating for a specific source, set it to the same value as
 *   // the closest available one so average calculations don't break.
 *
 *   googleRating: [4.x],
 *   googleReviewCount: [number],
 *   tripadvisorRating: [4.x],
 *   tripadvisorReviewCount: [number],
 *   bookingRating: [4.x],
 *   bookingReviewCount: [number],
 *   hotelguruRating: [4.x],
 *   hotelguruReviewCount: [number],
 *
 *   // ═══════════════════════════════════════════════════
 *   // BOOLEAN AMENITIES & LOCATION
 *   // ═══════════════════════════════════════════════════
 *
 *   hasPool: true | false,
 *   hasBreakfast: true | false,
 *   hasAC: true | false,
 *   hasHeating: true | false,
 *   hasRooftop: true | false,
 *   hasEnsuite: true | false,
 *   hasRestaurant: true | false,
 *   hasBar: true | false,
 *   servesAlcohol: true | false, // Required by Fit Check dining filter (dry vs bar/alcohol)
 *   hasGym: true | false,
 *   hasElevator: true | false,
 *   hasLaundryService: true | false,
 *   hasRoomService: true | false,
 *   petFriendly: true | false,
 *   isWheelchairAccessible: true | false,
 *   accessibilityDetails: '', // Optional step-free / ground-floor room notes for Fit Check
 *   taxesIncluded: true | false,
 *   freeCancellation: true | false,
 *   kidsStayFree: true | false,
 *   isHiddenGem: false, // Optional true | false
 *
 *   nearMedina: true | false, // Must be false if locationFeel is 'ville-nouvelle' or 'countryside'
 *   nearBeach: true | false,
 *   nearMosque: true | false,
 *   locationFeel: 'medina-heart' | 'ville-nouvelle' | 'countryside',
 *   safetyLevel: 1 | 2 | 3 | 4 | 5,
 *
 *   // ═══════════════════════════════════════════════════
 *   // STAY-FIT QUIZ FIELDS (Fit Check Tool)
 *   // ═══════════════════════════════════════════════════
 *   // Only set true/false/array values when verified; use null / [] / 'check-directly' when unconfirmed.
 *   // IMPORTANT: Do NOT guess false when unknown — Fit Check treats false as a hard mismatch, while null prompts the guest.
 *
 *   hasHeatedPool: null, // true | false | null
 *   hasAirportTransfer: null, // true | false | null
 *   acceptsCmiCard: null, // true | false | null (Moroccan CMI local bank cards)
 *   has24hReception: null, // true | false | null
 *   hasWorkspace: null, // true | false | null
 *   dietaryOptions: [], // Allowed: 'halal' | 'vegetarian' | 'vegan' | 'gluten-free'
 *   coupleIdPolicy: 'check-directly', // Allowed: 'marriage-cert-for-moroccans' | 'all-welcome-id-required' | 'check-directly'
 *
 *   // ═══════════════════════════════════════════════════
 *   // TRUST SCORES
 *   // ═══════════════════════════════════════════════════
 *
 *   trustScores: {
 *     cleanliness: [1-10],
 *     safety: [1-10],
 *     staff: [1-10],
 *     value: [1-10],
 *     comfort: [1-10],
 *     location: [1-10]
 *   },
 *
 *   // ═══════════════════════════════════════════════════
 *
 *   // Allowed amenities: 'pool' | 'heated-pool' | 'indoor-pool' | 'hammam' | 'spa' | 'sauna' | 'garden' | 'breakfast' | 'ac' | 'heating' | 'wifi' | 'rooftop' | 'ensuite' | 'restaurant' | 'bar' | 'nightclub' | 'gym' | 'tennis' | 'yoga' | 'surf' | 'water-park' | 'kids-club' | 'all-inclusive' | 'beachfront' | 'private-beach' | 'swim-up-rooms' | 'parking' | 'kitchen' | 'kitchenette' | 'shared-kitchen' | 'elevator' | 'laundry' | 'room-service' | 'pet-friendly' | 'airport-transfer' | 'workspace' | '24h-reception' | 'concierge' | 'tour-desk' | 'halal' | 'vegetarian-friendly' | 'vegan-friendly' | 'gluten-free'
 *   amenities: ['wifi', 'pool', 'heated-pool', 'ac', 'breakfast', 'rooftop', 'ensuite', 'restaurant', 'gym', 'airport-transfer', 'workspace', '24h-reception'],
 *   tip: '[Short insider tip]',
 *   vibeTags: ['Authentic', 'Quiet', 'Modern'], // Include Hammam, Spa, Garden if applicable
 *   tags: ['riad', 'medina', 'breakfast', 'rooftop', 'ac', 'wifi'],
 *   locationSummary: 'Beachfront | City Center | Medina | Countryside | Residential | Tourist Zone',
 *   availabilityText: 'Available tonight | Only 2 rooms left | Available on selected dates',
 *   googleMapsUrl: 'https://maps.google.com/?q=[Name]+[City]',
 *   address: '[Full street address, City, Postal Code, Morocco]',
 *   coordinates: { lat: 31.6295, lng: -7.9811 },
 *
 *   // Allowed paymentMethods: 'cash' | 'credit_card' | 'visa' | 'mastercard' | 'cmi' | 'apple_pay' | 'google_pay' | 'bank_transfer'
 *   paymentMethods: ['credit_card', 'cash'],
 *   languagesSpoken: ['Arabic', 'French', 'English', 'Spanish', 'German'],
 *   groupTypes: ['solo', 'couple', 'family', 'friends', 'seniors', 'large-groups', 'business-friendly', 'nature-lover'],
 *
 *   // ═══════════════════════════════════════════════════
 *
 *   customStory: 'Brief history, owner background, or architecture notes...',
 *   neighborhoodOverview: 'Description of the local atmosphere, safety, and vibe...',
 *   hiddenFeesNotice: 'City tax of XX MAD per person/night not included...',
 *   pros: ['Pro 1', 'Pro 2'],
 *   cons: ['Con 1'],
 *
 *   // ═══════════════════════════════════════════════════
 *   // LOGISTICS
 *   // ═══════════════════════════════════════════════════
 *
 *   logistics: {
 *     checkIn: '14:00 - 22:00',
 *     checkOut: 'Before 11:00',
 *     luggageStorage: 'Free | Paid | None',
 *     parking: 'Free on-site | Nearby public | Valet',
 *     airportTransfer: 'Available upon request | Not available',
 *     contact: '+212 XXXXXXXXX'
 *   },
 *
 *   // ═══════════════════════════════════════════════════
 *   // ROOM FEATURES & TYPES
 *   // ═══════════════════════════════════════════════════
 *
 *   // Allowed roomFeatures: 'soundproof' | 'workspace' | 'balcony' | 'terrace' | 'fireplace' | 'courtyard-view' | 'garden-view' | 'pool-view' | 'city-view' | 'mountain-view' | 'sea-view' | 'desert-view' | 'patio-access' | 'rooftop-access' | 'elevator-access' | 'shared-bathrooms' | 'bunk-beds' | 'lockers' | 'privacy-curtains' | 'seating-area' | 'living-area' | 'minibar' | 'safe' | 'tv'
 *   roomFeatures: ['soundproof', 'workspace', 'courtyard-view'],
 *   roomTypes: [
 *     {
 *       name: 'Double Room',
 *       view: 'Courtyard view | Garden view | Pool view | City view | Mountain view | Sea view',
 *       price: 500,
 *       beds: '1 Queen',
 *       size: '20m2',
 *     }
 *   ],
 *
 *   // ═══════════════════════════════════════════════════
 *   // NEIGHBORHOOD DISTANCES
 *   // ═══════════════════════════════════════════════════
 *
 *   neighborhoodDistances: [
 *     { label: 'Beach', distance: '500m', time: '5 min walk', icon: 'beach' }
 *   ],
 *
 *   // ═══════════════════════════════════════════════════
 *
 *   cancellationPolicy: 'Free cancellation up to 24h before check-in | Flexible | Non-refundable',
 *   childPolicy: 'Children welcome | Free under 6 | Extra bed 200 MAD',
 *   officialWebsite: 'https://...',
 *   instagramHandle: '@...',
 *
 *   // googlePlaceId: 'PLACE_ID_HERE',
 *
 *   // ═══════════════════════════════════════════════════
 *   // REVIEW HIGHLIGHTS
 *   // ═══════════════════════════════════════════════════
 *
 *   reviewHighlights: {
 *     solo: 'Great insight for solo...',
 *     couples: 'Great for couples...',
 *     families: 'Kid-friendly details...',
 *     business: 'Wi-Fi test details...',
 *     nomad: 'Remote work specific insight...'
 *   },
 *
 *   // ═══════════════════════════════════════════════════
 *   // MULTI-PLATFORM REVIEWS HOLDER (hidden on UI until populated)
 *   // ═══════════════════════════════════════════════════
 *   reviewsData: { sources: [], reviews: [] }
 * }
 */

export const agadirSleep: SleepListing[] = [
  {
    id: 'a-sleep-1',
    name: 'Sofitel Agadir Thalassa Sea & Spa',
    type: 'hotel',
    neighborhood: 'Secteur Balnéaire',
    city: 'agadir',
    description: 'A haven of well-being where Berber hospitality meets French elegance, right beside a private beach. Features thalasso spa and co-working space.',
    pricePerNight: 245,
    lifestyle: 'premium',
    amenities: ['wifi', 'pool', 'heated-pool', 'spa', 'beachfront', 'private-beach', 'breakfast', 'restaurant', 'bar', 'gym', 'elevator', 'laundry', 'room-service', 'ensuite', 'ac', 'heating', 'pet-friendly', 'airport-transfer', 'workspace', '24h-reception'],
    // ── RATINGS ──
    googleRating: 4.5,
    googleReviewCount: 4321,
    tripadvisorRating: 4.5,
    tripadvisorReviewCount: 4524,
    bookingRating: 4.4,
    bookingReviewCount: 977,
    hotelguruRating: 4.5,
    hotelguruReviewCount: 850,

    hasPool: true,
    hasBreakfast: true,
    hasAC: true,
    hasHeating: true,
    hasRooftop: false,
    hasEnsuite: true,
    hasRestaurant: true,
    hasBar: true,
    servesAlcohol: true,
    hasGym: true,
    hasElevator: true,
    hasLaundryService: true,
    hasRoomService: true,
    petFriendly: true,
    taxesIncluded: false,
    freeCancellation: true,
    kidsStayFree: false,

    nearMedina: false,
    nearBeach: true,
    // sleep-location quiz question tag
    locationFeel: "ville-nouvelle",
    nearMosque: false,
    safetyLevel: 5,
    groupTypes: ['solo', 'couple', 'family', 'business-friendly', 'seniors'],
    // googlePlaceId: "PLACE_ID_HERE",

    tip: 'The hotel has banned single-use plastic. Book the "Romantic Getaway" package for champagne and in-room breakfast at a reduced rate.',
    vibeTags: ['Luxury', 'Beachfront', 'Spa', 'Elegant', '5-Star', 'Heated Pool', 'Private Beach'],
    locationSummary: "Agadir Seaside Promenade & Marina",
    availabilityText: 'Available tonight - Only 3 rooms left',
    googleMapsUrl: 'https://www.google.com/maps/place/30.398086,-9.597577/@30.398086,-9.597577,17z',
    affiliateLinks: { bookingCom: 'https://www.booking.com/hotel/ma/sofitel-agadir-thalassa-sea.html' },
    address: 'Baie des Palmiers, Cité Founty P5, Secteur Touristique, Agadir 80010, Morocco',
    paymentMethods: ['credit_card', 'cash'],
    languagesSpoken: ['Arabic', 'French', 'English'],

    customStory: 'Part of the Accor Sofitel collection, this 173-room (3 floors) flagship property was built in 2011, opened in April 2012, and completed a major renovation in 2025 with a strong focus on thalassotherapy and sustainability.',
    neighborhoodOverview: 'Situated in the exclusive southern end of the Agadir bay promenade, offering the quietest beachfront experience away from the marina crowds.',
    hiddenFeesNotice: 'City tax of 39.60 MAD per person/night not included (confirm exact rate directly). Pets allowed on request—verify directly whether fees apply (some OTAs list free, others mention charges).',
    pros: ['Private beach access', 'World-class thalasso spa', 'Excellent French-Moroccan dining'],
    cons: ['Can feel large and resort-like', 'Breakfast not always included in base rate'],

    trustScores: {
      cleanliness: 9.2,
      safety: 9.3,
      staff: 9.1,
      value: 8.4,
      comfort: 9.0,
      location: 9.4
    },
    logistics: {
      checkIn: '15:00 - 23:59',
      checkOut: 'Before 12:00',
      luggageStorage: 'Free',
      parking: 'Free on-site',
      airportTransfer: 'Paid shuttle available upon request',
      contact: '+212528388000'
    },
    roomFeatures: ['soundproof', 'workspace', 'balcony'],
    roomTypes: [
    ],
    neighborhoodDistances: [
      { label: 'Beach', distance: '50m', time: '1 min walk', icon: 'beach' },
      { label: 'City Centre', distance: '3.5km', time: '8 min drive', icon: 'city' },
      { label: 'Agadir Airport', distance: '25km', time: '30 min drive', icon: 'plane' }
    ],
    cancellationPolicy: 'Free cancellation up to 24h before check-in',
    childPolicy: 'Children welcome - free under 12',
    officialWebsite: 'https://all.accor.com/hotel/5242/index.en.shtml',
    instagramHandle: '@sofitelagadirthalassa',
    isWheelchairAccessible: true,

    reviewHighlights: {
      solo: 'Perfect for a relaxing solo escape with excellent spa treatments.',
      couples: 'Romantic private beach and sunset dinners.',
      families: 'Spacious rooms and kids activities available.',
      business: 'Co-working space and fast WiFi make it ideal for work.',
      nomad: 'The quiet ocean-view balcony is the perfect workspace.'
    },
    coordinates: {
      lat: 30.391612,
      lng: -9.598192
    },
    tags: ["family-favorite", "5-star", "beachfront", "private-beach", "heated-pool"],
    // Multi-platform reviews holder (hidden on UI until populated)
    reviewsData: { sources: [], reviews: [] },
    // Stay-Fit Quiz fields (null / 'check-directly' = unconfirmed, ask host)
    hasHeatedPool: true,
    hasAirportTransfer: true,
    acceptsCmiCard: null,
    has24hReception: true,
    hasWorkspace: true,
    dietaryOptions: [],
    coupleIdPolicy: 'marriage-cert-for-moroccans',
  },
  {
    id: 'a-sleep-2',
    name: 'Sofitel Agadir Royal Bay Resort',
    type: 'hotel',
    neighborhood: 'Secteur Balnéaire',
    city: 'agadir',
    description: 'A blend of modern design and Moroccan artistry. Beachfront property with a spacious heated pool and spa offering traditional argan oil treatments.',
    pricePerNight: 310,
    lifestyle: 'premium',
    amenities: ['wifi', 'pool', 'heated-pool', 'spa', 'beachfront', 'private-beach', 'swim-up-rooms', 'breakfast', 'restaurant', 'bar', 'nightclub', 'gym', 'elevator', 'laundry', 'room-service', 'ensuite', 'ac', 'heating', 'airport-transfer', 'workspace', '24h-reception', 'vegetarian-friendly', 'vegan-friendly', 'gluten-free'],
    googleRating: 4.5,
    googleReviewCount: 4143,
    tripadvisorRating: 4.4,
    tripadvisorReviewCount: 5099,
    bookingRating: 3.9,
    bookingReviewCount: 758,
    hotelguruRating: 4.4,
    hotelguruReviewCount: 970,

    hasPool: true,
    hasBreakfast: true,
    hasAC: true,
    hasHeating: true,
    hasRooftop: false,
    hasEnsuite: true,
    hasRestaurant: true,
    hasBar: true,
    servesAlcohol: true,
    hasGym: true,
    hasElevator: true,
    hasLaundryService: true,
    hasRoomService: true,
    petFriendly: false,
    taxesIncluded: false,
    freeCancellation: true,
    kidsStayFree: false,

    nearMedina: false,
    nearBeach: true,
    // sleep-location quiz question tag
    locationFeel: "ville-nouvelle",
    nearMosque: false,
    safetyLevel: 5,
    groupTypes: ['solo', 'couple', 'family', 'business-friendly', 'seniors'],
    // googlePlaceId: "PLACE_ID_HERE",

    tip: 'The Sunday Brunch served poolside is world class—book it in advance as it fills up fast. Check room category carefully if you want a private balcony.',
    vibeTags: ['Modern', 'Beachfront', 'Spa', 'Family', '5-Star', 'Nightclub', 'Private Beach', 'Swim-Up', 'Heated Pool'],
    locationSummary: "Agadir Seaside Promenade & Marina",
    availabilityText: 'Available tonight',
    googleMapsUrl: 'https://www.google.com/maps/place/30.393134,-9.596515/@30.393134,-9.596515,17z',
    affiliateLinks: { bookingCom: 'https://www.booking.com/hotel/ma/sofitel-agadir-royal-bay-resort.html' },
    address: 'Baie des Palmiers, BP 226 Cité Founty P4, Secteur Touristique, Agadir 80000, Morocco',
    paymentMethods: ['credit_card', 'cash'],
    languagesSpoken: ['Arabic', 'French', 'English'],

    customStory: 'Part of the Sofitel Royal Bay collection, this 273-room (3 floors) resort was built in 2000 and renovated in 2024, known for its Moroccan-inspired design and direct promenade access.',
    neighborhoodOverview: 'Located in the prime tourist sector of Agadir, right on the promenade.',
    hiddenFeesNotice: 'City tax of 28.60 MAD per person/night not included. Note: verify incidental card hold/deposit requirements at check-in, as some recent guests reported sizable holds.',
    pros: ['Stunning beachfront location', 'Excellent argan oil spa & heated pool', 'Multiple dining options with vegetarian, vegan & gluten-free choices'],
    cons: ['Premium pricing & mixed Booking.com score (7.7/10)', 'Some rooms lack balconies or still show wear'],

    trustScores: {
      cleanliness: 9.0,
      safety: 9.1,
      staff: 9.0,
      value: 8.2,
      comfort: 9.1,
      location: 9.5
    },
    logistics: {
      checkIn: '15:00 - 23:59',
      checkOut: 'Before 12:00',
      luggageStorage: 'Free',
      parking: 'Free on-site',
      airportTransfer: 'Available upon request',
      contact: '+212528253400'
    },
    roomFeatures: ['soundproof', 'workspace', 'balcony'],
    roomTypes: [
    ],
    neighborhoodDistances: [
      { label: 'Beach', distance: 'Direct', time: '0 min', icon: 'beach' },
      { label: 'Promenade', distance: '200m', time: '3 min walk', icon: 'walk' }
    ],
    cancellationPolicy: 'Free cancellation up to 24h before check-in',
    childPolicy: 'Children welcome',
    officialWebsite: 'https://all.accor.com/hotel/a7z3/index.en.shtml',
    instagramHandle: '@sofitelagadirroyalbay',
    isWheelchairAccessible: true,

    reviewHighlights: {
      solo: 'Great spa and peaceful beach access.',
      couples: 'Beautiful pool and romantic dinners.',
      families: 'Spacious rooms and kids club.',
      business: 'Meeting facilities and fast WiFi.',
      nomad: 'Good workspace and stable fiber internet.'
    },
    coordinates: {
      lat: 30.39325,
      lng: -9.597075
    },
    tags: ["family-favorite"],
    // Multi-platform reviews holder (hidden on UI until populated)
    reviewsData: { sources: [], reviews: [] },
    // Stay-Fit Quiz fields (null / 'check-directly' = unconfirmed, ask host)
    hasHeatedPool: true,
    hasAirportTransfer: true,
    acceptsCmiCard: null,
    has24hReception: true,
    hasWorkspace: true,
    dietaryOptions: ['vegetarian', 'vegan', 'gluten-free'],
    coupleIdPolicy: 'marriage-cert-for-moroccans',
  },
  {
    id: 'a-sleep-3',
    name: 'Fairmont Taghazout Bay',
    type: 'hotel',
    neighborhood: 'Taghazout Bay',
    city: 'agadir',
    description: 'Luxurious resort set amidst 45 acres of landscaped gardens, offering a beach-chic aesthetic with modern amenities 9 miles north of Agadir.',
    pricePerNight: 425,
    lifestyle: 'premium',
    amenities: ['wifi', 'pool', 'heated-pool', 'spa', 'beachfront', 'breakfast', 'restaurant', 'bar', 'gym', 'rooftop', 'surf', 'kids-club', 'swim-up-rooms', 'elevator', 'laundry', 'room-service', 'ensuite', 'ac', 'heating', 'airport-transfer', '24h-reception', 'workspace', 'vegetarian-friendly', 'vegan-friendly'],
    googleRating: 4.8,
    googleReviewCount: 2212,
    tripadvisorRating: 4.7,
    tripadvisorReviewCount: 665,
    bookingRating: 4.4,
    bookingReviewCount: 351,
    hotelguruRating: 4.6,
    hotelguruReviewCount: 570,

    hasPool: true,
    hasBreakfast: true,
    hasAC: true,
    hasHeating: true,
    hasRooftop: true,
    hasEnsuite: true,
    hasRestaurant: true,
    hasBar: true,
    servesAlcohol: true,
    hasGym: true,
    hasElevator: true,
    hasLaundryService: true,
    hasRoomService: true,
    petFriendly: false,
    taxesIncluded: false,
    freeCancellation: true,
    kidsStayFree: true,

    nearMedina: false,
    nearBeach: true,
    // sleep-location quiz question tag
    locationFeel: "countryside",
    nearMosque: false,
    safetyLevel: 5,
    groupTypes: ['solo', 'couple', 'family', 'business-friendly', 'seniors'],
    // googlePlaceId: "PLACE_ID_HERE",

    tip: 'Request a villa-style room for maximum privacy and garden views. Taghazout is a vibrant surf and yogi hangout.',
    vibeTags: ['Luxury', 'Surf', 'Garden', 'Eco', '5-Star', 'Beachfront', 'Heated Pool', 'Kids Club', 'Swim-Up'],
    locationSummary: "Taghazout Bay Resort",
    availabilityText: 'Available tonight',
    googleMapsUrl: 'https://www.google.com/maps/place/30.516127,-9.686902/@30.516127,-9.686902,17z',
    affiliateLinks: { bookingCom: 'https://www.booking.com/hotel/ma/fairmont-taghazout-bay.html' },
    address: "Station Touristique Taghazout Bay, Km 17 Route d'Essaouira, Taghazout 80750, Morocco",
    paymentMethods: ['credit_card', 'cash'],
    languagesSpoken: ['Arabic', 'French', 'English'],

    customStory: 'Part of the Fairmont brand, this 5-star resort (152 rooms across 4 floors, plus private villas) was built in 2020 and opened in 2021 focusing on wellness and surf culture.',
    neighborhoodOverview: 'Set in 45 acres of gardens in the Taghazout Bay area, a quieter upscale zone north of Agadir.',
    hiddenFeesNotice: 'City tax of 28.60 MAD per person/night not included (verify exact rate directly). Verify pet policy directly before booking—some Accor listings tag the resort as pet-friendly.',
    pros: ['Stunning 45-acre gardens', 'Direct surf access & heated pools (including magnesium pool)', 'Multiple dining options with vegetarian & vegan choices'],
    cons: ['Far from Agadir center (15-20 min drive)', 'Premium prices'],

    trustScores: {
      cleanliness: 9.3,
      safety: 9.4,
      staff: 9.2,
      value: 8.0,
      comfort: 9.3,
      location: 8.7
    },
    logistics: {
      checkIn: '15:00 - 23:59',
      checkOut: 'Before 12:00',
      luggageStorage: 'Free',
      parking: 'Free on-site',
      airportTransfer: 'Paid shuttle available upon request',
      contact: '+212528282828'
    },
    roomFeatures: ['soundproof', 'workspace', 'balcony', 'sea-view'],
    roomTypes: [
    ],
    neighborhoodDistances: [
      { label: 'Taghazout Beach', distance: '300m', time: '5 min walk', icon: 'beach' },
      { label: 'Agadir City', distance: '14km', time: '20 min drive', icon: 'city' }
    ],
    cancellationPolicy: 'Free cancellation up to 48h before check-in',
    childPolicy: 'Children welcome - kids club available',
    officialWebsite: 'https://www.fairmont.com/taghazout-bay/',
    instagramHandle: '@fairmonttaghazoutbay',
    isWheelchairAccessible: true,

    reviewHighlights: {
      solo: 'Ideal for surfers and wellness seekers.',
      couples: 'Romantic villas and sunset yoga.',
      families: 'Great kids club and large gardens.',
      business: 'Meeting rooms and peaceful setting.',
      nomad: 'Good for digital detox nomads.'
    },
    coordinates: {
      lat: 30.51659,
      lng: -9.686777
    },
    tags: ["family-favorite"],
    // Multi-platform reviews holder (hidden on UI until populated)
    reviewsData: { sources: [], reviews: [] },
    // Stay-Fit Quiz fields (null / 'check-directly' = unconfirmed, ask host)
    hasHeatedPool: true,
    hasAirportTransfer: true,
    acceptsCmiCard: null,
    has24hReception: true,
    hasWorkspace: true,
    dietaryOptions: ['vegetarian', 'vegan'],
    coupleIdPolicy: 'check-directly',
  },
  {
    id: 'a-sleep-4',
    name: 'The View Agadir',
    type: 'hotel',
    neighborhood: 'Centre-Ville',
    city: 'agadir',
    description: 'Contemporary luxury overlooking the Atlantic Ocean. Features six diverse restaurants (plus Le V breakfast & Cedar Lounge) and attracts a young, trendy crowd.',
    pricePerNight: 250,
    lifestyle: 'premium',
    amenities: ['wifi', 'pool', 'heated-pool', 'indoor-pool', 'spa', 'beachfront', 'breakfast', 'restaurant', 'bar', 'rooftop', 'gym', 'elevator', 'laundry', 'room-service', 'ensuite', 'ac', 'heating', 'airport-transfer', '24h-reception', 'workspace', 'halal', 'vegetarian-friendly', 'vegan-friendly', 'gluten-free'],
    googleRating: 4.3,
    googleReviewCount: 655,
    tripadvisorRating: 4.1,
    tripadvisorReviewCount: 194,
    bookingRating: 4.4,
    bookingReviewCount: 2410,
    hotelguruRating: 4.5,
    hotelguruReviewCount: 840,

    hasPool: true,
    hasBreakfast: true,
    hasAC: true,
    hasHeating: true,
    hasRooftop: true,
    hasEnsuite: true,
    hasRestaurant: true,
    hasBar: true,
    hasGym: true,
    hasElevator: true,
    hasLaundryService: true,
    hasRoomService: true,
    petFriendly: false,
    taxesIncluded: false,
    freeCancellation: true,
    kidsStayFree: false,

    nearMedina: false,
    nearBeach: true,
    // sleep-location quiz question tag
    locationFeel: "ville-nouvelle",
    nearMosque: false,
    safetyLevel: 5,
    groupTypes: ['solo', 'couple', 'family', 'business-friendly', 'seniors'],
    // googlePlaceId: "PLACE_ID_HERE",

    tip: 'Treat yourself to innovative fine dining at Le Sensya. Ask for a high-floor room for panoramic Atlantic views.',
    vibeTags: ['Modern', 'Trendy', 'Views', 'Nightlife', '5-Star', 'Beachfront', 'Heated Pool'],
    locationSummary: "Agadir Seaside Promenade & Marina",
    availabilityText: 'Available tonight',
    googleMapsUrl: 'https://www.google.com/maps/place/30.41558847,-9.60315585/@30.41558847,-9.60315585,17z',
    affiliateLinks: { bookingCom: 'https://www.booking.com/hotel/ma/the-view-agadir-hotel.html' },
    address: 'Boulevard du 20 Août, BP 20012, Agadir 80000, Morocco',
    paymentMethods: ['credit_card', 'cash'],
    languagesSpoken: ['Arabic', 'French', 'English'],

    customStory: 'Stands on the former Royal Atlas site after a full rebuild and rebrand, opening as The View Agadir in March 2024 with 272 rooms across 5–6 floors and 3 lifts.',
    neighborhoodOverview: 'Located in the vibrant city centre, steps from the beach, restaurants and nightlife.',
    hiddenFeesNotice: 'City tax of 28.60 MAD per person/night not included (verify exact rate directly). Refundable 1,000 MAD damage deposit collected by credit card on arrival (minimum check-in age 18). Official central reservations: +212 529 080 100.',
    pros: ['Great central location', 'Multiple restaurants & Buddha-Bar Beach', 'Heated outdoor pool & heated indoor spa pool'],
    cons: ['Can get busy with events', 'Premium resort pricing'],

    trustScores: {
      cleanliness: 8.9,
      safety: 9.0,
      staff: 8.8,
      value: 8.5,
      comfort: 8.9,
      location: 9.6
    },
    logistics: {
      checkIn: '15:00 - 23:59',
      checkOut: 'Before 12:00',
      luggageStorage: 'Free',
      parking: 'Valet',
      airportTransfer: 'Paid shuttle available upon request',
      contact: '+212528294040'
    },
    roomFeatures: ['workspace', 'balcony', 'sea-view'],
    roomTypes: [
    ],
    neighborhoodDistances: [
      { label: 'Beach', distance: '200m', time: '2 min walk', icon: 'beach' },
      { label: 'Souk El Had', distance: '2km', time: '5 min drive', icon: 'market' }
    ],
    cancellationPolicy: 'Free cancellation up to 24h before check-in',
    childPolicy: 'Children welcome (confirm age limit for free stay directly—some OTAs list ages 6–12 free)',
    officialWebsite: 'https://theviewhotels.com/en/our-views/hotel-agadir',
    instagramHandle: '@theviewagadir',
    isWheelchairAccessible: true,

    reviewHighlights: {
      solo: 'Trendy vibe perfect for solo travelers.',
      couples: 'Romantic ocean views and dining.',
      families: 'Spacious rooms and activities.',
      business: 'Excellent WiFi and central position.',
      nomad: 'Great rooftop workspace with sea views.'
    },
    coordinates: {
      lat: 30.415524,
      lng: -9.603529
    },
    tags: ["family-favorite"],
    foodStyles: ['Neo-Moroccan', 'Italian Fine Dining', 'Poolside Grill & Lounge', 'Buddha-Bar Beach & Nazka Fusion'],
    servesAlcohol: true,
    bestDishes: [
      'Chicken Pastilla',
      'Blue Lobster Pastilla',
      'Tagliolini Burro e Tartufo',
      'The View Cheeseburger',
    ],
    menu: {
      currency: 'MAD',
      lastUpdated: 'Verified 2026 Official Outlet Menus',
      serviceChargeIncluded: true,
      sections: [
        {
          id: 'mima-kitchen',
          title: 'Mima Kitchen (Neo-Moroccan Cuisine)',
          titleEn: 'Mima Kitchen — Neo-Moroccan',
          description: 'Refined Moroccan starters, signature pastillas, tagines, and couscous',
          items: [
            { id: 'view-chicken-pastilla', name: 'Chicken Pastilla', price: 180, isSignature: true, dietary: ['halal'] },
            { id: 'view-lobster-pastilla', name: 'Blue Lobster Pastilla', price: 290, isSignature: true, dietary: ['halal'] },
            { id: 'view-gambas-chrekate', name: 'Gambas Chrekate', price: 190, dietary: ['halal'] },
            { id: 'view-tanjia-scallops', name: 'Tanjia-style Scallops', price: 290, dietary: ['halal'] },
            { id: 'view-langoustine-karan', name: 'Langoustine Karan Confit', price: 280, dietary: ['halal'] },
            { id: 'view-coquelet-tagine', name: 'Tagine of Coquelet Mqalli', price: 220, dietary: ['halal'] },
            { id: 'view-beef-tagine', name: 'Beef Tagine (Berber Style)', price: 290, dietary: ['halal'] },
            { id: 'view-marrakchi-tanjia', name: 'Marrakchi Beef Shank Tanjia', price: 290, isSignature: true, dietary: ['halal'] },
            { id: 'view-lamb-mrouzia', name: 'Lamb Shank Mrouzia-style', price: 320, dietary: ['halal'] },
            { id: 'view-fish-tagine', name: 'Atlantic Fish Tagine', price: 320, dietary: ['halal'] },
            { id: 'view-seffa-medfouna', name: 'Seffa Medfouna', price: 200, dietary: ['halal'] },
            { id: 'view-veg-couscous', name: 'Vegetarian Couscous', price: 180, dietary: ['vegetarian', 'halal'] },
            { id: 'view-tfaya-couscous', name: 'Couscous Tfaya with Chicken', price: 220, dietary: ['halal'] },
            { id: 'view-lamb-couscous', name: 'Lamb Couscous with Seven Vegetables', price: 250, dietary: ['halal'] },
            { id: 'view-rfissa', name: 'Rfissa with Farm Chicken', price: 280, dietary: ['halal'] },
            { id: 'view-boulfafe-filet', name: 'Beef Filet Medallion Boulfafe Style', price: 320, dietary: ['halal'] },
            { id: 'view-charmoula-seabass', name: 'Sea Bass Crusted with Green Charmoula', price: 320, dietary: ['halal'] },
          ],
        },
        {
          id: 'le-sensya',
          title: 'Le Sensya (Italian Fine Dining)',
          titleEn: 'Le Sensya — Italian Fine Dining',
          description: 'Antipasti, handmade pasta, risottos, steaks, and Italian desserts',
          items: [
            { id: 'sensya-carciofo', name: 'Carciofo Arrosto (Roasted Artichoke)', price: 140, dietary: ['vegetarian'], portionNotes: '140–160 MAD depending on garnish' },
            { id: 'sensya-cannoli-manzo', name: 'Cannoli di Manzo (Beef Tartare Cannoli)', price: 150, portionNotes: '150–200 MAD' },
            { id: 'sensya-parmigiana', name: 'Parmigiana di Melanzane', price: 190, dietary: ['vegetarian'] },
            { id: 'sensya-burrata', name: 'Carpaccio di Pomodoro con Burrata', price: 200, dietary: ['vegetarian'] },
            { id: 'sensya-fresella', name: 'Fresella di Mare (Fish Salad)', price: 290 },
            { id: 'sensya-tonno', name: 'Tonno Agli Agrumi (Marinated Tuna)', price: 180 },
            { id: 'sensya-vongole', name: 'Sauté di Vongole', price: 180 },
            { id: 'sensya-astice', name: 'Zuppa di Astice (Lobster Soup)', price: 250 },
            { id: 'sensya-nerano', name: 'Linguine alla Nerano', price: 170, dietary: ['vegetarian'], portionNotes: '170–200 MAD' },
            { id: 'sensya-caprese', name: 'Ravioli Caprese', price: 170, dietary: ['vegetarian'], portionNotes: '170–200 MAD' },
            { id: 'sensya-capelli', name: "Capelli d'Angelo (Caviar & Anchovy)", price: 295 },
            { id: 'sensya-gnocchi-seppia', name: 'Gnocchi alla Genovese di Seppia', price: 190, portionNotes: '190–220 MAD' },
            { id: 'sensya-gnocchi-mare', name: 'Gnocchi ai Frutti di Mare', price: 220 },
            { id: 'sensya-canneloni', name: 'Canneloni di Pesce Bianco', price: 240, portionNotes: '240–250 MAD' },
            { id: 'sensya-risotto', name: 'Risotto Gamberi di Mazza e Limone', price: 280 },
            { id: 'sensya-tartufo', name: 'Tagliolini Burro e Tartufo (Butter & Truffle)', price: 340, isSignature: true, dietary: ['vegetarian'] },
            { id: 'sensya-calamaro', name: 'Calamaro with Peppers & Almonds', price: 190 },
            { id: 'sensya-porchetta', name: 'Porchetta di Agnello (Rolled Lamb Belly)', price: 250 },
            { id: 'sensya-filet-mignon', name: 'Beef Fillet Mignon', price: 295 },
            { id: 'sensya-spigola', name: 'Spigola (Atlantic Sea Bass)', price: 280 },
            { id: 'sensya-tbone', name: 'T-Bone Steak', price: 790 },
            { id: 'sensya-king-prawns', name: 'King Prawns (6 pieces)', price: 380 },
            { id: 'sensya-desserts', name: 'Tiramisu, Mille-feuille, or Chocolate Delicacies', price: 120, dietary: ['vegetarian'] },
          ],
        },
        {
          id: 'dielli-pool-grill',
          title: 'Dielli (Pool Bar & Grill)',
          titleEn: 'Dielli — Pool Bar & Grill',
          description: 'Daytime tapas, poke bowls, pasta, burgers, and grilled catches by the pool',
          items: [
            { id: 'dielli-anchovy', name: 'Garden Vegetable & Anchovy Basket', price: 110 },
            { id: 'dielli-tempura', name: 'Eggplant & Zucchini Tempura', price: 120, dietary: ['vegetarian'] },
            { id: 'dielli-feta-melon', name: 'Feta & Melon Salad', price: 140, dietary: ['vegetarian'] },
            { id: 'dielli-chicken-quesadillas', name: 'Roasted Chicken Quesadillas', price: 140, dietary: ['halal'] },
            { id: 'dielli-kefta-quesadillas', name: 'Spiced Kefta Quesadillas', price: 150, dietary: ['halal'] },
            { id: 'dielli-quinoa-salad', name: 'Quinoa, Avocado & Mango Salad', price: 180, dietary: ['vegetarian'] },
            { id: 'dielli-tataki-bowl', name: 'Tataki Beef Poke Bowl', price: 190 },
            { id: 'dielli-tentation-salad', name: 'Shrimp & Crab Salad with Argan Oil', price: 200 },
            { id: 'dielli-salmon-bowl', name: 'Marinated & Smoked Salmon Poke Bowl', price: 200 },
            { id: 'dielli-rigatoni', name: 'Rigatoni (Pesto or Arrabbiata)', price: 150, dietary: ['vegetarian'] },
            { id: 'dielli-chicken-skewers', name: 'Duo of Marinated Chicken Skewers', price: 180, dietary: ['halal'] },
            { id: 'dielli-calamari', name: 'Grilled Fresh Calamari with Chorizo', price: 180 },
            { id: 'dielli-cheeseburger', name: 'The View Cheeseburger (200g Charolais)', price: 190, isSignature: true },
            { id: 'dielli-fusilli-seafood', name: 'Fusilli with Seafood', price: 200 },
            { id: 'dielli-saint-pierre', name: 'Marinated Saint-Pierre Fillet', price: 240 },
          ],
        },
        {
          id: 'chay-lounge',
          title: 'Chay Lounge (Smoothies, Mocktails & Cocktails)',
          titleEn: 'Chay Lounge — Drinks & Mixology',
          description: 'Fresh health smoothies, house mocktails, and signature oceanfront cocktails',
          items: [
            { id: 'chay-smoothies', name: 'Smoothies & Health Drinks (Red Berries, Sunny, Red Detox, The Garden)', price: 90, dietary: ['vegan', 'gluten-free'] },
            { id: 'chay-mocktails', name: 'Chay House Mocktails', price: 110, dietary: ['vegan'], portionNotes: '110–140 MAD' },
            { id: 'chay-cocktails', name: 'Signature Cocktails (The View Martini, Smoked Negroni, Barrel Aged Manhattan)', price: 180, isSignature: true },
          ],
        },
        {
          id: 'buddha-bar-nazka',
          title: 'Buddha-Bar Beach Agadir & Nazka by Buddha-Bar',
          titleEn: 'Buddha-Bar Beach & Nazka',
          description: 'Oceanfront lifestyle dining, sushi, Peruvian-Japanese Nikkei cuisine, and signature mixology',
          items: [
            { id: 'view-buddha-bar-beach', name: 'Buddha-Bar Beach — Pacific Rim Small Plates, Sushi & Signature Cocktails', price: 0, isSignature: true, portionNotes: 'À la carte beachfront restaurant & lounge' },
            { id: 'view-nazka', name: 'Nazka by Buddha-Bar — Nikkei Ceviches, Robata & Fusion Sharing Plates', price: 0, portionNotes: 'À la carte evening dining' },
          ],
        },
      ],
    },
    // Multi-platform reviews holder (hidden on UI until populated)
    reviewsData: { sources: [], reviews: [] },
    // Stay-Fit Quiz fields (null / 'check-directly' = unconfirmed, ask host)
    hasHeatedPool: true,
    hasAirportTransfer: true,
    acceptsCmiCard: null,
    has24hReception: true,
    hasWorkspace: true,
    dietaryOptions: ['halal', 'vegetarian', 'vegan', 'gluten-free'],
    coupleIdPolicy: 'check-directly',
  },
  {
    id: 'a-sleep-5',
    name: 'Riad Villa Blanche',
    type: 'riad',
    neighborhood: 'Secteur Balnéaire',
    city: 'agadir',
    description: 'Intimate and elegant 4-star boutique hotel blending traditional Moroccan elements with modern comforts, featuring a spa with Berber rituals and a heated indoor pool.',
    pricePerNight: 230,
    lifestyle: 'premium',
    amenities: ['wifi', 'pool', 'heated-pool', 'indoor-pool', 'spa', 'breakfast', 'restaurant', 'bar', 'gym', 'rooftop', 'elevator', 'laundry', 'room-service', 'ensuite', 'ac', 'heating', 'pet-friendly', 'airport-transfer', '24h-reception'],
    googleRating: 4.2,
    googleReviewCount: 918,
    tripadvisorRating: 4.5,
    tripadvisorReviewCount: 604,
    bookingRating: 4.4,
    bookingReviewCount: 511,
    hotelguruRating: 4.5,
    hotelguruReviewCount: 550,

    hasPool: true,
    hasBreakfast: true,
    hasAC: true,
    hasHeating: true,
    hasRooftop: true,
    hasEnsuite: true,
    hasRestaurant: true,
    hasBar: true,
    servesAlcohol: true,
    hasGym: true,
    hasElevator: true,
    hasLaundryService: true,
    hasRoomService: true,
    petFriendly: true,
    taxesIncluded: false,
    freeCancellation: true,
    kidsStayFree: true,

    nearMedina: false,
    nearBeach: true,
    // sleep-location quiz question tag
    locationFeel: "ville-nouvelle",
    nearMosque: false,
    safetyLevel: 5,
    groupTypes: ['solo', 'couple', 'family', 'business-friendly', 'seniors'],
    // googlePlaceId: "PLACE_ID_HERE",

    tip: 'Always book directly to unlock the complimentary refined sweet and savory continental breakfast. Note that the heated pool is the indoor spa pool.',
    vibeTags: ['Authentic', 'Boutique', 'Spa', 'Intimate', 'Heated Pool', 'Indoor Pool', 'Luxury'],
    locationSummary: "Agadir Seaside Promenade & Marina",
    availabilityText: 'Available tonight',
    googleMapsUrl: 'https://www.google.com/maps/place/30.39004,-9.593926/@30.39004,-9.593926,17z',
    affiliateLinks: { bookingCom: 'https://www.booking.com/hotel/ma/riad-villa-blanche.html' },
    address: 'Baie des Palmiers, Secteur N° 50 (Secteur R n° 19), Cité Founty, Sonaba, Agadir 80000, Morocco',
    paymentMethods: ['credit_card', 'cash'],
    languagesSpoken: ['Arabic', 'French', 'English'],

    customStory: 'A 4-star boutique riad (license 80000MH0346) with 28 rooms offering a peaceful oasis near the beach with a heated indoor spa pool.',
    neighborhoodOverview: 'A quiet residential pocket within the tourist zone, walking distance to the beach.',
    hiddenFeesNotice: 'City tax not included. Cats and dogs allowed on request.',
    pros: ['Beautiful traditional architecture', 'Excellent spa & heated indoor pool', 'Great breakfast'],
    cons: ['Location slightly away from main promenade', 'Small pool area (outdoor pool not confirmed heated)'],

    trustScores: {
      cleanliness: 9.1,
      safety: 9.0,
      staff: 8.8,
      value: 8.6,
      comfort: 8.9,
      location: 8.2
    },
    logistics: {
      checkIn: '15:00 - 23:59',
      checkOut: 'Before 12:00',
      luggageStorage: 'Free',
      parking: 'Free',
      airportTransfer: 'Paid shuttle available upon request',
      contact: '+212528211313'
    },
    roomFeatures: ['balcony'],
    roomTypes: [
    ],
    neighborhoodDistances: [
      { label: 'Beach', distance: '400m', time: '5 min walk', icon: 'beach' }
    ],
    cancellationPolicy: 'Free cancellation up to 24h before check-in',
    childPolicy: 'Children welcome',
    officialWebsite: 'https://www.riadvillablanche.com',
    instagramHandle: '@riadvillablanche',
    isWheelchairAccessible: true,

    reviewHighlights: {
      solo: 'Peaceful boutique feel perfect for relaxation.',
      couples: 'Romantic courtyard and spa rituals.',
      families: 'Spacious rooms, though best for couples.',
      business: 'Quiet environment and good WiFi.',
      nomad: 'Tranquil setting for focused remote work.'
    },
    coordinates: {
      lat: 30.389913,
      lng: -9.594137
    },
    tags: ["family-favorite"],
    // Multi-platform reviews holder (hidden on UI until populated)
    reviewsData: { sources: [], reviews: [] },
    // Stay-Fit Quiz fields (null / 'check-directly' = unconfirmed, ask host)
    hasHeatedPool: true,
    hasAirportTransfer: true,
    acceptsCmiCard: null,
    has24hReception: true,
    hasWorkspace: null,
    dietaryOptions: [],
    coupleIdPolicy: 'check-directly',
  },
  {
    id: 'a-sleep-6',
    name: 'Hotel Riu Palace Tikida Agadir',
    type: 'hotel',
    neighborhood: 'Secteur Balnéaire',
    city: 'agadir',
    description: 'Beachfront 24-hour all-inclusive resort with a promenade separating the hotel from the sand. Multiple dining options including Moroccan and Italian.',
    pricePerNight: 185,
    lifestyle: 'balanced',
    amenities: ['wifi', 'pool', 'heated-pool', 'indoor-pool', 'ac', 'heating', 'spa', 'beachfront', 'private-beach', 'all-inclusive', 'kids-club', 'breakfast', 'restaurant', 'bar', 'gym', 'elevator', 'laundry', 'room-service', 'ensuite', '24h-reception', 'halal', 'vegetarian-friendly', 'vegan-friendly'],
    googleRating: 4.4,
    googleReviewCount: 4500,
    tripadvisorRating: 4.2,
    tripadvisorReviewCount: 3642,
    bookingRating: 4.1,
    bookingReviewCount: 2100,
    hotelguruRating: 4.4,
    hotelguruReviewCount: 4500,

    hasPool: true,
    hasBreakfast: true,
    hasAC: true,
    hasHeating: true,
    hasRooftop: false,
    hasEnsuite: true,
    hasRestaurant: true,
    hasBar: true,
    hasGym: true,
    hasElevator: true,
    hasLaundryService: true,
    hasRoomService: true,
    petFriendly: false,
    taxesIncluded: false,
    freeCancellation: true,
    kidsStayFree: true,

    nearMedina: false,
    nearBeach: true,
    // sleep-location quiz question tag
    locationFeel: "ville-nouvelle",
    nearMosque: false,
    safetyLevel: 5,
    groupTypes: ['solo', 'couple', 'family', 'friends', 'business-friendly', 'seniors'],
    // googlePlaceId: "PLACE_ID_HERE",

    tip: 'Opt for a room with a balcony facing the fountain for the best views. Consider visiting in low season (January) to avoid crowds.',
    vibeTags: ['All-Inclusive', 'Beachfront', 'Family', 'Resort', '5-Star', 'Heated Pool', 'Kids Club', 'Private Beach'],
    locationSummary: "Sonaba & Tourist Zone",
    availabilityText: 'Available tonight',
    googleMapsUrl: 'https://www.google.com/maps/place/30.40809,-9.59907/@30.40809,-9.59907,17z',
    affiliateLinks: { bookingCom: 'https://www.booking.com/hotel/ma/riu-palace-tikida-agadir-all-inclusive.html' },
    address: 'Chemin des Dunes, B.P. 901, Secteur Touristique, Agadir 80000, Morocco',
    paymentMethods: ['credit_card', 'cash'],
    languagesSpoken: ['Arabic', 'French', 'English', 'German'],

    customStory: 'Built in 2012, this flagship 444-room (4 floors) Riu Palace property is popular for its 24-hour all-inclusive model and direct beachfront promenade access.',
    neighborhoodOverview: 'On the main tourist strip within walking distance to the marina.',
    hiddenFeesNotice: 'City tax of 23.10 MAD per person/night not included (verify directly whether updated to 39.60 MAD for 5-star Agadir properties).',
    pros: ['Excellent value all-inclusive', 'Large pool area & heated indoor pool', 'Varied dining'],
    cons: ['Can feel crowded', 'Beach separated by promenade'],

    trustScores: {
      cleanliness: 8.8,
      safety: 9.0,
      staff: 8.7,
      value: 9.2,
      comfort: 8.6,
      location: 9.3
    },
    logistics: {
      checkIn: '15:00 - 23:59',
      checkOut: 'Before 12:00',
      luggageStorage: 'Free',
      parking: 'Free',
      airportTransfer: 'Check directly (conflicting OTA listings)',
      contact: '+212528388484'
    },
    roomFeatures: ['balcony'],
    roomTypes: [
    ],
    neighborhoodDistances: [
      { label: 'Beach', distance: 'Direct (across promenade)', time: '2 min walk', icon: 'beach' }
    ],
    cancellationPolicy: 'Free cancellation up to 48h before check-in',
    childPolicy: 'Children welcome - all-inclusive covers kids',
    officialWebsite: 'https://www.riu.com/en/hotel/morocco/agadir/hotel-riu-palace-tikida-agadir/',
    instagramHandle: '@riupalacetikida',
    isWheelchairAccessible: true,

    reviewHighlights: {
      solo: 'Good value and friendly staff.',
      couples: 'Great pool and dining options.',
      families: 'Kids club and all-inclusive.',
      business: 'Meeting rooms available.',
      nomad: 'Works from lobby area.'
    },
    coordinates: {
      lat: 30.407955,
      lng: -9.600393
    },
    tags: ["family-favorite", "heritage"],
    foodStyles: ['All-Inclusive International', 'Moroccan', 'Italian', 'Fusion Gourmet'],
    servesAlcohol: true,
    bestDishes: [
      'Traditional Moroccan Tagine (Marrakech)',
      'Krystal Fusion Multi-Course Dinner',
      'Il Mare Italian & Steakhouse',
      'Le Santal Live Cooking Buffet',
    ],
    menu: {
      currency: 'MAD',
      lastUpdated: 'Verified Resort Dining Outlets',
      serviceChargeIncluded: true,
      sections: [
        {
          id: 'le-santal-buffet',
          title: 'Le Santal — Main Restaurant (Breakfast & Dinner Buffet)',
          titleEn: 'Le Santal — Main Buffet',
          description: 'Extensive daily breakfast and dinner buffets with live cooking stations and themed nights',
          items: [
            { id: 'riu-breakfast-buffet', name: 'International & Moroccan Breakfast Buffet', price: 0, portionNotes: 'Included in 24h All-Inclusive stay', dietary: ['halal'] },
            { id: 'riu-dinner-stations', name: 'Live Cooking & Themed Evening Buffet (Vegetarian & Grilled Stations)', price: 0, portionNotes: 'Included in 24h All-Inclusive stay', dietary: ['vegetarian', 'halal'] },
          ],
        },
        {
          id: 'marrakech-restaurant',
          title: 'Marrakech Restaurant — Moroccan À La Carte (Dinner)',
          titleEn: 'Marrakech — Moroccan À La Carte',
          description: 'Authentic Moroccan recipes served à la carte; advance reservation recommended via RIU app',
          items: [
            { id: 'riu-moroccan-salads', name: 'Traditional Moroccan Salads & Pastries', price: 0, portionNotes: 'Included in 24h All-Inclusive stay', dietary: ['vegetarian', 'halal'] },
            { id: 'riu-moroccan-tagines', name: 'Authentic Lamb & Chicken Tagines & Couscous', price: 0, isSignature: true, portionNotes: 'Included in 24h All-Inclusive stay (reservation required)', dietary: ['halal'] },
            { id: 'riu-mint-tea', name: 'Moroccan Mint Tea & Sweets', price: 0, portionNotes: 'Included in 24h All-Inclusive stay', dietary: ['vegan', 'halal'] },
          ],
        },
        {
          id: 'krystal-fusion',
          title: 'Krystal — Gourmet Fusion Restaurant (Lunch / Dinner)',
          titleEn: 'Krystal — Gourmet Fusion',
          description: 'Intimate signature RIU à la carte restaurant featuring multi-course fusion cuisine',
          items: [
            { id: 'riu-krystal-seafood', name: 'Fresh Atlantic Fish & Seafood Fusion Plates', price: 0, isSignature: true, portionNotes: 'Included in 24h All-Inclusive stay (reservation required)', dietary: ['halal'] },
            { id: 'riu-krystal-meats', name: 'Gourmet Meat Cuts & Tasting Desserts', price: 0, portionNotes: 'Included in 24h All-Inclusive stay (reservation required)', dietary: ['halal'] },
          ],
        },
        {
          id: 'il-mare-italian',
          title: 'Il Mare & Pool Restaurant — Italian, Steakhouse & Daytime Snacks',
          titleEn: 'Il Mare — Italian & Poolside Steakhouse',
          description: 'Daytime poolside/beach snacks transitioning into Italian and steakhouse à la carte dining in the evening',
          items: [
            { id: 'riu-ilmare-italian', name: 'Italian Starters, Fresh Pasta & Pizza', price: 0, portionNotes: 'Included in 24h All-Inclusive stay', dietary: ['vegetarian'] },
            { id: 'riu-steakhouse', name: 'Evening Steakhouse & Grilled Cuts', price: 0, portionNotes: 'Included in 24h All-Inclusive stay', dietary: ['halal'] },
          ],
        },
        {
          id: 'riu-bars',
          title: '24h Bars & Lounges (O Bar, Salon Bar, Pool Swim-Up & Plaza Terrace)',
          titleEn: 'Resort Bars & Lounges',
          description: 'Unlimited coffee, soft drinks, local and international spirits, cocktails, and beer across the resort',
          items: [
            { id: 'riu-lobby-bar', name: 'O Bar & Lobby Lounge — Specialty Coffees, Tea & Cocktails', price: 0, portionNotes: 'Included in 24h All-Inclusive program' },
            { id: 'riu-swimup-bar', name: 'Pool & Swim-Up Bar (18+) — Refreshments, Beer & Tropical Cocktails', price: 0, portionNotes: 'Included in 24h All-Inclusive program' },
            { id: 'riu-salon-bar', name: 'Salon & Plaza Terrace Bar — Evening Drinks & Live Shows', price: 0, portionNotes: 'Included in 24h All-Inclusive program' },
          ],
        },
      ],
    },
    // Multi-platform reviews holder (hidden on UI until populated)
    reviewsData: { sources: [], reviews: [] },
    // Stay-Fit Quiz fields (null / 'check-directly' = unconfirmed, ask host)
    hasHeatedPool: true,
    hasAirportTransfer: null,
    acceptsCmiCard: null,
    has24hReception: true,
    hasWorkspace: null,
    dietaryOptions: ['halal', 'vegetarian', 'vegan'],
    coupleIdPolicy: 'check-directly',
  },
  {
    id: 'a-sleep-7',
    name: 'Iberostar Waves Founty Beach',
    type: 'hotel',
    neighborhood: 'Secteur Balnéaire',
    city: 'agadir',
    description: 'Relaxed 4-star beachfront resort with pools (one heated in winter), kids clubs, and all-inclusive dining. Ideal for easy, family-friendly holidays.',
    pricePerNight: 135,
    lifestyle: 'balanced',
    amenities: ['wifi', 'pool', 'heated-pool', 'indoor-pool', 'ac', 'heating', 'spa', 'beachfront', 'private-beach', 'all-inclusive', 'kids-club', 'breakfast', 'restaurant', 'bar', 'gym', 'elevator', 'laundry', 'ensuite', 'airport-transfer', '24h-reception'],
    googleRating: 4.4,
    googleReviewCount: 4500,
    tripadvisorRating: 4.6,
    tripadvisorReviewCount: 4487,
    bookingRating: 4.2,
    bookingReviewCount: 1452,
    hotelguruRating: 4.3,
    hotelguruReviewCount: 2720,

    hasPool: true,
    hasBreakfast: true,
    hasAC: true,
    hasHeating: true,
    hasRooftop: false,
    hasEnsuite: true,
    hasRestaurant: true,
    hasBar: true,
    servesAlcohol: true,
    hasGym: true,
    hasElevator: true,
    hasLaundryService: true,
    hasRoomService: false,
    petFriendly: false,
    taxesIncluded: false,
    freeCancellation: true,
    kidsStayFree: true,

    nearMedina: false,
    nearBeach: true,
    // sleep-location quiz question tag
    locationFeel: "ville-nouvelle",
    nearMosque: false,
    safetyLevel: 5,
    groupTypes: ['solo', 'couple', 'family', 'friends', 'business-friendly'],
    // googlePlaceId: "PLACE_ID_HERE",

    tip: 'Each room has a terrace—request a sea-facing one at check-in as not all face the ocean by default.',
    vibeTags: ['Family', 'All-Inclusive', 'Beachfront', 'Relaxed', 'Heated Pool', 'Kids Club', 'Private Beach'],
    locationSummary: "Agadir Seaside Promenade & Marina",
    availabilityText: 'Available tonight',
    googleMapsUrl: 'https://www.google.com/maps/place/30.3968045,-9.5968741',
    affiliateLinks: { bookingCom: 'https://www.booking.com/hotel/ma/iberostar-founty-beach.html' },
    address: 'Chemin des Dunes, BP 1039, Cité Founty, Agadir 80000, Morocco',
    paymentMethods: ['credit_card', 'cash'],
    languagesSpoken: ['Arabic', 'French', 'English', 'German', 'Spanish'],

    customStory: 'Part of the Iberostar family, this 4-star resort features 470 rooms across 2 floors (4 lifts), known for family-friendly all-inclusive experiences.',
    neighborhoodOverview: 'Located on the main beach strip, safe and walkable to restaurants and shops.',
    hiddenFeesNotice: 'Tourist tax not included. In-room safe and indoor spa pool carry extra charges.',
    pros: ['Strong value all-inclusive', 'Good kids facilities & heated winter outdoor pool', 'Beach access'],
    cons: ['Can be busy during peak season', 'No on-site parking (free parking nearby)'],

    trustScores: {
      cleanliness: 8.7,
      safety: 8.9,
      staff: 8.8,
      value: 9.0,
      comfort: 8.5,
      location: 9.1
    },
    logistics: {
      checkIn: '15:00 - 23:00',
      checkOut: 'Before 12:00',
      luggageStorage: 'Free',
      parking: 'Free parking nearby (no on-site parking)',
      airportTransfer: 'Available upon request (confirm fees directly)',
      contact: '+212528844444'
    },
    roomFeatures: ['balcony'],
    roomTypes: [
    ],
    neighborhoodDistances: [
      { label: 'Beach', distance: 'Direct', time: '1 min walk', icon: 'beach' }
    ],
    cancellationPolicy: 'Free cancellation up to 48h before check-in',
    childPolicy: 'Children welcome - free under 12',
    officialWebsite: 'https://www.iberostar.com/en/hotels/agadir/iberostar-waves-founty-beach/',
    instagramHandle: '@iberostaragadir',
    isWheelchairAccessible: true,

    reviewHighlights: {
      solo: 'Relaxed vibe and good value.',
      couples: 'Beach and pool time.',
      families: 'Excellent kids club and entertainment.',
      business: 'Decent WiFi and quiet corners.',
      nomad: 'Functional for basic remote work.'
    },
    coordinates: {
      lat: 30.396726,
      lng: -9.597228
    },
    tags: ["family-favorite"],
    // Multi-platform reviews holder (hidden on UI until populated)
    reviewsData: { sources: [], reviews: [] },
    // Stay-Fit Quiz fields (null / 'check-directly' = unconfirmed, ask host)
    hasHeatedPool: true,
    hasAirportTransfer: true,
    acceptsCmiCard: null,
    has24hReception: true,
    hasWorkspace: null,
    dietaryOptions: [],
    coupleIdPolicy: 'check-directly',
  },
  {
    id: 'a-sleep-8',
    name: 'Anezi Tower Hotel',
    type: 'hotel',
    neighborhood: 'Centre-Ville',
    city: 'agadir',
    description: 'Centrally located tower hotel offering panoramic views of the city and beaches. Features 3 outdoor pools and tennis courts.',
    pricePerNight: 105,
    lifestyle: 'balanced',
    amenities: ['wifi', 'pool', 'ac', 'heating', 'spa', 'tennis', 'breakfast', 'restaurant', 'bar', 'gym', 'elevator', 'laundry', 'ensuite', 'airport-transfer', '24h-reception', 'halal', 'vegetarian-friendly'],
    googleRating: 3.6,
    googleReviewCount: 3500,
    tripadvisorRating: 3.5,
    tripadvisorReviewCount: 1389,
    bookingRating: 3.6,
    bookingReviewCount: 3331,
    hotelguruRating: 3.8,
    hotelguruReviewCount: 1300,

    hasPool: true,
    hasBreakfast: true,
    hasAC: true,
    hasHeating: true,
    hasRooftop: true,
    hasEnsuite: true,
    hasRestaurant: true,
    hasBar: true,
    servesAlcohol: true,
    hasGym: true,
    hasElevator: true,
    hasLaundryService: true,
    hasRoomService: false,
    petFriendly: false,
    taxesIncluded: false,
    freeCancellation: true,
    kidsStayFree: false,

    nearMedina: false,
    nearBeach: true,
    // sleep-location quiz question tag
    locationFeel: "ville-nouvelle",
    nearMosque: false,
    safetyLevel: 5,
    groupTypes: ['solo', 'couple', 'family', 'friends', 'business-friendly'],
    // googlePlaceId: "PLACE_ID_HERE",

    tip: 'The upper floors provide some of the best panoramic city-to-ocean views in Agadir at a lower price than beachfront resorts. Alcohol-free rooms are available on request.',
    vibeTags: ['Views', 'Central', 'Budget-Friendly', 'Pool'],
    locationSummary: "City Centre / Agadir Bay",
    availabilityText: 'Available tonight',
    googleMapsUrl: 'https://www.google.com/maps/place/30.416685,-9.600146/@30.416685,-9.600146,17z',
    affiliateLinks: { bookingCom: 'https://www.booking.com/hotel/ma/anezi-agadir.html' },
    address: 'Boulevard Mohamed V, BP 29, Secteur Touristique, Agadir 80000, Morocco',
    paymentMethods: ['credit_card', 'cash'],
    languagesSpoken: ['Arabic', 'French', 'English'],

    customStory: 'A long-standing 4-star tower hotel (license 80000HT0712) popular with travelers seeking value and views.',
    neighborhoodOverview: 'Central location near shops and restaurants.',
    hiddenFeesNotice: 'City tax not included. Late check-out fee ~EUR 30; mandatory Dec 31 gala dinner supplement applies on NYE stays. Note: major OTAs explicitly state no pets or service animals allowed (verify directly if traveling with a pet).',
    pros: ['Excellent panoramic views', '3 pools & daily buffet breakfast with halal/vegetarian options', 'Central location'],
    cons: ['Rooms vary in quality', 'Outdoor pools and jacuzzi are NOT heated (despite some OTA blurbs)'],

    trustScores: {
      cleanliness: 8.0,
      safety: 8.5,
      staff: 8.2,
      value: 9.0,
      comfort: 7.8,
      location: 9.1
    },
    logistics: {
      checkIn: '14:00 - 23:59',
      checkOut: '11:30 - 12:00',
      luggageStorage: 'Free',
      parking: 'Free',
      airportTransfer: 'Available upon request (EUR 25 per vehicle)',
      contact: '+212528840940'
    },
    roomFeatures: ['balcony', 'city-view', 'sea-view'],
    roomTypes: [
    ],
    neighborhoodDistances: [
      { label: 'Beach', distance: '800m', time: '10 min walk', icon: 'beach' }
    ],
    cancellationPolicy: 'Free cancellation up to 24h before check-in',
    childPolicy: 'Children welcome',
    officialWebsite: 'https://www.hotelaneziagadir.com',
    instagramHandle: '@aneziagadir',
    isWheelchairAccessible: true,

    reviewHighlights: {
      solo: 'Good value and views for solo travelers.',
      couples: 'Rooftop and pool relaxation.',
      families: 'Multiple pools and space.',
      business: 'Central and affordable.',
      nomad: 'Views inspire work.'
    },
    coordinates: {
      lat: 30.416926,
      lng: -9.600162
    },
    tags: ["family-favorite"],
    // Multi-platform reviews holder (hidden on UI until populated)
    reviewsData: { sources: [], reviews: [] },
    // Stay-Fit Quiz fields (null / 'check-directly' = unconfirmed, ask host)
    hasHeatedPool: false,
    hasAirportTransfer: true,
    acceptsCmiCard: null,
    has24hReception: true,
    hasWorkspace: null,
    dietaryOptions: ['halal', 'vegetarian'],
    coupleIdPolicy: 'marriage-cert-for-moroccans',
  },
  {
    id: 'a-sleep-9',
    name: 'TUI SUNEO Kenzi Europa',
    type: 'hotel',
    neighborhood: 'Secteur Balnéaire',
    city: 'agadir',
    description: 'Comfortable and affordable hotel near the beach and city centre (marketed as 5-star on Kenzi\'s official site and 3–4 T by TUI), ideal for families and easy access to nightlife and shopping.',
    pricePerNight: 95,
    lifestyle: 'balanced',
    amenities: ['wifi', 'pool', 'heated-pool', 'ac', 'heating', 'breakfast', 'restaurant', 'bar', 'beachfront', 'water-park', 'all-inclusive', 'kids-club', 'gym', 'elevator', 'laundry', 'ensuite', '24h-reception', 'halal'],
    googleRating: 4.2,
    googleReviewCount: 2800,
    tripadvisorRating: 4.3,
    tripadvisorReviewCount: 705,
    bookingRating: 4.1,
    bookingReviewCount: 580,
    hotelguruRating: 4.3,
    hotelguruReviewCount: 580,

    hasPool: true,
    hasBreakfast: true,
    hasAC: true,
    hasHeating: true,
    hasRooftop: false,
    hasEnsuite: true,
    hasRestaurant: true,
    hasBar: true,
    servesAlcohol: true,
    hasGym: true,
    hasElevator: true,
    hasLaundryService: true,
    hasRoomService: false,
    petFriendly: false,
    taxesIncluded: false,
    freeCancellation: true,
    kidsStayFree: false,

    nearMedina: false,
    nearBeach: true,
    // sleep-location quiz question tag
    locationFeel: "ville-nouvelle",
    nearMosque: false,
    safetyLevel: 4,
    groupTypes: ['solo', 'couple', 'family', 'business-friendly', 'seniors'],
    // googlePlaceId: "PLACE_ID_HERE",

    tip: 'Take advantage of TUI included excursion packages—Paradise Valley and camel treks are frequently bundled at reduced rates.',
    vibeTags: ['Value', 'Family', 'Central', 'Beach', 'Waterslides', 'Water Park', 'Heated Pool', 'All-Inclusive', 'Kids Club'],
    locationSummary: "Agadir Seaside Promenade & Marina",
    availabilityText: 'Available tonight',
    googleMapsUrl: 'https://www.google.com/maps/place/30.417091,-9.602951/@30.417091,-9.602951,17z',
    affiliateLinks: { bookingCom: 'https://www.booking.com/hotel/ma/kenzi-europa.html' },
    address: 'Boulevard du 20 Août, BP 808, Secteur Touristique, Agadir 80000, Morocco',
    paymentMethods: ['credit_card', 'cash'],
    languagesSpoken: ['Arabic', 'French', 'English'],

    customStory: 'Travelife-certified TUI SUNEO / Kenzi property (license 80000HT0709) with 236 rooms across 2 buildings (7 floors, 4 lifts), popular for value and proximity to the beach.',
    neighborhoodOverview: 'Central location near beach and nightlife.',
    hiddenFeesNotice: 'City tax of 39.60 MAD per person/night (exempt under 12) and optional in-room safe of 25.00 MAD/day not included.',
    pros: ['Great price-to-quality & heated outdoor pool with waterslides', 'Beach proximity', 'Good buffet with halal meals'],
    cons: ['Can be noisy from nearby areas', 'Basic decor'],

    trustScores: {
      cleanliness: 8.5,
      safety: 8.6,
      staff: 8.7,
      value: 9.1,
      comfort: 8.3,
      location: 9.0
    },
    logistics: {
      checkIn: '15:00 - 23:59',
      checkOut: 'Before 12:00',
      luggageStorage: 'Free',
      parking: 'Free',
      contact: '+212528821212'
    },
    roomFeatures: [],
    roomTypes: [
    ],
    neighborhoodDistances: [
      { label: 'Beach', distance: '200m', time: '3 min walk', icon: 'beach' }
    ],
    cancellationPolicy: 'Free cancellation up to 24h before check-in',
    childPolicy: 'Children welcome (kids waterslides & club; spa/fitness areas are adults-only)',
    officialWebsite: 'https://www.kenzi-hotels.com/kenzi-europa',
    instagramHandle: '@kenzieuropaagadir',
    isWheelchairAccessible: true,

    reviewHighlights: {
      solo: 'Good base for exploring and value.',
      couples: 'Affordable beach holiday.',
      families: 'Good facilities and excursions.',
      business: 'Practical central location.',
      nomad: 'Affordable long-term stay.'
    },
    coordinates: {
      lat: 30.417156,
      lng: -9.602838
    },
    tags: ["family-favorite"],
    // Multi-platform reviews holder (hidden on UI until populated)
    reviewsData: { sources: [], reviews: [] },
    // Stay-Fit Quiz fields (null / 'check-directly' = unconfirmed, ask host)
    hasHeatedPool: true,
    hasAirportTransfer: null,
    acceptsCmiCard: null,
    has24hReception: true,
    hasWorkspace: null,
    dietaryOptions: ['halal'],
    coupleIdPolicy: 'check-directly',
  },
  {
    id: 'a-sleep-10',
    name: "Riad Les Chtis d'Agadir",
    type: 'riad',
    neighborhood: 'Centre-Ville',
    city: 'agadir',
    description: 'Charming, traditional 3-star riad offering authentic Moroccan style and a peaceful atmosphere in a residential area.',
    pricePerNight: 100,
    lifestyle: 'balanced',
    amenities: ['wifi', 'ac', 'heating', 'breakfast', 'rooftop', 'restaurant', 'laundry', 'ensuite'],
    googleRating: 4.6,
    googleReviewCount: 284,
    tripadvisorRating: 4.7,
    tripadvisorReviewCount: 610,
    bookingRating: 4.4,
    bookingReviewCount: 618,
    hotelguruRating: 4.7,
    hotelguruReviewCount: 610,

    hasPool: false,
    hasBreakfast: true,
    hasAC: true,
    hasHeating: true,
    hasRooftop: true,
    hasEnsuite: true,
    hasRestaurant: true,
    hasBar: false,
    hasGym: false,
    hasElevator: false,
    hasLaundryService: true,
    hasRoomService: false,
    petFriendly: false,
    taxesIncluded: false,
    freeCancellation: true,
    kidsStayFree: true,

    nearMedina: false,
    nearBeach: false,
    locationFeel: 'ville-nouvelle',
    nearMosque: false,
    safetyLevel: 4,
    groupTypes: ['solo', 'couple', 'family', 'business-friendly'],
    // googlePlaceId: "PLACE_ID_HERE",

    tip: 'Provides a deeply local, human-scale experience. Ask hosts for a guided introduction to Souk El Had or a terrace Moroccan dinner. Note: hosts keep a resident dog ("Gipsy") and rooftop terrapins.',
    vibeTags: ['Authentic', 'Traditional', 'Quiet', 'Local'],
    locationSummary: 'City Center - Residential',
    availabilityText: 'Available tonight',
    googleMapsUrl: 'https://www.google.com/maps/place/30.4171,-9.588953/@30.4171,-9.588953,17z',
    affiliateLinks: { bookingCom: 'https://www.booking.com/hotel/ma/maison-d-hotes-les-chtis-d-agadir.html' },
    address: '27 Rue Houmane El Fetouaki, Agadir 80000, Morocco',
    paymentMethods: ['credit_card', 'cash'],
    languagesSpoken: ['Arabic', 'French', 'English'],

    customStory: 'A 3-star family-run riad with 8–9 rooms in the heart of the city (hosted by French owners—recent guides name Didier & Caroline), known for personal hospitality and home-cooked Moroccan terrace dinners.',
    neighborhoodOverview: 'Residential area within walking distance to the market and attractions.',
    hiddenFeesNotice: 'Confirm airport shuttle and whether alcohol is served directly before booking.',
    pros: ['Authentic Moroccan experience', 'Excellent hosts', 'Great breakfast & terrace dining'],
    cons: ['No pool', 'About 1.2–2.5 km from the beach'],

    trustScores: {
      cleanliness: 9.4,
      safety: 9.2,
      staff: 9.6,
      value: 9.3,
      comfort: 8.8,
      location: 8.5
    },
    logistics: {
      checkIn: '17:30 (by appointment)',
      checkOut: 'Before 11:00',
      luggageStorage: 'Free',
      parking: 'Nearby public',
      contact: '+212666027962'
    },
    roomFeatures: [],
    roomTypes: [
    ],
    neighborhoodDistances: [
      { label: 'Souk El Had', distance: '800m', time: '10 min walk', icon: 'market' },
      { label: 'Beach', distance: '2.5km', time: '15–25 min walk', icon: 'beach' }
    ],
    cancellationPolicy: 'Free cancellation up to 24h before check-in',
    childPolicy: 'Children welcome - small families',
    officialWebsite: 'https://www.riadleschtisdagadir.com',
    instagramHandle: '@riadleschtis',
    isWheelchairAccessible: false,

    reviewHighlights: {
      solo: 'Warm welcome and authentic stay.',
      couples: 'Romantic and peaceful riad.',
      families: 'Cozy and welcoming for small families.',
      business: 'Quiet and central for city exploration.',
      nomad: 'Rooftop is a nice workspace.'
    },
    coordinates: {
      lat: 30.417117,
      lng: -9.588974
    },
    tags: ["family-favorite"],
    // Multi-platform reviews holder (hidden on UI until populated)
    reviewsData: { sources: [], reviews: [] },
    // Stay-Fit Quiz fields (null / 'check-directly' = unconfirmed, ask host)
    hasHeatedPool: false,
    hasAirportTransfer: null,
    acceptsCmiCard: null,
    has24hReception: null,
    hasWorkspace: null,
    dietaryOptions: [],
    coupleIdPolicy: 'check-directly',
  },
  {
    id: 'a-sleep-11',
    name: 'Hotel Sindibad',
    type: 'hotel',
    neighborhood: 'Talborjt',
    city: 'agadir',
    description: 'Well-regarded budget-friendly hotel in a nice part of town. Clean rooms and highly rated breakfast with fresh juice.',
    pricePerNight: 54.5,
    lifestyle: 'lean',
    amenities: ['wifi', 'pool', 'ac', 'heating', 'breakfast', 'restaurant', 'bar', 'rooftop', 'laundry', 'ensuite', 'airport-transfer', '24h-reception'],
    googleRating: 4.0,
    googleReviewCount: 593,
    tripadvisorRating: 4.5,
    tripadvisorReviewCount: 161,
    bookingRating: 4.0,
    bookingReviewCount: 600,
    hotelguruRating: 4.1,
    hotelguruReviewCount: 155,

    hasPool: true,
    hasBreakfast: true,
    hasAC: true,
    hasHeating: true,
    hasRooftop: true,
    hasEnsuite: true,
    hasRestaurant: true,
    hasBar: true,
    hasGym: false,
    hasElevator: false,
    hasLaundryService: true,
    hasRoomService: false,
    petFriendly: false,
    taxesIncluded: false,
    freeCancellation: true,
    kidsStayFree: true,

    nearMedina: false,
    nearBeach: false,
    // sleep-location quiz question tag
    locationFeel: "ville-nouvelle",
    nearMosque: false,
    safetyLevel: 4,
    groupTypes: ['solo', 'couple', 'family', 'business-friendly'],
    // googlePlaceId: "PLACE_ID_HERE",

    tip: 'A great budget base in local Talborjt for shopping at Souk El Had—note the beach is a 2.1–2.6 km (~20 min) walk away.',
    vibeTags: ['Budget', 'Clean', 'Local', 'Value'],
    locationSummary: "Talborjt, City Centre",
    availabilityText: 'Available tonight',
    googleMapsUrl: 'https://www.google.com/maps/place/30.42503,-9.592518',
    affiliateLinks: { bookingCom: 'https://www.booking.com/hotel/ma/sindibad.html' },
    address: 'Place Lahcen Oubrahim, Tamri, Talborjt, Agadir 80000, Morocco',
    paymentMethods: ['credit_card', 'cash'],
    languagesSpoken: ['Arabic', 'French', 'English'],

    customStory: 'A trusted budget hotel in the Talborjt area, popular among travelers and locals alike.',
    neighborhoodOverview: 'Talborjt is a safe local neighborhood with easy access to the souk.',
    hiddenFeesNotice: 'City tax of 9.90 MAD per person/night (exempt under 12). Optional continental breakfast ~40 MAD/person. Uncovered self-parking 10 MAD/night. Alt. Google Places phone: +212 528 82 23 23. Confirm directly whether the bar serves alcohol.',
    pros: ['Excellent breakfast', 'Clean rooms', 'Great value'],
    cons: ['Basic facilities & no elevator', 'Small pool; ~2.1–2.6 km from the beach'],

    trustScores: {
      cleanliness: 9.0,
      safety: 8.8,
      staff: 8.9,
      value: 9.5,
      comfort: 8.0,
      location: 8.4
    },
    logistics: {
      checkIn: '13:00 - 23:59',
      checkOut: 'Before 12:00',
      luggageStorage: 'Free',
      parking: 'Uncovered self-parking (10 MAD/night)',
      airportTransfer: 'Paid shuttle available (200 MAD one-way, max 4)',
      contact: '+212528823477'
    },
    roomFeatures: [],
    roomTypes: [
    ],
    neighborhoodDistances: [
      { label: 'Souk El Had', distance: '1.5km', time: '15–20 min walk', icon: 'market' },
      { label: 'Agadir Beach', distance: '2.3km', time: '20 min walk', icon: 'beach' }
    ],
    cancellationPolicy: 'Free cancellation up to 24h before check-in',
    childPolicy: 'Children welcome',
    officialWebsite: 'https://hotelsindibad.ma',
    instagramHandle: '',
    isWheelchairAccessible: true,

    reviewHighlights: {
      solo: 'Perfect budget base for solo travelers.',
      couples: 'Good clean rooms and breakfast.',
      families: 'Simple but clean option.',
      business: 'Affordable central stay.',
      nomad: 'Basic but functional.'
    },
    coordinates: {
      lat: 30.424696,
      lng: -9.592979
    },
    tags: ["family-favorite"],
    // Multi-platform reviews holder (hidden on UI until populated)
    reviewsData: { sources: [], reviews: [] },
    // Stay-Fit Quiz fields (null / 'check-directly' = unconfirmed, ask host)
    hasHeatedPool: null,
    hasAirportTransfer: true,
    acceptsCmiCard: null,
    has24hReception: true,
    hasWorkspace: null,
    dietaryOptions: [],
    coupleIdPolicy: 'check-directly',
  },
  {
    id: 'a-sleep-12',
    name: 'Anza Surfhouse',
    type: 'hostel',
    neighborhood: 'Anza Plage',
    city: 'agadir',
    description: 'Affordable Moroccan surf escape focused on authenticity, simplicity, and community. Taste home-cooked dishes and explore coastal breaks.',
    pricePerNight: 35,
    lifestyle: 'lean',
    amenities: ['wifi', 'surf', 'breakfast', 'rooftop', 'ac', 'heating', 'laundry', 'ensuite'],
    googleRating: 4.7,
    googleReviewCount: 160,
    tripadvisorRating: 4.8,
    tripadvisorReviewCount: 32,
    bookingRating: 4.4,
    bookingReviewCount: 600,
    hotelguruRating: 4.6,
    hotelguruReviewCount: 430,

    hasPool: false,
    hasBreakfast: true,
    hasAC: true,
    hasHeating: true,
    hasRooftop: true,
    hasEnsuite: true,
    hasRestaurant: false,
    hasBar: false,
    hasGym: false,
    hasElevator: false,
    hasLaundryService: true,
    hasRoomService: false,
    petFriendly: false,
    taxesIncluded: true,
    freeCancellation: true,
    kidsStayFree: false,

    nearMedina: false,
    nearBeach: true,
    // sleep-location quiz question tag
    locationFeel: "countryside",
    nearMosque: false,
    safetyLevel: 4,
    groupTypes: ['solo', 'couple', 'friends', 'business-friendly'],
    // googlePlaceId: "PLACE_ID_HERE",

    tip: 'Anza Beach has excellent waves and local art. Ask the host for local surf instructors—they are 30-50% cheaper than tourist-zone schools.',
    vibeTags: ['Surf', 'Authentic', 'Community', 'Budget'],
    locationSummary: "Anza Plage, North Agadir",
    availabilityText: 'Available tonight',
    googleMapsUrl: 'https://www.google.com/maps/place/30.4472742,-9.6587784',
    affiliateLinks: { bookingCom: 'https://www.booking.com/hotel/ma/anza-surfhouse.html' },
    address: '14 Bloc B Dallas Anza, Agadir 80000, Morocco',
    paymentMethods: ['cash', 'credit_card'],
    languagesSpoken: ['Arabic', 'French', 'English'],

    customStory: 'A surf-focused guesthouse in the authentic Anza area, popular with backpackers and wave seekers.',
    neighborhoodOverview: 'Anza is a working-class fishing village with a vibrant surf culture.',
    hiddenFeesNotice: 'None - taxes included (verify Booking.com live review count and whether alcohol-free directly).',
    pros: ['Great surf location', 'Friendly community', 'Excellent value'],
    cons: ['Far from city center', 'Basic amenities'],

    trustScores: {
      cleanliness: 8.8,
      safety: 8.5,
      staff: 9.2,
      value: 9.6,
      comfort: 8.0,
      location: 8.9
    },
    logistics: {
      checkIn: '15:00 - 21:00',
      checkOut: 'Before 12:00',
      luggageStorage: 'Free',
      parking: 'Free',
      contact: '+212642203514'
    },
    roomFeatures: ['rooftop-access'],
    roomTypes: [
    ],
    neighborhoodDistances: [
      { label: 'Anza Beach', distance: '100m', time: '2 min walk', icon: 'beach' },
      { label: 'Agadir City', distance: '12km', time: '18 min drive', icon: 'city' }
    ],
    cancellationPolicy: 'Free cancellation up to 24h before check-in',
    childPolicy: 'Not ideal for families',
    officialWebsite: 'https://anzasurfhouse.com',
    instagramHandle: '@anzasurfhouse',
    isWheelchairAccessible: false,

    reviewHighlights: {
      solo: 'Perfect for solo surfers and backpackers.',
      couples: 'Romantic surf escape.',
      families: 'Less ideal for families.',
      business: 'Not suited for business.',
      nomad: 'Surf community vibe.'
    },
    coordinates: {
      lat: 30.4472742,
      lng: -9.6587784
    },
    tags: ["dorm", "heritage"],
    // Multi-platform reviews holder (hidden on UI until populated)
    reviewsData: { sources: [], reviews: [] },
    // Stay-Fit Quiz fields (null / 'check-directly' = unconfirmed, ask host)
    hasHeatedPool: false,
    hasAirportTransfer: null,
    acceptsCmiCard: null,
    has24hReception: null,
    hasWorkspace: null,
    dietaryOptions: [],
    coupleIdPolicy: 'check-directly',
  },
  {
    id: 'a-sleep-13',
    name: 'Hotel Timoulay and Spa Agadir',
    type: 'hotel',
    neighborhood: 'Secteur Balnéaire',
    city: 'agadir',
    description: 'Boutique hotel with Art Deco and Berber influences, offering a peaceful retreat away from large resort crowds, featuring Restaurant Ayour, a poolside bar/lounge, saltwater pool, and fitness center.',
    pricePerNight: 120,
    lifestyle: 'balanced',
    amenities: ['wifi', 'pool', 'ac', 'heating', 'spa', 'breakfast', 'restaurant', 'bar', 'gym', 'rooftop', 'elevator', 'laundry', 'room-service', 'ensuite', 'airport-transfer', '24h-reception', 'workspace'],
    googleRating: 4.5,
    googleReviewCount: 1259,
    tripadvisorRating: 4.6,
    tripadvisorReviewCount: 2135,
    bookingRating: 4.4,
    bookingReviewCount: 921,
    hotelguruRating: 4.5,
    hotelguruReviewCount: 2100,

    hasPool: true,
    hasBreakfast: true,
    hasAC: true,
    hasHeating: true,
    hasRooftop: true,
    hasEnsuite: true,
    hasRestaurant: true,
    hasBar: true,
    servesAlcohol: true,
    hasGym: true,
    hasElevator: true,
    hasLaundryService: true,
    hasRoomService: true,
    petFriendly: false,
    taxesIncluded: false,
    freeCancellation: true,
    kidsStayFree: true,

    nearMedina: false,
    nearBeach: true,
    // sleep-location quiz question tag
    locationFeel: "ville-nouvelle",
    nearMosque: false,
    safetyLevel: 4,
    groupTypes: ['solo', 'couple', 'business-friendly', 'seniors'],
    // googlePlaceId: "PLACE_ID_HERE",

    tip: 'Enjoy the tranquil saltwater pool, a rare find in the area (confirm winter heating directly before booking).',
    vibeTags: ['Boutique', 'Spa', 'Quiet', 'Peaceful', 'Saltwater Pool'],
    locationSummary: "Founty / Secteur Touristique",
    availabilityText: 'Available tonight',
    googleMapsUrl: 'https://www.google.com/maps/place/30.3969,-9.593875',
    affiliateLinks: { bookingCom: 'https://www.booking.com/hotel/ma/timoulay.html' },
    address: 'Cité Founty F6, Baie des Palmiers, Secteur Touristique, Agadir 80000, Morocco',
    paymentMethods: ['credit_card', 'cash'],
    languagesSpoken: ['Arabic', 'French', 'English'],

    customStory: 'A charming boutique hotel known for its Art Deco style and peaceful atmosphere.',
    neighborhoodOverview: 'Quiet street off the main tourist strip.',
    hiddenFeesNotice: 'City tax not included.',
    pros: ['Saltwater pool', 'Great spa', 'Quiet location'],
    cons: ['Smaller property', 'Marriage certificate required for couples at check-in (OTA text states all couples—unmarried foreign couples should confirm directly)'],

    trustScores: {
      cleanliness: 9.0,
      safety: 9.0,
      staff: 8.9,
      value: 8.8,
      comfort: 8.9,
      location: 8.7
    },
    logistics: {
      checkIn: '15:00 - 23:00',
      checkOut: 'Before 12:00',
      luggageStorage: 'Free',
      parking: 'Free',
      airportTransfer: 'Paid shuttle available upon request',
      contact: '+212528234220'
    },
    roomFeatures: ['workspace'],
    roomTypes: [
    ],
    neighborhoodDistances: [
      { label: 'Beach', distance: '500m', time: '6 min walk', icon: 'beach' }
    ],
    cancellationPolicy: 'Free cancellation up to 24h before check-in',
    childPolicy: 'Children welcome',
    officialWebsite: 'https://timoulayhotel.com',
    instagramHandle: '@timoulayagadir',
    isWheelchairAccessible: true,

    reviewHighlights: {
      solo: 'Peaceful boutique experience.',
      couples: 'Romantic and relaxing.',
      families: 'Good for quiet families.',
      business: 'Tranquil work environment.',
      nomad: 'Saltwater pool break.'
    },
    coordinates: {
      lat: 30.396718,
      lng: -9.593944
    },
    tags: ["family-favorite"],
    // Multi-platform reviews holder (hidden on UI until populated)
    reviewsData: { sources: [], reviews: [] },
    // Stay-Fit Quiz fields (null / 'check-directly' = unconfirmed, ask host)
    hasHeatedPool: null,
    hasAirportTransfer: true,
    acceptsCmiCard: null,
    has24hReception: true,
    hasWorkspace: true,
    dietaryOptions: [],
    coupleIdPolicy: 'marriage-cert-for-moroccans',
  },
  {
    id: 'a-sleep-14',
    name: 'Hotel Argana Agadir',
    type: 'hotel',
    neighborhood: 'Centre-Ville',
    city: 'agadir',
    description: 'Vibrant hotel perfectly positioned near the beach and city center, offering extensive leisure facilities and gardens.',
    pricePerNight: 85,
    lifestyle: 'balanced',
    amenities: ['wifi', 'pool', 'ac', 'heating', 'spa', 'breakfast', 'restaurant', 'bar', 'nightclub', 'gym', 'elevator', 'laundry', 'ensuite', '24h-reception', 'halal', 'vegetarian-friendly', 'vegan-friendly'],
    googleRating: 3.7,
    googleReviewCount: 5214,
    tripadvisorRating: 4.0,
    tripadvisorReviewCount: 4795,
    bookingRating: 3.5,
    bookingReviewCount: 9400,
    hotelguruRating: 3.9,
    hotelguruReviewCount: 4130,

    hasPool: true,
    hasBreakfast: true,
    hasAC: true,
    hasHeating: true,
    hasRooftop: false,
    hasEnsuite: true,
    hasRestaurant: true,
    hasBar: true,
    hasGym: true,
    hasElevator: true,
    hasLaundryService: true,
    hasRoomService: false,
    petFriendly: false,
    taxesIncluded: false,
    freeCancellation: true,
    kidsStayFree: false,

    nearMedina: false,
    nearBeach: true,
    // sleep-location quiz question tag
    locationFeel: "ville-nouvelle",
    nearMosque: false,
    safetyLevel: 4,
    groupTypes: ['solo', 'couple', 'family', 'friends', 'business-friendly'],
    // googlePlaceId: "PLACE_ID_HERE",

    tip: 'Great central location for exploring Agadir on foot.',
    vibeTags: ['Central', 'Vibrant', 'Value', 'Entertainment', 'Nightclub'],
    locationSummary: "City Centre / Agadir Bay",
    availabilityText: 'Available tonight',
    googleMapsUrl: 'https://www.google.com/maps/place/30.413342,-9.59801',
    affiliateLinks: { bookingCom: 'https://www.booking.com/hotel/ma/argana.html' },
    address: 'BP 93, Boulevard Mohamed V, Agadir 80000, Morocco',
    paymentMethods: ['credit_card', 'cash'],
    languagesSpoken: ['Arabic', 'French', 'English'],

    customStory: 'A popular 4-star with lively atmosphere and good amenities.',
    neighborhoodOverview: 'Central location near beach and attractions.',
    hiddenFeesNotice: 'City tax of EUR 1.70 per person/night (exempt under 12) not included. Alt. Google Places phone: +212 528 84 05 56.',
    pros: ['Central location', 'Large pool and gardens', 'Good entertainment'],
    cons: ['Can be busy and noisy (nightclub music until ~02:00 AM)', 'Some rooms dated'],

    trustScores: {
      cleanliness: 8.2,
      safety: 8.5,
      staff: 8.0,
      value: 8.8,
      comfort: 7.9,
      location: 9.3
    },
    logistics: {
      checkIn: '15:00 - 23:59',
      checkOut: 'Before 12:30',
      luggageStorage: 'Free',
      parking: 'Free',
      airportTransfer: 'Check directly (conflicting OTA listings)',
      contact: '+212528848304'
    },
    roomFeatures: [],
    roomTypes: [
    ],
    neighborhoodDistances: [
      { label: 'Beach', distance: '400m', time: '5–9 min walk', icon: 'beach' }
    ],
    cancellationPolicy: 'Free cancellation up to 24h before check-in',
    childPolicy: 'Children welcome',
    officialWebsite: 'https://argana-hotel.com',
    instagramHandle: '@hotelargana',
    isWheelchairAccessible: true,

    reviewHighlights: {
      solo: 'Good location and value.',
      couples: 'Lively atmosphere.',
      families: 'Plenty of facilities.',
      business: 'Central for meetings.',
      nomad: 'Basic but central.'
    },
    coordinates: {
      lat: 30.413432,
      lng: -9.598213
    },
    tags: ["family-favorite"],
    foodStyles: ['Moroccan', 'International Buffet', 'Pool Bar & Grill'],
    servesAlcohol: true,
    bestDishes: [
      'Traditional Tagine (Le Pacha)',
      'Grilled Lamb Chops (Spagos)',
      'Spagos Special Cocktail',
      'Seafood Pasta (Spagos)',
    ],
    menu: {
      currency: 'MAD',
      lastUpdated: 'Verified Hotel & Spagos Pool Bar Menus',
      serviceChargeIncluded: true,
      sections: [
        {
          id: 'spagos-food',
          title: 'Spagos Pool Bar — Salads, Pasta & Grills (12:00–02:00)',
          titleEn: 'Spagos Pool Bar — Kitchen',
          description: 'Open to both hotel guests and walk-ins beside the main pool with live music and shisha terrace',
          items: [
            { id: 'argana-salads', name: 'Fresh Salads (Niçoise, Moroccan Tuna, Tomato-Mozzarella, Chicken Caesar, Seafood)', price: 55, portionNotes: 'Starting from 55 DH', dietary: ['halal'] },
            { id: 'argana-pasta', name: 'Pasta Dishes (Pomodoro, Bolognaise, Carbonara, 4-Cheese, Chicken & Mushroom, Seafood)', price: 60, portionNotes: 'Starting from 60 DH' },
            { id: 'argana-mains', name: 'Main Grill Courses (Chicken Skewers, Grilled Lamb Chops, Mixed Meat Grill, Beef Medallions, Fish Fillet)', price: 70, isSignature: true, portionNotes: 'Starting from 70 DH — served with two sides', dietary: ['halal'] },
          ],
        },
        {
          id: 'spagos-drinks',
          title: 'Spagos Pool Bar — Cocktails, Mocktails & Beverages',
          titleEn: 'Spagos Pool Bar — Drinks',
          description: 'Full poolside cocktail bar, mocktails, fresh juices, hot drinks (until 20:00), and wine list',
          items: [
            { id: 'argana-hot-drinks', name: 'Hot Drinks (Espresso, Cappuccino, Moroccan Tea)', price: 30, portionNotes: 'Starting from 30 DH (served until 20:00)' },
            { id: 'argana-soft-drinks', name: 'Soft Drinks, Sodas, Mineral Water & Energy Drinks', price: 40, portionNotes: 'Starting from 40 DH' },
            { id: 'argana-beers', name: 'Beers & Apéritifs', price: 40, portionNotes: 'Starting from 40–60 DH' },
            { id: 'argana-juices', name: 'Freshly Pressed Fruit Juices', price: 60, portionNotes: 'Starting from 60 DH', dietary: ['vegan'] },
            { id: 'argana-mocktails', name: 'House Mocktails (Virgin Mojito, Virgin Piña Colada, Borbora, Spagos Special)', price: 60, isSignature: true, portionNotes: 'Starting from 60 DH', dietary: ['vegan'] },
            { id: 'argana-spirits', name: 'Spirits (By the Glass)', price: 70, portionNotes: 'Starting from 70 DH' },
            { id: 'argana-classic-cocktails', name: 'Classic Cocktails (Mojito, Margarita, Negroni, Espresso Martini, Aperol Spritz)', price: 90, portionNotes: 'Starting from 90 DH' },
            { id: 'argana-signature-cocktails', name: 'Signature Cocktails, Sparkling Cocktails & Shooters', price: 100, isSignature: true, portionNotes: '100–120 DH' },
            { id: 'argana-wine-bottles', name: 'Moroccan & International Wine Bottles & Champagne', price: 180, portionNotes: 'Starting from 180 DH per bottle' },
          ],
        },
        {
          id: 'argana-restaurants',
          title: "L'Arganier, Le Pacha & Café Ô Fruits",
          titleEn: 'Main Buffet, Moroccan & Café',
          description: 'Daily hotel buffet dining, traditional Moroccan garden dinners, and on-site Café Ô Fruits; full printed menu cards at hotel reception',
          items: [
            { id: 'argana-larganier', name: "L'Arganier — Daily Breakfast & International Dinner Buffet", price: 0, portionNotes: 'Included for Half-Board / Full-Board guests; walk-in rates at reception', dietary: ['halal'] },
            { id: 'argana-lepacha', name: 'Le Pacha — Traditional Moroccan Tagines, Salads & Artisanal Breads', price: 0, isSignature: true, portionNotes: 'À la carte / garden dinner service at hotel', dietary: ['halal'] },
            { id: 'argana-cafe-ofruits', name: 'Café Ô Fruits — Fresh Juices, Coffee & Light Café Fare', price: 0, portionNotes: 'On-site café pricing', dietary: ['vegetarian'] },
          ],
        },
      ],
    },
    // Multi-platform reviews holder (hidden on UI until populated)
    reviewsData: { sources: [], reviews: [] },
    // Stay-Fit Quiz fields (null / 'check-directly' = unconfirmed, ask host)
    hasHeatedPool: null,
    hasAirportTransfer: null,
    acceptsCmiCard: null,
    has24hReception: true,
    hasWorkspace: null,
    dietaryOptions: ['halal', 'vegan', 'vegetarian'],
    coupleIdPolicy: 'check-directly',
  },
  {
    id: 'a-sleep-15',
    name: 'Odyssee Park Hotel',
    type: 'hotel',
    neighborhood: 'Centre-Ville',
    city: 'agadir',
    description: 'Nestled in lush gardens, this 140-room 4-star hotel offers a serene oasis near Agadir\'s sandy beaches and shopping districts, plus the on-site Ô Cascades Lounge.',
    pricePerNight: 90,
    lifestyle: 'balanced',
    amenities: ['wifi', 'pool', 'ac', 'heating', 'spa', 'garden', 'breakfast', 'restaurant', 'bar', 'elevator', 'laundry', 'ensuite', 'airport-transfer', '24h-reception', 'halal', 'vegetarian-friendly'],
    googleRating: 3.3,
    googleReviewCount: 1500,
    tripadvisorRating: 3.4,
    tripadvisorReviewCount: 718,
    bookingRating: 3.3,
    bookingReviewCount: 7890,
    hotelguruRating: 4.0,
    hotelguruReviewCount: 700,

    hasPool: true,
    hasBreakfast: true,
    hasAC: true,
    hasHeating: true,
    hasRooftop: false,
    hasEnsuite: true,
    hasRestaurant: true,
    hasBar: true,
    hasGym: false,
    hasElevator: true,
    hasLaundryService: true,
    hasRoomService: false,
    petFriendly: false,
    taxesIncluded: false,
    freeCancellation: true,
    kidsStayFree: true,

    nearMedina: false,
    nearBeach: true,
    // sleep-location quiz question tag
    locationFeel: "ville-nouvelle",
    nearMosque: false,
    safetyLevel: 4,
    groupTypes: ['solo', 'couple', 'family', 'business-friendly', 'seniors'],
    // googlePlaceId: "PLACE_ID_HERE",

    tip: 'Stroll through the extensive manicured gardens for a relaxing afternoon. Pool is open 09:00–20:00.',
    vibeTags: ['Garden', 'Peaceful', 'Value', 'Central'],
    locationSummary: "City Centre / Agadir Bay",
    availabilityText: 'Available tonight',
    googleMapsUrl: 'https://www.google.com/maps/place/30.418648,-9.601664',
    affiliateLinks: { bookingCom: 'https://www.booking.com/hotel/ma/odyssee-park.html' },
    address: 'Boulevard Mohamed V, Agadir 80000, Morocco',
    paymentMethods: ['credit_card', 'cash'],
    languagesSpoken: ['Arabic', 'French', 'English', 'German', 'Spanish'],

    customStory: 'A 4-star garden oasis hotel (125 rooms and 15 suites) popular for its peaceful setting, featuring the on-site Ô Cascades Lounge (10:00–02:00).',
    neighborhoodOverview: 'Central but set back in gardens.',
    hiddenFeesNotice: 'City tax not included. Verify pet policy directly (Agoda & Skyscanner list pets allowed, while other OTAs note service animals only). Confirm directly whether Ô Cascades Lounge serves alcohol.',
    pros: ['Beautiful gardens', 'Good value & halal/vegetarian breakfast options', 'Close to beach'],
    cons: ['Some rooms dated', 'Average food'],

    trustScores: {
      cleanliness: 8.0,
      safety: 8.3,
      staff: 8.1,
      value: 8.7,
      comfort: 7.8,
      location: 8.9
    },
    logistics: {
      checkIn: '14:00 - 23:59',
      checkOut: 'Before 12:00',
      luggageStorage: 'Free',
      parking: 'Free',
      airportTransfer: 'Paid shuttle available (300 MAD per vehicle)',
      contact: '+212528843326'
    },
    roomFeatures: ['garden-view'],
    roomTypes: [
    ],
    neighborhoodDistances: [
      { label: 'Beach', distance: '350m', time: '5–14 min walk', icon: 'beach' }
    ],
    cancellationPolicy: 'Free cancellation up to 24h before check-in',
    childPolicy: 'Children welcome',
    officialWebsite: 'https://www.odysseepark.com',
    instagramHandle: '',
    isWheelchairAccessible: true,

    reviewHighlights: {
      solo: 'Serene garden setting.',
      couples: 'Peaceful escape.',
      families: 'Space in gardens.',
      business: 'Quiet and convenient.',
      nomad: 'Garden workspace.'
    },
    coordinates: {
      lat: 30.418648,
      lng: -9.601664
    },
    tags: ["family-favorite"],
    // Multi-platform reviews holder (hidden on UI until populated)
    reviewsData: { sources: [], reviews: [] },
    // Stay-Fit Quiz fields (null / 'check-directly' = unconfirmed, ask host)
    hasHeatedPool: null,
    hasAirportTransfer: true,
    acceptsCmiCard: null,
    has24hReception: true,
    hasWorkspace: null,
    dietaryOptions: ['halal', 'vegetarian'],
    coupleIdPolicy: 'check-directly',
  },
{
    id: 'a-sleep-16',
    name: 'Dar Maktoub',
    type: 'guesthouse',
    neighborhood: 'Bensergao',
    city: 'agadir',
    description: 'Charming guesthouse overlooking a nature reserve and golf courses, featuring a large garden, hammam spa, restaurant, bars, and traditional Moroccan decor.',
    pricePerNight: 110,
    lifestyle: 'balanced',
    amenities: ['wifi', 'pool', 'ac', 'heating', 'hammam', 'spa', 'garden', 'breakfast', 'rooftop', 'restaurant', 'bar', 'laundry', 'ensuite', 'airport-transfer', '24h-reception'],
    googleRating: 4.7,
    googleReviewCount: 420,
    tripadvisorRating: 4.7,
    tripadvisorReviewCount: 180,
    bookingRating: 4.5,
    bookingReviewCount: 436,
    hotelguruRating: 4.7,
    hotelguruReviewCount: 180,

    hasPool: true,
    hasBreakfast: true,
    hasAC: true,
    hasHeating: true,
    hasRooftop: true,
    hasEnsuite: true,
    hasRestaurant: true,
    hasBar: true,
    servesAlcohol: true,
    hasGym: false,
    hasElevator: false,
    hasLaundryService: true,
    hasRoomService: false,
    petFriendly: false,
    taxesIncluded: false,
    freeCancellation: true,
    kidsStayFree: true,

    nearMedina: false,
    nearBeach: false,
    // sleep-location quiz question tag
    locationFeel: "countryside",
    nearMosque: false,
    safetyLevel: 5,
    groupTypes: ['solo', 'couple', 'family', 'friends', 'business-friendly', 'seniors'],
    // googlePlaceId: "PLACE_ID_HERE",

    tip: 'Perfect for golf enthusiasts, with nearby access to premier courses.',
    vibeTags: ['Golf', 'Garden', 'Peaceful', 'Authentic', 'Hammam', 'Spa'],
    locationSummary: "Bensergao / Inezgane Golf Area",
    availabilityText: 'Available tonight',
    googleMapsUrl: 'https://www.google.com/maps/place/30.35853,-9.56599',
    affiliateLinks: { bookingCom: 'https://www.booking.com/hotel/ma/dar-maktoub.html' },
    address: 'Piste en Bordure de l\'Oued Souss, Douar Tarrast, Bensergao, Inezgane 80350, Morocco',
    paymentMethods: ['credit_card', 'cash'],
    languagesSpoken: ['Arabic', 'French', 'English'],

    customStory: 'A charming family-run guesthouse in Bensergao with stunning views.',
    neighborhoodOverview: 'Quiet golf area, requires taxi for beach and city.',
    hiddenFeesNotice: 'Buffet breakfast carries a surcharge on room-only rates. Confirm directly whether guest pets are allowed (resident animals mentioned in reviews).',
    pros: ['Beautiful gardens & hammam spa', 'Peaceful location with restaurant & bars', 'Excellent breakfast'],
    cons: ['Far from beach (~17 min drive)', 'Limited public transport'],

    trustScores: {
      cleanliness: 9.3,
      safety: 9.1,
      staff: 9.4,
      value: 8.9,
      comfort: 9.0,
      location: 7.8
    },
    logistics: {
      checkIn: '14:00 - 22:00',
      checkOut: 'Before 11:00',
      luggageStorage: 'Free',
      parking: 'Free',
      airportTransfer: 'Paid round-trip shuttle available upon request',
      contact: '+212661376344'
    },
    roomFeatures: ['garden-view'],
    roomTypes: [
    ],
    neighborhoodDistances: [
      { label: 'Golf Course', distance: '300m', time: '4 min walk', icon: 'golf' },
      { label: 'Beach', distance: '6km', time: '17 min drive', icon: 'beach' }
    ],
    cancellationPolicy: 'Free cancellation up to 24h before check-in',
    childPolicy: 'Children welcome',
    officialWebsite: 'https://darmaktoub.com',
    instagramHandle: '',
    isWheelchairAccessible: false,

    reviewHighlights: {
      solo: 'Peaceful retreat for reflection.',
      couples: 'Romantic garden setting.',
      families: 'Great space and nature.',
      business: 'Quiet and inspiring.',
      nomad: 'Nature-focused workspace.'
    },
    coordinates: {
      lat: 30.35853,
      lng: -9.56599
    },
    tags: ["family-favorite"],
    // Multi-platform reviews holder (hidden on UI until populated)
    reviewsData: { sources: [], reviews: [] },
    // Stay-Fit Quiz fields (null / 'check-directly' = unconfirmed, ask host)
    hasHeatedPool: null,
    hasAirportTransfer: true,
    acceptsCmiCard: null,
    has24hReception: true,
    hasWorkspace: null,
    dietaryOptions: [],
    coupleIdPolicy: 'check-directly',
  },
  {
    id: 'a-sleep-17',
    name: 'Paradis Plage Surf Yoga & Spa Resort',
    type: 'hotel',
    neighborhood: 'Imi Ouaddar',
    city: 'agadir',
    description: 'Eco-friendly 5-star beachfront resort dedicated to surfing, yoga, and wellness, located north of Agadir.',
    pricePerNight: 180,
    lifestyle: 'premium',
    amenities: ['wifi', 'pool', 'heated-pool', 'ac', 'heating', 'spa', 'yoga', 'surf', 'beachfront', 'private-beach', 'breakfast', 'rooftop', 'restaurant', 'bar', 'gym', 'elevator', 'laundry', 'room-service', 'ensuite', 'pet-friendly', 'airport-transfer', '24h-reception', 'vegetarian-friendly', 'vegan-friendly', 'gluten-free'],
    googleRating: 4.6,
    googleReviewCount: 3700,
    tripadvisorRating: 4.4,
    tripadvisorReviewCount: 1339,
    bookingRating: 4.4,
    bookingReviewCount: 1327,
    hotelguruRating: 4.6,
    hotelguruReviewCount: 1332,

    hasPool: true,
    hasBreakfast: true,
    hasAC: true,
    hasHeating: true,
    hasRooftop: true,
    hasEnsuite: true,
    hasRestaurant: true,
    hasBar: true,
    servesAlcohol: true,
    hasGym: true,
    hasElevator: true,
    hasLaundryService: true,
    hasRoomService: true,
    petFriendly: true,
    taxesIncluded: false,
    freeCancellation: true,
    kidsStayFree: true,

    nearMedina: false,
    nearBeach: true,
    // sleep-location quiz question tag
    locationFeel: "countryside",
    nearMosque: false,
    safetyLevel: 5,
    groupTypes: ['solo', 'couple', 'friends', 'business-friendly'],
    // googlePlaceId: "PLACE_ID_HERE",

    tip: 'Participate in the sunset yoga sessions facing the ocean for an unforgettable experience.',
    vibeTags: ['Surf', 'Yoga', 'Eco', 'Wellness', 'Beachfront', 'Private Beach', 'Kids Club', 'Heated Pool'],
    locationSummary: "Imi Ouaddar (26 km North of Agadir)",
    availabilityText: 'Available tonight',
    googleMapsUrl: 'https://www.google.com/maps/place/30.5844651,-9.75736141',
    affiliateLinks: { bookingCom: 'https://www.booking.com/hotel/ma/paradis-plage.html' },
    address: "Km 26 Route d'Essaouira, Imi Ouaddar, Tamri, Agadir 80000, Morocco",
    paymentMethods: ['credit_card', 'cash'],
    languagesSpoken: ['Arabic', 'French', 'English'],

    customStory: 'A 5-star eco-resort (101–103 rooms across 21 buildings, 2 floors, 1 lift) focused on surf, yoga, and wellness north of Agadir.',
    neighborhoodOverview: 'Remote beachfront area north of Agadir.',
    hiddenFeesNotice: 'City tax of EUR 2.50 per person/night (exempt under 12) and compulsory Christmas & NYE gala dinner supplements not included. Dogs/cats up to 5 kg allowed (1 per room). Confirm kidsStayFree age limit directly (OTAs vary from age 1 to 11).',
    pros: ['Beachfront yoga and surf', 'Eco-friendly & pet-friendly (up to 5 kg)', 'Great wellness programs with vegetarian, vegan & gluten-free menus'],
    cons: ['Quite far from Agadir city', 'Higher prices'],

    trustScores: {
      cleanliness: 9.1,
      safety: 9.0,
      staff: 9.0,
      value: 8.3,
      comfort: 9.0,
      location: 8.8
    },
    logistics: {
      checkIn: '15:00 - 00:00',
      checkOut: 'Before 12:00',
      luggageStorage: 'Free',
      parking: 'Free',
      airportTransfer: 'Paid shuttle available upon request',
      contact: '+212528200382'
    },
    roomFeatures: [],
    roomTypes: [
    ],
    neighborhoodDistances: [
      { label: 'Beach', distance: 'Direct', time: '1 min', icon: 'beach' },
      { label: 'Taghazout', distance: '8.5km', time: '8–10 min drive', icon: 'surf' }
    ],
    cancellationPolicy: 'Free cancellation up to 48h before check-in',
    childPolicy: 'Children welcome - family friendly (verify free-stay age limit directly)',
    officialWebsite: 'https://paradisplage.com',
    instagramHandle: '@paradisplage',
    isWheelchairAccessible: true,

    reviewHighlights: {
      solo: 'Ideal for surfers and yogis.',
      couples: 'Romantic beach wellness.',
      families: 'Good for active families.',
      business: 'Peaceful remote work.',
      nomad: 'Wellness + work balance.'
    },
    coordinates: {
      lat: 30.583867,
      lng: -9.756632
    },
    tags: ["family-favorite"],
    // Multi-platform reviews holder (hidden on UI until populated)
    reviewsData: { sources: [], reviews: [] },
    // Stay-Fit Quiz fields (null / 'check-directly' = unconfirmed, ask host)
    hasHeatedPool: true,
    hasAirportTransfer: true,
    acceptsCmiCard: null,
    has24hReception: true,
    hasWorkspace: null,
    dietaryOptions: ['vegetarian', 'vegan', 'gluten-free'],
    coupleIdPolicy: 'check-directly',
  },
  {
    id: 'a-sleep-18',
    name: 'Blue Waves Surf House',
    type: 'hostel',
    neighborhood: 'Anza Plage',
    city: 'agadir',
    description: 'Vibrant and welcoming alcohol-free surf hostel steps from the famous Anza surf breaks, offering both dorms and private ensuite rooms.',
    pricePerNight: 25,
    lifestyle: 'lean',
    amenities: ['wifi', 'breakfast', 'surf', 'rooftop', 'shared-kitchen', 'laundry', 'airport-transfer'],
    googleRating: 4.6,
    googleReviewCount: 388,
    tripadvisorRating: 4.9,
    tripadvisorReviewCount: 153,
    bookingRating: 4.4,
    bookingReviewCount: 280,
    hotelguruRating: 4.5,
    hotelguruReviewCount: 235,

    hasPool: false,
    hasBreakfast: true,
    hasAC: false,
    hasHeating: false,
    hasRooftop: true,
    hasEnsuite: false,
    hasRestaurant: false,
    hasBar: false,
    servesAlcohol: false,
    hasGym: false,
    hasElevator: false,
    hasLaundryService: true,
    hasRoomService: false,
    petFriendly: false,
    taxesIncluded: true,
    freeCancellation: true,
    kidsStayFree: false,

    nearMedina: false,
    nearBeach: true,
    // sleep-location quiz question tag
    locationFeel: "countryside",
    nearMosque: false,
    safetyLevel: 4,
    groupTypes: ['solo', 'couple', 'friends', 'business-friendly'],
    // googlePlaceId: "PLACE_ID_HERE",

    tip: 'The rooftop terrace is the perfect place to check the morning surf conditions. Note: $25/night reflects the entry dorm/shared rate; private rooms with ensuite bathrooms are priced higher.',
    vibeTags: ['Surf', 'Backpacker', 'Vibrant', 'Budget', 'Alcohol-Free'],
    locationSummary: "Anza, North Agadir",
    availabilityText: 'Available tonight',
    googleMapsUrl: 'https://www.google.com/maps/place/30.447465,-9.659922',
    affiliateLinks: { bookingCom: 'https://www.booking.com/hotel/ma/blue-waves-surf-house.html' },
    address: 'Project Social 9, Anza, Agadir 80000, Morocco',
    paymentMethods: ['cash', 'credit_card'],
    languagesSpoken: ['Arabic', 'French', 'English'],

    customStory: 'A lively alcohol-free surf hostel in Anza with a strong community vibe (part of the Blue Waves houses on Morocco\'s Atlantic coast).',
    neighborhoodOverview: 'Anza fishing village with authentic surf culture.',
    hiddenFeesNotice: 'Taxes included. Verify live Booking.com count specifically for Anza I (separate from their Tamraght location).',
    pros: ['Excellent surf access', 'Great value', 'Friendly alcohol-free community vibe'],
    cons: ['Shared bathrooms on dorm rooms', 'Basic rooms'],

    trustScores: {
      cleanliness: 8.7,
      safety: 8.4,
      staff: 9.1,
      value: 9.5,
      comfort: 7.5,
      location: 9.2
    },
    logistics: {
      checkIn: '14:00 - 21:00',
      checkOut: 'Before 11:00',
      luggageStorage: 'Free',
      parking: 'Free',
      airportTransfer: 'Paid round-trip shuttle available (EUR 60 per vehicle)',
      contact: '+212666121252'
    },
    roomFeatures: ['rooftop-access'],
    roomTypes: [
    ],
    neighborhoodDistances: [
      { label: 'Anza Beach', distance: '50m', time: '2 min walk', icon: 'beach' }
    ],
    cancellationPolicy: 'Free cancellation up to 24h before check-in',
    childPolicy: 'Not ideal for families',
    officialWebsite: 'https://bluewavesurfhouse.com',
    instagramHandle: '@bluewavesurfhouse',
    isWheelchairAccessible: false,

    reviewHighlights: {
      solo: 'Perfect for solo surfers.',
      couples: 'Budget surf trip (private ensuite rooms available).',
      families: 'Not ideal for families.',
      business: 'Not suitable.',
      nomad: 'Surf community.'
    },
    coordinates: {
      lat: 30.447465,
      lng: -9.659922
    },
    tags: ["dorm"],
    // Multi-platform reviews holder (hidden on UI until populated)
    reviewsData: { sources: [], reviews: [] },
    // Stay-Fit Quiz fields (null / 'check-directly' = unconfirmed, ask host)
    hasHeatedPool: false,
    hasAirportTransfer: true,
    acceptsCmiCard: null,
    has24hReception: null,
    hasWorkspace: null,
    dietaryOptions: [],
    coupleIdPolicy: 'check-directly',
  },
  {
    id: 'a-sleep-19',
    name: 'Agadir Beach Club',
    type: 'hotel',
    neighborhood: 'Secteur Balnéaire',
    city: 'agadir',
    description: 'Sprawling 430-room beachfront resort offering direct access to the promenade, lush palm gardens, and multiple dining options.',
    pricePerNight: 115,
    lifestyle: 'balanced',
    amenities: ['wifi', 'pool', 'ac', 'heating', 'spa', 'garden', 'breakfast', 'restaurant', 'bar', 'nightclub', 'gym', 'tennis', 'beachfront', 'private-beach', 'all-inclusive', 'elevator', 'laundry', 'ensuite', 'airport-transfer', '24h-reception'],
    googleRating: 3.7,
    googleReviewCount: 2354,
    tripadvisorRating: 3.8,
    tripadvisorReviewCount: 1881,
    bookingRating: 3.7,
    bookingReviewCount: 5208,
    hotelguruRating: 4.0,
    hotelguruReviewCount: 1800,

    hasPool: true,
    hasBreakfast: true,
    hasAC: true,
    hasHeating: true,
    hasRooftop: false,
    hasEnsuite: true,
    hasRestaurant: true,
    hasBar: true,
    servesAlcohol: true,
    hasGym: true,
    hasElevator: true,
    hasLaundryService: true,
    hasRoomService: false,
    petFriendly: false,
    taxesIncluded: false,
    freeCancellation: true,
    kidsStayFree: true,

    nearMedina: false,
    nearBeach: true,
    // sleep-location quiz question tag
    locationFeel: "ville-nouvelle",
    nearMosque: false,
    safetyLevel: 4,
    groupTypes: ['solo', 'couple', 'family', 'friends', 'business-friendly'],
    // googlePlaceId: "PLACE_ID_HERE",

    tip: 'Great value for a true beachfront location in Agadir.',
    vibeTags: ['Beachfront', 'Resort', 'Value', 'Garden', 'Private Beach', 'Nightclub', 'All-Inclusive'],
    locationSummary: "Secteur Balnéaire / Agadir Bay",
    availabilityText: 'Available tonight',
    googleMapsUrl: 'https://www.google.com/maps/place/30.410019,-9.601746',
    affiliateLinks: { bookingCom: 'https://www.booking.com/hotel/ma/agadir-beach-club.html' },
    address: 'Boulevard de Oued Souss, Rue Oued Sous BP 310, Secteur Balnéaire, Agadir 80000, Morocco',
    paymentMethods: ['credit_card', 'cash'],
    languagesSpoken: ['Arabic', 'French', 'English'],

    customStory: 'A classic 430-room (3 floors) beachfront resort with expansive palm gardens and activities.',
    neighborhoodOverview: 'On the main beach strip.',
    hiddenFeesNotice: 'City tax of EUR 1.70 per person/night (exempt under 12), optional in-room safe EUR 2/day, and late check-out EUR 40 not included.',
    pros: ['Direct beach access', 'Large gardens', 'Good value'],
    cons: ['Older property', 'Can be crowded'],

    trustScores: {
      cleanliness: 7.9,
      safety: 8.3,
      staff: 8.0,
      value: 8.6,
      comfort: 7.8,
      location: 9.4
    },
    logistics: {
      checkIn: '14:00 - 04:00',
      checkOut: '11:00 - 12:00',
      luggageStorage: 'Free',
      parking: 'Free',
      airportTransfer: 'Paid shuttle available upon request',
      contact: '+212528844343'
    },
    roomFeatures: [],
    roomTypes: [
    ],
    neighborhoodDistances: [
      { label: 'Beach', distance: 'Direct', time: '1 min', icon: 'beach' }
    ],
    cancellationPolicy: 'Free cancellation up to 24h before check-in',
    childPolicy: 'Children welcome',
    officialWebsite: 'https://www.beachclub-agadir.com',
    instagramHandle: '',
    isWheelchairAccessible: true,

    reviewHighlights: {
      solo: 'Great beach location.',
      couples: 'Romantic beach walks.',
      families: 'Good facilities.',
      business: 'Convenient location.',
      nomad: 'Beachside working.'
    },
    coordinates: {
      lat: 30.410423,
      lng: -9.601297
    },
    tags: ["family-favorite"],
    // Multi-platform reviews holder (hidden on UI until populated)
    reviewsData: { sources: [], reviews: [] },
    // Stay-Fit Quiz fields (null / 'check-directly' = unconfirmed, ask host)
    hasHeatedPool: null,
    hasAirportTransfer: true,
    acceptsCmiCard: null,
    has24hReception: true,
    hasWorkspace: null,
    dietaryOptions: [],
    coupleIdPolicy: 'check-directly',
  },
  {
    id: 'a-sleep-20',
    name: 'Riad des Golfs',
    type: 'riad',
    neighborhood: 'Bensergao',
    city: 'agadir',
    description: 'Elegant and peaceful 8-suite riad nestled among eucalyptus trees, offering a luxurious retreat with a heated pool near Agadir\'s main golf courses.',
    pricePerNight: 140,
    lifestyle: 'premium',
    amenities: ['wifi', 'pool', 'heated-pool', 'ac', 'heating', 'breakfast', 'rooftop', 'restaurant', 'bar', 'laundry', 'room-service', 'ensuite', 'airport-transfer'],
    googleRating: 4.6,
    googleReviewCount: 122,
    tripadvisorRating: 4.6,
    tripadvisorReviewCount: 117,
    bookingRating: 4.6,
    bookingReviewCount: 110,
    hotelguruRating: 4.8,
    hotelguruReviewCount: 80,

    hasPool: true,
    hasBreakfast: true,
    hasAC: true,
    hasHeating: true,
    hasRooftop: true,
    hasEnsuite: true,
    hasRestaurant: true,
    hasBar: true,
    hasGym: false,
    hasElevator: false,
    hasLaundryService: true,
    hasRoomService: true,
    petFriendly: false,
    taxesIncluded: false,
    freeCancellation: true,
    kidsStayFree: true,

    nearMedina: false,
    nearBeach: false,
    // sleep-location quiz question tag
    locationFeel: "countryside",
    nearMosque: false,
    safetyLevel: 5,
    groupTypes: ['solo', 'couple', 'business-friendly', 'seniors'],
    // googlePlaceId: "PLACE_ID_HERE",

    tip: 'Enjoy a personalized cooking class offered by the riad\'s chef.',
    vibeTags: ['Golf', 'Luxury', 'Peaceful', 'Garden', 'Heated Pool'],
    locationSummary: "Bensergao / Golf Area",
    availabilityText: 'Available tonight',
    googleMapsUrl: 'https://www.google.com/maps/place/30.369605,-9.563207',
    affiliateLinks: { bookingCom: 'https://www.booking.com/hotel/ma/riad-des-golfs.html' },
    address: 'Chemin des Français, Aghroud Bensergao, Inezgane 80100, Morocco',
    paymentMethods: ['credit_card', 'cash'],
    languagesSpoken: ['Arabic', 'French', 'English'],

    customStory: 'An 8-suite luxury riad near the golf courses set in a peaceful eucalyptus forest.',
    neighborhoodOverview: 'Eucalyptus forest setting near golf courses.',
    hiddenFeesNotice: 'Confirm directly whether the bar/lounge serves alcohol and verify total live Booking.com review count (minimum check-in age 18).',
    pros: ['Luxurious and peaceful', 'Great golf proximity', 'Heated swimming pool & attentive service'],
    cons: ['Far from beach (5km)', 'Limited nightlife'],

    trustScores: {
      cleanliness: 9.5,
      safety: 9.4,
      staff: 9.6,
      value: 8.7,
      comfort: 9.3,
      location: 8.0
    },
    logistics: {
      checkIn: '14:00 - 23:00',
      checkOut: 'Before 11:00',
      luggageStorage: 'Free',
      parking: 'Free',
      airportTransfer: 'Available upon request',
      contact: '+212528337033'
    },
    roomFeatures: ['garden-view'],
    roomTypes: [
    ],
    neighborhoodDistances: [
      { label: 'Golf Course', distance: '200m', time: '3 min walk', icon: 'golf' }
    ],
    cancellationPolicy: 'Free cancellation up to 24h before check-in',
    childPolicy: 'Children welcome',
    officialWebsite: 'https://www.riaddesgolfs.com',
    instagramHandle: '@riaddesgolfs',
    isWheelchairAccessible: false,

    reviewHighlights: {
      solo: 'Luxury quiet retreat.',
      couples: 'Romantic golf escape.',
      families: 'Private and peaceful.',
      business: 'Perfect for golfing executives.',
      nomad: 'Exclusive peaceful workspace.'
    },
    coordinates: {
      lat: 30.369605,
      lng: -9.563207
    },
    tags: ["family-favorite"],
    // Multi-platform reviews holder (hidden on UI until populated)
    reviewsData: { sources: [], reviews: [] },
    // Stay-Fit Quiz fields (null / 'check-directly' = unconfirmed, ask host)
    hasHeatedPool: true,
    hasAirportTransfer: true,
    acceptsCmiCard: null,
    has24hReception: null,
    hasWorkspace: null,
    dietaryOptions: [],
    coupleIdPolicy: 'check-directly',
  },
  {
    id: 'a-sleep-21',
    name: 'Mabrouk Hotel and Suites',
    type: 'hotel',
    neighborhood: 'Centre-Ville',
    city: 'agadir',
    description: '4-star adults-only boutique hotel on Boulevard du 20 Août, roughly 600 meters from Agadir Beach, featuring 40 rooms and suites, an outdoor pool, shisha terrace, lounge bar, and international restaurant.',
    pricePerNight: 105,
    lifestyle: 'balanced',
    amenities: ['wifi', 'pool', 'ac', 'heating', 'restaurant', 'bar', 'breakfast', 'laundry', 'room-service', 'ensuite', 'airport-transfer', '24h-reception', 'halal', 'vegetarian-friendly'],
    googleRating: 3.8,
    googleReviewCount: 1097,
    tripadvisorRating: 3.5,
    tripadvisorReviewCount: 97,
    bookingRating: 3.7,
    bookingReviewCount: 477,
    hotelguruRating: 3.7,
    hotelguruReviewCount: 588,

    hasPool: true,
    hasBreakfast: true,
    hasAC: true,
    hasHeating: true,
    hasRooftop: false,
    hasEnsuite: true,
    hasRestaurant: true,
    hasBar: true,
    hasGym: false,
    hasElevator: false,
    hasLaundryService: true,
    hasRoomService: true,
    petFriendly: false,
    taxesIncluded: false,
    freeCancellation: true,
    kidsStayFree: false,

    nearMedina: false,
    nearBeach: true,
    locationFeel: 'ville-nouvelle',
    nearMosque: false,
    safetyLevel: 4,
    groupTypes: ['solo', 'couple', 'friends', 'business-friendly'],

    tip: 'Adults-only (18+) property steps from the promenade—note Booking.com warns it is NOT a quiet retreat: loud poolside music/entertainment runs until 2:00 AM. Guests arriving after 19:00 should notify reception.',
    vibeTags: ['Adults-Only', 'Central', 'Pool Bar', 'Lounge', '4-Star'],
    locationSummary: 'Boulevard du 20 Août, Agadir Bay',
    availabilityText: 'Available tonight',
    googleMapsUrl: 'https://www.google.com/maps/place/30.4122,-9.5975/@30.4122,-9.5975,17z',
    affiliateLinks: { bookingCom: 'https://www.booking.com/hotel/ma/mabrouk-and-suites.html' },
    address: 'Boulevard du 20 Août, Agadir 80000, Morocco',
    paymentMethods: ['credit_card', 'cash'],
    languagesSpoken: ['Arabic', 'French', 'English'],

    customStory: 'An intimate 40-room adults-only hotel (license 80000HT0296) along Boulevard du 20 Août blending easy beach access with poolside dining and lively late-night lounge energy.',
    neighborhoodOverview: 'Central Agadir Bay location roughly 600 meters from the beach and close to cafes, restaurants, and the promenade.',
    hiddenFeesNotice: 'City tax of EUR 1.70 per person/night (exempt under 12) not included. Note: Expedia (Oct 2026) warns cash is NOT accepted on site (credit/debit cards only)—verify directly before arrival. (TripAdvisor displays 3.0–3.5 across feeds.)',
    pros: ['Adults-only (18+) atmosphere', '600m walk to Agadir Beach & free on-site self-parking', 'On-site restaurant, pool bar & shisha lounge'],
    cons: ['No elevators & no fitness center', 'Loud poolside music/entertainment until 2:00 AM'],

    trustScores: {
      cleanliness: 7.9,
      safety: 8.6,
      staff: 8.2,
      value: 8.0,
      comfort: 7.8,
      location: 8.9
    },
    logistics: {
      checkIn: '15:00 - 00:00',
      checkOut: '07:30 - 12:00',
      luggageStorage: 'Free',
      parking: 'Free on-site self-parking',
      airportTransfer: 'Paid shuttle available upon request',
      contact: '+212528824020'
    },
    roomFeatures: ['minibar', 'balcony', 'tv', 'terrace'],
    roomTypes: [
      { name: 'Standard Double Room', view: 'City or garden view', price: 105, beds: '1 Double bed', size: '24 sqm', available: true },
      { name: 'Deluxe Suite', view: 'Pool view', price: 145, beds: '1 King bed', size: '40 sqm', available: true }
    ],
    neighborhoodDistances: [
      { label: 'Agadir Beach', distance: '600m', time: '7 min walk', icon: 'beach' },
      { label: 'Agadir Marina', distance: '1.8km', time: '5 min drive', icon: 'marina' }
    ],
    cancellationPolicy: 'Free cancellation options available up to 24h–48h before check-in',
    childPolicy: 'Adults-only property (18+)',
    officialWebsite: 'https://hotelmabrouk.net',
    instagramHandle: '@mabroukhotel',
    isWheelchairAccessible: false,

    reviewHighlights: {
      solo: 'Great central adults-only base close to the beach.',
      couples: 'Lively poolside lounge and cozy suites.',
      business: 'Convenient central location on Boulevard du 20 Août.',
      nomad: 'Reliable Wi-Fi and coffee bar for daytime work.'
    },
    coordinates: {
      lat: 30.4122,
      lng: -9.5975
    },
    foodStyles: ['Moroccan', 'French & Italian', 'Lounge & Shisha Bar'],
    servesAlcohol: true,
    bestDishes: [
      'Traditional Moroccan Tagines',
      'Grilled Steaks & Fresh Fish',
      'Caesar Salad & Pastas',
      'Signature Mojitos & Pastries',
    ],
    menu: {
      currency: 'MAD',
      lastUpdated: 'Verified On-Site Dining Overview',
      serviceChargeIncluded: true,
      sections: [
        {
          id: 'mabrouk-breakfast',
          title: 'Daily Buffet Breakfast',
          titleEn: 'Breakfast Buffet',
          description: 'Served daily with continental bakery items, Moroccan specialties, juices, and coffee',
          items: [
            { id: 'mabrouk-bf-buffet', name: 'Continental & Moroccan Breakfast Spread (Pastries, Eggs, Juices, Coffee)', price: 0, portionNotes: 'Available with B&B rate or buffet charge at reception', dietary: ['vegetarian', 'halal'] },
          ],
        },
        {
          id: 'mabrouk-restaurant',
          title: 'On-Site Restaurant — Moroccan, French & Italian',
          titleEn: 'Main Restaurant',
          description: 'Sit-down lunch and dinner service pairing local Moroccan classics with European favorites',
          items: [
            { id: 'mabrouk-caesar-soups', name: 'Caesar Salad, Moroccan Harira & Seasonal Soups', price: 0, portionNotes: 'À la carte pricing on site', dietary: ['halal'] },
            { id: 'mabrouk-tagines', name: 'Traditional Moroccan Tagines & Couscous', price: 0, isSignature: true, portionNotes: 'À la carte pricing on site', dietary: ['halal'] },
            { id: 'mabrouk-grill-fish', name: 'Grilled Steaks & Fresh Atlantic Fish', price: 0, isSignature: true, portionNotes: 'À la carte pricing on site', dietary: ['halal'] },
            { id: 'mabrouk-pizza-pasta', name: 'Artisanal Pizzas, Pasta & Club Sandwiches', price: 0, portionNotes: 'À la carte pricing on site', dietary: ['vegetarian'] },
          ],
        },
        {
          id: 'mabrouk-lounge',
          title: 'Poolside Snack Bar, Coffee Bar & Shisha Lounge',
          titleEn: 'Pool & Lounge Bar',
          description: 'Refreshing drinks, local pastries, light snacks, and evening cocktails by the outdoor pool',
          items: [
            { id: 'mabrouk-coffee-pastries', name: 'Espresso, Moroccan Mint Tea & Fresh Local Pastries', price: 0, portionNotes: 'Available throughout the day', dietary: ['vegetarian'] },
            { id: 'mabrouk-cocktails-shisha', name: 'Classic Mojitos, Cocktails, Light Snacks & Terrace Shisha', price: 0, portionNotes: 'Served poolside and in lounge bar' },
          ],
        },
      ],
    },
    reviewsData: { sources: [], reviews: [] },
    // Stay-Fit Quiz fields (null / 'check-directly' = unconfirmed, ask host)
    hasHeatedPool: null,
    hasAirportTransfer: true,
    acceptsCmiCard: null,
    has24hReception: true,
    hasWorkspace: null,
    dietaryOptions: ['halal', 'vegetarian'],
    coupleIdPolicy: 'check-directly',
  },
  {
    id: 'a-sleep-22',
    name: 'Dominium Palace Agadir',
    type: 'hotel',
    neighborhood: 'Founty (Baie des Palmiers)',
    city: 'agadir',
    description: 'Alcohol-free 5-star luxury palace hotel in Agadir\'s Founty district near the Royal Palace, featuring 216 rooms and suites, fine dining at La Table Du Monde, Café Dominium, Les Terrasses Du Palace, a 24h fitness centre, kids\' club, and outdoor pools.',
    pricePerNight: 145,
    lifestyle: 'premium',
    amenities: ['wifi', 'pool', 'ac', 'heating', 'restaurant', 'bar', 'gym', 'kids-club', 'breakfast', 'parking', 'elevator', 'laundry', 'room-service', 'ensuite', '24h-reception', 'halal', 'vegetarian-friendly'],
    googleRating: 4.1,
    googleReviewCount: 769,
    tripadvisorRating: 3.5,
    tripadvisorReviewCount: 82,
    bookingRating: 4.2,
    bookingReviewCount: 3646,
    hotelguruRating: 4.4,
    hotelguruReviewCount: 740,

    hasPool: true,
    hasBreakfast: true,
    hasAC: true,
    hasHeating: true,
    hasRooftop: false,
    hasEnsuite: true,
    hasRestaurant: true,
    hasBar: true,
    hasGym: true,
    hasElevator: true,
    hasLaundryService: true,
    hasRoomService: true,
    petFriendly: false,
    taxesIncluded: false,
    freeCancellation: true,
    kidsStayFree: true,

    nearMedina: false,
    nearBeach: true,
    locationFeel: 'ville-nouvelle',
    nearMosque: false,
    safetyLevel: 5,
    groupTypes: ['couple', 'family', 'business-friendly', 'seniors'],

    tip: 'Drop by Café Dominium for afternoon pastries and crêpes on the terrace, or reserve a table at La Table Du Monde for evening fusion dining. Note: this is a strictly alcohol-free hotel.',
    vibeTags: ['5-Star', 'Palace', 'Alcohol-Free', 'Fine Dining', 'Founty', 'Pool', 'Café'],
    locationSummary: 'Founty Tourist Sector, near Royal Palace',
    availabilityText: 'Available tonight',
    googleMapsUrl: 'https://www.google.com/maps/place/30.406094,-9.594199/@30.406094,-9.594199,17z',
    affiliateLinks: { bookingCom: 'https://www.booking.com/hotel/ma/dominium-palace.html' },
    address: 'Boulevard du 20 Août, Founty, Agadir 80010, Morocco',
    paymentMethods: ['credit_card', 'cash'],
    languagesSpoken: ['Arabic', 'French', 'English'],

    customStory: 'Flagship 216-room Agadir address of the Dominium Hotels group, uniting grand alcohol-free palace hospitality with multiple culinary spaces in the peaceful Founty quarter.',
    neighborhoodOverview: 'Upscale Founty tourist sector roughly 1.0–1.3 km from Agadir Beach, close to the Royal Palace, Souk El Had, and Amazigh Culture Museum.',
    hiddenFeesNotice: 'City tax not included. Strictly alcohol-free property (no alcohol served on site). Bachelor/hen/stag parties not accommodated.',
    pros: ['Multiple signature dining & café venues (alcohol-free)', 'Strong Booking.com score (8.4/10 across 3,600+ reviews)', 'Spacious palace suites, 24h gym & free private/valet parking'],
    cons: ['15-minute walk to the shoreline', 'Verify spa operational status directly before booking (marked coming soon on official site)'],

    trustScores: {
      cleanliness: 8.9,
      safety: 9.2,
      staff: 8.9,
      value: 8.5,
      comfort: 8.8,
      location: 8.6
    },
    logistics: {
      checkIn: '15:00 - 00:00',
      checkOut: 'Before 12:00',
      luggageStorage: 'Free',
      parking: 'Free on-site parking',
      contact: '+212528219621'
    },
    roomFeatures: ['balcony', 'safe', 'seating-area'],
    roomTypes: [
      { name: 'Standard Luxury Room', view: 'Pool or garden view', price: 145, beds: '1 King or 2 Twin beds', size: '28 sqm', available: true },
      { name: 'Deluxe Family Suite', view: 'Pool view', price: 210, beds: '1 King + Sofa bed', size: '55 sqm', available: true }
    ],
    neighborhoodDistances: [
      { label: 'Agadir Beach', distance: '1.3km', time: '15 min walk', icon: 'beach' },
      { label: 'Souk El Had', distance: '2.2km', time: '6 min drive', icon: 'market' }
    ],
    cancellationPolicy: 'Free cancellation options available up to 48h before check-in',
    childPolicy: 'Children welcome (ages 0–4 stay free using existing bedding); dedicated kids menu available; bachelor/hen parties not accommodated',
    officialWebsite: 'https://www.dominiumpalace.com',
    instagramHandle: '@dominiumhotels',
    isWheelchairAccessible: true,

    reviewHighlights: {
      couples: 'Elegant alcohol-free palace setting and sunset drinks at Les Terrasses.',
      families: 'Spacious rooms, kids club, and kid-friendly dining choices.',
      business: 'Refined lounges and attentive concierge.',
      nomad: 'Relaxed indoor and outdoor seating at Café Dominium.'
    },
    coordinates: {
      lat: 30.406094,
      lng: -9.594199
    },
    foodStyles: ['Moroccan & International Fusion', 'Fine Dining', 'Café & Patisserie (Alcohol-Free)'],
    servesAlcohol: false,
    bestDishes: [
      'La Table Du Monde Fusion Mains',
      'Café Dominium Pastries & Crêpes',
      'Grilled Atlantic Seafood & Steaks',
      'Patio Pool Signature Mocktails & Smoothies',
    ],
    menu: {
      currency: 'MAD',
      lastUpdated: '2026-12-25',
      serviceChargeIncluded: true,
      sections: [
        {
          id: 'dominium-table-du-monde',
          title: 'La Table Du Monde — Fine Dining & Breakfast Buffet',
          titleEn: 'La Table Du Monde',
          description: 'Flagship gourmet restaurant showcasing Moroccan ingredients, Atlantic seafood, fine cuts, and international fusion (typical dinner ~200–450+ MAD indicative)',
          items: [
            { id: 'dom-breakfast', name: 'Palace Gourmet Breakfast Buffet', price: 0, portionNotes: 'Included in B&B stays or daily breakfast supplement', dietary: ['vegetarian', 'halal'] },
            { id: 'dom-starters', name: 'Seasonal Gourmet Starters & Salads', price: 110, portionNotes: 'Indicative fine-dining starter tier; confirm on site.', dietary: ['halal'] },
            { id: 'dom-fusion-mains', name: 'Moroccan & International Fusion Mains (Atlantic Seafood & Grilled Meats)', price: 240, isSignature: true, portionNotes: 'Indicative La Table du Monde range ~200–450+ MAD per person.', dietary: ['halal'] },
            { id: 'dom-kids-menu', name: 'Dedicated Kids Menu (Pasta, Mini Burgers & Crispy Chicken)', price: 0, portionNotes: 'Available on site', dietary: ['halal'] },
          ],
        },
        {
          id: 'dominium-cafe',
          title: 'Café Dominium — Coffees, Pastries, Crêpes & Light Bites',
          titleEn: 'Café Dominium',
          description: 'Warm indoor and terrace café for breakfast sets, afternoon treats, pizzas, and pastas (individual items ~30–90 MAD; casual meal ~100–150 MAD)',
          items: [
            { id: 'dom-coffee-tea', name: 'Espresso, Cappuccino & Moroccan Mint Tea', price: 35, portionNotes: 'Indicative café price (~30–90 MAD range).', dietary: ['vegetarian', 'halal'] },
            { id: 'dom-pastries-crepes', name: 'Artisanal Pastries, Crêpes & Waffles', price: 65, isSignature: true, portionNotes: 'Indicative café price (~30–90 MAD range).', dietary: ['vegetarian', 'halal'] },
            { id: 'dom-fresh-juices', name: 'Freshly Squeezed Juices & Smoothies', price: 45, portionNotes: 'Indicative café price (~30–90 MAD range).', dietary: ['vegan', 'halal'] },
            { id: 'dom-cafe-mains', name: 'Pizzas, Fresh Pastas & Grilled Light Mains', price: 130, portionNotes: 'Indicative casual meal 100–150 MAD per person.', dietary: ['halal'] },
          ],
        },
        {
          id: 'dominium-terrasses-pool',
          title: 'Les Terrasses Du Palace & Patio Pool Bar (Non-Alcoholic)',
          titleEn: 'Terrasses & Pool Bar (Alcohol-Free)',
          description: 'Dual sunset terraces and alcohol-free poolside bar serving house mocktails, fresh juices, and smoothies',
          items: [
            { id: 'dom-mocktails', name: 'House Mocktails, Fresh Juices & Smoothies', price: 65, portionNotes: 'Non-alcoholic venue; confirm current menu on site.', dietary: ['vegan', 'halal'] },
          ],
        },
      ],
    },
    reviewsData: { sources: [], reviews: [] },
    // Stay-Fit Quiz fields (null / 'check-directly' = unconfirmed, ask host)
    hasHeatedPool: null,
    hasAirportTransfer: null,
    acceptsCmiCard: null,
    has24hReception: true,
    hasWorkspace: null,
    dietaryOptions: ['halal', 'vegetarian'],
    coupleIdPolicy: 'check-directly',
  },
  {
    id: 'a-sleep-23',
    name: 'Hotel Prestige Agadir Boutique & SPA',
    type: 'hotel',
    neighborhood: 'Secteur Balnéaire',
    city: 'agadir',
    description: 'Boutique spa hotel (71 rooms) in the heart of Agadir\'s Secteur Balnéaire (Parcelle 30B, Avenue des Dunes), a 7-minute walk from the beach, with outdoor & indoor pools, hammam/sauna spa, gym, kids\' club, lounge, and à la carte Moroccan-international dining.',
    pricePerNight: 95,
    lifestyle: 'balanced',
    amenities: ['wifi', 'pool', 'indoor-pool', 'hammam', 'sauna', 'spa', 'ac', 'heating', 'restaurant', 'bar', 'gym', 'kids-club', 'breakfast', 'parking', 'elevator', 'laundry', 'room-service', 'ensuite', 'airport-transfer', '24h-reception', 'halal', 'vegetarian-friendly'],
    googleRating: 3.7,
    googleReviewCount: 1015,
    tripadvisorRating: 4.0,
    tripadvisorReviewCount: 426,
    bookingRating: 3.9,
    bookingReviewCount: 250,
    hotelguruRating: 4.0,
    hotelguruReviewCount: 250,

    hasPool: true,
    hasBreakfast: true,
    hasAC: true,
    hasHeating: true,
    hasRooftop: false,
    hasEnsuite: true,
    hasRestaurant: true,
    hasBar: true,
    hasGym: true,
    hasElevator: true,
    hasLaundryService: true,
    hasRoomService: true,
    petFriendly: false,
    taxesIncluded: false,
    freeCancellation: true,
    kidsStayFree: true,

    nearMedina: false,
    nearBeach: true,
    locationFeel: 'ville-nouvelle',
    nearMosque: false,
    safetyLevel: 5,
    groupTypes: ['couple', 'family', 'friends', 'business-friendly'],

    tip: 'Walk 7 minutes straight to Agadir Beach or unwind in the indoor/outdoor pools and hammam spa. Note nearby nightlife (Taj Club, Papagayo, Mojito) is ~110 m away.',
    vibeTags: ['Boutique', 'Spa', 'Beach Proximity', 'Lounge', 'Secteur Balnéaire'],
    locationSummary: 'Avenue des Dunes, Secteur Balnéaire',
    availabilityText: 'Available tonight',
    googleMapsUrl: 'https://www.google.com/maps/place/30.4061,-9.6004/@30.4061,-9.6004,17z',
    affiliateLinks: { bookingCom: 'https://www.booking.com/hotel/ma/grand-prestige-agadir1.html' },
    address: 'Avenue des Dunes, Secteur Balnéaire Touristique, Parcelle 30B, Agadir 80000, Morocco',
    paymentMethods: ['credit_card', 'cash'],
    languagesSpoken: ['Arabic', 'French', 'English', 'German'],

    customStory: 'Formerly known as Khalij Agadir, now styled as Hotel Prestige Agadir Boutique & SPA (71 rooms; listed as 5-star on some OTAs—verify official classification) offering suites, spa rituals, and relaxed à la carte dining steps from the sea.',
    neighborhoodOverview: 'Prime Secteur Balnéaire location near Avenue des Dunes, Casino Le Mirage, nightlife venues (~110 m), and a 7-minute stroll to the beachfront.',
    hiddenFeesNotice: 'Outside food and beverages are restricted in hotel dining areas; city tax extra.',
    pros: ['7-minute walk to Agadir Beach & free valet parking', 'Large Junior & Royale Suites', 'On-site hammam/sauna spa, indoor & outdoor pools, gym, and room service'],
    cons: ['Nearby clubs can bring late-night music', 'Menus rotate seasonally on site'],

    trustScores: {
      cleanliness: 8.4,
      safety: 8.8,
      staff: 8.6,
      value: 8.5,
      comfort: 8.4,
      location: 9.0
    },
    logistics: {
      checkIn: '15:00 - 23:59',
      checkOut: 'Before 12:00',
      luggageStorage: 'Free',
      parking: 'Free valet & on-site parking',
      airportTransfer: 'Paid round-trip shuttle available upon request',
      contact: '+212528846184'
    },
    roomFeatures: ['balcony', 'living-area', 'tv'],
    roomTypes: [
      { name: 'Superior Room (Double or Twin)', view: 'Garden or pool view', price: 95, beds: '1 Double or 2 Twin beds', size: '30 sqm', available: true },
      { name: 'Junior Suite', view: 'Pool view', price: 135, beds: '1 King bed', size: '45 sqm', available: true },
      { name: 'Royale Suite (Two Bedrooms)', view: 'Pool & terrace view', price: 195, beds: '2 Double beds', size: '75 sqm', available: true }
    ],
    neighborhoodDistances: [
      { label: 'Agadir Beach', distance: '500m', time: '7 min walk', icon: 'beach' },
      { label: 'Agadir Marina', distance: '2.0km', time: '6 min drive', icon: 'marina' }
    ],
    cancellationPolicy: 'Free cancellation options available before check-in depending on rate',
    childPolicy: 'Children welcome',
    officialWebsite: 'https://prestigeagadir.com',
    isWheelchairAccessible: true,

    reviewHighlights: {
      couples: 'Intimate boutique suites and relaxing spa treatments.',
      families: 'Spacious Two-Bedroom Royale Suites near the sand.',
      business: 'Calm lounge atmosphere in the tourist district.'
    },
    coordinates: {
      lat: 30.4061,
      lng: -9.6004
    },
    foodStyles: ['Moroccan', 'Mediterranean & International', 'Lounge & Snacks'],
    servesAlcohol: true,
    bestDishes: [
      'À La Carte Moroccan Tagines',
      'American & Buffet Breakfast',
      'Mediterranean Grilled Mains',
      'Lounge Snacks & Tea Service',
    ],
    menu: {
      currency: 'MAD',
      lastUpdated: '2026-12-25',
      serviceChargeIncluded: true,
      sections: [
        {
          id: 'prestige-breakfast',
          title: 'Daily Buffet & American Breakfast',
          titleEn: 'Breakfast Service',
          description: 'Served each morning with freshly brewed coffee, seasonal fruit, and baked pastries',
          items: [
            { id: 'prestige-bf', name: 'American & Continental Buffet Breakfast (Fresh Fruits, Pastries, Eggs, Coffee)', price: 0, portionNotes: 'Included on B&B rates or half-board', dietary: ['vegetarian', 'halal'] },
          ],
        },
        {
          id: 'prestige-starters',
          title: 'Appetizers, Briwates & Soups',
          titleEn: 'Starters & Soups',
          description: 'Verified à la carte restaurant and lounge prices via yumlo.ma.',
          items: [
            { id: 'prestige-briwates-veg', name: 'Briwates Végétarienne', price: 50, dietary: ['halal', 'vegetarian'] },
            { id: 'prestige-cigare-fromage', name: 'Cigare au Fromage', price: 50, dietary: ['halal', 'vegetarian'] },
            { id: 'prestige-briwates-viande', name: 'Briwates de Viande Hachée', price: 65, dietary: ['halal'] },
            { id: 'prestige-soupe-legumes', name: 'Soupe Crème de Légumes', price: 50, dietary: ['halal', 'vegetarian'] },
            { id: 'prestige-soupe-volaille', name: 'Soupe Crème de Volaille aux Champignons', price: 75, dietary: ['halal'] },
          ],
        },
        {
          id: 'prestige-alacarte',
          title: 'À La Carte Mains, Burgers & Grills',
          titleEn: 'Mains & Casual Bites',
          description: 'Verified prices via yumlo.ma; dine-in, poolside, or room service rates may vary slightly.',
          items: [
            { id: 'prestige-club-sandwich', name: 'Club Sandwich', price: 95, dietary: ['halal'] },
            { id: 'prestige-cheeseburger', name: 'Cheese Burger', price: 100, dietary: ['halal'] },
            { id: 'prestige-escalope', name: 'Escalope de Poulet Valdostana', price: 95, dietary: ['halal'] },
            { id: 'prestige-emince-boeuf', name: 'Émincé de Bœuf aux Champignons', price: 110, dietary: ['halal'] },
            { id: 'prestige-entrecote', name: 'Entrecôte de Bœuf au Beurre', price: 120, isSignature: true, dietary: ['halal', 'gluten-free'] },
            { id: 'prestige-brochettes', name: 'Brochettes de Viande à la Charmoula', price: 145, isSignature: true, dietary: ['halal', 'gluten-free'] },
          ],
        },
        {
          id: 'prestige-drinks',
          title: 'Hot & Cold Beverages',
          titleEn: 'Beverages & Lounge',
          items: [
            { id: 'prestige-water', name: 'Mineral Water (Aïn Saïss 33cl–1.5L)', price: 15, portionNotes: '8–20 MAD by bottle size.', dietary: ['halal', 'vegan', 'gluten-free'] },
            { id: 'prestige-sodas', name: 'Sodas (33cl)', price: 20, dietary: ['halal', 'vegan', 'gluten-free'] },
            { id: 'prestige-espresso', name: 'Espresso / Café Allongé', price: 25, portionNotes: '23–30 MAD range.', dietary: ['halal', 'vegan', 'gluten-free'] },
            { id: 'prestige-cappuccino', name: 'Café Crème / Cappuccino / Hot Chocolate', price: 28, portionNotes: '23–35 MAD range.', dietary: ['halal', 'vegetarian'] },
            { id: 'prestige-teas-juices', name: 'Specialty Teas & Fresh Juices', price: 35, portionNotes: '30–45 MAD range.', dietary: ['halal', 'vegan', 'gluten-free'] },
          ],
        },
      ],
    },
    reviewsData: { sources: [], reviews: [] },
    // Stay-Fit Quiz fields (null / 'check-directly' = unconfirmed, ask host)
    hasHeatedPool: null,
    hasAirportTransfer: true,
    acceptsCmiCard: null,
    has24hReception: true,
    hasWorkspace: null,
    dietaryOptions: ['halal', 'vegetarian'],
    coupleIdPolicy: 'marriage-cert-for-moroccans',
  },
  {
    id: 'a-sleep-24',
    name: 'Tildi Hotel & Spa',
    type: 'hotel',
    neighborhood: 'Centre-Ville',
    city: 'agadir',
    description: 'Established 4-star hotel on Rue Hubert Giraud offering 116 air-conditioned rooms with balconies, a swimming pool, spa, ocean-facing terrace, and Moroccan-international restaurant close to the beach and Agadir cable car.',
    pricePerNight: 55,
    lifestyle: 'lean',
    amenities: ['wifi', 'pool', 'ac', 'heating', 'spa', 'restaurant', 'bar', 'breakfast', 'gym', 'elevator', 'laundry', 'room-service', 'ensuite', 'airport-transfer', '24h-reception', 'halal', 'vegetarian-friendly'],
    googleRating: 4.0,
    googleReviewCount: 1745,
    tripadvisorRating: 4.0,
    tripadvisorReviewCount: 1642,
    bookingRating: 4.1,
    bookingReviewCount: 1816,
    hotelguruRating: 4.0,
    hotelguruReviewCount: 1700,

    hasPool: true,
    hasBreakfast: true,
    hasAC: true,
    hasHeating: true,
    hasRooftop: false,
    hasEnsuite: true,
    hasRestaurant: true,
    hasBar: true,
    hasGym: true,
    hasElevator: true,
    hasLaundryService: true,
    hasRoomService: true,
    petFriendly: false,
    taxesIncluded: false,
    freeCancellation: true,
    kidsStayFree: true,

    nearMedina: false,
    nearBeach: true,
    locationFeel: 'ville-nouvelle',
    nearMosque: false,
    safetyLevel: 5,
    groupTypes: ['solo', 'couple', 'family', 'friends', 'business-friendly', 'seniors'],

    tip: 'Ask for an upper-floor room with a partial ocean or Kasbah hillside view, and enjoy sunset drinks on the terrace overlooking the bay.',
    vibeTags: ['4-Star', 'Value', 'Central', 'Spa', 'Ocean-View Terrace', 'Halal Dining'],
    locationSummary: 'Ville Nouvelle, near Agadir Cable Car & Beach',
    availabilityText: 'Available tonight',
    googleMapsUrl: 'https://www.google.com/maps/place/30.423425,-9.606299/@30.423425,-9.606299,17z',
    affiliateLinks: { bookingCom: 'https://www.booking.com/hotel/ma/tildi-agadir.html' },
    address: 'Rue Hubert Giraud, Ville Nouvelle, Agadir 80000, Morocco',
    paymentMethods: ['credit_card', 'cash'],
    languagesSpoken: ['Arabic', 'French', 'English'],

    customStory: 'Long-standing 4-star Agadir favorite (116 rooms, built 2009, license 80000HT0705) sitting on elevated ground above the Corniche, prized for generous half-board dining, spa facilities, and strong value.',
    neighborhoodOverview: 'Central Ville Nouvelle location minutes from the beach, Valley of the Birds, Marina Agadir, and the Oufella cable car base.',
    hiddenFeesNotice: 'City tax payable on arrival. On half-board, dinner drinks (e.g., mint tea ~20 MAD) cost extra, and rooms do not include complimentary water bottles.',
    pros: ['Strong value 4-star pricing (~$45–$60/night)', 'Helpful staff & welcoming pool terrace', 'Halal-certified Moroccan & international kitchen'],
    cons: ['Outdoor pool is unheated and very cold in winter (despite some OTA blurbs)', 'Classic decor & street-facing noise', 'Gentle uphill walk returning from the beach'],

    trustScores: {
      cleanliness: 8.1,
      safety: 8.7,
      staff: 8.5,
      value: 8.7,
      comfort: 8.0,
      location: 8.6
    },
    logistics: {
      checkIn: '15:00 - 23:59',
      checkOut: 'Before 12:00',
      luggageStorage: 'Free',
      parking: 'Free parking nearby',
      airportTransfer: 'Paid shuttle available upon request',
      contact: '+212528820609'
    },
    roomFeatures: ['balcony', 'minibar', 'tv'],
    roomTypes: [
      { name: 'Standard Double / Twin Room', view: 'City or pool view', price: 55, beds: '1 Double or 2 Twin beds', size: '24 sqm', available: true },
      { name: 'Triple Room', view: 'Pool or partial sea view', price: 75, beds: '3 Single beds or 1 Double + 1 Single', size: '30 sqm', available: true }
    ],
    neighborhoodDistances: [
      { label: 'Agadir Beach', distance: '650m', time: '8 min walk', icon: 'beach' },
      { label: 'Agadir Oufella Cable Car', distance: '900m', time: '11 min walk', icon: 'landmark' }
    ],
    cancellationPolicy: 'Free cancellation up to 24h–48h before check-in',
    childPolicy: 'Children welcome; ages 0–1 stay free (free baby cots on request)',
    isWheelchairAccessible: true,

    reviewHighlights: {
      solo: 'Friendly reception and safe central location.',
      couples: 'Nice pool terrace overlooking the bay and Kasbah hill.',
      families: 'Convenient triple rooms and hearty breakfast buffet.',
      business: 'Easy access to downtown Agadir.'
    },
    coordinates: {
      lat: 30.423425,
      lng: -9.606299
    },
    foodStyles: ['Moroccan Halal', 'International Buffet & À La Carte', 'Poolside Bar'],
    servesAlcohol: true,
    bestDishes: [
      'Traditional Moroccan Tagines & Couscous',
      'Grilled Meats & Fresh Calamari',
      'Freshly Made Breakfast Omelettes & Pastries',
      'Moroccan Salads',
    ],
    menu: {
      currency: 'MAD',
      lastUpdated: 'Verified Hotel Dining & Price Guide',
      serviceChargeIncluded: true,
      sections: [
        {
          id: 'tildi-breakfast',
          title: 'Daily Continental & Buffet Breakfast',
          titleEn: 'Breakfast Buffet',
          description: 'Served daily with freshly prepared omelettes, cereals, yogurt, Moroccan pastries, and juices',
          items: [
            { id: 'tildi-bf-buffet', name: 'Hot Omelettes, Fresh Pastries, Yogurt, Cereals & Juices', price: 0, portionNotes: 'Included in B&B & Half-Board rates', dietary: ['vegetarian', 'halal'] },
          ],
        },
        {
          id: 'tildi-restaurant',
          title: 'Main Restaurant — Halal Moroccan & International Dining',
          titleEn: 'Main Restaurant',
          description: 'Rotating lunch/dinner buffets and à la carte selections (~120–250 MAD main course range)',
          items: [
            { id: 'tildi-salads', name: 'Traditional Moroccan Salads & Fresh Starters', price: 0, portionNotes: 'Half-board buffet or à la carte on site', dietary: ['vegetarian', 'halal'] },
            { id: 'tildi-tagines-couscous', name: 'Traditional Moroccan Tagines & Couscous (Halal)', price: 140, isSignature: true, portionNotes: 'Typical 4-star main range 120–250 MAD', dietary: ['halal'] },
            { id: 'tildi-grill-seafood', name: 'Grilled Meats & Atlantic Seafood (Calamari, Ceviche & Catch of the Day)', price: 180, portionNotes: 'Typical 4-star main range 120–250 MAD', dietary: ['halal'] },
          ],
        },
        {
          id: 'tildi-pool-terrace',
          title: 'Poolside Bar & Kasbah-View Terrace',
          titleEn: 'Pool Bar & Terrace',
          description: 'Drinks, coffee, tea, and casual refreshments with views toward the Atlantic and Agadir Kasbah',
          items: [
            { id: 'tildi-terrace-drinks', name: 'Coffees, Mint Tea, Fresh Juices & Bar Drinks', price: 0, portionNotes: 'Available at poolside bar' },
          ],
        },
      ],
    },
    reviewsData: { sources: [], reviews: [] },
    // Stay-Fit Quiz fields (null / 'check-directly' = unconfirmed, ask host)
    hasHeatedPool: false,
    hasAirportTransfer: true,
    acceptsCmiCard: null,
    has24hReception: true,
    hasWorkspace: null,
    dietaryOptions: ['halal', 'vegetarian'],
    coupleIdPolicy: 'check-directly',
  },

  {
    id: 'a-sleep-28',
    name: 'Hotel Riu Tikida Dunas',
    type: 'hotel',
    neighborhood: 'Founty (Baie des Palmiers)',
    city: 'agadir',
    description: 'Expansive 4-star beachfront all-inclusive resort with 406 rooms across five 3-story buildings along Agadir Bay. Features three outdoor pools, a winter-heated indoor pool, children\'s pool, Spa & Wellness centre with hammam, private beach zone, sports courts, and four restaurants.',
    pricePerNight: 165,
    lifestyle: 'balanced',
    amenities: ['wifi', 'pool', 'heated-pool', 'indoor-pool', 'hammam', 'spa', 'ac', 'heating', 'beachfront', 'private-beach', 'restaurant', 'bar', 'gym', 'breakfast', 'all-inclusive', 'kids-club', 'tennis', 'parking', 'laundry', 'ensuite', '24h-reception', 'halal', 'vegetarian-friendly'],
    googleRating: 4.3,
    googleReviewCount: 4337,
    tripadvisorRating: 4.3,
    tripadvisorReviewCount: 7384,
    bookingRating: 3.9,
    bookingReviewCount: 1877,
    hotelguruRating: 4.2,
    hotelguruReviewCount: 1796,

    hasPool: true,
    hasBreakfast: true,
    hasAC: true,
    hasHeating: true,
    hasRooftop: false,
    hasEnsuite: true,
    hasRestaurant: true,
    hasBar: true,
    hasGym: true,
    hasElevator: false,
    hasLaundryService: true,
    hasRoomService: false,
    petFriendly: false,
    taxesIncluded: false,
    freeCancellation: true,
    kidsStayFree: false,

    nearMedina: false,
    nearBeach: true,
    locationFeel: 'ville-nouvelle',
    nearMosque: false,
    safetyLevel: 5,
    groupTypes: ['couple', 'family', 'friends', 'large-groups', 'seniors'],

    tip: 'Lifts are only in the main reception area (not in the far accommodation wings), so request a ground-floor room if needed; in winter, head to the heated indoor pool since outdoor pools are unheated.',
    vibeTags: ['4-Star', 'All-Inclusive', 'Beachfront', 'Family', 'Private Beach', 'Hammam Spa', 'Tennis'],
    locationSummary: 'Founty (Baie des Palmiers) Beachfront',
    availabilityText: 'Available tonight',
    googleMapsUrl: 'https://www.google.com/maps/place/30.3984,-9.5977/@30.3984,-9.5977,17z',
    affiliateLinks: { bookingCom: 'https://www.booking.com/hotel/ma/riu-tikida-dunas-all-inclusive.html' },
    address: 'Chemin des Dunes, B.P. 901, Agadir 80000, Morocco',
    paymentMethods: ['credit_card', 'cash'],
    languagesSpoken: ['Arabic', 'French', 'English', 'German', 'Spanish'],

    customStory: 'One of Tikida Group and RIU\'s flagship 4-star family resorts in Agadir, spanning 406 rooms across five 3-story buildings with RIU Land kids\' programming and themed Moroccan and Asian dining.',
    neighborhoodOverview: 'Direct beachfront setting in Founty separated from the sand by the coastal promenade, ~1 km from the city centre and 5 km from La Médina d\'Agadir.',
    hiddenFeesNotice: 'Local tourist tax payable at check-in; pets and assistance animals are not permitted.',
    pros: ['Direct access to private sandy beach zone', 'Multiple pools including a warm indoor pool for winter stays', '4 restaurants, 4 bars, RIU Land kids\' club, tennis & sports'],
    cons: ['Lifts are limited to the reception area—no convenient lift access in outer wings', 'Outdoor pools are not heated during winter months; indoor kids\' playroom is basic in winter'],

    trustScores: {
      cleanliness: 8.2,
      safety: 9.0,
      staff: 8.6,
      value: 7.5,
      comfort: 8.3,
      location: 8.9
    },
    logistics: {
      checkIn: '15:00 - 23:59',
      checkOut: 'Before 12:00',
      luggageStorage: 'Free',
      parking: 'Free private on-site accessible parking',
      contact: '+212528849090'
    },
    roomFeatures: ['balcony', 'sea-view', 'garden-view', 'pool-view'],
    roomTypes: [
      { name: 'Double Standard Room', view: 'Garden or resort view', price: 165, beds: '1 Double or 2 Twin beds', size: '28 sqm', available: true },
      { name: 'Double Sea View Room', view: 'Atlantic Ocean view', price: 185, beds: '1 Double or 2 Twin beds', size: '28 sqm', available: true },
      { name: 'Junior Suite Sea View', view: 'Atlantic Ocean view', price: 255, beds: '1 King bed + sofa bed', size: '45 sqm', available: true }
    ],
    neighborhoodDistances: [
      { label: 'Agadir Beach', distance: 'Direct', time: '1 min walk', icon: 'beach' },
      { label: 'Agadir Birds Valley', distance: '2.3km', time: '6 min drive', icon: 'park' },
      { label: 'Agadir Al-Massira Airport', distance: '25km', time: '30 min drive', icon: 'plane' }
    ],
    cancellationPolicy: 'Free cancellation options available up to 24h–48h before check-in',
    childPolicy: 'Family-friendly; RIU Land kids\' club, playground, and dedicated children\'s pool',
    officialWebsite: 'https://www.riu.com',
    isWheelchairAccessible: true,
    accessibilityDetails: 'Lifts are located in the main reception area only; distant 3-story accommodation wings lack convenient lift access to restaurants, pools, and the beach.',

    reviewHighlights: {
      couples: 'Beachfront sunset walks and themed Moroccan & Asian dinners.',
      families: 'Spacious grounds that rarely feel crowded, heated indoor pool, and RIU Land activities.'
    },
    coordinates: {
      lat: 30.3984,
      lng: -9.5977
    },
    tags: ['family-favorite', 'beachfront', 'all-inclusive', 'private-beach'],
    foodStyles: ['International Buffet (Tamaris)', 'Moroccan', 'Asian'],
    servesAlcohol: true,
    bestDishes: [
      'Traditional Moroccan Themed Dinner',
      'Asian Specialty Restaurant',
      'Daily Buffet Breakfast (07:30–10:30)',
    ],
    reviewsData: { sources: [], reviews: [] },
    hasHeatedPool: true,
    hasAirportTransfer: null,
    acceptsCmiCard: null,
    has24hReception: true,
    hasWorkspace: null,
    dietaryOptions: ['halal', 'vegetarian'],
    coupleIdPolicy: 'check-directly',
  },
  {
    id: 'a-sleep-29',
    name: 'Hotel Riu Tikida Beach',
    type: 'hotel',
    neighborhood: 'Founty (Baie des Palmiers)',
    city: 'agadir',
    description: 'Adults-Only (18+) 4-star beachfront all-inclusive resort with 251 remodeled rooms overlooking Agadir Bay. Offers a year-round outdoor pool, heated indoor pool, wellness spa, fitness centre, beauty salon, tennis courts, and beachfront dining.',
    pricePerNight: 175,
    lifestyle: 'balanced',
    amenities: ['wifi', 'pool', 'heated-pool', 'indoor-pool', 'ac', 'heating', 'spa', 'beachfront', 'private-beach', 'restaurant', 'bar', 'gym', 'breakfast', 'all-inclusive', 'tennis', 'nightclub', 'parking', 'elevator', 'laundry', 'ensuite', '24h-reception', 'workspace', 'halal', 'vegetarian-friendly'],
    googleRating: 4.3,
    googleReviewCount: 2700,
    tripadvisorRating: 4.2,
    tripadvisorReviewCount: 3642,
    bookingRating: 4.0,
    bookingReviewCount: 306,
    hotelguruRating: 4.2,
    hotelguruReviewCount: 2600,

    hasPool: true,
    hasBreakfast: true,
    hasAC: true,
    hasHeating: true,
    hasRooftop: false,
    hasEnsuite: true,
    hasRestaurant: true,
    hasBar: true,
    hasGym: true,
    hasElevator: true,
    hasLaundryService: true,
    hasRoomService: false,
    petFriendly: false,
    taxesIncluded: false,
    freeCancellation: true,
    kidsStayFree: false,

    nearMedina: false,
    nearBeach: true,
    locationFeel: 'ville-nouvelle',
    nearMosque: false,
    safetyLevel: 5,
    groupTypes: ['solo', 'couple', 'friends', 'seniors'],

    tip: 'Strictly Adults-Only (18+) for a quieter poolside atmosphere—ask for a Lateral Sea View room if you want a balcony, as standard double rooms may not include one.',
    vibeTags: ['Adults-Only', '4-Star', 'All-Inclusive', 'Beachfront', 'Spa', 'Couples', 'Tennis'],
    locationSummary: 'Founty (Baie des Palmiers), near Papagayo',
    availabilityText: 'Available tonight',
    googleMapsUrl: 'https://www.google.com/maps/place/30.4094,-9.5993/@30.4094,-9.5993,17z',
    affiliateLinks: { bookingCom: 'https://www.booking.com/hotel/ma/riu-tikida-beach.html' },
    address: 'Chemin des Dunes, Route de l\'Oued Souss, BP 901, Founty, Agadir 80000, Morocco',
    paymentMethods: ['credit_card', 'cash'],
    languagesSpoken: ['Arabic', 'French', 'English', 'German'],

    customStory: 'Remodeled 251-room Adults-Only seaside sanctuary operated by Tikida Group and RIU Hotels & Resorts, earning Ecostars sustainability certification and high praise for courteous staff.',
    neighborhoodOverview: 'Located in Founty roughly 700 m from Vacation Banque Populaire Center and adjacent to Papagayo nightclub and the beachfront promenade.',
    hiddenFeesNotice: 'Local tourist tax payable on arrival; adults-only (18+) policy strictly enforced. (Note: verify separate live TripAdvisor score/count—current values mirror a-sleep-6.)',
    pros: ['Peaceful Adults-Only (18+) resort atmosphere', 'Exceptional staff hospitality and well-kept beachfront gardens', 'Outdoor pool, heated indoor pool, gym, tennis & spa'],
    cons: ['Entry-level rooms may lack a balcony', 'Nearby Papagayo nightclub area can be lively on weekends'],

    trustScores: {
      cleanliness: 8.4,
      safety: 8.9,
      staff: 8.8,
      value: 7.9,
      comfort: 8.5,
      location: 8.8
    },
    logistics: {
      checkIn: '15:00 - 23:59',
      checkOut: 'Before 12:00',
      luggageStorage: 'Free',
      parking: 'Free private on-site parking',
      contact: '+212528845400'
    },
    roomFeatures: ['balcony', 'sea-view', 'workspace'],
    roomTypes: [
      { name: 'Double Standard Room', view: 'Garden or resort view', price: 175, beds: '1 Double or 2 Twin beds', size: '24 sqm', available: true },
      { name: 'Double Lateral Sea View Room', view: 'Partial Atlantic Ocean view with balcony', price: 205, beds: '1 Double or 2 Twin beds', size: '26 sqm', available: true }
    ],
    neighborhoodDistances: [
      { label: 'Agadir Beach', distance: 'Direct', time: '2 min walk', icon: 'beach' },
      { label: 'Souk El Had', distance: '2.3km', time: '7 min drive', icon: 'market' },
      { label: 'Agadir Al-Massira Airport', distance: '20km', time: '25 min drive', icon: 'plane' }
    ],
    cancellationPolicy: 'Free cancellation options available up to 24h–48h before check-in',
    childPolicy: 'Adults-Only hotel (18+)',
    officialWebsite: 'https://www.riu.com',
    isWheelchairAccessible: true,

    reviewHighlights: {
      solo: 'Safe, welcoming adults-only stay with attentive reception staff.',
      couples: 'Beachfront walks, heated pool, and themed Moroccan dining.'
    },
    coordinates: {
      lat: 30.4094,
      lng: -9.5993
    },
    tags: ['adults-only', 'all-inclusive', 'beachfront', 'spa'],
    foodStyles: ['International Buffet', 'Moroccan Themed Dining', 'Poolside & Lounge Bars'],
    servesAlcohol: true,
    bestDishes: [
      'Traditional Moroccan Themed Dinner',
      'International Buffet Breakfast & Grill',
    ],
    reviewsData: { sources: [], reviews: [] },
    hasHeatedPool: true,
    hasAirportTransfer: null,
    acceptsCmiCard: null,
    has24hReception: true,
    hasWorkspace: true,
    dietaryOptions: ['halal', 'vegetarian'],
    coupleIdPolicy: 'check-directly',
  },
  {
    id: 'a-sleep-30',
    name: 'Amadil Ocean Club',
    type: 'hotel',
    neighborhood: 'Secteur Balnéaire',
    city: 'agadir',
    description: '409-room 4-star beachfront resort on Chemin des Dunes featuring four swimming pools—including a 5-slide Aqua Club water park, kids\' water-games pool, and adults-only heated indoor spa pool—alongside a private beach area, Italian and Moroccan restaurants, and kids\' mini-club (ages 4–9).',
    pricePerNight: 115,
    lifestyle: 'balanced',
    amenities: ['wifi', 'pool', 'heated-pool', 'indoor-pool', 'ac', 'heating', 'spa', 'beachfront', 'private-beach', 'restaurant', 'bar', 'gym', 'breakfast', 'all-inclusive', 'water-park', 'kids-club', 'nightclub', 'parking', 'elevator', 'laundry', 'room-service', 'ensuite', 'airport-transfer', '24h-reception', 'halal', 'vegetarian-friendly'],
    googleRating: 4.4,
    googleReviewCount: 8988,
    tripadvisorRating: 4.1,
    tripadvisorReviewCount: 4442,
    bookingRating: 4.5,
    bookingReviewCount: 5334,
    hotelguruRating: 4.3,
    hotelguruReviewCount: 4579,

    hasPool: true,
    hasBreakfast: true,
    hasAC: true,
    hasHeating: true,
    hasRooftop: false,
    hasEnsuite: true,
    hasRestaurant: true,
    hasBar: true,
    hasGym: true,
    hasElevator: true,
    hasLaundryService: true,
    hasRoomService: true,
    petFriendly: false,
    taxesIncluded: false,
    freeCancellation: true,
    kidsStayFree: true,

    nearMedina: false,
    nearBeach: true,
    locationFeel: 'ville-nouvelle',
    nearMosque: false,
    safetyLevel: 5,
    groupTypes: ['couple', 'family', 'friends', 'large-groups'],

    tip: 'Great family value right on the sand with 5 waterslides and a heated indoor adults-only spa pool (supplement applies); alcohol-free rooms are available on request.',
    vibeTags: ['4-Star', 'Aqua Park', '5 Waterslides', 'Beachfront', 'Family', 'Private Beach', 'Burkini-Friendly'],
    locationSummary: 'Secteur Balnéaire, Chemin des Dunes',
    availabilityText: 'Available tonight',
    googleMapsUrl: 'https://www.google.com/maps/place/30.4038,-9.5998/@30.4038,-9.5998,17z',
    affiliateLinks: { bookingCom: 'https://www.booking.com/hotel/ma/amadil-ocean-club-agadir.html' },
    address: 'Chemin des Dunes, Secteur Balnéaire, Agadir 80000, Morocco',
    paymentMethods: ['credit_card', 'cash'],
    languagesSpoken: ['Arabic', 'French', 'English'],

    customStory: 'Flagship beachfront family club operated by A Collection Hotels (Atlas Hospitality), pairing 409 balcony rooms with a 5-slide Aqua Park and direct access to Agadir\'s promenade.',
    neighborhoodOverview: 'Prime Secteur Balnéaire beachfront location ~1 km from Agadir city centre, steps from Casino Atlantic Agadir and ~130–220 m from Corniche lounges.',
    hiddenFeesNotice: 'City tax applies to guests aged 12+; indoor heated spa pool and business/laundry services carry a supplement. Burkini swimwear is permitted.',
    pros: ['8.9/10 Booking.com score across 5,330+ reviews', '4 pools including a 5-slide Aqua Park and kids\' splash zone', 'Private beach access, Italian dining & warm staff hospitality'],
    cons: ['Indoor heated pool is adults-only and requires a supplement', 'Busy resort atmosphere around the slides and main buffet'],

    trustScores: {
      cleanliness: 8.6,
      safety: 8.9,
      staff: 8.9,
      value: 8.6,
      comfort: 8.5,
      location: 9.2
    },
    logistics: {
      checkIn: '14:00 - 23:59',
      checkOut: 'Before 12:00',
      luggageStorage: 'Free',
      parking: 'Free private on-site parking',
      airportTransfer: 'Paid shuttle available upon request',
      contact: '+212529080116'
    },
    roomFeatures: ['balcony', 'sea-view', 'pool-view'],
    roomTypes: [
      { name: 'Double / Twin Room', view: 'Garden, pool or partial sea view with balcony', price: 115, beds: '1 Double or 2 Twin beds', size: '24 sqm', available: true },
      { name: 'Family / Sea View Room', view: 'Atlantic Ocean or pool view', price: 150, beds: '1 Double + Extra beds', size: '28 sqm', available: true }
    ],
    neighborhoodDistances: [
      { label: 'Agadir Beach', distance: 'Direct', time: '1 min walk', icon: 'beach' },
      { label: 'Agadir City Centre', distance: '1.0km', time: '12 min walk', icon: 'city' },
      { label: 'Agadir Al-Massira Airport', distance: '24km', time: '28 min drive', icon: 'plane' }
    ],
    cancellationPolicy: 'Free cancellation options available up to 24h before check-in',
    childPolicy: 'Family-friendly; mini-club for ages 4–9, playground, waterslides, and babysitting',
    officialWebsite: 'https://acollectionhotels.com',
    isWheelchairAccessible: true,

    reviewHighlights: {
      couples: 'Sea-view balconies, Italian restaurant, and adults-only indoor spa pool.',
      families: '5-slide Aqua Park, friendly reception/animation team, and burkini-friendly pools.'
    },
    coordinates: {
      lat: 30.4038,
      lng: -9.5998
    },
    tags: ['family-favorite', 'water-park', 'beachfront', 'heated-pool'],
    foodStyles: ['International & Moroccan Buffet', 'Italian Restaurant', 'Pool & Lounge Bar'],
    servesAlcohol: true,
    bestDishes: [
      'Italian À La Carte Dishes',
      'Fresh Morning Breakfast Buffet',
    ],
    reviewsData: { sources: [], reviews: [] },
    hasHeatedPool: true,
    hasAirportTransfer: true,
    acceptsCmiCard: null,
    has24hReception: true,
    hasWorkspace: null,
    dietaryOptions: ['halal', 'vegetarian'],
    coupleIdPolicy: 'check-directly',
  },
  {
    id: 'a-sleep-31',
    name: "Dunes d'Or Ocean Club",
    type: 'hotel',
    neighborhood: 'Secteur Balnéaire',
    city: 'agadir',
    description: '406–438 room 4-star beachfront family resort in the Secteur Balnéaire just 500 m from Agadir\'s centre. Features a private beach with nautical club, Aqua Park water slides, two outdoor pools (heated option), kids\' and teen villages, four restaurants, spa, and fitness centre.',
    pricePerNight: 110,
    lifestyle: 'balanced',
    amenities: ['wifi', 'pool', 'heated-pool', 'ac', 'heating', 'spa', 'beachfront', 'private-beach', 'restaurant', 'bar', 'gym', 'breakfast', 'all-inclusive', 'water-park', 'kids-club', 'nightclub', 'parking', 'laundry', 'room-service', 'ensuite', '24h-reception', 'halal', 'vegetarian-friendly'],
    googleRating: 4.4,
    googleReviewCount: 7900,
    tripadvisorRating: 4.1,
    tripadvisorReviewCount: 4359,
    bookingRating: 4.2,
    bookingReviewCount: 4340,
    hotelguruRating: 4.2,
    hotelguruReviewCount: 4229,

    hasPool: true,
    hasBreakfast: true,
    hasAC: true,
    hasHeating: true,
    hasRooftop: false,
    hasEnsuite: true,
    hasRestaurant: true,
    hasBar: true,
    hasGym: true,
    hasElevator: true,
    hasLaundryService: true,
    hasRoomService: true,
    petFriendly: false,
    taxesIncluded: false,
    freeCancellation: true,
    kidsStayFree: true,

    nearMedina: false,
    nearBeach: true,
    locationFeel: 'ville-nouvelle',
    nearMosque: false,
    safetyLevel: 5,
    groupTypes: ['couple', 'family', 'friends', 'large-groups'],

    tip: 'Ideal for families with both younger kids and teens (thanks to dedicated kids\' and teen clubs plus water slides), right across from the sand only 500 m from downtown.',
    vibeTags: ['4-Star', 'Aqua Park', 'Beachfront', 'Private Beach', 'Nautical Club', 'Heated Pool', 'Family'],
    locationSummary: 'Secteur Balnéaire, Chemin des Dunes',
    availabilityText: 'Available tonight',
    googleMapsUrl: 'https://www.google.com/maps/place/30.4059,-9.5986/@30.4059,-9.5986,17z',
    affiliateLinks: { bookingCom: 'https://www.booking.com/hotel/ma/les-dunes-d-or.html' },
    address: 'Chemin des Dunes, Secteur Balnéaire, Agadir 80000, Morocco',
    paymentMethods: ['credit_card', 'cash'],
    languagesSpoken: ['Arabic', 'French', 'English'],

    customStory: 'Managed by A Collection Hotels (formerly Labranda Les Dunes d\'Or), this 406–438 room resort pairs a beachfront private nautical club with a lively children\'s village and water slides.',
    neighborhoodOverview: 'Central Secteur Balnéaire beachfront location 300 m from Casino Le Mirage and 500 m from Agadir\'s centre, with direct promenade access.',
    hiddenFeesNotice: 'Local tourist tax payable at check-in; breakfast surcharge may apply on room-only rates. Verify elevator access directly—KAYAK notes the 4-story building does not have an elevator.',
    pros: ['8.4/10 Booking.com score across 4,340 reviews', 'Private beach + nautical base, Aqua Park slides, kids\' & teen clubs', 'Heated pool, spa centre & air-conditioned balcony rooms'],
    cons: ['Mixed feedback on buffet variety and occasional maintenance', 'Evening entertainment noise around central pool blocks'],

    trustScores: {
      cleanliness: 8.3,
      safety: 8.8,
      staff: 8.6,
      value: 8.4,
      comfort: 8.2,
      location: 9.2
    },
    logistics: {
      checkIn: '14:00 - 23:59',
      checkOut: 'Before 13:00',
      luggageStorage: 'Free',
      parking: 'Free self-parking on site',
      contact: '+212529080121'
    },
    roomFeatures: ['soundproof', 'balcony', 'sea-view', 'pool-view', 'garden-view'],
    roomTypes: [
      { name: 'Standard Room', view: 'Garden or pool view', price: 110, beds: '1 Double or 2 Twin beds', size: '24 sqm', available: true },
      { name: 'Sea View / Family Room', view: 'Atlantic Ocean or pool view', price: 145, beds: '1 Double + Extra beds', size: '30 sqm', available: true }
    ],
    neighborhoodDistances: [
      { label: 'Agadir Beach', distance: 'Direct', time: '1 min walk', icon: 'beach' },
      { label: 'Casino Le Mirage', distance: '300m', time: '4 min walk', icon: 'entertainment' },
      { label: 'Agadir City Centre', distance: '500m', time: '6 min walk', icon: 'city' }
    ],
    cancellationPolicy: 'Free cancellation options available up to 24h–48h before check-in',
    childPolicy: 'Family-friendly; dedicated children\'s village with kids\' club, teen club & water slides',
    officialWebsite: 'https://acollectionhotels.com',
    isWheelchairAccessible: true,

    reviewHighlights: {
      couples: 'Private beach loungers, nautical sports, and spa relaxation.',
      families: 'Aqua park water slides, teen & kids\' clubs, and spacious grounds.'
    },
    coordinates: {
      lat: 30.4059,
      lng: -9.5986
    },
    tags: ['family-favorite', 'water-park', 'beachfront', 'heated-pool'],
    foodStyles: ['Moroccan Cuisine', 'International Buffet', 'Specialty Restaurants'],
    servesAlcohol: true,
    bestDishes: [
      'Traditional Moroccan Tagine & Couscous',
      'Buffet Breakfast & Live Stations',
    ],
    reviewsData: { sources: [], reviews: [] },
    hasHeatedPool: true,
    hasAirportTransfer: null,
    acceptsCmiCard: null,
    has24hReception: true,
    hasWorkspace: null,
    dietaryOptions: ['halal', 'vegetarian'],
    coupleIdPolicy: 'check-directly',
  },
  {
    id: 'a-sleep-32',
    name: 'ROBINSON Agadir',
    type: 'hotel',
    neighborhood: 'Founty (Baie des Palmiers)',
    city: 'agadir',
    description: 'Sustainability-certified 4-star riad-inspired all-inclusive club resort next to the Royal Palace on Agadir\'s southern beachfront. Features a heated outdoor pool, WellFit Spa with indoor pool, hammam & sauna, 6 tennis courts, 2 padel courts, rooftop sundowner bar, live-cooking dining, and kids\' activities.',
    pricePerNight: 245,
    lifestyle: 'premium',
    amenities: ['wifi', 'pool', 'heated-pool', 'indoor-pool', 'hammam', 'sauna', 'spa', 'ac', 'heating', 'beachfront', 'private-beach', 'restaurant', 'bar', 'gym', 'breakfast', 'rooftop', 'all-inclusive', 'kids-club', 'tennis', 'parking', 'elevator', 'laundry', 'ensuite', 'airport-transfer', '24h-reception', 'workspace', 'halal', 'vegetarian-friendly', 'vegan-friendly'],
    googleRating: 4.5,
    googleReviewCount: 2200,
    tripadvisorRating: 4.4,
    tripadvisorReviewCount: 1446,
    bookingRating: 4.3,
    bookingReviewCount: 591,
    hotelguruRating: 4.4,
    hotelguruReviewCount: 1438,

    hasPool: true,
    hasBreakfast: true,
    hasAC: true,
    hasHeating: true,
    hasRooftop: true,
    hasEnsuite: true,
    hasRestaurant: true,
    hasBar: true,
    hasGym: true,
    hasElevator: true,
    hasLaundryService: true,
    hasRoomService: false,
    petFriendly: false,
    taxesIncluded: false,
    freeCancellation: true,
    kidsStayFree: false,

    nearMedina: false,
    nearBeach: true,
    locationFeel: 'ville-nouvelle',
    nearMosque: false,
    safetyLevel: 5,
    groupTypes: ['solo', 'couple', 'family', 'friends', 'seniors', 'nature-lover'],

    tip: 'Arrive slightly before/after the 19:30 dinner rush to skip main buffet queues, head to the rooftop bar for sunset drinks, and note that fitness classes and entertainment run predominantly in German.',
    vibeTags: ['4-Star', 'WellFit Spa', '6 Tennis & 2 Padel Courts', 'Heated Pool', 'Rooftop Bar', 'Private Beach'],
    locationSummary: 'Founty (Baie des Palmiers), next to Royal Palace',
    availabilityText: 'Available tonight',
    googleMapsUrl: 'https://www.google.com/maps/place/30.3864,-9.5992/@30.3864,-9.5992,17z',
    affiliateLinks: { bookingCom: 'https://www.booking.com/hotel/ma/robinson-club-agadir.html' },
    address: 'Chemin des Dunes, Founty 2, P.O. Box 31312, Agadir 80000, Morocco',
    paymentMethods: ['credit_card', 'cash'],
    languagesSpoken: ['Arabic', 'French', 'English', 'German'],

    customStory: 'TUI\'s flagship Moroccan club resort (343 rooms across 8 blocks, 3 floors, 1 lift per block) built in whitewashed riad-inspired architecture next to the Royal Palace, offering WellFit wellness, Atlas Mountain views, and high-level sports.',
    neighborhoodOverview: 'Quiet southern Founty beachfront next to the Royal Palace (~18 min walk to Vacation Banque Populaire Center and ~3.8 km from La Grande Roue d\'Agadir).',
    hiddenFeesNotice: 'Local tourist tax of EUR 2.50 per person/night payable on arrival. WellFit spa massages, sauna, and wellness treatments carry extra charges.',
    pros: ['Heated main outdoor pool plus indoor WellFit spa pool & hammam', 'Top-tier sports: 6 tennis courts, 2 padel courts, Pilates & gym', '3 restaurants with standout live-cooking buffets & Café Maure'],
    cons: ['Entertainment and group fitness activities are German-focused', 'Large resort grounds require walking; 19:30 dinner opening gets crowded'],

    trustScores: {
      cleanliness: 9.0,
      safety: 9.3,
      staff: 9.4,
      value: 8.2,
      comfort: 9.0,
      location: 8.9
    },
    logistics: {
      checkIn: '15:00 - 23:59',
      checkOut: 'Before 11:00',
      luggageStorage: 'Free',
      parking: 'Free parking on site',
      airportTransfer: 'Paid shuttle available upon request (confirm rate directly)',
      contact: '+212528219494'
    },
    roomFeatures: ['balcony', 'garden-view', 'sea-view', 'pool-view', 'workspace'],
    roomTypes: [
      { name: 'Double Room', view: 'Garden or courtyard view', price: 245, beds: '1 Double or 2 Twin beds', size: '30 sqm', available: true },
      { name: 'Double Sea View Room', view: 'Atlantic Ocean view', price: 295, beds: '1 Double or 2 Twin beds', size: '32 sqm', available: true },
      { name: 'Standard Suite', view: 'Atlantic Ocean view', price: 420, beds: '2 Single beds + 1 Sofa bed', size: '105 sqm', available: true }
    ],
    neighborhoodDistances: [
      { label: 'Agadir Beach', distance: 'Direct', time: '1 min walk', icon: 'beach' },
      { label: 'La Grande Roue d\'Agadir', distance: '3.8km', time: '9 min drive', icon: 'landmark' },
      { label: 'Agadir Al-Massira Airport', distance: '25km', time: '32 min drive', icon: 'plane' }
    ],
    cancellationPolicy: 'Free cancellation options available up to 48h before check-in',
    childPolicy: 'Family-friendly; children\'s club, teen activities, and outdoor pools',
    officialWebsite: 'https://www.robinson.com',
    isWheelchairAccessible: true,

    reviewHighlights: {
      couples: 'Rooftop sundowners, Moroccan Café Maure, and quiet beach walks by the Royal Palace.',
      families: 'Spacious 105 sqm suites, multiple pools, and active sports clubs.'
    },
    coordinates: {
      lat: 30.3864,
      lng: -9.5992
    },
    tags: ['eco-certified', 'beachfront', 'heated-pool', 'sports', 'spa'],
    foodStyles: ['International Live-Cooking Buffet', 'Moroccan Restaurant & Café Maure', 'Beach Bar'],
    servesAlcohol: true,
    bestDishes: [
      'Live-Cooking Station Grills & Moroccan Tagines',
      'Continental & Healthy Breakfast Spread',
    ],
    reviewsData: { sources: [], reviews: [] },
    hasHeatedPool: true,
    hasAirportTransfer: true,
    acceptsCmiCard: null,
    has24hReception: true,
    hasWorkspace: true,
    dietaryOptions: ['halal', 'vegetarian', 'vegan'],
    coupleIdPolicy: 'check-directly',
  },
  {
    id: 'a-sleep-33',
    name: 'Allegro Agadir',
    type: 'hotel',
    neighborhood: 'Secteur Balnéaire',
    city: 'agadir',
    description: 'Green Key-certified 321-room 4-star Barceló Hotel Group resort along Boulevard du 20 Août, a 5-to-8-minute walk across the street from Agadir Beach. Features a warm/heated outdoor pool, kids\' pool, Mini Club (ages 4–12), tennis, beach volleyball, 2 restaurants, 3 bars, and standout guest Wi-Fi.',
    pricePerNight: 105,
    lifestyle: 'balanced',
    amenities: ['wifi', 'pool', 'heated-pool', 'ac', 'heating', 'restaurant', 'bar', 'breakfast', 'all-inclusive', 'kids-club', 'tennis', 'nightclub', 'parking', 'elevator', 'laundry', 'room-service', 'ensuite', '24h-reception', 'workspace', 'halal', 'vegetarian-friendly'],
    googleRating: 4.5,
    googleReviewCount: 6100,
    tripadvisorRating: 4.1,
    tripadvisorReviewCount: 5772,
    bookingRating: 3.8,
    bookingReviewCount: 1008,
    hotelguruRating: 4.1,
    hotelguruReviewCount: 5772,

    hasPool: true,
    hasBreakfast: true,
    hasAC: true,
    hasHeating: true,
    hasRooftop: false,
    hasEnsuite: true,
    hasRestaurant: true,
    hasBar: true,
    hasGym: false,
    hasElevator: true,
    hasLaundryService: true,
    hasRoomService: true,
    petFriendly: false,
    taxesIncluded: false,
    freeCancellation: true,
    kidsStayFree: true,

    nearMedina: false,
    nearBeach: true,
    locationFeel: 'ville-nouvelle',
    nearMosque: false,
    safetyLevel: 5,
    groupTypes: ['solo', 'couple', 'family', 'friends', 'business-friendly'],

    tip: 'Praised for its warm pool, strong Wi-Fi, and central walk-everywhere location; note ongoing water-park construction near some outer pool blocks and ask for a recently refreshed garden room.',
    vibeTags: ['4-Star', 'Barceló Group', 'Green Key Certified', 'Warm Pool', 'Central', '9.6 Wi-Fi'],
    locationSummary: 'Secteur Balnéaire, Boulevard du 20 Août',
    availabilityText: 'Available tonight',
    googleMapsUrl: 'https://www.google.com/maps/place/30.4131,-9.6005/@30.4131,-9.6005,17z',
    affiliateLinks: { bookingCom: 'https://www.booking.com/hotel/ma/allegro-agadir.html' },
    address: 'Boulevard du 20 Août, Agadir 80000, Morocco',
    paymentMethods: ['credit_card', 'cash'],
    languagesSpoken: ['Arabic', 'French', 'English', 'Spanish'],

    customStory: 'Operated by Spain\'s Barceló Hotel Group with Green Key sustainability certification, offering 321 balcony rooms, a 200-person theatre/event hall, and central access to Agadir\'s Corniche.',
    neighborhoodOverview: 'Central Secteur Balnéaire address minutes from Agadir Open Air Theatre, Museum of Amazigh Culture, Royal Tennis Club, and a 5-minute walk across the avenue to Agadir Beach.',
    hiddenFeesNotice: 'Local tourist tax payable on arrival; some specialty drinks and restaurants may incur surcharges.',
    pros: ['Strong Wi-Fi and warm/heated swimming pool', 'Warm, attentive Barceló staff and varied daily dinner buffet menus', '5-minute walk to Agadir Beach & boardwalk (30–40 min walk to Marina)'],
    cons: ['Some older ground-level rooms show damp/aging prior to full refurbishment', 'Not directly on the sand (public beach is just across Boulevard du 20 Août)'],

    trustScores: {
      cleanliness: 8.0,
      safety: 8.8,
      staff: 8.6,
      value: 8.4,
      comfort: 8.1,
      location: 9.0
    },
    logistics: {
      checkIn: '15:00 - 23:59',
      checkOut: 'Before 12:00',
      luggageStorage: 'Free',
      parking: 'Free self-parking on site',
      airportTransfer: 'Not available',
      contact: '+212528840233'
    },
    roomFeatures: ['balcony', 'pool-view', 'garden-view'],
    roomTypes: [
      { name: 'Superior Double / Twin Room', view: 'Garden or pool view with balcony', price: 105, beds: '1 Queen or 2 Twin beds', size: '24 sqm', available: true },
      { name: 'Deluxe Room', view: 'Pool view with terrace', price: 145, beds: '1 King or 2 Twin beds', size: '30 sqm', available: true }
    ],
    neighborhoodDistances: [
      { label: 'Agadir Beach', distance: '500m', time: '5 min walk', icon: 'beach' },
      { label: 'Amazigh Heritage Museum', distance: '700m', time: '9 min walk', icon: 'museum' },
      { label: 'Agadir Al-Massira Airport', distance: '20.5km', time: '25 min drive', icon: 'plane' }
    ],
    cancellationPolicy: 'Free cancellation options available depending on selected Barceló rate plan',
    childPolicy: 'Family-friendly; free Mini Club (ages 4–12) and dedicated children\'s pool',
    officialWebsite: 'https://www.barcelo.com',
    isWheelchairAccessible: true,

    reviewHighlights: {
      couples: 'Central boardwalk walks and lively evening theatre shows.',
      families: 'Mini Club (4–12), kids\' pool, and generous garden lawns.',
      nomad: 'Reliable high-speed Wi-Fi across the property.'
    },
    coordinates: {
      lat: 30.4131,
      lng: -9.6005
    },
    tags: ['family-favorite', 'heated-pool', 'all-inclusive', 'central'],
    foodStyles: ['International & Moroccan Buffet', 'Poolside Bar', '3 Bars/Lounges'],
    servesAlcohol: true,
    bestDishes: [
      'Rotating Daily Dinner Buffets',
      'Fresh Breakfast Buffet',
    ],
    reviewsData: { sources: [], reviews: [] },
    hasHeatedPool: true,
    hasAirportTransfer: false,
    acceptsCmiCard: null,
    has24hReception: true,
    hasWorkspace: true,
    dietaryOptions: ['halal', 'vegetarian'],
    coupleIdPolicy: 'check-directly',
  },
  {
    id: 'a-sleep-34',
    name: 'Caribbean Village Agador',
    type: 'hotel',
    neighborhood: 'Secteur Balnéaire',
    city: 'agadir',
    description: 'Budget-oriented 3-star village-style all-inclusive resort on Boulevard du 20 Août, roughly 300–600 m from Agadir Beach and its private beach section. Offers four outdoor pools, four tennis courts, gym, steam room/spa, daily animation, and kids\' club.',
    pricePerNight: 70,
    lifestyle: 'lean',
    amenities: ['wifi', 'pool', 'heated-pool', 'ac', 'heating', 'spa', 'restaurant', 'bar', 'gym', 'breakfast', 'all-inclusive', 'kids-club', 'private-beach', 'tennis', 'parking', 'laundry', 'ensuite', '24h-reception', 'halal', 'vegetarian-friendly'],
    googleRating: 3.4,
    googleReviewCount: 2131,
    tripadvisorRating: 3.1,
    tripadvisorReviewCount: 3272,
    bookingRating: 3.0,
    bookingReviewCount: 1691,
    hotelguruRating: 3.1,
    hotelguruReviewCount: 2131,

    hasPool: true,
    hasBreakfast: true,
    hasAC: true,
    hasHeating: true,
    hasRooftop: false,
    hasEnsuite: true,
    hasRestaurant: true,
    hasBar: true,
    hasGym: true,
    hasElevator: false,
    hasLaundryService: true,
    hasRoomService: false,
    petFriendly: false,
    taxesIncluded: false,
    freeCancellation: true,
    kidsStayFree: false,

    nearMedina: false,
    nearBeach: true,
    locationFeel: 'ville-nouvelle',
    nearMosque: false,
    safetyLevel: 4,
    groupTypes: ['solo', 'couple', 'family', 'friends', 'large-groups'],

    tip: 'Bring Moroccan Dirhams in cash—official hotel rules state cash-only on site for tourist taxes and incidentals (though Booking.com lists cards as accepted—verify before arrival).',
    vibeTags: ['3-Star', 'Budget All-Inclusive', 'Village Style', '4 Pools & 4 Tennis Courts', 'Cash-Only On-Site'],
    locationSummary: 'Secteur Balnéaire, Boulevard du 20 Août',
    availabilityText: 'Available tonight',
    googleMapsUrl: 'https://www.google.com/maps/place/30.4113,-9.5972/@30.4113,-9.5972,17z',
    affiliateLinks: { bookingCom: 'https://www.booking.com/hotel/ma/caribbean-village-agador.html' },
    address: 'Boulevard du 20 Août, Agadir 80000, Morocco',
    paymentMethods: ['cash'],
    languagesSpoken: ['Arabic', 'French', 'English'],

    customStory: 'Traditional Moroccan-village-style 3-star club sharing extensive 11-hectare gardens, four pools, and four tennis courts with sister property El Pueblo Tamlelt—even featuring resident camel "Cappuccino" on the grounds.',
    neighborhoodOverview: 'Central Boulevard du 20 Août location ~450 m from Casino Le Mirage, 550 m from Musée du Patrimoine Amazigh, and a 3–6 minute walk to the private beach area.',
    hiddenFeesNotice: 'Official hotel rules list cash-only on site for tourist tax and incidentals (Booking.com lists Visa/Mastercard/Maestro/Cash—confirm directly). In-room Wi-Fi, kettles, and fridges are absent or incur rental fees. Verify elevator access directly (guest review mentions a lift).',
    pros: ['Low budget all-inclusive pricing close to private beach loungers', '4 swimming pools, 4 tennis courts, gym & energetic animation team', 'Family rooms and kids\' club on expansive garden grounds'],
    cons: ['Dated rooms and recurring maintenance/hot-water/cleanliness complaints', 'Cash-only on-site rules and Wi-Fi mostly limited to communal areas'],

    trustScores: {
      cleanliness: 6.1,
      safety: 7.7,
      staff: 7.2,
      value: 7.5,
      comfort: 6.2,
      location: 8.6
    },
    logistics: {
      checkIn: '14:00 - 00:00',
      checkOut: '06:00 - 12:00',
      luggageStorage: 'Free',
      parking: 'Free parking nearby / on site',
      contact: '+212528841618'
    },
    roomFeatures: ['soundproof', 'balcony', 'garden-view', 'pool-view', 'sea-view'],
    roomTypes: [
      { name: 'Single / Double Standard Room', view: 'Garden or pool view', price: 70, beds: '1 Double or 2 Single beds', size: '18 sqm', available: true },
      { name: 'Triple / Family Room', view: 'Garden or pool view', price: 100, beds: '1 Single + 1 Bunk bed', size: '20–30 sqm', available: true }
    ],
    neighborhoodDistances: [
      { label: 'Agadir Beach', distance: '590m', time: '6 min walk', icon: 'beach' },
      { label: 'Casino Le Mirage', distance: '450m', time: '5 min walk', icon: 'entertainment' },
      { label: 'Agadir Al-Massira Airport', distance: '20km', time: '25 min drive', icon: 'plane' }
    ],
    cancellationPolicy: 'Free cancellation options available up to 24h–48h before check-in',
    childPolicy: 'Family-friendly; kids\' club, free cots (0–2 yrs), bunk-bed rooms, and pool table; balconies/terraces may require supervision',
    isWheelchairAccessible: false,

    reviewHighlights: {
      couples: 'Budget sun-and-pool base steps from Boulevard du 20 Août.',
      families: 'Multiple pools, daily animation, and kids\' club.'
    },
    coordinates: {
      lat: 30.4113,
      lng: -9.5972
    },
    tags: ['budget', 'all-inclusive', 'sports'],
    foodStyles: ['International Buffet', 'Snack Bar & Deli'],
    servesAlcohol: true,
    bestDishes: [
      'All-Inclusive Daily Buffets',
      'Poolside Snack Bar Bites',
    ],
    reviewsData: { sources: [], reviews: [] },
    hasHeatedPool: true,
    hasAirportTransfer: null,
    acceptsCmiCard: false,
    has24hReception: true,
    hasWorkspace: null,
    dietaryOptions: ['halal', 'vegetarian'],
    coupleIdPolicy: 'check-directly',
  },
  {
    id: 'a-sleep-35',
    name: 'Hôtel Club Al Moggar Garden Beach',
    type: 'hotel',
    neighborhood: 'Secteur Balnéaire',
    city: 'agadir',
    description: '404-room beachfront garden resort spanning 5 hectares on Boulevard Mohammed V near Agadir Marina. Historically offered private beach access, two outdoor pools, a 3-room hammam spa, fitness centre, and buffet dining—confirmed closed for extensive renovations from December 1, 2025 to August 28, 2027.',
    pricePerNight: 75,
    lifestyle: 'lean',
    amenities: ['wifi', 'pool', 'ac', 'heating', 'hammam', 'spa', 'beachfront', 'private-beach', 'restaurant', 'bar', 'gym', 'breakfast', 'kids-club', 'tennis', 'parking', 'laundry', 'room-service', 'ensuite', '24h-reception', 'halal', 'vegetarian-friendly'],
    googleRating: 3.7,
    googleReviewCount: 3521,
    tripadvisorRating: 3.1,
    tripadvisorReviewCount: 1771,
    bookingRating: 3.5,
    bookingReviewCount: 1112,
    hotelguruRating: 3.5,
    hotelguruReviewCount: 1771,

    hasPool: true,
    hasBreakfast: true,
    hasAC: true,
    hasHeating: true,
    hasRooftop: false,
    hasEnsuite: true,
    hasRestaurant: true,
    hasBar: true,
    hasGym: true,
    hasElevator: false,
    hasLaundryService: true,
    hasRoomService: true,
    petFriendly: false,
    taxesIncluded: false,
    freeCancellation: true,
    kidsStayFree: true,

    nearMedina: false,
    nearBeach: true,
    locationFeel: 'ville-nouvelle',
    nearMosque: false,
    safetyLevel: 4,
    groupTypes: ['solo', 'couple', 'family', 'friends', 'large-groups'],

    tip: 'IMPORTANT: Confirmed closed for major renovations from December 1, 2025 to August 28, 2027 (dates subject to change)—verify reopening status directly before planning a stay.',
    vibeTags: ['Temporarily Closed (Renovating)', 'Beachfront', '5-Hectare Gardens', 'Marina Proximity', 'Hammam Spa'],
    locationSummary: 'Secteur Balnéaire, Boulevard Mohammed V near Marina',
    availabilityText: 'Temporarily closed for renovations (Dec 1, 2025 – Aug 28, 2027)',
    googleMapsUrl: 'https://www.google.com/maps/place/30.4224,-9.6117/@30.4224,-9.6117,17z',
    affiliateLinks: { bookingCom: 'https://www.booking.com/searchresults.html?ss=H%C3%B4tel%20Club%20Al%20Moggar%20Garden%20Beach%2C%20Agadir%2C%20Morocco' },
    address: 'Boulevard Mohammed V, Secteur Balnéaire, Agadir 80000, Morocco',
    paymentMethods: ['credit_card', 'cash'],
    languagesSpoken: ['Arabic', 'French', 'English'],

    customStory: 'Long-standing 404-room northern beachfront resort set in 5 hectares of gardens between Boulevard Mohammed V and the Corniche, currently undergoing a multi-year closure/renovation cycle (Dec 2025 – Aug 2027).',
    neighborhoodOverview: 'Northern Secteur Balnéaire location ~5 minutes on foot from Agadir Beach, 600 m from Shems Casino, and ~12 minutes\' walk from Agadir Marina.',
    hiddenFeesNotice: 'Property confirmed closed Dec 1, 2025 – Aug 28, 2027. Standard mandatory local fees: €1.22 city tax/night (under 12 exempt); Dec 31 gala dinner €53.87/adult. Pets not allowed.',
    pros: ['Direct rear access to Agadir Beach & private sun-lounger section', 'Walking distance to Agadir Marina (12 min) and Shems Casino (600 m)', '5 hectares of gardens with 2 outdoor pools and hammam spa'],
    cons: ['Currently closed for renovations through August 2027 (verify before booking)', 'Historical reviews cite many stairs across sloped grounds and aging rooms prior to closure'],

    trustScores: {
      cleanliness: 6.8,
      safety: 8.2,
      staff: 7.4,
      value: 7.5,
      comfort: 6.9,
      location: 8.9
    },
    logistics: {
      checkIn: '14:00 - 23:59',
      checkOut: 'Before 12:00',
      luggageStorage: 'Free',
      parking: 'Free parking on site',
      contact: '+212528840119'
    },
    roomFeatures: ['balcony', 'sea-view', 'garden-view'],
    roomTypes: [
      { name: 'Double Garden View Room', view: 'Garden view with balcony', price: 75, beds: '1 Double or 2 Twin beds', size: '18 sqm', available: false },
      { name: 'Double Sea View Room', view: 'Atlantic Ocean view', price: 95, beds: '1 Double or 2 Twin beds', size: '20 sqm', available: false }
    ],
    neighborhoodDistances: [
      { label: 'Agadir Beach', distance: 'Direct', time: '5 min walk', icon: 'beach' },
      { label: 'Shems Casino', distance: '600m', time: '7 min walk', icon: 'entertainment' },
      { label: 'Agadir Marina', distance: '950m', time: '12 min walk', icon: 'marina' }
    ],
    cancellationPolicy: 'Closed for renovations Dec 1, 2025 – Aug 28, 2027 (dates subject to change)',
    childPolicy: 'Family-friendly with free cribs, kids\' pool, and children\'s club when open',
    isWheelchairAccessible: false,

    reviewHighlights: {
      couples: 'Historically valued for quick beach and Marina access (currently renovating through 2027).',
      families: 'Spacious 5-hectare gardens and two pool zones prior to its 2025–2027 renovation closure.'
    },
    coordinates: {
      lat: 30.4224,
      lng: -9.6117
    },
    tags: ['beachfront', 'renovating', 'marina-access'],
    foodStyles: ['International Buffet (Ocean & Garden View)', 'Poolside Snack Bar'],
    servesAlcohol: true,
    bestDishes: [
      'Buffet Breakfast, Lunch & Dinner',
    ],
    reviewsData: { sources: [], reviews: [] },
    hasHeatedPool: false,
    hasAirportTransfer: null,
    acceptsCmiCard: null,
    has24hReception: true,
    hasWorkspace: null,
    dietaryOptions: ['halal', 'vegetarian'],
    coupleIdPolicy: 'check-directly',
  },
  {
    id: 'a-sleep-36',
    name: 'El Pueblo Tamlelt',
    type: 'hotel',
    neighborhood: 'Secteur Balnéaire',
    city: 'agadir',
    description: 'Entry-level 3-star Moroccan-village resort on Boulevard du 20 Août, a 5-minute walk from Agadir Beach. Features four outdoor pools, tropical gardens, tennis, daily animation, and shared all-inclusive dining and leisure facilities with sister hotel Caribbean Village Agador.',
    pricePerNight: 60,
    lifestyle: 'lean',
    amenities: ['wifi', 'pool', 'heated-pool', 'ac', 'heating', 'spa', 'restaurant', 'bar', 'gym', 'breakfast', 'all-inclusive', 'kids-club', 'tennis', 'parking', 'laundry', 'room-service', 'ensuite', '24h-reception', 'halal', 'vegetarian-friendly'],
    googleRating: 2.7,
    googleReviewCount: 286,
    tripadvisorRating: 2.9,
    tripadvisorReviewCount: 1085,
    bookingRating: 3.0,
    bookingReviewCount: 1365,
    hotelguruRating: 2.9,
    hotelguruReviewCount: 1085,

    hasPool: true,
    hasBreakfast: true,
    hasAC: true,
    hasHeating: true,
    hasRooftop: false,
    hasEnsuite: true,
    hasRestaurant: true,
    hasBar: true,
    hasGym: true,
    hasElevator: false,
    hasLaundryService: true,
    hasRoomService: true,
    petFriendly: false,
    taxesIncluded: false,
    freeCancellation: true,
    kidsStayFree: false,

    nearMedina: false,
    nearBeach: true,
    locationFeel: 'ville-nouvelle',
    nearMosque: false,
    safetyLevel: 4,
    groupTypes: ['solo', 'couple', 'family', 'friends'],

    tip: 'Booked mainly for rock-bottom all-inclusive pricing under 5 minutes from the beach; inspect your room on arrival and ask the front desk to switch rooms if hot water or fixtures need attention. Alcohol-free rooms available on request.',
    vibeTags: ['3-Star', 'Budget All-Inclusive', 'Village Style', '4 Pools', 'Animation Team', 'Near Beach'],
    locationSummary: 'Secteur Balnéaire, Boulevard du 20 Août',
    availabilityText: 'Available tonight',
    googleMapsUrl: 'https://www.google.com/maps/place/30.4126,-9.5965/@30.4126,-9.5965,17z',
    affiliateLinks: { bookingCom: 'https://www.booking.com/hotel/ma/el-pueblo-tamlelt.html' },
    address: 'Boulevard du 20 Août, Agadir 80000, Morocco',
    paymentMethods: ['credit_card', 'cash'],
    languagesSpoken: ['Arabic', 'French', 'English'],

    customStory: 'Built in 1986 (~343–363 rooms), adjacent sister property to Caribbean Village Agador (license 80000HC0302) nestled in tropical Moroccan gardens 200–300 m from the beach and 500 m from central Agadir.',
    neighborhoodOverview: 'Central Boulevard du 20 Août setting less than 5 minutes on foot from Agadir Beach, surrounded by tourist shops, restaurants, and bars.',
    hiddenFeesNotice: 'In-room safes incur a rental fee; local tourist tax payable on arrival. Verify elevator access directly (some OTAs list a lift) and confirm live TripAdvisor score (Lastminute displays 2.5).',
    pros: ['Very low all-inclusive price point under 5 minutes from Agadir Beach', '4 outdoor pools, tennis, and upbeat animation team', 'Staff generally willing to switch rooms on request'],
    cons: ['6.0/10 Booking.com rating citing dated rooms, plumbing/hot-water issues, and inconsistent housekeeping', 'Mixed food quality and basic buffet variety'],

    trustScores: {
      cleanliness: 6.6,
      safety: 7.7,
      staff: 7.4,
      value: 7.6,
      comfort: 6.4,
      location: 8.6
    },
    logistics: {
      checkIn: '14:00 - 00:00',
      checkOut: 'Before 12:00',
      luggageStorage: 'Free',
      parking: 'Free parking on site',
      contact: '+212528841618'
    },
    roomFeatures: ['balcony', 'garden-view', 'pool-view'],
    roomTypes: [
      { name: 'Standard Double / Twin Room', view: 'Garden view with balcony/terrace', price: 60, beds: '2 Single beds', size: '18–23 sqm', available: true },
      { name: 'Family Room', view: 'Garden or pool view', price: 85, beds: '3 Single beds or Bunk bed', size: '25–32 sqm', available: true }
    ],
    neighborhoodDistances: [
      { label: 'Agadir Beach', distance: '250m', time: '4 min walk', icon: 'beach' },
      { label: 'Agadir City Centre', distance: '500m', time: '7 min walk', icon: 'city' },
      { label: 'Agadir Al-Massira Airport', distance: '24km', time: '28 min drive', icon: 'plane' }
    ],
    cancellationPolicy: 'Free cancellation options available depending on selected rate',
    childPolicy: 'Family-friendly entertainment and multi-bed rooms available',
    officialWebsite: 'https://www.elpueblotamlelt.com',
    isWheelchairAccessible: false,

    reviewHighlights: {
      solo: 'Budget-friendly base close to the beach with friendly entertainers.',
      families: 'Four outdoor pools and energetic daytime/evening animation.'
    },
    coordinates: {
      lat: 30.4126,
      lng: -9.5965
    },
    tags: ['budget', 'all-inclusive', 'heated-pool'],
    foodStyles: ['International Buffet', 'Snack Kitchen & Bar'],
    servesAlcohol: true,
    bestDishes: [
      'All-Inclusive Buffet Meals',
    ],
    reviewsData: { sources: [], reviews: [] },
    hasHeatedPool: true,
    hasAirportTransfer: null,
    acceptsCmiCard: null,
    has24hReception: true,
    hasWorkspace: null,
    dietaryOptions: ['halal', 'vegetarian'],
    coupleIdPolicy: 'check-directly',
  },
  {
    id: 'a-sleep-37',
    name: 'Bianca Beach Family & Resort',
    type: 'hotel',
    neighborhood: 'Marina Agadir',
    city: 'agadir',
    description: '4-star waterfront apart-resort directly on the quay of Agadir Marina with a private beach 150 m away. Features spacious two-bathroom apartments with balconies, microwaves, dishwashers, and kitchenettes across 3-to-4-story blocks, plus an indoor pool, gym, sauna, beach bar, poolside bar, Le Navy food court, and SKY LOUNGE.',
    pricePerNight: 115,
    lifestyle: 'balanced',
    amenities: ['wifi', 'pool', 'heated-pool', 'indoor-pool', 'sauna', 'ac', 'heating', 'spa', 'beachfront', 'private-beach', 'restaurant', 'bar', 'gym', 'breakfast', 'kitchenette', 'parking', 'ensuite', '24h-reception', 'halal', 'vegetarian-friendly'],
    googleRating: 4.2,
    googleReviewCount: 177,
    tripadvisorRating: 3.7,
    tripadvisorReviewCount: 90,
    bookingRating: 3.5,
    bookingReviewCount: 157,
    hotelguruRating: 3.7,
    hotelguruReviewCount: 90,

    hasPool: true,
    hasBreakfast: true,
    hasAC: true,
    hasHeating: true,
    hasRooftop: false,
    hasEnsuite: true,
    hasRestaurant: true,
    hasBar: true,
    hasGym: true,
    hasElevator: false,
    hasLaundryService: false,
    hasRoomService: false,
    petFriendly: false,
    taxesIncluded: false,
    freeCancellation: true,
    kidsStayFree: false,

    nearMedina: false,
    nearBeach: true,
    locationFeel: 'ville-nouvelle',
    nearMosque: false,
    safetyLevel: 5,
    groupTypes: ['couple', 'family', 'friends', 'large-groups'],

    tip: 'Apartments sit in separate 3-to-4-story marina blocks with NO lifts/elevators and no kettles/irons in units (kitchenettes do have microwaves and dishwashers)—request a ground-floor unit if mobility or strollers matter.',
    vibeTags: ['4-Star', 'Marina Quay', 'Family Apartments', 'Kitchenette', 'Indoor Pool', 'Private Beach'],
    locationSummary: 'Marina Agadir, Quai Est waterfront',
    availabilityText: 'Available tonight',
    googleMapsUrl: 'https://www.google.com/maps/place/30.4240,-9.6183/@30.4240,-9.6183,17z',
    affiliateLinks: { bookingCom: 'https://www.booking.com/searchresults.html?ss=Bianca%20Beach%20Family%20%26%20Resort%2C%20Agadir%2C%20Morocco' },
    address: 'La Marina d\'Agadir, Quai Est et Ouest, Agadir 80000, Morocco',
    paymentMethods: ['credit_card', 'cash'],
    languagesSpoken: ['Arabic', 'French', 'English'],

    customStory: 'Apartment-resort built right along the Agadir Marina promenade, offering dual-balcony suites looking out over both the yacht harbor and the Atlantic beach with a mini-supermarket just around the corner.',
    neighborhoodOverview: 'On the tranquil Marina Agadir quay, 150 m from the sandy beach, 3 km from Museum of Amazigh Culture, and surrounded by waterfront cafés and boutiques.',
    hiddenFeesNotice: 'Local tourist tax payable at check-in; parking included though Marina spaces are limited. Confirm directly whether sister aquapark day passes (Dunes d\'Or / Amadil) are still active.',
    pros: ['Unbeatable Marina Agadir & beachside promenade location (150 m to sand)', 'Two bathrooms per apartment (1 bath, 1 shower) plus kitchenette & dishwasher', 'Indoor swimming pool, sauna, gym, beach bar & 24h reception'],
    cons: ['No elevators in the 3–4 story marina blocks', 'Patchy Wi-Fi in distant apartments and missing small items like kettles/irons'],

    trustScores: {
      cleanliness: 7.4,
      safety: 8.6,
      staff: 7.5,
      value: 7.6,
      comfort: 7.8,
      location: 9.0
    },
    logistics: {
      checkIn: '14:00 - 23:59',
      checkOut: 'Before 12:00',
      luggageStorage: 'Free',
      parking: 'Parking included (Marina spaces are limited)',
      contact: '+212529900900'
    },
    roomFeatures: ['balcony', 'sea-view'],
    roomTypes: [
      { name: 'Standard Double Suite', view: 'Marina or promenade view', price: 115, beds: '1 Queen bed + dining area', size: '55 sqm', available: true },
      { name: 'Family Junior Suite', view: 'Ocean and Marina view', price: 165, beds: '1 Queen + 2 Twin beds (2 bathrooms)', size: '75 sqm', available: true }
    ],
    neighborhoodDistances: [
      { label: 'Agadir Marina', distance: 'Direct', time: '1 min walk', icon: 'marina' },
      { label: 'Agadir Beach', distance: '150m', time: '2 min walk', icon: 'beach' },
      { label: 'Agadir Al-Massira Airport', distance: '28km', time: '30 min drive', icon: 'plane' }
    ],
    cancellationPolicy: 'Free cancellation options available up to 24h–48h before check-in',
    childPolicy: 'Family-friendly multi-room apartments',
    isWheelchairAccessible: false,

    reviewHighlights: {
      couples: 'Dual balconies overlooking the yacht marina on one side and Agadir Beach on the other.',
      families: 'Two bathrooms, full kitchenettes, and a mini-supermarket steps away.'
    },
    coordinates: {
      lat: 30.4240,
      lng: -9.6183
    },
    tags: ['marina', 'family-favorite', 'beachfront', 'apartments'],
    foodStyles: ['International (Le Navy Food Court & SKY LOUNGE)', 'Beach & Poolside Bars'],
    servesAlcohol: true,
    bestDishes: [
      'Beachfront Brunch & Lunch',
      'International Dinner Selection',
    ],
    reviewsData: { sources: [], reviews: [] },
    hasHeatedPool: true,
    hasAirportTransfer: null,
    acceptsCmiCard: null,
    has24hReception: true,
    hasWorkspace: null,
    dietaryOptions: ['halal', 'vegetarian'],
    coupleIdPolicy: 'check-directly',
  },
  {
    id: 'a-sleep-38',
    name: 'Royal Mirage Agadir',
    type: 'hotel',
    neighborhood: 'Secteur Balnéaire',
    city: 'agadir',
    description: '4-star contemporary complex (148 rooms & 4 junior suites) across the street from Agadir Beach (280 m) and 1 minute from Shems Casino on Boulevard Mohammed V. Features an all-year outdoor pool, children\'s pool, memory-foam beds with private balconies, spa with sauna & steam room, Beldi Fusion Kitchen & buffet dining, and free valet parking.',
    pricePerNight: 75,
    lifestyle: 'balanced',
    amenities: ['wifi', 'pool', 'ac', 'heating', 'sauna', 'spa', 'restaurant', 'bar', 'gym', 'breakfast', 'all-inclusive', 'parking', 'elevator', 'laundry', 'room-service', 'ensuite', '24h-reception', 'workspace', 'halal', 'vegetarian-friendly'],
    googleRating: 3.6,
    googleReviewCount: 1642,
    tripadvisorRating: 4.0,
    tripadvisorReviewCount: 2482,
    bookingRating: 3.7,
    bookingReviewCount: 696,
    hotelguruRating: 3.7,
    hotelguruReviewCount: 1600,

    hasPool: true,
    hasBreakfast: true,
    hasAC: true,
    hasHeating: true,
    hasRooftop: false,
    hasEnsuite: true,
    hasRestaurant: true,
    hasBar: true,
    hasGym: true,
    hasElevator: true,
    hasLaundryService: true,
    hasRoomService: true,
    petFriendly: false,
    taxesIncluded: false,
    freeCancellation: true,
    kidsStayFree: true,

    nearMedina: false,
    nearBeach: true,
    locationFeel: 'ville-nouvelle',
    nearMosque: false,
    safetyLevel: 4,
    groupTypes: ['couple', 'family', 'friends', 'business-friendly'],

    tip: 'Ask for an upper-floor Executive Sea View room facing away from Boulevard Mohammed V to minimize weekend road/club noise, and drop by Beldi Fusion Kitchen on site (open 07:00–01:00).',
    vibeTags: ['4-Star', 'Central Seafront', 'All-Inclusive Option', 'Free Parking', 'Near Shems Casino'],
    locationSummary: 'Secteur Balnéaire, Boulevard Mohammed V',
    availabilityText: 'Available tonight',
    googleMapsUrl: 'https://www.google.com/maps/place/30.41935,-9.60394/@30.41935,-9.60394,17z',
    affiliateLinks: { bookingCom: 'https://www.booking.com/hotel/ma/royal-mirage-agadir.html' },
    address: 'Boulevard Mohammed V, BP 339, Agadir 80000, Morocco',
    paymentMethods: ['credit_card', 'cash'],
    languagesSpoken: ['Arabic', 'French', 'English'],

    customStory: 'Long-standing 148-room (+ 4 junior suites) seafront complex under Royal Mirage International overlooking Agadir Bay and the Kasbah hillside, pairing value all-inclusive stays with easy walking access to the beach and Corniche.',
    neighborhoodOverview: 'Central Secteur Balnéaire right across from the beach promenade, 1 minute from Shems Casino, 2.2 km from Agadir Oufella Kasbah, and 2.4 km from Souk El Had.',
    hiddenFeesNotice: 'Local tourist tax payable on arrival; Moroccan couples must present a marriage certificate at check-in. Christmas & NYE gala dinners included for applicable stay dates.',
    pros: ['Great central location (8.5/10) across from Agadir Beach & Shems Casino', 'Free breakfast, free valet parking, and all-year outdoor pool', 'Memory-foam beds, private balconies & Beldi Fusion Kitchen on site'],
    cons: ['Single-glazed windows let in weekend road & club noise on street-facing rooms', 'Cleanliness (6.6/10 on Expedia) and reception consistency draw mixed reviews'],

    trustScores: {
      cleanliness: 6.6,
      safety: 8.1,
      staff: 7.4,
      value: 7.4,
      comfort: 7.1,
      location: 8.5
    },
    logistics: {
      checkIn: '15:00 - 23:30',
      checkOut: 'Before 12:00',
      luggageStorage: 'Free',
      parking: 'Free valet & on-site parking (limited spots)',
      contact: '+212528843232'
    },
    roomFeatures: ['balcony', 'sea-view', 'pool-view', 'workspace'],
    roomTypes: [
      { name: 'Double / Twin Deluxe Room', view: 'Garden or city view with balcony', price: 75, beds: '1 Double or 2 Twin beds', size: '24 sqm', available: true },
      { name: 'Executive Pool View Room', view: 'Pool & city view', price: 90, beds: '2 Twin beds', size: '31 sqm', available: true },
      { name: 'Executive Sea View Room', view: 'Atlantic Ocean & Kasbah view', price: 105, beds: '1 Double bed', size: '31 sqm', available: true }
    ],
    neighborhoodDistances: [
      { label: 'Agadir Beach', distance: '280m', time: '4 min walk', icon: 'beach' },
      { label: 'Shems Casino', distance: '100m', time: '1 min walk', icon: 'entertainment' },
      { label: 'Souk El Had', distance: '2.4km', time: '7 min drive', icon: 'market' }
    ],
    cancellationPolicy: 'Free cancellation options available up to 24h before check-in',
    childPolicy: 'Children welcome; dedicated children\'s pool and babysitting services',
    officialWebsite: 'https://www.royalmirageinternational.com',
    isWheelchairAccessible: true,

    reviewHighlights: {
      couples: 'Nightlife proximity and bay views from executive sea-view balconies.',
      families: 'All-year outdoor pool, children\'s pool, and quick stroll to the sand.'
    },
    coordinates: {
      lat: 30.41935,
      lng: -9.60394
    },
    tags: ['central', 'sea-view', 'all-inclusive'],
    foodStyles: ['Moroccan (Beldi Fusion Kitchen)', 'International Buffet', 'Pool & Lounge Bars'],
    servesAlcohol: true,
    bestDishes: [
      'Moroccan Classics at Beldi Fusion Kitchen (07:00–01:00)',
      'Complimentary Buffet Breakfast',
    ],
    reviewsData: { sources: [], reviews: [] },
    hasHeatedPool: null,
    hasAirportTransfer: null,
    acceptsCmiCard: null,
    has24hReception: true,
    hasWorkspace: true,
    dietaryOptions: ['halal', 'vegetarian'],
    coupleIdPolicy: 'marriage-cert-for-moroccans',
  },
  {
    id: 'a-sleep-39',
    name: 'Ocean Atlantic View',
    type: 'apartment',
    neighborhood: 'Founty (Baie des Palmiers)',
    city: 'agadir',
    description: 'Top-rated 43-apartment boutique aparthotel (formerly Bo Hotel) in Sonaba/Founty, a 5-to-8-minute walk from Agadir Beach. Offers expansive 55–75 sqm studios and two-bedroom suites with Egyptian cotton sheets, full kitchens, outdoor & indoor plunge pools (unheated in winter), Turkish hammam, sauna, gym, and OH MY BUN terrace dining.',
    pricePerNight: 105,
    lifestyle: 'balanced',
    amenities: ['wifi', 'pool', 'indoor-pool', 'hammam', 'sauna', 'spa', 'ac', 'heating', 'restaurant', 'gym', 'breakfast', 'kitchenette', 'parking', 'elevator', 'laundry', 'room-service', 'ensuite', 'airport-transfer', '24h-reception', 'workspace', 'halal', 'vegetarian-friendly'],
    googleRating: 4.4,
    googleReviewCount: 387,
    tripadvisorRating: 3.7,
    tripadvisorReviewCount: 141,
    bookingRating: 4.5,
    bookingReviewCount: 1897,
    hotelguruRating: 4.3,
    hotelguruReviewCount: 387,

    hasPool: true,
    hasBreakfast: true,
    hasAC: true,
    hasHeating: true,
    hasRooftop: false,
    hasEnsuite: true,
    hasRestaurant: true,
    hasBar: false,
    hasGym: true,
    hasElevator: true,
    hasLaundryService: true,
    hasRoomService: true,
    petFriendly: false,
    taxesIncluded: false,
    freeCancellation: true,
    kidsStayFree: true,

    nearMedina: false,
    nearBeach: true,
    locationFeel: 'ville-nouvelle',
    nearMosque: false,
    safetyLevel: 5,
    groupTypes: ['solo', 'couple', 'family', 'friends', 'business-friendly'],

    tip: 'Earns 9.0/10 across ~1,897 Booking.com reviews—avoid basement (-1) units by requesting a renovated upper-floor studio or suite with a large terrace. Pools are unheated in winter, and no alcohol is served on site.',
    vibeTags: ['Boutique Aparthotel', '9.0/10 Booking Score', '55–75 sqm Suites', 'Alcohol-Free', 'Hammam & Sauna'],
    locationSummary: 'Founty (Baie des Palmiers), Sonaba',
    availabilityText: 'Available tonight',
    googleMapsUrl: 'https://www.google.com/maps/place/30.39689,-9.59383/@30.39689,-9.59383,17z',
    affiliateLinks: { bookingCom: 'https://www.booking.com/hotel/ma/bo.html' },
    address: 'Secteur F, Sonaba, Founty, Agadir 80010, Morocco',
    paymentMethods: ['credit_card', 'cash'],
    languagesSpoken: ['Arabic', 'French', 'English'],

    customStory: 'Rebranded from Bo Hotel into Ocean Atlantic View, this 5-floor, 43-apartment residence pairs Egyptian cotton bedding, full gas/microwave kitchens, and standout reception hospitality with all-halal dining.',
    neighborhoodOverview: 'Quiet Sonaba pocket of Founty roughly 500–600 m (5–8 min walk) from Agadir Beach, 1.1 km from Casino Le Mirage, and 2.3–3 km from Souk El Had.',
    hiddenFeesNotice: 'City tax of 13.20 MAD per person/night (exempt under 12); optional breakfast ~50 MAD adult / ~25 MAD child; rollaway bed 150 MAD/day. Strictly alcohol-free; burkini swimwear allowed; credit card or cash incidental deposit required (min age 18). Verify spa/hammam operational status directly (some sites omit on-site spa).',
    pros: ['9.0/10 Wonderful rating across ~1,897 Booking.com reviews', 'Huge 55–75 sqm studios & apartments with full kitchens (fridge, microwave, cooker)', 'All-halal kitchen, Turkish hammam/sauna (verify status), gym & OH MY BUN terrace dining'],
    cons: ['Pools are NOT heated during winter season', 'Some lower-level (-1) rooms remain less renovated than upper floors', 'Alcohol-free property with a compact pool area'],

    trustScores: {
      cleanliness: 8.6,
      safety: 9.0,
      staff: 9.2,
      value: 8.6,
      comfort: 8.8,
      location: 8.5
    },
    logistics: {
      checkIn: '14:00 - 03:00',
      checkOut: 'Before 12:00',
      luggageStorage: 'Free',
      parking: 'Free on-site self-parking',
      airportTransfer: 'Paid 24h shuttle available (270 MAD one-way per vehicle)',
      contact: '+212528292401'
    },
    roomFeatures: ['balcony', 'sea-view', 'pool-view', 'workspace'],
    roomTypes: [
      { name: 'Deluxe Studio', view: 'City, pool or sea view with balcony', price: 97, beds: '1 King bed', size: '55 sqm', available: true },
      { name: 'Pool View / Deluxe Apartment', view: 'Pool, sea or city view with terrace', price: 135, beds: '1 King or 2 Single beds + Living room', size: '75 sqm', available: true }
    ],
    neighborhoodDistances: [
      { label: 'Agadir Beach', distance: '550m', time: '7 min walk', icon: 'beach' },
      { label: 'Souk El Had', distance: '2.5km', time: '7 min drive', icon: 'market' },
      { label: 'Agadir Al-Massira Airport', distance: '19km', time: '25 min drive', icon: 'plane' }
    ],
    cancellationPolicy: 'Free cancellation options available up to 24h–48h before check-in',
    childPolicy: 'Family-friendly apartments sleeping 4–6; babysitting available',
    officialWebsite: 'https://oceanatlanticview.ma',
    isWheelchairAccessible: true,

    reviewHighlights: {
      couples: 'Egyptian cotton linens, spacious balconies, and quiet Founty setting.',
      families: '75 sqm full-kitchen apartments sleeping 4+ guests comfortably.',
      nomad: 'Free wired & wireless in-room internet plus computer workstation.'
    },
    coordinates: {
      lat: 30.39689,
      lng: -9.59383
    },
    tags: ['aparthotel', 'kitchenette', 'renovated', 'beach-walk'],
    foodStyles: ['OH MY BUN Terrace Burgers & Quick Bites', 'Coffee Shop / Café'],
    servesAlcohol: false,
    bestDishes: [
      'Terrace Burgers & Quick Bites (OH MY BUN)',
      'Morning Café Breakfast & Coffee',
    ],
    reviewsData: { sources: [], reviews: [] },
    hasHeatedPool: false,
    hasAirportTransfer: true,
    acceptsCmiCard: null,
    has24hReception: true,
    hasWorkspace: true,
    dietaryOptions: ['halal', 'vegetarian'],
    coupleIdPolicy: 'check-directly',
  },
  {
    id: 'a-sleep-40',
    name: 'Atlantic Palm Beach',
    type: 'apartment',
    neighborhood: 'Founty (Baie des Palmiers)',
    city: 'agadir',
    description: '105-suite 4-star apart-hotel in Founty\'s quiet Zone Touristique, roughly a 10-to-11-minute walk from Agadir Beach. Offers spacious self-catering suites for 1 to 6 guests with kitchenettes and terraces, an outdoor pool, children\'s pool, Palm Beach restaurant, mini-market, and conference room.',
    pricePerNight: 70,
    lifestyle: 'lean',
    amenities: ['wifi', 'pool', 'ac', 'heating', 'restaurant', 'breakfast', 'kitchenette', 'parking', 'elevator', 'laundry', 'ensuite', 'airport-transfer', '24h-reception', 'halal', 'vegetarian-friendly'],
    googleRating: 3.9,
    googleReviewCount: 912,
    tripadvisorRating: 4.0,
    tripadvisorReviewCount: 226,
    bookingRating: 3.8,
    bookingReviewCount: 1657,
    hotelguruRating: 3.9,
    hotelguruReviewCount: 912,

    hasPool: true,
    hasBreakfast: true,
    hasAC: true,
    hasHeating: true,
    hasRooftop: false,
    hasEnsuite: true,
    hasRestaurant: true,
    hasBar: false,
    hasGym: false,
    hasElevator: true,
    hasLaundryService: true,
    hasRoomService: false,
    petFriendly: false,
    taxesIncluded: false,
    freeCancellation: true,
    kidsStayFree: true,

    nearMedina: false,
    nearBeach: true,
    locationFeel: 'ville-nouvelle',
    nearMosque: false,
    safetyLevel: 5,
    groupTypes: ['couple', 'family', 'friends', 'large-groups', 'business-friendly'],

    tip: 'Great value for 4–6 person family suites with a mini-market on site; check-in can be strictly enforced at 15:00 on some bookings, and verify spa/hammam reopening directly (recent guests reported booking treatments on arrival).',
    vibeTags: ['4-Star Aparthotel', '105 Suites', 'Sleeps Up to 6', 'Kitchenette', 'Founty', 'Quiet Hours'],
    locationSummary: 'Founty (Baie des Palmiers), Zone Touristique',
    availabilityText: 'Available tonight',
    googleMapsUrl: 'https://www.google.com/maps/place/30.40173,-9.59119/@30.40173,-9.59119,17z',
    affiliateLinks: { bookingCom: 'https://www.booking.com/hotel/ma/atlantic-palms-beach.html' },
    address: 'City Founty A1, Secteur A, Zone Touristique, Agadir 80000, Morocco',
    paymentMethods: ['credit_card', 'cash'],
    languagesSpoken: ['Arabic', 'French', 'English'],

    customStory: 'Independent 105-suite apart-hotel (license 80000RH0012) designed for families and longer stays in Founty, enforcing quiet hours (23:00–08:00) and offering an on-site mini-market and Palm Beach restaurant.',
    neighborhoodOverview: 'Peaceful Founty residential-tourist zone ~10–11 minutes on foot from Agadir Beach, 4 km from La Médina d\'Agadir, and 6–7 km from Golf Les Dunes and Golf du Soleil.',
    hiddenFeesNotice: 'Spa/fitness area historically listed under construction—confirm reopening directly before booking. In-room safety deposit box and breakfast buffet (07:30–10:30) carry extra charges on room-only bookings. Quiet hours 23:00–08:00; pets not allowed.',
    pros: ['Spacious suites accommodating up to 6 guests with kitchenettes & terraces', 'Friendly, helpful 24h staff and well-rated breakfast buffet', 'Quiet Founty location enforcing 23:00–08:00 quiet hours'],
    cons: ['Outdoor pool is unheated and smaller than photos suggest', 'Gym/spa status inconsistent—verify directly; ~10 min walk to beach'],

    trustScores: {
      cleanliness: 7.9,
      safety: 8.8,
      staff: 8.3,
      value: 8.1,
      comfort: 8.2,
      location: 8.3
    },
    logistics: {
      checkIn: '15:00 - 23:59',
      checkOut: 'Before 12:00',
      luggageStorage: 'Free',
      parking: 'Free parking / street parking nearby',
      airportTransfer: 'Paid 24h round-trip shuttle available upon request',
      contact: '+212528235303'
    },
    roomFeatures: ['balcony', 'pool-view', 'sea-view'],
    roomTypes: [
      { name: 'Junior Suite', view: 'Pool, sea or boulevard view with terrace', price: 70, beds: '1 Double or 2 Twin beds + Sofa bed', size: '42 sqm', available: true },
      { name: 'Superior Family Suite', view: 'Pool or hillside view with balcony', price: 115, beds: '2 Bedrooms + Living room (sleeps up to 6)', size: '75 sqm', available: true }
    ],
    neighborhoodDistances: [
      { label: 'Agadir Beach', distance: '850m', time: '11 min walk', icon: 'beach' },
      { label: 'La Médina d\'Agadir', distance: '4.0km', time: '9 min drive', icon: 'landmark' },
      { label: 'Agadir Al-Massira Airport', distance: '19km', time: '24 min drive', icon: 'plane' }
    ],
    cancellationPolicy: 'Free cancellation options available up to 24h before check-in',
    childPolicy: 'Family-friendly; children\'s pool and suites for up to 6 guests; bachelor(ette) parties not permitted',
    officialWebsite: 'https://atlanticpalmbeach.com',
    isWheelchairAccessible: true,

    reviewHighlights: {
      couples: 'Peaceful quiet-hours policy (23:00–08:00) and private terrace.',
      families: 'Multi-bedroom self-catering suites with mini-market convenience.'
    },
    coordinates: {
      lat: 30.40173,
      lng: -9.59119
    },
    tags: ['aparthotel', 'family-favorite', 'kitchenette', 'value'],
    foodStyles: ['Affordable À La Carte (Palm Beach Restaurant)', 'Breakfast Buffet (07:30–10:30)', 'Café'],
    servesAlcohol: false,
    bestDishes: [
      'Morning Breakfast Buffet',
      'Moroccan À La Carte Mains',
    ],
    reviewsData: { sources: [], reviews: [] },
    hasHeatedPool: false,
    hasAirportTransfer: true,
    acceptsCmiCard: null,
    has24hReception: true,
    hasWorkspace: null,
    dietaryOptions: ['halal', 'vegetarian'],
    coupleIdPolicy: 'check-directly',
  },
  {
    id: 'a-sleep-41',
    name: 'Oasis Hotel & Spa',
    type: 'hotel',
    neighborhood: 'Secteur Balnéaire',
    city: 'agadir',
    description: 'Recently refreshed 152-room 4-star hotel on Rue Granada at Boulevard Mohammed V, just 200 m (5–8 minutes\' walk) from Agadir Beach and 10 minutes from the Marina and Valley of the Birds. Features an outdoor pool, children\'s pool, full-service spa, fitness centre, coffee shop/café, and garden terrace.',
    pricePerNight: 60,
    lifestyle: 'lean',
    amenities: ['wifi', 'pool', 'ac', 'heating', 'spa', 'restaurant', 'bar', 'gym', 'breakfast', 'parking', 'laundry', 'ensuite', '24h-reception', 'workspace', 'halal', 'vegetarian-friendly'],
    googleRating: 3.5,
    googleReviewCount: 1900,
    tripadvisorRating: 3.2,
    tripadvisorReviewCount: 997,
    bookingRating: 3.8,
    bookingReviewCount: 614,
    hotelguruRating: 3.6,
    hotelguruReviewCount: 997,

    hasPool: true,
    hasBreakfast: true,
    hasAC: true,
    hasHeating: true,
    hasRooftop: false,
    hasEnsuite: true,
    hasRestaurant: true,
    hasBar: true,
    hasGym: true,
    hasElevator: false,
    hasLaundryService: true,
    hasRoomService: false,
    petFriendly: false,
    taxesIncluded: false,
    freeCancellation: true,
    kidsStayFree: true,

    nearMedina: false,
    nearBeach: true,
    locationFeel: 'ville-nouvelle',
    nearMosque: false,
    safetyLevel: 4,
    groupTypes: ['solo', 'couple', 'family', 'friends', 'business-friendly'],

    tip: 'Chosen for its unbeatable 200 m stroll to Agadir Beach and 11-minute walk to the Marina—note confirmed card-only payment on site (no cash) and NO lifts/elevators; street-facing rooms pick up nightlife noise.',
    vibeTags: ['200m to Beach', '4-Star Value', 'Recently Refreshed', 'Marina Walk', 'Full-Service Spa'],
    locationSummary: 'Secteur Balnéaire, Rue Granada & Blvd Mohammed V',
    availabilityText: 'Available tonight',
    googleMapsUrl: 'https://www.google.com/maps/place/30.42286,-9.60691/@30.42286,-9.60691,17z',
    affiliateLinks: { bookingCom: 'https://www.booking.com/hotel/ma/oasis.html' },
    address: 'Rue Granada, Angle Boulevard Mohammed V, Agadir 80010, Morocco',
    paymentMethods: ['credit_card'],
    languagesSpoken: ['Arabic', 'French', 'English'],

    customStory: 'Formerly Tulip Inn Oasis Agadir, this classic 152-room central beach hotel features a palm-lined courtyard pool, renovated public lounges, and one of the closest value addresses to the northern Corniche.',
    neighborhoodOverview: 'Northern Secteur Balnéaire corner ~200 m from Agadir Beach, 7 minutes\' walk to Shems Casino, 8 minutes to Valley of the Birds, and 11 minutes to Agadir Marina.',
    hiddenFeesNotice: 'City tax of 9.90 MAD per person/night (exempt under 12); optional continental breakfast ~48 MAD adult / ~24 MAD child. Card-only policy (Visa/Mastercard—cash NOT accepted) and no elevators confirmed.',
    pros: ['4.5/5 location score—200 m from the beach and 11 min walk to Marina', 'Helpful staff, outdoor pool, children\'s pool, fitness centre & full spa', 'Free self-parking and balconies with sea or pool views'],
    cons: ['Some rooms suffer from A/C or plumbing issues, dated fittings, and nearby nightlife noise', 'No elevators; card-only on-site payment'],

    trustScores: {
      cleanliness: 7.2,
      safety: 8.1,
      staff: 7.4,
      value: 7.7,
      comfort: 7.1,
      location: 8.9
    },
    logistics: {
      checkIn: '14:00 - 23:59',
      checkOut: 'Before 12:00',
      luggageStorage: 'Free',
      parking: 'Free accessible self-parking on site',
      contact: '+212528843313'
    },
    roomFeatures: ['balcony', 'pool-view', 'sea-view', 'workspace'],
    roomTypes: [
      { name: 'Standard Double / Twin Room', view: 'Garden, street or pool view with balcony', price: 60, beds: '1 King or 2 Twin beds', size: '20 sqm', available: true },
      { name: 'Sea View / Junior Suite', view: 'Partial Atlantic Ocean or pool view', price: 85, beds: '1 King bed', size: '25 sqm', available: true }
    ],
    neighborhoodDistances: [
      { label: 'Agadir Beach', distance: '200m', time: '5 min walk', icon: 'beach' },
      { label: 'Vallée des Oiseaux', distance: '700m', time: '8 min walk', icon: 'park' },
      { label: 'Agadir Marina', distance: '950m', time: '11 min walk', icon: 'marina' }
    ],
    cancellationPolicy: 'Free cancellation options available up to 24h before check-in',
    childPolicy: 'Children welcome; playground and children\'s pool on site (supervise young kids on balconies)',
    isWheelchairAccessible: true,

    reviewHighlights: {
      solo: 'Very convenient central walk to the beach, Marina, and cafés.',
      couples: 'Renovated public areas and poolside balconies (ask for pool-facing away from clubs).'
    },
    coordinates: {
      lat: 30.42286,
      lng: -9.60691
    },
    tags: ['budget', 'beach-walk', 'central'],
    foodStyles: ['Continental & Moroccan Breakfast', 'On-Site Restaurant & Café'],
    servesAlcohol: true,
    bestDishes: [
      'Continental Breakfast Spread',
      'Café Coffee & Snacks',
    ],
    reviewsData: { sources: [], reviews: [] },
    hasHeatedPool: null,
    hasAirportTransfer: null,
    acceptsCmiCard: null,
    has24hReception: true,
    hasWorkspace: true,
    dietaryOptions: ['halal', 'vegetarian'],
    coupleIdPolicy: 'marriage-cert-for-moroccans',
  },
  {
    id: 'a-sleep-42',
    name: 'Sud Bahia Agadir "Bahia City Hotel"',
    type: 'hotel',
    neighborhood: 'Secteur Balnéaire',
    city: 'agadir',
    description: 'Ultra-budget 3-star central hotel on Rue des Administrations Publiques, roughly 400 m (7 minutes\' walk) from Agadir Beach and 3 minutes from Vallée des Oiseaux. Offers two outdoor pools, snack bar, cocktail bar, massage services, restaurant with live folk music, and an on-site nightclub.',
    pricePerNight: 30,
    lifestyle: 'lean',
    amenities: ['wifi', 'pool', 'ac', 'heating', 'spa', 'restaurant', 'bar', 'breakfast', 'nightclub', 'parking', 'elevator', 'laundry', 'room-service', 'ensuite', 'airport-transfer', '24h-reception', 'halal'],
    googleRating: 3.0,
    googleReviewCount: 464,
    tripadvisorRating: 2.4,
    tripadvisorReviewCount: 434,
    bookingRating: 2.9,
    bookingReviewCount: 339,
    hotelguruRating: 2.9,
    hotelguruReviewCount: 464,

    hasPool: true,
    hasBreakfast: true,
    hasAC: true,
    hasHeating: true,
    hasRooftop: false,
    hasEnsuite: true,
    hasRestaurant: true,
    hasBar: true,
    hasGym: false,
    hasElevator: true,
    hasLaundryService: true,
    hasRoomService: true,
    petFriendly: false,
    taxesIncluded: false,
    freeCancellation: true,
    kidsStayFree: false,

    nearMedina: false,
    nearBeach: true,
    locationFeel: 'ville-nouvelle',
    nearMosque: true,
    safetyLevel: 3,
    groupTypes: ['solo', 'friends'],

    tip: 'Only suited for ultra-budget transit stays (~£18–€25/night) prioritizing proximity to buses and the beach; rooms are heavily dated with poor Wi-Fi outside the lobby and nightclub noise until 02:00 AM (some late-2026 guests note partial refresh work underway).',
    vibeTags: ['Ultra-Budget', '3-Star', 'Central Transit', 'Two Pools', 'Nightclub'],
    locationSummary: 'Secteur Balnéaire / Rue des Administrations Publiques',
    availabilityText: 'Available tonight',
    googleMapsUrl: 'https://www.google.com/maps/dir/?api=1&destination=30.42245,-9.60274',
    affiliateLinks: { bookingCom: 'https://www.booking.com/hotel/ma/sud-bahia.html' },
    address: 'Rue des Administrations Publiques, Agadir 80000, Morocco',
    paymentMethods: ['credit_card', 'cash'],
    languagesSpoken: ['Arabic', 'French', 'English'],

    customStory: 'Built in 1976 and partially refreshed in 2016 (with more work reported in late 2026), Sud Bahia "Bahia City Hotel" sits beside the central administrative square and Vallée des Oiseaux as one of Agadir\'s lowest-priced 3-star stays.',
    neighborhoodOverview: 'Very central location 3 minutes\' walk from Vallée des Oiseaux, 7 minutes (400 m) from Agadir Beach and Shems Casino, and 11 minutes from Mosquée Mohamed V.',
    hiddenFeesNotice: 'Local tourist tax payable in MAD on arrival; mandatory New Year\'s Eve gala dinner included for Dec 31 stay dates; safety deposit box rental extra. (Verify live Google Maps count—Google Hotels displays 1,080 reviews.)',
    pros: ['Rock-bottom nightly rates (~$25–$35) close to city buses and shops', '400 m walk to Agadir Beach and 3 minutes to Vallée des Oiseaux', 'Two outdoor pools and polite daytime staff'],
    cons: ['Heavily dated 1980s-style rooms with widespread cleanliness & bathroom complaints', 'Loud nightclub noise until ~02:00 AM, basic breakfast, and lobby-only Wi-Fi'],

    trustScores: {
      cleanliness: 5.6,
      safety: 7.2,
      staff: 7.2,
      value: 7.2,
      comfort: 5.6,
      location: 8.4
    },
    logistics: {
      checkIn: '15:00 - 23:59',
      checkOut: 'Before 12:00',
      luggageStorage: 'Free',
      parking: 'Free parking on site',
      contact: '+212528821125'
    },
    roomFeatures: ['balcony', 'garden-view', 'pool-view'],
    roomTypes: [
      { name: 'Standard Double Room', view: 'City or pool view with balcony', price: 30, beds: '1 Double bed', size: '20 sqm', available: true },
      { name: 'Triple Room', view: 'City or pool view', price: 45, beds: '3 Single beds', size: '35 sqm', available: true }
    ],
    neighborhoodDistances: [
      { label: 'Agadir Beach', distance: '400m', time: '7 min walk', icon: 'beach' },
      { label: 'Vallée des Oiseaux', distance: '250m', time: '3 min walk', icon: 'park' },
      { label: 'Mosquée Mohamed V', distance: '900m', time: '11 min walk', icon: 'mosque' }
    ],
    cancellationPolicy: 'Free cancellation options available up to 24h before check-in',
    childPolicy: 'Triple rooms available, though late-night noise and worn rooms make it best for budget solo adults',
    isWheelchairAccessible: true,

    reviewHighlights: {
      solo: 'Very cheap central transit base near buses and the beach—pack earplugs for weekend nights.'
    },
    coordinates: {
      lat: 30.42245,
      lng: -9.60274
    },
    tags: ['budget', 'central', 'nightclub'],
    foodStyles: ['Moroccan & International', 'Snack & Cocktail Bar'],
    servesAlcohol: true,
    bestDishes: [
      'Traditional Moroccan Tagine (Evening Service)',
    ],
    reviewsData: {
      sources: [
        {
          source: 'Google Maps',
          rating: 3.0,
          maxRating: 5,
          reviewCount: 464,
          url: 'https://www.google.com/maps/search/?api=1&query=Sud+Bahia+Agadir'
        },
        {
          source: 'Tripadvisor',
          rating: 2.4,
          maxRating: 5,
          reviewCount: 434,
          url: 'https://www.tripadvisor.com/Search?q=Sud+Bahia+Agadir'
        },
        {
          source: 'Booking.com',
          rating: 5.8,
          maxRating: 10,
          reviewCount: 339,
          url: 'https://www.booking.com/hotel/ma/sud-bahia.html'
        }
      ],
      reviews: [
        {
          id: 'sud-bahia-rev-1',
          author: 'Booking.com Guest',
          gender: 'other',
          postedDate: '2026-08-14',
          source: 'Booking.com',
          rating: 4,
          sentiment: 'good',
          tags: ['Location', 'Beach Access', 'Value'],
          text: 'Good hotel stay. It was nice, close to the beach, shops, and local transport. Will stay again.'
        },
        {
          id: 'sud-bahia-rev-2',
          author: 'Booking.com Guest',
          gender: 'other',
          postedDate: '2026-07-22',
          source: 'Booking.com',
          rating: 4,
          sentiment: 'good',
          tags: ['Staff', 'Hospitality'],
          text: "The people who worked there were very nice! The staff's friendliness and availability is the highlight of the hotel."
        },
        {
          id: 'sud-bahia-rev-3',
          author: 'Tripadvisor Traveler',
          gender: 'other',
          postedDate: '2026-10-03',
          source: 'Tripadvisor',
          rating: 1,
          sentiment: 'bad',
          tags: ['Cleanliness', 'Rooms', 'Pool', 'Maintenance'],
          text: 'The hotel is very outdated and dirty, the shower curtain was full of mould, rusty bathroom, bedding had holes and stains, and there is an awful smell throughout the hotel. The pool was probably the only nice thing.'
        },
        {
          id: 'sud-bahia-rev-4',
          author: 'Tripadvisor Traveler',
          gender: 'other',
          postedDate: '2026-04-02',
          source: 'Tripadvisor',
          rating: 1,
          sentiment: 'bad',
          tags: ['Wi-Fi', 'Renovation'],
          text: "Nightmarish. Hotel in great need of renovation, it's a return to the 80s. No Wi-Fi in the rooms so you have to stay in the common areas near the front desk."
        },
        {
          id: 'sud-bahia-rev-5',
          author: 'Tripadvisor Traveler',
          gender: 'other',
          postedDate: '2026-03-11',
          source: 'Tripadvisor',
          rating: 2,
          sentiment: 'bad',
          tags: ['Noise', 'Breakfast', 'Facilities'],
          text: 'Old hotel, worn out, with poor facilities and noisy at night up to 2:00 am. Does not deserve 3 stars. Basic breakfast with limited portions.'
        }
      ]
    },
    hasHeatedPool: null,
    hasAirportTransfer: true,
    acceptsCmiCard: null,
    has24hReception: true,
    hasWorkspace: null,
    dietaryOptions: ['halal'],
    coupleIdPolicy: 'check-directly',
  },
  {
    id: 'a-sleep-43',
    name: 'Hamilton Agadir',
    type: 'hotel',
    neighborhood: 'Secteur Balnéaire',
    city: 'agadir',
    description: 'Budget-priced hotel on Avenue Mohammed V in central Agadir, ~12 minutes\' walk from Agadir Beach and 6 minutes from the Museum of Amazigh Culture. Offers outdoor and indoor pools, kids\' pool, full-service hammam/mud-bath spa, Restaurant Girona, poolside bar, free parking, and the on-site Adrar nightclub.',
    pricePerNight: 45,
    lifestyle: 'lean',
    amenities: ['wifi', 'pool', 'heated-pool', 'indoor-pool', 'hammam', 'sauna', 'spa', 'ac', 'heating', 'restaurant', 'bar', 'gym', 'breakfast', 'nightclub', 'parking', 'elevator', 'laundry', 'ensuite', 'airport-transfer', '24h-reception', 'workspace', 'halal', 'vegetarian-friendly'],
    googleRating: 2.9,
    googleReviewCount: 1300,
    tripadvisorRating: 2.6,
    tripadvisorReviewCount: 268,
    bookingRating: 3.2,
    bookingReviewCount: 5075,
    hotelguruRating: 3.0,
    hotelguruReviewCount: 1286,

    hasPool: true,
    hasBreakfast: true,
    hasAC: true,
    hasHeating: true,
    hasRooftop: false,
    hasEnsuite: true,
    hasRestaurant: true,
    hasBar: true,
    hasGym: true,
    hasElevator: true,
    hasLaundryService: true,
    hasRoomService: false,
    petFriendly: false,
    taxesIncluded: false,
    freeCancellation: true,
    kidsStayFree: false,

    nearMedina: false,
    nearBeach: true,
    locationFeel: 'ville-nouvelle',
    nearMosque: false,
    safetyLevel: 4,
    groupTypes: ['solo', 'friends', 'business-friendly'],

    tip: 'Very affordable central rates (~€40–$50 direct), but note heavy late-night noise from the on-site Adrar nightclub and weak in-room Wi-Fi; confirm late arrival if arriving after 18:00 (some Booking.com rates hold rooms until 6 PM).',
    vibeTags: ['Budget', 'Central Ave Mohammed V', 'Indoor & Outdoor Pools', 'Hammam Spa', 'Nightclub'],
    locationSummary: 'Secteur Balnéaire, Avenue Mohammed V',
    availabilityText: 'Available tonight',
    googleMapsUrl: 'https://www.google.com/maps/place/30.41531,-9.59447/@30.41531,-9.59447,17z',
    affiliateLinks: { bookingCom: 'https://www.booking.com/hotel/ma/hamilton-agadir.html' },
    address: 'Avenue Mohammed V, Agadir 80000, Morocco',
    paymentMethods: ['credit_card', 'cash'],
    languagesSpoken: ['Arabic', 'French', 'English', 'Spanish', 'German'],

    customStory: 'Managed by Eurohotel / Hamilton Hotels alongside sister property Hamilton Casablanca, providing low-cost rooms, large 65 sqm family suites, all-halal dining, and a 2-room hammam spa along Agadir\'s main tourist avenue.',
    neighborhoodOverview: 'Central Avenue Mohammed V location (4.7/5 Google transit/location score) ~12 minutes\' walk from Agadir Beach, 6 minutes from Museum of Amazigh Culture, and 19 minutes from Jardin d\'Olhão.',
    hiddenFeesNotice: 'City tax €1.22 per person/night (exempt under 12); room safe €2/night; optional buffet breakfast ~€5 adult / €2.50 child. Spa access restricted for under-18s without supervision. Payment conflict: Booking.com lists cards + cash, while Halalbooking/Expedia state cash is NOT accepted—verify before arrival.',
    pros: ['Low nightly rates (~$37–$50) with free on-site parking & 24h reception', 'Well-kept outdoor pool garden plus indoor pool, sauna & Turkish hammam', 'All food on site is halal; 4.7/5 Google location score'],
    cons: ['Very loud nightclub bass/music late at night—poor fit for light sleepers or families', 'Low Google (2.9) and Booking (6.3/10) scores citing dirty bathrooms & weak in-room Wi-Fi'],

    trustScores: {
      cleanliness: 5.5,
      safety: 7.6,
      staff: 6.9,
      value: 7.0,
      comfort: 6.2,
      location: 8.3
    },
    logistics: {
      checkIn: '14:30 - 23:59',
      checkOut: 'Before 12:00',
      luggageStorage: 'Free',
      parking: 'Free on-site parking',
      contact: '+212528840417'
    },
    roomFeatures: ['balcony', 'pool-view', 'garden-view', 'sea-view', 'workspace'],
    roomTypes: [
      { name: 'Standard / Executive Room', view: 'Pool, garden or sea view with balcony', price: 45, beds: '2 Single or 1 Extra-large Double bed', size: '28–30 sqm', available: true },
      { name: 'Suite', view: 'Pool or city view', price: 85, beds: '1 Extra-large Double + sofa', size: '55 sqm', available: true },
      { name: 'Family Suite', view: 'Pool or garden view', price: 165, beds: 'Multi-bed (7 beds)', size: '65 sqm', available: true }
    ],
    neighborhoodDistances: [
      { label: 'Agadir Beach', distance: '850m', time: '12 min walk', icon: 'beach' },
      { label: 'Amazigh Heritage Museum', distance: '450m', time: '6 min walk', icon: 'museum' },
      { label: 'Jardin d\'Olhão', distance: '1.5km', time: '19 min walk', icon: 'park' }
    ],
    cancellationPolicy: 'Free cancellation options available depending on selected rate',
    childPolicy: 'Kids\' pool available, though late-night nightclub noise makes it unsuitable for young families',
    officialWebsite: 'https://hotelhamiltonagadir.com',
    isWheelchairAccessible: true,

    reviewHighlights: {
      solo: 'Cheap Avenue Mohammed V base with free parking and excursion desk.',
      business: 'Dedicated meeting space and affordable rates for short transit stays.'
    },
    coordinates: {
      lat: 30.41531,
      lng: -9.59447
    },
    tags: ['budget', 'central', 'nightclub', 'heated-pool'],
    foodStyles: ['International (Restaurant Girona)', 'Breakfast Buffet (07:00–10:00)', 'Pool Bar'],
    servesAlcohol: true,
    bestDishes: [
      'Buffet Breakfast (07:00–10:00)',
      'International Dinner Service (Restaurant Girona)',
    ],
    reviewsData: { sources: [], reviews: [] },
    hasHeatedPool: true,
    hasAirportTransfer: true,
    acceptsCmiCard: null,
    has24hReception: true,
    hasWorkspace: true,
    dietaryOptions: ['halal', 'vegetarian'],
    coupleIdPolicy: 'check-directly',
  },
  {
    id: 'a-sleep-44',
    name: 'Omega Hotel Agadir',
    type: 'hotel',
    neighborhood: 'Founty (Baie des Palmiers)',
    city: 'agadir',
    description: 'Simple, unpretentious 3-star budget hotel (96 rooms, 5 floors) tucked into Cité Founty, a 12-minute walk from Agadir Beach and 6 minutes from beach camel/horse riding. Offers an outdoor pool, Al Jazeera Restaurant, bar/lounge, nightclub, meeting room, room service, laundry service, and free on-site parking.',
    pricePerNight: 35,
    lifestyle: 'lean',
    amenities: ['wifi', 'pool', 'ac', 'restaurant', 'bar', 'nightclub', 'breakfast', 'parking', 'elevator', 'laundry', 'room-service', 'ensuite', '24h-reception', 'halal'],
    googleRating: 3.4,
    googleReviewCount: 804,
    tripadvisorRating: 3.5,
    tripadvisorReviewCount: 364,
    bookingRating: 3.4,
    bookingReviewCount: 124,
    hotelguruRating: 3.4,
    hotelguruReviewCount: 797,

    hasPool: true,
    hasBreakfast: true,
    hasAC: true,
    hasHeating: false,
    hasRooftop: false,
    hasEnsuite: true,
    hasRestaurant: true,
    hasBar: true,
    hasGym: false,
    hasElevator: true,
    hasLaundryService: true,
    hasRoomService: true,
    petFriendly: false,
    taxesIncluded: false,
    freeCancellation: true,
    kidsStayFree: false,

    nearMedina: false,
    nearBeach: true,
    locationFeel: 'ville-nouvelle',
    nearMosque: false,
    safetyLevel: 4,
    groupTypes: ['solo', 'friends', 'business-friendly'],

    tip: 'Priced far below Agadir\'s 3-star average (~$27–$40/night)—best used strictly as a sleep-and-shower base in Founty while eating breakfast out at nearby boardwalk cafés.',
    vibeTags: ['3-Star', 'Budget Base', 'Founty', 'Outdoor Pool', 'Free Parking', 'Bar/Lounge', 'Nightclub'],
    locationSummary: 'Founty (Baie des Palmiers), Lot G11',
    availabilityText: 'Available tonight',
    googleMapsUrl: 'https://www.google.com/maps/place/30.3963,-9.5945/@30.3963,-9.5945,17z',
    affiliateLinks: { bookingCom: 'https://www.booking.com/searchresults.html?ss=Omega%20Hotel%20Agadir%2C%20Agadir%2C%20Morocco' },
    address: 'G11 Lot Founty, Agadir 80000, Morocco',
    paymentMethods: ['credit_card', 'cash'],
    languagesSpoken: ['Arabic', 'French', 'English'],

    customStory: 'Unpretentious 3-star budget property (96 rooms across 5 floors, 1 tower) in Founty\'s side streets, offering one of the lowest room rates near Agadir Bay (~50% below average 3-star rates in town).',
    neighborhoodOverview: 'Located in Cité Founty ~12 minutes\' walk from white-sand Agadir Beach, 6 minutes from coastal camel/horse riding, and ~3.1 km from central boardwalk dining.',
    hiddenFeesNotice: 'Local tourist tax €1.22 per person/night (exempt under 5) payable on arrival; card/cash incidental deposit required (min check-in age 18). Verify check-in window (12:00 / 14:00 / 15:00) and airport shuttle availability directly (Travelocity lists no shuttle).',
    pros: ['Ultra-affordable nightly rates (~$27–$40) in safe Founty', 'Free uncovered on-site parking, outdoor pool & friendly front-desk staff', '12-minute walk to Agadir Beach and on-site bar/nightclub/restaurant'],
    cons: ['Very basic rooms with frequent cleanliness, TV, and maintenance complaints', 'Unheated pool and limited breakfast offering; marriage certificate required for Moroccan couples'],

    trustScores: {
      cleanliness: 6.5,
      safety: 7.9,
      staff: 7.3,
      value: 7.1,
      comfort: 6.4,
      location: 7.2
    },
    logistics: {
      checkIn: '12:00 - 23:59',
      checkOut: '11:30 - 12:00',
      luggageStorage: 'Free',
      parking: 'Free parking on site',
      airportTransfer: 'Check directly (conflicting OTA listings)',
      contact: '+212528229829'
    },
    roomFeatures: ['balcony', 'pool-view'],
    roomTypes: [
      { name: 'Standard Double or Twin Room', view: 'City or pool view', price: 35, beds: '1 Double or 2 Twin beds', size: '22 sqm', available: true },
      { name: 'Triple Room', view: 'City or pool view', price: 50, beds: '3 Single beds', size: '24 sqm', available: true }
    ],
    neighborhoodDistances: [
      { label: 'Agadir Beach', distance: '850m', time: '12 min walk', icon: 'beach' },
      { label: 'Agadir City Centre', distance: '3.1km', time: '8 min drive', icon: 'city' },
      { label: 'Agadir Al-Massira Airport', distance: '19.1km', time: '30 min drive', icon: 'plane' }
    ],
    cancellationPolicy: 'Free cancellation options available up to 24h before check-in',
    childPolicy: 'Basic accommodation best suited for budget solo travelers and groups',
    isWheelchairAccessible: true,

    reviewHighlights: {
      solo: 'Very low-cost Founty sleep base for exploring Agadir and the coast.'
    },
    coordinates: {
      lat: 30.3963,
      lng: -9.5945
    },
    tags: ['budget', 'founty', 'simple-stay'],
    foodStyles: ['International (Al Jazeera Restaurant)', 'Bar / Lounge'],
    servesAlcohol: true,
    bestDishes: [
      'Basic Hotel Restaurant Meals',
    ],
    reviewsData: { sources: [], reviews: [] },
    hasHeatedPool: false,
    hasAirportTransfer: null,
    acceptsCmiCard: null,
    has24hReception: true,
    hasWorkspace: null,
    dietaryOptions: ['halal'],
    coupleIdPolicy: 'marriage-cert-for-moroccans',
  }
]





  