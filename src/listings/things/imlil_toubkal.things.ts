/**
 * =========================================================================
 * MOROCCAN MATE — THINGS TO DO LISTINGS: IMLIL_TOUBKAL
 * =========================================================================
 * MASTER TEMPLATE REFERENCE & ALLOWED ARRAY OPTIONS BIBLE
 * Canonical Bible File: src/listings/things/template.things.ts
 *
 * When updating or generating new activity entries with external AI or web search,
 * you MUST strictly adhere to the following allowed array values:
 *
 * ALLOWED OPTIONS BIBLE:
 * - lifestyle:        'lean' | 'balanced' | 'premium'
 * - groupTypes:       'solo' | 'couple' | 'family' | 'friends' | 'large-groups' | 'seniors'
 * - crowdLevel:       'quiet' | 'moderate' | 'bustling'
 * - energyLevel:      'easy' | 'moderate' | 'high'
 * - transportMode:    'walk' | 'taxi' | 'bus' | 'car' | '4x4'
 * - safetyLevel:      1 | 2 | 3 | 4 | 5
 * - fitnessLevel:     'relaxed' | 'moderate' | 'active' | 'intense'
 * - archetypeAffinity:'first-timer' | 'culture' | 'adventure' | 'relaxed' | 'foodie' | 'budget' | 'luxury'
 * - vibeTags:         'artistic' | 'botanical' | 'iconic' | 'vibrant' | 'historic' | 'panoramic' | 'serene' | 'authentic' | 'spiritual'
 * - standardTags:     'cultural-tour' | 'monument' | 'museum' | 'garden' | 'nature' | 'photo-spot' | 'instagrammable' | 'hammam' | 'wellness' | 'cooking-class' | 'food-tour' | 'medina-walk' | 'desert-trip' | 'camel-ride' | 'hiking' | 'surfing'
 * - badge:            'popular' | 'must-visit' | 'hidden-gem' | 'local-favorite'
 *
 * BLANK COPY-PASTE TEMPLATE FOR NEW ENTRIES:
 * {
 *   id: 'things-[city]-[slug]',
 *   city: 'imlil_toubkal',
 *   name: '',
 *   neighborhood: 'Medina',
 *   description: '',
 *   price: 50,
 *   lifestyle: ['balanced'],
 *   groupTypes: ['solo', 'couple', 'family', 'friends'],
 *   crowdLevel: 'moderate',
 *   durationMinutes: 90,
 *   hasEnglishGuide: true,
 *   hasFrenchGuide: true,
 *   images: [],
 *   googleRating: 4.6,
 *   reviewCount: 1000,
 *   address: '',
 *   coordinates: { lat: 31.6295, lng: -7.9811 },
 *   googleMapsUrl: 'https://maps.google.com/?q=',
 *   safetyLevel: 5,
 *   energyLevel: 'moderate',
 *   transportMode: 'walk',
 *   isKidFriendly: true,
 *   isFemaleFriendly: true,
 *   isWheelchairAccessible: false,
 *   isPhotographyFriendly: true,
 *   hasPrivateOption: false,
 *   hasSunsetView: false,
 *   hasWiFi: false,
 *   nearMedina: true,
 *   goodForRain: false,
 *   bookingRequired: false,
 *   walkInOkay: true,
 *   hasIndoorRest: false,
 *   hasAC: false,
 *   nearBeach: false,
 *   hasLocalGuide: false,
 *   tags: ['cultural-tour', 'monument', 'historic', 'photo-spot'],
 *   archetypeAffinity: ['first-timer', 'culture'],
 *   vibeTags: ['historic', 'iconic', 'authentic'],
 *   isHiddenGem: false,
 *   cluster: 'Medina Cluster',
 *   friction: {
 *     walkingFatigue: 2,
 *     heatExposure: 2,
 *     touristCrowd: 3,
 *     noiseLevel: 2,
 *     scamRisk: 1,
 *     physicalIntensity: 1,
 *     kidSuitable: true
 *   },
 *   tip: '',
 *   badge: 'popular',
 *   // Multi-platform reviews holder (hidden on UI until populated)
 *   reviewsData: { sources: [], reviews: [] }
 * }
 * =========================================================================
 */
export const imlil_toubkalThings: any[] = [];
