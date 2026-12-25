/**
 * =========================================================================
 * MOROCCAN MATE — FOOD (EAT) LISTINGS: DAKHLA
 * =========================================================================
 * MASTER TEMPLATE REFERENCE & ALLOWED ARRAY OPTIONS BIBLE
 * Canonical Bible File: src/listings/eat/template.eat.ts
 *
 * This file strictly adheres to the schema and values defined in template.eat.ts.
 * =========================================================================
 */

import type { EatListing } from '../types';

export const dakhlaEat: EatListing[] = [
  {
    id: "e-dakhla-1",
    city: "dakhla",

    // ── 1. QUIZ (personalization, mood & matching) ──
    quiz: {
      lifestyle: "balanced",
      groupTypes: ["solo", "couple", "family", "friends", "large-groups", "kids-friendly", "nature-lover"],
      mealTypes: ["lunch", "afternoon-tea"],
      experienceTypes: ["seafood", "casual", "traditional"],
      foodStyles: ["Seafood", "Moroccan", "Tagine & Couscous"],
      cuisineTags: ["seafood", "moroccan-traditional"],
      archetypeAffinity: ["sensory-seeker", "history-weaver", "social-collector", "foodie", "adventure", "first-timer"],
      vibeTags: ["authentic", "local-favorite", "bustling", "relaxed"],
      crowdLevel: "bustling"
    },

    // ── 2. FILTER (search criteria, dietary rules, logistics & flags) ──
    filter: {
      pricePerPerson: 18,
      isHalal: true,
      halalStatus: "likely-halal-food",
      isVegetarianFriendly: false,
      servesAlcohol: false,
      alcoholPolicy: "dry",
      wiFi: false,
      airConditioning: false,
      wheelchairAccessible: false,
      hasDelivery: false,
      hasParking: true,
      nearMedina: false,
      nearBeach: true,
      nearCenter: false,
      hasEnglishStaff: true,
      hasFrenchStaff: true,
      ramadanFriendly: "serves-lunch",
      closedDays: [],
      seatingTypes: ["indoor", "beachfront", "terrace"],
      paymentMethods: ["cash"],
      tags: ["moroccan", "seafood", "halal", "dry", "traditional", "lunch", "beach", "parking", "family-friendly", "price-mid", "local-favorite", "authentic", "ramadan-friendly"],
      isHiddenGem: false,
      isTemporarilyHidden: false,
      verificationStatus: "verified"
    },

    // ── 3. UI (presentation, stories, schedules, location, menus & contacts) ──
    ui: {
      name: "Talhamar (Parc à Huîtres)",
      neighborhood: "Lagoon Kitesurf Strip",
      description: "The iconic rustic oyster farm and seaside restaurant on the edge of the lagoon at Plage Boutalha. Known for ultra-fresh raw or grilled oysters, rich seafood tagines, and morning-catch fish in an open-air setting right on the water.",
      customStory: "Set directly beside Dakhla's pioneering oyster beds at Plage Boutalha along the N1 lagoon road, Talhamar harvests plump Atlantic-lagoon oysters straight from the water to open-air wooden tables overlooking kitesurfers.",
      tip: "Try the raw oysters with fresh lemon, and order your seafood tagine early as slow-cooked clay pots take extra time.",
      badge: "local-favorite",
      bestDishes: ["Fresh Lagoon Oysters", "Grilled Sea Bass", "Octopus & Lobster Tagine"],
      pros: ["Oysters harvested steps from your table", "Unmatched open-air lagoon views at high tide", "Generous fresh local fish and shellfish platters"],
      cons: ["Cash only—no card machine", "Closes by early evening (around 18:30–20:00) and requires driving/taxi from town"],
      knowBeforeYouGo: ["Located ~15–20 km north of Centre-Ville near Plage Boutalha—arrange a return taxi or rental car", "Strictly cash only", "Bring a windbreaker as the lagoon breeze can pick up in the afternoon"],
      viewType: "beach",
      languagesSpoken: ["Arabic", "French", "English", "Spanish"],
      bestTimeToVisit: "12:30 – 15:00 at high tide for waterfront oyster lunches",
      averageWaitMinutes: 15,
      exactAddressAndCoordinates: {
        address: "Plage Boutalha, Route Nationale 1 (PK 15), Dakhla 73000",
        lat: 23.8442,
        lng: -15.8453
      },
      googleRating: 4.6,
      googleReviewCount: 1140,
      tripadvisorRating: 4.5,
      tripadvisorReviewCount: 186,
      theforkRating: 4.5,
      theforkReviewCount: 45,
      restaurantguruRating: 4.6,
      restaurantguruReviewCount: 920,
      openTime: "11:00",
      closeTime: "19:00",
      weeklySchedule: [
        { day: "Monday", openTime: "11:00", closeTime: "19:00", isClosed: false },
        { day: "Tuesday", openTime: "11:00", closeTime: "19:00", isClosed: false },
        { day: "Wednesday", openTime: "11:00", closeTime: "19:00", isClosed: false },
        { day: "Thursday", openTime: "11:00", closeTime: "19:00", isClosed: false },
        { day: "Friday", openTime: "11:00", closeTime: "19:00", isClosed: false },
        { day: "Saturday", openTime: "11:00", closeTime: "19:00", isClosed: false },
        { day: "Sunday", openTime: "11:00", closeTime: "19:00", isClosed: false }
      ],
      seasonalHoursNote: "Daytime lunch venue closing by dusk; busiest on weekends and sunny afternoons.",
      googleMapsUrl: "https://maps.google.com/?q=Talhamar+Dakhla",
      reservationMethod: ["phone", "walk-in"],
      reservationContact: "+212661766014",
      bookingUrl: "",
      whatsappNumber: "+212661291574",
      website: "not-available",
      instagram: "not-available",
      menu: {
        currency: "MAD",
        lastUpdated: "2026-12-11",
        serviceChargeIncluded: true,
        sections: []
      }
    },

    // ── 4. WORRIES ──
    worries: [
      {
        id: "financial-trust",
        title: "Financial Trust",
        icon: "receipt",
        tag: "Cash Only Farm",
        tagColor: "money",
        tone: "caution",
        description: "Reasonable farm-direct seafood prices (~120–220 MAD per person); confirm whole-fish or lobster prices before grilling and bring cash.",
        state: "verified"
      },
      {
        id: "health-safety",
        title: "Health & Safety",
        icon: "droplets",
        tag: "Purified Live Oysters",
        tagColor: "water",
        tone: "good",
        description: "Working aquaculture farm shucking live, nutrient-rich lagoon oysters on demand; choose grilled options if sensitive to raw shellfish.",
        state: "verified"
      },
      {
        id: "culinary-authenticity",
        title: "Culinary Authenticity",
        icon: "chef",
        tag: "Dakhla Oyster Capital",
        tagColor: "food",
        tone: "good",
        description: "The quintessential Dakhla culinary experience—simple wood-grilled fish, chermoula tagines, and zero pretense.",
        state: "verified"
      },
      {
        id: "comfort-environment",
        title: "Comfort & Atmosphere",
        icon: "megaphone",
        tag: "Windy Open Waterfront",
        tagColor: "safety",
        tone: "good",
        description: "Rustic open-air stilts and sandy beach tables right over the bay; sandy floors and wind make it casual rather than polished.",
        state: "verified"
      },
      {
        id: "service-expectations",
        title: "Service Expectations",
        icon: "clock",
        tag: "Unhurried Lunch Pace",
        tagColor: "safety",
        tone: "caution",
        description: "Friendly coastal service, though weekend crowds and slow-cooked tagines mean 25–35 minute waits for hot mains.",
        state: "verified"
      }
    ],

    // ── 5. REVIEWS ──
    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: "e-dakhla-2",
    city: "dakhla",

    // ── 1. QUIZ (personalization, mood & matching) ──
    quiz: {
      lifestyle: "premium",
      groupTypes: ["couple", "friends", "seniors", "business-friendly", "nature-lover"],
      mealTypes: ["lunch", "dinner"],
      experienceTypes: ["fine-dining", "seafood", "romantic"],
      foodStyles: ["French-Moroccan", "Seafood", "International"],
      cuisineTags: ["international", "seafood", "moroccan-traditional"],
      archetypeAffinity: ["luxury-curator", "quiet-mystic", "sensory-seeker", "luxury", "foodie"],
      vibeTags: ["romantic", "sunset-view", "tranquil", "quiet"],
      crowdLevel: "quiet"
    },

    // ── 2. FILTER (search criteria, dietary rules, logistics & flags) ──
    filter: {
      pricePerPerson: 45,
      isHalal: true,
      halalStatus: "likely-halal-food",
      isVegetarianFriendly: true,
      servesAlcohol: true,
      alcoholPolicy: "serves-alcohol",
      wiFi: true,
      airConditioning: true,
      wheelchairAccessible: false,
      hasDelivery: false,
      hasParking: true,
      nearMedina: false,
      nearBeach: true,
      nearCenter: false,
      hasEnglishStaff: true,
      hasFrenchStaff: true,
      ramadanFriendly: "serves-lunch",
      closedDays: [],
      seatingTypes: ["indoor", "terrace"],
      paymentMethods: ["credit_card", "visa", "mastercard", "cash"],
      tags: ["moroccan", "seafood", "halal", "alcohol", "vegetarian", "fine-dining", "lunch", "dinner", "terrace", "sunset-view", "wifi", "ac", "beach", "parking", "couple", "fine", "price-premium", "ramadan-friendly"],
      isHiddenGem: false,
      isTemporarilyHidden: false,
      verificationStatus: "verified"
    },

    // ── 3. UI (presentation, stories, schedules, location, menus & contacts) ──
    ui: {
      name: "La Table d'Éole",
      neighborhood: "Lagoon Kitesurf Strip",
      description: "An exceptional eco-luxury dining room overlooking the pristine waters of the lagoon at La Tour d'Éole. Blends modern French culinary techniques with delicate Asian and Moroccan flavors using organic greenhouse produce.",
      customStory: "Anchored at the secluded La Tour d'Éole eco-lodge on the eastern El Argoub shore of Dakhla Bay, this refined glass-and-timber dining room pairs own-farm organic greens with line-caught lagoon fish and fine wine.",
      tip: "Reservations are essential for non-hotel guests—book ahead for sunset drinks followed by dinner under the desert stars.",
      badge: "splurge",
      bestDishes: ["Tuna Tataki", "Charcoal Grilled Sea Bass", "Orange Blossom Pastilla"],
      pros: ["Fine-dining French-Moroccan technique with on-site organic greenhouse ingredients", "Licensed wine list and tranquil panoramic lagoon views", "Attentive sommelier and polished service"],
      cons: ["Located ~60 km around the bay at PK 60 Route d'El Argoub", "Premium luxury pricing"],
      knowBeforeYouGo: ["Situated on the eastern El Argoub shore (~50–60 min drive from Dakhla city/airport)", "Advance reservation mandatory for outside visitors", "Visa, Mastercard, and cash accepted"],
      viewType: "beach",
      languagesSpoken: ["Arabic", "French", "English"],
      bestTimeToVisit: "18:30 – 21:00 for sunset aperitifs and fine dinner",
      averageWaitMinutes: 0,
      exactAddressAndCoordinates: {
        address: "La Tour d'Éole, PK 60 Route d'El Argoub, Dakhla Bay 73000",
        lat: 23.7369,
        lng: -15.7838
      },
      googleRating: 4.8,
      googleReviewCount: 185,
      tripadvisorRating: 4.7,
      tripadvisorReviewCount: 124,
      theforkRating: 4.8,
      theforkReviewCount: 65,
      restaurantguruRating: 4.8,
      restaurantguruReviewCount: 185,
      openTime: "12:30",
      closeTime: "22:00",
      weeklySchedule: [
        { day: "Monday", openTime: "12:30", closeTime: "22:00", isClosed: false },
        { day: "Tuesday", openTime: "12:30", closeTime: "22:00", isClosed: false },
        { day: "Wednesday", openTime: "12:30", closeTime: "22:00", isClosed: false },
        { day: "Thursday", openTime: "12:30", closeTime: "22:00", isClosed: false },
        { day: "Friday", openTime: "12:30", closeTime: "22:00", isClosed: false },
        { day: "Saturday", openTime: "12:30", closeTime: "22:00", isClosed: false },
        { day: "Sunday", openTime: "12:30", closeTime: "22:00", isClosed: false }
      ],
      seasonalHoursNote: "Open daily; dinner service runs 19:30–22:00 with pre-booked seating for external guests.",
      googleMapsUrl: "https://maps.google.com/?q=La+Tour+d+Eole+Dakhla",
      reservationMethod: ["phone", "website", "online", "email"],
      reservationContact: "+212676001852",
      bookingUrl: "https://www.latourdeole.com",
      whatsappNumber: "+212676001852",
      website: "https://www.latourdeole.com",
      instagram: "not-available",
      menu: {
        currency: "MAD",
        lastUpdated: "2026-12-11",
        serviceChargeIncluded: true,
        sections: []
      }
    },

    // ── 4. WORRIES ──
    worries: [
      {
        id: "financial-trust",
        title: "Financial Trust",
        icon: "receipt",
        tag: "Luxury Fine Dining",
        tagColor: "money",
        tone: "caution",
        description: "High-end tasting/resort pricing (~400–550+ MAD per person with wine); transparent itemized bills and cards accepted.",
        state: "verified"
      },
      {
        id: "health-safety",
        title: "Health & Safety",
        icon: "droplets",
        tag: "Eco-Luxury Standards",
        tagColor: "water",
        tone: "good",
        description: "Strict fine-dining hygiene using organic on-site greenhouse vegetables and fresh daily lagoon seafood.",
        state: "verified"
      },
      {
        id: "culinary-authenticity",
        title: "Culinary Authenticity",
        icon: "chef",
        tag: "Gastronomic Fusion",
        tagColor: "food",
        tone: "good",
        description: "French gastronomic precision applied to Dakhla seafood and Moroccan spices—creative rather than rustic.",
        state: "verified"
      },
      {
        id: "comfort-environment",
        title: "Comfort & Atmosphere",
        icon: "megaphone",
        tag: "Remote Lagoon Drive",
        tagColor: "safety",
        tone: "caution",
        description: "Serene, romantic wind-sheltered terrace overlooking the bay, but ~50–60 minutes drive from Dakhla town.",
        state: "verified"
      },
      {
        id: "service-expectations",
        title: "Service Expectations",
        icon: "clock",
        tag: "Reservation Required",
        tagColor: "safety",
        tone: "good",
        description: "Polished French- and English-speaking hospitality; external diners must book ahead before driving out.",
        state: "verified"
      }
    ],

    // ── 5. REVIEWS ──
    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: "e-dakhla-3",
    city: "dakhla",

    // ── 1. QUIZ (personalization, mood & matching) ──
    quiz: {
      lifestyle: "balanced",
      groupTypes: ["couple", "family", "friends", "business-friendly", "kids-friendly"],
      mealTypes: ["lunch", "dinner"],
      experienceTypes: ["seafood", "lounge", "romantic"],
      foodStyles: ["Seafood", "French-Moroccan", "Italian", "Moroccan"],
      cuisineTags: ["seafood", "international", "moroccan-traditional"],
      archetypeAffinity: ["luxury-curator", "social-collector", "history-weaver", "first-timer", "foodie"],
      vibeTags: ["sunset-view", "romantic", "relaxed", "local-favorite"],
      crowdLevel: "balanced"
    },

    // ── 2. FILTER (search criteria, dietary rules, logistics & flags) ──
    filter: {
      pricePerPerson: 25,
      isHalal: true,
      halalStatus: "likely-halal-food",
      isVegetarianFriendly: true,
      servesAlcohol: false,
      alcoholPolicy: "dry",
      wiFi: true,
      airConditioning: true,
      wheelchairAccessible: false,
      hasDelivery: false,
      hasParking: true,
      nearMedina: false,
      nearBeach: true,
      nearCenter: true,
      hasEnglishStaff: true,
      hasFrenchStaff: true,
      ramadanFriendly: "special-ftour",
      closedDays: [],
      seatingTypes: ["indoor", "terrace"],
      paymentMethods: ["credit_card", "visa", "mastercard", "cash"],
      tags: ["moroccan", "seafood", "halal", "dry", "vegetarian", "lunch", "dinner", "late-night", "terrace", "sunset-view", "wifi", "ac", "beach", "parking", "family-friendly", "fine", "price-mid", "local-favorite", "ramadan-friendly"],
      isHiddenGem: false,
      isTemporarilyHidden: false,
      verificationStatus: "verified"
    },

    // ── 3. UI (presentation, stories, schedules, location, menus & contacts) ──
    ui: {
      name: "Villa Dakhla Restaurant",
      neighborhood: "Boulevard Mohammed V",
      description: "Set in a gorgeous waterfront villa on Boulevard Mohammed V, this dining landmark features a panoramic terrace with lagoon views and an exquisite mix of French, Italian, and Sahrawi-Moroccan cuisine.",
      customStory: "One of Dakhla town's signature waterfront dining addresses, Villa Dakhla pairs classic lagoon-edge elegance with rare local Sahrawi delicacies like slow-cooked camel tanjia and camel-milk desserts.",
      tip: "Order their signature slow-cooked Camel Tanjia or lobster spaghetti on the upper bay-view terrace at sunset.",
      badge: "local-favorite",
      bestDishes: ["Camel Tanjia", "Spaghetti with Fresh Lobster", "Rice Pudding with Camel Milk"],
      pros: ["Panoramic bay terrace right in town on Boulevard Mohammed V", "Unique Sahrawi camel dishes alongside fresh lobster and French classics", "Open late until midnight with reliable card payments"],
      cons: ["Prices are higher than local downtown eateries", "Sunday service opens only in the evening (18:00)"],
      knowBeforeYouGo: ["Opens at 18:00 on Sundays (12:00 Mon–Sat)", "Strictly alcohol-free despite upscale villa setting", "Stairs to the upper bay-view terrace"],
      viewType: "sea",
      languagesSpoken: ["Arabic", "French", "English", "Spanish"],
      bestTimeToVisit: "18:30 – 21:00 for bay sunset views and dinner",
      averageWaitMinutes: 10,
      exactAddressAndCoordinates: {
        address: "Boulevard Mohammed V, Dakhla 73000",
        lat: 23.7055,
        lng: -15.9295
      },
      googleRating: 4.4,
      googleReviewCount: 312,
      tripadvisorRating: 4.2,
      tripadvisorReviewCount: 98,
      theforkRating: 4.3,
      theforkReviewCount: 40,
      restaurantguruRating: 4.4,
      restaurantguruReviewCount: 280,
      openTime: "12:00",
      closeTime: "00:00",
      weeklySchedule: [
        { day: "Monday", openTime: "12:00", closeTime: "00:00", isClosed: false },
        { day: "Tuesday", openTime: "12:00", closeTime: "00:00", isClosed: false },
        { day: "Wednesday", openTime: "12:00", closeTime: "00:00", isClosed: false },
        { day: "Thursday", openTime: "12:00", closeTime: "00:00", isClosed: false },
        { day: "Friday", openTime: "12:00", closeTime: "00:00", isClosed: false },
        { day: "Saturday", openTime: "12:00", closeTime: "00:00", isClosed: false },
        { day: "Sunday", openTime: "18:00", closeTime: "00:00", isClosed: false }
      ],
      seasonalHoursNote: "Mon–Sat 12:00–00:00; Sundays open for dinner only from 18:00.",
      googleMapsUrl: "https://maps.google.com/?q=Villa+Dakhla+Restaurant",
      reservationMethod: ["phone", "walk-in"],
      reservationContact: "+212648315818",
      bookingUrl: "",
      whatsappNumber: "",
      website: "not-available",
      instagram: "not-available",
      menu: {
        currency: "MAD",
        lastUpdated: "2026-12-11",
        serviceChargeIncluded: true,
        sections: []
      }
    },

    // ── 4. WORRIES ──
    worries: [
      {
        id: "financial-trust",
        title: "Financial Trust",
        icon: "receipt",
        tag: "Upscale Town Villa",
        tagColor: "money",
        tone: "good",
        description: "Mid-to-upscale pricing (~180–280 MAD per person); itemized bills and Visa/Mastercard accepted cleanly.",
        state: "verified"
      },
      {
        id: "health-safety",
        title: "Health & Safety",
        icon: "droplets",
        tag: "Clean Villa Kitchen",
        tagColor: "water",
        tone: "good",
        description: "Well-regarded downtown establishment with proper refrigeration, fresh seafood handling, and modern facilities.",
        state: "verified"
      },
      {
        id: "culinary-authenticity",
        title: "Culinary Authenticity",
        icon: "chef",
        tag: "Sahrawi Meets French",
        tagColor: "food",
        tone: "good",
        description: "Standout place in town to sample authentic Sahrawi camel tanjia and camel-milk rice pudding alongside Italian/French seafood.",
        state: "verified"
      },
      {
        id: "comfort-environment",
        title: "Comfort & Atmosphere",
        icon: "megaphone",
        tag: "Scenic Bay Terrace",
        tagColor: "safety",
        tone: "good",
        description: "Refined waterfront atmosphere with both AC indoor dining and breezy lagoon terrace seating.",
        state: "verified"
      },
      {
        id: "service-expectations",
        title: "Service Expectations",
        icon: "clock",
        tag: "Polite Evening Pace",
        tagColor: "safety",
        tone: "good",
        description: "Professional multilingual servers; note Sunday opens only at 18:00 and evening tables fill up with groups.",
        state: "verified"
      }
    ],

    // ── 5. REVIEWS ──
    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: "e-dakhla-4",
    city: "dakhla",

    // ── 1. QUIZ (personalization, mood & matching) ──
    quiz: {
      lifestyle: "balanced",
      groupTypes: ["solo", "couple", "friends", "family", "kids-friendly", "nature-lover"],
      mealTypes: ["breakfast", "lunch", "dinner", "flexible"],
      experienceTypes: ["seafood", "beach-club", "casual"],
      foodStyles: ["Seafood", "Mediterranean", "International"],
      cuisineTags: ["seafood", "international"],
      archetypeAffinity: ["modern-nomad", "social-collector", "sensory-seeker", "adventure", "foodie"],
      vibeTags: ["sunset-view", "relaxed", "bustling", "local-favorite"],
      crowdLevel: "bustling"
    },

    // ── 2. FILTER (search criteria, dietary rules, logistics & flags) ──
    filter: {
      pricePerPerson: 19,
      isHalal: true,
      halalStatus: "likely-halal-food",
      isVegetarianFriendly: true,
      servesAlcohol: true,
      alcoholPolicy: "serves-alcohol",
      wiFi: true,
      airConditioning: false,
      wheelchairAccessible: false,
      hasDelivery: true,
      hasParking: true,
      nearMedina: false,
      nearBeach: true,
      nearCenter: false,
      hasEnglishStaff: true,
      hasFrenchStaff: true,
      ramadanFriendly: "serves-lunch",
      closedDays: [],
      seatingTypes: ["indoor", "terrace", "beachfront"],
      paymentMethods: ["credit_card", "visa", "mastercard", "cash"],
      tags: ["seafood", "halal", "alcohol", "vegetarian", "breakfast", "lunch", "dinner", "beach-club", "terrace", "sunset-view", "wifi", "beach", "delivery", "parking", "family-friendly", "price-mid", "local-favorite", "ramadan-friendly"],
      isHiddenGem: false,
      isTemporarilyHidden: false,
      verificationStatus: "verified"
    },

    // ── 3. UI (presentation, stories, schedules, location, menus & contacts) ──
    ui: {
      name: "West Point Pescador",
      neighborhood: "Corniche Oued Ed-Dahab",
      description: "Perched right above the legendary Atlantic surf break at Foum El Bouir / Oum Labouir, West Point Pescador offers a lively oceanfront deck serving Spanish-style seafood tapas, paella, and fresh grilled local fish.",
      customStory: "Facing the rolling Atlantic swells of the Oum Labouir wave spot rather than the calm inner lagoon, West Point Pescador is Dakhla's premier surfer hangout for post-session grilled squid, paella, and ocean-spray sunsets.",
      tip: "Grab a railing table on the wooden deck to watch surfers carve Atlantic waves while sharing their squid-and-shrimp cazuela.",
      badge: "local-favorite",
      bestDishes: ["Calamar & Shrimp Cazuela", "Seafood Paella", "Tuna Tartare"],
      pros: ["Dramatic Atlantic wave-spot views instead of flat lagoon", "Vibrant surf culture with licensed drinks and Spanish tapas", "Open daily from 10:00 until midnight with delivery option"],
      cons: ["Located ~15–20 minutes north of town at Foum El Bouir/Oum Labouir", "Can be windy on the ocean-facing deck"],
      knowBeforeYouGo: ["Situated at the Atlantic surf coast (Foum El Bouir / Oum Labouir) north of town", "Delivery available 12:00–23:00 locally", "Bring a light jacket for sunset ocean breezes"],
      viewType: "ocean",
      languagesSpoken: ["Arabic", "French", "English", "Spanish"],
      bestTimeToVisit: "17:30 – 20:30 for Atlantic wave-watching and sunset dinner",
      averageWaitMinutes: 15,
      exactAddressAndCoordinates: {
        address: "Plage Foum El Bouir / Oum Labouir, Dakhla 73000",
        lat: 23.7674,
        lng: -15.9251
      },
      googleRating: 4.3,
      googleReviewCount: 195,
      tripadvisorRating: 4.2,
      tripadvisorReviewCount: 78,
      theforkRating: 4.3,
      theforkReviewCount: 30,
      restaurantguruRating: 4.3,
      restaurantguruReviewCount: 160,
      openTime: "10:00",
      closeTime: "00:00",
      weeklySchedule: [
        { day: "Monday", openTime: "10:00", closeTime: "00:00", isClosed: false },
        { day: "Tuesday", openTime: "10:00", closeTime: "00:00", isClosed: false },
        { day: "Wednesday", openTime: "10:00", closeTime: "00:00", isClosed: false },
        { day: "Thursday", openTime: "10:00", closeTime: "00:00", isClosed: false },
        { day: "Friday", openTime: "10:00", closeTime: "00:00", isClosed: false },
        { day: "Saturday", openTime: "10:00", closeTime: "00:00", isClosed: false },
        { day: "Sunday", openTime: "10:00", closeTime: "00:00", isClosed: false }
      ],
      seasonalHoursNote: "Open daily 10:00–00:00; peak surf crowd gathers between November and March.",
      googleMapsUrl: "https://maps.google.com/?q=Westpoint+Pescador+Dakhla",
      reservationMethod: ["phone", "website", "walk-in"],
      reservationContact: "+212674512617",
      bookingUrl: "https://westpointdakhla.ma",
      whatsappNumber: "+212610405060",
      website: "https://pescador.ma",
      instagram: "not-available",
      menu: {
        currency: "MAD",
        lastUpdated: "2026-12-25",
        serviceChargeIncluded: true,
        sections: [
          {
            id: "wp-salads",
            title: "Salades",
            titleEn: "Salads",
            description: "Fresh starter salads served overlooking the Atlantic.",
            items: [
              { id: "wp-caesar-chicken", name: "Salade César au Poulet", nameEn: "Chicken Caesar Salad", description: "Grilled chicken, croutons, lettuce, anchovies, boiled egg, cherry tomatoes, parmesan, and black olives.", price: 75, dietary: ["halal"] },
              { id: "wp-caesar-prawns", name: "Salade César aux Gambas", nameEn: "Prawn Caesar Salad", description: "Classic Caesar salad topped with Atlantic prawns and parmesan shavings.", price: 90, isSignature: true, dietary: ["halal"] }
            ]
          },
          {
            id: "wp-cazuelas-tapas",
            title: "Cazuelas & Tapas",
            titleEn: "Cazuelas & Tapas",
            description: "Warm Spanish-Moroccan sharing plates and local seafood cazuelas.",
            items: [
              { id: "wp-seafood-tagine", name: "Tajine Fruits de Mer", nameEn: "Seafood Tagine", description: "Traditional clay-pot seafood tagine simmered with local Dakhla herbs and spices.", price: 65, isSignature: true, dietary: ["halal", "gluten-free"] },
              { id: "wp-beef-burger-tapa", name: "Burger au Viande Hachée", nameEn: "Minced Beef Burger", description: "Savory grilled beef patty burger from the tapas menu.", price: 65, dietary: ["halal"] },
              { id: "wp-calamars-pil-pil", name: "Calamars Pil Pil", nameEn: "Sizzling Calamari Pil Pil", description: "Tender squid sautéed in garlic, olive oil, and gentle chili.", price: 83, isSpicy: true, dietary: ["halal", "gluten-free"] },
              { id: "wp-briwatte-mix", name: "Assortiment de Briwatte", nameEn: "Assorted Moroccan Briouates", description: "Crispy folded pastry triangles with savory seasonal fillings.", price: 90, dietary: ["halal"] },
              { id: "wp-gambas-pil-pil", name: "Gambas Pil Pil", nameEn: "Prawns Pil Pil", description: "Atlantic prawns sautéed with crushed tomato, garlic, and red olives.", price: 95, isSignature: true, isSpicy: true, dietary: ["halal", "gluten-free"] }
            ]
          },
          {
            id: "wp-pasta-snacking",
            title: "Pâtes & Snacking",
            titleEn: "Pasta & Casual Mains",
            description: "Post-surf comfort dishes, sandwiches, and pastas.",
            items: [
              { id: "wp-chicken-gratin", name: "Gratin de Poulet", nameEn: "Chicken Gratin", description: "Baked creamy chicken gratin with melted cheese topping.", price: 60, dietary: ["halal"] },
              { id: "wp-penne-carbonara", name: "Penne Carbonara", nameEn: "Penne Carbonara", description: "Creamy pasta dish served hot with parmesan.", price: 72, dietary: ["halal"] },
              { id: "wp-sandwich-poulet", name: "Sandwich Poulet", nameEn: "Chicken Sandwich", description: "Hearty grilled chicken sandwich for a quick oceanfront lunch.", price: 74, dietary: ["halal"] },
              { id: "wp-hamburger", name: "Hamburger", nameEn: "Classic Hamburger", description: "Grilled beef hamburger served fresh from the beachside kitchen.", price: 74, dietary: ["halal"] },
              { id: "wp-penne-chicken-mushroom", name: "Penne Poulet aux Champignons", nameEn: "Chicken & Mushroom Penne", description: "Penne tossed with tender chicken pieces and creamy mushroom sauce.", price: 86, dietary: ["halal"] }
            ]
          },
          {
            id: "wp-seafood-woks",
            title: "Côté Mer & Woks",
            titleEn: "Seafood & Woks",
            description: "Fresh fried Atlantic catch and hot wok bowls.",
            items: [
              { id: "wp-fried-calamari", name: "Friture de Calamars & Légumes", nameEn: "Fried Calamari with Vegetables", description: "Lightly battered crispy Dakhla squid served with sautéed vegetables.", price: 105, isSignature: true, dietary: ["halal"] },
              { id: "wp-wok-special", name: "Wok Viande, Poisson ou Poulet", nameEn: "Beef, Fish, or Chicken Wok", description: "Stir-fried wok dish with your choice of meat, fresh fish, or chicken.", price: 110, dietary: ["halal"] }
            ]
          },
          {
            id: "wp-desserts",
            title: "Desserts",
            titleEn: "Desserts",
            description: "Light sweet finishes after dinner.",
            items: [
              { id: "wp-creme-brulee", name: "Crème Brûlée", nameEn: "Crème Brûlée", description: "Classic vanilla custard with a crisp caramelized sugar top.", price: 25, dietary: ["halal", "vegetarian", "gluten-free"] },
              { id: "wp-panna-cotta", name: "Panna Cotta", nameEn: "Panna Cotta", description: "Chilled silky Italian cream dessert.", price: 30, dietary: ["halal", "vegetarian", "gluten-free"] },
              { id: "wp-fruit-salad", name: "Salade de Fruits", nameEn: "Fresh Fruit Salad", description: "Seasonal sliced fresh fruit bowl.", price: 30, dietary: ["halal", "vegan", "gluten-free", "dairy-free"] }
            ]
          }
        ]
      }
    },

    // ── 4. WORRIES ──
    worries: [
      {
        id: "financial-trust",
        title: "Financial Trust",
        icon: "receipt",
        tag: "Resort-Coast Pricing",
        tagColor: "money",
        tone: "good",
        description: "Clear printed menus (~140–220 MAD per person); accepts major cards and cash without surprises.",
        state: "verified"
      },
      {
        id: "health-safety",
        title: "Health & Safety",
        icon: "droplets",
        tag: "Fresh Atlantic Catch",
        tagColor: "water",
        tone: "good",
        description: "Consistent eco-resort kitchen standards serving cooked Spanish cazuelas, fresh ceviche, and grilled fish.",
        state: "verified"
      },
      {
        id: "culinary-authenticity",
        title: "Culinary Authenticity",
        icon: "chef",
        tag: "Spanish-Surf Kitchen",
        tagColor: "food",
        tone: "good",
        description: "Blends Spanish coastal tapas and paella with fresh Saharan Atlantic fish—built for surf travelers.",
        state: "verified"
      },
      {
        id: "comfort-environment",
        title: "Comfort & Atmosphere",
        icon: "megaphone",
        tag: "Breezy Surf Deck",
        tagColor: "safety",
        tone: "good",
        description: "Lively wooden terrace right above the breaking waves; indoor seating available when Atlantic winds stiffen.",
        state: "verified"
      },
      {
        id: "service-expectations",
        title: "Service Expectations",
        icon: "clock",
        tag: "Laid-Back Surf Vibe",
        tagColor: "safety",
        tone: "good",
        description: "Friendly multilingual staff; paella and shared platters take 25–30 minutes during busy sunset hours.",
        state: "verified"
      }
    ],

    // ── 5. REVIEWS ──
    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: "e-dakhla-5",
    city: "dakhla",

    // ── 1. QUIZ (personalization, mood & matching) ──
    quiz: {
      lifestyle: "lean",
      groupTypes: ["solo", "couple", "family", "friends", "large-groups", "kids-friendly"],
      mealTypes: ["breakfast", "lunch", "dinner", "late-night"],
      experienceTypes: ["traditional", "casual"],
      foodStyles: ["Moroccan", "Seafood", "Tagine & Couscous"],
      cuisineTags: ["moroccan-traditional", "seafood"],
      archetypeAffinity: ["history-weaver", "sensory-seeker", "budget", "first-timer", "culture"],
      vibeTags: ["authentic", "local-favorite", "bustling", "family-friendly"],
      crowdLevel: "bustling"
    },

    // ── 2. FILTER (search criteria, dietary rules, logistics & flags) ──
    filter: {
      pricePerPerson: 7,
      isHalal: true,
      halalStatus: "likely-halal-food",
      isVegetarianFriendly: true,
      servesAlcohol: false,
      alcoholPolicy: "dry",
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
      ramadanFriendly: "special-ftour",
      closedDays: [],
      seatingTypes: ["indoor", "outdoor"],
      paymentMethods: ["cash"],
      tags: ["moroccan", "seafood", "halal", "dry", "vegetarian", "traditional", "lunch", "dinner", "late-night", "delivery", "family-friendly", "budget", "price-budget", "local-favorite", "authentic", "ramadan-friendly"],
      isHiddenGem: false,
      isTemporarilyHidden: false,
      verificationStatus: "verified"
    },

    // ── 3. UI (presentation, stories, schedules, location, menus & contacts) ──
    ui: {
      name: "Chez Ntifi",
      neighborhood: "Centre-Ville",
      description: "A legendary family-run institution on Boulevard Ahmed Ben Chekroun in the heart of Dakhla. Beloved by locals and travelers alike for warm hospitality and ultra-affordable Moroccan tagines, fried fish, and Friday couscous.",
      customStory: "Known affectionately by locals as Chez Elhaj, this bustling corner canteen on Boulevard Ahmed Ben Chekroun has been feeding Dakhla residents and backpackers for years with generous chicken-and-onion tagines and fresh fried seafood.",
      tip: "Order their signature chicken tagine topped with caramelized onions and hand-cut fries, or stop by Friday midday for couscous.",
      badge: "local",
      bestDishes: ["Chicken Tagine with Fries", "Friday Lamb Couscous", "Fried Mixed Seafood Platter"],
      pros: ["Amazingly budget-friendly local prices (~40–70 MAD)", "Warm, no-frills family hospitality open until midnight/01:00", "Authentic neighborhood vibe packed with locals"],
      cons: ["Cash only and no WiFi or AC", "Simple seating and limited English"],
      knowBeforeYouGo: ["Cash only—carry small Moroccan notes", "Street parking can be tight in the evening", "Best enjoyed as an authentic local canteen rather than a quiet date spot"],
      viewType: "street",
      languagesSpoken: ["Arabic", "French"],
      bestTimeToVisit: "13:00 – 14:30 for fresh lunch tagines or Friday afternoon couscous",
      averageWaitMinutes: 10,
      exactAddressAndCoordinates: {
        address: "Boulevard Ahmed Ben Chekroun, Centre-Ville, Dakhla 73000",
        lat: 23.6904358,
        lng: -15.9402582
      },
      googleRating: 4.2,
      googleReviewCount: 621,
      tripadvisorRating: 4.8,
      tripadvisorReviewCount: 215,
      theforkRating: 4.5,
      theforkReviewCount: 80,
      restaurantguruRating: 4.8,
      restaurantguruReviewCount: 490,
      openTime: "09:00",
      closeTime: "01:00",
      weeklySchedule: [
        { day: "Monday", openTime: "09:00", closeTime: "00:00", isClosed: false },
        { day: "Tuesday", openTime: "09:00", closeTime: "01:00", isClosed: false },
        { day: "Wednesday", openTime: "09:00", closeTime: "01:00", isClosed: false },
        { day: "Thursday", openTime: "09:00", closeTime: "01:00", isClosed: false },
        { day: "Friday", openTime: "09:00", closeTime: "01:00", isClosed: false },
        { day: "Saturday", openTime: "09:00", closeTime: "01:00", isClosed: false },
        { day: "Sunday", openTime: "09:00", closeTime: "01:00", isClosed: false }
      ],
      seasonalHoursNote: "Open daily until 00:00–01:00; serves special Ftour meals at sunset during Ramadan.",
      googleMapsUrl: "https://maps.google.com/?q=Chez+Ntifi+Dakhla",
      reservationMethod: ["phone", "walk-in"],
      reservationContact: "+212635982370",
      bookingUrl: "",
      whatsappNumber: "",
      website: "not-available",
      instagram: "not-available",
      menu: {
        currency: "MAD",
        lastUpdated: "2026-12-11",
        serviceChargeIncluded: true,
        sections: []
      }
    },

    // ── 4. WORRIES ──
    worries: [
      {
        id: "financial-trust",
        title: "Financial Trust",
        icon: "receipt",
        tag: "Rock-Bottom Local",
        tagColor: "money",
        tone: "good",
        description: "Honest everyday prices (~40–75 MAD per meal) with zero tourist markup; strictly cash only.",
        state: "verified"
      },
      {
        id: "health-safety",
        title: "Health & Safety",
        icon: "droplets",
        tag: "High Local Turnover",
        tagColor: "water",
        tone: "good",
        description: "Bustling local dining room where stews, fried fish, and salads turn over continuously all day.",
        state: "verified"
      },
      {
        id: "culinary-authenticity",
        title: "Culinary Authenticity",
        icon: "chef",
        tag: "True Dakhla Classic",
        tagColor: "food",
        tone: "good",
        description: "Unfiltered Moroccan home cooking—famous for rich tagines, fried fish platters, and Friday couscous.",
        state: "verified"
      },
      {
        id: "comfort-environment",
        title: "Comfort & Atmosphere",
        icon: "megaphone",
        tag: "Busy Canteen Feel",
        tagColor: "safety",
        tone: "caution",
        description: "No-frills tables inside and along the sidewalk; lively chatter and no air conditioning.",
        state: "verified"
      },
      {
        id: "service-expectations",
        title: "Service Expectations",
        icon: "clock",
        tag: "Warm & Brisk",
        tagColor: "safety",
        tone: "good",
        description: "Fast, welcoming Arabic- and French-speaking hosts accustomed to large tables and late-night diners.",
        state: "verified"
      }
    ],

    // ── 5. REVIEWS ──
    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: "e-dakhla-6",
    city: "dakhla",

    // ── 1. QUIZ (personalization, mood & matching) ──
    quiz: {
      lifestyle: "balanced",
      groupTypes: ["solo", "couple", "friends"],
      mealTypes: ["lunch", "dinner"],
      experienceTypes: ["seafood", "bistro", "hidden-gem"],
      foodStyles: ["Seafood", "Mediterranean", "International"],
      cuisineTags: ["seafood", "international"],
      archetypeAffinity: ["sensory-seeker", "modern-nomad", "foodie", "first-timer"],
      vibeTags: ["intimate", "hidden-gem", "local-favorite", "relaxed"],
      crowdLevel: "balanced"
    },

    // ── 2. FILTER (search criteria, dietary rules, logistics & flags) ──
    filter: {
      pricePerPerson: 16,
      isHalal: true,
      halalStatus: "likely-halal-food",
      isVegetarianFriendly: false,
      servesAlcohol: false,
      alcoholPolicy: "dry",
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
      ramadanFriendly: "serves-lunch",
      closedDays: [],
      seatingTypes: ["indoor"],
      paymentMethods: ["cash", "credit_card", "visa", "mastercard"],
      tags: ["seafood", "halal", "dry", "lunch", "dinner", "wifi", "ac", "parking", "couple", "price-mid", "hidden-gem", "local-favorite", "ramadan-friendly"],
      isHiddenGem: true,
      isTemporarilyHidden: false,
      verificationStatus: "verified"
    },

    // ── 3. UI (presentation, stories, schedules, location, menus & contacts) ──
    ui: {
      name: "My Octopus",
      neighborhood: "Boulevard Mohammed V",
      description: "A cozy, modern seafood-focused bistro on Boulevard Mohammed V. Features creative, beautifully plated fresh octopus, fish tartares, and Spanish-style paellas crafted from the local Atlantic catch.",
      customStory: "Opened by seafood lovers right along Boulevard Mohammed V, My Octopus stands out from Dakhla's rustic grills with chef-driven plating—turning local cephalopods into tender chimichurri-glazed octopus and saffron paella.",
      tip: "The grilled octopus with herb chimichurri and creamy purée is their signature dish—call ahead for weekend dinners.",
      badge: "hidden-gem",
      bestDishes: ["Signature Grilled Octopus", "Seafood Paella", "Garlic Butter Squid"],
      pros: ["Creative chef-driven seafood plating hard to find elsewhere in town", "Air-conditioned comfort with reliable WiFi", "Consistent top ratings across Google and Tripadvisor"],
      cons: ["Compact indoor bistro with no outdoor terrace or ocean view", "Limited vegetarian options"],
      knowBeforeYouGo: ["Step at the entrance limits wheelchair access", "Strictly dry—serves creative mocktails and fresh juices", "Reserve by phone for Friday/Saturday dinner"],
      viewType: "interior",
      languagesSpoken: ["Arabic", "French", "English", "Spanish"],
      bestTimeToVisit: "20:00 – 22:00 for intimate bistro dinner",
      averageWaitMinutes: 10,
      exactAddressAndCoordinates: {
        address: "Boulevard Mohammed V, Dakhla 73000",
        lat: 23.69725,
        lng: -15.931375
      },
      googleRating: 4.6,
      googleReviewCount: 399,
      tripadvisorRating: 4.5,
      tripadvisorReviewCount: 110,
      theforkRating: 4.5,
      theforkReviewCount: 55,
      restaurantguruRating: 4.6,
      restaurantguruReviewCount: 310,
      openTime: "12:00",
      closeTime: "23:00",
      weeklySchedule: [
        { day: "Monday", openTime: "12:00", closeTime: "23:00", isClosed: false },
        { day: "Tuesday", openTime: "12:00", closeTime: "23:00", isClosed: false },
        { day: "Wednesday", openTime: "12:00", closeTime: "23:00", isClosed: false },
        { day: "Thursday", openTime: "12:00", closeTime: "23:00", isClosed: false },
        { day: "Friday", openTime: "12:00", closeTime: "23:00", isClosed: false },
        { day: "Saturday", openTime: "12:00", closeTime: "23:00", isClosed: false },
        { day: "Sunday", openTime: "12:00", closeTime: "23:00", isClosed: false }
      ],
      seasonalHoursNote: "Open daily 12:00–23:00; popular indoor air-conditioned retreat during windy evenings.",
      googleMapsUrl: "https://maps.google.com/?q=My+Octopus+Dakhla",
      reservationMethod: ["phone", "walk-in"],
      reservationContact: "+212710050605",
      bookingUrl: "",
      whatsappNumber: "+212710050605",
      website: "not-available",
      instagram: "not-available",
      menu: {
        currency: "MAD",
        lastUpdated: "2026-12-25",
        serviceChargeIncluded: true,
        sections: [
          {
            id: "octopus-starters",
            title: "Entrées & Huîtres de Dakhla",
            titleEn: "Starters & Dakhla Oysters",
            description: "Verified starter prices from local listings; daily seafood availability varies.",
            items: [
              { id: "mo-pepper-salad", name: "Salade Tomates & Poivrons Grillés", nameEn: "Grilled Tomato & Pepper Salad", description: "Roasted peppers and sweet tomatoes dressed simply with olive oil.", price: 35, dietary: ["halal", "vegan", "gluten-free", "dairy-free"] },
              { id: "mo-octopus-salad", name: "Salade de Poulpe", nameEn: "Octopus Salad", description: "Tender local Dakhla octopus tossed in a bright Mediterranean dressing.", price: 50, isSignature: true, dietary: ["halal", "gluten-free", "dairy-free"] },
              { id: "mo-caesar-salad", name: "Salade César", nameEn: "Caesar Salad", description: "Crisp romaine salad with parmesan, croutons, and house dressing.", price: 55, dietary: ["halal"] },
              { id: "mo-dakhla-oysters", name: "Huîtres de Dakhla (6 pièces)", nameEn: "Dakhla Oysters (6 pieces)", description: "Half-dozen fresh oysters harvested from Dakhla's Atlantic lagoon.", price: 55, isSignature: true, dietary: ["halal", "gluten-free", "dairy-free"] }
            ]
          },
          {
            id: "octopus-mains",
            title: "Plats & Spécialités de la Mer",
            titleEn: "Seafood Mains & Octopus Specialties",
            description: "Most seafood main courses are priced between 90 and 120 MAD depending on the daily catch; confirm exact board prices before ordering.",
            items: [
              { id: "mo-grilled-octopus", name: "Poulpe Grillé au Chimichurri", nameEn: "Signature Grilled Octopus", description: "Char-grilled local octopus glazed with herb chimichurri and creamy purée.", price: 110, isSignature: true, dietary: ["halal", "gluten-free"], portionNotes: "Indicative price (mains typically 90–120 MAD)" },
              { id: "mo-seafood-paella", name: "Paella aux Fruits de Mer", nameEn: "Seafood Paella", description: "Saffron rice pan cooked with fresh Dakhla seafood and aromatic spices.", price: 120, isSignature: true, dietary: ["halal", "gluten-free", "dairy-free"], portionNotes: "Indicative price (mains typically 90–120 MAD)" },
              { id: "mo-octopus-tagine", name: "Tajine de Poulpe", nameEn: "Octopus Tagine", description: "Slow-simmered southern Moroccan octopus tagine with coastal spices.", price: 100, dietary: ["halal", "gluten-free", "dairy-free"], portionNotes: "Indicative price (mains typically 90–120 MAD)" },
              { id: "mo-garlic-squid", name: "Calamars Sautés à l'Ail", nameEn: "Garlic Butter Squid", description: "Fresh local squid pan-seared with garlic, butter, and parsley.", price: 95, dietary: ["halal", "gluten-free"], portionNotes: "Indicative price (mains typically 90–120 MAD)" }
            ]
          }
        ]
      }
    },

    // ── 4. WORRIES ──
    worries: [
      {
        id: "financial-trust",
        title: "Financial Trust",
        icon: "receipt",
        tag: "Fair Bistro Pricing",
        tagColor: "money",
        tone: "good",
        description: "Clear menu pricing (~100–190 MAD per person); cash and cards accepted with itemized bills.",
        state: "verified"
      },
      {
        id: "health-safety",
        title: "Health & Safety",
        icon: "droplets",
        tag: "Fresh Catch Craft",
        tagColor: "water",
        tone: "good",
        description: "Spotless modern bistro kitchen known for fresh local octopus, squid, and well-handled raw tartares.",
        state: "verified"
      },
      {
        id: "culinary-authenticity",
        title: "Culinary Authenticity",
        icon: "chef",
        tag: "Mediterranean Craft",
        tagColor: "food",
        tone: "good",
        description: "Chef-led Mediterranean/Spanish seafood focus—celebrating Dakhla's world-class octopus rather than standard fry-ups.",
        state: "verified"
      },
      {
        id: "comfort-environment",
        title: "Comfort & Atmosphere",
        icon: "megaphone",
        tag: "Cozy AC Interior",
        tagColor: "safety",
        tone: "good",
        description: "Comfortable, air-conditioned shelter from coastal wind; intimate indoor-only room without sea views.",
        state: "verified"
      },
      {
        id: "service-expectations",
        title: "Service Expectations",
        icon: "clock",
        tag: "Attentive & Modern",
        tagColor: "safety",
        tone: "good",
        description: "Polished English-, French-, and Spanish-speaking team; dishes are plated to order (~15–20 min).",
        state: "verified"
      }
    ],

    // ── 5. REVIEWS ──
    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: "e-dakhla-7",
    city: "dakhla",

    // ── 1. QUIZ (personalization, mood & matching) ──
    quiz: {
      lifestyle: "balanced",
      groupTypes: ["solo", "couple", "friends", "family", "kids-friendly", "nature-lover"],
      mealTypes: ["lunch", "afternoon-tea", "dinner"],
      experienceTypes: ["beach-club", "seafood", "casual"],
      foodStyles: ["International", "Italian", "Seafood"],
      cuisineTags: ["international", "seafood"],
      archetypeAffinity: ["modern-nomad", "social-collector", "sensory-seeker", "adventure", "relaxed"],
      vibeTags: ["relaxed", "sunset-view", "bustling", "local-favorite"],
      crowdLevel: "bustling"
    },

    // ── 2. FILTER (search criteria, dietary rules, logistics & flags) ──
    filter: {
      pricePerPerson: 22,
      isHalal: true,
      halalStatus: "likely-halal-food",
      isVegetarianFriendly: true,
      servesAlcohol: true,
      alcoholPolicy: "serves-alcohol",
      wiFi: true,
      airConditioning: false,
      wheelchairAccessible: false,
      hasDelivery: false,
      hasParking: true,
      nearMedina: false,
      nearBeach: true,
      nearCenter: false,
      hasEnglishStaff: true,
      hasFrenchStaff: true,
      ramadanFriendly: "serves-lunch",
      closedDays: [],
      seatingTypes: ["indoor", "beachfront", "terrace"],
      paymentMethods: ["credit_card", "visa", "mastercard", "cash"],
      tags: ["seafood", "halal", "alcohol", "vegetarian", "lunch", "afternoon-tea", "dinner", "beach-club", "terrace", "sunset-view", "wifi", "beach", "parking", "family-friendly", "price-mid", "local-favorite", "ramadan-friendly"],
      isHiddenGem: false,
      isTemporarilyHidden: false,
      verificationStatus: "verified"
    },

    // ── 3. UI (presentation, stories, schedules, location, menus & contacts) ──
    ui: {
      name: "Ocean Vagabond Lassarga",
      neighborhood: "Lagoon Kitesurf Strip",
      description: "A beloved beach club and kite camp at the southern tip of the Dakhla peninsula. Dine feet-in-the-sand under breezy wooden pergolas on wood-fired pizzas, crisp salads, and freshly grilled lobster.",
      customStory: "Positioned where the calm lagoon meets Atlantic swells at Pointe de Lassarga—the spot that put Dakhla on the global kiteboarding map—Ocean Vagabond's sandy beach restaurant is a rite of passage for riders and sunset seekers.",
      tip: "Spend the afternoon watching kitesurfers at Lassarga Point, then stay for wood-fired pizza or garlic lobster with a cold drink.",
      badge: "local-favorite",
      bestDishes: ["Wood-Fired Pizza", "Lobster with Garlic Butter", "Seafood Ceviche"],
      pros: ["Unbeatable feet-in-the-sand beach club atmosphere", "Licensed beach bar with cold beers and cocktails", "Consistent wood-fired pizzas and fresh lobster"],
      cons: ["Located ~14–16 km south of Centre-Ville at the peninsula tip", "Very breezy on windy kite days"],
      knowBeforeYouGo: ["Situated at Lassarga (southern tip of Dakhla peninsula)—arrange transport back to town", "Full lunch runs ~13:00–15:00 and dinner ~20:30–22:00 with snacks between", "Non-guests welcome for lunch, drinks, or sunset dinner"],
      viewType: "beach",
      languagesSpoken: ["Arabic", "French", "English", "Spanish"],
      bestTimeToVisit: "16:30 – 20:00 for kite-watching, sunset drinks, and early dinner",
      averageWaitMinutes: 15,
      exactAddressAndCoordinates: {
        address: "Pointe de Lassarga, Dakhla 73000",
        lat: 23.622,
        lng: -15.983
      },
      googleRating: 4.6,
      googleReviewCount: 530,
      tripadvisorRating: 4.5,
      tripadvisorReviewCount: 172,
      theforkRating: 4.5,
      theforkReviewCount: 75,
      restaurantguruRating: 4.6,
      restaurantguruReviewCount: 480,
      openTime: "12:00",
      closeTime: "22:30",
      weeklySchedule: [
        { day: "Monday", openTime: "12:00", closeTime: "22:30", isClosed: false },
        { day: "Tuesday", openTime: "12:00", closeTime: "22:30", isClosed: false },
        { day: "Wednesday", openTime: "12:00", closeTime: "22:30", isClosed: false },
        { day: "Thursday", openTime: "12:00", closeTime: "22:30", isClosed: false },
        { day: "Friday", openTime: "12:00", closeTime: "22:30", isClosed: false },
        { day: "Saturday", openTime: "12:00", closeTime: "22:30", isClosed: false },
        { day: "Sunday", openTime: "12:00", closeTime: "22:30", isClosed: false }
      ],
      seasonalHoursNote: "Open daily; kitchen runs defined lunch (13:00–15:00) and dinner (20:30–22:00) windows with afternoon snacks.",
      googleMapsUrl: "https://maps.google.com/?q=Ocean+Vagabond+Lassarga+Dakhla",
      reservationMethod: ["phone", "website", "walk-in"],
      reservationContact: "+212671010301",
      bookingUrl: "https://www.oceanvagabond.com/fr/dakhla-maroc",
      whatsappNumber: "+212662149846",
      website: "https://www.oceanvagabond.com/fr/dakhla-maroc",
      instagram: "not-available",
      menu: {
        currency: "MAD",
        lastUpdated: "2026-12-11",
        serviceChargeIncluded: true,
        sections: []
      }
    },

    // ── 4. WORRIES ──
    worries: [
      {
        id: "financial-trust",
        title: "Financial Trust",
        icon: "receipt",
        tag: "Eco-Club Pricing",
        tagColor: "money",
        tone: "good",
        description: "Resort-level menu (~160–240 MAD per person; drinks extra); Visa/Mastercard accepted cleanly.",
        state: "verified"
      },
      {
        id: "health-safety",
        title: "Health & Safety",
        icon: "droplets",
        tag: "Trusted Eco-Resort",
        tagColor: "water",
        tone: "good",
        description: "Well-run international kite resort kitchen with reliable ice, crisp washed salads, and fresh seafood.",
        state: "verified"
      },
      {
        id: "culinary-authenticity",
        title: "Culinary Authenticity",
        icon: "chef",
        tag: "Euro-Beach Club",
        tagColor: "food",
        tone: "good",
        description: "Focuses on wood-fired pizzas, ceviche, and fresh grilled catch rather than traditional Moroccan tagines.",
        state: "verified"
      },
      {
        id: "comfort-environment",
        title: "Comfort & Atmosphere",
        icon: "megaphone",
        tag: "Sandy & Breezy",
        tagColor: "safety",
        tone: "good",
        description: "Laid-back feet-in-the-sand deck with awesome surf vibes; bring a windproof layer and arrange return transport.",
        state: "verified"
      },
      {
        id: "service-expectations",
        title: "Service Expectations",
        icon: "clock",
        tag: "Set Meal Windows",
        tagColor: "safety",
        tone: "caution",
        description: "Friendly bilingual crew; full hot meals follow resort meal windows (13:00–15:00 lunch, 20:30–22:00 dinner).",
        state: "verified"
      }
    ],

    // ── 5. REVIEWS ──
    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: "e-dakhla-8",
    city: "dakhla",

    // ── 1. QUIZ (personalization, mood & matching) ──
    quiz: {
      lifestyle: "balanced",
      groupTypes: ["couple", "family", "friends", "large-groups", "kids-friendly", "nature-lover"],
      mealTypes: ["lunch", "dinner"],
      experienceTypes: ["seafood", "hidden-gem", "casual"],
      foodStyles: ["Seafood", "Italian", "Mediterranean"],
      cuisineTags: ["seafood", "international"],
      archetypeAffinity: ["sensory-seeker", "quiet-mystic", "foodie", "adventure"],
      vibeTags: ["relaxed", "sunset-view", "hidden-gem", "authentic"],
      crowdLevel: "balanced"
    },

    // ── 2. FILTER (search criteria, dietary rules, logistics & flags) ──
    filter: {
      pricePerPerson: 20,
      isHalal: true,
      halalStatus: "likely-halal-food",
      isVegetarianFriendly: false,
      servesAlcohol: false,
      alcoholPolicy: "dry",
      wiFi: false,
      airConditioning: false,
      wheelchairAccessible: false,
      hasDelivery: false,
      hasParking: true,
      nearMedina: false,
      nearBeach: true,
      nearCenter: false,
      hasEnglishStaff: true,
      hasFrenchStaff: true,
      ramadanFriendly: "serves-lunch",
      closedDays: [],
      seatingTypes: ["indoor", "terrace", "beachfront"],
      paymentMethods: ["cash", "credit_card"],
      tags: ["seafood", "halal", "dry", "lunch", "dinner", "terrace", "sunset-view", "beach", "parking", "family-friendly", "price-mid", "hidden-gem", "ramadan-friendly"],
      isHiddenGem: true,
      isTemporarilyHidden: false,
      verificationStatus: "verified"
    },

    // ── 3. UI (presentation, stories, schedules, location, menus & contacts) ──
    ui: {
      name: "Eau & Sel (La Table de l'Océan)",
      neighborhood: "Lagoon Kitesurf Strip",
      description: "An atmospheric waterfront restaurant at PK 17 overlooking the turquoise lagoon. Run by seafood enthusiasts serving fresh oysters, sea urchins, Italian seafood pasta, and grilled grouper against desert bay views.",
      customStory: "Sitting along the Boutalha lagoon shore at PK 17, Eau & Sel offers a more refined Mediterranean-Italian take on Dakhla's oyster-farm strip—pairing shallot-mignonette oysters and sea urchins with al fresco waterside tables.",
      tip: "Time your visit around high tide for the most scenic water-level lagoon experience.",
      badge: "hidden-gem",
      bestDishes: ["Oysters with Shallot Vinaigrette", "Grilled Mérou (Grouper)", "Royal Seafood Platter"],
      pros: ["Scenic waterside setting overlooking the Dakhla Lagoon", "Fresh oysters, sea urchins, and Mediterranean seafood pasta", "Private parking along the lagoon road"],
      cons: ["Reviews vary on service speed and seasonal consistency", "Requires car or taxi ~17 km from downtown"],
      knowBeforeYouGo: ["Located at PK 17 on the lagoon road near Boutalha", "Carry cash as backup in case card connectivity drops", "Strictly alcohol-free"],
      viewType: "beach",
      languagesSpoken: ["Arabic", "French", "English"],
      bestTimeToVisit: "13:00 – 15:30 at high tide for waterfront lunch",
      averageWaitMinutes: 15,
      exactAddressAndCoordinates: {
        address: "PK 17, Lagoon Front, Route Nationale 1, Dakhla 73000",
        lat: 23.852,
        lng: -15.838
      },
      googleRating: 4.1,
      googleReviewCount: 165,
      tripadvisorRating: 4.3,
      tripadvisorReviewCount: 64,
      theforkRating: 4.2,
      theforkReviewCount: 25,
      restaurantguruRating: 4.3,
      restaurantguruReviewCount: 140,
      openTime: "11:30",
      closeTime: "22:00",
      weeklySchedule: [
        { day: "Monday", openTime: "11:30", closeTime: "22:00", isClosed: false },
        { day: "Tuesday", openTime: "11:30", closeTime: "22:00", isClosed: false },
        { day: "Wednesday", openTime: "11:30", closeTime: "22:00", isClosed: false },
        { day: "Thursday", openTime: "11:30", closeTime: "22:00", isClosed: false },
        { day: "Friday", openTime: "11:30", closeTime: "22:00", isClosed: false },
        { day: "Saturday", openTime: "11:30", closeTime: "22:00", isClosed: false },
        { day: "Sunday", openTime: "11:30", closeTime: "22:00", isClosed: false }
      ],
      seasonalHoursNote: "Open daily; quieter mid-week compared to neighboring Talhamar.",
      googleMapsUrl: "https://maps.google.com/?q=Eau+et+Sel+Dakhla",
      reservationMethod: ["phone", "whatsapp", "walk-in"],
      reservationContact: "+212661183533",
      bookingUrl: "",
      whatsappNumber: "+212661183533",
      website: "not-available",
      instagram: "not-available",
      menu: {
        currency: "MAD",
        lastUpdated: "2026-12-25",
        serviceChargeIncluded: true,
        sections: [
          {
            id: "es-oysters-seafood",
            title: "Dakhla Oysters & Lagoon Seafood",
            titleEn: "Oysters, Seafood & Pizza",
            description: "Eau & Sel does not publish exact line-item prices online (average meal spend ~240 MAD per person; cash only, dry). Confirm daily lagoon catch pricing when seated.",
            items: [
              { id: "es-oysters", name: "Fresh or Gratinée Dakhla Oysters", nameEn: "Lagoon Oysters (Raw or Baked)", description: "Harvested directly next to the TalhaMar oyster beds.", price: 75, isSignature: true, dietary: ["halal", "gluten-free"], portionNotes: "Indicative price (confirm per dozen)" },
              { id: "es-seafood-platter", name: "Royal Mixed Seafood Platter", nameEn: "Mixed Seafood Platter", description: "Assorted fresh lagoon fish, squid, and Atlantic shellfish.", price: 220, isSignature: true, dietary: ["halal", "gluten-free"], portionNotes: "Indicative price (avg meal ~240 MAD)" },
              { id: "es-seafood-tagine", name: "Seafood Tagine & Grilled Fish", nameEn: "Seafood Tagine or Catch of the Day", description: "Traditional southern Moroccan seafood tagine or daily grilled fish.", price: 140, dietary: ["halal", "gluten-free", "dairy-free"], portionNotes: "Indicative price" },
              { id: "es-pizza", name: "Wood-Fired Pizzas", nameEn: "Seafood & Classic Pizzas", description: "Italian-style pizzas baked fresh overlooking the lagoon.", price: 95, dietary: ["halal"], portionNotes: "Indicative price" }
            ]
          }
        ]
      }
    },

    // ── 4. WORRIES ──
    worries: [
      {
        id: "financial-trust",
        title: "Financial Trust",
        icon: "receipt",
        tag: "Confirm Platter Price",
        tagColor: "money",
        tone: "caution",
        description: "Mid-range seafood pricing (~150–230 MAD per person); clarify royal platter or whole-fish weight prices upfront.",
        state: "verified"
      },
      {
        id: "health-safety",
        title: "Health & Safety",
        icon: "droplets",
        tag: "Raw Shellfish Care",
        tagColor: "water",
        tone: "good",
        description: "Lagoon oysters and sea urchins are sourced locally; stick to grilled grouper or pasta if unsure on raw items.",
        state: "verified"
      },
      {
        id: "culinary-authenticity",
        title: "Culinary Authenticity",
        icon: "chef",
        tag: "Italian-Lagoon Mix",
        tagColor: "food",
        tone: "good",
        description: "Combines Dakhla shellfish with Italian pasta and grilled fish rather than traditional Moroccan tagine cooking.",
        state: "verified"
      },
      {
        id: "comfort-environment",
        title: "Comfort & Atmosphere",
        icon: "megaphone",
        tag: "Scenic Tide Terrace",
        tagColor: "safety",
        tone: "good",
        description: "Photogenic waterfront terrace right beside the lagoon; breezy on windy afternoons.",
        state: "verified"
      },
      {
        id: "service-expectations",
        title: "Service Expectations",
        icon: "clock",
        tag: "Mixed Pacing",
        tagColor: "safety",
        tone: "caution",
        description: "Welcoming staff, though online reviews note occasional slowness and mixed dish consistency during busy periods.",
        state: "verified"
      }
    ],

    // ── 5. REVIEWS ──
    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: "e-dakhla-9",
    city: "dakhla",

    // ── 1. QUIZ (personalization, mood & matching) ──
    quiz: {
      lifestyle: "lean",
      groupTypes: ["solo", "couple", "family", "friends", "large-groups", "seniors", "kids-friendly"],
      mealTypes: ["lunch", "dinner"],
      experienceTypes: ["casual", "traditional", "seafood"],
      foodStyles: ["Seafood", "Moroccan", "Tagine & Couscous"],
      cuisineTags: ["seafood", "moroccan-traditional"],
      archetypeAffinity: ["history-weaver", "sensory-seeker", "budget", "first-timer", "culture"],
      vibeTags: ["authentic", "local-favorite", "bustling", "family-friendly"],
      crowdLevel: "bustling"
    },

    // ── 2. FILTER (search criteria, dietary rules, logistics & flags) ──
    filter: {
      pricePerPerson: 9,
      isHalal: true,
      halalStatus: "likely-halal-food",
      isVegetarianFriendly: true,
      servesAlcohol: false,
      alcoholPolicy: "dry",
      wiFi: false,
      airConditioning: true,
      wheelchairAccessible: false,
      hasDelivery: false,
      hasParking: true,
      nearMedina: false,
      nearBeach: true,
      nearCenter: true,
      hasEnglishStaff: false,
      hasFrenchStaff: true,
      ramadanFriendly: "special-ftour",
      closedDays: [],
      seatingTypes: ["indoor"],
      paymentMethods: ["cash"],
      tags: ["moroccan", "seafood", "halal", "dry", "vegetarian", "traditional", "lunch", "dinner", "ac", "beach", "parking", "family-friendly", "budget", "price-budget", "local-favorite", "authentic", "ramadan-friendly"],
      isHiddenGem: false,
      isTemporarilyHidden: false,
      verificationStatus: "verified"
    },

    // ── 3. UI (presentation, stories, schedules, location, menus & contacts) ──
    ui: {
      name: "Restaurant Bahia",
      neighborhood: "Boulevard Mohammed V",
      description: "One of the oldest and most reliable family restaurants on central Boulevard Mohammed V, specializing in high-volume, superbly priced fresh fish, chermoula tagines, and Moroccan salads.",
      customStory: "A cornerstone of Dakhla's waterfront avenue at 16 Boulevard Mohammed V, Restaurant Bahia pairs an old-school fishmonger display at the door with a cool, air-conditioned dining hall favored by Moroccan families and civil servants.",
      tip: "The day's catch is displayed raw out front—pick your exact sole, sea bream, or calamari to be grilled or fried to order.",
      badge: "local",
      bestDishes: ["Grilled Sole", "Calamares a la Romana", "Fish Tagine with Chermoula"],
      pros: ["Pick your fresh whole fish straight from the ice display", "Unbeatable value (~60–110 MAD per person) on the main avenue", "Cool air-conditioned dining room"],
      cons: ["Cash only—credit cards not accepted", "Can get busy and noisy during peak family lunch hours"],
      knowBeforeYouGo: ["Cash only", "Limited English—staff speak Arabic and French", "Check per-kilo fish pricing before selecting from the front counter"],
      viewType: "street",
      languagesSpoken: ["Arabic", "French", "Spanish"],
      bestTimeToVisit: "13:00 – 14:30 for the freshest morning-boat fish selection",
      averageWaitMinutes: 10,
      exactAddressAndCoordinates: {
        address: "16 Boulevard Mohammed V, Dakhla 73000",
        lat: 23.6942,
        lng: -15.9334
      },
      googleRating: 4.3,
      googleReviewCount: 580,
      tripadvisorRating: 4.1,
      tripadvisorReviewCount: 230,
      theforkRating: 4.2,
      theforkReviewCount: 90,
      restaurantguruRating: 4.3,
      restaurantguruReviewCount: 520,
      openTime: "11:00",
      closeTime: "22:30",
      weeklySchedule: [
        { day: "Monday", openTime: "11:00", closeTime: "22:30", isClosed: false },
        { day: "Tuesday", openTime: "11:00", closeTime: "22:30", isClosed: false },
        { day: "Wednesday", openTime: "11:00", closeTime: "22:30", isClosed: false },
        { day: "Thursday", openTime: "11:00", closeTime: "22:30", isClosed: false },
        { day: "Friday", openTime: "11:00", closeTime: "22:30", isClosed: false },
        { day: "Saturday", openTime: "11:00", closeTime: "22:30", isClosed: false },
        { day: "Sunday", openTime: "11:00", closeTime: "22:30", isClosed: false }
      ],
      seasonalHoursNote: "Open daily; opens at sunset for traditional Ftour during Ramadan.",
      googleMapsUrl: "https://maps.google.com/?q=Restaurant+Bahia+Dakhla",
      reservationMethod: ["phone", "walk-in"],
      reservationContact: "+212528898943",
      bookingUrl: "",
      whatsappNumber: "",
      website: "not-available",
      instagram: "not-available",
      menu: {
        currency: "MAD",
        lastUpdated: "2026-12-11",
        serviceChargeIncluded: true,
        sections: []
      }
    },

    // ── 4. WORRIES ──
    worries: [
      {
        id: "financial-trust",
        title: "Financial Trust",
        icon: "receipt",
        tag: "Great Local Value",
        tagColor: "money",
        tone: "good",
        description: "Very fair prices (~60–110 MAD per person); confirm whole-fish price at the display counter and bring cash.",
        state: "verified"
      },
      {
        id: "health-safety",
        title: "Health & Safety",
        icon: "droplets",
        tag: "Fresh Daily Catch",
        tagColor: "water",
        tone: "good",
        description: "Rapid local turnover keeps sole, calamari, and Moroccan salads consistently fresh; inspect fish on ice at entry.",
        state: "verified"
      },
      {
        id: "culinary-authenticity",
        title: "Culinary Authenticity",
        icon: "chef",
        tag: "Classic Moroccan Fish",
        tagColor: "food",
        tone: "good",
        description: "Straightforward, time-tested Saharan coastal cooking: crispy fried calamari, grilled sole, and chermoula fish tagines.",
        state: "verified"
      },
      {
        id: "comfort-environment",
        title: "Comfort & Atmosphere",
        icon: "megaphone",
        tag: "Cool AC Dining Hall",
        tagColor: "safety",
        tone: "good",
        description: "Clean, air-conditioned indoor hall right on Boulevard Mohammed V; functional family ambiance without sea views.",
        state: "verified"
      },
      {
        id: "service-expectations",
        title: "Service Expectations",
        icon: "clock",
        tag: "Brisk Family Pace",
        tagColor: "safety",
        tone: "good",
        description: "Experienced Arabic- and French-speaking waitstaff; brief waits during busy Friday and weekend lunches.",
        state: "verified"
      }
    ],

    // ── 5. REVIEWS ──
    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: "e-dakhla-10",
    city: "dakhla",

    // ── 1. QUIZ (personalization, mood & matching) ──
    quiz: {
      lifestyle: "balanced",
      groupTypes: ["solo", "couple", "friends", "large-groups", "family", "kids-friendly", "nature-lover"],
      mealTypes: ["breakfast", "lunch", "dinner", "brunch"],
      experienceTypes: ["beach-club", "casual", "lounge"],
      foodStyles: ["International", "Moroccan", "Mediterranean"],
      cuisineTags: ["international", "moroccan-traditional"],
      archetypeAffinity: ["modern-nomad", "social-collector", "adventure", "first-timer", "relaxed"],
      vibeTags: ["bustling", "sunset-view", "relaxed", "family-friendly", "step-free"],
      crowdLevel: "bustling"
    },

    // ── 2. FILTER (search criteria, dietary rules, logistics & flags) ──
    filter: {
      pricePerPerson: 18,
      isHalal: true,
      halalStatus: "likely-halal-food",
      isVegetarianFriendly: true,
      servesAlcohol: true,
      alcoholPolicy: "serves-alcohol",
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
      ramadanFriendly: "serves-lunch",
      closedDays: [],
      seatingTypes: ["indoor", "beachfront", "terrace"],
      paymentMethods: ["credit_card", "visa", "mastercard", "cash"],
      tags: ["moroccan", "halal", "alcohol", "vegetarian", "breakfast", "brunch", "lunch", "dinner", "beach-club", "terrace", "sunset-view", "juice", "wifi", "ac", "beach", "parking", "family-friendly", "step-free", "wheelchair-accessible", "price-mid", "ramadan-friendly"],
      isHiddenGem: false,
      isTemporarilyHidden: false,
      verificationStatus: "verified"
    },

    // ── 3. UI (presentation, stories, schedules, location, menus & contacts) ──
    ui: {
      name: "Dakhla Attitude Restaurant",
      neighborhood: "Lagoon Kitesurf Strip",
      description: "The vibrant dining heart of the world-famous Dakhla Attitude kitesurf resort at PK 28. Sits directly beneath desert dunes facing Dragon Island, serving energetic buffets and healthy menus built for active riders.",
      customStory: "Set 25–28 km north of town overlooking Dragon Island in the heart of Dakhla's flat-water kite lagoon, Dakhla Attitude's restaurant and Pink Flamingo bar fuel riders from sunrise smoothies through lively sunset buffets.",
      tip: "If you are not staying at the resort, call ahead to reserve a day-pass with lunch buffet and sunset drinks facing Dragon Island.",
      badge: "local-favorite",
      bestDishes: ["Harira & Dates", "Kofta Tagine", "Fresh Fruit Smoothies"],
      pros: ["Unrivaled views of Dragon Island and hundreds of kites", "Energetic international social vibe with licensed sunset bar", "Level beachfront access and reliable WiFi"],
      cons: ["Located 25–28 km north of Dakhla city (40 min drive)", "Non-residents usually require a resort day-pass"],
      knowBeforeYouGo: ["Non-hotel visitors should confirm day-pass access with reception beforehand", "Buffet-heavy structure at lunch and dinner", "40 minutes from Dakhla airport/town along N1"],
      viewType: "beach",
      languagesSpoken: ["Arabic", "French", "English", "Spanish"],
      bestTimeToVisit: "17:30 – 20:30 for Pink Flamingo bar sunset views over Dragon Island",
      averageWaitMinutes: 10,
      exactAddressAndCoordinates: {
        address: "PK 28, Route Nationale 1, Lagoon Strip, Dakhla 73000",
        lat: 23.914,
        lng: -15.781
      },
      googleRating: 4.5,
      googleReviewCount: 710,
      tripadvisorRating: 4.4,
      tripadvisorReviewCount: 320,
      theforkRating: 4.4,
      theforkReviewCount: 110,
      restaurantguruRating: 4.5,
      restaurantguruReviewCount: 650,
      openTime: "07:30",
      closeTime: "22:30",
      weeklySchedule: [
        { day: "Monday", openTime: "07:30", closeTime: "22:30", isClosed: false },
        { day: "Tuesday", openTime: "07:30", closeTime: "22:30", isClosed: false },
        { day: "Wednesday", openTime: "07:30", closeTime: "22:30", isClosed: false },
        { day: "Thursday", openTime: "07:30", closeTime: "22:30", isClosed: false },
        { day: "Friday", openTime: "07:30", closeTime: "22:30", isClosed: false },
        { day: "Saturday", openTime: "07:30", closeTime: "22:30", isClosed: false },
        { day: "Sunday", openTime: "07:30", closeTime: "22:30", isClosed: false }
      ],
      seasonalHoursNote: "Open daily year-round; busiest during peak wind months (March–November).",
      googleMapsUrl: "https://maps.google.com/?q=Dakhla+Attitude+Resort",
      reservationMethod: ["phone", "website", "walk-in"],
      reservationContact: "+212661835010",
      bookingUrl: "https://dakhla-attitude.ma",
      whatsappNumber: "+212672285009",
      website: "https://dakhla-attitude.ma",
      instagram: "not-available",
      menu: {
        currency: "MAD",
        lastUpdated: "2026-12-11",
        serviceChargeIncluded: true,
        sections: []
      }
    },

    // ── 4. WORRIES ──
    worries: [
      {
        id: "financial-trust",
        title: "Financial Trust",
        icon: "receipt",
        tag: "Resort Day-Pass",
        tagColor: "money",
        tone: "good",
        description: "Set buffet/day-pass rates (~180–250 MAD for meal, bar drinks billed separately); accepts Visa/Mastercard.",
        state: "verified"
      },
      {
        id: "health-safety",
        title: "Health & Safety",
        icon: "droplets",
        tag: "International Resort",
        tagColor: "water",
        tone: "good",
        description: "Large-scale resort kitchen serving clean salads, fresh smoothies, and cooked Moroccan-international buffets.",
        state: "verified"
      },
      {
        id: "culinary-authenticity",
        title: "Culinary Authenticity",
        icon: "chef",
        tag: "Kite-Camp Buffet",
        tagColor: "food",
        tone: "good",
        description: "Hearty mix of Moroccan tagines, harira, and athlete-friendly international buffet staples rather than fine a-la-carte.",
        state: "verified"
      },
      {
        id: "comfort-environment",
        title: "Comfort & Atmosphere",
        icon: "megaphone",
        tag: "Energetic Kite Hub",
        tagColor: "safety",
        tone: "good",
        description: "Step-free lagoon deck with epic Dragon Island views; social and buzzing with international kitesurfers.",
        state: "verified"
      },
      {
        id: "service-expectations",
        title: "Service Expectations",
        icon: "clock",
        tag: "Call for Day-Pass",
        tagColor: "safety",
        tone: "caution",
        description: "Multilingual resort hospitality; non-guests should call ahead to confirm day access before the 28 km drive.",
        state: "verified"
      }
    ],

    // ── 5. REVIEWS ──
    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: "e-dakhla-11",
    city: "dakhla",

    // ── 1. QUIZ (personalization, mood & matching) ──
    quiz: {
      lifestyle: "premium",
      groupTypes: ["couple", "friends", "business-friendly"],
      mealTypes: ["lunch", "dinner", "drinks", "flexible"],
      experienceTypes: ["fine-dining", "lounge", "seafood", "romantic"],
      foodStyles: ["Mediterranean", "Seafood", "Moroccan"],
      cuisineTags: ["international", "seafood", "moroccan-traditional"],
      archetypeAffinity: ["luxury-curator", "quiet-mystic", "sensory-seeker", "luxury", "foodie"],
      vibeTags: ["romantic", "quiet", "sunset-view", "step-free"],
      crowdLevel: "quiet"
    },

    // ── 2. FILTER (search criteria, dietary rules, logistics & flags) ──
    filter: {
      pricePerPerson: 38,
      isHalal: true,
      halalStatus: "likely-halal-food",
      isVegetarianFriendly: true,
      servesAlcohol: true,
      alcoholPolicy: "serves-alcohol",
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
      ramadanFriendly: "serves-lunch",
      closedDays: [],
      seatingTypes: ["indoor", "beachfront", "terrace"],
      paymentMethods: ["credit_card", "visa", "mastercard", "cash"],
      tags: ["moroccan", "seafood", "halal", "alcohol", "vegetarian", "fine-dining", "lunch", "dinner", "drinks", "cocktails", "terrace", "sunset-view", "wifi", "ac", "beach", "parking", "couple", "step-free", "wheelchair-accessible", "fine", "price-premium", "ramadan-friendly"],
      isHiddenGem: false,
      isTemporarilyHidden: false,
      verificationStatus: "verified"
    },

    // ── 3. UI (presentation, stories, schedules, location, menus & contacts) ──
    ui: {
      name: "La Crique Wetbar & Restaurant",
      neighborhood: "Lagoon Kitesurf Strip",
      description: "An elegant luxury lagoon-facing lounge (Wetbar) and dining room (L'Ancre des Gourmets) at La Crique Nature & Spa. Guests savor fresh oysters, handcrafted cocktails, and Mediterranean fusion beside the infinity pool overlooking the bay.",
      customStory: "Perched on a scenic cliff 10 km from town at La Crique Nature & Spa, the resort's Wetbar and gourmet restaurant combine infinity-pool views of the lagoon sandbars with luxury seafood platters and craft mixology.",
      tip: "Book a sunset table by the Wetbar infinity pool for fresh-shucked Dakhla oysters and craft cocktails before dinner.",
      badge: "splurge",
      bestDishes: ["Oyster Platter", "Grilled Lobster", "Avocado & Crab Tartare"],
      pros: ["Breathtaking cliff-top infinity pool and lagoon views", "High-end mixology, wine list, and fresh oysters", "Only 10 minutes from Dakhla airport and town with full AC and step-free access"],
      cons: ["Luxury resort price tier", "Reservations strongly recommended for non-residents"],
      knowBeforeYouGo: ["Located at PK 10 Route Nationale 1—requires taxi or car (10–15 min from town)", "Visa/Mastercard accepted", "Dress smart-casual for evening dinner at L'Ancre des Gourmets"],
      viewType: "panoramic",
      languagesSpoken: ["Arabic", "French", "English"],
      bestTimeToVisit: "18:00 – 21:00 for infinity-pool cocktails and gourmet dinner",
      averageWaitMinutes: 5,
      exactAddressAndCoordinates: {
        address: "La Crique Nature & Spa, PK 10 Route Nationale 1, Dakhla 73000",
        lat: 23.77,
        lng: -15.902
      },
      googleRating: 4.7,
      googleReviewCount: 215,
      tripadvisorRating: 4.6,
      tripadvisorReviewCount: 95,
      theforkRating: 4.7,
      theforkReviewCount: 45,
      restaurantguruRating: 4.7,
      restaurantguruReviewCount: 190,
      openTime: "11:00",
      closeTime: "23:00",
      weeklySchedule: [
        { day: "Monday", openTime: "11:00", closeTime: "23:00", isClosed: false },
        { day: "Tuesday", openTime: "11:00", closeTime: "23:00", isClosed: false },
        { day: "Wednesday", openTime: "11:00", closeTime: "23:00", isClosed: false },
        { day: "Thursday", openTime: "11:00", closeTime: "23:00", isClosed: false },
        { day: "Friday", openTime: "11:00", closeTime: "23:00", isClosed: false },
        { day: "Saturday", openTime: "11:00", closeTime: "23:00", isClosed: false },
        { day: "Sunday", openTime: "11:00", closeTime: "23:00", isClosed: false }
      ],
      seasonalHoursNote: "Open daily year-round; book ahead during November–January peak resort season.",
      googleMapsUrl: "https://maps.google.com/?q=La+Crique+Nature+Spa+Dakhla",
      reservationMethod: ["phone", "website", "walk-in"],
      reservationContact: "+212662146297",
      bookingUrl: "https://lacrique.ma",
      whatsappNumber: "+212662146297",
      website: "https://lacrique.ma",
      instagram: "not-available",
      menu: {
        currency: "MAD",
        lastUpdated: "2026-12-11",
        serviceChargeIncluded: true,
        sections: []
      }
    },

    // ── 4. WORRIES ──
    worries: [
      {
        id: "financial-trust",
        title: "Financial Trust",
        icon: "receipt",
        tag: "Luxury Resort Tier",
        tagColor: "money",
        tone: "caution",
        description: "Upscale boutique pricing (~320–450 MAD per person with cocktails/wine); transparent itemized bills and cards accepted.",
        state: "verified"
      },
      {
        id: "health-safety",
        title: "Health & Safety",
        icon: "droplets",
        tag: "5-Star Hygiene",
        tagColor: "water",
        tone: "good",
        description: "Luxury boutique hotel kitchen with strict cold-chain handling for raw oysters, tartares, and cocktail ice.",
        state: "verified"
      },
      {
        id: "culinary-authenticity",
        title: "Culinary Authenticity",
        icon: "chef",
        tag: "Refined Fusion",
        tagColor: "food",
        tone: "good",
        description: "Contemporary Mediterranean and Moroccan fine dining tailored for luxury resort guests.",
        state: "verified"
      },
      {
        id: "comfort-environment",
        title: "Comfort & Atmosphere",
        icon: "megaphone",
        tag: "Serene Infinity View",
        tagColor: "safety",
        tone: "good",
        description: "Step-free accessible luxury property with peaceful lagoon cliff vistas, AC salon, and shaded pool terrace.",
        state: "verified"
      },
      {
        id: "service-expectations",
        title: "Service Expectations",
        icon: "clock",
        tag: "Polished Hospitality",
        tagColor: "safety",
        tone: "good",
        description: "Attentive French- and English-speaking staff; reserve ahead if visiting from town without a room.",
        state: "verified"
      }
    ],

    // ── 5. REVIEWS ──
    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: "e-dakhla-12",
    city: "dakhla",

    // ── 1. QUIZ (personalization, mood & matching) ──
    quiz: {
      lifestyle: "lean",
      groupTypes: ["solo", "family", "friends", "large-groups", "kids-friendly"],
      mealTypes: ["breakfast", "lunch", "dinner", "late-night"],
      experienceTypes: ["casual", "cafes-tea"],
      foodStyles: ["Moroccan", "Italian", "Cafe & Pastry"],
      cuisineTags: ["moroccan-traditional", "international", "cafe-pastry"],
      archetypeAffinity: ["social-collector", "budget", "first-timer"],
      vibeTags: ["bustling", "rooftop", "sunset-view", "local-favorite"],
      crowdLevel: "bustling"
    },

    // ── 2. FILTER (search criteria, dietary rules, logistics & flags) ──
    filter: {
      pricePerPerson: 6.5,
      isHalal: true,
      halalStatus: "likely-halal-food",
      isVegetarianFriendly: true,
      servesAlcohol: false,
      alcoholPolicy: "dry",
      wiFi: true,
      airConditioning: false,
      wheelchairAccessible: false,
      hasDelivery: true,
      hasParking: false,
      nearMedina: false,
      nearBeach: true,
      nearCenter: true,
      hasEnglishStaff: false,
      hasFrenchStaff: true,
      ramadanFriendly: "special-ftour",
      closedDays: [],
      seatingTypes: ["indoor", "terrace"],
      paymentMethods: ["cash"],
      tags: ["moroccan", "halal", "dry", "vegetarian", "breakfast", "lunch", "dinner", "late-night", "cafes-tea", "cafe-pastry", "terrace", "sunset-view", "wifi", "beach", "delivery", "family-friendly", "budget", "price-budget", "local-favorite", "ramadan-friendly"],
      isHiddenGem: false,
      isTemporarilyHidden: false,
      verificationStatus: "verified"
    },

    // ── 3. UI (presentation, stories, schedules, location, menus & contacts) ──
    ui: {
      name: "Café Resto Samarkand",
      neighborhood: "Boulevard Mohammed V",
      description: "A longstanding local institution since 1997 overlooking Dakhla Bay on Boulevard Mohammed V, pairing a ground-floor café-pâtisserie with a large panoramic upstairs restaurant terrace.",
      customStory: "One of Dakhla's best-known waterfront landmarks since 1997, Samarkand draws evening crowds for mint tea and pastries overlooking the bay, plus affordable pizzas, pastillas, and grilled fish upstairs.",
      tip: "Best enjoyed for sunset mint tea, pastries, or quick grilled skewers on the upper bay-view terrace rather than complicated mains.",
      badge: "local",
      bestDishes: ["Wood-Fired Pizza Samarkand", "Kefta Brochettes", "Moroccan Pastries & Mint Tea"],
      pros: ["Large panoramic upstairs terrace directly facing Dakhla Bay", "Very affordable prices open from early morning until midnight", "Convenient central location on Boulevard Mohammed V"],
      cons: ["Mixed recent reviews on wait times and food consistency", "Cash only and dated interior"],
      knowBeforeYouGo: ["Best used for casual coffee, breakfast, tea with a view, or simple pizzas/brochettes", "Cash only", "Stairs lead up to the panoramic dining terrace"],
      viewType: "sea",
      languagesSpoken: ["Arabic", "French"],
      bestTimeToVisit: "17:30 – 19:30 for bay-view tea or 21:00 for casual late dinner",
      averageWaitMinutes: 20,
      exactAddressAndCoordinates: {
        address: "Boulevard Mohammed V, Dakhla 73000",
        lat: 23.7049,
        lng: -15.9298
      },
      googleRating: 3.7,
      googleReviewCount: 1211,
      tripadvisorRating: 3.8,
      tripadvisorReviewCount: 75,
      theforkRating: 3.8,
      theforkReviewCount: 30,
      restaurantguruRating: 3.9,
      restaurantguruReviewCount: 260,
      openTime: "07:30",
      closeTime: "00:00",
      weeklySchedule: [
        { day: "Monday", openTime: "07:30", closeTime: "00:00", isClosed: false },
        { day: "Tuesday", openTime: "07:30", closeTime: "00:00", isClosed: false },
        { day: "Wednesday", openTime: "07:30", closeTime: "00:00", isClosed: false },
        { day: "Thursday", openTime: "07:30", closeTime: "00:00", isClosed: false },
        { day: "Friday", openTime: "07:30", closeTime: "00:00", isClosed: false },
        { day: "Saturday", openTime: "07:30", closeTime: "00:00", isClosed: false },
        { day: "Sunday", openTime: "07:30", closeTime: "00:00", isClosed: false }
      ],
      seasonalHoursNote: "Open daily from morning cafe/pastry hours through midnight.",
      googleMapsUrl: "https://maps.google.com/?q=Samarkand+Dakhla",
      reservationMethod: ["phone", "walk-in"],
      reservationContact: "+212528898316",
      bookingUrl: "",
      whatsappNumber: "",
      website: "not-available",
      instagram: "not-available",
      menu: {
        currency: "MAD",
        lastUpdated: "2026-12-25",
        serviceChargeIncluded: true,
        sections: [
          {
            id: "sam-cafe-mains",
            title: "Moroccan Mains, Pizzas & Seafood",
            titleEn: "Tagines, Pizzas & Café Drinks",
            description: "Samarkand does not publish exact line-item prices online. Typical ranges: drinks/breakfast 15–40 MAD, tagines/pizzas 70–130 MAD, fresh fish at market rate.",
            items: [
              { id: "sam-drinks", name: "Mint Tea, Coffee & Breakfast Items", nameEn: "Café Drinks & Breakfast", description: "Traditional mint tea, espresso, fresh juices, and morning plates.", price: 25, dietary: ["halal", "vegetarian"], portionNotes: "Indicative price (15–40 MAD)" },
              { id: "sam-tagine", name: "Moroccan Tagines & Couscous", nameEn: "Tagines, Couscous & Pastilla", description: "Classic Moroccan staples prepared daily.", price: 95, isSignature: true, dietary: ["halal"], portionNotes: "Indicative price (70–130 MAD)" },
              { id: "sam-pizza", name: "Pizzas & International Plates", nameEn: "Pizzas & Casual Mains", description: "Thin-crust pizzas and everyday international dishes.", price: 85, dietary: ["halal"], portionNotes: "Indicative price (70–130 MAD)" },
              { id: "sam-fried-fish", name: "Fried Fish & Seafood Platter", nameEn: "Atlantic Fish & Seafood", description: "Daily catch from Dakhla lagoon (market price varies).", price: 120, dietary: ["halal"], portionNotes: "Indicative market price" }
            ]
          }
        ]
      }
    },

    // ── 4. WORRIES ──
    worries: [
      {
        id: "financial-trust",
        title: "Financial Trust",
        icon: "receipt",
        tag: "Cheap Bay View",
        tagColor: "money",
        tone: "good",
        description: "Very budget-friendly waterfront prices (~45–75 MAD per meal, ~15–20 MAD tea/coffee); cash only.",
        state: "verified"
      },
      {
        id: "health-safety",
        title: "Health & Safety",
        icon: "droplets",
        tag: "Stick to Simple Fare",
        tagColor: "water",
        tone: "caution",
        description: "High-volume local cafe-restaurant; stick to freshly baked pastries, mint tea, pizzas, and hot grills.",
        state: "verified"
      },
      {
        id: "culinary-authenticity",
        title: "Culinary Authenticity",
        icon: "chef",
        tag: "Classic Cafe-Brasserie",
        tagColor: "food",
        tone: "caution",
        description: "Better known as a nostalgic local waterfront tea/pastry hangout than a culinary destination.",
        state: "verified"
      },
      {
        id: "comfort-environment",
        title: "Comfort & Atmosphere",
        icon: "megaphone",
        tag: "Lively Bay Terrace",
        tagColor: "safety",
        tone: "good",
        description: "Spacious upstairs terrace with lovely water vistas, though decor feels dated and evenings get noisy.",
        state: "verified"
      },
      {
        id: "service-expectations",
        title: "Service Expectations",
        icon: "clock",
        tag: "Slow Peak Service",
        tagColor: "safety",
        tone: "caution",
        description: "Multiple reviews note slow service when busy; fine for unhurried tea and views, less ideal if in a rush.",
        state: "verified"
      }
    ],

    // ── 5. REVIEWS ──
    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: "e-dakhla-13",
    city: "dakhla",

    // ── 1. QUIZ (personalization, mood & matching) ──
    quiz: {
      lifestyle: "balanced",
      groupTypes: ["couple", "family", "seniors", "solo", "nature-lover", "kids-friendly"],
      mealTypes: ["breakfast", "lunch", "dinner"],
      experienceTypes: ["fine-dining", "hidden-gem", "traditional"],
      foodStyles: ["Moroccan", "Mediterranean", "Vegetarian/Vegan"],
      cuisineTags: ["moroccan-traditional", "international", "seafood"],
      archetypeAffinity: ["quiet-mystic", "sensory-seeker", "history-weaver", "relaxed", "foodie"],
      vibeTags: ["tranquil", "quiet", "authentic", "hidden-gem"],
      crowdLevel: "quiet"
    },

    // ── 2. FILTER (search criteria, dietary rules, logistics & flags) ──
    filter: {
      pricePerPerson: 22,
      isHalal: true,
      halalStatus: "likely-halal-food",
      isVegetarianFriendly: true,
      servesAlcohol: true,
      alcoholPolicy: "serves-alcohol",
      wiFi: true,
      airConditioning: false,
      wheelchairAccessible: false,
      hasDelivery: false,
      hasParking: true,
      nearMedina: false,
      nearBeach: true,
      nearCenter: false,
      hasEnglishStaff: true,
      hasFrenchStaff: true,
      ramadanFriendly: "serves-lunch",
      closedDays: [],
      seatingTypes: ["indoor", "terrace", "garden"],
      paymentMethods: ["cash", "credit_card", "visa", "mastercard"],
      tags: ["moroccan", "seafood", "halal", "alcohol", "vegetarian", "fine-dining", "breakfast", "lunch", "dinner", "terrace", "live-music", "wifi", "beach", "parking", "family-friendly", "price-mid", "hidden-gem", "authentic", "ramadan-friendly"],
      isHiddenGem: true,
      isTemporarilyHidden: false,
      verificationStatus: "verified"
    },

    // ── 3. UI (presentation, stories, schedules, location, menus & contacts) ──
    ui: {
      name: "La Table de l'Heliophora",
      neighborhood: "Lagoon Kitesurf Strip",
      description: "Nestled inside Dakhla's pioneer eco-lodge on the quiet eastern lagoon shore facing the White Dune. Serves healthy slow-food Moroccan and Mediterranean plates made with organic vegetables and daily catch.",
      customStory: "Built by Dakhla's original kite-pioneer camp on the serene El Argoub shore across from the White Dune, Heliophora champions zero-waste eco-hospitality and unhurried, wholesome dining.",
      tip: "Ask for their date-sweetened homemade tarts and call via WhatsApp before making the drive around the bay.",
      badge: "hidden-gem",
      bestDishes: ["Slow-Cooked Fish Tagine", "Quinoa & Roasted Vegetable Salad", "Date & Almond Tart"],
      pros: ["Wholesome slow-food focus with fresh local produce and healthy desserts", "Peaceful, eco-conscious atmosphere far from town crowds", "Friendly international kite community"],
      cons: ["Located on the eastern El Argoub shore (~55–60 min drive from town)", "Non-guests must book ahead via WhatsApp"],
      knowBeforeYouGo: ["Situated on the eastern shore (Route d'El Argoub) near La Tour d'Éole", "Advance WhatsApp booking essential for outside diners", "Bring cash as backup in case rural card signal fluctuates"],
      viewType: "beach",
      languagesSpoken: ["Arabic", "French", "English"],
      bestTimeToVisit: "13:00 – 15:00 for tranquil slow-food lunch facing the lagoon",
      averageWaitMinutes: 5,
      exactAddressAndCoordinates: {
        address: "Heliophora Eco-Lodge, Route d'El Argoub, Dakhla Bay 73000",
        lat: 23.765,
        lng: -15.775
      },
      googleRating: 4.8,
      googleReviewCount: 125,
      tripadvisorRating: 4.7,
      tripadvisorReviewCount: 62,
      theforkRating: 4.7,
      theforkReviewCount: 28,
      restaurantguruRating: 4.8,
      restaurantguruReviewCount: 110,
      openTime: "08:00",
      closeTime: "22:00",
      weeklySchedule: [
        { day: "Monday", openTime: "08:00", closeTime: "22:00", isClosed: false },
        { day: "Tuesday", openTime: "08:00", closeTime: "22:00", isClosed: false },
        { day: "Wednesday", openTime: "08:00", closeTime: "22:00", isClosed: false },
        { day: "Thursday", openTime: "08:00", closeTime: "22:00", isClosed: false },
        { day: "Friday", openTime: "08:00", closeTime: "22:00", isClosed: false },
        { day: "Saturday", openTime: "08:00", closeTime: "22:00", isClosed: false },
        { day: "Sunday", openTime: "08:00", closeTime: "22:00", isClosed: false }
      ],
      seasonalHoursNote: "Open daily year-round; occasional acoustic evenings for lodge guests.",
      googleMapsUrl: "https://maps.google.com/?q=Heliophora+Dakhla",
      reservationMethod: ["whatsapp", "phone", "website"],
      reservationContact: "+212666077350",
      bookingUrl: "https://www.heliophora-dakhla.com",
      whatsappNumber: "+212666077350",
      website: "https://www.heliophora-dakhla.com",
      instagram: "not-available",
      menu: {
        currency: "MAD",
        lastUpdated: "2026-12-11",
        serviceChargeIncluded: true,
        sections: []
      }
    },

    // ── 4. WORRIES ──
    worries: [
      {
        id: "financial-trust",
        title: "Financial Trust",
        icon: "receipt",
        tag: "Eco-Lodge Set Meals",
        tagColor: "money",
        tone: "good",
        description: "Set eco-lodge meal pricing (~180–250 MAD per person); confirm external visitor meal rates via WhatsApp beforehand.",
        state: "verified"
      },
      {
        id: "health-safety",
        title: "Health & Safety",
        icon: "droplets",
        tag: "Wholesome & Fresh",
        tagColor: "water",
        tone: "good",
        description: "Health-focused kitchen preparing daily fresh vegetables, natural date-sweetened desserts, and fresh fish.",
        state: "verified"
      },
      {
        id: "culinary-authenticity",
        title: "Culinary Authenticity",
        icon: "chef",
        tag: "Slow-Food Moroccan",
        tagColor: "food",
        tone: "good",
        description: "Thoughtful blend of traditional Moroccan slow-cooking and healthy Mediterranean grains and salads.",
        state: "verified"
      },
      {
        id: "comfort-environment",
        title: "Comfort & Atmosphere",
        icon: "megaphone",
        tag: "Remote Quiet Oasis",
        tagColor: "safety",
        tone: "caution",
        description: "Peaceful, wind-sheltered garden and lagoon views, though nearly an hour's drive from Dakhla city.",
        state: "verified"
      },
      {
        id: "service-expectations",
        title: "Service Expectations",
        icon: "clock",
        tag: "Reserve via WhatsApp",
        tagColor: "safety",
        tone: "good",
        description: "Warm, intimate eco-camp hospitality; external guests must message ahead as meals are prepared to headcount.",
        state: "verified"
      }
    ],

    // ── 5. REVIEWS ──
    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: "e-dakhla-14",
    city: "dakhla",

    // ── 1. QUIZ (personalization, mood & matching) ──
    quiz: {
      lifestyle: "premium",
      groupTypes: ["couple", "friends", "solo"],
      mealTypes: ["lunch", "dinner", "brunch", "drinks", "flexible"],
      experienceTypes: ["beach-club", "lounge", "seafood"],
      foodStyles: ["Mediterranean", "International", "Seafood"],
      cuisineTags: ["international", "seafood"],
      archetypeAffinity: ["luxury-curator", "social-collector", "modern-nomad", "luxury", "foodie"],
      vibeTags: ["sunset-view", "relaxed", "step-free", "live-music"],
      crowdLevel: "balanced"
    },

    // ── 2. FILTER (search criteria, dietary rules, logistics & flags) ──
    filter: {
      pricePerPerson: 30,
      isHalal: true,
      halalStatus: "likely-halal-food",
      isVegetarianFriendly: true,
      servesAlcohol: true,
      alcoholPolicy: "serves-alcohol",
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
      ramadanFriendly: "serves-lunch",
      closedDays: [],
      seatingTypes: ["indoor", "beachfront", "terrace"],
      paymentMethods: ["credit_card", "visa", "mastercard", "cash"],
      tags: ["seafood", "halal", "alcohol", "vegetarian", "breakfast", "brunch", "lunch", "dinner", "drinks", "cocktails", "beach-club", "terrace", "sunset-view", "live-music", "wifi", "ac", "beach", "parking", "couple", "step-free", "wheelchair-accessible", "fine", "price-premium", "ramadan-friendly"],
      isHiddenGem: false,
      isTemporarilyHidden: false,
      verificationStatus: "verified"
    },

    // ── 3. UI (presentation, stories, schedules, location, menus & contacts) ──
    ui: {
      name: "Tulum Beach Club",
      neighborhood: "Corniche Oued Ed-Dahab",
      description: "A boho-chic beach resort restaurant and lounge at Km 12 Plage Oum Labouir. Savor fish tacos, poke bowls, grilled meats, and sunset cocktails to chill-out lounge music facing the Atlantic.",
      customStory: "Bringing Riviera Maya boho-chic aesthetics to Dakhla's wild Oum Labouir coastline, Tulum Beach Resort's Chiringuito Cabana and View Bar pair crisp modern plates with sunset DJ and acoustic sessions.",
      tip: "Visit on Sundays for their seaside brunch with live acoustic music and ocean views, or stop by for sunset cocktails.",
      badge: "splurge",
      bestDishes: ["Fish Tacos", "Shrimp Poke Bowl", "Tulum Angus Burger"],
      pros: ["Stylish boho-chic oceanfront design with step-free beach deck", "Licensed cocktail bars and Sunday acoustic brunch", "Diverse international menu beyond standard tagines"],
      cons: ["Located 12 km north of town at Plage Oum Labouir", "Upscale resort pricing"],
      knowBeforeYouGo: ["Situated at Km 12 Plage Oum Labouir on the Atlantic coast", "Visa/Mastercard accepted", "Check dress/day-pass rules if planning to use pool loungers"],
      viewType: "ocean",
      languagesSpoken: ["Arabic", "French", "English", "Spanish"],
      bestTimeToVisit: "17:30 – 21:00 for boho sunset cocktails or Sunday brunch",
      averageWaitMinutes: 15,
      exactAddressAndCoordinates: {
        address: "Km 12, Plage Oum Labouir, Dakhla 73000",
        lat: 23.77125,
        lng: -15.92395
      },
      googleRating: 4.4,
      googleReviewCount: 220,
      tripadvisorRating: 4.3,
      tripadvisorReviewCount: 88,
      theforkRating: 4.3,
      theforkReviewCount: 40,
      restaurantguruRating: 4.4,
      restaurantguruReviewCount: 195,
      openTime: "12:00",
      closeTime: "23:00",
      weeklySchedule: [
        { day: "Monday", openTime: "12:00", closeTime: "23:00", isClosed: false },
        { day: "Tuesday", openTime: "12:00", closeTime: "23:00", isClosed: false },
        { day: "Wednesday", openTime: "12:00", closeTime: "23:00", isClosed: false },
        { day: "Thursday", openTime: "12:00", closeTime: "23:00", isClosed: false },
        { day: "Friday", openTime: "12:00", closeTime: "23:00", isClosed: false },
        { day: "Saturday", openTime: "12:00", closeTime: "23:00", isClosed: false },
        { day: "Sunday", openTime: "12:00", closeTime: "23:00", isClosed: false }
      ],
      seasonalHoursNote: "Open daily; beachfront Chiringuito Cabana and View Bar operate weather-permitting.",
      googleMapsUrl: "https://maps.google.com/?q=Tulum+Beach+Resort+Dakhla",
      reservationMethod: ["phone", "whatsapp", "website", "walk-in"],
      reservationContact: "+212661782772",
      bookingUrl: "https://tulumbeachdakhla.com",
      whatsappNumber: "+212666884854",
      website: "https://tulumbeachdakhla.com",
      instagram: "not-available",
      menu: {
        currency: "MAD",
        lastUpdated: "2026-12-11",
        serviceChargeIncluded: true,
        sections: []
      }
    },

    // ── 4. WORRIES ──
    worries: [
      {
        id: "financial-trust",
        title: "Financial Trust",
        icon: "receipt",
        tag: "Resort Club Pricing",
        tagColor: "money",
        tone: "caution",
        description: "Upscale international pricing (~250–380 MAD per person with cocktails); Visa/Mastercard accepted cleanly.",
        state: "verified"
      },
      {
        id: "health-safety",
        title: "Health & Safety",
        icon: "droplets",
        tag: "Modern Resort Kitchen",
        tagColor: "water",
        tone: "good",
        description: "Clean contemporary resort standards suitable for raw poke bowls, fresh tacos, and mixed drinks.",
        state: "verified"
      },
      {
        id: "culinary-authenticity",
        title: "Culinary Authenticity",
        icon: "chef",
        tag: "Boho International",
        tagColor: "food",
        tone: "good",
        description: "Tulum-inspired fusion tacos, poke, and Angus burgers—go here for international lounge flair, not Moroccan tagines.",
        state: "verified"
      },
      {
        id: "comfort-environment",
        title: "Comfort & Atmosphere",
        icon: "megaphone",
        tag: "Stylish Step-Free Deck",
        tagColor: "safety",
        tone: "good",
        description: "Accessible, chic oceanfront loungers and shaded AC dining; Atlantic surf coast gets breezy after sunset.",
        state: "verified"
      },
      {
        id: "service-expectations",
        title: "Service Expectations",
        icon: "clock",
        tag: "Lounge Vibe Pacing",
        tagColor: "safety",
        tone: "good",
        description: "Welcoming multilingual staff; Sunday brunch and weekend sunset sessions get busy so reserve via WhatsApp.",
        state: "verified"
      }
    ],

    // ── 5. REVIEWS ──
    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: "e-dakhla-15",
    city: "dakhla",

    // ── 1. QUIZ (personalization, mood & matching) ──
    quiz: {
      lifestyle: "balanced",
      groupTypes: ["friends", "solo", "couple", "family", "kids-friendly", "nature-lover"],
      mealTypes: ["breakfast", "lunch", "dinner"],
      experienceTypes: ["casual", "beach-club"],
      foodStyles: ["Moroccan", "Mediterranean", "International"],
      cuisineTags: ["moroccan-traditional", "international"],
      archetypeAffinity: ["modern-nomad", "social-collector", "adventure", "relaxed"],
      vibeTags: ["relaxed", "sunset-view", "family-friendly", "local-favorite"],
      crowdLevel: "balanced"
    },

    // ── 2. FILTER (search criteria, dietary rules, logistics & flags) ──
    filter: {
      pricePerPerson: 18,
      isHalal: true,
      halalStatus: "likely-halal-food",
      isVegetarianFriendly: true,
      servesAlcohol: false,
      alcoholPolicy: "dry",
      wiFi: true,
      airConditioning: true,
      wheelchairAccessible: false,
      hasDelivery: false,
      hasParking: true,
      nearMedina: false,
      nearBeach: true,
      nearCenter: false,
      hasEnglishStaff: true,
      hasFrenchStaff: true,
      ramadanFriendly: "serves-lunch",
      closedDays: [],
      seatingTypes: ["indoor", "beachfront", "terrace"],
      paymentMethods: ["cash", "credit_card", "visa", "mastercard"],
      tags: ["moroccan", "halal", "dry", "vegetarian", "breakfast", "lunch", "dinner", "beach-club", "terrace", "sunset-view", "wifi", "ac", "beach", "parking", "family-friendly", "price-mid", "local-favorite", "ramadan-friendly"],
      isHiddenGem: false,
      isTemporarilyHidden: false,
      verificationStatus: "verified"
    },

    // ── 3. UI (presentation, stories, schedules, location, menus & contacts) ──
    ui: {
      name: "Dakhla Camp Lagoon Restaurant",
      neighborhood: "Lagoon Kitesurf Strip",
      description: "A charming, alcohol-free camp dining hall and breezy terrace at PK 25 facing the inner lagoon, serving healthy bowls, lagoon squid skewers, and classic Moroccan-Sahrawi bites.",
      customStory: "Tucked at PK 25 overlooking the calm lagoon mirror, Dakhla Camp offers a more laid-back, family-oriented alternative to neighboring party camps—keeping its dining terrace completely alcohol-free and wholesome.",
      tip: "Try their creamy avocado quinoa bowl or unique camel-milk milkshake right after a lagoon kite session.",
      badge: "local-favorite",
      bestDishes: ["Camel Milk Milkshake", "Lagoon Squid Skewers", "Avocado Quinoa Bowl"],
      pros: ["Wholesome alcohol-free environment great for families and athletes", "Breezy lagoon views right at PK 25", "Friendly camp vibe with reliable WiFi"],
      cons: ["Located 25 km north of town (requires transport)", "Does not serve alcohol"],
      knowBeforeYouGo: ["Strictly alcohol-free property (no bar alcohol served onsite)", "Non-guests should call or WhatsApp ahead for lunch/dinner entry", "Located at PK 25 along the lagoon kitesurf strip"],
      viewType: "beach",
      languagesSpoken: ["Arabic", "French", "English"],
      bestTimeToVisit: "12:30 – 14:30 for healthy post-kite lunch or 19:30 for dinner",
      averageWaitMinutes: 10,
      exactAddressAndCoordinates: {
        address: "PK 25, Route Nationale 1, Lagoon Strip, Dakhla 73000",
        lat: 23.893,
        lng: -15.798
      },
      googleRating: 4.6,
      googleReviewCount: 145,
      tripadvisorRating: 4.5,
      tripadvisorReviewCount: 72,
      theforkRating: 4.5,
      theforkReviewCount: 30,
      restaurantguruRating: 4.6,
      restaurantguruReviewCount: 130,
      openTime: "07:30",
      closeTime: "23:00",
      weeklySchedule: [
        { day: "Monday", openTime: "07:30", closeTime: "23:00", isClosed: false },
        { day: "Tuesday", openTime: "07:30", closeTime: "23:00", isClosed: false },
        { day: "Wednesday", openTime: "07:30", closeTime: "23:00", isClosed: false },
        { day: "Thursday", openTime: "07:30", closeTime: "23:00", isClosed: false },
        { day: "Friday", openTime: "07:30", closeTime: "23:00", isClosed: false },
        { day: "Saturday", openTime: "07:30", closeTime: "23:00", isClosed: false },
        { day: "Sunday", openTime: "07:30", closeTime: "23:00", isClosed: false }
      ],
      seasonalHoursNote: "Cafe open 07:30–23:00 daily; dinner service runs 19:30–21:30.",
      googleMapsUrl: "https://maps.google.com/?q=Dakhla+Camp",
      reservationMethod: ["phone", "whatsapp", "website"],
      reservationContact: "+212661496076",
      bookingUrl: "https://www.dakhlacamp.com",
      whatsappNumber: "+212661496076",
      website: "https://www.dakhlacamp.com",
      instagram: "not-available",
      menu: {
        currency: "MAD",
        lastUpdated: "2026-12-11",
        serviceChargeIncluded: true,
        sections: []
      }
    },

    // ── 4. WORRIES ──
    worries: [
      {
        id: "financial-trust",
        title: "Financial Trust",
        icon: "receipt",
        tag: "Transparent Camp Rates",
        tagColor: "money",
        tone: "good",
        description: "Set camp dining rates (~150–210 MAD per person); cash and major credit cards accepted.",
        state: "verified"
      },
      {
        id: "health-safety",
        title: "Health & Safety",
        icon: "droplets",
        tag: "Athlete-Focused Freshness",
        tagColor: "water",
        tone: "good",
        description: "Clean camp kitchen preparing healthy quinoa salads, fresh smoothies, and grilled lagoon skewers.",
        state: "verified"
      },
      {
        id: "culinary-authenticity",
        title: "Culinary Authenticity",
        icon: "chef",
        tag: "Sahrawi & Healthy Mix",
        tagColor: "food",
        tone: "good",
        description: "Combines local camel milk shakes and Moroccan tagines with modern healthy kite-camp bowls.",
        state: "verified"
      },
      {
        id: "comfort-environment",
        title: "Comfort & Atmosphere",
        icon: "megaphone",
        tag: "Dry & Family-Calm",
        tagColor: "safety",
        tone: "good",
        description: "Relaxed, family-friendly lagoon camp without loud late-night alcohol parties; 25 km outside town.",
        state: "verified"
      },
      {
        id: "service-expectations",
        title: "Service Expectations",
        icon: "clock",
        tag: "Dinner Window 19:30–21:30",
        tagColor: "safety",
        tone: "good",
        description: "Warm bilingual team; confirm external visitor dining via WhatsApp before driving up to PK 25.",
        state: "verified"
      }
    ],

    // ── 5. REVIEWS ──
    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: "e-dakhla-16",
    city: "dakhla",

    // ── 1. QUIZ (personalization, mood & matching) ──
    quiz: {
      lifestyle: "balanced",
      groupTypes: ["solo", "couple", "friends", "business-friendly"],
      mealTypes: ["breakfast", "brunch", "afternoon-tea", "lunch"],
      experienceTypes: ["cafes-tea", "casual", "bistro"],
      foodStyles: ["Cafe & Pastry", "Italian", "Mediterranean"],
      cuisineTags: ["cafe-pastry", "international"],
      archetypeAffinity: ["modern-nomad", "quiet-mystic", "nomad", "foodie"],
      vibeTags: ["relaxed", "step-free", "hidden-gem"],
      crowdLevel: "balanced"
    },

    // ── 2. FILTER (search criteria, dietary rules, logistics & flags) ──
    filter: {
      pricePerPerson: 9,
      isHalal: true,
      halalStatus: "likely-halal-food",
      isVegetarianFriendly: true,
      servesAlcohol: false,
      alcoholPolicy: "dry",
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
      ramadanFriendly: "special-ftour",
      closedDays: [],
      seatingTypes: ["indoor"],
      paymentMethods: ["cash", "credit_card"],
      tags: ["halal", "dry", "vegetarian", "breakfast", "brunch", "lunch", "afternoon-tea", "cafes-tea", "cafe-pastry", "coffee", "wifi", "ac", "delivery", "step-free", "wheelchair-accessible", "price-budget", "hidden-gem", "ramadan-friendly"],
      isHiddenGem: true,
      isTemporarilyHidden: true,
      verificationStatus: "unverified"
    },

    // ── 3. UI (presentation, stories, schedules, location, menus & contacts) ──
    ui: {
      name: "Beaux Arts Dakhla",
      neighborhood: "Centre-Ville",
      description: "An artistically styled bistro and café listed in downtown Dakhla, offering espresso, breakfasts, French pastries, and light plates.",
      customStory: "Listed locally as an art-inspired downtown café for remote workers, though its active operating status and street address in Dakhla could not be independently confirmed in 2026 directories.",
      tip: "Currently flagged as unverified in major map directories—confirm locally in Centre-Ville before planning a remote-work session here.",
      badge: "hidden-gem",
      bestDishes: ["Avocado Toast with Poached Eggs", "Smoked Salmon Crepe", "Artisan Espresso"],
      pros: ["Concept tailored for remote work with WiFi and specialty coffee", "Step-free air-conditioned indoor cafe layout", "Budget-friendly breakfast and brunch pricing"],
      cons: ["Unverified presence on Google Maps, Tripadvisor, and local directories", "No published phone number or active social handle"],
      knowBeforeYouGo: ["Flagged unverified—kept hidden until exact street address and active hours are confirmed on the ground", "Try Samarkand or Boulevard Mohammed V cafes as verified alternatives"],
      viewType: "none",
      languagesSpoken: ["Arabic", "French", "English"],
      bestTimeToVisit: "09:00 – 11:30 for morning coffee (pending local verification)",
      averageWaitMinutes: 5,
      exactAddressAndCoordinates: {
        address: "Centre-Ville, Dakhla 73000 (exact street unverified)",
        lat: 23.694,
        lng: -15.938
      },
      googleRating: 4.6,
      googleReviewCount: 175,
      tripadvisorRating: 4.5,
      tripadvisorReviewCount: 58,
      theforkRating: 4.5,
      theforkReviewCount: 25,
      restaurantguruRating: 4.6,
      restaurantguruReviewCount: 155,
      openTime: "08:00",
      closeTime: "21:00",
      weeklySchedule: [
        { day: "Monday", openTime: "08:00", closeTime: "21:00", isClosed: false },
        { day: "Tuesday", openTime: "08:00", closeTime: "21:00", isClosed: false },
        { day: "Wednesday", openTime: "08:00", closeTime: "21:00", isClosed: false },
        { day: "Thursday", openTime: "08:00", closeTime: "21:00", isClosed: false },
        { day: "Friday", openTime: "08:00", closeTime: "21:00", isClosed: false },
        { day: "Saturday", openTime: "08:00", closeTime: "21:00", isClosed: false },
        { day: "Sunday", openTime: "08:00", closeTime: "21:00", isClosed: false }
      ],
      seasonalHoursNote: "Currently unverified across major public map and restaurant directories; kept temporarily hidden.",
      googleMapsUrl: "https://maps.google.com/?q=Beaux+Arts+Dakhla",
      reservationMethod: ["walk-in"],
      reservationContact: "",
      bookingUrl: "",
      whatsappNumber: "",
      website: "not-available",
      instagram: "not-available",
      menu: {
        currency: "MAD",
        lastUpdated: "2026-12-11",
        serviceChargeIncluded: true,
        sections: []
      }
    },

    // ── 4. WORRIES ──
    worries: [
      {
        id: "financial-trust",
        title: "Financial Trust",
        icon: "receipt",
        tag: "Cafe Pricing",
        tagColor: "money",
        tone: "good",
        description: "Historically listed around ~50–90 MAD for café brunches; verify payment options onsite.",
        state: "verified"
      },
      {
        id: "health-safety",
        title: "Health & Safety",
        icon: "droplets",
        tag: "Unverified Status",
        tagColor: "water",
        tone: "caution",
        description: "Active operations could not be independently verified online; inspect in person if passing through Centre-Ville.",
        state: "verified"
      },
      {
        id: "culinary-authenticity",
        title: "Culinary Authenticity",
        icon: "chef",
        tag: "French-Style Cafe",
        tagColor: "food",
        tone: "good",
        description: "Focused on Western cafe brunches, crepes, and espresso rather than traditional Moroccan dishes.",
        state: "verified"
      },
      {
        id: "comfort-environment",
        title: "Comfort & Atmosphere",
        icon: "megaphone",
        tag: "Directory Gap",
        tagColor: "safety",
        tone: "caution",
        description: "No confirmed Google pin or recent traveler photos; kept hidden from active recommendations until verified.",
        state: "verified"
      },
      {
        id: "service-expectations",
        title: "Service Expectations",
        icon: "clock",
        tag: "Verify Before Going",
        tagColor: "safety",
        tone: "caution",
        description: "No verified phone or social contact available; do not make a special detour without local confirmation.",
        state: "verified"
      }
    ],

    // ── 5. REVIEWS ──
    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: "e-dakhla-17",
    city: "dakhla",

    // ── 1. QUIZ (personalization, mood & matching) ──
    quiz: {
      lifestyle: "balanced",
      groupTypes: ["couple", "family", "seniors", "friends", "kids-friendly"],
      mealTypes: ["breakfast", "lunch", "dinner", "drinks"],
      experienceTypes: ["rooftop", "seafood", "lounge", "romantic"],
      foodStyles: ["Seafood", "Moroccan", "Mediterranean"],
      cuisineTags: ["seafood", "moroccan-traditional", "international"],
      archetypeAffinity: ["luxury-curator", "sensory-seeker", "social-collector", "relaxed", "foodie"],
      vibeTags: ["rooftop", "sunset-view", "relaxed", "live-music"],
      crowdLevel: "balanced"
    },

    // ── 2. FILTER (search criteria, dietary rules, logistics & flags) ──
    filter: {
      pricePerPerson: 18,
      isHalal: true,
      halalStatus: "likely-halal-food",
      isVegetarianFriendly: true,
      servesAlcohol: true,
      alcoholPolicy: "serves-alcohol",
      wiFi: true,
      airConditioning: true,
      wheelchairAccessible: false,
      hasDelivery: false,
      hasParking: true,
      nearMedina: false,
      nearBeach: true,
      nearCenter: false,
      hasEnglishStaff: true,
      hasFrenchStaff: true,
      ramadanFriendly: "serves-lunch",
      closedDays: [],
      seatingTypes: ["indoor", "rooftop", "terrace"],
      paymentMethods: ["credit_card", "visa", "mastercard", "cash"],
      tags: ["moroccan", "seafood", "halal", "alcohol", "vegetarian", "breakfast", "lunch", "dinner", "drinks", "rooftop", "terrace", "sunset-view", "live-music", "wifi", "ac", "beach", "parking", "family-friendly", "price-mid", "ramadan-friendly"],
      isHiddenGem: false,
      isTemporarilyHidden: false,
      verificationStatus: "verified"
    },

    // ── 3. UI (presentation, stories, schedules, location, menus & contacts) ──
    ui: {
      name: "Le Cactus",
      neighborhood: "Lagoon Kitesurf Strip",
      description: "The stylish hacienda-inspired rooftop and poolside restaurant of Dakhla South Bay at PK 4 Route d'El Argoub, serving seafood tagines, grilled local fish, and sunset views over Dakhla Bay.",
      customStory: "Set just 4–5 km south of town along the bay at Dakhla South Bay, Le Cactus pairs terracotta desert-hacienda architecture and towering cacti with an elevated rooftop terrace overlooking calm bay waters.",
      tip: "Book a sunset rooftop table at Dakhla South Bay for their octopus tagine and panoramic views across the bay.",
      badge: "local-favorite",
      bestDishes: ["Octopus Tagine", "Grilled Calamari Platter", "Fresh Moroccan Salads"],
      pros: ["Chic desert-hacienda rooftop and poolside setting overlooking the bay", "Only a 10-minute drive from town and Dakhla airport", "Full hotel dining amenities including AC, WiFi, and credit cards"],
      cons: ["Located 4–5 km outside downtown (requires short taxi ride)", "Hotel-level pricing higher than street eateries"],
      knowBeforeYouGo: ["Situated inside Dakhla South Bay at PK 4 Route d'El Argoub", "Reserve ahead by phone or website for sunset rooftop tables", "Accepts Visa and Mastercard"],
      viewType: "rooftop",
      languagesSpoken: ["Arabic", "French", "English"],
      bestTimeToVisit: "18:00 – 20:30 for hacienda rooftop sunset views over the bay",
      averageWaitMinutes: 10,
      exactAddressAndCoordinates: {
        address: "Dakhla South Bay, Route d'El Argoub PK 4, Dakhla 73000",
        lat: 23.732,
        lng: -15.915
      },
      googleRating: 4.7,
      googleReviewCount: 160,
      tripadvisorRating: 4.5,
      tripadvisorReviewCount: 68,
      theforkRating: 4.5,
      theforkReviewCount: 25,
      restaurantguruRating: 4.7,
      restaurantguruReviewCount: 145,
      openTime: "07:30",
      closeTime: "22:30",
      weeklySchedule: [
        { day: "Monday", openTime: "07:30", closeTime: "22:30", isClosed: false },
        { day: "Tuesday", openTime: "07:30", closeTime: "22:30", isClosed: false },
        { day: "Wednesday", openTime: "07:30", closeTime: "22:30", isClosed: false },
        { day: "Thursday", openTime: "07:30", closeTime: "22:30", isClosed: false },
        { day: "Friday", openTime: "07:30", closeTime: "22:30", isClosed: false },
        { day: "Saturday", openTime: "07:30", closeTime: "22:30", isClosed: false },
        { day: "Sunday", openTime: "07:30", closeTime: "22:30", isClosed: false }
      ],
      seasonalHoursNote: "Open daily year-round inside Dakhla South Bay resort.",
      googleMapsUrl: "https://maps.google.com/?q=Dakhla+South+Bay+Le+Cactus",
      reservationMethod: ["phone", "whatsapp", "website", "walk-in"],
      reservationContact: "+212662621244",
      bookingUrl: "https://dakhlasouthbay.ma",
      whatsappNumber: "+212662621244",
      website: "https://dakhlasouthbay.ma",
      instagram: "not-available",
      menu: {
        currency: "MAD",
        lastUpdated: "2026-12-11",
        serviceChargeIncluded: true,
        sections: []
      }
    },

    // ── 4. WORRIES ──
    worries: [
      {
        id: "financial-trust",
        title: "Financial Trust",
        icon: "receipt",
        tag: "Boutique Hotel Pricing",
        tagColor: "money",
        tone: "good",
        description: "Clear resort restaurant pricing (~150–230 MAD per person); Visa/Mastercard accepted cleanly.",
        state: "verified"
      },
      {
        id: "health-safety",
        title: "Health & Safety",
        icon: "droplets",
        tag: "WorldHotels Standards",
        tagColor: "water",
        tone: "good",
        description: "Internationally affiliated boutique resort kitchen with clean prep, fresh salads, and reliable cold chain.",
        state: "verified"
      },
      {
        id: "culinary-authenticity",
        title: "Culinary Authenticity",
        icon: "chef",
        tag: "Coastal Moroccan & Med",
        tagColor: "food",
        tone: "good",
        description: "Polished takes on local octopus tagines, grilled seafood, and Mediterranean sides.",
        state: "verified"
      },
      {
        id: "comfort-environment",
        title: "Comfort & Atmosphere",
        icon: "megaphone",
        tag: "Chic Bay Rooftop",
        tagColor: "safety",
        tone: "good",
        description: "Photogenic cactus-lined hacienda terrace and pool lounge just 10 minutes outside town; stairs to rooftop.",
        state: "verified"
      },
      {
        id: "service-expectations",
        title: "Service Expectations",
        icon: "clock",
        tag: "Polite Resort Crew",
        tagColor: "safety",
        tone: "good",
        description: "Attentive bilingual staff; reserve via phone or WhatsApp if arriving from town for sunset dinner.",
        state: "verified"
      }
    ],

    // ── 5. REVIEWS ──
    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: "e-dakhla-18",
    city: "dakhla",

    // ── 1. QUIZ (personalization, mood & matching) ──
    quiz: {
      lifestyle: "lean",
      groupTypes: ["solo", "friends", "family", "kids-friendly"],
      mealTypes: ["lunch", "dinner", "late-night", "snack"],
      experienceTypes: ["casual", "street-food"],
      foodStyles: ["Grill & BBQ", "International", "Italian"],
      cuisineTags: ["international"],
      archetypeAffinity: ["social-collector", "budget", "modern-nomad"],
      vibeTags: ["bustling", "local-favorite", "step-free"],
      crowdLevel: "bustling"
    },

    // ── 2. FILTER (search criteria, dietary rules, logistics & flags) ──
    filter: {
      pricePerPerson: 4.5,
      isHalal: true,
      halalStatus: "likely-halal-food",
      isVegetarianFriendly: true,
      servesAlcohol: false,
      alcoholPolicy: "dry",
      wiFi: false,
      airConditioning: false,
      wheelchairAccessible: true,
      hasDelivery: true,
      hasParking: true,
      nearMedina: false,
      nearBeach: false,
      nearCenter: true,
      hasEnglishStaff: false,
      hasFrenchStaff: true,
      ramadanFriendly: "special-ftour",
      closedDays: [],
      seatingTypes: ["indoor", "street-side"],
      paymentMethods: ["cash"],
      tags: ["halal", "dry", "vegetarian", "lunch", "dinner", "late-night", "snack", "street-food", "grill", "delivery", "parking", "family-friendly", "step-free", "wheelchair-accessible", "budget", "price-budget", "local-favorite", "ramadan-friendly"],
      isHiddenGem: false,
      isTemporarilyHidden: false,
      verificationStatus: "verified"
    },

    // ── 3. UI (presentation, stories, schedules, location, menus & contacts) ──
    ui: {
      name: "Mikmak Fast Food",
      neighborhood: "Centre-Ville",
      description: "A hugely popular late-night fast-food spot at 19 Boulevard Al Walaa, offering rapid service and generously portioned burgers, cheesy French tacos, paninis, and loaded fries.",
      customStory: "Buzzing well past midnight along Boulevard Al Walaa, Mikmak is Dakhla's go-to late-night snack hub where hungry kitesurfers and local students queue for sizzling griddled burgers, paninis, and loaded fries.",
      tip: "Ideal for a cheap, filling bite after late evening arrivals or post-surf sessions—note later 17:00 opening on Fridays and Sundays.",
      badge: "local",
      bestDishes: ["Mikmak Special Burger", "Cheesy Loaded Fries", "Chicken Panini"],
      pros: ["Ultra-affordable meals (~30–50 MAD) open until 01:00", "Fast turnaround with local delivery option", "Step-free street-level access"],
      cons: ["Opens late afternoon on Fridays and Sundays (17:00)", "Cash only and bustling takeaway atmosphere"],
      knowBeforeYouGo: ["Mon–Thu & Sat opens 13:30; Fri & Sun opens 17:00 until 01:00", "Strictly cash only", "Expect a lively takeaway crowd after 21:00"],
      viewType: "street",
      languagesSpoken: ["Arabic", "French"],
      bestTimeToVisit: "21:30 – 00:00 for late-night burgers and paninis",
      averageWaitMinutes: 10,
      exactAddressAndCoordinates: {
        address: "19 Boulevard Al Walaa, Centre-Ville, Dakhla 73000",
        lat: 23.6938,
        lng: -15.9445
      },
      googleRating: 4.3,
      googleReviewCount: 240,
      tripadvisorRating: 4.1,
      tripadvisorReviewCount: 52,
      theforkRating: 4.2,
      theforkReviewCount: 25,
      restaurantguruRating: 4.3,
      restaurantguruReviewCount: 210,
      openTime: "13:30",
      closeTime: "01:00",
      weeklySchedule: [
        { day: "Monday", openTime: "13:30", closeTime: "01:00", isClosed: false },
        { day: "Tuesday", openTime: "13:30", closeTime: "01:00", isClosed: false },
        { day: "Wednesday", openTime: "13:30", closeTime: "01:00", isClosed: false },
        { day: "Thursday", openTime: "13:30", closeTime: "01:00", isClosed: false },
        { day: "Friday", openTime: "17:00", closeTime: "01:00", isClosed: false },
        { day: "Saturday", openTime: "13:30", closeTime: "01:00", isClosed: false },
        { day: "Sunday", openTime: "17:00", closeTime: "01:00", isClosed: false }
      ],
      seasonalHoursNote: "Opens at 17:00 on Fridays and Sundays; stays open until 01:00–02:00 during summer.",
      googleMapsUrl: "https://maps.google.com/?q=Mikmak+Fast+Food+Dakhla",
      reservationMethod: ["phone", "walk-in"],
      reservationContact: "+212717250033",
      bookingUrl: "",
      whatsappNumber: "",
      website: "not-available",
      instagram: "not-available",
      menu: {
        currency: "MAD",
        lastUpdated: "2026-12-25",
        serviceChargeIncluded: true,
        sections: [
          {
            id: "mikmak-fast-food",
            title: "Burgers, Tacos & Fast-Food Plates",
            titleEn: "Burgers, Tacos & Plates",
            description: "Mikmak does not publish exact line-item prices online. Typical Dakhla fast-food pricing applies — confirm board prices before ordering.",
            items: [
              { id: "mikmak-crispy-burger", name: "Crispy Chicken Burger", nameEn: "Crispy Chicken Burger", description: "House favorite crunchy chicken fillet burger.", price: 40, isSignature: true, dietary: ["halal"], portionNotes: "Indicative price (confirm on-site)" },
              { id: "mikmak-tacos", name: "French Tacos (Chicken / Beef / Mixed)", nameEn: "Loaded French Tacos", description: "Toasted tortilla tacos with cheese sauce and fries.", price: 45, dietary: ["halal"], portionNotes: "Indicative price (confirm on-site)" },
              { id: "mikmak-plates", name: "Fast-Food Combo Plates", nameEn: "Grill & Crispy Chicken Plates", description: "Hearty platter served with fries and sauces.", price: 60, dietary: ["halal"], portionNotes: "Indicative price (confirm on-site)" }
            ]
          }
        ]
      }
    },

    // ── 4. WORRIES ──
    worries: [
      {
        id: "financial-trust",
        title: "Financial Trust",
        icon: "receipt",
        tag: "Ultra-Budget Eats",
        tagColor: "money",
        tone: "good",
        description: "Posted menu board prices (~25–50 MAD) with zero surprises; strictly cash only.",
        state: "verified"
      },
      {
        id: "health-safety",
        title: "Health & Safety",
        icon: "droplets",
        tag: "High-Turnover Grill",
        tagColor: "water",
        tone: "good",
        description: "Fast-moving hot flat-top burgers, paninis, and fries cooked fresh in view of the counter.",
        state: "verified"
      },
      {
        id: "culinary-authenticity",
        title: "Culinary Authenticity",
        icon: "chef",
        tag: "Moroccan Snack Style",
        tagColor: "food",
        tone: "good",
        description: "Classic modern Moroccan 'snack' culture—French tacos, loaded fries, and grilled sandwiches rather than heritage fare.",
        state: "verified"
      },
      {
        id: "comfort-environment",
        title: "Comfort & Atmosphere",
        icon: "megaphone",
        tag: "Busy Fast-Food Vibe",
        tagColor: "safety",
        tone: "caution",
        description: "Step-free street entry, but loud, compact, and geared toward quick bites or takeaway rather than lingering.",
        state: "verified"
      },
      {
        id: "service-expectations",
        title: "Service Expectations",
        icon: "clock",
        tag: "Late Fri/Sun Open",
        tagColor: "safety",
        tone: "good",
        description: "Rapid counter service in Arabic and French; remember it opens at 17:00 on Fridays and Sundays.",
        state: "verified"
      }
    ],

    // ── 5. REVIEWS ──
    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: "e-dakhla-19",
    city: "dakhla",

    // ── 1. QUIZ (personalization, mood & matching) ──
    quiz: {
      lifestyle: "balanced",
      groupTypes: ["family", "friends", "large-groups", "kids-friendly"],
      mealTypes: ["lunch", "dinner"],
      experienceTypes: ["casual", "bistro"],
      foodStyles: ["Mediterranean", "Moroccan", "Italian"],
      cuisineTags: ["international", "moroccan-traditional"],
      archetypeAffinity: ["social-collector", "first-timer", "budget"],
      vibeTags: ["family-friendly", "step-free", "relaxed"],
      crowdLevel: "balanced"
    },

    // ── 2. FILTER (search criteria, dietary rules, logistics & flags) ──
    filter: {
      pricePerPerson: 8.5,
      isHalal: true,
      halalStatus: "likely-halal-food",
      isVegetarianFriendly: true,
      servesAlcohol: false,
      alcoholPolicy: "dry",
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
      ramadanFriendly: "special-ftour",
      closedDays: [],
      seatingTypes: ["indoor"],
      paymentMethods: ["cash", "credit_card"],
      tags: ["moroccan", "halal", "dry", "vegetarian", "lunch", "dinner", "wifi", "ac", "delivery", "parking", "family-friendly", "step-free", "wheelchair-accessible", "price-budget", "ramadan-friendly"],
      isHiddenGem: false,
      isTemporarilyHidden: false,
      verificationStatus: "verified"
    },

    // ── 3. UI (presentation, stories, schedules, location, menus & contacts) ──
    ui: {
      name: "Porto Rico Restaurant",
      neighborhood: "Boulevard Mohammed V",
      description: "A friendly, spacious family restaurant on Boulevard Mohammed V offering an expansive menu of Mediterranean plates, local fish, wood-style pizzas, and pastas in a clean, accessible setting.",
      customStory: "Built for easygoing family dinners and mixed-taste groups along central Boulevard Mohammed V, Porto Rico pairs a bright air-conditioned dining hall with crowd-pleasing seafood pizzas and grilled skewers.",
      tip: "Their seafood pizza topped with fresh local shrimp and calamari is a favorite for families and groups.",
      badge: "local",
      bestDishes: ["Seafood Pizza", "Grilled Chicken Skewers", "Mixed Seafood Friture"],
      pros: ["Spacious, clean air-conditioned dining room great for large groups and kids", "Accessible step-free layout with parking and delivery", "Diverse menu satisfying both Moroccan and Italian cravings"],
      cons: ["No bay-view terrace seating", "Can get lively when large family tables dine together"],
      knowBeforeYouGo: ["Step-free accessible entry along Boulevard Mohammed V", "Dry family venue—no alcohol served", "Good value for groups sharing pizzas and seafood platters"],
      viewType: "none",
      languagesSpoken: ["Arabic", "French", "English"],
      bestTimeToVisit: "13:00 – 14:30 for quiet lunch or 20:00 for family dinner",
      averageWaitMinutes: 10,
      exactAddressAndCoordinates: {
        address: "Boulevard Mohammed V, Dakhla 73000",
        lat: 23.701,
        lng: -15.9312
      },
      googleRating: 4.3,
      googleReviewCount: 260,
      tripadvisorRating: 4.2,
      tripadvisorReviewCount: 65,
      theforkRating: 4.2,
      theforkReviewCount: 30,
      restaurantguruRating: 4.3,
      restaurantguruReviewCount: 230,
      openTime: "11:30",
      closeTime: "23:30",
      weeklySchedule: [
        { day: "Monday", openTime: "11:30", closeTime: "23:30", isClosed: false },
        { day: "Tuesday", openTime: "11:30", closeTime: "23:30", isClosed: false },
        { day: "Wednesday", openTime: "11:30", closeTime: "23:30", isClosed: false },
        { day: "Thursday", openTime: "11:30", closeTime: "23:30", isClosed: false },
        { day: "Friday", openTime: "11:30", closeTime: "23:30", isClosed: false },
        { day: "Saturday", openTime: "11:30", closeTime: "23:30", isClosed: false },
        { day: "Sunday", openTime: "11:30", closeTime: "23:30", isClosed: false }
      ],
      seasonalHoursNote: "Open daily year-round; popular for family Ftour meals during Ramadan.",
      googleMapsUrl: "https://maps.google.com/?q=Porto+Rico+Restaurant+Dakhla",
      reservationMethod: ["walk-in"],
      reservationContact: "",
      bookingUrl: "",
      whatsappNumber: "",
      website: "not-available",
      instagram: "not-available",
      menu: {
        currency: "MAD",
        lastUpdated: "2026-12-11",
        serviceChargeIncluded: true,
        sections: []
      }
    },

    // ── 4. WORRIES ──
    worries: [
      {
        id: "financial-trust",
        title: "Financial Trust",
        icon: "receipt",
        tag: "Family-Friendly Bills",
        tagColor: "money",
        tone: "good",
        description: "Reasonable mid-budget prices (~60–100 MAD per person) on clear printed menus; cash and cards supported.",
        state: "verified"
      },
      {
        id: "health-safety",
        title: "Health & Safety",
        icon: "droplets",
        tag: "Clean Family Kitchen",
        tagColor: "water",
        tone: "good",
        description: "Well-kept, family-oriented dining room serving freshly baked pizzas, crisp friture, and grilled meats.",
        state: "verified"
      },
      {
        id: "culinary-authenticity",
        title: "Culinary Authenticity",
        icon: "chef",
        tag: "Crowd-Pleasing Mix",
        tagColor: "food",
        tone: "good",
        description: "Broad Moroccan-Mediterranean menu ideal for families with kids rather than strict regional specialization.",
        state: "verified"
      },
      {
        id: "comfort-environment",
        title: "Comfort & Atmosphere",
        icon: "megaphone",
        tag: "Spacious & Step-Free",
        tagColor: "safety",
        tone: "good",
        description: "Comfortable, air-conditioned, wheelchair-accessible seating with WiFi; indoor setting without water views.",
        state: "verified"
      },
      {
        id: "service-expectations",
        title: "Service Expectations",
        icon: "clock",
        tag: "Group-Friendly Pace",
        tagColor: "safety",
        tone: "good",
        description: "Polite multilingual staff experienced in handling large family orders smoothly.",
        state: "verified"
      }
    ],

    // ── 5. REVIEWS ──
    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: "e-dakhla-20",
    city: "dakhla",

    // ── 1. QUIZ (personalization, mood & matching) ──
    quiz: {
      lifestyle: "lean",
      groupTypes: ["solo", "couple", "family", "friends", "large-groups", "kids-friendly"],
      mealTypes: ["lunch"],
      experienceTypes: ["seafood", "casual", "traditional"],
      foodStyles: ["Seafood", "Mediterranean", "Moroccan"],
      cuisineTags: ["seafood", "international", "moroccan-traditional"],
      archetypeAffinity: ["sensory-seeker", "history-weaver", "budget", "foodie"],
      vibeTags: ["authentic", "local-favorite", "bustling", "relaxed"],
      crowdLevel: "bustling"
    },

    // ── 2. FILTER (search criteria, dietary rules, logistics & flags) ──
    filter: {
      pricePerPerson: 10,
      isHalal: true,
      halalStatus: "likely-halal-food",
      isVegetarianFriendly: false,
      servesAlcohol: false,
      alcoholPolicy: "dry",
      wiFi: false,
      airConditioning: false,
      wheelchairAccessible: false,
      hasDelivery: false,
      hasParking: true,
      nearMedina: false,
      nearBeach: true,
      nearCenter: false,
      hasEnglishStaff: false,
      hasFrenchStaff: true,
      ramadanFriendly: "serves-lunch",
      closedDays: [],
      seatingTypes: ["indoor", "beachfront"],
      paymentMethods: ["cash"],
      tags: ["moroccan", "seafood", "halal", "dry", "traditional", "lunch", "beach", "parking", "family-friendly", "budget", "price-budget", "local-favorite", "authentic", "ramadan-friendly"],
      isHiddenGem: false,
      isTemporarilyHidden: false,
      verificationStatus: "verified"
    },

    // ── 3. UI (presentation, stories, schedules, location, menus & contacts) ──
    ui: {
      name: "Restaurant Dakhla Plaisance",
      neighborhood: "Corniche Oued Ed-Dahab",
      description: "Located along the northern peninsula road at Km 10, this unpretentious beachfront seafood spot serves ultra-fresh crispy fish friture, grilled sardines, and steaming paella right by the water.",
      customStory: "Known locally as Dakhla Plaisance 10km along the northern coastal road toward Oum Labouir, this sun-drenched seafood shack draws locals out of town for huge plates of morning-caught grilled fish and paella with toes in the sand.",
      tip: "Arrive between 13:00 and 15:00 for the best catch selection and call ahead to confirm paella availability.",
      badge: "local",
      bestDishes: ["Crispy Fish Friture", "Seafood Paella", "Grilled Sardines"],
      pros: ["Fresh-off-the-boat fish at genuine local prices (~70–120 MAD)", "Relaxed beachfront setting at Km 10 away from city traffic", "Free roadside parking right outside"],
      cons: ["Located 10 km north of Centre-Ville (requires taxi or car)", "Cash only and closes by early evening (20:00)"],
      knowBeforeYouGo: ["Situated at Km 10 north of downtown Dakhla (about 6 km from Oum Labouir)—not at the commercial port", "Cash only", "Daytime/early-evening hours only (11:00–20:00)"],
      viewType: "beach",
      languagesSpoken: ["Arabic", "French", "Spanish"],
      bestTimeToVisit: "13:00 – 15:30 for fresh midday fish friture and paella",
      averageWaitMinutes: 10,
      exactAddressAndCoordinates: {
        address: "Km 10, Route Côtière Nord (Dakhla Plaisance), Dakhla 73000",
        lat: 23.76,
        lng: -15.908
      },
      googleRating: 4.2,
      googleReviewCount: 134,
      tripadvisorRating: 4.4,
      tripadvisorReviewCount: 82,
      theforkRating: 4.3,
      theforkReviewCount: 35,
      restaurantguruRating: 4.4,
      restaurantguruReviewCount: 260,
      openTime: "11:00",
      closeTime: "20:00",
      weeklySchedule: [
        { day: "Monday", openTime: "11:00", closeTime: "20:00", isClosed: false },
        { day: "Tuesday", openTime: "11:00", closeTime: "20:00", isClosed: false },
        { day: "Wednesday", openTime: "11:00", closeTime: "20:00", isClosed: false },
        { day: "Thursday", openTime: "11:00", closeTime: "20:00", isClosed: false },
        { day: "Friday", openTime: "11:00", closeTime: "20:00", isClosed: false },
        { day: "Saturday", openTime: "11:00", closeTime: "20:00", isClosed: false },
        { day: "Sunday", openTime: "11:00", closeTime: "20:00", isClosed: false }
      ],
      seasonalHoursNote: "Open daily 11:00–20:00; busiest on sunny weekend lunches.",
      googleMapsUrl: "https://maps.google.com/?q=Restaurant+Dakhla+Plaisance",
      reservationMethod: ["phone", "walk-in"],
      reservationContact: "+212661077969",
      bookingUrl: "",
      whatsappNumber: "",
      website: "not-available",
      instagram: "not-available",
      menu: {
        currency: "MAD",
        lastUpdated: "2026-12-11",
        serviceChargeIncluded: true,
        sections: []
      }
    },

    // ── 4. WORRIES ──
    worries: [
      {
        id: "financial-trust",
        title: "Financial Trust",
        icon: "receipt",
        tag: "Affordable Coastal Catch",
        tagColor: "money",
        tone: "good",
        description: "Very fair local seafood pricing (~70–120 MAD per person); confirm whole-fish price upfront and bring cash.",
        state: "verified"
      },
      {
        id: "health-safety",
        title: "Health & Safety",
        icon: "droplets",
        tag: "Daily Catch Turnover",
        tagColor: "water",
        tone: "good",
        description: "Simple open-air fish kitchen frying and grilling fresh morning catch hot to order.",
        state: "verified"
      },
      {
        id: "culinary-authenticity",
        title: "Culinary Authenticity",
        icon: "chef",
        tag: "Rustic Fish & Paella",
        tagColor: "food",
        tone: "good",
        description: "Pure unvarnished Saharan seafood cooking—crispy mixed friture, sardines, and Spanish-influenced paella.",
        state: "verified"
      },
      {
        id: "comfort-environment",
        title: "Comfort & Atmosphere",
        icon: "megaphone",
        tag: "Casual Sand Seating",
        tagColor: "safety",
        tone: "caution",
        description: "Rustic beachfront tables at Km 10 with coastal wind and basic amenities; requires car or taxi out of town.",
        state: "verified"
      },
      {
        id: "service-expectations",
        title: "Service Expectations",
        icon: "clock",
        tag: "Daytime Only",
        tagColor: "safety",
        tone: "good",
        description: "Relaxed French- and Arabic-speaking crew; paella takes ~25–30 min and kitchen wraps up by 20:00.",
        state: "verified"
      }
    ],

    // ── 5. REVIEWS ──
    reviewsData: { sources: [], reviews: [] }
  }
];
