/**
 * =========================================================================
 * MOROCCAN MATE — FOOD (EAT) LISTINGS: CHEFCHAOUEN
 * =========================================================================
 * MASTER TEMPLATE REFERENCE & ALLOWED ARRAY OPTIONS BIBLE
 * Canonical Bible File: src/listings/eat/template.eat.ts
 *
 * This file strictly adheres to the schema and values defined in template.eat.ts.
 * =========================================================================
 */

import type { EatListing } from '../types';

export const chefchaouenEat: EatListing[] = [
  {
    id: "e-chefchaouen-1",
    city: "chefchaouen",

    // ── 1. QUIZ (personalization, mood & matching) ──
    quiz: {
      lifestyle: "lean",
      groupTypes: ["solo", "friends", "family", "kids-friendly"],
      mealTypes: ["lunch", "dinner"],
      experienceTypes: ["traditional", "casual", "rooftop"],
      foodStyles: ["Moroccan", "Berber", "Tagine & Couscous"],
      cuisineTags: ["moroccan-traditional"],
      archetypeAffinity: ["history-weaver", "sensory-seeker", "budget", "first-timer", "culture"],
      vibeTags: ["authentic", "rooftop", "bustling", "local-favorite"],
      crowdLevel: "bustling"
    },

    // ── 2. FILTER (search criteria, dietary rules, logistics & flags) ──
    filter: {
      pricePerPerson: 8,
      isHalal: true,
      halalStatus: "likely-halal-food",
      isVegetarianFriendly: true,
      servesAlcohol: false,
      alcoholPolicy: "dry",
      wiFi: true,
      airConditioning: false,
      wheelchairAccessible: false,
      hasDelivery: false,
      hasParking: false,
      nearMedina: true,
      nearBeach: false,
      nearCenter: true,
      hasEnglishStaff: false,
      hasFrenchStaff: true,
      ramadanFriendly: "special-ftour",
      closedDays: ["monday"],
      seatingTypes: ["indoor", "rooftop"],
      paymentMethods: ["cash"],
      tags: ["moroccan", "halal", "dry", "vegetarian", "traditional", "rooftop", "lunch", "dinner", "medina", "wifi", "family-friendly", "budget", "price-budget", "local-favorite", "authentic", "ramadan-friendly"],
      isHiddenGem: false,
      isTemporarilyHidden: false,
      verificationStatus: "verified"
    },

    // ── 3. UI (presentation, stories, schedules, location, menus & contacts) ──
    ui: {
      name: "Beldi Bab Ssour",
      neighborhood: "Souika",
      description: "Authentic multi-story mountain eatery famed for tender goat tagines, rich fava bean bissara, and genuine Rif home cooking.",
      customStory: "Set inside a three-story blue-washed medina house just inside the historic Bab Ssour gate, this beloved kitchen feels like dining in a Rif family home, sending out steaming clay tagines and hearty bowls of olive-oil-drizzled bissara.",
      tip: "Arrive before 13:30 for lunch; their famous goat tagine regularly sells out early.",
      badge: "local",
      bestDishes: ["Goat Tagine", "Bissara Soup", "Kefta in Tomato Sauce"],
      pros: ["Exceptional authentic mountain flavors", "Unbeatable budget pricing", "Cozy multi-floor medina atmosphere with rooftop terrace"],
      cons: ["Signature goat tagine sells out quickly", "Steep narrow stairs between dining floors"],
      knowBeforeYouGo: ["Closed on Mondays", "Cash only—bring small Moroccan dirham notes", "Steep staircases make upper floors and rooftop unsuitable for limited mobility"],
      viewType: "medina",
      languagesSpoken: ["Arabic", "French", "Spanish"],
      bestTimeToVisit: "12:00 – 13:30 for early lunch before tour groups arrive and goat tagine sells out",
      averageWaitMinutes: 15,
      exactAddressAndCoordinates: {
        address: "31 Rue Benjelloun, Bab Ssour, Chefchaouen 91000",
        lat: 35.16856,
        lng: -5.263473
      },
      googleRating: 4.5,
      googleReviewCount: 1951,
      tripadvisorRating: 4.4,
      tripadvisorReviewCount: 1529,
      theforkRating: 4.4,
      theforkReviewCount: 300,
      restaurantguruRating: 4.8,
      restaurantguruReviewCount: 1681,
      openTime: "11:30",
      closeTime: "22:30",
      weeklySchedule: [
        { day: "Monday", openTime: "11:30", closeTime: "22:30", isClosed: true },
        { day: "Tuesday", openTime: "11:30", closeTime: "22:30", isClosed: false },
        { day: "Wednesday", openTime: "11:30", closeTime: "22:30", isClosed: false },
        { day: "Thursday", openTime: "11:30", closeTime: "22:30", isClosed: false },
        { day: "Friday", openTime: "11:30", closeTime: "22:30", isClosed: false },
        { day: "Saturday", openTime: "11:30", closeTime: "22:30", isClosed: false },
        { day: "Sunday", openTime: "11:30", closeTime: "22:30", isClosed: false }
      ],
      seasonalHoursNote: "Closed Mondays; opens after Friday midday prayers or serves special Ftour during Ramadan.",
      googleMapsUrl: "https://maps.google.com/?q=Beldi+Bab+Ssour+Chefchaouen",
      reservationMethod: ["phone", "whatsapp", "walk-in"],
      reservationContact: "+212660261128",
      bookingUrl: "",
      whatsappNumber: "+212660261128",
      website: "https://babsour.com",
      instagram: "https://instagram.com/babssour",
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
        tag: "Budget Friendly",
        tagColor: "money",
        tone: "good",
        description: "Very reasonable local prices (~40–65 MAD for tagines); clearly printed laminated menus, cash only.",
        state: "verified"
      },
      {
        id: "health-safety",
        title: "Health & Safety",
        icon: "droplets",
        tag: "Fresh Mountain Prep",
        tagColor: "water",
        tone: "good",
        description: "Homestyle family kitchen preparing fresh daily tagines and piping-hot bissara soup straight off the stove.",
        state: "verified"
      },
      {
        id: "culinary-authenticity",
        title: "Culinary Authenticity",
        icon: "chef",
        tag: "Rif Mountain Beldi",
        tagColor: "food",
        tone: "good",
        description: "Authentic Northern Rif culinary heritage; renowned for tender slow-simmered local goat tagine and homemade bread.",
        state: "verified"
      },
      {
        id: "comfort-environment",
        title: "Comfort & Atmosphere",
        icon: "megaphone",
        tag: "Narrow Medina Steps",
        tagColor: "safety",
        tone: "caution",
        description: "Cozy multi-floor blue medina building; steep staircase to upper dining rooms and rooftop requires careful footing.",
        state: "verified"
      },
      {
        id: "service-expectations",
        title: "Service Expectations",
        icon: "clock",
        tag: "Goat Sells Early",
        tagColor: "safety",
        tone: "caution",
        description: "Warm family service; popular goat tagine regularly sells out before 14:00 and rooms fill fast with tour groups.",
        state: "verified"
      }
    ],

    // ── 5. REVIEWS ──
    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: "e-chefchaouen-2",
    city: "chefchaouen",

    // ── 1. QUIZ (personalization, mood & matching) ──
    quiz: {
      lifestyle: "lean",
      groupTypes: ["solo", "couple", "friends", "family", "kids-friendly"],
      mealTypes: ["lunch", "dinner"],
      experienceTypes: ["traditional", "casual"],
      foodStyles: ["Moroccan", "Tagine & Couscous", "Vegetarian/Vegan"],
      cuisineTags: ["moroccan-traditional"],
      archetypeAffinity: ["history-weaver", "quiet-mystic", "budget", "culture", "first-timer"],
      vibeTags: ["authentic", "intimate", "local-favorite", "hidden-gem"],
      crowdLevel: "balanced"
    },

    // ── 2. FILTER (search criteria, dietary rules, logistics & flags) ──
    filter: {
      pricePerPerson: 5,
      isHalal: true,
      halalStatus: "likely-halal-food",
      isVegetarianFriendly: true,
      servesAlcohol: false,
      alcoholPolicy: "dry",
      wiFi: true,
      airConditioning: false,
      wheelchairAccessible: false,
      hasDelivery: false,
      hasParking: false,
      nearMedina: true,
      nearBeach: false,
      nearCenter: true,
      hasEnglishStaff: true,
      hasFrenchStaff: true,
      ramadanFriendly: "serves-lunch",
      closedDays: ["monday"],
      seatingTypes: ["indoor", "terrace", "street-side"],
      paymentMethods: ["cash"],
      tags: ["moroccan", "halal", "dry", "vegetarian", "vegan", "traditional", "terrace", "lunch", "dinner", "medina", "wifi", "budget", "price-budget", "local-favorite", "authentic", "ramadan-friendly"],
      isHiddenGem: false,
      isTemporarilyHidden: false,
      verificationStatus: "verified"
    },

    // ── 3. UI (presentation, stories, schedules, location, menus & contacts) ──
    ui: {
      name: "Restaurant Sofia",
      neighborhood: "Outa El Hammam",
      description: "Cozy, women-run gem tucked off the main square, serving comforting homemade tagines, fresh vegetables, and warm hospitality.",
      customStory: "Operated by local women in a quiet blue alleyway just above Place Outa El Hammam, Restaurant Sofia built a loyal following among backpackers and food lovers for honest family recipes and generous vegetable dishes.",
      tip: "Ask Sofia about her daily vegetable sides and her refreshing homemade iced lemon-mint drink.",
      badge: "local-favorite",
      bestDishes: ["Vegetable Tagine", "Chicken Couscous", "Harira Soup"],
      pros: ["Wholesome home cooking prepared by local women", "Warm personal service", "Excellent vegetarian and vegan choices"],
      cons: ["Very limited outdoor seating", "Closed on Mondays"],
      knowBeforeYouGo: ["Closed on Mondays", "Cash only—no card machine on site", "Located up a short stepped alleyway off Place Outa El Hammam"],
      viewType: "street",
      languagesSpoken: ["Arabic", "French", "English", "Spanish"],
      bestTimeToVisit: "12:30 – 14:00 for fresh lunch couscous or 18:30 for a quiet early dinner",
      averageWaitMinutes: 15,
      exactAddressAndCoordinates: {
        address: "Place Outa Hammam Khadarine, Escalier Roumani, Chefchaouen 91000",
        lat: 35.1692151,
        lng: -5.2612211
      },
      googleRating: 4.5,
      googleReviewCount: 1200,
      tripadvisorRating: 4.5,
      tripadvisorReviewCount: 1042,
      theforkRating: 4.5,
      theforkReviewCount: 250,
      restaurantguruRating: 4.5,
      restaurantguruReviewCount: 2141,
      openTime: "12:00",
      closeTime: "22:30",
      weeklySchedule: [
        { day: "Monday", openTime: "12:00", closeTime: "22:30", isClosed: true },
        { day: "Tuesday", openTime: "12:00", closeTime: "22:30", isClosed: false },
        { day: "Wednesday", openTime: "12:00", closeTime: "22:30", isClosed: false },
        { day: "Thursday", openTime: "12:00", closeTime: "22:30", isClosed: false },
        { day: "Friday", openTime: "12:00", closeTime: "22:30", isClosed: false },
        { day: "Saturday", openTime: "12:00", closeTime: "22:30", isClosed: false },
        { day: "Sunday", openTime: "12:00", closeTime: "22:30", isClosed: false }
      ],
      seasonalHoursNote: "Closed Mondays; hours may shift slightly to 13:00 opening during winter months.",
      googleMapsUrl: "https://maps.google.com/?q=Restaurant+Sofia+Chefchaouen",
      reservationMethod: ["phone", "whatsapp", "walk-in"],
      reservationContact: "+212671286649",
      bookingUrl: "",
      whatsappNumber: "+212671286649",
      website: "not-available",
      instagram: "https://instagram.com/restaurantsofia_chaouen",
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
        tag: "Transparent Value",
        tagColor: "money",
        tone: "good",
        description: "Very affordable fixed menu prices (~35–60 MAD per dish) with no aggressive upselling; cash only.",
        state: "verified"
      },
      {
        id: "health-safety",
        title: "Health & Safety",
        icon: "droplets",
        tag: "Home Kitchen Care",
        tagColor: "water",
        tone: "good",
        description: "Women-run kitchen praised for fresh daily market vegetables, clean preparation, and hot soups.",
        state: "verified"
      },
      {
        id: "culinary-authenticity",
        title: "Culinary Authenticity",
        icon: "chef",
        tag: "True Homestyle",
        tagColor: "food",
        tone: "good",
        description: "Preserves traditional Chaouni home cooking with slow-cooked beef-and-prune tagines and hearty veggie couscous.",
        state: "verified"
      },
      {
        id: "comfort-environment",
        title: "Comfort & Atmosphere",
        icon: "megaphone",
        tag: "Compact Seating",
        tagColor: "safety",
        tone: "caution",
        description: "Small, intimate dining room with only a couple of alley tables outside; steps at Escalier Roumani limit accessibility.",
        state: "verified"
      },
      {
        id: "service-expectations",
        title: "Service Expectations",
        icon: "clock",
        tag: "Made Fresh to Order",
        tagColor: "safety",
        tone: "good",
        description: "Warm, personal hospitality; dishes are cooked fresh so expect a relaxed 20–25 minute wait at dinner rush.",
        state: "verified"
      }
    ],

    // ── 5. REVIEWS ──
    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: "e-chefchaouen-3",
    city: "chefchaouen",

    // ── 1. QUIZ (personalization, mood & matching) ──
    quiz: {
      lifestyle: "balanced",
      groupTypes: ["solo", "friends", "family", "kids-friendly"],
      mealTypes: ["breakfast", "brunch", "lunch", "dinner", "afternoon-tea"],
      experienceTypes: ["cafes-tea", "rooftop", "casual"],
      foodStyles: ["Moroccan", "International", "Cafe & Pastry"],
      cuisineTags: ["moroccan-traditional", "international", "cafe-pastry"],
      archetypeAffinity: ["modern-nomad", "social-collector", "sensory-seeker", "first-timer", "nomad", "culture"],
      vibeTags: ["rooftop", "sunset-view", "live-music", "courtyard", "bustling"],
      crowdLevel: "bustling"
    },

    // ── 2. FILTER (search criteria, dietary rules, logistics & flags) ──
    filter: {
      pricePerPerson: 9.5,
      isHalal: true,
      halalStatus: "likely-halal-food",
      isVegetarianFriendly: true,
      servesAlcohol: false,
      alcoholPolicy: "dry",
      wiFi: true,
      airConditioning: false,
      wheelchairAccessible: false,
      hasDelivery: false,
      hasParking: false,
      nearMedina: true,
      nearBeach: false,
      nearCenter: true,
      hasEnglishStaff: true,
      hasFrenchStaff: true,
      ramadanFriendly: "special-ftour",
      closedDays: [],
      seatingTypes: ["indoor", "rooftop", "courtyard"],
      paymentMethods: ["cash", "credit_card", "visa", "mastercard"],
      tags: ["moroccan", "halal", "dry", "vegetarian", "vegan", "breakfast", "brunch", "lunch", "dinner", "afternoon-tea", "cafes-tea", "coffee", "rooftop", "sunset-view", "live-music", "wifi", "medina", "family-friendly", "price-budget", "ramadan-friendly"],
      isHiddenGem: false,
      isTemporarilyHidden: false,
      verificationStatus: "verified"
    },

    // ── 3. UI (presentation, stories, schedules, location, menus & contacts) ──
    ui: {
      name: "Cafe Clock Chefchaouen",
      neighborhood: "Al Kharrazine",
      description: "Vibrant cultural hub across four blue-washed riad floors, famous for camel burgers, date shakes, storytelling sessions, and 360-degree mountain views.",
      customStory: "Following the success of its Fez and Marrakech cultural cafes, Cafe Clock opened inside a restored four-story Chefchaouen riad on Rue El Kharrazin, uniting Moroccan cooking classes, live Gnawa and Riffian music, and a panoramic rooftop.",
      tip: "Check their weekly blackboard schedule for live Riffian musical evenings and sunset storytelling nights.",
      badge: "local-favorite",
      bestDishes: ["Spiced Camel Burger", "Avocado Date Milkshake", "Shakshuka"],
      pros: ["Stunning 360-degree mountain terrace view", "Active cultural activities and live concerts", "Broad vegetarian and vegan options plus reliable WiFi"],
      cons: ["Can get crowded around sunset", "Prices slightly higher than standard local diners"],
      knowBeforeYouGo: ["Four floors of stairs to reach the top panoramic rooftop", "Accepts Visa and Mastercard", "Different menus for morning breakfast and lunch/dinner"],
      viewType: "panoramic",
      languagesSpoken: ["Arabic", "French", "English"],
      bestTimeToVisit: "16:30 – 19:00 for golden-hour Rif Mountain light from the top terrace",
      averageWaitMinutes: 10,
      exactAddressAndCoordinates: {
        address: "3 Derb Tijani, Rue El Kharrazin, Chefchaouen 91000",
        lat: 35.1696686,
        lng: -5.2630947
      },
      googleRating: 4.5,
      googleReviewCount: 2176,
      tripadvisorRating: 4.5,
      tripadvisorReviewCount: 481,
      theforkRating: 4.5,
      theforkReviewCount: 220,
      restaurantguruRating: 4.7,
      restaurantguruReviewCount: 2176,
      openTime: "09:00",
      closeTime: "22:30",
      weeklySchedule: [
        { day: "Monday", openTime: "09:00", closeTime: "22:30", isClosed: false },
        { day: "Tuesday", openTime: "09:00", closeTime: "22:30", isClosed: false },
        { day: "Wednesday", openTime: "09:00", closeTime: "22:30", isClosed: false },
        { day: "Thursday", openTime: "09:00", closeTime: "22:30", isClosed: false },
        { day: "Friday", openTime: "09:00", closeTime: "22:30", isClosed: false },
        { day: "Saturday", openTime: "09:00", closeTime: "22:30", isClosed: false },
        { day: "Sunday", openTime: "09:00", closeTime: "22:30", isClosed: false }
      ],
      seasonalHoursNote: "Open daily including Ramadan lunch; cultural workshops and evening concerts vary by season.",
      googleMapsUrl: "https://maps.google.com/?q=Cafe+Clock+Chefchaouen",
      reservationMethod: ["phone", "website", "walk-in"],
      reservationContact: "+212539988788",
      bookingUrl: "https://www.cafeclock.com/chefchaouen-gallery",
      whatsappNumber: "",
      website: "https://cafeclock.com",
      instagram: "https://instagram.com/cafeclock",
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
        tag: "Printed Menu & Cards",
        tagColor: "money",
        tone: "good",
        description: "Fixed prices printed clearly (~70–110 MAD per meal) with Visa/Mastercard accepted and itemized receipts.",
        state: "verified"
      },
      {
        id: "health-safety",
        title: "Health & Safety",
        icon: "droplets",
        tag: "High Hygiene Standards",
        tagColor: "water",
        tone: "good",
        description: "Professionally managed kitchen with consistent international hygiene standards, fresh salads, and clean restrooms.",
        state: "verified"
      },
      {
        id: "culinary-authenticity",
        title: "Culinary Authenticity",
        icon: "chef",
        tag: "Modern Moroccan",
        tagColor: "food",
        tone: "good",
        description: "Contemporary spin on Moroccan flavors—signature spiced camel burger sits alongside traditional Berber tagines.",
        state: "verified"
      },
      {
        id: "comfort-environment",
        title: "Comfort & Atmosphere",
        icon: "megaphone",
        tag: "4-Floor Climb",
        tagColor: "safety",
        tone: "caution",
        description: "Artful riad rooms and sunny 360-degree rooftop, though climbing four steep flights is required for the best views.",
        state: "verified"
      },
      {
        id: "service-expectations",
        title: "Service Expectations",
        icon: "clock",
        tag: "Relaxed Cultural Pace",
        tagColor: "safety",
        tone: "good",
        description: "Friendly, English-speaking staff; sunset drinks and live-music nights get lively so book ahead for big groups.",
        state: "verified"
      }
    ],

    // ── 5. REVIEWS ──
    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: "e-chefchaouen-4",
    city: "chefchaouen",

    // ── 1. QUIZ (personalization, mood & matching) ──
    quiz: {
      lifestyle: "balanced",
      groupTypes: ["couple", "family", "seniors", "kids-friendly"],
      mealTypes: ["lunch", "dinner"],
      experienceTypes: ["traditional", "hidden-gem"],
      foodStyles: ["Moroccan", "Tagine & Couscous", "Berber"],
      cuisineTags: ["moroccan-traditional"],
      archetypeAffinity: ["history-weaver", "quiet-mystic", "culture", "first-timer"],
      vibeTags: ["intimate", "authentic", "quiet", "hidden-gem"],
      crowdLevel: "quiet"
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
      airConditioning: false,
      wheelchairAccessible: false,
      hasDelivery: false,
      hasParking: false,
      nearMedina: true,
      nearBeach: false,
      nearCenter: false,
      hasEnglishStaff: false,
      hasFrenchStaff: true,
      ramadanFriendly: "special-ftour",
      closedDays: [],
      seatingTypes: ["indoor", "outdoor"],
      paymentMethods: ["cash"],
      tags: ["moroccan", "halal", "dry", "vegetarian", "traditional", "lunch", "dinner", "wifi", "hidden-gem", "authentic", "price-budget", "ramadan-friendly"],
      isHiddenGem: true,
      isTemporarilyHidden: false,
      verificationStatus: "verified"
    },

    // ── 3. UI (presentation, stories, schedules, location, menus & contacts) ──
    ui: {
      name: "Restaurant Lala Mesouda",
      neighborhood: "Hassan I",
      description: "Domestic-style sanctuary on the upper medina slopes celebrating slow-braised mountain meats, wild Rif herbs, and generational Fassi recipes.",
      customStory: "Tucked away along Avenue Hassan I away from the bustle of Outa El Hammam, Said Bakkali's cozy dining room preserves old Chaouni and Fassi home recipes that local guides quietly recommend to curious food travelers.",
      tip: "Their kitchen prepares rare regional wild herb starters; ask for the chef's seasonal recommendations.",
      badge: "hidden-gem",
      bestDishes: ["Lamb Tagine with Prunes", "Chicken Pastilla", "Tfaya Couscous"],
      pros: ["Peaceful ambiance away from busy squares", "Generous portions of slow-simmered dishes", "Generational Moroccan recipes"],
      cons: ["No panoramic rooftop view", "Dishes are made to order and take extra time"],
      knowBeforeYouGo: ["Located uphill on Avenue Hassan I—wear grippy walking shoes", "Cash only", "Not wheelchair accessible due to narrow entrance steps"],
      viewType: "street",
      languagesSpoken: ["Arabic", "French", "Spanish"],
      bestTimeToVisit: "19:00 – 21:00 for a quiet, unhurried traditional dinner",
      averageWaitMinutes: 15,
      exactAddressAndCoordinates: {
        address: "Avenue Hassan Awal (Hassan I), Chefchaouen 91000",
        lat: 35.170083,
        lng: -5.260417
      },
      googleRating: 4.2,
      googleReviewCount: 563,
      tripadvisorRating: 4.3,
      tripadvisorReviewCount: 495,
      theforkRating: 4.3,
      theforkReviewCount: 120,
      restaurantguruRating: 4.3,
      restaurantguruReviewCount: 563,
      openTime: "10:00",
      closeTime: "23:30",
      weeklySchedule: [
        { day: "Monday", openTime: "10:00", closeTime: "23:30", isClosed: false },
        { day: "Tuesday", openTime: "10:00", closeTime: "23:30", isClosed: false },
        { day: "Wednesday", openTime: "10:00", closeTime: "23:30", isClosed: false },
        { day: "Thursday", openTime: "10:00", closeTime: "23:30", isClosed: false },
        { day: "Friday", openTime: "10:00", closeTime: "23:30", isClosed: false },
        { day: "Saturday", openTime: "10:00", closeTime: "23:30", isClosed: false },
        { day: "Sunday", openTime: "10:00", closeTime: "23:30", isClosed: false }
      ],
      seasonalHoursNote: "Open daily; Friday afternoon features traditional homemade couscous.",
      googleMapsUrl: "https://maps.google.com/?q=Restaurant+Lala+Mesouda+Chefchaouen",
      reservationMethod: ["phone", "walk-in"],
      reservationContact: "+212539989570",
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
        tag: "Fair Local Value",
        tagColor: "money",
        tone: "good",
        description: "Honest pricing (~60–110 MAD per person) on laminated menus; strictly cash only so carry dirhams.",
        state: "verified"
      },
      {
        id: "health-safety",
        title: "Health & Safety",
        icon: "droplets",
        tag: "Slow-Cooked Fresh",
        tagColor: "water",
        tone: "good",
        description: "Clean, intimate domestic-style kitchen serving thoroughly braised meats and freshly simmered harira and lentil soups.",
        state: "verified"
      },
      {
        id: "culinary-authenticity",
        title: "Culinary Authenticity",
        icon: "chef",
        tag: "Deep Heritage",
        tagColor: "food",
        tone: "good",
        description: "Celebrated by local guides for traditional Fassi and Chaouni dishes cooked from scratch rather than tourist shortcuts.",
        state: "verified"
      },
      {
        id: "comfort-environment",
        title: "Comfort & Atmosphere",
        icon: "megaphone",
        tag: "No Rooftop View",
        tagColor: "safety",
        tone: "good",
        description: "Quiet, warmly decorated indoor dining room away from plaza noise, though without terrace panoramas.",
        state: "verified"
      },
      {
        id: "service-expectations",
        title: "Service Expectations",
        icon: "clock",
        tag: "Unhurried Prep",
        tagColor: "safety",
        tone: "caution",
        description: "Courteous French- and Arabic-speaking host; dishes are cooked fresh to order so allow 25–30 minutes.",
        state: "verified"
      }
    ],

    // ── 5. REVIEWS ──
    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: "e-chefchaouen-5",
    city: "chefchaouen",

    // ── 1. QUIZ (personalization, mood & matching) ──
    quiz: {
      lifestyle: "premium",
      groupTypes: ["couple", "business-friendly", "friends"],
      mealTypes: ["breakfast", "lunch", "dinner", "drinks", "flexible"],
      experienceTypes: ["fine-dining", "rooftop", "romantic"],
      foodStyles: ["Mediterranean", "Moroccan", "Seafood"],
      cuisineTags: ["international", "moroccan-traditional", "seafood"],
      archetypeAffinity: ["luxury-curator", "social-collector", "sensory-seeker", "luxury", "first-timer"],
      vibeTags: ["romantic", "rooftop", "sunset-view", "live-music"],
      crowdLevel: "balanced"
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
      airConditioning: true,
      wheelchairAccessible: true,
      hasDelivery: true,
      hasParking: true,
      nearMedina: true,
      nearBeach: false,
      nearCenter: false,
      hasEnglishStaff: true,
      hasFrenchStaff: true,
      ramadanFriendly: "serves-lunch",
      closedDays: [],
      seatingTypes: ["indoor", "rooftop", "terrace"],
      paymentMethods: ["cash", "credit_card", "visa", "mastercard"],
      tags: ["moroccan", "seafood", "halal", "alcohol", "vegetarian", "breakfast", "lunch", "dinner", "drinks", "cocktails", "fine-dining", "rooftop", "terrace", "sunset-view", "live-music", "wifi", "ac", "medina", "delivery", "parking", "couple", "step-free", "wheelchair-accessible", "fine", "price-mid", "ramadan-friendly"],
      isHiddenGem: false,
      isTemporarilyHidden: false,
      verificationStatus: "verified"
    },

    // ── 3. UI (presentation, stories, schedules, location, menus & contacts) ──
    ui: {
      name: "Triana Café & Restaurant",
      neighborhood: "El Ayoun",
      description: "Upscale rooftop restaurant blending Spanish-Andalusian culinary heritage with local mountain ingredients, cocktails, Moroccan wine, and sweeping sunset panoramas.",
      customStory: "Named after Seville's historic Triana quarter, this Ras El Maa-side rooftop bridges the culinary traditions of Andalusia and Northern Morocco—pairing fresh Mediterranean fish and tapas with Moroccan wines and evening flamenco or Andalusian music.",
      tip: "Reserve an upper rooftop table before sunset for sweeping valley views paired with chilled Moroccan wine and live evening music.",
      badge: "splurge",
      bestDishes: ["Hot Goat Cheese with Honey & Walnuts", "Seafood Paella", "Grilled Sea Bass"],
      pros: ["One of the rare licensed spots near the medina serving wine and cocktails", "Exceptional panoramic sunset views and live music", "Refined Mediterranean-Andalusian menu with card payments"],
      cons: ["Higher price tag than standard medina establishments", "Can get breezy on the terrace in cooler evenings"],
      knowBeforeYouGo: ["Situated near Ras El Maa on the eastern edge—easy taxi drop-off", "Credit cards (Visa/Mastercard) accepted", "Mixed recent reviews on traditional Moroccan tagines—stick to Spanish/seafood plates and tapas"],
      viewType: "panoramic",
      languagesSpoken: ["Arabic", "French", "English", "Spanish"],
      bestTimeToVisit: "18:00 – 21:30 for sunset terrace views and live nightly music",
      averageWaitMinutes: 15,
      exactAddressAndCoordinates: {
        address: "Rue Aljanah Al Akhdar, near Ras El Maa, Chefchaouen 91000",
        lat: 35.168375,
        lng: -5.26048
      },
      googleRating: 3.8,
      googleReviewCount: 1605,
      tripadvisorRating: 3.6,
      tripadvisorReviewCount: 264,
      theforkRating: 3.6,
      theforkReviewCount: 80,
      restaurantguruRating: 4.9,
      restaurantguruReviewCount: 1837,
      openTime: "08:00",
      closeTime: "22:30",
      weeklySchedule: [
        { day: "Monday", openTime: "08:00", closeTime: "22:30", isClosed: false },
        { day: "Tuesday", openTime: "08:00", closeTime: "22:30", isClosed: false },
        { day: "Wednesday", openTime: "08:00", closeTime: "22:30", isClosed: false },
        { day: "Thursday", openTime: "08:00", closeTime: "22:30", isClosed: false },
        { day: "Friday", openTime: "08:00", closeTime: "22:30", isClosed: false },
        { day: "Saturday", openTime: "08:00", closeTime: "22:30", isClosed: false },
        { day: "Sunday", openTime: "08:00", closeTime: "22:30", isClosed: false }
      ],
      seasonalHoursNote: "Open daily from 08:00 for breakfast through dinner; terrace heaters available on cool winter nights.",
      googleMapsUrl: "https://maps.google.com/?q=Restaurant+Triana+Chefchaouen",
      reservationMethod: ["phone", "whatsapp", "website", "online", "walk-in"],
      reservationContact: "+212665700504",
      bookingUrl: "https://triana.ma",
      whatsappNumber: "+212665700504",
      website: "https://triana.ma",
      instagram: "https://instagram.com/trianarestaurant",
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
        tag: "Upscale Pricing",
        tagColor: "money",
        tone: "caution",
        description: "Noticeably pricier than medina cafes (~200–300 MAD per person with wine/cocktails); accepts credit cards with itemized bills.",
        state: "verified"
      },
      {
        id: "health-safety",
        title: "Health & Safety",
        icon: "droplets",
        tag: "Modern Kitchen",
        tagColor: "water",
        tone: "good",
        description: "Full-service restaurant standards with clean restrooms, filtered ice for cocktails, and fresh coastal seafood deliveries.",
        state: "verified"
      },
      {
        id: "culinary-authenticity",
        title: "Culinary Authenticity",
        icon: "chef",
        tag: "Andalusian Fusion",
        tagColor: "food",
        tone: "good",
        description: "Strongest on Spanish-Mediterranean paella, tapas, and grilled fish; some diners find traditional Moroccan tagines less consistent.",
        state: "verified"
      },
      {
        id: "comfort-environment",
        title: "Comfort & Atmosphere",
        icon: "megaphone",
        tag: "Breezy Rooftop",
        tagColor: "safety",
        tone: "good",
        description: "Spacious, romantic multi-terrace setting overlooking the valley and Spanish Mosque; bring a light jacket after dusk.",
        state: "verified"
      },
      {
        id: "service-expectations",
        title: "Service Expectations",
        icon: "clock",
        tag: "Slow Peak Pacing",
        tagColor: "safety",
        tone: "caution",
        description: "Welcoming multilingual team, though food pacing can slow noticeably during busy weekend sunset hours.",
        state: "verified"
      }
    ],

    // ── 5. REVIEWS ──
    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: "e-chefchaouen-6",
    city: "chefchaouen",

    // ── 1. QUIZ (personalization, mood & matching) ──
    quiz: {
      lifestyle: "balanced",
      groupTypes: ["family", "couple", "friends", "large-groups", "kids-friendly"],
      mealTypes: ["lunch", "dinner"],
      experienceTypes: ["traditional", "rooftop"],
      foodStyles: ["Moroccan", "Tagine & Couscous", "Mediterranean"],
      cuisineTags: ["moroccan-traditional"],
      archetypeAffinity: ["social-collector", "history-weaver", "first-timer", "culture"],
      vibeTags: ["rooftop", "sunset-view", "family-friendly", "bustling"],
      crowdLevel: "bustling"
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
      airConditioning: false,
      wheelchairAccessible: false,
      hasDelivery: false,
      hasParking: false,
      nearMedina: true,
      nearBeach: false,
      nearCenter: true,
      hasEnglishStaff: true,
      hasFrenchStaff: true,
      ramadanFriendly: "serves-lunch",
      closedDays: [],
      seatingTypes: ["indoor", "rooftop"],
      paymentMethods: ["cash", "credit_card", "visa", "mastercard"],
      tags: ["moroccan", "halal", "dry", "vegetarian", "traditional", "rooftop", "sunset-view", "lunch", "dinner", "medina", "wifi", "family-friendly", "price-budget", "ramadan-friendly"],
      isHiddenGem: false,
      isTemporarilyHidden: false,
      verificationStatus: "verified"
    },

    // ── 3. UI (presentation, stories, schedules, location, menus & contacts) ──
    ui: {
      name: "Restaurant Aladdin",
      neighborhood: "Outa El Hammam",
      description: "Charming multi-level landmark on the main square with an Arabian Nights feel, spectacular Kasbah views, and sweet pastillas.",
      customStory: "Operating since 1995 across six decorated floors directly facing Chefchaouen's red-walled Kasbah, Casa Aladdin's lantern-lit archways and costumed waitstaff make it one of Place Outa El Hammam's most theatrical dinner stops.",
      tip: "Sit by the roaring fireplace on the middle floors during chilly mountain winter evenings, or climb to the top deck for Kasbah minaret views.",
      badge: "local",
      bestDishes: ["Chicken Pastilla", "Lamb Tagine with Almonds", "Eggplant Zaalouk"],
      pros: ["Direct views of the Kasbah minaret and main square", "Cozy fireplaces on lower levels for cold mountain days", "Quick and dependable service"],
      cons: ["Feels touristy due to prime central square location", "Top terrace fills quickly at sunset"],
      knowBeforeYouGo: ["Six floors connected only by narrow stairs—no elevator", "Higher prices than backstreet medina spots (~75–120 MAD per main)", "Accepts major credit cards"],
      viewType: "medina",
      languagesSpoken: ["Arabic", "French", "English", "Spanish"],
      bestTimeToVisit: "18:00 – 20:30 for lit-up Kasbah views from the upper terrace",
      averageWaitMinutes: 10,
      exactAddressAndCoordinates: {
        address: "17 Rue Targui, Place Outa El Hammam, Chefchaouen 91000",
        lat: 35.1692,
        lng: -5.2621
      },
      googleRating: 3.9,
      googleReviewCount: 916,
      tripadvisorRating: 4.0,
      tripadvisorReviewCount: 1540,
      theforkRating: 4.0,
      theforkReviewCount: 300,
      restaurantguruRating: 4.0,
      restaurantguruReviewCount: 916,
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
      seasonalHoursNote: "Open daily year-round; indoor fireplaces lit throughout winter evenings.",
      googleMapsUrl: "https://maps.google.com/?q=Aladdin+Restaurant+Chefchaouen",
      reservationMethod: ["phone", "walk-in"],
      reservationContact: "+212539989071",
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
        tag: "Tourist-Square Pricing",
        tagColor: "money",
        tone: "caution",
        description: "Priced for its central Kasbah location (~75–120 MAD mains); fixed-price 3-course menus are clear and cards are accepted.",
        state: "verified"
      },
      {
        id: "health-safety",
        title: "Health & Safety",
        icon: "droplets",
        tag: "Established Kitchen",
        tagColor: "water",
        tone: "good",
        description: "Longstanding high-turnover kitchen since 1995 serving hot tagines, cooked salads, and well-maintained facilities.",
        state: "verified"
      },
      {
        id: "culinary-authenticity",
        title: "Culinary Authenticity",
        icon: "chef",
        tag: "Crowd-Pleasing Classics",
        tagColor: "food",
        tone: "good",
        description: "Dependable Moroccan staples like sweet-savory pastilla and tagines tailored for international travelers; stick to classic meats over seafood.",
        state: "verified"
      },
      {
        id: "comfort-environment",
        title: "Comfort & Atmosphere",
        icon: "megaphone",
        tag: "Many Steep Stairs",
        tagColor: "safety",
        tone: "caution",
        description: "Atmospheric lantern-lit interiors and great views, but climbing six narrow floors to the rooftop can be tiring.",
        state: "verified"
      },
      {
        id: "service-expectations",
        title: "Service Expectations",
        icon: "clock",
        tag: "Fast Multilingual",
        tagColor: "safety",
        tone: "good",
        description: "Attentive multilingual servers handle large groups smoothly; terrace tables fill fast around sunset.",
        state: "verified"
      }
    ],

    // ── 5. REVIEWS ──
    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: "e-chefchaouen-7",
    city: "chefchaouen",

    // ── 1. QUIZ (personalization, mood & matching) ──
    quiz: {
      lifestyle: "balanced",
      groupTypes: ["family", "couple", "seniors", "kids-friendly"],
      mealTypes: ["lunch", "dinner"],
      experienceTypes: ["traditional", "casual"],
      foodStyles: ["Moroccan", "Tagine & Couscous"],
      cuisineTags: ["moroccan-traditional"],
      archetypeAffinity: ["history-weaver", "social-collector", "first-timer", "culture"],
      vibeTags: ["authentic", "family-friendly", "courtyard", "bustling"],
      crowdLevel: "bustling"
    },

    // ── 2. FILTER (search criteria, dietary rules, logistics & flags) ──
    filter: {
      pricePerPerson: 9.5,
      isHalal: true,
      halalStatus: "likely-halal-food",
      isVegetarianFriendly: true,
      servesAlcohol: false,
      alcoholPolicy: "dry",
      wiFi: true,
      airConditioning: true,
      wheelchairAccessible: false,
      hasDelivery: false,
      hasParking: false,
      nearMedina: true,
      nearBeach: false,
      nearCenter: true,
      hasEnglishStaff: false,
      hasFrenchStaff: true,
      ramadanFriendly: "serves-lunch",
      closedDays: [],
      seatingTypes: ["indoor", "courtyard"],
      paymentMethods: ["cash", "credit_card", "visa", "mastercard"],
      tags: ["moroccan", "halal", "dry", "vegetarian", "traditional", "courtyard", "lunch", "dinner", "medina", "wifi", "ac", "family-friendly", "price-budget", "authentic", "ramadan-friendly"],
      isHiddenGem: false,
      isTemporarilyHidden: false,
      verificationStatus: "verified"
    },

    // ── 3. UI (presentation, stories, schedules, location, menus & contacts) ──
    ui: {
      name: "Casa Hassan",
      neighborhood: "Outa El Hammam",
      description: "Cozy, textile-decorated institution with a roaring open fireplace, highly regarded for its fresh Friday-only traditional beef couscous.",
      customStory: "Welcoming travelers to Chefchaouen for over three decades, Casa Hassan pairs bright blue-painted dining rooms hung with handwoven Rif blankets and an open kitchen hearth where chefs slow-cook mountain classics.",
      tip: "They only serve their legendary, slow-steamed traditional couscous on Fridays—plan your visit accordingly.",
      badge: "local",
      bestDishes: ["Friday Beef Couscous", "Preserved Lemon Chicken Tagine", "Goat Cheese Salad"],
      pros: ["Longstanding medina institution with warm hospitality", "Atmospheric interior around open hearths", "Excellent Friday couscous and Rif goat cheese salad"],
      cons: ["Can feel warm near the hearth in summer afternoons", "Limited seating during peak Friday lunch hours"],
      knowBeforeYouGo: ["Traditional couscous is served exclusively on Fridays", "Multi-level traditional house—expect interior steps", "Accepts Visa/Mastercard as well as cash"],
      viewType: "courtyard",
      languagesSpoken: ["Arabic", "French", "Spanish"],
      bestTimeToVisit: "13:00 on Fridays for authentic steamed couscous, or 19:30 for fireside dinner",
      averageWaitMinutes: 15,
      exactAddressAndCoordinates: {
        address: "22 Rue Targui, Quartier Andalouse, Chefchaouen 91000",
        lat: 35.16946,
        lng: -5.26209
      },
      googleRating: 4.3,
      googleReviewCount: 850,
      tripadvisorRating: 4.3,
      tripadvisorReviewCount: 1180,
      theforkRating: 4.3,
      theforkReviewCount: 320,
      restaurantguruRating: 4.3,
      restaurantguruReviewCount: 850,
      openTime: "12:00",
      closeTime: "22:00",
      weeklySchedule: [
        { day: "Monday", openTime: "12:00", closeTime: "22:00", isClosed: false },
        { day: "Tuesday", openTime: "12:00", closeTime: "22:00", isClosed: false },
        { day: "Wednesday", openTime: "12:00", closeTime: "22:00", isClosed: false },
        { day: "Thursday", openTime: "12:00", closeTime: "22:00", isClosed: false },
        { day: "Friday", openTime: "12:00", closeTime: "22:00", isClosed: false },
        { day: "Saturday", openTime: "12:00", closeTime: "22:00", isClosed: false },
        { day: "Sunday", openTime: "12:00", closeTime: "22:00", isClosed: false }
      ],
      seasonalHoursNote: "Open daily; Friday lunch is busiest for their signature weekly couscous.",
      googleMapsUrl: "https://maps.google.com/?q=Casa+Hassan+Chefchaouen",
      reservationMethod: ["phone", "website", "walk-in"],
      reservationContact: "+212539986153",
      bookingUrl: "https://casahassan.com",
      whatsappNumber: "",
      website: "https://casahassan.com",
      instagram: "not-available",
      menu: {
        currency: "MAD",
        lastUpdated: "2026-12-25",
        serviceChargeIncluded: true,
        sections: [
          {
            id: "ch-tagines",
            title: "Farm-to-Table Moroccan Classics",
            titleEn: "Moroccan Tagines, Pastilla & Couscous",
            description: "Cooked with organic Rif farm produce (Restaurant Tissemlal at Casa Hassan). Exact printed prices change seasonally; average spend is 90–150 MAD per person.",
            items: [
              { id: "ch-veg-tagine", name: "Vegetable Tagine", nameEn: "Organic Rif Vegetable Tagine", description: "Slow-cooked seasonal vegetables sourced from Casa Hassan's own Rif farm.", price: 85, dietary: ["halal", "vegan", "gluten-free", "dairy-free"], portionNotes: "Indicative price (tagines 80–110 MAD)" },
              { id: "ch-chicken-pastilla", name: "Chicken or Vegetable Pastilla", nameEn: "Chicken or Vegetable Pastilla", description: "Crispy golden warqa pastry dusted with cinnamon and toasted almonds.", price: 90, isSignature: true, dietary: ["halal"], portionNotes: "Indicative price (80–100 MAD)" },
              { id: "ch-meat-tagine", name: "Traditional Meat Tagine", nameEn: "Slow-Cooked Beef or Lamb Tagine", description: "Warming Moroccan tagine prepared over the open kitchen hearth.", price: 105, isSignature: true, dietary: ["halal", "gluten-free", "dairy-free"], portionNotes: "Indicative price (80–110 MAD)" },
              { id: "ch-friday-couscous", name: "Traditional Friday Couscous", nameEn: "Friday Couscous", description: "Hand-rolled semolina couscous with tender meat and seven vegetables (Fridays).", price: 100, dietary: ["halal"], portionNotes: "Indicative price (served Fridays)" }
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
        tag: "Clear Set Menus",
        tagColor: "money",
        tone: "good",
        description: "Transparent mid-range pricing (~80–120 MAD for set menus); accepts Visa and Mastercard with clear billing.",
        state: "verified"
      },
      {
        id: "health-safety",
        title: "Health & Safety",
        icon: "droplets",
        tag: "Open Kitchen",
        tagColor: "water",
        tone: "good",
        description: "Open-view kitchen in a reputable 30-year guesthouse; clean bathrooms and fresh local mountain goat cheese.",
        state: "verified"
      },
      {
        id: "culinary-authenticity",
        title: "Culinary Authenticity",
        icon: "chef",
        tag: "Friday Couscous Legend",
        tagColor: "food",
        tone: "good",
        description: "Strict adherence to Moroccan culinary custom—serving genuine hand-rolled couscous only on Fridays alongside Rif classics.",
        state: "verified"
      },
      {
        id: "comfort-environment",
        title: "Comfort & Atmosphere",
        icon: "megaphone",
        tag: "Cozy Hearth Rooms",
        tagColor: "safety",
        tone: "good",
        description: "Bright, textile-lined blue rooms warmed by open fireplaces in winter; narrow riad steps between dining salons.",
        state: "verified"
      },
      {
        id: "service-expectations",
        title: "Service Expectations",
        icon: "clock",
        tag: "Reserve Fridays",
        tagColor: "safety",
        tone: "good",
        description: "Hospitable French- and Arabic-speaking team; call ahead on Fridays if you want a guaranteed table for couscous.",
        state: "verified"
      }
    ],

    // ── 5. REVIEWS ──
    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: "e-chefchaouen-8",
    city: "chefchaouen",

    // ── 1. QUIZ (personalization, mood & matching) ──
    quiz: {
      lifestyle: "premium",
      groupTypes: ["couple", "family", "seniors", "business-friendly", "nature-lover", "kids-friendly"],
      mealTypes: ["lunch", "dinner", "brunch"],
      experienceTypes: ["fine-dining", "traditional"],
      foodStyles: ["Moroccan", "Berber", "Mediterranean", "Seafood"],
      cuisineTags: ["moroccan-traditional", "international", "seafood"],
      archetypeAffinity: ["luxury-curator", "quiet-mystic", "luxury", "adventure", "culture"],
      vibeTags: ["authentic", "tranquil", "shaded", "relaxed"],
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
      nearBeach: false,
      nearCenter: false,
      hasEnglishStaff: true,
      hasFrenchStaff: true,
      ramadanFriendly: "serves-lunch",
      closedDays: [],
      seatingTypes: ["indoor", "outdoor", "terrace", "garden"],
      paymentMethods: ["cash", "credit_card", "visa", "mastercard"],
      tags: ["moroccan", "seafood", "halal", "alcohol", "vegetarian", "traditional", "fine-dining", "terrace", "brunch", "lunch", "dinner", "wifi", "ac", "parking", "family-friendly", "price-mid", "authentic", "ramadan-friendly"],
      isHiddenGem: false,
      isTemporarilyHidden: true,
      verificationStatus: "wrong-city"
    },

    // ── 3. UI (presentation, stories, schedules, location, menus & contacts) ──
    ui: {
      name: "Auberge Dardara",
      neighborhood: "Derdara",
      description: "Rustic farm-to-table mountain retreat 10 km outside the medina, celebrating wild Rif herbs, fresh river trout, artisanal goat cheeses, and Moroccan wine.",
      customStory: "Set in the countryside village of Derdara along Route Nationale 2, this tranquil countryside inn grows its own vegetables and herbs, drawing travelers out of town for shaded garden lunches and licensed Moroccan wine pairings.",
      tip: "This licensed spot outside town is the premier choice for pairing pan-fried mountain trout with cold Moroccan wine in a tranquil garden—arrange a grand taxi round-trip.",
      badge: "splurge",
      bestDishes: ["Pan-Fried Mountain Trout", "Wild Herb Goat Tagine", "Fresh Mountain Salads"],
      pros: ["Authentic farm-to-table dining with home-grown ingredients", "Fully licensed Moroccan wine list", "Peaceful countryside mountain garden with private parking"],
      cons: ["Located ~10 km outside Chefchaouen city limits (requires car or taxi)", "Higher prices than town restaurants"],
      knowBeforeYouGo: ["Located in Derdara village (~15–20 min drive south of Chefchaouen), not inside the medina", "Booking recommended on weekends and Moroccan holidays", "Accepts major cards, though carry cash for rural taxis"],
      viewType: "mountain",
      languagesSpoken: ["Arabic", "French", "English"],
      bestTimeToVisit: "12:30 – 15:30 for a sunny countryside garden lunch",
      averageWaitMinutes: 10,
      exactAddressAndCoordinates: {
        address: "Route Nationale 2, Derdara, Chefchaouen Province 91000",
        lat: 35.10509,
        lng: -5.28026
      },
      googleRating: 4.2,
      googleReviewCount: 240,
      tripadvisorRating: 4.2,
      tripadvisorReviewCount: 193,
      theforkRating: 4.2,
      theforkReviewCount: 60,
      restaurantguruRating: 4.2,
      restaurantguruReviewCount: 240,
      openTime: "12:00",
      closeTime: "22:00",
      weeklySchedule: [
        { day: "Monday", openTime: "12:00", closeTime: "22:00", isClosed: false },
        { day: "Tuesday", openTime: "12:00", closeTime: "22:00", isClosed: false },
        { day: "Wednesday", openTime: "12:00", closeTime: "22:00", isClosed: false },
        { day: "Thursday", openTime: "12:00", closeTime: "22:00", isClosed: false },
        { day: "Friday", openTime: "12:00", closeTime: "22:00", isClosed: false },
        { day: "Saturday", openTime: "12:00", closeTime: "22:00", isClosed: false },
        { day: "Sunday", openTime: "12:00", closeTime: "22:00", isClosed: false }
      ],
      seasonalHoursNote: "Open year-round; seasonal outdoor pool and garden dining peak from spring through autumn.",
      googleMapsUrl: "https://maps.google.com/?q=Auberge+Dardara+Chefchaouen",
      reservationMethod: ["phone", "whatsapp", "walk-in"],
      reservationContact: "+212539707007",
      bookingUrl: "https://aubergedardara.ma",
      whatsappNumber: "+212661384074",
      website: "https://aubergedardara.ma",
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
        tag: "Countryside Splurge",
        tagColor: "money",
        tone: "caution",
        description: "Higher auberge pricing (~160–240 MAD per person with wine) plus taxi fare from Chefchaouen; cards accepted.",
        state: "verified"
      },
      {
        id: "health-safety",
        title: "Health & Safety",
        icon: "droplets",
        tag: "Garden-to-Table",
        tagColor: "water",
        tone: "good",
        description: "Clean rural inn kitchen cooking with fresh on-site garden produce and mountain spring water.",
        state: "verified"
      },
      {
        id: "culinary-authenticity",
        title: "Culinary Authenticity",
        icon: "chef",
        tag: "Rif Rural Heritage",
        tagColor: "food",
        tone: "good",
        description: "Preserves traditional Jebala countryside cooking—wild mountain herbs, artisanal goat cheese, and fresh trout.",
        state: "verified"
      },
      {
        id: "comfort-environment",
        title: "Comfort & Atmosphere",
        icon: "megaphone",
        tag: "10 km Out of Town",
        tagColor: "safety",
        tone: "caution",
        description: "Serene tree-shaded garden and poolside terrace, but requires a 15–20 minute drive or pre-arranged return taxi.",
        state: "verified"
      },
      {
        id: "service-expectations",
        title: "Service Expectations",
        icon: "clock",
        tag: "Warm Inn Service",
        tagColor: "safety",
        tone: "good",
        description: "Sincere, attentive hospitality; call or WhatsApp ahead on weekends to ensure tables and fresh trout availability.",
        state: "verified"
      }
    ],

    // ── 5. REVIEWS ──
    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: "e-chefchaouen-9",
    city: "chefchaouen",

    // ── 1. QUIZ (personalization, mood & matching) ──
    quiz: {
      lifestyle: "balanced",
      groupTypes: ["solo", "friends", "family", "kids-friendly"],
      mealTypes: ["lunch", "dinner"],
      experienceTypes: ["casual"],
      foodStyles: ["Italian", "International", "Vegetarian/Vegan"],
      cuisineTags: ["international"],
      archetypeAffinity: ["social-collector", "sensory-seeker", "first-timer", "budget"],
      vibeTags: ["relaxed", "family-friendly", "intimate"],
      crowdLevel: "bustling"
    },

    // ── 2. FILTER (search criteria, dietary rules, logistics & flags) ──
    filter: {
      pricePerPerson: 7.5,
      isHalal: true,
      halalStatus: "likely-halal-food",
      isVegetarianFriendly: true,
      servesAlcohol: false,
      alcoholPolicy: "dry",
      wiFi: true,
      airConditioning: false,
      wheelchairAccessible: true,
      hasDelivery: true,
      hasParking: false,
      nearMedina: true,
      nearBeach: false,
      nearCenter: true,
      hasEnglishStaff: true,
      hasFrenchStaff: true,
      ramadanFriendly: "serves-lunch",
      closedDays: ["monday"],
      seatingTypes: ["indoor", "terrace"],
      paymentMethods: ["cash", "credit_card", "visa", "mastercard"],
      tags: ["halal", "dry", "vegetarian", "vegan", "lunch", "dinner", "terrace", "wifi", "delivery", "medina", "family-friendly", "step-free", "wheelchair-accessible", "price-budget", "ramadan-friendly"],
      isHiddenGem: false,
      isTemporarilyHidden: true,
      verificationStatus: "verified"
    },

    // ── 3. UI (presentation, stories, schedules, location, menus & contacts) ──
    ui: {
      name: "Pizzeria Mandala",
      neighborhood: "Ain Haouzi",
      description: "Charming, welcoming Italian favorite on the southern edge of the medina, offering wood-fired pizzas, pasta, and dedicated vegan options.",
      customStory: "A welcome break after days of tagines, Pizzeria Mandala sits along flat Avenue Hassan II just below the medina walls, baking fresh daily dough with vegetarian and vegan cheese-free pizza options.",
      tip: "Currently closed temporarily for maintenance—check their official website or WhatsApp before heading over.",
      badge: "local",
      bestDishes: ["Four-Cheese Pizza", "Wood-Fired Margherita", "Truffle Pasta"],
      pros: ["Dough made fresh daily and baked to order", "Step-free flat street access on Avenue Hassan II", "Great vegan and vegetarian Italian choices"],
      cons: ["Currently temporarily closed for maintenance", "Small dining room with limited indoor tables"],
      knowBeforeYouGo: ["Currently marked Temporarily Closed on official website for maintenance—verify reopening before visiting", "Closed on Mondays when operating", "Easy flat taxi drop-off on Avenue Hassan II"],
      viewType: "street",
      languagesSpoken: ["Arabic", "French", "English", "Spanish"],
      bestTimeToVisit: "19:00 – 21:00 for fresh wood-fired dinner pizzas (once reopened)",
      averageWaitMinutes: 15,
      exactAddressAndCoordinates: {
        address: "Avenue Hassan II, Angle Sebanin, Chefchaouen 91000",
        lat: 35.1677,
        lng: -5.2614
      },
      googleRating: 4.4,
      googleReviewCount: 1450,
      tripadvisorRating: 4.1,
      tripadvisorReviewCount: 784,
      theforkRating: 4.2,
      theforkReviewCount: 180,
      restaurantguruRating: 4.4,
      restaurantguruReviewCount: 1450,
      openTime: "12:00",
      closeTime: "23:00",
      weeklySchedule: [
        { day: "Monday", openTime: "12:00", closeTime: "23:00", isClosed: true },
        { day: "Tuesday", openTime: "12:00", closeTime: "23:00", isClosed: false },
        { day: "Wednesday", openTime: "12:00", closeTime: "23:00", isClosed: false },
        { day: "Thursday", openTime: "12:00", closeTime: "23:00", isClosed: false },
        { day: "Friday", openTime: "12:00", closeTime: "23:00", isClosed: false },
        { day: "Saturday", openTime: "12:00", closeTime: "23:00", isClosed: false },
        { day: "Sunday", openTime: "12:00", closeTime: "23:00", isClosed: false }
      ],
      seasonalHoursNote: "Temporarily closed for maintenance per official website notice; normally closed Mondays.",
      googleMapsUrl: "https://maps.google.com/?q=Pizzeria+Mandala+Chefchaouen",
      reservationMethod: ["phone", "whatsapp", "website", "online", "walk-in"],
      reservationContact: "+212539882808",
      bookingUrl: "https://mandalapizzeria.com",
      whatsappNumber: "+212665777411",
      website: "https://mandalapizzeria.com",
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
        tag: "Fair Italian Prices",
        tagColor: "money",
        tone: "good",
        description: "Reasonable wood-fired pizza and pasta prices (~55–85 MAD) with printed menu and card payment support.",
        state: "verified"
      },
      {
        id: "health-safety",
        title: "Health & Safety",
        icon: "droplets",
        tag: "Fresh Daily Dough",
        tagColor: "water",
        tone: "good",
        description: "Clean open-oven pizzeria using fresh vegetables and properly cooked toppings; reliable vegan modifications.",
        state: "verified"
      },
      {
        id: "culinary-authenticity",
        title: "Culinary Authenticity",
        icon: "chef",
        tag: "Wood-Fired Comfort",
        tagColor: "food",
        tone: "good",
        description: "Hand-stretched thin-crust pizzas and generous pasta plates—a solid non-Moroccan change of pace in Chefchaouen.",
        state: "verified"
      },
      {
        id: "comfort-environment",
        title: "Comfort & Atmosphere",
        icon: "megaphone",
        tag: "Flat Road Access",
        tagColor: "safety",
        tone: "good",
        description: "Easy step-free entry right on Avenue Hassan II without medina stairs; cozy compact interior.",
        state: "verified"
      },
      {
        id: "service-expectations",
        title: "Service Expectations",
        icon: "clock",
        tag: "Temporarily Closed",
        tagColor: "safety",
        tone: "caution",
        description: "Currently undergoing maintenance closure; message via WhatsApp or check their website before making a trip.",
        state: "verified"
      }
    ],

    // ── 5. REVIEWS ──
    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: "e-chefchaouen-10",
    city: "chefchaouen",

    // ── 1. QUIZ (personalization, mood & matching) ──
    quiz: {
      lifestyle: "balanced",
      groupTypes: ["couple", "solo", "seniors"],
      mealTypes: ["lunch", "dinner"],
      experienceTypes: ["traditional", "rooftop", "romantic"],
      foodStyles: ["Moroccan", "Tagine & Couscous", "Vegetarian/Vegan"],
      cuisineTags: ["moroccan-traditional"],
      archetypeAffinity: ["quiet-mystic", "sensory-seeker", "history-weaver", "first-timer", "culture"],
      vibeTags: ["romantic", "rooftop", "tranquil", "quiet"],
      crowdLevel: "quiet"
    },

    // ── 2. FILTER (search criteria, dietary rules, logistics & flags) ──
    filter: {
      pricePerPerson: 11,
      isHalal: true,
      halalStatus: "likely-halal-food",
      isVegetarianFriendly: true,
      servesAlcohol: false,
      alcoholPolicy: "dry",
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
      ramadanFriendly: "serves-lunch",
      closedDays: [],
      seatingTypes: ["indoor", "terrace", "rooftop"],
      paymentMethods: ["cash"],
      tags: ["moroccan", "halal", "dry", "vegetarian", "vegan", "traditional", "rooftop", "terrace", "lunch", "dinner", "medina", "couple", "price-mid", "authentic", "ramadan-friendly"],
      isHiddenGem: false,
      isTemporarilyHidden: false,
      verificationStatus: "verified"
    },

    // ── 3. UI (presentation, stories, schedules, location, menus & contacts) ──
    ui: {
      name: "Dar Com",
      neighborhood: "Souika",
      description: "Beautiful, plant-filled riad providing healthy Moroccan salads, hearty vegetarian couscous, and peaceful, romantic multi-level terrace seating.",
      customStory: "Hidden along historic Rue Swika in the Souika quarter, Dar Com spans two artisanal indoor dining levels and two leafy rooftop terraces—offering a calm, plant-forward refuge from the busy main square.",
      tip: "This place is a dream for vegetarians; ask for a high terrace table and order their multi-plate Moroccan salad tasting sampler.",
      badge: "local",
      bestDishes: ["Seven-Vegetable Couscous", "Moroccan Salad Tasting Platter", "Sliced Oranges with Cinnamon"],
      pros: ["Abundant vegetarian and plant-forward dishes", "Peaceful tiered terraces away from square crowds", "Artisanal decor with lush potted greenery"],
      cons: ["Food is cooked fresh to order and can take time", "Cash only and strictly dry"],
      knowBeforeYouGo: ["Two levels of stairs up to the best rooftop views", "Bring cash—no credit card terminal", "Ideal for relaxed unhurried meals rather than quick bites"],
      viewType: "rooftop",
      languagesSpoken: ["Arabic", "French", "English"],
      bestTimeToVisit: "17:30 – 20:00 for peaceful terrace sunset views",
      averageWaitMinutes: 15,
      exactAddressAndCoordinates: {
        address: "Rue Swika (Souika), Chefchaouen 91000",
        lat: 35.1686,
        lng: -5.2633
      },
      googleRating: 4.4,
      googleReviewCount: 133,
      tripadvisorRating: 4.0,
      tripadvisorReviewCount: 85,
      theforkRating: 4.1,
      theforkReviewCount: 40,
      restaurantguruRating: 4.4,
      restaurantguruReviewCount: 133,
      openTime: "12:00",
      closeTime: "22:00",
      weeklySchedule: [
        { day: "Monday", openTime: "12:00", closeTime: "22:00", isClosed: false },
        { day: "Tuesday", openTime: "12:00", closeTime: "22:00", isClosed: false },
        { day: "Wednesday", openTime: "12:00", closeTime: "22:00", isClosed: false },
        { day: "Thursday", openTime: "12:00", closeTime: "22:00", isClosed: false },
        { day: "Friday", openTime: "12:00", closeTime: "22:00", isClosed: false },
        { day: "Saturday", openTime: "12:00", closeTime: "22:00", isClosed: false },
        { day: "Sunday", openTime: "12:00", closeTime: "22:00", isClosed: false }
      ],
      seasonalHoursNote: "Open daily; terrace seating is most comfortable from spring through autumn.",
      googleMapsUrl: "https://maps.google.com/?q=Dar+Com+Chefchaouen",
      reservationMethod: ["phone", "whatsapp", "walk-in"],
      reservationContact: "+212661705570",
      bookingUrl: "",
      whatsappNumber: "+212661705570",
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
        tag: "Fair Mid-Range",
        tagColor: "money",
        tone: "good",
        description: "Clear menu pricing (~90–130 MAD per person); cash only so stop at an ATM outside the medina first.",
        state: "verified"
      },
      {
        id: "health-safety",
        title: "Health & Safety",
        icon: "droplets",
        tag: "Fresh Produce Focus",
        tagColor: "water",
        tone: "good",
        description: "Renowned for fresh, well-prepared Moroccan vegetable dips, cooked zaalouk, split-pea soup, and clean preparation.",
        state: "verified"
      },
      {
        id: "culinary-authenticity",
        title: "Culinary Authenticity",
        icon: "chef",
        tag: "Veggie Moroccan",
        tagColor: "food",
        tone: "good",
        description: "Traditional seven-vegetable couscous topped with caramelized onions and peanuts plus authentic home-style salads.",
        state: "verified"
      },
      {
        id: "comfort-environment",
        title: "Comfort & Atmosphere",
        icon: "megaphone",
        tag: "Tranquil Terraces",
        tagColor: "safety",
        tone: "good",
        description: "Romantic, leafy riad ambiance far quieter than Outa El Hammam; multi-level stairs restrict wheelchair access.",
        state: "verified"
      },
      {
        id: "service-expectations",
        title: "Service Expectations",
        icon: "clock",
        tag: "Slow Fresh Prep",
        tagColor: "safety",
        tone: "caution",
        description: "Gentle, attentive hosts; everything is cooked to order so expect a relaxed 30-minute wait during dinner.",
        state: "verified"
      }
    ],

    // ── 5. REVIEWS ──
    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: "e-chefchaouen-11",
    city: "chefchaouen",

    // ── 1. QUIZ (personalization, mood & matching) ──
    quiz: {
      lifestyle: "premium",
      groupTypes: ["couple", "solo", "seniors"],
      mealTypes: ["breakfast", "lunch", "dinner"],
      experienceTypes: ["fine-dining", "casual", "romantic"],
      foodStyles: ["Mediterranean", "Middle Eastern", "International"],
      cuisineTags: ["international"],
      archetypeAffinity: ["luxury-curator", "quiet-mystic", "sensory-seeker", "luxury", "nomad", "culture"],
      vibeTags: ["romantic", "tranquil", "quiet", "shaded"],
      crowdLevel: "quiet"
    },

    // ── 2. FILTER (search criteria, dietary rules, logistics & flags) ──
    filter: {
      pricePerPerson: 11.5,
      isHalal: true,
      halalStatus: "likely-halal-food",
      isVegetarianFriendly: true,
      servesAlcohol: false,
      alcoholPolicy: "dry",
      wiFi: true,
      airConditioning: true,
      wheelchairAccessible: true,
      hasDelivery: false,
      hasParking: false,
      nearMedina: true,
      nearBeach: false,
      nearCenter: false,
      hasEnglishStaff: true,
      hasFrenchStaff: true,
      ramadanFriendly: "serves-lunch",
      closedDays: [],
      seatingTypes: ["indoor", "outdoor", "terrace", "garden"],
      paymentMethods: ["cash", "credit_card", "visa", "mastercard"],
      tags: ["halal", "dry", "vegetarian", "vegan", "fine-dining", "breakfast", "lunch", "dinner", "wifi", "ac", "medina", "couple", "step-free", "wheelchair-accessible", "fine", "price-mid", "ramadan-friendly"],
      isHiddenGem: false,
      isTemporarilyHidden: false,
      verificationStatus: "verified"
    },

    // ── 3. UI (presentation, stories, schedules, location, menus & contacts) ──
    ui: {
      name: "El Cielo",
      neighborhood: "Souika",
      description: "Charming garden oasis at Molino Garden Hotel offering organic Arabic-Mediterranean fusion dishes, lush mountain views, and romantic atmosphere.",
      customStory: "Stepping through an unassuming door on Rue Raouachid near Ras El Maa reveals a lush courtyard sanctuary of koi ponds, towering bamboo, and waterfall murmurs attached to Hotel Molino Garden.",
      tip: "Perfect for a serene, romantic dinner surrounded by lush gardens, koi ponds, and towering bamboo—reserve ahead for evening tables.",
      badge: "splurge",
      bestDishes: ["Falafel Mezze Platter", "Moroccan-Style Lamb", "Chicken Tandoori Pita"],
      pros: ["Serene garden oasis with running water, koi ponds, and bamboo", "High-quality Middle Eastern mezze spread", "Card payments accepted and welcoming staff"],
      cons: ["Higher prices than standard medina eateries", "Closes between 16:00 and 19:00 before dinner service"],
      knowBeforeYouGo: ["Note split service hours: closes 16:00–19:00 between afternoon and dinner", "Approaching medina alleys have steps, though the restaurant garden itself is level", "Dinner reservations strongly advised via WhatsApp or Molino Garden"],
      viewType: "garden",
      languagesSpoken: ["Arabic", "French", "English"],
      bestTimeToVisit: "19:30 – 21:30 for lantern-lit romantic garden dining",
      averageWaitMinutes: 10,
      exactAddressAndCoordinates: {
        address: "Rue Raouachid, Quartier Sebanine (Hotel Molino Garden), Chefchaouen 91000",
        lat: 35.169432,
        lng: -5.258543
      },
      googleRating: 4.7,
      googleReviewCount: 1200,
      tripadvisorRating: 4.5,
      tripadvisorReviewCount: 160,
      theforkRating: 4.5,
      theforkReviewCount: 90,
      restaurantguruRating: 4.7,
      restaurantguruReviewCount: 1200,
      openTime: "08:00",
      closeTime: "23:30",
      weeklySchedule: [
        { day: "Monday", openTime: "08:00", closeTime: "23:30", isClosed: false },
        { day: "Tuesday", openTime: "08:00", closeTime: "23:30", isClosed: false },
        { day: "Wednesday", openTime: "08:00", closeTime: "23:30", isClosed: false },
        { day: "Thursday", openTime: "08:00", closeTime: "23:30", isClosed: false },
        { day: "Friday", openTime: "08:00", closeTime: "23:30", isClosed: false },
        { day: "Saturday", openTime: "08:00", closeTime: "23:30", isClosed: false },
        { day: "Sunday", openTime: "08:00", closeTime: "23:30", isClosed: false }
      ],
      seasonalHoursNote: "Daily service runs 08:00–16:00 and 19:00–23:30 (closed 16:00–19:00 for dinner prep).",
      googleMapsUrl: "https://maps.google.com/?q=El+Cielo+Molino+Garden+Chefchaouen",
      reservationMethod: ["phone", "whatsapp", "website", "online", "walk-in"],
      reservationContact: "+212539989245",
      bookingUrl: "https://molinogarden.com",
      whatsappNumber: "+212666573565",
      website: "https://molinogarden.com",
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
        tag: "Boutique Pricing",
        tagColor: "money",
        tone: "good",
        description: "Transparent mid-to-upscale pricing (~100–150 MAD per person); Visa/Mastercard accepted cleanly via Molino Garden.",
        state: "verified"
      },
      {
        id: "health-safety",
        title: "Health & Safety",
        icon: "droplets",
        tag: "Organic & Clean",
        tagColor: "water",
        tone: "good",
        description: "Well-maintained hotel kitchen praised for crisp fresh salads, organic ingredients, and spotless restrooms.",
        state: "verified"
      },
      {
        id: "culinary-authenticity",
        title: "Culinary Authenticity",
        icon: "chef",
        tag: "Levantine Fusion",
        tagColor: "food",
        tone: "good",
        description: "Focuses on Arabic-Mediterranean fusion, fresh falafel mezze, and grilled plates rather than standard medina tagines.",
        state: "verified"
      },
      {
        id: "comfort-environment",
        title: "Comfort & Atmosphere",
        icon: "megaphone",
        tag: "Garden Sanctuary",
        tagColor: "safety",
        tone: "good",
        description: "Lush courtyard with bamboo and koi ponds shields diners from street bustle; nearby mosque calls are audible.",
        state: "verified"
      },
      {
        id: "service-expectations",
        title: "Service Expectations",
        icon: "clock",
        tag: "Check Split Hours",
        tagColor: "safety",
        tone: "caution",
        description: "Polished, attentive English-speaking staff; note the 16:00–19:00 afternoon break and reserve ahead for dinner.",
        state: "verified"
      }
    ],

    // ── 5. REVIEWS ──
    reviewsData: {
      sources: [
        { source: 'Google Maps', rating: 4.7, maxRating: 5, reviewCount: 1500 },
        { source: 'Restaurant Guru', rating: 5.0, maxRating: 5 }
      ],
      reviews: [
        {
          id: 'ec-chf-rev-1',
          author: 'Google Maps Guest',
          gender: 'other',
          postedDate: '2026-09-16',
          source: 'Google Maps',
          rating: 5,
          sentiment: 'good',
          tags: ['Garden Setting', 'Ambience', 'Medina'],
          text: "This restaurant is literally a secret garden. In a blue city like Chefchaouen, I didn't expect such gorgeous greenery to lie in one of these narrow alleys."
        },
        {
          id: 'ec-chf-rev-2',
          author: 'Restaurant Guru Diner',
          gender: 'other',
          postedDate: '2026-08-26',
          source: 'Restaurant Guru',
          rating: 5,
          sentiment: 'good',
          tags: ['Food Quality', 'Ambience'],
          text: "Most places like this are known more for the ambience than the food, but El Cielo has surprisingly great food too."
        },
        {
          id: 'ec-chf-rev-3',
          author: 'Google Maps Guest',
          gender: 'other',
          postedDate: '2026-10-14',
          source: 'Google Maps',
          rating: 5,
          sentiment: 'good',
          tags: ['Service', 'Hospitality', 'Evening Comfort'],
          text: "The service is fast and professional, and the staff are incredibly kind and attentive. When it got cold in the evening, they even brought us blankets."
        }
      ]
    }
  },

  {
    id: "e-chefchaouen-12",
    city: "chefchaouen",

    // ── 1. QUIZ (personalization, mood & matching) ──
    quiz: {
      lifestyle: "balanced",
      groupTypes: ["friends", "family", "kids-friendly"],
      mealTypes: ["breakfast", "lunch", "dinner", "late-night"],
      experienceTypes: ["casual"],
      foodStyles: ["Moroccan", "International", "Grill & BBQ", "Italian"],
      cuisineTags: ["international", "moroccan-traditional"],
      archetypeAffinity: ["social-collector", "first-timer", "budget"],
      vibeTags: ["bustling", "family-friendly"],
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
      ramadanFriendly: "serves-lunch",
      closedDays: [],
      seatingTypes: ["indoor", "terrace", "street-side"],
      paymentMethods: ["cash", "credit_card"],
      tags: ["moroccan", "halal", "dry", "vegetarian", "breakfast", "lunch", "dinner", "late-night", "grill", "terrace", "wifi", "medina", "family-friendly", "friends", "step-free", "wheelchair-accessible", "price-budget", "ramadan-friendly"],
      isHiddenGem: false,
      isTemporarilyHidden: false,
      verificationStatus: "verified"
    },

    // ── 3. UI (presentation, stories, schedules, location, menus & contacts) ──
    ui: {
      name: "Twins Restaurant",
      neighborhood: "Outa El Hammam",
      description: "Lively square-side hotspot featuring sizzling steaks, hearty pizzas, and traditional tagines with prime, front-row outdoor people-watching seats.",
      customStory: "Commanding a prime corner at 1 Place Outa El Hammam, Twins Restaurant bridges Moroccan tagines and international comfort plates—from sizzling grilled steaks to wood-baked pizzas—with late-night square energy.",
      tip: "Grab an outdoor patio table facing Outa El Hammam square directly for prime evening people-watching.",
      badge: "local",
      bestDishes: ["Sizzling Beef Steak", "Vegetarian Pizza", "White Bean Soup"],
      pros: ["Front-row views of central square life", "Open early to late with an extensive varied menu", "Generous portions and budget-friendly pricing"],
      cons: ["Can get loud during peak evening hours", "Street touts occasionally pass by outer tables"],
      knowBeforeYouGo: ["Ground-floor square terrace offers step-free access", "Very lively atmosphere late into the evening", "Verify total on bill if ordering daily specials"],
      viewType: "street",
      languagesSpoken: ["Arabic", "French", "English", "Spanish"],
      bestTimeToVisit: "20:00 – 22:30 for bustling square atmosphere and late dinner",
      averageWaitMinutes: 10,
      exactAddressAndCoordinates: {
        address: "1 Place Outa El Hammam, Chefchaouen 91000",
        lat: 35.1687,
        lng: -5.2621
      },
      googleRating: 4.3,
      googleReviewCount: 1526,
      tripadvisorRating: 4.5,
      tripadvisorReviewCount: 137,
      theforkRating: 4.3,
      theforkReviewCount: 80,
      restaurantguruRating: 4.3,
      restaurantguruReviewCount: 1526,
      openTime: "08:00",
      closeTime: "23:30",
      weeklySchedule: [
        { day: "Monday", openTime: "08:00", closeTime: "23:30", isClosed: false },
        { day: "Tuesday", openTime: "08:00", closeTime: "23:30", isClosed: false },
        { day: "Wednesday", openTime: "08:00", closeTime: "23:30", isClosed: false },
        { day: "Thursday", openTime: "08:00", closeTime: "23:30", isClosed: false },
        { day: "Friday", openTime: "08:00", closeTime: "23:30", isClosed: false },
        { day: "Saturday", openTime: "08:00", closeTime: "23:30", isClosed: false },
        { day: "Sunday", openTime: "08:00", closeTime: "23:30", isClosed: false }
      ],
      seasonalHoursNote: "Open daily from breakfast through late dinner (often until midnight in summer).",
      googleMapsUrl: "https://maps.google.com/?q=Twins+Restaurant+Chefchaouen",
      reservationMethod: ["phone", "walk-in"],
      reservationContact: "+212539988708",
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
        tag: "Budget Square Dining",
        tagColor: "money",
        tone: "good",
        description: "Accessible pricing (~60–95 MAD per person) on multi-cuisine printed menus; check whether cards are working before ordering.",
        state: "verified"
      },
      {
        id: "health-safety",
        title: "Health & Safety",
        icon: "droplets",
        tag: "High Turnover Grill",
        tagColor: "water",
        tone: "good",
        description: "Busy square kitchen with rapid ingredient turnover; fresh juices, cooked grills, and piping-hot bean soups.",
        state: "verified"
      },
      {
        id: "culinary-authenticity",
        title: "Culinary Authenticity",
        icon: "chef",
        tag: "Crowd-Pleasing Mix",
        tagColor: "food",
        tone: "good",
        description: "Offers both classic Moroccan tagines and crowd-pleasing pizzas/steaks—great for mixed groups or picky eaters.",
        state: "verified"
      },
      {
        id: "comfort-environment",
        title: "Comfort & Atmosphere",
        icon: "megaphone",
        tag: "Bustling Plaza",
        tagColor: "safety",
        tone: "caution",
        description: "Energetic front-row seating right on the main square; expect lively evening chatter and occasional street vendors.",
        state: "verified"
      },
      {
        id: "service-expectations",
        title: "Service Expectations",
        icon: "clock",
        tag: "Fast & Accommodating",
        tagColor: "safety",
        tone: "good",
        description: "Brisk, friendly servers used to families and groups; stays open later than most surrounding medina spots.",
        state: "verified"
      }
    ],

    // ── 5. REVIEWS ──
    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: "e-chefchaouen-13",
    city: "chefchaouen",

    // ── 1. QUIZ (personalization, mood & matching) ──
    quiz: {
      lifestyle: "lean",
      groupTypes: ["family", "solo", "friends", "kids-friendly"],
      mealTypes: ["lunch", "dinner"],
      experienceTypes: ["traditional", "casual"],
      foodStyles: ["Moroccan", "Tagine & Couscous"],
      cuisineTags: ["moroccan-traditional"],
      archetypeAffinity: ["history-weaver", "sensory-seeker", "budget", "first-timer"],
      vibeTags: ["authentic", "family-friendly", "local-favorite"],
      crowdLevel: "balanced"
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
      hasDelivery: false,
      hasParking: false,
      nearMedina: true,
      nearBeach: false,
      nearCenter: true,
      hasEnglishStaff: false,
      hasFrenchStaff: true,
      ramadanFriendly: "special-ftour",
      closedDays: [],
      seatingTypes: ["indoor", "terrace"],
      paymentMethods: ["cash"],
      tags: ["moroccan", "halal", "dry", "vegetarian", "traditional", "terrace", "lunch", "dinner", "medina", "wifi", "family-friendly", "budget", "price-budget", "local-favorite", "authentic", "ramadan-friendly"],
      isHiddenGem: false,
      isTemporarilyHidden: false,
      verificationStatus: "verified"
    },

    // ── 3. UI (presentation, stories, schedules, location, menus & contacts) ──
    ui: {
      name: "Restaurant Jbaria",
      neighborhood: "Al Kharrazine",
      description: "Charming family-run diner on Rue Assaida Alhorra near Bab Ssour, praised for highly affordable, generously portioned Moroccan stews.",
      customStory: "Adorned with classic Moroccan mosaic tilework just off the main tourist thoroughfare on Rue Assaida Alhorra, this warm family eatery wins rave reviews for complimentary dips, hearty stews, and personal host attention.",
      tip: "If you love extra broth with your Friday couscous, ask the staff politely and they will gladly bring a warm bowl on the side.",
      badge: "local",
      bestDishes: ["Chicken Tagine with Olives", "Beef Couscous", "Tomato Kefta"],
      pros: ["Exceptional value for money with complimentary appetizers", "Warm, caring family service", "Hearty homestyle portions"],
      cons: ["Simple dining space without sweeping vistas", "Cash only"],
      knowBeforeYouGo: ["Opens slightly later on Fridays (13:30) after midday prayer", "Cash only", "Small step at the medina street entrance"],
      viewType: "street",
      languagesSpoken: ["Arabic", "French"],
      bestTimeToVisit: "13:00 – 14:30 for lunch or 19:30 for relaxed family dinner",
      averageWaitMinutes: 10,
      exactAddressAndCoordinates: {
        address: "Rue Assaida Alhorra, Al Kharrazine, Chefchaouen 91000",
        lat: 35.1685,
        lng: -5.2631
      },
      googleRating: 4.7,
      googleReviewCount: 436,
      tripadvisorRating: 4.8,
      tripadvisorReviewCount: 65,
      theforkRating: 4.7,
      theforkReviewCount: 45,
      restaurantguruRating: 4.7,
      restaurantguruReviewCount: 436,
      openTime: "11:30",
      closeTime: "23:30",
      weeklySchedule: [
        { day: "Monday", openTime: "11:30", closeTime: "23:30", isClosed: false },
        { day: "Tuesday", openTime: "11:30", closeTime: "23:30", isClosed: false },
        { day: "Wednesday", openTime: "11:30", closeTime: "23:30", isClosed: false },
        { day: "Thursday", openTime: "11:30", closeTime: "23:30", isClosed: false },
        { day: "Friday", openTime: "13:30", closeTime: "23:30", isClosed: false },
        { day: "Saturday", openTime: "11:30", closeTime: "23:30", isClosed: false },
        { day: "Sunday", openTime: "11:30", closeTime: "23:30", isClosed: false }
      ],
      seasonalHoursNote: "Opens at 13:30 on Fridays; opens at sunset for Ftour during Ramadan.",
      googleMapsUrl: "https://maps.google.com/?q=Restaurant+Jbaria+Chefchaouen",
      reservationMethod: ["phone", "whatsapp", "walk-in"],
      reservationContact: "+212664316007",
      bookingUrl: "",
      whatsappNumber: "+212664316007",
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
        tag: "Outstanding Value",
        tagColor: "money",
        tone: "good",
        description: "Very affordable local prices (~40–80 MAD per person) often accompanied by complimentary bread and dips; cash only.",
        state: "verified"
      },
      {
        id: "health-safety",
        title: "Health & Safety",
        icon: "droplets",
        tag: "Clean Family Kitchen",
        tagColor: "water",
        tone: "good",
        description: "Freshly cooked tagines, well-seasoned lentils, and cooked eggplant zaalouk in a clean family-operated kitchen.",
        state: "verified"
      },
      {
        id: "culinary-authenticity",
        title: "Culinary Authenticity",
        icon: "chef",
        tag: "Home-Style Classics",
        tagColor: "food",
        tone: "good",
        description: "Delivers genuine everyday Moroccan stews, spiced kefta, and tender lamb with vegetables without tourist shortcuts.",
        state: "verified"
      },
      {
        id: "comfort-environment",
        title: "Comfort & Atmosphere",
        icon: "megaphone",
        tag: "Cozy Mosaic Room",
        tagColor: "safety",
        tone: "good",
        description: "Warm, tiled interior tucked quietly away from the noisy central square, with a pleasant small terrace.",
        state: "verified"
      },
      {
        id: "service-expectations",
        title: "Service Expectations",
        icon: "clock",
        tag: "Very Welcoming",
        tagColor: "safety",
        tone: "good",
        description: "Frequently praised for kind, caring hosts (French/Arabic spoken); note later 13:30 Friday opening.",
        state: "verified"
      }
    ],

    // ── 5. REVIEWS ──
    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: "e-chefchaouen-14",
    city: "chefchaouen",

    // ── 1. QUIZ (personalization, mood & matching) ──
    quiz: {
      lifestyle: "lean",
      groupTypes: ["solo", "friends", "family", "kids-friendly"],
      mealTypes: ["breakfast", "lunch", "dinner"],
      experienceTypes: ["cafes-tea", "casual"],
      foodStyles: ["Moroccan", "Mediterranean", "Cafe & Pastry"],
      cuisineTags: ["moroccan-traditional", "cafe-pastry"],
      archetypeAffinity: ["social-collector", "first-timer", "budget"],
      vibeTags: ["bustling", "authentic"],
      crowdLevel: "bustling"
    },

    // ── 2. FILTER (search criteria, dietary rules, logistics & flags) ──
    filter: {
      pricePerPerson: 5.5,
      isHalal: true,
      halalStatus: "likely-halal-food",
      isVegetarianFriendly: true,
      servesAlcohol: false,
      alcoholPolicy: "dry",
      wiFi: true,
      airConditioning: false,
      wheelchairAccessible: false,
      hasDelivery: false,
      hasParking: false,
      nearMedina: true,
      nearBeach: false,
      nearCenter: true,
      hasEnglishStaff: false,
      hasFrenchStaff: true,
      ramadanFriendly: "serves-lunch",
      closedDays: [],
      seatingTypes: ["indoor", "terrace", "street-side"],
      paymentMethods: ["cash", "credit_card"],
      tags: ["moroccan", "halal", "dry", "vegetarian", "breakfast", "lunch", "dinner", "cafes-tea", "tea", "terrace", "medina", "wifi", "family-friendly", "budget", "price-budget", "authentic", "ramadan-friendly"],
      isHiddenGem: false,
      isTemporarilyHidden: false,
      verificationStatus: "verified"
    },

    // ── 3. UI (presentation, stories, schedules, location, menus & contacts) ──
    ui: {
      name: "Restaurant Morisco",
      neighborhood: "Outa El Hammam",
      description: "Lively plaza terrace restaurant famous for its traditional Ftour Beldi breakfast of fresh mountain goat cheese and olives.",
      customStory: "Anchoring the bustling edge of Place Outa El Hammam at number 51, Morisco has been a morning ritual for travelers and locals alike—serving fresh Rif goat cheese, olive oil, and warm flatbread as the blue plaza wakes up.",
      tip: "Enjoying their traditional mountain Ftour Beldi breakfast around 09:00 while watching the medina wake up is the highlight here.",
      badge: "local",
      bestDishes: ["Ftour Beldi Breakfast", "Lamb Tagine", "Fresh Mint Tea"],
      pros: ["Front-row morning view of Place Outa El Hammam", "Delicious mountain goat cheese breakfast platter", "Fast service and long opening hours"],
      cons: ["Can get crowded with tour groups at midday", "Outer terrace tables fill up quickly"],
      knowBeforeYouGo: ["Keep cash handy—card machines can occasionally be offline", "Very busy during midday lunch hours", "Great spot for morning breakfast or late-evening tea"],
      viewType: "street",
      languagesSpoken: ["Arabic", "French", "Spanish"],
      bestTimeToVisit: "08:30 – 10:30 for traditional mountain goat-cheese breakfast before the plaza fills",
      averageWaitMinutes: 10,
      exactAddressAndCoordinates: {
        address: "51 Place Outa El Hammam, Chefchaouen 91000",
        lat: 35.1689,
        lng: -5.2623
      },
      googleRating: 4.1,
      googleReviewCount: 1365,
      tripadvisorRating: 4.0,
      tripadvisorReviewCount: 462,
      theforkRating: 4.0,
      theforkReviewCount: 180,
      restaurantguruRating: 4.1,
      restaurantguruReviewCount: 1365,
      openTime: "08:00",
      closeTime: "23:00",
      weeklySchedule: [
        { day: "Monday", openTime: "08:00", closeTime: "23:00", isClosed: false },
        { day: "Tuesday", openTime: "08:00", closeTime: "23:00", isClosed: false },
        { day: "Wednesday", openTime: "08:00", closeTime: "23:00", isClosed: false },
        { day: "Thursday", openTime: "08:00", closeTime: "23:00", isClosed: false },
        { day: "Friday", openTime: "08:00", closeTime: "23:00", isClosed: false },
        { day: "Saturday", openTime: "08:00", closeTime: "23:00", isClosed: false },
        { day: "Sunday", openTime: "08:00", closeTime: "23:00", isClosed: false }
      ],
      seasonalHoursNote: "Open daily from 08:00; stays open late (sometimes past midnight) in peak summer.",
      googleMapsUrl: "https://maps.google.com/?q=Restaurant+Morisco+Chefchaouen",
      reservationMethod: ["phone", "website", "walk-in"],
      reservationContact: "+212539882323",
      bookingUrl: "https://moris-co.com",
      whatsappNumber: "",
      website: "https://moris-co.com",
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
        tag: "Affordable Plaza",
        tagColor: "money",
        tone: "good",
        description: "Reasonable plaza prices (~50–75 MAD per person) with clear printed menus; carry cash as backup.",
        state: "verified"
      },
      {
        id: "health-safety",
        title: "Health & Safety",
        icon: "droplets",
        tag: "Fresh Daily Dairy",
        tagColor: "water",
        tone: "good",
        description: "High morning turnover keeps local jebli goat cheese, eggs, bread, and fresh orange juice consistently fresh.",
        state: "verified"
      },
      {
        id: "culinary-authenticity",
        title: "Culinary Authenticity",
        icon: "chef",
        tag: "Signature Breakfast",
        tagColor: "food",
        tone: "good",
        description: "Famous among visitors for its classic Ftour Beldi platter; later-day tagines are solid though standard plaza fare.",
        state: "verified"
      },
      {
        id: "comfort-environment",
        title: "Comfort & Atmosphere",
        icon: "megaphone",
        tag: "Tour Group Hub",
        tagColor: "safety",
        tone: "caution",
        description: "Prime front-row people-watching terrace on Outa El Hammam, though midday crowds and passing touts can feel hectic.",
        state: "verified"
      },
      {
        id: "service-expectations",
        title: "Service Expectations",
        icon: "clock",
        tag: "Quick Morning Turn",
        tagColor: "safety",
        tone: "good",
        description: "Fast service for breakfast and mint tea; verify your bill calmly during peak lunch rush.",
        state: "verified"
      }
    ],

    // ── 5. REVIEWS ──
    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: "e-chefchaouen-15",
    city: "chefchaouen",

    // ── 1. QUIZ (personalization, mood & matching) ──
    quiz: {
      lifestyle: "lean",
      groupTypes: ["solo", "friends", "family", "kids-friendly"],
      mealTypes: ["lunch", "dinner"],
      experienceTypes: ["street-food", "casual"],
      foodStyles: ["Moroccan", "Grill & BBQ", "Tagine & Couscous"],
      cuisineTags: ["moroccan-traditional"],
      archetypeAffinity: ["sensory-seeker", "history-weaver", "budget"],
      vibeTags: ["local-favorite", "authentic", "bustling", "hole-in-wall"],
      crowdLevel: "bustling"
    },

    // ── 2. FILTER (search criteria, dietary rules, logistics & flags) ──
    filter: {
      pricePerPerson: 4,
      isHalal: true,
      halalStatus: "likely-halal-food",
      isVegetarianFriendly: true,
      servesAlcohol: false,
      alcoholPolicy: "dry",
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
      ramadanFriendly: "special-ftour",
      closedDays: [],
      seatingTypes: ["indoor", "street-side", "rooftop"],
      paymentMethods: ["cash"],
      tags: ["moroccan", "halal", "dry", "vegetarian", "street-food", "grill", "lunch", "dinner", "medina", "rooftop", "budget", "price-budget", "hole-in-wall", "local-favorite", "authentic", "ramadan-friendly"],
      isHiddenGem: false,
      isTemporarilyHidden: false,
      verificationStatus: "verified"
    },

    // ── 3. UI (presentation, stories, schedules, location, menus & contacts) ──
    ui: {
      name: "Assaada",
      neighborhood: "Al Kharrazine",
      description: "Generous, ultra-budget local diner serving quick, piping-hot roasted chicken, comforting bean soups, and robust, slow-cooked meat tagines.",
      customStory: "Always packed with Chaouni locals, shopkeepers, and savvy budget travelers along Rue Abi Khancha, Assaada skips fancy decor in favor of crisp rotisserie chicken, simmering stews, and unbeatable local prices.",
      tip: "This is the top local spot to try comforting white bean stew (loubia) or roasted half-chicken with freshly baked local flatbread.",
      badge: "local",
      bestDishes: ["Roasted Chicken with Fries", "Lamb Kefta", "White Beans (Loubia)"],
      pros: ["Rock-bottom local prices (often 25–45 MAD per meal)", "Hot and fresh food with constant local turnover", "Hearty staple Moroccan bean and lentil stews"],
      cons: ["No-frills bustling interior with basic seating", "Cash only and limited English"],
      knowBeforeYouGo: ["Cash only—small change appreciated", "Extremely busy around 13:00–14:30 with local workers and families", "Ask for menu prices upfront if ordering grilled plates by weight"],
      viewType: "street",
      languagesSpoken: ["Arabic", "French"],
      bestTimeToVisit: "12:00 – 13:00 or 19:00 before peak local rush",
      averageWaitMinutes: 5,
      exactAddressAndCoordinates: {
        address: "Rue Abi Khancha, Al Kharrazine, Chefchaouen 91000",
        lat: 35.1683,
        lng: -5.2639
      },
      googleRating: 4.5,
      googleReviewCount: 1764,
      tripadvisorRating: 4.1,
      tripadvisorReviewCount: 209,
      theforkRating: 4.2,
      theforkReviewCount: 95,
      restaurantguruRating: 4.5,
      restaurantguruReviewCount: 1764,
      openTime: "11:30",
      closeTime: "22:30",
      weeklySchedule: [
        { day: "Monday", openTime: "11:30", closeTime: "22:30", isClosed: false },
        { day: "Tuesday", openTime: "11:30", closeTime: "22:30", isClosed: false },
        { day: "Wednesday", openTime: "11:30", closeTime: "22:30", isClosed: false },
        { day: "Thursday", openTime: "11:30", closeTime: "22:30", isClosed: false },
        { day: "Friday", openTime: "11:30", closeTime: "22:30", isClosed: false },
        { day: "Saturday", openTime: "11:30", closeTime: "22:30", isClosed: false },
        { day: "Sunday", openTime: "11:30", closeTime: "22:30", isClosed: false }
      ],
      seasonalHoursNote: "Open daily for lunch and dinner; serves hearty soups at Ftour during Ramadan.",
      googleMapsUrl: "https://maps.google.com/?q=Assaada+Chefchaouen",
      reservationMethod: ["phone", "walk-in"],
      reservationContact: "+212619569778",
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
        tag: "True Local Prices",
        tagColor: "money",
        tone: "good",
        description: "Genuine local Chaouni pricing (~25–45 MAD for full plates); cash only and no hidden tourist surcharges.",
        state: "verified"
      },
      {
        id: "health-safety",
        title: "Health & Safety",
        icon: "droplets",
        tag: "High Local Turnover",
        tagColor: "water",
        tone: "good",
        description: "Constant demand from local residents ensures rotisserie chicken, bean stews, and harira never sit stale.",
        state: "verified"
      },
      {
        id: "culinary-authenticity",
        title: "Culinary Authenticity",
        icon: "chef",
        tag: "Everyday Moroccan",
        tagColor: "food",
        tone: "good",
        description: "Zero tourist adaptation—pure Moroccan working-class comfort food: loubia, lentils, grilled kefta, and roast chicken.",
        state: "verified"
      },
      {
        id: "comfort-environment",
        title: "Comfort & Atmosphere",
        icon: "megaphone",
        tag: "Basic & Loud",
        tagColor: "safety",
        tone: "caution",
        description: "Utilitarian tile-walled diner that gets loud and tight at lunch; no wheelchair access or plush seating.",
        state: "verified"
      },
      {
        id: "service-expectations",
        title: "Service Expectations",
        icon: "clock",
        tag: "Fast & Brisk",
        tagColor: "safety",
        tone: "good",
        description: "Rapid, no-nonsense service mostly in Arabic and basic French; ideal for a quick authentic meal.",
        state: "verified"
      }
    ],

    // ── 5. REVIEWS ──
    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: "e-chefchaouen-16",
    city: "chefchaouen",

    // ── 1. QUIZ (personalization, mood & matching) ──
    quiz: {
      lifestyle: "lean",
      groupTypes: ["solo", "friends", "couple"],
      mealTypes: ["breakfast", "lunch", "dinner", "flexible"],
      experienceTypes: ["cafes-tea", "rooftop"],
      foodStyles: ["Moroccan", "Cafe & Pastry"],
      cuisineTags: ["moroccan-traditional", "cafe-pastry"],
      archetypeAffinity: ["modern-nomad", "sensory-seeker", "budget", "nomad", "first-timer"],
      vibeTags: ["rooftop", "sunset-view", "relaxed"],
      crowdLevel: "balanced"
    },

    // ── 2. FILTER (search criteria, dietary rules, logistics & flags) ──
    filter: {
      pricePerPerson: 3.5,
      isHalal: true,
      halalStatus: "likely-halal-food",
      isVegetarianFriendly: true,
      servesAlcohol: false,
      alcoholPolicy: "dry",
      wiFi: true,
      airConditioning: false,
      wheelchairAccessible: false,
      hasDelivery: false,
      hasParking: false,
      nearMedina: true,
      nearBeach: false,
      nearCenter: true,
      hasEnglishStaff: false,
      hasFrenchStaff: true,
      ramadanFriendly: "serves-lunch",
      closedDays: [],
      seatingTypes: ["indoor", "rooftop"],
      paymentMethods: ["cash"],
      tags: ["moroccan", "halal", "dry", "vegetarian", "breakfast", "lunch", "dinner", "cafes-tea", "tea", "rooftop", "sunset-view", "wifi", "medina", "budget", "price-budget", "ramadan-friendly"],
      isHiddenGem: false,
      isTemporarilyHidden: false,
      verificationStatus: "verified"
    },

    // ── 3. UI (presentation, stories, schedules, location, menus & contacts) ──
    ui: {
      name: "Café Sindibad",
      neighborhood: "Outa El Hammam",
      description: "Spacious, relaxed cafe tucked behind the historic Kasbah, offering cheap Moroccan mint tea and unbeatable panoramic medina views.",
      customStory: "Elevated on the upper slope directly behind Chefchaouen's 15th-century Kasbah walls, Café Sindibad's multi-tier rooftop deck has long been a backpacker secret for sketching, sipping mint tea, and watching twilight settle over the blue medina.",
      tip: "Sit on the upper panoramic deck for some of the best sunset photo angles over the blue rooftops and Grand Mosque.",
      badge: "local",
      bestDishes: ["Moroccan Mint Tea", "Harira Soup", "Simple Kefta Panini"],
      pros: ["Magnificent high panoramic photo views over the Kasbah and medina", "Extremely budget-friendly mint tea and coffee", "Relaxed, unhurried vibe with free WiFi"],
      cons: ["Food menu is limited to basic quick bites and sandwiches", "Multiple steep flights of stairs to the upper terrace"],
      knowBeforeYouGo: ["Best visited for tea, juice, or light snacks rather than a full dinner", "Cash only", "Steep narrow staircase to upper decks"],
      viewType: "panoramic",
      languagesSpoken: ["Arabic", "French", "Spanish"],
      bestTimeToVisit: "17:00 – 19:00 for golden-hour photography over the Kasbah and blue medina",
      averageWaitMinutes: 5,
      exactAddressAndCoordinates: {
        address: "Rue Ibn Asskar (behind the Kasbah), Chefchaouen 91000",
        lat: 35.1693,
        lng: -5.26095
      },
      googleRating: 4.1,
      googleReviewCount: 887,
      tripadvisorRating: 4.0,
      tripadvisorReviewCount: 415,
      theforkRating: 4.0,
      theforkReviewCount: 150,
      restaurantguruRating: 4.1,
      restaurantguruReviewCount: 887,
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
      seasonalHoursNote: "Closes shortly after dusk (~21:00); best daylight and sunset visibility year-round.",
      googleMapsUrl: "https://maps.google.com/?q=Cafe+Sindibad+Chefchaouen",
      reservationMethod: ["phone", "walk-in"],
      reservationContact: "+212539989183",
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
        tag: "Cheap Tea & Views",
        tagColor: "money",
        tone: "good",
        description: "Among the cheapest panoramic views in town (~15–20 MAD for tea or juice, ~35–50 MAD snacks); cash only.",
        state: "verified"
      },
      {
        id: "health-safety",
        title: "Health & Safety",
        icon: "droplets",
        tag: "Simple Tea & Snacks",
        tagColor: "water",
        tone: "good",
        description: "Basic cafe fare—boiled mint tea, fresh citrus juices, and toasted paninis—with straightforward hygiene.",
        state: "verified"
      },
      {
        id: "culinary-authenticity",
        title: "Culinary Authenticity",
        icon: "chef",
        tag: "Come for Tea",
        tagColor: "food",
        tone: "caution",
        description: "Great for traditional sweet mint tea and harira, though main dishes are simple compared to dedicated medina kitchens.",
        state: "verified"
      },
      {
        id: "comfort-environment",
        title: "Comfort & Atmosphere",
        icon: "megaphone",
        tag: "Laid-Back Rooftop",
        tagColor: "safety",
        tone: "good",
        description: "Breezy, unpretentious panoramic terraces behind the Kasbah; steep stairs and open railings require care.",
        state: "verified"
      },
      {
        id: "service-expectations",
        title: "Service Expectations",
        icon: "clock",
        tag: "Chill Cafe Pace",
        tagColor: "safety",
        tone: "good",
        description: "Relaxed, hands-off service—nobody rushes you off a table while you enjoy sunset views or WiFi.",
        state: "verified"
      }
    ],

    // ── 5. REVIEWS ──
    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: "e-chefchaouen-17",
    city: "chefchaouen",

    // ── 1. QUIZ (personalization, mood & matching) ──
    quiz: {
      lifestyle: "lean",
      groupTypes: ["solo", "friends", "couple"],
      mealTypes: ["breakfast", "brunch"],
      experienceTypes: ["cafes-tea", "hidden-gem"],
      foodStyles: ["Moroccan", "Cafe & Pastry"],
      cuisineTags: ["moroccan-traditional", "cafe-pastry"],
      archetypeAffinity: ["history-weaver", "quiet-mystic", "budget", "culture"],
      vibeTags: ["hole-in-wall", "hidden-gem", "authentic", "local-favorite"],
      crowdLevel: "quiet"
    },

    // ── 2. FILTER (search criteria, dietary rules, logistics & flags) ──
    filter: {
      pricePerPerson: 3.5,
      isHalal: true,
      halalStatus: "likely-halal-food",
      isVegetarianFriendly: true,
      servesAlcohol: false,
      alcoholPolicy: "dry",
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
      ramadanFriendly: "special-ftour",
      closedDays: [],
      seatingTypes: ["indoor"],
      paymentMethods: ["cash"],
      tags: ["moroccan", "halal", "dry", "vegetarian", "breakfast", "brunch", "cafes-tea", "cafe-pastry", "medina", "budget", "price-budget", "hidden-gem", "hole-in-wall", "authentic", "ramadan-friendly"],
      isHiddenGem: true,
      isTemporarilyHidden: true,
      verificationStatus: "possibly-closed"
    },

    // ── 3. UI (presentation, stories, schedules, location, menus & contacts) ──
    ui: {
      name: "Lecheria Venezia",
      neighborhood: "Souika",
      description: "Tiny, four-chair medina dairy bar known for traditional Moroccan breakfast platters, artisanal amlou, and fresh warm msemen.",
      customStory: "A beloved hole-in-the-wall dairy bar near Bab Ssour where locals once stopped every morning for warm msemen flatbreads, mountain honey, and homemade almond-argan amlou—now frequently reported closed.",
      tip: "Multiple recent listings mark Lecheria Venezia as permanently or seasonally closed—check locally near Bab El Sor before making a dedicated detour.",
      badge: "hidden-gem",
      bestDishes: ["Moroccan Breakfast Platter", "Msemen with Honey", "Avocado Smoothie"],
      pros: ["Authentic artisanal amlou and mountain honey", "Charming traditional Moroccan dairy bar vibe", "Very affordable breakfast prices"],
      cons: ["Widely reported permanently or seasonally closed online", "Extremely tiny 4-chair interior"],
      knowBeforeYouGo: ["Currently flagged as possibly/permanently closed on major map directories", "If reopened, cash only and strictly morning/early afternoon", "Very limited seating inside"],
      viewType: "interior",
      languagesSpoken: ["Arabic", "French"],
      bestTimeToVisit: "08:00 – 10:30 for fresh morning msemen (verify locally if open)",
      averageWaitMinutes: 5,
      exactAddressAndCoordinates: {
        address: "68 Bab El Sor, Souika, Chefchaouen 91000",
        lat: 35.1684,
        lng: -5.2637
      },
      googleRating: 4.8,
      googleReviewCount: 188,
      tripadvisorRating: 4.7,
      tripadvisorReviewCount: 45,
      theforkRating: 4.7,
      theforkReviewCount: 20,
      restaurantguruRating: 4.8,
      restaurantguruReviewCount: 188,
      openTime: "07:00",
      closeTime: "18:00",
      weeklySchedule: [
        { day: "Monday", openTime: "07:00", closeTime: "18:00", isClosed: false },
        { day: "Tuesday", openTime: "07:00", closeTime: "18:00", isClosed: false },
        { day: "Wednesday", openTime: "07:00", closeTime: "18:00", isClosed: false },
        { day: "Thursday", openTime: "07:00", closeTime: "18:00", isClosed: false },
        { day: "Friday", openTime: "07:00", closeTime: "18:00", isClosed: false },
        { day: "Saturday", openTime: "07:00", closeTime: "18:00", isClosed: false },
        { day: "Sunday", openTime: "07:00", closeTime: "18:00", isClosed: false }
      ],
      seasonalHoursNote: "Flagged as possibly permanently closed across Google Maps and Wanderlog; kept hidden pending on-ground confirmation.",
      googleMapsUrl: "https://maps.google.com/?q=Lecheria+Venezia+Chefchaouen",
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
        tag: "Ultra-Budget",
        tagColor: "money",
        tone: "good",
        description: "Historically ~20–35 MAD for full breakfast plates and smoothies; cash only.",
        state: "verified"
      },
      {
        id: "health-safety",
        title: "Health & Safety",
        icon: "droplets",
        tag: "Traditional Dairy Bar",
        tagColor: "water",
        tone: "good",
        description: "Simple fresh-made flatbreads, pasteurized milk smoothies, honey, and artisanal nut spreads.",
        state: "verified"
      },
      {
        id: "culinary-authenticity",
        title: "Culinary Authenticity",
        icon: "chef",
        tag: "Artisanal Amlou",
        tagColor: "food",
        tone: "good",
        description: "Authentic Moroccan neighborhood dairy-bar breakfast fare, praised for homemade amlou and warm msemen.",
        state: "verified"
      },
      {
        id: "comfort-environment",
        title: "Comfort & Atmosphere",
        icon: "megaphone",
        tag: "4-Seat Hole-in-Wall",
        tagColor: "safety",
        tone: "caution",
        description: "Tiny 4-chair room with almost no space for luggage or groups; takeaway was often easier.",
        state: "verified"
      },
      {
        id: "service-expectations",
        title: "Service Expectations",
        icon: "clock",
        tag: "Likely Closed",
        tagColor: "safety",
        tone: "caution",
        description: "Currently marked permanently closed on major directories; do not rely on it without checking in person.",
        state: "verified"
      }
    ],

    // ── 5. REVIEWS ──
    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: "e-chefchaouen-18",
    city: "chefchaouen",

    // ── 1. QUIZ (personalization, mood & matching) ──
    quiz: {
      lifestyle: "balanced",
      groupTypes: ["solo", "friends", "couple"],
      mealTypes: ["breakfast", "lunch", "dinner", "afternoon-tea"],
      experienceTypes: ["cafes-tea", "rooftop"],
      foodStyles: ["Mediterranean", "Vegetarian/Vegan", "Cafe & Pastry"],
      cuisineTags: ["international", "cafe-pastry"],
      archetypeAffinity: ["modern-nomad", "sensory-seeker", "nomad", "first-timer"],
      vibeTags: ["rooftop", "relaxed", "local-favorite"],
      crowdLevel: "balanced"
    },

    // ── 2. FILTER (search criteria, dietary rules, logistics & flags) ──
    filter: {
      pricePerPerson: 8,
      isHalal: true,
      halalStatus: "likely-halal-food",
      isVegetarianFriendly: true,
      servesAlcohol: false,
      alcoholPolicy: "dry",
      wiFi: true,
      airConditioning: false,
      wheelchairAccessible: false,
      hasDelivery: false,
      hasParking: false,
      nearMedina: true,
      nearBeach: false,
      nearCenter: true,
      hasEnglishStaff: true,
      hasFrenchStaff: true,
      ramadanFriendly: "serves-lunch",
      closedDays: ["tuesday"],
      seatingTypes: ["indoor", "rooftop"],
      paymentMethods: ["cash", "credit_card"],
      tags: ["halal", "dry", "vegetarian", "vegan", "breakfast", "lunch", "dinner", "afternoon-tea", "cafes-tea", "coffee", "rooftop", "wifi", "medina", "price-budget", "local-favorite", "ramadan-friendly"],
      isHiddenGem: false,
      isTemporarilyHidden: false,
      verificationStatus: "verified"
    },

    // ── 3. UI (presentation, stories, schedules, location, menus & contacts) ──
    ui: {
      name: "Restaurant Hamsa",
      neighborhood: "Outa El Hammam",
      description: "Trendy, bohemian rooftop cafe serving fresh organic salads, healthy bowls, craft specialty coffee, and modern Mediterranean bites.",
      customStory: "Above the buzz of Place Outa El Hammam at number 32, Hamsa brings third-wave espresso, colorful beetroot hummus, and quinoa bowls to a sunlit blue-and-wicker rooftop overlooking the medina rooftops.",
      tip: "It is the standout spot on the main square for a proper flat white and a fresh beetroot hummus or quinoa bowl—note that they close Tuesdays.",
      badge: "local-favorite",
      bestDishes: ["Healthy Quinoa Salad", "Beetroot Hummus", "Specialty Flat White"],
      pros: ["Best specialty espresso coffee on Place Outa El Hammam", "Vibrant healthy vegan and vegetarian bowls", "Relaxed bohemian rooftop above the square"],
      cons: ["Closed on Tuesdays", "Terrace tables fill up quickly around midday lunch"],
      knowBeforeYouGo: ["Closed on Tuesdays", "Entrance is up stairs off Place Outa El Hammam", "Ideal for digital nomads wanting coffee, WiFi, and healthy lunches"],
      viewType: "rooftop",
      languagesSpoken: ["Arabic", "French", "English"],
      bestTimeToVisit: "10:30 – 12:30 for morning coffee and quiet laptop work or sunny lunch",
      averageWaitMinutes: 10,
      exactAddressAndCoordinates: {
        address: "32 Place Outa El Hammam, Chefchaouen 91000",
        lat: 35.16878,
        lng: -5.26264
      },
      googleRating: 4.5,
      googleReviewCount: 450,
      tripadvisorRating: 4.5,
      tripadvisorReviewCount: 247,
      theforkRating: 4.5,
      theforkReviewCount: 90,
      restaurantguruRating: 4.5,
      restaurantguruReviewCount: 450,
      openTime: "10:00",
      closeTime: "22:00",
      weeklySchedule: [
        { day: "Monday", openTime: "10:00", closeTime: "22:00", isClosed: false },
        { day: "Tuesday", openTime: "10:00", closeTime: "22:00", isClosed: true },
        { day: "Wednesday", openTime: "10:00", closeTime: "22:00", isClosed: false },
        { day: "Thursday", openTime: "10:00", closeTime: "22:00", isClosed: false },
        { day: "Friday", openTime: "10:00", closeTime: "22:00", isClosed: false },
        { day: "Saturday", openTime: "10:00", closeTime: "22:00", isClosed: false },
        { day: "Sunday", openTime: "10:00", closeTime: "22:00", isClosed: false }
      ],
      seasonalHoursNote: "Closed Tuesdays; opening time varies slightly between 10:00 and 11:30 depending on season.",
      googleMapsUrl: "https://maps.google.com/?q=Restaurant+Hamsa+Chefchaouen",
      reservationMethod: ["phone", "whatsapp", "walk-in"],
      reservationContact: "+212660305373",
      bookingUrl: "",
      whatsappNumber: "+212660305373",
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
        tag: "Cafe-Bistro Pricing",
        tagColor: "money",
        tone: "good",
        description: "Moderately priced specialty cafe (~60–110 MAD per meal) with clearly listed menu prices and card option.",
        state: "verified"
      },
      {
        id: "health-safety",
        title: "Health & Safety",
        icon: "droplets",
        tag: "Fresh Organic Prep",
        tagColor: "water",
        tone: "good",
        description: "Focuses on washed fresh greens, plant-based dips, smoothies, and clean barista coffee equipment.",
        state: "verified"
      },
      {
        id: "culinary-authenticity",
        title: "Culinary Authenticity",
        icon: "chef",
        tag: "Modern Healthy Fusion",
        tagColor: "food",
        tone: "good",
        description: "Intentionally contemporary—a refreshing stop for healthy Mediterranean bowls and proper espresso rather than traditional tagines.",
        state: "verified"
      },
      {
        id: "comfort-environment",
        title: "Comfort & Atmosphere",
        icon: "megaphone",
        tag: "Boho Rooftop Stairs",
        tagColor: "safety",
        tone: "good",
        description: "Relaxed sunlit terrace overlooking the square without street-level touts; stairs restrict wheelchair access.",
        state: "verified"
      },
      {
        id: "service-expectations",
        title: "Service Expectations",
        icon: "clock",
        tag: "Closed Tuesdays",
        tagColor: "safety",
        tone: "caution",
        description: "Friendly, English-speaking cafe crew; remember Tuesday closure and arrive early for sunny rooftop tables.",
        state: "verified"
      }
    ],

    // ── 5. REVIEWS ──
    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: "e-chefchaouen-19",
    city: "chefchaouen",

    // ── 1. QUIZ (personalization, mood & matching) ──
    quiz: {
      lifestyle: "balanced",
      groupTypes: ["couple", "family", "friends", "kids-friendly"],
      mealTypes: ["lunch", "dinner", "late-night"],
      experienceTypes: ["traditional", "casual", "rooftop"],
      foodStyles: ["Moroccan", "Tagine & Couscous"],
      cuisineTags: ["moroccan-traditional"],
      archetypeAffinity: ["social-collector", "history-weaver", "first-timer", "budget"],
      vibeTags: ["bustling", "rooftop", "authentic"],
      crowdLevel: "bustling"
    },

    // ── 2. FILTER (search criteria, dietary rules, logistics & flags) ──
    filter: {
      pricePerPerson: 7.5,
      isHalal: true,
      halalStatus: "likely-halal-food",
      isVegetarianFriendly: true,
      servesAlcohol: false,
      alcoholPolicy: "dry",
      wiFi: true,
      airConditioning: false,
      wheelchairAccessible: true,
      hasDelivery: false,
      hasParking: false,
      nearMedina: true,
      nearBeach: false,
      nearCenter: true,
      hasEnglishStaff: false,
      hasFrenchStaff: true,
      ramadanFriendly: "serves-lunch",
      closedDays: [],
      seatingTypes: ["indoor", "rooftop", "terrace"],
      paymentMethods: ["cash"],
      tags: ["moroccan", "halal", "dry", "vegetarian", "traditional", "rooftop", "terrace", "lunch", "dinner", "late-night", "wifi", "medina", "family-friendly", "step-free", "wheelchair-accessible", "price-budget", "authentic", "ramadan-friendly"],
      isHiddenGem: false,
      isTemporarilyHidden: false,
      verificationStatus: "verified"
    },

    // ── 3. UI (presentation, stories, schedules, location, menus & contacts) ──
    ui: {
      name: "Restaurant Paloma",
      neighborhood: "Outa El Hammam",
      description: "High-volume, lively medina staple situated right off Place Outa El Hammam, offering dependable pastillas, chicken tagines, and mint tea.",
      customStory: "Right where Rue Assaida Alhorra meets Place Outa El Hammam, Restaurant Paloma has served waves of travelers for years with crisp flaky pastillas, dependable chicken tagines, and late-evening terrace dining.",
      tip: "Request a table on the upper terrace for a calmer view above the busy square foot traffic.",
      badge: "local",
      bestDishes: ["Lemon Chicken Tagine", "Beef Pastilla", "Moroccan Salads"],
      pros: ["Prime central location right off Place Outa El Hammam", "Fast service with generous portion sizes and late hours", "Crisp, flavorful chicken and beef pastillas"],
      cons: ["High tourist foot traffic during peak hours", "Cash only"],
      knowBeforeYouGo: ["Ground-level access is step-free, while upper terrace requires stairs", "Cash only—no credit cards accepted", "Waitstaff outside can be enthusiastic—check menu prices first"],
      viewType: "street",
      languagesSpoken: ["Arabic", "French", "Spanish"],
      bestTimeToVisit: "13:00 – 15:00 for lunch or 21:00+ for late dinner after crowds thin",
      averageWaitMinutes: 10,
      exactAddressAndCoordinates: {
        address: "Plaza Outa Hammam, Rue Assaida Alhorra, Chefchaouen 91000",
        lat: 35.1686,
        lng: -5.2625
      },
      googleRating: 4.4,
      googleReviewCount: 375,
      tripadvisorRating: 4.5,
      tripadvisorReviewCount: 180,
      theforkRating: 4.4,
      theforkReviewCount: 70,
      restaurantguruRating: 4.4,
      restaurantguruReviewCount: 375,
      openTime: "09:00",
      closeTime: "23:30",
      weeklySchedule: [
        { day: "Monday", openTime: "09:00", closeTime: "23:30", isClosed: false },
        { day: "Tuesday", openTime: "09:00", closeTime: "23:30", isClosed: false },
        { day: "Wednesday", openTime: "09:00", closeTime: "23:30", isClosed: false },
        { day: "Thursday", openTime: "09:00", closeTime: "23:30", isClosed: false },
        { day: "Friday", openTime: "09:00", closeTime: "23:30", isClosed: false },
        { day: "Saturday", openTime: "09:00", closeTime: "23:30", isClosed: false },
        { day: "Sunday", openTime: "09:00", closeTime: "23:30", isClosed: false }
      ],
      seasonalHoursNote: "Open daily; stays open until midnight during busy summer evenings.",
      googleMapsUrl: "https://maps.google.com/?q=Restaurant+Paloma+Chefchaouen",
      reservationMethod: ["phone", "website", "walk-in"],
      reservationContact: "+212663077460",
      bookingUrl: "https://smailpaloma.com",
      whatsappNumber: "",
      website: "https://smailpaloma.com",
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
        tag: "Verify Cash Total",
        tagColor: "money",
        tone: "caution",
        description: "Reasonable central pricing (~60–90 MAD per meal) on printed menus, but strictly cash only—confirm your order clearly.",
        state: "verified"
      },
      {
        id: "health-safety",
        title: "Health & Safety",
        icon: "droplets",
        tag: "High-Volume Kitchen",
        tagColor: "water",
        tone: "good",
        description: "Fast meal turnover keeps soups, roast meats, and cooked salads fresh throughout long operating hours.",
        state: "verified"
      },
      {
        id: "culinary-authenticity",
        title: "Culinary Authenticity",
        icon: "chef",
        tag: "Reliable Classics",
        tagColor: "food",
        tone: "good",
        description: "Dependable Moroccan comfort plates—especially crisp pastilla and lemon-olive chicken tagines.",
        state: "verified"
      },
      {
        id: "comfort-environment",
        title: "Comfort & Atmosphere",
        icon: "megaphone",
        tag: "Busy Corner Spot",
        tagColor: "safety",
        tone: "caution",
        description: "Ground-level seating is step-free but sits in heavy tourist foot traffic; upper terrace is calmer.",
        state: "verified"
      },
      {
        id: "service-expectations",
        title: "Service Expectations",
        icon: "clock",
        tag: "Fast & Lively",
        tagColor: "safety",
        tone: "good",
        description: "Brisk high-volume service with Arabic, French, and Spanish spoken; open late when other kitchens close.",
        state: "verified"
      }
    ],

    // ── 5. REVIEWS ──
    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: "e-chefchaouen-20",
    city: "chefchaouen",

    // ── 1. QUIZ (personalization, mood & matching) ──
    quiz: {
      lifestyle: "balanced",
      groupTypes: ["family", "friends", "solo", "kids-friendly"],
      mealTypes: ["breakfast", "brunch", "lunch", "dinner", "snack"],
      experienceTypes: ["cafes-tea", "casual"],
      foodStyles: ["Cafe & Pastry", "Mediterranean", "International"],
      cuisineTags: ["cafe-pastry", "international"],
      archetypeAffinity: ["modern-nomad", "sensory-seeker", "nomad", "culture", "first-timer"],
      vibeTags: ["relaxed", "intimate", "local-favorite"],
      crowdLevel: "balanced"
    },

    // ── 2. FILTER (search criteria, dietary rules, logistics & flags) ──
    filter: {
      pricePerPerson: 7,
      isHalal: true,
      halalStatus: "likely-halal-food",
      isVegetarianFriendly: true,
      servesAlcohol: false,
      alcoholPolicy: "dry",
      wiFi: true,
      airConditioning: true,
      wheelchairAccessible: false,
      hasDelivery: false,
      hasParking: false,
      nearMedina: true,
      nearBeach: false,
      nearCenter: true,
      hasEnglishStaff: true,
      hasFrenchStaff: true,
      ramadanFriendly: "serves-lunch",
      closedDays: [],
      seatingTypes: ["indoor", "terrace"],
      paymentMethods: ["cash", "credit_card"],
      tags: ["halal", "dry", "vegetarian", "breakfast", "brunch", "lunch", "dinner", "snack", "cafes-tea", "cafe-pastry", "coffee", "juice", "terrace", "wifi", "ac", "medina", "family-friendly", "price-budget", "local-favorite", "ramadan-friendly"],
      isHiddenGem: false,
      isTemporarilyHidden: false,
      verificationStatus: "verified"
    },

    // ── 3. UI (presentation, stories, schedules, location, menus & contacts) ──
    ui: {
      name: "Fornaccio",
      neighborhood: "Bab Souq",
      description: "Stylish vintage-industrial coffee shop and concept kitchen at Bab Souq, serving healthy brunch formulas, avocado toasts, and organic juices.",
      customStory: "Located along Avenue Sidi Abdelhamid by the Bab Souq medina gate, Fornaccio blends Moroccan craftsmanship with warm industrial-chic design—pairing artisan espresso and smoothie bowls with local Chaouni goat cheese breakfasts.",
      tip: "Order the Fornaccio Formula breakfast with local jebli goat cheese, olive tapenade, mkila eggs, and honey-almond yogurt.",
      badge: "local-favorite",
      bestDishes: ["Fornaccio Formula Breakfast", "Avocado & Poached Egg Toast", "Fresh Fruit Smoothie"],
      pros: ["Atmospheric vintage-industrial decor with air conditioning", "Organic, health-conscious brunch ingredients", "Excellent specialty coffee and calm remote-work vibe with WiFi"],
      cons: ["Located at the Bab Souq gate rather than Outa El Hammam square", "Can get busy during weekend brunch hours"],
      knowBeforeYouGo: ["Easy taxi access via Avenue Sidi Abdelhamid outside Bab Souq", "Great climate-controlled indoor option on hot afternoons or rainy days", "Accepts cards and cash"],
      viewType: "street",
      languagesSpoken: ["Arabic", "French", "English", "Spanish"],
      bestTimeToVisit: "09:00 – 11:30 for signature brunch formulas and specialty coffee",
      averageWaitMinutes: 10,
      exactAddressAndCoordinates: {
        address: "Avenue Sidi Abdelhamid, Bab Souq, Chefchaouen 91000",
        lat: 35.1698,
        lng: -5.2662
      },
      googleRating: 4.2,
      googleReviewCount: 390,
      tripadvisorRating: 4.0,
      tripadvisorReviewCount: 80,
      theforkRating: 4.1,
      theforkReviewCount: 40,
      restaurantguruRating: 4.2,
      restaurantguruReviewCount: 390,
      openTime: "08:30",
      closeTime: "22:00",
      weeklySchedule: [
        { day: "Monday", openTime: "08:30", closeTime: "22:00", isClosed: false },
        { day: "Tuesday", openTime: "08:30", closeTime: "22:00", isClosed: false },
        { day: "Wednesday", openTime: "08:30", closeTime: "22:00", isClosed: false },
        { day: "Thursday", openTime: "08:30", closeTime: "22:00", isClosed: false },
        { day: "Friday", openTime: "08:30", closeTime: "22:00", isClosed: false },
        { day: "Saturday", openTime: "08:30", closeTime: "22:00", isClosed: false },
        { day: "Sunday", openTime: "08:30", closeTime: "22:00", isClosed: false }
      ],
      seasonalHoursNote: "Open daily 08:30–22:00; ideal air-conditioned shelter in summer and cozy indoor refuge in winter.",
      googleMapsUrl: "https://maps.google.com/?q=Fornaccio+Chefchaouen",
      reservationMethod: ["phone", "whatsapp", "website", "walk-in"],
      reservationContact: "+212661104336",
      bookingUrl: "https://fornaccio.ma",
      whatsappNumber: "+212661104336",
      website: "https://fornaccio.ma",
      instagram: "https://instagram.com/fornaccio.coffeeshop",
      menu: {
        currency: "MAD",
        lastUpdated: "2026-12-25",
        serviceChargeIncluded: true,
        sections: [
          {
            id: "fornaccio-tagines",
            title: "Tagines & Warm Dishes",
            titleEn: "Moroccan Tagines & Coastal Pans",
            description: "Near Bab Souk in Chefchaouen medina (prices from Restaurant Guru; may shift slightly by season).",
            items: [
              { id: "forn-kefta-tagine", name: "Kefta, Tomato Sauce & Egg Tagine", nameEn: "Kefta & Egg Tagine", description: "Spiced beef meatballs simmered in tomato sauce with eggs.", price: 60, dietary: ["halal", "gluten-free", "dairy-free"] },
              { id: "forn-garlic-shrimps", name: "Shrimps with Olive Oil & Garlic", nameEn: "Garlic & Olive Oil Shrimp", description: "Sizzling pan of shrimp cooked in fragrant olive oil and garlic.", price: 70, dietary: ["halal", "gluten-free", "dairy-free"] },
              { id: "forn-chicken-tagine", name: "Chicken with Olives & Lemon Tagine", nameEn: "Chicken, Lemon & Olive Tagine", description: "Classic Moroccan preserved-lemon and green-olive chicken tagine.", price: 80, isSignature: true, dietary: ["halal", "gluten-free", "dairy-free"] },
              { id: "forn-octopus-shrimps", name: "Octopus & Shrimps", nameEn: "Octopus & Shrimp Pan", description: "Tender coastal octopus and shrimp cooked in savory olive oil.", price: 80, dietary: ["halal", "gluten-free", "dairy-free"] },
              { id: "forn-fish-tagine", name: "Fish & Tomato Sauce Tagine", nameEn: "Fish & Tomato Tagine", description: "Local fish fillet simmered in spiced tomato sauce.", price: 90, dietary: ["halal", "gluten-free", "dairy-free"] },
              { id: "forn-goat-figs", name: "Goat & Figs Tagine", nameEn: "Rif Goat & Fig Tagine", description: "Regional mountain specialty pairing tender goat meat with sweet figs.", price: 100, isSignature: true, dietary: ["halal", "gluten-free", "dairy-free"] }
            ]
          },
          {
            id: "fornaccio-pastillas",
            title: "Pastillas",
            titleEn: "Crispy Moroccan Pastillas",
            description: "Flaky savory-sweet pies baked golden to order.",
            items: [
              { id: "forn-chicken-pastilla", name: "Chicken Pastilla", nameEn: "Chicken Pastilla", description: "Spiced shredded chicken, almonds, and cinnamon wrapped in crisp pastry.", price: 80, dietary: ["halal"] },
              { id: "forn-fish-pastilla", name: "Fish Pastilla", nameEn: "Seafood Pastilla", description: "Savory fresh fish and vermicelli baked in flaky warqa pastry.", price: 100, isSignature: true, dietary: ["halal"] }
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
        tag: "Clear Brunch Value",
        tagColor: "money",
        tone: "good",
        description: "Set breakfast formulas (~55–85 MAD) and café plates are transparently priced with card payment support.",
        state: "verified"
      },
      {
        id: "health-safety",
        title: "Health & Safety",
        icon: "droplets",
        tag: "Modern Concept Kitchen",
        tagColor: "water",
        tone: "good",
        description: "Spotless open-cafe standards, fresh organic juices, clean ice, and well-maintained modern restrooms.",
        state: "verified"
      },
      {
        id: "culinary-authenticity",
        title: "Culinary Authenticity",
        icon: "chef",
        tag: "Chaouni Brunch Twist",
        tagColor: "food",
        tone: "good",
        description: "Blends contemporary avocado toast and specialty espresso with authentic local jebli goat cheese and mkila eggs.",
        state: "verified"
      },
      {
        id: "comfort-environment",
        title: "Comfort & Atmosphere",
        icon: "megaphone",
        tag: "AC & Work-Friendly",
        tagColor: "safety",
        tone: "good",
        description: "Stylish vintage-industrial seating with air conditioning and calm background music—rare comfort near the medina.",
        state: "verified"
      },
      {
        id: "service-expectations",
        title: "Service Expectations",
        icon: "clock",
        tag: "Friendly Multilingual",
        tagColor: "safety",
        tone: "good",
        description: "Polished English-, French-, and Spanish-speaking baristas; brunch orders take ~15 minutes when busy.",
        state: "verified"
      }
    ],

    // ── 5. REVIEWS ──
    reviewsData: { sources: [], reviews: [] }
  }
];
