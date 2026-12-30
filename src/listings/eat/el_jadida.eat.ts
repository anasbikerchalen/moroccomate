/**
 * =========================================================================
 * MOROCCAN MATE — FOOD (EAT) LISTINGS: EL JADIDA
 * =========================================================================
 * MASTER TEMPLATE REFERENCE & ALLOWED ARRAY OPTIONS BIBLE
 * Canonical Bible File: src/listings/eat/template.eat.ts
 *
 * This file strictly adheres to the schema and values defined in template.eat.ts.
 * =========================================================================
 */

import type { EatListing } from '../types';

export const el_jadidaEat: EatListing[] = [
  {
    id: "e-el_jadida-la-portugaise",
    city: "el_jadida",

    // ── 1. QUIZ (personalization, mood & matching) ──
    quiz: {
      lifestyle: "balanced",
      groupTypes: ["couple", "family", "friends", "solo", "kids-friendly"],
      mealTypes: ["breakfast", "lunch", "dinner"],
      experienceTypes: ["seafood", "traditional", "casual"],
      foodStyles: ["Seafood", "Moroccan", "Mediterranean"],
      cuisineTags: ["seafood", "moroccan-traditional", "international"],
      archetypeAffinity: ["history-weaver", "sensory-seeker", "social-collector", "first-timer", "foodie"],
      vibeTags: ["authentic", "local-favorite", "bustling", "step-free"],
      crowdLevel: "bustling"
    },

    // ── 2. FILTER (search criteria, dietary rules, logistics & flags) ──
    filter: {
      pricePerPerson: 16,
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
      nearBeach: true,
      nearCenter: true,
      hasEnglishStaff: true,
      hasFrenchStaff: true,
      ramadanFriendly: "special-ftour",
      closedDays: [],
      seatingTypes: ["indoor", "terrace"],
      paymentMethods: ["cash", "credit_card"],
      tags: ["moroccan", "seafood", "halal", "dry", "vegetarian", "traditional", "breakfast", "lunch", "dinner", "terrace", "wifi", "medina", "beach", "family-friendly", "step-free", "wheelchair-accessible", "price-mid", "local-favorite", "authentic", "ramadan-friendly"],
      isHiddenGem: false,
      isTemporarilyHidden: false,
      verificationStatus: "verified"
    },

    // ── 3. UI (presentation, stories, schedules, location, menus & contacts) ──
    ui: {
      name: "Restaurant La Portugaise",
      neighborhood: "Cité Portugaise",
      description: "A charming, bustling seafood and Moroccan eatery nestled inside the historic ramparts of the Portuguese City (Mazagan). Famous for freshly caught sea bass, grilled sardines, rich seafood pastillas, and warm local hospitality.",
      customStory: "Set along Rue Hachmi Bahbah steps from the Manueline Cistern inside UNESCO-listed Cité Portugaise, La Portugaise draws sightseeing travelers and local families into its vaulted stone dining room for coastal pastilla and daily-catch tagines.",
      tip: "Arrive slightly before 13:00 for lunch as tables inside the historic stone interior fill quickly with tour groups.",
      badge: "local-favorite",
      bestDishes: ["Seafood Pastilla", "Grilled Sea Bass", "Tajine de Poisson du Jour"],
      pros: ["Atmospheric historic setting right inside Cité Portugaise", "Dependable seafood pastilla and Moroccan fish tagines", "Step-free ground-floor entry with WiFi"],
      cons: ["Can get crowded with midday tour groups", "Service slows down noticeably at peak lunch rush"],
      knowBeforeYouGo: ["Pedestrian-only fortress walls—park outside Cité Portugaise and walk 3–5 minutes", "Carry cash as backup if card terminals lose signal inside thick stone walls", "Expect lively midday tour-group energy"],
      viewType: "city",
      languagesSpoken: ["Arabic", "French", "English", "Spanish"],
      bestTimeToVisit: "12:30 – 13:30 for lunch right after visiting the Portuguese Cistern",
      averageWaitMinutes: 15,
      exactAddressAndCoordinates: {
        address: "10 Rue Hachmi Bahbah, Cité Portugaise, El Jadida 24000",
        lat: 33.2572,
        lng: -8.5078
      },
      googleRating: 4.6,
      googleReviewCount: 1249,
      tripadvisorRating: 4.7,
      tripadvisorReviewCount: 420,
      theforkRating: 4.6,
      theforkReviewCount: 85,
      restaurantguruRating: 4.8,
      restaurantguruReviewCount: 1399,
      openTime: "09:00",
      closeTime: "23:30",
      weeklySchedule: [
        { day: "Monday", openTime: "09:00", closeTime: "23:00", isClosed: false },
        { day: "Tuesday", openTime: "09:00", closeTime: "23:00", isClosed: false },
        { day: "Wednesday", openTime: "09:00", closeTime: "23:00", isClosed: false },
        { day: "Thursday", openTime: "09:00", closeTime: "23:00", isClosed: false },
        { day: "Friday", openTime: "09:00", closeTime: "23:00", isClosed: false },
        { day: "Saturday", openTime: "09:00", closeTime: "23:30", isClosed: false },
        { day: "Sunday", openTime: "09:00", closeTime: "23:30", isClosed: false }
      ],
      seasonalHoursNote: "Open daily from 09:00; closes at 23:30 on weekends and stays lively throughout summer.",
      googleMapsUrl: "https://maps.google.com/?q=Restaurant+La+Portugaise+El+Jadida",
      reservationMethod: ["phone", "walk-in"],
      reservationContact: "+212604070753",
      bookingUrl: "",
      whatsappNumber: "+212604070753",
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
        tag: "Printed Medina Menu",
        tagColor: "money",
        tone: "good",
        description: "Mid-range fortress pricing (~100–160 MAD per person) on printed menus; carry cash in case card machines are down.",
        state: "verified"
      },
      {
        id: "health-safety",
        title: "Health & Safety",
        icon: "droplets",
        tag: "Busy Kitchen Turnover",
        tagColor: "water",
        tone: "caution",
        description: "High meal turnover keeps grilled fish and tagines fresh, though a few recent travelers noted inconsistent table upkeep during peak rushes.",
        state: "verified"
      },
      {
        id: "culinary-authenticity",
        title: "Culinary Authenticity",
        icon: "chef",
        tag: "Classic Coastal Moroccan",
        tagColor: "food",
        tone: "good",
        description: "Strong on traditional seafood pastilla, fried calamari, and chermoula fish tagines.",
        state: "verified"
      },
      {
        id: "comfort-environment",
        title: "Comfort & Atmosphere",
        icon: "megaphone",
        tag: "Historic Vaulted Hall",
        tagColor: "safety",
        tone: "good",
        description: "Step-free historic stone interior inside Cité Portugaise; natural coastal breeze without central AC.",
        state: "verified"
      },
      {
        id: "service-expectations",
        title: "Service Expectations",
        icon: "clock",
        tag: "Slow Midday Peak",
        tagColor: "safety",
        tone: "caution",
        description: "Friendly multilingual staff, but expect 20–30 minute waits when tour buses arrive between 13:00 and 15:00.",
        state: "verified"
      }
    ],

    // ── 5. REVIEWS ──
    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: "e-el_jadida-le-lokal",
    city: "el_jadida",

    // ── 1. QUIZ (personalization, mood & matching) ──
    quiz: {
      lifestyle: "balanced",
      groupTypes: ["couple", "friends", "solo"],
      mealTypes: ["breakfast", "brunch", "lunch", "dinner", "afternoon-tea"],
      experienceTypes: ["rooftop", "cafes-tea", "hidden-gem"],
      foodStyles: ["Moroccan", "Cafe & Pastry", "Vegetarian/Vegan"],
      cuisineTags: ["moroccan-traditional", "cafe-pastry", "international"],
      archetypeAffinity: ["modern-nomad", "sensory-seeker", "quiet-mystic", "nomad", "culture"],
      vibeTags: ["rooftop", "sunset-view", "hidden-gem", "relaxed"],
      crowdLevel: "balanced"
    },

    // ── 2. FILTER (search criteria, dietary rules, logistics & flags) ──
    filter: {
      pricePerPerson: 14,
      isHalal: true,
      halalStatus: "halal-certified",
      isVegetarianFriendly: true,
      servesAlcohol: false,
      alcoholPolicy: "dry",
      wiFi: true,
      airConditioning: false,
      wheelchairAccessible: false,
      hasDelivery: false,
      hasParking: false,
      nearMedina: true,
      nearBeach: true,
      nearCenter: true,
      hasEnglishStaff: true,
      hasFrenchStaff: true,
      ramadanFriendly: "special-ftour",
      closedDays: [],
      seatingTypes: ["terrace", "rooftop", "indoor"],
      paymentMethods: ["cash", "credit_card"],
      tags: ["moroccan", "halal", "dry", "vegetarian", "breakfast", "brunch", "lunch", "dinner", "afternoon-tea", "cafes-tea", "cafe-pastry", "coffee", "juice", "rooftop", "terrace", "sunset-view", "wifi", "medina", "beach", "price-mid", "hidden-gem", "ramadan-friendly"],
      isHiddenGem: true,
      isTemporarilyHidden: false,
      verificationStatus: "verified"
    },

    // ── 3. UI (presentation, stories, schedules, location, menus & contacts) ──
    ui: {
      name: "Le Lokal",
      neighborhood: "Cité Portugaise",
      description: "A vibrant cultural café and rooftop restaurant perched atop the ancient ramparts of Mazagan, serving homemade Moroccan dishes, artisan cakes, smoothies, and coffee with panoramic Atlantic views.",
      customStory: "Tucked on the upper level of a sunlit house inside Cité Portugaise, Le Lokal brings together local creatives, homemade lemon cakes, and sweeping rooftop vistas over El Jadida's port and ramparts.",
      tip: "Head up to the top rooftop terrace around 18:00 for homemade lemon cake, mint tea, and golden-hour ocean views.",
      badge: "hidden-gem",
      bestDishes: ["Berber Omelette Breakfast", "Homemade Moroccan Lemon Cake", "Avocado Seafood Salad"],
      pros: ["Panoramic ocean and port views from the ramparts rooftop", "Homemade pastries, healthy salads, and specialty coffees", "Warm creative hospitality with reliable WiFi"],
      cons: ["Stairs up to the first-floor salon and rooftop deck", "Smaller menu than full seafood restaurants"],
      knowBeforeYouGo: ["Located upstairs inside Cité Portugaise—no elevator access", "Great dry spot for sunset coffee, smoothies, or relaxed brunch", "Cash preferred though cards are sometimes accepted"],
      viewType: "rooftop",
      languagesSpoken: ["Arabic", "French", "English"],
      bestTimeToVisit: "17:30 – 19:30 for late-afternoon lemon cake and sunset over the Atlantic",
      averageWaitMinutes: 5,
      exactAddressAndCoordinates: {
        address: "Cité Portugaise (1er Étage), El Jadida 24000",
        lat: 33.2578,
        lng: -8.5086
      },
      googleRating: 4.7,
      googleReviewCount: 520,
      tripadvisorRating: 4.8,
      tripadvisorReviewCount: 210,
      theforkRating: 4.7,
      theforkReviewCount: 65,
      restaurantguruRating: 4.7,
      restaurantguruReviewCount: 520,
      openTime: "09:00",
      closeTime: "22:00",
      weeklySchedule: [
        { day: "Monday", openTime: "09:00", closeTime: "22:00", isClosed: false },
        { day: "Tuesday", openTime: "09:00", closeTime: "22:00", isClosed: false },
        { day: "Wednesday", openTime: "09:00", closeTime: "22:00", isClosed: false },
        { day: "Thursday", openTime: "09:00", closeTime: "22:00", isClosed: false },
        { day: "Friday", openTime: "09:00", closeTime: "22:00", isClosed: false },
        { day: "Saturday", openTime: "09:00", closeTime: "22:00", isClosed: false },
        { day: "Sunday", openTime: "09:00", closeTime: "22:00", isClosed: false }
      ],
      seasonalHoursNote: "Open daily year-round; windy days favor the cozy indoor salon.",
      googleMapsUrl: "https://maps.google.com/?q=Le+Lokal+El+Jadida",
      reservationMethod: ["phone", "whatsapp", "walk-in"],
      reservationContact: "+212663119921",
      bookingUrl: "",
      whatsappNumber: "+212664556888",
      website: "not-available",
      instagram: "https://instagram.com/lelokal_eljadida",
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
        tag: "Transparent Cafe Bills",
        tagColor: "money",
        tone: "good",
        description: "Fair cafe-bistro pricing (~80–130 MAD per meal; ~30–50 MAD for coffee and cake); bring cash as backup.",
        state: "verified"
      },
      {
        id: "health-safety",
        title: "Health & Safety",
        icon: "droplets",
        tag: "Clean Homemade Prep",
        tagColor: "water",
        tone: "good",
        description: "Praised for crisp fresh salads, clean smoothies, and daily home-baked cakes.",
        state: "verified"
      },
      {
        id: "culinary-authenticity",
        title: "Culinary Authenticity",
        icon: "chef",
        tag: "Modern Chaouia Cafe",
        tagColor: "food",
        tone: "good",
        description: "Thoughtful mix of traditional Moroccan breakfasts, healthy bowls, and homemade European-Moroccan pastries.",
        state: "verified"
      },
      {
        id: "comfort-environment",
        title: "Comfort & Atmosphere",
        icon: "megaphone",
        tag: "Stairs to Rooftop",
        tagColor: "safety",
        tone: "caution",
        description: "Relaxed, breezy cultural terrace overlooking Cité Portugaise walls, though steep stairs block wheelchair access.",
        state: "verified"
      },
      {
        id: "service-expectations",
        title: "Service Expectations",
        icon: "clock",
        tag: "Warm & Unhurried",
        tagColor: "safety",
        tone: "good",
        description: "Welcoming English- and French-speaking hosts; relaxed cafe pacing ideal for sunset tea or remote work.",
        state: "verified"
      }
    ],

    // ── 5. REVIEWS ──
    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: "e-el_jadida-la-capitainerie",
    city: "el_jadida",

    // ── 1. QUIZ (personalization, mood & matching) ──
    quiz: {
      lifestyle: "premium",
      groupTypes: ["couple", "business-friendly", "seniors"],
      mealTypes: ["lunch", "dinner"],
      experienceTypes: ["fine-dining", "seafood", "romantic"],
      foodStyles: ["French-Moroccan", "Seafood", "Moroccan"],
      cuisineTags: ["international", "seafood", "moroccan-traditional"],
      archetypeAffinity: ["luxury-curator", "history-weaver", "quiet-mystic", "luxury", "foodie"],
      vibeTags: ["romantic", "intimate", "quiet", "step-free"],
      crowdLevel: "quiet"
    },

    // ── 2. FILTER (search criteria, dietary rules, logistics & flags) ──
    filter: {
      pricePerPerson: 28,
      isHalal: true,
      halalStatus: "likely-halal-food",
      isVegetarianFriendly: true,
      servesAlcohol: true,
      alcoholPolicy: "serves-alcohol",
      wiFi: true,
      airConditioning: true,
      wheelchairAccessible: true,
      hasDelivery: false,
      hasParking: false,
      nearMedina: true,
      nearBeach: true,
      nearCenter: true,
      hasEnglishStaff: true,
      hasFrenchStaff: true,
      ramadanFriendly: "special-ftour",
      closedDays: [],
      seatingTypes: ["indoor", "courtyard", "rooftop"],
      paymentMethods: ["credit_card", "visa", "mastercard", "cash"],
      tags: ["moroccan", "seafood", "halal", "alcohol", "vegetarian", "fine-dining", "lunch", "dinner", "courtyard", "rooftop", "wifi", "ac", "medina", "beach", "couple", "step-free", "wheelchair-accessible", "fine", "price-premium", "ramadan-friendly"],
      isHiddenGem: false,
      isTemporarilyHidden: false,
      verificationStatus: "verified"
    },

    // ── 3. UI (presentation, stories, schedules, location, menus & contacts) ──
    ui: {
      name: "La Capitainerie",
      neighborhood: "Cité Portugaise",
      description: "An atmospheric fine-dining seafood restaurant inside L'Iglesia's historic 16th-century former US Consulate building. Renowned for French-Moroccan creations, whole grilled turbot, spider crab, and candlelit ambiance.",
      customStory: "Housed inside the 19th-century former consulate annex of boutique hotel L'Iglesia—steps from a converted Spanish church in Cité Portugaise—La Capitainerie pairs black-and-white checkered floors and stone archways with daily market chalkboards.",
      tip: "Reserve ahead for dinner in the stone-arched salon or ask for an aperitif in L'Iglesia's former church nave lounge.",
      badge: "splurge",
      bestDishes: ["Grilled Spider Crab", "Filet de Saint-Pierre", "Seafood Soup Royal"],
      pros: ["Atmospheric historic setting with fine French-Moroccan service", "Rare licensed fine-dining option inside Cité Portugaise", "Daily market chalkboard featuring fresh spider crab and John Dory"],
      cons: ["Upscale fine-dining prices (~250–400 MAD)", "Pedestrian-only fortress street requires a short walk from parking"],
      knowBeforeYouGo: ["Managed by Hotel L'Iglesia (+212523373400)—advance reservations recommended", "Credit cards and cash accepted", "Licensed bar available via L'Iglesia lounge"],
      viewType: "city",
      languagesSpoken: ["Arabic", "French", "English", "Spanish"],
      bestTimeToVisit: "20:00 – 22:00 for candlelit romantic dinner",
      averageWaitMinutes: 5,
      exactAddressAndCoordinates: {
        address: "Hotel L'Iglesia Annex, Cité Portugaise, El Jadida 24000",
        lat: 33.258499,
        lng: -8.508224
      },
      googleRating: 4.6,
      googleReviewCount: 310,
      tripadvisorRating: 4.5,
      tripadvisorReviewCount: 180,
      theforkRating: 4.5,
      theforkReviewCount: 50,
      restaurantguruRating: 4.6,
      restaurantguruReviewCount: 310,
      openTime: "12:30",
      closeTime: "23:00",
      weeklySchedule: [
        { day: "Monday", openTime: "12:30", closeTime: "23:00", isClosed: false },
        { day: "Tuesday", openTime: "12:30", closeTime: "23:00", isClosed: false },
        { day: "Wednesday", openTime: "12:30", closeTime: "23:00", isClosed: false },
        { day: "Thursday", openTime: "12:30", closeTime: "23:00", isClosed: false },
        { day: "Friday", openTime: "12:30", closeTime: "23:00", isClosed: false },
        { day: "Saturday", openTime: "12:30", closeTime: "23:00", isClosed: false },
        { day: "Sunday", openTime: "12:30", closeTime: "23:00", isClosed: false }
      ],
      seasonalHoursNote: "Lunch typically wraps by 15:00 and dinner runs 19:00–22:30/23:00; peak crowds in July–August.",
      googleMapsUrl: "https://maps.google.com/?q=La+Capitainerie+El+Jadida",
      reservationMethod: ["phone", "email", "walk-in"],
      reservationContact: "+212523373400",
      bookingUrl: "",
      whatsappNumber: "",
      website: "https://www.ligesia.com",
      instagram: "not-available",
      menu: {
        currency: "MAD",
        lastUpdated: "2026-11-01",
        serviceChargeIncluded: true,
        sections: [
          {
            id: "starters-entrees",
            title: "Entrées & Moroccan Salads",
            titleEn: "Starters & Moroccan Salads",
            description: "French-Moroccan starters served inside the 16th-century Cité Portugaise walls.",
            items: [
              { id: "capitainerie-seafood-soup", name: "Seafood Soup Royal", nameEn: "Seafood Soup Royal", translations: { ar: "شوربة ثمار البحر الملكية", en: "Seafood Soup Royal", es: "Sopa Real de Mariscos", de: "Königliche Meeresfrüchtesuppe" }, description: "Rich coastal fisherman's bisque enriched with Atlantic shellfish, saffron, and garlic croutons.", price: 110, isSignature: true, dietary: ["halal"] },
              { id: "capitainerie-parmesan-fondue", name: "Fondus au Parmesan Maison", nameEn: "Homemade Warm Parmesan Fondue", translations: { ar: "فوندو البارميزان المنزلي", en: "Homemade Warm Parmesan Fondue", es: "Fondue Casera de Parmesano", de: "Hausgemachtes Parmesan-Fondue" }, description: "Velvety aged parmesan cream served with crisp artisanal toast.", price: 95, dietary: ["halal", "vegetarian"] },
              { id: "capitainerie-beef-carpaccio", name: "Carpaccio de Bœuf", nameEn: "Thinly Sliced Beef Carpaccio", translations: { ar: "كارباتشيو اللحم البقري", en: "Thinly Sliced Beef Carpaccio", es: "Carpaccio de Ternera", de: "Rindercarpaccio" }, description: "Chilled beef tenderloin ribbons dressed with olive oil, capers, and parmesan shavings.", price: 120, dietary: ["halal", "gluten-free"] },
              { id: "capitainerie-briouats-salads", name: "Briouats & Trio of Moroccan Salads", nameEn: "Goat Cheese Cigars, Meat Briouats & Zaalouk", translations: { ar: "بريوات وسيجار بجبن الماعز مع زعلوك", en: "Goat Cheese Cigars, Meat Briouats & Zaalouk", es: "Briouats y Trío de Ensaladas Marroquíes", de: "Briouats & Marokkanische Salate" }, description: "Crisp goat-cheese-mint cigars, spiced meat briouats, smoky zaalouk, and roasted peppers.", price: 105, dietary: ["halal"] }
            ]
          },
          {
            id: "seafood-mains",
            title: "Catch of the Day & Seafood Specialties",
            titleEn: "Catch of the Day & Seafood Specialties",
            description: "Fresh El Jadida harbor seafood, whole turbot, and signature John Dory pastilla.",
            items: [
              { id: "capitainerie-spider-crab", name: "Grilled Spider Crab", nameEn: "Grilled Atlantic Spider Crab", localName: "Araignée de Mer", translations: { ar: "سلطعون البحر الأطلسي المشوي", en: "Grilled Atlantic Spider Crab", es: "Centollo a la Parrilla", de: "Gegrillte Atlantik-Seespinne" }, description: "Fresh local spider crab split and grilled with garlic parsley butter.", price: 290, isSignature: true, dietary: ["halal", "gluten-free"] },
              { id: "capitainerie-saint-pierre", name: "Filet de Saint-Pierre", nameEn: "Pan-Roasted John Dory Fillet", translations: { ar: "فيليه سمك سان بيير", en: "Pan-Roasted John Dory Fillet", es: "Filete de Gallo San Pedro", de: "Gebratenes Petersfischfilet" }, description: "Local John Dory fillet sautéed in citrus butter with market vegetables.", price: 250, isSignature: true, dietary: ["halal", "gluten-free"] },
              { id: "capitainerie-john-dory-pastilla", name: "Pastilla de Saint-Pierre", nameEn: "John Dory & Baby Vegetable Pastilla", translations: { ar: "بسطيلة سمك سان بيير", en: "John Dory & Baby Vegetable Pastilla", es: "Pastela de San Pedro y Verduritas", de: "Petersfisch-Pastilla mit Junggemüse" }, description: "Crispy warqa pastry filled with saffron-spiced John Dory and tender garden vegetables.", price: 220, dietary: ["halal"] },
              { id: "capitainerie-whole-turbot", name: "Whole Grilled Turbot", nameEn: "Whole Charcoal-Grilled Atlantic Turbot", translations: { ar: "سمك التوربو الكامل المشوي", en: "Whole Charcoal-Grilled Atlantic Turbot", es: "Rodaballo Entero a la Brasa", de: "Ganzer Gegrillter Steinbutt" }, description: "Daily catch whole turbot grilled with olive oil, lemon, and sea salt.", price: 320, dietary: ["halal", "gluten-free"] },
              { id: "capitainerie-calamari-plancha", name: "Calamars à la Plancha", nameEn: "Seared Atlantic Calamari a la Plancha", translations: { ar: "كالمار مشوي على البلانشا", en: "Seared Atlantic Calamari a la Plancha", es: "Calamares a la Plancha", de: "Gegrillter Tintenfisch a la Plancha" }, description: "Tender local squid seared on the hot plancha with garlic and lemon.", price: 185, dietary: ["halal", "gluten-free"] }
            ]
          },
          {
            id: "moroccan-classics-desserts",
            title: "Moroccan Mains & Desserts",
            titleEn: "Moroccan Mains & Desserts",
            description: "Slow-braised tagines, imperial couscous, and traditional sweets.",
            items: [
              { id: "capitainerie-madfoun", name: "Madfoun Impérial (Veiled Quail Couscous)", nameEn: "Imperial Quail & Almond Couscous", translations: { ar: "مدفون السمان بالكسكس واللوز", en: "Imperial Quail & Almond Couscous", es: "Cuscús Imperial de Codorniz", de: "Kaiserlicher Wachtel-Couscous" }, description: "Fine couscous concealing roasted boneless quail, caramelized onions, and saffron cinnamon jus.", price: 240, dietary: ["halal"] },
              { id: "capitainerie-beef-fennel-tagine", name: "Beef Tagine with Fennel & Preserved Lemon", nameEn: "Beef & Fennel Lemon Tagine", translations: { ar: "طاجين اللحم بالشمر والحامض", en: "Beef & Fennel Lemon Tagine", es: "Tajín de Ternera con Hinojo", de: "Rindfleisch-Tajine mit Fenchel" }, description: "Slow-simmered beef chuck with wild fennel bulbs and lightly lemony Moroccan broth.", price: 195, dietary: ["halal", "gluten-free"] },
              { id: "capitainerie-pastry-assortment", name: "Moroccan Pastries & Mint Tea or Seasonal Fruit", nameEn: "Assorted Moroccan Pastries & Tea", translations: { ar: "حلويات مغربية تقليدية مع الشاي", en: "Assorted Moroccan Pastries & Tea", es: "Pasteles Marroquíes y Té", de: "Marokkanisches Gebäck & Tee" }, description: "Selection of handmade almond gazelle horns and honey pastries served with fresh mint tea.", price: 85, dietary: ["halal", "vegetarian"] }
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
        tag: "Boutique Fine Dining",
        tagColor: "money",
        tone: "good",
        description: "Transparent fine-dining pricing (~250–380 MAD per person with wine); accepts Visa/Mastercard and cash.",
        state: "verified"
      },
      {
        id: "health-safety",
        title: "Health & Safety",
        icon: "droplets",
        tag: "5-Star Hygiene",
        tagColor: "water",
        tone: "good",
        description: "Boutique hotel kitchen sourcing daily El Jadida catch with impeccable hygiene and cold-chain handling.",
        state: "verified"
      },
      {
        id: "culinary-authenticity",
        title: "Culinary Authenticity",
        icon: "chef",
        tag: "Refined French-Moroccan",
        tagColor: "food",
        tone: "good",
        description: "Elevated French technique applied to Moroccan seafood—famous for John Dory pastilla and veiled quail couscous.",
        state: "verified"
      },
      {
        id: "comfort-environment",
        title: "Comfort & Atmosphere",
        icon: "megaphone",
        tag: "Intimate Historic Salon",
        tagColor: "safety",
        tone: "good",
        description: "Quiet, candlelit rooms and leafy courtyard/rooftop terrace inside L'Iglesia; short walk from medina gates.",
        state: "verified"
      },
      {
        id: "service-expectations",
        title: "Service Expectations",
        icon: "clock",
        tag: "Polished & Attentive",
        tagColor: "safety",
        tone: "good",
        description: "Warm multilingual boutique-hotel service; book ahead via +212523373400 for weekend dinner.",
        state: "verified"
      }
    ],

    // ── 5. REVIEWS ──
    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: "e-el_jadida-cafe-do-mar",
    city: "el_jadida",

    // ── 1. QUIZ (personalization, mood & matching) ──
    quiz: {
      lifestyle: "balanced",
      groupTypes: ["couple", "friends", "family", "kids-friendly"],
      mealTypes: ["breakfast", "lunch", "dinner", "snack"],
      experienceTypes: ["seafood", "cafes-tea", "casual"],
      foodStyles: ["Mediterranean", "Seafood", "Italian"],
      cuisineTags: ["international", "seafood", "cafe-pastry"],
      archetypeAffinity: ["sensory-seeker", "social-collector", "history-weaver", "first-timer"],
      vibeTags: ["rooftop", "sunset-view", "bustling", "local-favorite"],
      crowdLevel: "bustling"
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
      airConditioning: false,
      wheelchairAccessible: false,
      hasDelivery: false,
      hasParking: false,
      nearMedina: true,
      nearBeach: true,
      nearCenter: true,
      hasEnglishStaff: true,
      hasFrenchStaff: true,
      ramadanFriendly: "special-ftour",
      closedDays: [],
      seatingTypes: ["terrace", "rooftop"],
      paymentMethods: ["cash", "credit_card"],
      tags: ["seafood", "halal", "dry", "vegetarian", "breakfast", "lunch", "dinner", "snack", "cafes-tea", "cafe-pastry", "juice", "rooftop", "terrace", "sunset-view", "wifi", "medina", "beach", "family-friendly", "price-mid", "local-favorite", "ramadan-friendly"],
      isHiddenGem: false,
      isTemporarilyHidden: false,
      verificationStatus: "verified"
    },

    // ── 3. UI (presentation, stories, schedules, location, menus & contacts) ──
    ui: {
      name: "Café do Mar",
      neighborhood: "Cité Portugaise",
      description: "A relaxed oceanfront bistro perched right on the fortified sea wall of Cité Portugaise. Offers fresh calamari, grilled gambas, Italian pastas, and chilled juices while Atlantic waves crash against the ramparts below.",
      customStory: "Set directly along the Atlantic-facing bastion of Rue Hachmi Bahbah, Café do Mar gives travelers front-row balcony seats over the crashing surf and historic sea gate without breaking the bank.",
      tip: "Ask for an outer sea-wall balcony table before 18:00 for dramatic Atlantic sunset views.",
      badge: "local-favorite",
      bestDishes: ["Fried Calamari Platter", "Seafood Spaghetti", "Fresh Mango Juice"],
      pros: ["Dramatic oceanfront perch right on the Portuguese sea wall", "Great spot for sunset juices, calamari, and seafood pasta", "Open continuously from 08:30 morning coffee through 23:00"],
      cons: ["Stairs to the upper sea-wall terrace", "Can get breezy on windy Atlantic afternoons"],
      knowBeforeYouGo: ["Balcony edge tables fill quickly around 18:00", "Strictly non-alcoholic venue", "Keep cash handy as backup"],
      viewType: "ocean",
      languagesSpoken: ["Arabic", "French", "English", "Spanish"],
      bestTimeToVisit: "17:30 – 19:30 for Atlantic sunset views from the rampart balcony",
      averageWaitMinutes: 10,
      exactAddressAndCoordinates: {
        address: "Rue Hachmi Bahbah, Cité Portugaise Ramparts, El Jadida 24000",
        lat: 33.2575,
        lng: -8.5072
      },
      googleRating: 4.6,
      googleReviewCount: 379,
      tripadvisorRating: 4.5,
      tripadvisorReviewCount: 290,
      theforkRating: 4.4,
      theforkReviewCount: 60,
      restaurantguruRating: 4.5,
      restaurantguruReviewCount: 480,
      openTime: "08:30",
      closeTime: "23:00",
      weeklySchedule: [
        { day: "Monday", openTime: "08:30", closeTime: "23:00", isClosed: false },
        { day: "Tuesday", openTime: "08:30", closeTime: "23:00", isClosed: false },
        { day: "Wednesday", openTime: "08:30", closeTime: "23:00", isClosed: false },
        { day: "Thursday", openTime: "08:30", closeTime: "23:00", isClosed: false },
        { day: "Friday", openTime: "08:30", closeTime: "23:00", isClosed: false },
        { day: "Saturday", openTime: "08:30", closeTime: "23:00", isClosed: false },
        { day: "Sunday", openTime: "08:30", closeTime: "23:00", isClosed: false }
      ],
      seasonalHoursNote: "Open daily 08:30–23:00; ideal sunny terrace in spring and summer.",
      googleMapsUrl: "https://maps.google.com/?q=Cafe+do+Mar+El+Jadida",
      reservationMethod: ["phone", "walk-in"],
      reservationContact: "+212668470887",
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
        tag: "Fair Rampart Pricing",
        tagColor: "money",
        tone: "good",
        description: "Reasonable mid-range seafront prices (~110–180 MAD per meal; ~30 MAD juices); printed menus and card option.",
        state: "verified"
      },
      {
        id: "health-safety",
        title: "Health & Safety",
        icon: "droplets",
        tag: "Fresh Juices & Calamari",
        tagColor: "water",
        tone: "good",
        description: "Consistent high-turnover seaside cafe serving fresh-pressed fruit juices, cooked pastas, and crisp fried squid.",
        state: "verified"
      },
      {
        id: "culinary-authenticity",
        title: "Culinary Authenticity",
        icon: "chef",
        tag: "Med-Coastal Bistro",
        tagColor: "food",
        tone: "good",
        description: "Mediterranean pastas, grilled gambas, and crispy calamari—come for the ocean perch and casual seafood.",
        state: "verified"
      },
      {
        id: "comfort-environment",
        title: "Comfort & Atmosphere",
        icon: "megaphone",
        tag: "Breezy Sea Wall",
        tagColor: "safety",
        tone: "good",
        description: "Spectacular open-air rampart balcony overlooking the surf; stairs restrict wheelchair access.",
        state: "verified"
      },
      {
        id: "service-expectations",
        title: "Service Expectations",
        icon: "clock",
        tag: "Relaxed Terrace Pace",
        tagColor: "safety",
        tone: "good",
        description: "Friendly bilingual servers; arrive before sunset rush if you want a front-row ocean railing table.",
        state: "verified"
      }
    ],

    // ── 5. REVIEWS ──
    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: "e-el_jadida-puccini",
    city: "el_jadida",

    // ── 1. QUIZ (personalization, mood & matching) ──
    quiz: {
      lifestyle: "balanced",
      groupTypes: ["family", "friends", "couple", "kids-friendly"],
      mealTypes: ["lunch", "dinner"],
      experienceTypes: ["casual", "bistro"],
      foodStyles: ["Italian", "Mediterranean"],
      cuisineTags: ["international"],
      archetypeAffinity: ["social-collector", "first-timer", "foodie"],
      vibeTags: ["family-friendly", "step-free", "bustling", "local-favorite"],
      crowdLevel: "bustling"
    },

    // ── 2. FILTER (search criteria, dietary rules, logistics & flags) ──
    filter: {
      pricePerPerson: 15,
      isHalal: true,
      halalStatus: "halal-certified",
      isVegetarianFriendly: true,
      servesAlcohol: false,
      alcoholPolicy: "dry",
      wiFi: true,
      airConditioning: true,
      wheelchairAccessible: true,
      hasDelivery: true,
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
      tags: ["halal", "dry", "vegetarian", "lunch", "dinner", "terrace", "wifi", "ac", "beach", "delivery", "parking", "family-friendly", "friends", "step-free", "wheelchair-accessible", "price-mid", "local-favorite", "ramadan-friendly"],
      isHiddenGem: false,
      isTemporarilyHidden: false,
      verificationStatus: "verified"
    },

    // ── 3. UI (presentation, stories, schedules, location, menus & contacts) ──
    ui: {
      name: "Puccini El Jadida",
      neighborhood: "Plateau",
      description: "A stylish, family-friendly Italian restaurant and pizzeria along Boulevard de Suez in downtown El Jadida. Celebrated for wood-fired Neapolitan pizzas, truffle pastas, risottos, and artisan gelato.",
      customStory: "Set in the lively Plateau district near the beach promenade, Puccini brings polished contemporary Italian trattoria dining—complete with a glowing wood-fired pizza oven and house-made gelato—to El Jadida families.",
      tip: "Great spot for families with kids wanting authentic wood-fired pizza and gelato after a day at the beach.",
      badge: "local-favorite",
      bestDishes: ["Pizza Puccini Four Cheese", "Truffle Tagliatelle", "Tiramisu House Special"],
      pros: ["Authentic wood-fired Neapolitan pizza and creamy risottos", "Clean, air-conditioned, step-free family interior", "High ratings with local delivery option"],
      cons: ["Can fill up quickly at weekend family dinner hours (20:30+)", "Strictly alcohol-free"],
      knowBeforeYouGo: ["Step-free accessible entry near Boulevard de Suez", "Accepts cards and cash", "Reserve ahead by phone for Friday/Saturday evening groups"],
      viewType: "city",
      languagesSpoken: ["Arabic", "French", "English"],
      bestTimeToVisit: "19:30 – 21:00 for fresh wood-fired dinner pizzas",
      averageWaitMinutes: 15,
      exactAddressAndCoordinates: {
        address: "Boulevard de Suez (near Av. Mohamed V), Plateau, El Jadida 24000",
        lat: 33.2498,
        lng: -8.4987
      },
      googleRating: 4.8,
      googleReviewCount: 288,
      tripadvisorRating: 4.7,
      tripadvisorReviewCount: 110,
      theforkRating: 4.6,
      theforkReviewCount: 45,
      restaurantguruRating: 4.8,
      restaurantguruReviewCount: 288,
      openTime: "12:00",
      closeTime: "23:30",
      weeklySchedule: [
        { day: "Monday", openTime: "12:00", closeTime: "23:30", isClosed: false },
        { day: "Tuesday", openTime: "12:00", closeTime: "23:30", isClosed: false },
        { day: "Wednesday", openTime: "12:00", closeTime: "23:30", isClosed: false },
        { day: "Thursday", openTime: "12:00", closeTime: "23:30", isClosed: false },
        { day: "Friday", openTime: "12:00", closeTime: "23:30", isClosed: false },
        { day: "Saturday", openTime: "12:00", closeTime: "23:30", isClosed: false },
        { day: "Sunday", openTime: "12:00", closeTime: "23:30", isClosed: false }
      ],
      seasonalHoursNote: "Open daily 12:00–23:30; bustling on weekend nights and Ramadan evenings.",
      googleMapsUrl: "https://maps.google.com/?q=Puccini+El+Jadida",
      reservationMethod: ["phone", "walk-in"],
      reservationContact: "+212523344029",
      bookingUrl: "",
      whatsappNumber: "+212661331315",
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
        tag: "Fair Trattoria Pricing",
        tagColor: "money",
        tone: "good",
        description: "Transparent menu pricing (~90–160 MAD per person); accepts Visa, Mastercard, and cash.",
        state: "verified"
      },
      {
        id: "health-safety",
        title: "Health & Safety",
        icon: "droplets",
        tag: "Spotless Modern Kitchen",
        tagColor: "water",
        tone: "good",
        description: "Clean contemporary Italian kitchen with open wood-fired oven and house-made desserts.",
        state: "verified"
      },
      {
        id: "culinary-authenticity",
        title: "Culinary Authenticity",
        icon: "chef",
        tag: "True Wood-Fired Crust",
        tagColor: "food",
        tone: "good",
        description: "Stands out in El Jadida for blistered Neapolitan-style dough, al-dente pasta, and proper tiramisu.",
        state: "verified"
      },
      {
        id: "comfort-environment",
        title: "Comfort & Atmosphere",
        icon: "megaphone",
        tag: "AC & Family-Friendly",
        tagColor: "safety",
        tone: "good",
        description: "Modern, step-free air-conditioned dining hall plus terrace seating; lively family energy at night.",
        state: "verified"
      },
      {
        id: "service-expectations",
        title: "Service Expectations",
        icon: "clock",
        tag: "Attentive Waitstaff",
        tagColor: "safety",
        tone: "good",
        description: "Polite French-, English-, and Arabic-speaking crew; wood-fired pizzas come out quickly (~15 min).",
        state: "verified"
      }
    ],

    // ── 5. REVIEWS ──
    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: "e-el_jadida-snack-aymane-marina",
    city: "el_jadida",

    // ── 1. QUIZ (personalization, mood & matching) ──
    quiz: {
      lifestyle: "lean",
      groupTypes: ["solo", "friends", "family", "kids-friendly"],
      mealTypes: ["lunch", "dinner"],
      experienceTypes: ["seafood", "casual", "street-food"],
      foodStyles: ["Seafood", "Moroccan", "Grill & BBQ"],
      cuisineTags: ["seafood", "moroccan-traditional", "international"],
      archetypeAffinity: ["sensory-seeker", "history-weaver", "budget", "foodie"],
      vibeTags: ["local-favorite", "authentic", "bustling", "step-free"],
      crowdLevel: "bustling"
    },

    // ── 2. FILTER (search criteria, dietary rules, logistics & flags) ──
    filter: {
      pricePerPerson: 8,
      isHalal: true,
      halalStatus: "halal-certified",
      isVegetarianFriendly: false,
      servesAlcohol: false,
      alcoholPolicy: "dry",
      wiFi: false,
      airConditioning: false,
      wheelchairAccessible: true,
      hasDelivery: true,
      hasParking: true,
      nearMedina: true,
      nearBeach: true,
      nearCenter: true,
      hasEnglishStaff: false,
      hasFrenchStaff: true,
      ramadanFriendly: "special-ftour",
      closedDays: [],
      seatingTypes: ["indoor", "terrace"],
      paymentMethods: ["cash"],
      tags: ["moroccan", "seafood", "halal", "dry", "street-food", "lunch", "dinner", "terrace", "medina", "beach", "delivery", "parking", "family-friendly", "step-free", "wheelchair-accessible", "budget", "price-budget", "local-favorite", "authentic", "ramadan-friendly"],
      isHiddenGem: false,
      isTemporarilyHidden: false,
      verificationStatus: "verified"
    },

    // ── 3. UI (presentation, stories, schedules, location, menus & contacts) ──
    ui: {
      name: "Snack Aymane Marina",
      neighborhood: "Cité Portugaise",
      description: "A famous budget-friendly seafood joint by the El Jadida fishing marina where locals gather for generous, ultra-fresh fried and grilled fish platters with zaalouk, fries, and spicy harissa.",
      customStory: "Steps from the blue wooden fishing boats of the harbor below Cité Portugaise, Snack Aymane Marina turns morning-landed sole, whiting, and calamari into crisp, unbeatable-value mixed platters.",
      tip: "Order the mixed seafood grill platter for two—enormous portions at true local harbor prices.",
      badge: "local",
      bestDishes: ["Mixed Seafood Grill Platter", "Fried Sole & Whiting", "Moroccan Tomato Salad"],
      pros: ["Unbeatable value for fresh harbor seafood (~70–110 MAD)", "Crisp, hot-from-the-fryer fish straight from nearby boats", "Step-free street seating with local delivery"],
      cons: ["Cash only—no cards accepted", "No WiFi or AC and busy casual snack setting"],
      knowBeforeYouGo: ["Strictly cash only", "Limited English—staff speak Arabic and French", "Gets packed between 13:30 and 15:00 right after morning catch arrives"],
      viewType: "marina",
      languagesSpoken: ["Arabic", "French"],
      bestTimeToVisit: "13:00 – 14:30 right after the harbor fishing boats unload",
      averageWaitMinutes: 10,
      exactAddressAndCoordinates: {
        address: "Promenade du Port / Marina, near Cité Portugaise, El Jadida 24000",
        lat: 33.2554,
        lng: -8.5012
      },
      googleRating: 4.8,
      googleReviewCount: 400,
      tripadvisorRating: 4.6,
      tripadvisorReviewCount: 95,
      theforkRating: 4.5,
      theforkReviewCount: 30,
      restaurantguruRating: 4.8,
      restaurantguruReviewCount: 400,
      openTime: "11:30",
      closeTime: "23:00",
      weeklySchedule: [
        { day: "Monday", openTime: "11:30", closeTime: "23:00", isClosed: false },
        { day: "Tuesday", openTime: "11:30", closeTime: "23:00", isClosed: false },
        { day: "Wednesday", openTime: "11:30", closeTime: "23:00", isClosed: false },
        { day: "Thursday", openTime: "11:30", closeTime: "23:00", isClosed: false },
        { day: "Friday", openTime: "11:30", closeTime: "23:00", isClosed: false },
        { day: "Saturday", openTime: "11:30", closeTime: "23:00", isClosed: false },
        { day: "Sunday", openTime: "11:30", closeTime: "23:00", isClosed: false }
      ],
      seasonalHoursNote: "Open daily 11:30–23:00; busiest on sunny weekend lunches.",
      googleMapsUrl: "https://maps.google.com/?q=Snack+Aymane+Marina+El+Jadida",
      reservationMethod: ["walk-in"],
      reservationContact: "",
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
            id: "seafood-platters",
            title: "Fresh Harbor Fish & Seafood Platters",
            titleEn: "Fresh Harbor Fish & Seafood Platters",
            description: "Sourced steps from the El Jadida fishing port and served with fries, zaalouk, and spicy harissa (typical spend 50–100 MAD/person, cash only).",
            items: [
              { id: "aymane-mixed-grill", name: "Mixed Seafood Grill Platter", nameEn: "Mixed Harbor Seafood Grill Platter", translations: { ar: "طبق مشاوي ثمار البحر المشكل", en: "Mixed Harbor Seafood Grill Platter", es: "Parrillada Mixta de Mariscos", de: "Gemischte Meeresfrüchte-Grillplatte" }, description: "Char-grilled prawns, calamari, whiting, and sole served with fries, zaalouk, and harissa.", price: 110, isSignature: true, dietary: ["halal"] },
              { id: "aymane-fried-sole", name: "Fried Sole & Whiting", nameEn: "Crispy Fried Atlantic Sole & Whiting", localName: "Friture de Sole & Merlan", translations: { ar: "سمك الصول والميرلان المقلي المقرمش", en: "Crispy Fried Atlantic Sole & Whiting", es: "Lenguado y Pescadilla Frita", de: "Knusprig Gebratene Seezunge & Wittling" }, description: "Golden-fried daily catch sole and merlan fillets with fresh lemon wedges and crusty bread.", price: 85, isSignature: true, dietary: ["halal"] },
              { id: "aymane-calamari-plate", name: "Fried or Grilled Calamari Plate", nameEn: "Fresh Atlantic Calamari Plate", translations: { ar: "طبق الكالمار المقلي أو المشوي", en: "Fresh Atlantic Calamari Plate", es: "Calamares Fritos o a la Plancha", de: "Gebratener oder Frittierter Tintenfisch" }, description: "Tender harbor squid rings served with crispy chips and roasted pepper salad.", price: 90, dietary: ["halal"] },
              { id: "aymane-sardines-plate", name: "Grilled Port Sardines Plate", nameEn: "Grilled Atlantic Sardines", description: "Fresh local sardines with lemon, fries, and bread.", price: 50, portionNotes: "Indicative port price (~50–100 MAD meal range); cash only.", dietary: ["halal", "gluten-free"] }
            ]
          },
          {
            id: "salads-pizzas-pastas",
            title: "Moroccan Salads, Pizzas, Pastas & Drinks",
            titleEn: "Moroccan Salads, Pizzas, Pastas & Drinks",
            description: "Fresh starter salads alongside seafood pizzas, calamari pasta, and cold drinks.",
            items: [
              { id: "aymane-tomato-salad", name: "Moroccan Tomato Salad & Zaalouk", nameEn: "Moroccan Tomato & Onion Salad", localName: "Salade Marocaine", translations: { ar: "سلطة مغربية بالطماطم وزعلوك", en: "Moroccan Tomato & Onion Salad", es: "Ensalada Marroquí de Tomate", de: "Marokkanischer Tomatensalat" }, description: "Finely diced tomatoes, green peppers, red onion, olive oil, and cumin served with warm bread.", price: 25, isSignature: true, dietary: ["halal", "vegan", "gluten-free"] },
              { id: "aymane-seafood-pizza", name: "Seafood Pizza", nameEn: "Harbor Seafood Pizza", translations: { ar: "بيتزا فواكه البحر", en: "Harbor Seafood Pizza", es: "Pizza de Mariscos", de: "Meeresfrüchte-Pizza" }, description: "Oven-baked pizza topped with tomato sauce, mozzarella, shrimp, and calamari.", price: 65, dietary: ["halal"] },
              { id: "aymane-calamari-pasta", name: "Calamari & Prawn Pasta", nameEn: "Seafood Tomato & Garlic Pasta", translations: { ar: "باستا الكالمار والجمبري", en: "Seafood Tomato & Garlic Pasta", es: "Pasta con Calamares y Gambas", de: "Pasta mit Tintenfisch & Garnelen" }, description: "Penne or spaghetti sautéed with fresh harbor calamari, prawns, and herb tomato sauce.", price: 75, dietary: ["halal"] },
              { id: "aymane-drinks", name: "Mint Tea, Soft Drinks & Bottled Water", nameEn: "Hot Tea & Cold Drinks", description: "Moroccan mint tea, chilled sodas, or still water.", price: 15, portionNotes: "Indicative port drink price (10–20 MAD); cash only.", dietary: ["halal", "vegan", "gluten-free"] }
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
        tag: "Honest Harbor Value",
        tagColor: "money",
        tone: "good",
        description: "Printed local menu prices (~65–110 MAD for huge platters); strictly cash only with no hidden surcharges.",
        state: "verified"
      },
      {
        id: "health-safety",
        title: "Health & Safety",
        icon: "droplets",
        tag: "Direct Boat Catch",
        tagColor: "water",
        tone: "good",
        description: "High local volume ensures sole, whiting, and calamari are fried or grilled piping hot straight from the port.",
        state: "verified"
      },
      {
        id: "culinary-authenticity",
        title: "Culinary Authenticity",
        icon: "chef",
        tag: "Pure Port Friture",
        tagColor: "food",
        tone: "good",
        description: "Unfiltered Moroccan port seafood experience—crisp friture, smoky zaalouk, and spicy harissa.",
        state: "verified"
      },
      {
        id: "comfort-environment",
        title: "Comfort & Atmosphere",
        icon: "megaphone",
        tag: "Busy Snack Terrace",
        tagColor: "safety",
        tone: "caution",
        description: "Step-free casual snack seating near harbor traffic; no AC or fancy decor.",
        state: "verified"
      },
      {
        id: "service-expectations",
        title: "Service Expectations",
        icon: "clock",
        tag: "Fast Local Turn",
        tagColor: "safety",
        tone: "good",
        description: "Quick, friendly Arabic- and French-speaking counter staff; brief queues at 13:30 lunch rush.",
        state: "verified"
      }
    ],

    // ── 5. REVIEWS ──
    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: "e-el_jadida-restaurant-du-port",
    city: "el_jadida",

    // ── 1. QUIZ (personalization, mood & matching) ──
    quiz: {
      lifestyle: "balanced",
      groupTypes: ["family", "friends", "couple", "seniors", "kids-friendly"],
      mealTypes: ["lunch", "dinner", "drinks"],
      experienceTypes: ["seafood", "casual", "traditional"],
      foodStyles: ["Seafood", "Mediterranean", "Moroccan"],
      cuisineTags: ["seafood", "moroccan-traditional"],
      archetypeAffinity: ["history-weaver", "social-collector", "sensory-seeker", "first-timer"],
      vibeTags: ["authentic", "local-favorite", "step-free", "bustling"],
      crowdLevel: "bustling"
    },

    // ── 2. FILTER (search criteria, dietary rules, logistics & flags) ──
    filter: {
      pricePerPerson: 22,
      isHalal: true,
      halalStatus: "likely-halal-food",
      isVegetarianFriendly: false,
      servesAlcohol: true,
      alcoholPolicy: "serves-alcohol",
      wiFi: true,
      airConditioning: false,
      wheelchairAccessible: true,
      hasDelivery: false,
      hasParking: true,
      nearMedina: true,
      nearBeach: true,
      nearCenter: true,
      hasEnglishStaff: true,
      hasFrenchStaff: true,
      ramadanFriendly: "serves-lunch",
      closedDays: [],
      seatingTypes: ["indoor", "terrace"],
      paymentMethods: ["credit_card", "visa", "mastercard", "cash"],
      tags: ["moroccan", "seafood", "halal", "alcohol", "traditional", "lunch", "dinner", "drinks", "terrace", "wifi", "medina", "beach", "parking", "family-friendly", "step-free", "wheelchair-accessible", "price-mid", "local-favorite", "authentic", "ramadan-friendly"],
      isHiddenGem: false,
      isTemporarilyHidden: false,
      verificationStatus: "verified"
    },

    // ── 3. UI (presentation, stories, schedules, location, menus & contacts) ──
    ui: {
      name: "Restaurant du Port",
      neighborhood: "Cité Portugaise",
      description: "An iconic licensed seafood landmark established right beside the fishing harbor next to Cité Portugaise. Famous for daily catch straight from the docks, grilled sardines, whole sea bass, cold beer/wine, and harbor views.",
      customStory: "Overlooking the blue fishing boats of El Jadida port for more than two decades, Restaurant du Port pairs crisp white-linen tables and a sunny licensed terrace with the changing catch hauled ashore fifty meters away.",
      tip: "Request an outdoor terrace table to watch traditional blue wooden boats unload while enjoying fresh grilled fish with a cold beer or Moroccan wine.",
      badge: "local-favorite",
      bestDishes: ["Grilled Atlantic Sardines", "Royal Seafood Paella", "Catch of the Day Plancha"],
      pros: ["Panoramic dockside views right beside the fishing boats", "Licensed bar serving cold beer and Moroccan wine", "Step-free ground access with nearby parking"],
      cons: ["Portions and prices can feel steep compared to neighboring Snack Aymane", "Bar counter attracts lively regulars"],
      knowBeforeYouGo: ["Licensed venue—beer and wine served on the sunny harbor terrace", "Confirm whole-fish market price before ordering", "Sunday lunch closes earlier (~17:00) per local hours"],
      viewType: "marina",
      languagesSpoken: ["Arabic", "French", "English"],
      bestTimeToVisit: "13:00 – 15:00 for sunny dockside lunch watching the fishing boats",
      averageWaitMinutes: 15,
      exactAddressAndCoordinates: {
        address: "Port de Pêche, near Cité Portugaise, El Jadida 24000",
        lat: 33.2556,
        lng: -8.5001
      },
      googleRating: 4.2,
      googleReviewCount: 420,
      tripadvisorRating: 4.1,
      tripadvisorReviewCount: 165,
      theforkRating: 4.2,
      theforkReviewCount: 40,
      restaurantguruRating: 4.3,
      restaurantguruReviewCount: 380,
      openTime: "11:00",
      closeTime: "22:30",
      weeklySchedule: [
        { day: "Monday", openTime: "11:00", closeTime: "22:30", isClosed: false },
        { day: "Tuesday", openTime: "11:00", closeTime: "22:30", isClosed: false },
        { day: "Wednesday", openTime: "11:00", closeTime: "22:30", isClosed: false },
        { day: "Thursday", openTime: "11:00", closeTime: "22:30", isClosed: false },
        { day: "Friday", openTime: "11:00", closeTime: "22:30", isClosed: false },
        { day: "Saturday", openTime: "11:00", closeTime: "22:00", isClosed: false },
        { day: "Sunday", openTime: "11:00", closeTime: "17:00", isClosed: false }
      ],
      seasonalHoursNote: "Sundays typically close early around 17:00; call ahead for evening groups.",
      googleMapsUrl: "https://maps.google.com/?q=Restaurant+du+Port+El+Jadida",
      reservationMethod: ["phone", "walk-in"],
      reservationContact: "+212523342569",
      bookingUrl: "",
      whatsappNumber: "+212633482853",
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
        tag: "Check Market Fish Price",
        tagColor: "money",
        tone: "caution",
        description: "Pricier than neighboring harbor snacks (~160–260 MAD per person with drinks); ask exact weight price before grilling.",
        state: "verified"
      },
      {
        id: "health-safety",
        title: "Health & Safety",
        icon: "droplets",
        tag: "Harbor-Fresh Catch",
        tagColor: "water",
        tone: "good",
        description: "Longstanding licensed port brasserie with daily market fish and refrigerated bar storage.",
        state: "verified"
      },
      {
        id: "culinary-authenticity",
        title: "Culinary Authenticity",
        icon: "chef",
        tag: "Classic Harbor Brasserie",
        tagColor: "food",
        tone: "good",
        description: "Old-school Franco-Moroccan port dining—simple grilled sea bass, sardines, and paella letting fresh fish shine.",
        state: "verified"
      },
      {
        id: "comfort-environment",
        title: "Comfort & Atmosphere",
        icon: "megaphone",
        tag: "Harbor Terrace & Bar",
        tagColor: "safety",
        tone: "good",
        description: "Step-free sunny terrace overlooking the fishing docks; indoor bar counter has a lively local tavern vibe.",
        state: "verified"
      },
      {
        id: "service-expectations",
        title: "Service Expectations",
        icon: "clock",
        tag: "Friendly Old-School",
        tagColor: "safety",
        tone: "good",
        description: "Veteran waiters speaking French and Arabic; call ahead if dining outside peak midday hours.",
        state: "verified"
      }
    ],

    // ── 5. REVIEWS ──
    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: "e-el_jadida-ali-baba",
    city: "el_jadida",

    // ── 1. QUIZ (personalization, mood & matching) ──
    quiz: {
      lifestyle: "premium",
      groupTypes: ["couple", "friends", "large-groups"],
      mealTypes: ["lunch", "dinner", "drinks", "late-night"],
      experienceTypes: ["fine-dining", "lounge", "bistro"],
      foodStyles: ["French-Moroccan", "Mediterranean", "International"],
      cuisineTags: ["international", "moroccan-traditional", "seafood"],
      archetypeAffinity: ["luxury-curator", "social-collector", "sensory-seeker", "luxury"],
      vibeTags: ["live-music", "sunset-view", "step-free", "bustling"],
      crowdLevel: "bustling"
    },

    // ── 2. FILTER (search criteria, dietary rules, logistics & flags) ──
    filter: {
      pricePerPerson: 25,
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
      nearCenter: true,
      hasEnglishStaff: true,
      hasFrenchStaff: true,
      ramadanFriendly: "special-ftour",
      closedDays: [],
      seatingTypes: ["indoor", "terrace"],
      paymentMethods: ["credit_card", "visa", "mastercard", "cash"],
      tags: ["moroccan", "seafood", "halal", "alcohol", "vegetarian", "fine-dining", "lunch", "dinner", "late-night", "drinks", "cocktails", "steakhouse", "terrace", "sunset-view", "live-music", "wifi", "ac", "beach", "parking", "step-free", "wheelchair-accessible", "fine", "price-premium", "ramadan-friendly"],
      isHiddenGem: false,
      isTemporarilyHidden: false,
      verificationStatus: "verified"
    },

    // ── 3. UI (presentation, stories, schedules, location, menus & contacts) ──
    ui: {
      name: "Ali Baba (Au Clair de Lune)",
      neighborhood: "Plateau",
      description: "A long-standing waterfront brasserie and jazz lounge overlooking the El Jadida coastline. Celebrated for classic French-Mediterranean cuisine, bluefin tuna steak, tender entrecôte, and live evening music.",
      customStory: "Perched above a tea salon overlooking the El Jadida corniche, Ali Baba (Au Clair de Lune) preserves the charm of a classic wood-paneled Franco-Moroccan brasserie with live acoustic sets after 21:00.",
      tip: "Book an upstairs window table for dinner after 21:00 when live musicians perform overlooking the Atlantic corniche.",
      badge: "splurge",
      bestDishes: ["Grilled Bluefin Tuna Steak", "Classic French Entrecôte", "Seafood Cocktail Royale"],
      pros: ["Classic Franco-Moroccan brasserie menu with steaks and bluefin tuna", "Licensed lounge serving wine, digestifs, and cocktails late into the night", "Live acoustic music in the evenings with AC and parking"],
      cons: ["Older brasserie prices can feel high (~240–350 MAD per person)", "Cash backup recommended alongside cards"],
      knowBeforeYouGo: ["Live acoustic music typically starts around 21:00", "Licensed evening lounge vibe—best suited to couples and adult groups", "Phone reservation advised on weekends"],
      viewType: "ocean",
      languagesSpoken: ["Arabic", "French", "English"],
      bestTimeToVisit: "21:00 – 23:30 for dinner with live acoustic music",
      averageWaitMinutes: 10,
      exactAddressAndCoordinates: {
        address: "Boulevard Docteur de la Nöe / Corniche, Plateau, El Jadida 24000",
        lat: 33.2525,
        lng: -8.497
      },
      googleRating: 4.1,
      googleReviewCount: 514,
      tripadvisorRating: 4.0,
      tripadvisorReviewCount: 168,
      theforkRating: 4.1,
      theforkReviewCount: 55,
      restaurantguruRating: 4.6,
      restaurantguruReviewCount: 700,
      openTime: "12:00",
      closeTime: "01:00",
      weeklySchedule: [
        { day: "Monday", openTime: "12:00", closeTime: "01:00", isClosed: false },
        { day: "Tuesday", openTime: "12:00", closeTime: "01:00", isClosed: false },
        { day: "Wednesday", openTime: "12:00", closeTime: "01:00", isClosed: false },
        { day: "Thursday", openTime: "12:00", closeTime: "01:00", isClosed: false },
        { day: "Friday", openTime: "12:00", closeTime: "01:00", isClosed: false },
        { day: "Saturday", openTime: "12:00", closeTime: "01:00", isClosed: false },
        { day: "Sunday", openTime: "12:00", closeTime: "01:00", isClosed: false }
      ],
      seasonalHoursNote: "Open daily until 01:00; live musicians perform mainly on evenings and weekends.",
      googleMapsUrl: "https://maps.google.com/?q=Ali+Baba+Au+Clair+de+Lune+El+Jadida",
      reservationMethod: ["phone", "walk-in"],
      reservationContact: "+212523341622",
      bookingUrl: "",
      whatsappNumber: "",
      website: "not-available",
      instagram: "not-available",
      menu: {
        currency: "MAD",
        lastUpdated: "2026-11-01",
        serviceChargeIncluded: true,
        sections: [
          {
            id: "starters-seafood",
            title: "Starters & Atlantic Seafood",
            titleEn: "Starters & Atlantic Seafood",
            description: "Classic French-Mediterranean seafood starters and fresh coastal catches.",
            items: [
              { id: "alibaba-seafood-cocktail", name: "Seafood Cocktail Royale", nameEn: "Chilled Seafood Cocktail Royale", translations: { ar: "كوكتيل ثمار البحر الملكي", en: "Chilled Seafood Cocktail Royale", es: "Cóctel Real de Mariscos", de: "Meeresfrüchte-Cocktail Royale" }, description: "Atlantic prawns, poached fish, and shellfish served chilled with classic cognac-rose sauce.", price: 140, isSignature: true, dietary: ["halal", "gluten-free"] },
              { id: "alibaba-tuna-steak", name: "Grilled Bluefin Tuna Steak", nameEn: "Char-Grilled Atlantic Bluefin Tuna Steak", translations: { ar: "ستيك التونة الزرقاء المشوية", en: "Char-Grilled Atlantic Bluefin Tuna Steak", es: "Filete de Atún Rojo a la Parrilla", de: "Gegrilltes Blauflossen-Thunfischsteak" }, description: "Thick-cut local bluefin tuna seared medium-rare with caper-lemon butter and seasonal vegetables.", price: 240, isSignature: true, dietary: ["halal", "gluten-free"] },
              { id: "alibaba-fish-soup", name: "Soupe de Poissons du Littoral", nameEn: "Traditional Coastal Fish Soup", translations: { ar: "شوربة السمك الساحلية", en: "Traditional Coastal Fish Soup", es: "Sopa de Pescado del Litoral", de: "Traditionelle Fischsuppe" }, description: "Simmered rockfish soup served with gruyère, rouille, and toasted garlic bread.", price: 95, dietary: ["halal"] }
            ]
          },
          {
            id: "french-mains",
            title: "French Brasserie Mains & Grills",
            titleEn: "French Brasserie Mains & Grills",
            description: "Long-standing brasserie cuts and classic French sauces.",
            items: [
              { id: "alibaba-entrecote", name: "Classic French Entrecôte", nameEn: "Grilled French Entrecôte Steak", translations: { ar: "ستيك أنتريكوت فرنسي مشوي", en: "Grilled French Entrecôte Steak", es: "Entrecot Clásico Francés", de: "Klassisches Französisches Entrecôte" }, description: "Char-grilled prime ribeye with green peppercorn or maître d'hôtel butter and crisp pommes frites.", price: 260, isSignature: true, dietary: ["halal", "gluten-free"] },
              { id: "alibaba-pepper-beef", name: "Filet de Bœuf Sauce Poivre", nameEn: "Beef Tenderloin in Peppercorn Sauce", translations: { ar: "فيليه اللحم بصلصة الفلفل", en: "Beef Tenderloin in Peppercorn Sauce", es: "Solomillo a la Pimienta", de: "Rinderfilet in Pfeffersauce" }, description: "Tender beef fillet seared to order with creamy Madagascar peppercorn reduction.", price: 290, dietary: ["halal"] },
              { id: "alibaba-paella", name: "Paella Royale aux Fruits de Mer", nameEn: "Atlantic Seafood Paella", translations: { ar: "بايلا فواكه البحر الأطلسية", en: "Atlantic Seafood Paella", es: "Paella Real de Mariscos", de: "Meeresfrüchte-Paella" }, description: "Saffron rice baked with prawns, mussels, calamari, and coastal fish.", price: 220, dietary: ["halal", "gluten-free"] }
            ]
          },
          {
            id: "desserts-lounge",
            title: "Desserts & Jazz Lounge Drinks",
            titleEn: "Desserts & Jazz Lounge Drinks",
            description: "Classic French desserts and licensed lounge cocktails.",
            items: [
              { id: "alibaba-chocolate-mousse", name: "Mousse au Chocolat Maison", nameEn: "Homemade Dark Chocolate Mousse", translations: { ar: "موس الشوكولاتة الداكنة", en: "Homemade Dark Chocolate Mousse", es: "Mousse Casera de Chocolate", de: "Hausgemachte Schokoladenmousse" }, description: "Airy whipped dark chocolate mousse topped with Chantilly cream.", price: 75, dietary: ["halal", "vegetarian", "gluten-free"] },
              { id: "alibaba-creme-caramel", name: "Crème Caramel / Tarte Tatin", nameEn: "Classic French Crème Caramel", translations: { ar: "كريم كراميل فرنسي", en: "Classic French Crème Caramel", es: "Flan Francés al Caramelo", de: "Klassische Crème Caramel" }, description: "Silky baked vanilla custard glazed with amber caramel.", price: 70, dietary: ["halal", "vegetarian", "gluten-free"] }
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
        tag: "Upscale Brasserie Bills",
        tagColor: "money",
        tone: "caution",
        description: "Brasserie pricing (~240–350 MAD per person with wine/drinks); check cover/service items on itemized bill.",
        state: "verified"
      },
      {
        id: "health-safety",
        title: "Health & Safety",
        icon: "droplets",
        tag: "Established Kitchen",
        tagColor: "water",
        tone: "good",
        description: "Longstanding French-Moroccan kitchen serving fresh seared tuna, steaks, and cooked seafood classics.",
        state: "verified"
      },
      {
        id: "culinary-authenticity",
        title: "Culinary Authenticity",
        icon: "chef",
        tag: "Retro French Brasserie",
        tagColor: "food",
        tone: "good",
        description: "Preserves classic French entrecôte, peppercorn fillet, and coastal fish soups rather than traditional Moroccan tagines.",
        state: "verified"
      },
      {
        id: "comfort-environment",
        title: "Comfort & Atmosphere",
        icon: "megaphone",
        tag: "Lively Late Lounge",
        tagColor: "safety",
        tone: "good",
        description: "Warm wood-paneled AC interior with glass-fronted ocean terrace and upbeat late-night live music.",
        state: "verified"
      },
      {
        id: "service-expectations",
        title: "Service Expectations",
        icon: "clock",
        tag: "Old-School Waitstaff",
        tagColor: "safety",
        tone: "good",
        description: "Experienced French-speaking servers; evenings get busy around 21:30 when the band begins.",
        state: "verified"
      }
    ],

    // ── 5. REVIEWS ──
    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: "e-el_jadida-le-prive",
    city: "el_jadida",

    // ── 1. QUIZ (personalization, mood & matching) ──
    quiz: {
      lifestyle: "premium",
      groupTypes: ["couple", "friends", "business-friendly"],
      mealTypes: ["dinner", "drinks"],
      experienceTypes: ["fine-dining", "hidden-gem", "romantic"],
      foodStyles: ["French-Moroccan", "Mediterranean", "International"],
      cuisineTags: ["international", "moroccan-traditional"],
      archetypeAffinity: ["luxury-curator", "quiet-mystic", "foodie"],
      vibeTags: ["intimate", "romantic", "quiet", "step-free"],
      crowdLevel: "quiet"
    },

    // ── 2. FILTER (search criteria, dietary rules, logistics & flags) ──
    filter: {
      pricePerPerson: 26,
      isHalal: true,
      halalStatus: "likely-halal-food",
      isVegetarianFriendly: true,
      servesAlcohol: true,
      alcoholPolicy: "serves-alcohol",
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
      ramadanFriendly: "special-ftour",
      closedDays: [],
      seatingTypes: ["indoor"],
      paymentMethods: ["credit_card", "visa", "mastercard", "cash"],
      tags: ["moroccan", "halal", "alcohol", "vegetarian", "fine-dining", "dinner", "late-night", "drinks", "wifi", "ac", "couple", "step-free", "wheelchair-accessible", "fine", "price-premium", "hidden-gem", "ramadan-friendly"],
      isHiddenGem: true,
      isTemporarilyHidden: true,
      verificationStatus: "possibly-closed"
    },

    // ── 3. UI (presentation, stories, schedules, location, menus & contacts) ──
    ui: {
      name: "Le Privé Lounge House",
      neighborhood: "Plateau",
      description: "An intimate French and Mediterranean dining retreat in downtown El Jadida, acclaimed for refined meat cuts, gambas pil-pil tapas, and warm chocolate soufflés—currently reported closed.",
      customStory: "Celebrated for years as an intimate, candlelit dinner lounge in Plateau, Le Privé Lounge House is currently marked permanently closed across major map and travel directories.",
      tip: "Currently flagged permanently closed across Tripadvisor, Wanderlog, and Restaurant Guru—consider La Capitainerie or Ali Baba instead.",
      badge: "hidden-gem",
      bestDishes: ["Fillet de Bœuf Rossini", "Gambas Pil-Pil Tapas", "Warm Chocolate Soufflé"],
      pros: ["Intimate candlelit ambiance praised for attentive hospitality", "Refined French meat cuts and tapas", "Air-conditioned downtown lounge setting"],
      cons: ["Reported permanently closed across major directories", "Evening-only schedule when operating"],
      knowBeforeYouGo: ["Flagged as possibly/permanently closed—kept hidden pending confirmation of any reopening", "Try La Capitainerie or Ali Baba for active upscale dining in town"],
      viewType: "none",
      languagesSpoken: ["Arabic", "French", "English"],
      bestTimeToVisit: "20:30 for dinner (verify locally if reopened)",
      averageWaitMinutes: 5,
      exactAddressAndCoordinates: {
        address: "Plateau / Centre-Ville, El Jadida 24000",
        lat: 33.2528,
        lng: -8.5042
      },
      googleRating: 4.4,
      googleReviewCount: 207,
      tripadvisorRating: 4.5,
      tripadvisorReviewCount: 88,
      theforkRating: 4.4,
      theforkReviewCount: 35,
      restaurantguruRating: 4.5,
      restaurantguruReviewCount: 195,
      openTime: "18:30",
      closeTime: "00:30",
      weeklySchedule: [
        { day: "Monday", openTime: "18:30", closeTime: "00:30", isClosed: false },
        { day: "Tuesday", openTime: "18:30", closeTime: "00:30", isClosed: false },
        { day: "Wednesday", openTime: "18:30", closeTime: "00:30", isClosed: false },
        { day: "Thursday", openTime: "18:30", closeTime: "00:30", isClosed: false },
        { day: "Friday", openTime: "18:30", closeTime: "00:30", isClosed: false },
        { day: "Saturday", openTime: "18:30", closeTime: "00:30", isClosed: false },
        { day: "Sunday", openTime: "18:30", closeTime: "00:30", isClosed: false }
      ],
      seasonalHoursNote: "Marked permanently closed across major directories; hidden on UI until verified open.",
      googleMapsUrl: "https://maps.google.com/?q=Le+Prive+El+Jadida",
      reservationMethod: ["phone"],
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
        tag: "Upscale Lounge Pricing",
        tagColor: "money",
        tone: "good",
        description: "Historically ~220–320 MAD per person for refined French-Mediterranean dinners; accepted cards.",
        state: "verified"
      },
      {
        id: "health-safety",
        title: "Health & Safety",
        icon: "droplets",
        tag: "High Past Standards",
        tagColor: "water",
        tone: "good",
        description: "Well-regarded clean lounge kitchen for steaks, tapas, and plated desserts when open.",
        state: "verified"
      },
      {
        id: "culinary-authenticity",
        title: "Culinary Authenticity",
        icon: "chef",
        tag: "French-Med Bistro",
        tagColor: "food",
        tone: "good",
        description: "Focused on Rossini beef cuts, Spanish-style gambas tapas, and classic French soufflés.",
        state: "verified"
      },
      {
        id: "comfort-environment",
        title: "Comfort & Atmosphere",
        icon: "megaphone",
        tag: "Intimate & Quiet",
        tagColor: "safety",
        tone: "good",
        description: "Tucked-away candlelit AC lounge without views, built for quiet evening conversations.",
        state: "verified"
      },
      {
        id: "service-expectations",
        title: "Service Expectations",
        icon: "clock",
        tag: "Reported Closed",
        tagColor: "safety",
        tone: "caution",
        description: "Multiple 2025–2026 directories list Le Privé as permanently closed; do not travel there without confirming first.",
        state: "verified"
      }
    ],

    // ── 5. REVIEWS ──
    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: "e-el_jadida-tchoupa-fish",
    city: "el_jadida",

    // ── 1. QUIZ (personalization, mood & matching) ──
    quiz: {
      lifestyle: "lean",
      groupTypes: ["solo", "friends", "family", "kids-friendly"],
      mealTypes: ["lunch", "dinner"],
      experienceTypes: ["street-food", "casual", "seafood"],
      foodStyles: ["Seafood", "Moroccan"],
      cuisineTags: ["seafood", "moroccan-traditional"],
      archetypeAffinity: ["sensory-seeker", "history-weaver", "budget"],
      vibeTags: ["hole-in-wall", "authentic", "local-favorite", "bustling"],
      crowdLevel: "bustling"
    },

    // ── 2. FILTER (search criteria, dietary rules, logistics & flags) ──
    filter: {
      pricePerPerson: 7,
      isHalal: true,
      halalStatus: "halal-certified",
      isVegetarianFriendly: false,
      servesAlcohol: false,
      alcoholPolicy: "dry",
      wiFi: false,
      airConditioning: false,
      wheelchairAccessible: false,
      hasDelivery: false,
      hasParking: false,
      nearMedina: true,
      nearBeach: true,
      nearCenter: true,
      hasEnglishStaff: false,
      hasFrenchStaff: true,
      ramadanFriendly: "special-ftour",
      closedDays: [],
      seatingTypes: ["indoor"],
      paymentMethods: ["cash"],
      tags: ["moroccan", "seafood", "halal", "dry", "street-food", "lunch", "dinner", "medina", "beach", "family-friendly", "budget", "price-budget", "hole-in-wall", "local-favorite", "authentic", "ramadan-friendly"],
      isHiddenGem: false,
      isTemporarilyHidden: false,
      verificationStatus: "verified"
    },

    // ── 3. UI (presentation, stories, schedules, location, menus & contacts) ──
    ui: {
      name: "Tchoupa (Tchikito Fish)",
      neighborhood: "Cité Portugaise",
      description: "A legendary no-frills fish shack near the Cité Portugaise walls on Rue Mohamed Smiha where fresh Atlantic catch is fried to order in golden crispy batter with spicy tomato dip and warm bread.",
      customStory: "Tucked just outside the historic walls along Rue Mohamed Smiha, Tchoupa has fed El Jadida locals for years with crackling platters of freshly fried whiting, sole, and calamari straight out of sizzling oil.",
      tip: "Arrive around 12:15–12:30 for the very first batch of fish out of clean morning oil before lines form.",
      badge: "local",
      bestDishes: ["Fried Calamari Rings", "Golden Whiting & Sole", "Spicy Moroccan Fish Sauce"],
      pros: ["True budget pricing (~40–65 MAD for huge mixed fish plates)", "Crackling fresh fish fried to order", "Unfiltered local El Jadida street-food energy"],
      cons: ["Simple hole-in-the-wall room with cooking aromas", "Cash only and no WiFi or AC"],
      knowBeforeYouGo: ["Strictly cash only", "Arrive early at lunch for freshest oil and shorter queues", "Very basic seating—great for quick casual lunches"],
      viewType: "street",
      languagesSpoken: ["Arabic", "French"],
      bestTimeToVisit: "12:15 – 13:00 for fresh first-batch fried fish before lines build",
      averageWaitMinutes: 10,
      exactAddressAndCoordinates: {
        address: "Rue Mohamed Smiha, Cité Portugaise Gates, El Jadida 24000",
        lat: 33.2548,
        lng: -8.5075
      },
      googleRating: 4.3,
      googleReviewCount: 350,
      tripadvisorRating: 4.1,
      tripadvisorReviewCount: 65,
      theforkRating: 4.0,
      theforkReviewCount: 20,
      restaurantguruRating: 4.2,
      restaurantguruReviewCount: 310,
      openTime: "11:00",
      closeTime: "22:00",
      weeklySchedule: [
        { day: "Monday", openTime: "11:00", closeTime: "22:00", isClosed: false },
        { day: "Tuesday", openTime: "11:00", closeTime: "22:00", isClosed: false },
        { day: "Wednesday", openTime: "11:00", closeTime: "22:00", isClosed: false },
        { day: "Thursday", openTime: "11:00", closeTime: "22:00", isClosed: false },
        { day: "Friday", openTime: "11:00", closeTime: "22:00", isClosed: false },
        { day: "Saturday", openTime: "11:00", closeTime: "22:00", isClosed: false },
        { day: "Sunday", openTime: "11:00", closeTime: "22:00", isClosed: false }
      ],
      seasonalHoursNote: "Open daily; busiest at midday lunch.",
      googleMapsUrl: "https://maps.google.com/?q=Tchiquito+Fish+El+Jadida",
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
        tag: "Rock-Bottom Local",
        tagColor: "money",
        tone: "good",
        description: "Super-cheap local street pricing (~40–65 MAD per person) with no tourist markups; cash only.",
        state: "verified"
      },
      {
        id: "health-safety",
        title: "Health & Safety",
        icon: "droplets",
        tag: "Early Lunch Is Best",
        tagColor: "water",
        tone: "caution",
        description: "High local fish turnover, though as a deep-fryer shack it is best visited early (12:15) when frying oil is freshest.",
        state: "verified"
      },
      {
        id: "culinary-authenticity",
        title: "Culinary Authenticity",
        icon: "chef",
        tag: "Pure Street Friture",
        tagColor: "food",
        tone: "good",
        description: "Classic coastal Moroccan fish fry—crispy whiting, calamari, spicy tomato charmoula dip, and warm bread.",
        state: "verified"
      },
      {
        id: "comfort-environment",
        title: "Comfort & Atmosphere",
        icon: "megaphone",
        tag: "No-Frills Fish Shack",
        tagColor: "safety",
        tone: "caution",
        description: "Tight, bustling local shack with fryer heat and minimal seating comfort; takeaway works well.",
        state: "verified"
      },
      {
        id: "service-expectations",
        title: "Service Expectations",
        icon: "clock",
        tag: "Fast Walk-In Only",
        tagColor: "safety",
        tone: "good",
        description: "Rapid counter service in Arabic and French; expect brief lunchtime queues.",
        state: "verified"
      }
    ],

    // ── 5. REVIEWS ──
    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: "e-el_jadida-logo-sidi-bouzid",
    city: "el_jadida",

    // ── 1. QUIZ (personalization, mood & matching) ──
    quiz: {
      lifestyle: "balanced",
      groupTypes: ["family", "friends", "couple", "kids-friendly"],
      mealTypes: ["breakfast", "brunch", "lunch", "dinner", "late-night"],
      experienceTypes: ["cafes-tea", "rooftop", "casual"],
      foodStyles: ["Mediterranean", "Moroccan", "Cafe & Pastry"],
      cuisineTags: ["cafe-pastry", "moroccan-traditional", "international"],
      archetypeAffinity: ["social-collector", "modern-nomad", "sensory-seeker", "first-timer"],
      vibeTags: ["rooftop", "sunset-view", "bustling", "step-free", "local-favorite"],
      crowdLevel: "bustling"
    },

    // ── 2. FILTER (search criteria, dietary rules, logistics & flags) ──
    filter: {
      pricePerPerson: 13,
      isHalal: true,
      halalStatus: "halal-certified",
      isVegetarianFriendly: true,
      servesAlcohol: false,
      alcoholPolicy: "dry",
      wiFi: true,
      airConditioning: false,
      wheelchairAccessible: true,
      hasDelivery: false,
      hasParking: true,
      nearMedina: false,
      nearBeach: true,
      nearCenter: false,
      hasEnglishStaff: true,
      hasFrenchStaff: true,
      ramadanFriendly: "special-ftour",
      closedDays: [],
      seatingTypes: ["terrace", "rooftop", "indoor"],
      paymentMethods: ["credit_card", "visa", "mastercard", "cash"],
      tags: ["moroccan", "halal", "dry", "vegetarian", "breakfast", "brunch", "lunch", "dinner", "late-night", "cafes-tea", "cafe-pastry", "coffee", "tea", "juice", "rooftop", "terrace", "sunset-view", "wifi", "beach", "parking", "family-friendly", "step-free", "wheelchair-accessible", "price-mid", "local-favorite", "ramadan-friendly"],
      isHiddenGem: false,
      isTemporarilyHidden: false,
      verificationStatus: "verified"
    },

    // ── 3. UI (presentation, stories, schedules, location, menus & contacts) ──
    ui: {
      name: "Logo : Café & Restaurant",
      neighborhood: "Sidi Bouzid",
      description: "A beloved clifftop cafe-restaurant on Avenue Massira Al Khadra overlooking Sidi Bouzid bay. Renowned for sweeping Atlantic vistas, hearty Moroccan breakfasts, fresh seafood tagines, and sunset coffee rituals.",
      customStory: "Anchoring the bustling clifftop boardwalk of Sidi Bouzid, Logo Café & Restaurant is where Casablancans and Jadidis gather from 07:30 morning f'tour through midnight mint teas overlooking the crescent bay.",
      tip: "Arrive before 18:00 to claim a front-row balcony table overlooking Sidi Bouzid beach for sunset.",
      badge: "local-favorite",
      bestDishes: ["Moroccan Beldi Breakfast Platter", "Grilled Seabream with Herbs", "Fresh Avocado Milkshake"],
      pros: ["Sweeping elevated terrace views over Sidi Bouzid bay", "Great morning Beldi breakfast and sunset desserts/juices", "Open late until midnight with parking nearby"],
      cons: ["Very crowded on summer evenings and sunny weekends", "Mixed reviews on service speed during peak tourist rushes"],
      knowBeforeYouGo: ["Located 5 km southwest of El Jadida center in Sidi Bouzid", "Parking gets tight on summer weekends", "Ideal for morning breakfast or sunset drinks—stick to simple dishes at peak times"],
      viewType: "ocean",
      languagesSpoken: ["Arabic", "French", "English"],
      bestTimeToVisit: "09:00 – 10:30 for seaside breakfast or 18:00 for bay sunset",
      averageWaitMinutes: 15,
      exactAddressAndCoordinates: {
        address: "Avenue Massira Al Khadra, Sidi Bouzid, El Jadida 24000",
        lat: 33.2298,
        lng: -8.5502
      },
      googleRating: 4.1,
      googleReviewCount: 1768,
      tripadvisorRating: 4.3,
      tripadvisorReviewCount: 380,
      theforkRating: 4.2,
      theforkReviewCount: 90,
      restaurantguruRating: 4.5,
      restaurantguruReviewCount: 1768,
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
      seasonalHoursNote: "Open daily 07:30–00:00; peak crowds pack the balcony in July and August.",
      googleMapsUrl: "https://maps.google.com/?q=Logo+Cafe+Restaurant+Sidi+Bouzid",
      reservationMethod: ["phone", "walk-in"],
      reservationContact: "+212615692794",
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
        tag: "Resort-Beach Pricing",
        tagColor: "money",
        tone: "good",
        description: "Printed menus (~80–150 MAD for meals; ~30–45 MAD for coffee/shakes); carry cash in case card machines lag.",
        state: "verified"
      },
      {
        id: "health-safety",
        title: "Health & Safety",
        icon: "droplets",
        tag: "High-Volume Seaside",
        tagColor: "water",
        tone: "good",
        description: "Very high daily turnover keeps breakfast eggs, msemen, avocado shakes, and grilled fish fresh.",
        state: "verified"
      },
      {
        id: "culinary-authenticity",
        title: "Culinary Authenticity",
        icon: "chef",
        tag: "Breakfast & Cafe Star",
        tagColor: "food",
        tone: "good",
        description: "Best loved for traditional Moroccan Beldi breakfast spreads and sunset juices; main courses are pleasant resort-cafe fare.",
        state: "verified"
      },
      {
        id: "comfort-environment",
        title: "Comfort & Atmosphere",
        icon: "megaphone",
        tag: "Crowded Summer Deck",
        tagColor: "safety",
        tone: "caution",
        description: "Stunning open ocean views and step-free access, though summer nights and weekends get loud and packed.",
        state: "verified"
      },
      {
        id: "service-expectations",
        title: "Service Expectations",
        icon: "clock",
        tag: "Slower Rush Service",
        tagColor: "safety",
        tone: "caution",
        description: "Friendly staff can become stretched during peak sunset tea and weekend breakfast rushes (~15–25 min wait).",
        state: "verified"
      }
    ],

    // ── 5. REVIEWS ──
    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: "e-el_jadida-la-plage-experience",
    city: "el_jadida",

    // ── 1. QUIZ (personalization, mood & matching) ──
    quiz: {
      lifestyle: "balanced",
      groupTypes: ["couple", "friends", "family", "kids-friendly"],
      mealTypes: ["breakfast", "lunch", "dinner", "snack"],
      experienceTypes: ["beach-club", "seafood", "lounge"],
      foodStyles: ["Mediterranean", "Seafood", "International"],
      cuisineTags: ["seafood", "international", "moroccan-traditional"],
      archetypeAffinity: ["social-collector", "sensory-seeker", "modern-nomad", "relaxed"],
      vibeTags: ["sunset-view", "relaxed", "step-free", "bustling"],
      crowdLevel: "bustling"
    },

    // ── 2. FILTER (search criteria, dietary rules, logistics & flags) ──
    filter: {
      pricePerPerson: 17,
      isHalal: true,
      halalStatus: "likely-halal-food",
      isVegetarianFriendly: true,
      servesAlcohol: false,
      alcoholPolicy: "dry",
      wiFi: true,
      airConditioning: false,
      wheelchairAccessible: true,
      hasDelivery: false,
      hasParking: true,
      nearMedina: false,
      nearBeach: true,
      nearCenter: false,
      hasEnglishStaff: true,
      hasFrenchStaff: true,
      ramadanFriendly: "special-ftour",
      closedDays: [],
      seatingTypes: ["terrace", "indoor"],
      paymentMethods: ["credit_card", "visa", "mastercard", "cash"],
      tags: ["seafood", "halal", "dry", "vegetarian", "breakfast", "lunch", "dinner", "snack", "beach-club", "juice", "terrace", "sunset-view", "wifi", "beach", "parking", "family-friendly", "step-free", "wheelchair-accessible", "price-mid", "ramadan-friendly"],
      isHiddenGem: false,
      isTemporarilyHidden: false,
      verificationStatus: "verified"
    },

    // ── 3. UI (presentation, stories, schedules, location, menus & contacts) ──
    ui: {
      name: "La Plage Expérience",
      neighborhood: "Sidi Bouzid",
      description: "An elevated seaside lounge and restaurant perched upon the coastal cliffs of Sidi Bouzid. Features contemporary Mediterranean seafood cuisine, fruit mocktails, paellas, and panoramic ocean vistas.",
      customStory: "Overlooking the sweeping Atlantic surf at Sidi Bouzid cliff, La Plage Expérience pairs cushioned outdoor lounge sofas with modern coastal platters, wood-oven dishes, and colorful non-alcoholic mocktails.",
      tip: "Claim a cliffside lounge sofa around 17:30 for sea breezes, berry mocktails, and golden-hour views before dinner.",
      badge: "local-favorite",
      bestDishes: ["Mediterranean Paella Marinera", "Grilled Calamari & Tiger Prawns", "Red Berry Mojito Mocktail"],
      pros: ["Chic cushioned cliffside terrace overlooking Sidi Bouzid surf", "Step-free accessible layout with nearby parking", "Strong variety of seafood paella, grills, and fresh mocktails"],
      cons: ["Alcohol-free lounge despite resort-club look", "Can get breezy on the exposed cliff terrace after dark"],
      knowBeforeYouGo: ["Located on the Sidi Bouzid cliffside (~10 min drive from El Jadida center)", "Dry venue—serves creative mocktails and smoothies", "Weekend evenings fill up fast—call ahead or arrive early"],
      viewType: "ocean",
      languagesSpoken: ["Arabic", "French", "English"],
      bestTimeToVisit: "17:30 – 20:00 for cliffside sofa lounging and sunset dinner",
      averageWaitMinutes: 10,
      exactAddressAndCoordinates: {
        address: "Route Côtière / Cliffside, Sidi Bouzid, El Jadida 24000",
        lat: 33.2205,
        lng: -8.5599
      },
      googleRating: 4.6,
      googleReviewCount: 1170,
      tripadvisorRating: 4.5,
      tripadvisorReviewCount: 260,
      theforkRating: 4.5,
      theforkReviewCount: 75,
      restaurantguruRating: 4.7,
      restaurantguruReviewCount: 1170,
      openTime: "08:30",
      closeTime: "23:30",
      weeklySchedule: [
        { day: "Monday", openTime: "08:30", closeTime: "23:30", isClosed: false },
        { day: "Tuesday", openTime: "08:30", closeTime: "23:30", isClosed: false },
        { day: "Wednesday", openTime: "08:30", closeTime: "23:30", isClosed: false },
        { day: "Thursday", openTime: "08:30", closeTime: "23:30", isClosed: false },
        { day: "Friday", openTime: "08:30", closeTime: "23:30", isClosed: false },
        { day: "Saturday", openTime: "08:30", closeTime: "23:30", isClosed: false },
        { day: "Sunday", openTime: "08:30", closeTime: "23:30", isClosed: false }
      ],
      seasonalHoursNote: "Open daily 08:30–23:30; busiest during warm summer weekends.",
      googleMapsUrl: "https://maps.google.com/?q=La+Plage+Experience+Sidi+Bouzid",
      reservationMethod: ["phone", "walk-in"],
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
        tag: "Transparent Cliffside",
        tagColor: "money",
        tone: "good",
        description: "Mid-range coastal pricing (~120–190 MAD per person) clearly printed; Visa/Mastercard and cash accepted.",
        state: "verified"
      },
      {
        id: "health-safety",
        title: "Health & Safety",
        icon: "droplets",
        tag: "Clean Modern Kitchen",
        tagColor: "water",
        tone: "good",
        description: "Well-maintained cliffside restaurant kitchen serving cooked paellas, fresh grilled seafood, and washed salads.",
        state: "verified"
      },
      {
        id: "culinary-authenticity",
        title: "Culinary Authenticity",
        icon: "chef",
        tag: "Coastal Mediterranean",
        tagColor: "food",
        tone: "good",
        description: "Blends Spanish-style seafood paella and grilled tiger prawns with Moroccan coastal hospitality.",
        state: "verified"
      },
      {
        id: "comfort-environment",
        title: "Comfort & Atmosphere",
        icon: "megaphone",
        tag: "Breezy Cliff Sofas",
        tagColor: "safety",
        tone: "good",
        description: "Step-free oceanfront lounge terrace with comfortable sofas; bring a light sweater for evening sea wind.",
        state: "verified"
      },
      {
        id: "service-expectations",
        title: "Service Expectations",
        icon: "clock",
        tag: "Relaxed Lounge Pace",
        tagColor: "safety",
        tone: "good",
        description: "Friendly multilingual crew; fresh seafood paella takes 25–30 minutes to cook properly.",
        state: "verified"
      }
    ],

    // ── 5. REVIEWS ──
    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: "e-el_jadida-requin-bleu",
    city: "el_jadida",

    // ── 1. QUIZ (personalization, mood & matching) ──
    quiz: {
      lifestyle: "balanced",
      groupTypes: ["family", "friends", "couple", "seniors", "kids-friendly"],
      mealTypes: ["lunch", "dinner", "drinks"],
      experienceTypes: ["seafood", "traditional", "casual"],
      foodStyles: ["Seafood", "French-Moroccan", "Moroccan"],
      cuisineTags: ["seafood", "moroccan-traditional"],
      archetypeAffinity: ["history-weaver", "sensory-seeker", "first-timer", "culture"],
      vibeTags: ["authentic", "local-favorite", "step-free", "relaxed"],
      crowdLevel: "balanced"
    },

    // ── 2. FILTER (search criteria, dietary rules, logistics & flags) ──
    filter: {
      pricePerPerson: 20,
      isHalal: true,
      halalStatus: "likely-halal-food",
      isVegetarianFriendly: false,
      servesAlcohol: true,
      alcoholPolicy: "serves-alcohol",
      wiFi: true,
      airConditioning: false,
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
      seatingTypes: ["indoor", "terrace"],
      paymentMethods: ["credit_card", "visa", "mastercard", "cash"],
      tags: ["moroccan", "seafood", "halal", "alcohol", "traditional", "lunch", "dinner", "drinks", "terrace", "wifi", "beach", "parking", "family-friendly", "step-free", "wheelchair-accessible", "price-mid", "local-favorite", "authentic", "ramadan-friendly"],
      isHiddenGem: false,
      isTemporarilyHidden: false,
      verificationStatus: "verified"
    },

    // ── 3. UI (presentation, stories, schedules, location, menus & contacts) ──
    ui: {
      name: "Restaurant Le Requin Bleu",
      neighborhood: "Sidi Bouzid",
      description: "A historic seaside institution in Sidi Bouzid established in 1967. Famous for traditional coastal seafood, fresh oysters from nearby lagoons, grilled swordfish, and licensed sea-view dining.",
      customStory: "Welcoming Atlantic bathers and seafood connoisseurs since 1967 at Centre Balnéaire de Sidi Bouzid, Le Requin Bleu is one of Morocco's classic seaside tables—famous for chilled Oualidia oysters and old-school white-tablecloth service.",
      tip: "Start with fresh Oualidia oysters on ice with shallot vinaigrette before moving on to their plancha-grilled swordfish.",
      badge: "local-favorite",
      bestDishes: ["Fresh Oualidia Oysters", "Swordfish Steak Plancha", "Seafood Tagine with Lemon"],
      pros: ["Nearly 60 years of coastal heritage since 1967", "Licensed restaurant serving wine and beer with fresh Oualidia oysters", "Step-free access with dedicated seaside parking"],
      cons: ["Classic older interior style", "Higher prices than casual beach cafes"],
      knowBeforeYouGo: ["Licensed venue serving alcohol alongside halal seafood", "Verify live oyster availability in off-peak months", "Easy drive from El Jadida (~10 min) with parking outside"],
      viewType: "beach",
      languagesSpoken: ["Arabic", "French", "English"],
      bestTimeToVisit: "13:00 – 15:00 for sunny Atlantic daylight ocean views and oysters",
      averageWaitMinutes: 10,
      exactAddressAndCoordinates: {
        address: "Centre Balnéaire de Sidi Bouzid, El Jadida 24000",
        lat: 33.2255,
        lng: -8.5535
      },
      googleRating: 4.2,
      googleReviewCount: 290,
      tripadvisorRating: 4.1,
      tripadvisorReviewCount: 95,
      theforkRating: 4.0,
      theforkReviewCount: 30,
      restaurantguruRating: 4.2,
      restaurantguruReviewCount: 260,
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
      seasonalHoursNote: "Open daily year-round; summer weekends are peak season.",
      googleMapsUrl: "https://maps.google.com/?q=Le+Requin+Bleu+Sidi+Bouzid",
      reservationMethod: ["phone", "website", "walk-in"],
      reservationContact: "+212523348067",
      bookingUrl: "https://www.requinbleu.com",
      whatsappNumber: "",
      website: "https://www.requinbleu.com",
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
        tag: "Classic Seaside Tier",
        tagColor: "money",
        tone: "good",
        description: "Mid-to-upscale seafood pricing (~160–240 MAD per person; wine extra); cards and cash accepted cleanly.",
        state: "verified"
      },
      {
        id: "health-safety",
        title: "Health & Safety",
        icon: "droplets",
        tag: "Daily Oualidia Oysters",
        tagColor: "water",
        tone: "good",
        description: "Longstanding coastal institution with established shellfish sourcing from nearby Oualidia oyster beds.",
        state: "verified"
      },
      {
        id: "culinary-authenticity",
        title: "Culinary Authenticity",
        icon: "chef",
        tag: "1967 Coastal Heritage",
        tagColor: "food",
        tone: "good",
        description: "Preserves classic Moroccan-French seaside gastronomy—swordfish plancha, oysters, and lemon fish tagines.",
        state: "verified"
      },
      {
        id: "comfort-environment",
        title: "Comfort & Atmosphere",
        icon: "megaphone",
        tag: "Relaxed Ocean View",
        tagColor: "safety",
        tone: "good",
        description: "Step-free beachside terrace and classic dining hall overlooking Sidi Bouzid waves; timeless vintage feel.",
        state: "verified"
      },
      {
        id: "service-expectations",
        title: "Service Expectations",
        icon: "clock",
        tag: "Veteran Waitstaff",
        tagColor: "safety",
        tone: "good",
        description: "Courteous career waiters speaking French and Arabic; relaxed weekend lunch pacing.",
        state: "verified"
      }
    ],

    // ── 5. REVIEWS ──
    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: "e-el_jadida-sel-de-mer-mazagan",
    city: "el_jadida",

    // ── 1. QUIZ (personalization, mood & matching) ──
    quiz: {
      lifestyle: "premium",
      groupTypes: ["couple", "business-friendly", "seniors"],
      mealTypes: ["dinner"],
      experienceTypes: ["fine-dining", "seafood", "romantic"],
      foodStyles: ["Seafood", "French-Moroccan", "International"],
      cuisineTags: ["seafood", "international", "moroccan-traditional"],
      archetypeAffinity: ["luxury-curator", "sensory-seeker", "luxury", "foodie"],
      vibeTags: ["romantic", "quiet", "sunset-view", "step-free"],
      crowdLevel: "quiet"
    },

    // ── 2. FILTER (search criteria, dietary rules, logistics & flags) ──
    filter: {
      pricePerPerson: 55,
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
      ramadanFriendly: "special-ftour",
      closedDays: [],
      seatingTypes: ["indoor"],
      paymentMethods: ["credit_card", "visa", "mastercard", "cash"],
      tags: ["moroccan", "seafood", "halal", "alcohol", "vegetarian", "fine-dining", "dinner", "sunset-view", "wifi", "ac", "beach", "parking", "couple", "family-friendly", "step-free", "wheelchair-accessible", "fine", "price-premium", "ramadan-friendly"],
      isHiddenGem: false,
      isTemporarilyHidden: false,
      verificationStatus: "verified"
    },

    // ── 3. UI (presentation, stories, schedules, location, menus & contacts) ──
    ui: {
      name: "Sel de Mer (Mazagan)",
      neighborhood: "Mazagan (near Azemmour)",
      description: "An upscale indoor seafood dining room inside the five-star Mazagan Beach & Golf Resort near Azemmour (KM 10 Route de Casablanca, ~10–15 km northeast of downtown El Jadida). Guests choose fish from an iced market display before chefs roast it in sea-salt crust or grill Atlantic lobster over coals.",
      customStory: "Set inside Mazagan Beach & Golf Resort along the Atlantic dunes near Azemmour (north of El Jadida), Sel de Mer transforms fresh Oualidia oysters, caviar, and salt-crusted wild sea bass into one of Morocco's premier coastal fine-dining experiences. All seafood and meat dishes are halal, paired with a licensed sommelier wine list.",
      tip: "Smart-casual dress code applies; book at least 24 hours ahead via Mazagan concierge (+212 523 38 80 00) so your name is registered at the resort security gate. Order the tableside salt-crusted sea bass.",
      badge: "splurge",
      bestDishes: ["Sea Salt Crusted Loup de Mer", "Grilled Atlantic Lobster", "Osetra Caviar and Blinis"],
      pros: ["Five-star fine-dining seafood quality and curated sommelier wine list", "Dramatic tableside sea-salt crust carving and iced fish bar", "Step-free wheelchair-accessible indoor dining room with valet parking and family-friendly kids options (pasta/fries)"],
      cons: ["Five-star resort price tier (~450–800+ MAD per person; wines typically start around 130+ MAD/glass)", "Located ~10–15 km northeast of central El Jadida near Azemmour and open evenings only"],
      knowBeforeYouGo: ["Inside Mazagan Beach & Golf Resort (KM 10 Route de Casablanca, near Azemmour)—non-residents must reserve ahead (+212 523 38 80 00) for resort security gate entry", "Indoor dining room only (not a rooftop or open-air terrace); dinner service only (19:00–23:30)", "Halal seafood and meat dishes available; licensed sommelier wine list serves alcohol", "Half-board resort guests typically receive a ~390–410 MAD dining credit here; confirm exact credit with reception", "Smart-casual dress code; kids options (such as pasta and fries) and step-free access available"],
      viewType: "beach",
      languagesSpoken: ["Arabic", "French", "English"],
      bestTimeToVisit: "20:00 – 22:00 for refined five-star seafood dinner",
      averageWaitMinutes: 0,
      exactAddressAndCoordinates: {
        address: "Mazagan Beach & Golf Resort, Route de Casablanca (Km 10), Mazagan, El Jadida 24000",
        lat: 33.2597,
        lng: -8.4397
      },
      googleRating: 4.7,
      googleReviewCount: 340,
      tripadvisorRating: 4.8,
      tripadvisorReviewCount: 190,
      theforkRating: 4.7,
      theforkReviewCount: 80,
      restaurantguruRating: 4.7,
      restaurantguruReviewCount: 310,
      openTime: "19:00",
      closeTime: "23:30",
      weeklySchedule: [
        { day: "Monday", openTime: "19:00", closeTime: "23:30", isClosed: false },
        { day: "Tuesday", openTime: "19:00", closeTime: "23:30", isClosed: false },
        { day: "Wednesday", openTime: "19:00", closeTime: "23:30", isClosed: false },
        { day: "Thursday", openTime: "19:00", closeTime: "23:30", isClosed: false },
        { day: "Friday", openTime: "19:00", closeTime: "23:30", isClosed: false },
        { day: "Saturday", openTime: "19:00", closeTime: "23:30", isClosed: false },
        { day: "Sunday", openTime: "19:00", closeTime: "23:30", isClosed: false }
      ],
      seasonalHoursNote: "Open evenings 19:00–23:30; certain resort outlets rotate days in low winter season—confirm with resort.",
      googleMapsUrl: "https://maps.google.com/?q=Sel+de+Mer+Mazagan+El+Jadida",
      reservationMethod: ["phone", "website", "online"],
      reservationContact: "+212523388000",
      bookingUrl: "https://www.mazaganbeachresort.com",
      whatsappNumber: "",
      website: "https://www.mazaganbeachresort.com",
      instagram: "not-available",
      menu: {
        currency: "MAD",
        lastUpdated: "2026-12-25",
        serviceChargeIncluded: true,
        sections: [
          {
            id: "raw-bar-starters",
            title: "Oualidia Raw Bar & Caviar Starters",
            titleEn: "Oualidia Raw Bar & Caviar Starters",
            description: "Fine shellfish, lagoon oysters, and caviar appetizers at Mazagan Beach & Golf Resort (half-board credit typically ~390–410 MAD).",
            items: [
              { id: "seldemer-caviar-blinis", name: "Osetra Caviar and Blinis", nameEn: "Osetra Caviar & Warm Buckwheat Blinis", translations: { ar: "كافيار أوسيترا مع البيليني", en: "Osetra Caviar & Warm Buckwheat Blinis", es: "Caviar Osetra con Blinis", de: "Osetra-Kaviar mit Blinis" }, description: "Chilled Osetra caviar served over ice with warm blinis, crème fraîche, and traditional garnishes.", price: 950, isSignature: true, dietary: ["halal"] },
              { id: "seldemer-oualidia-oysters", name: "Oualidia Lagoon Oysters (6 pcs)", nameEn: "Fresh Oualidia Lagoon Oysters (6 pcs)", translations: { ar: "محار بحيرة الوليدية الطازج (6 قطع)", en: "Fresh Oualidia Lagoon Oysters (6 pcs)", es: "Ostras Frescas de Oualidia (6 uds)", de: "Frische Austern aus Oualidia (6 Stk.)" }, description: "Harvested from Oualidia's Atlantic lagoon, served over crushed ice with shallot mignonette and lemon.", price: 220, dietary: ["halal", "gluten-free"] },
              { id: "seldemer-lobster-tartlet", name: "Oualidia Lobster & Citrus Tartlet", nameEn: "Poached Oualidia Lobster Tartlet", translations: { ar: "تارتليت كركند الوليدية بالحمضيات", en: "Poached Oualidia Lobster Tartlet", es: "Tartaleta de Bogavante y Cítricos", de: "Hummer-Törtchen mit Zitrusnote" }, description: "Delicate crisp pastry filled with sweet Atlantic lobster, avocado purée, and citrus emulsion.", price: 280, dietary: ["halal"] },
              { id: "seldemer-fish-soup", name: "Atlantic Fish Soup & Rouille", nameEn: "Coastal Fish Soup", description: "Rich saffron seafood velouté with toasted croutons and garlic rouille.", price: 200, portionNotes: "Indicative resort price (starters typically 200–300 MAD); confirm current seasonal menu.", dietary: ["halal"] }
            ]
          },
          {
            id: "iced-catch-mains",
            title: "Iced Display Catch & Fine Seafood Mains",
            titleEn: "Iced Display Catch & Fine Seafood Mains",
            description: "Whole Atlantic fish baked in sea salt crust or coal-grilled lobster.",
            items: [
              { id: "seldemer-salt-crusted-bass", name: "Sea Salt Crusted Loup de Mer", nameEn: "Sea Salt Crusted Atlantic Sea Bass", translations: { ar: "سمك الدرعي في قشرة الملح البحري", en: "Sea Salt Crusted Atlantic Sea Bass", es: "Lubina a la Costra de Sal Marina", de: "Wolfsbarsch in der Meersalzkruste" }, description: "Whole wild sea bass baked in coarse sea salt crust, carved tableside with seaweed butter and seasonal greens.", price: 480, isSignature: true, dietary: ["halal", "gluten-free"] },
              { id: "seldemer-grilled-lobster", name: "Grilled Atlantic Lobster", nameEn: "Char-Grilled Whole Atlantic Lobster", translations: { ar: "كركند أطلسي مشوي على الفحم", en: "Char-Grilled Whole Atlantic Lobster", es: "Bogavante Atlántico a la Brasa", de: "Gegrillter Atlantik-Hummer" }, description: "Live Atlantic lobster split and coal-grilled with herb garlic butter and saffron risotto.", price: 690, isSignature: true, dietary: ["halal", "gluten-free"] },
              { id: "seldemer-plancha-catch", name: "Catch of the Day à la Plancha", nameEn: "Fresh Catch of the Day a la Plancha", translations: { ar: "صيد اليوم المشوي على البلانشا", en: "Fresh Catch of the Day a la Plancha", es: "Pescado del Día a la Plancha", de: "Tagesfang a la Plancha" }, description: "Daily El Jadida fillet seared on the plancha with confit tomatoes, capers, and olive oil.", price: 390, dietary: ["halal", "gluten-free"] }
            ]
          },
          {
            id: "desserts",
            title: "Fine Pastry Desserts & Wine",
            titleEn: "Fine Pastry Desserts & Wine",
            description: "Artisanal plated desserts crafted by Mazagan's pastry kitchen alongside curated coastal wines.",
            items: [
              { id: "seldemer-citrus-pavlova", name: "Moroccan Citrus Pavlova", nameEn: "Crisp Meringue & Moroccan Citrus Pavlova", translations: { ar: "بافلوفا الحمضيات المغربية", en: "Crisp Meringue & Moroccan Citrus Pavlova", es: "Pavlova de Cítricos Marroquíes", de: "Zitrus-Pavlova" }, description: "Light meringue layered with vanilla chantilly, blood orange segments, and passionfruit coulis.", price: 140, dietary: ["halal", "vegetarian", "gluten-free"] },
              { id: "seldemer-wine-glass", name: "Curated White or Rosé Wine (Glass)", nameEn: "Resort Sommelier Wine by the Glass", description: "Selected Moroccan or imported white and rosé wines paired for seafood.", price: 130, portionNotes: "Indicative 5-star resort starting price per glass." }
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
        tag: "5-Star Luxury Tier",
        tagColor: "money",
        tone: "caution",
        description: "Five-star resort luxury pricing (~450–800+ MAD per person; lobster/caviar extra); itemized bills and cards accepted.",
        state: "verified"
      },
      {
        id: "health-safety",
        title: "Health & Safety",
        icon: "droplets",
        tag: "International 5-Star",
        tagColor: "water",
        tone: "good",
        description: "World-class five-star HACCP kitchen hygiene safe for raw oysters, tartares, and luxury shellfish.",
        state: "verified"
      },
      {
        id: "culinary-authenticity",
        title: "Culinary Authenticity",
        icon: "chef",
        tag: "French Fine Seafood",
        tagColor: "food",
        tone: "good",
        description: "Haute French-coastal seafood technique showcasing Moroccan Atlantic sea bass, lobster, and Oualidia oysters.",
        state: "verified"
      },
      {
        id: "comfort-environment",
        title: "Comfort & Atmosphere",
        icon: "megaphone",
        tag: "Quiet Resort Elegance",
        tagColor: "safety",
        tone: "good",
        description: "Step-free, air-conditioned luxury indoor dining room with valet parking; located ~15 min outside central El Jadida near Azemmour.",
        state: "verified"
      },
      {
        id: "service-expectations",
        title: "Service Expectations",
        icon: "clock",
        tag: "Reservation Mandatory",
        tagColor: "safety",
        tone: "good",
        description: "Impeccable white-glove service; non-guests must reserve at least 24h in advance for resort gate entry.",
        state: "verified"
      }
    ],

    // ── 5. REVIEWS ──
    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: "e-el_jadida-al-firma-mazagan",
    city: "el_jadida",

    // ── 1. QUIZ (personalization, mood & matching) ──
    quiz: {
      lifestyle: "premium",
      groupTypes: ["couple", "family", "large-groups", "kids-friendly"],
      mealTypes: ["dinner"],
      experienceTypes: ["traditional", "fine-dining", "romantic"],
      foodStyles: ["Moroccan", "Berber", "Tagine & Couscous"],
      cuisineTags: ["moroccan-traditional", "international"],
      archetypeAffinity: ["luxury-curator", "history-weaver", "sensory-seeker", "luxury", "culture"],
      vibeTags: ["authentic", "romantic", "live-music", "step-free", "garden"],
      crowdLevel: "balanced"
    },

    // ── 2. FILTER (search criteria, dietary rules & flags) ──
    filter: {
      pricePerPerson: 50,
      isHalal: true,
      halalStatus: "halal-certified",
      isVegetarianFriendly: true,
      servesAlcohol: true,
      alcoholPolicy: "serves-alcohol",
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
      ramadanFriendly: "special-ftour",
      closedDays: [],
      seatingTypes: ["indoor", "garden"],
      paymentMethods: ["credit_card", "visa", "mastercard", "cash"],
      tags: ["moroccan", "halal", "alcohol", "vegetarian", "fine-dining", "traditional", "dinner", "live-music", "wifi", "ac", "parking", "family-friendly", "step-free", "wheelchair-accessible", "fine", "price-premium", "authentic", "ramadan-friendly"],
      isHiddenGem: false,
      isTemporarilyHidden: false,
      verificationStatus: "verified"
    },

    // ── 3. UI (presentation, stories, schedules, location, menus & contacts) ──
    ui: {
      name: "Al Firma (Mazagan)",
      neighborhood: "Mazagan",
      description: "An enchanting Moroccan dining sanctuary inside a lavish Berber tent surrounded by organic gardens and olive groves at Mazagan Beach & Golf Resort, featuring wood-fired tagines, mechoui lamb, and live Oud music.",
      customStory: "Set amidst Mazagan Resort's organic gardens and olive trees, Al Firma recreates a royal caidal tent atmosphere with glowing brass lanterns, live Andalusian Oud musicians, and theatrical Moroccan feasts.",
      tip: "Request garden-edge seating under the olive trees on warm evenings when live Oud musicians begin around 20:30.",
      badge: "splurge",
      bestDishes: ["Slow-Roasted Mechoui Lamb", "Organic Garden Vegetable Couscous", "Pigeon & Almond Pastilla"],
      pros: ["Magical Berber tent and olive-grove garden ambiance with live Oud music", "Organic resort-grown vegetables paired with slow-roasted mechoui", "Step-free resort access with parking and 5-star hospitality"],
      cons: ["Luxury resort price tier (~450–650 MAD per person)", "Dinner-only schedule and ~15 min outside El Jadida center"],
      knowBeforeYouGo: ["Inside Mazagan Beach & Golf Resort—non-guests must book in advance for resort security", "Open evenings only (19:30–23:30)", "Licensed venue serving Moroccan wines alongside mint tea"],
      viewType: "garden",
      languagesSpoken: ["Arabic", "French", "English"],
      bestTimeToVisit: "20:30 – 22:30 when live Andalusian musicians perform",
      averageWaitMinutes: 5,
      exactAddressAndCoordinates: {
        address: "Mazagan Beach & Golf Resort, Route de Casablanca (Km 10), Mazagan, El Jadida 24000",
        lat: 33.2597,
        lng: -8.4397
      },
      googleRating: 4.6,
      googleReviewCount: 280,
      tripadvisorRating: 4.7,
      tripadvisorReviewCount: 140,
      theforkRating: 4.6,
      theforkReviewCount: 65,
      restaurantguruRating: 4.6,
      restaurantguruReviewCount: 260,
      openTime: "19:30",
      closeTime: "23:30",
      weeklySchedule: [
        { day: "Monday", openTime: "19:30", closeTime: "23:30", isClosed: false },
        { day: "Tuesday", openTime: "19:30", closeTime: "23:30", isClosed: false },
        { day: "Wednesday", openTime: "19:30", closeTime: "23:30", isClosed: false },
        { day: "Thursday", openTime: "19:30", closeTime: "23:30", isClosed: false },
        { day: "Friday", openTime: "19:30", closeTime: "23:30", isClosed: false },
        { day: "Saturday", openTime: "19:30", closeTime: "23:30", isClosed: false },
        { day: "Sunday", openTime: "19:30", closeTime: "23:30", isClosed: false }
      ],
      seasonalHoursNote: "Open evenings 19:30–23:30; confirm operating nights during off-peak winter weekdays.",
      googleMapsUrl: "https://maps.google.com/?q=Al+Firma+Mazagan+El+Jadida",
      reservationMethod: ["phone", "website", "online"],
      reservationContact: "+212523388000",
      bookingUrl: "https://www.mazaganbeachresort.com",
      whatsappNumber: "",
      website: "https://www.mazaganbeachresort.com",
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
        tag: "5-Star Moroccan Feast",
        tagColor: "money",
        tone: "caution",
        description: "Luxury resort set-menu and à la carte pricing (~450–650 MAD per person); itemized billing and cards accepted.",
        state: "verified"
      },
      {
        id: "health-safety",
        title: "Health & Safety",
        icon: "droplets",
        tag: "5-Star Organic Prep",
        tagColor: "water",
        tone: "good",
        description: "Halal-certified resort kitchen using organic garden produce and five-star food safety protocols.",
        state: "verified"
      },
      {
        id: "culinary-authenticity",
        title: "Culinary Authenticity",
        icon: "chef",
        tag: "Royal Moroccan Heritage",
        tagColor: "food",
        tone: "good",
        description: "Authentic wood-fired mechoui, sweet-savory pigeon pastilla, and seven-vegetable couscous presented with five-star polish.",
        state: "verified"
      },
      {
        id: "comfort-environment",
        title: "Comfort & Atmosphere",
        icon: "megaphone",
        tag: "Lantern Tent & Gardens",
        tagColor: "safety",
        tone: "good",
        description: "Step-free luxury caidal tent and lush olive gardens with live Oud music; ~15 min outside city center.",
        state: "verified"
      },
      {
        id: "service-expectations",
        title: "Service Expectations",
        icon: "clock",
        tag: "Book Ahead for Gate",
        tagColor: "safety",
        tone: "good",
        description: "Gracious five-star hospitality; advance reservation via Mazagan concierge required for external guests.",
        state: "verified"
      }
    ],

    // ── 5. REVIEWS ──
    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: "e-el_jadida-bushra-buddha-bar",
    city: "el_jadida",

    // ── 1. QUIZ (personalization, mood & matching) ──
    quiz: {
      lifestyle: "premium",
      groupTypes: ["friends", "couple", "large-groups"],
      mealTypes: ["dinner", "drinks", "late-night"],
      experienceTypes: ["lounge", "fine-dining", "romantic"],
      foodStyles: ["Middle Eastern", "Mediterranean", "International"],
      cuisineTags: ["international", "moroccan-traditional"],
      archetypeAffinity: ["luxury-curator", "social-collector", "sensory-seeker", "luxury"],
      vibeTags: ["live-music", "bustling", "step-free", "romantic"],
      crowdLevel: "bustling"
    },

    // ── 2. FILTER (search criteria, dietary rules & flags) ──
    filter: {
      pricePerPerson: 48,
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
      ramadanFriendly: "special-ftour",
      closedDays: [],
      seatingTypes: ["indoor", "terrace"],
      paymentMethods: ["credit_card", "visa", "mastercard", "cash"],
      tags: ["moroccan", "halal", "alcohol", "vegetarian", "fine-dining", "dinner", "late-night", "drinks", "cocktails", "terrace", "live-music", "wifi", "ac", "beach", "parking", "step-free", "wheelchair-accessible", "fine", "price-premium", "ramadan-friendly"],
      isHiddenGem: false,
      isTemporarilyHidden: false,
      verificationStatus: "verified"
    },

    // ── 3. UI (presentation, stories, schedules, location, menus & contacts) ──
    ui: {
      name: "Bushra by Buddha-Bar",
      neighborhood: "Mazagan",
      description: "A glamorous Middle Eastern and Levantine fusion lounge created by Buddha-Bar inside Mazagan Beach & Golf Resort, serving mezze spreads, spiced grills, signature cocktails, and resident DJ sets.",
      customStory: "Conceived by the global Buddha-Bar group for Mazagan Beach & Golf Resort, Bushra fuses contemporary Levantine flavors—from truffle hummus to charcoal lamb kofta—with moody lighting and late-night DJ soundtracks.",
      tip: "Ideal for stylish groups sharing hot and cold mezze platters with signature cocktails on Thursday–Saturday DJ nights.",
      badge: "splurge",
      bestDishes: ["Truffle Hummus & Warm Pita", "Spiced Lamb Kofta with Tahini", "Pistachio Baklava Fusion"],
      pros: ["Glamorous Buddha-Bar lounge ambiance and curated DJ soundtracks", "Creative Levantine mezze and craft mixology", "Step-free 5-star resort facility with valet parking"],
      cons: ["Luxury resort cocktail and dining pricing", "Open evenings only and seasonal weekday schedules vary"],
      knowBeforeYouGo: ["Inside Mazagan Beach & Golf Resort—book ahead for non-resident gate access", "Check Mazagan's seasonal dining schedule if visiting mid-week in winter", "Smart-upscale dress code recommended"],
      viewType: "garden",
      languagesSpoken: ["Arabic", "French", "English"],
      bestTimeToVisit: "21:00 – 23:30 for dinner transitioning into lively Buddha-Bar lounge music",
      averageWaitMinutes: 5,
      exactAddressAndCoordinates: {
        address: "Mazagan Beach & Golf Resort, Route de Casablanca (Km 10), Mazagan, El Jadida 24000",
        lat: 33.2597,
        lng: -8.4397
      },
      googleRating: 4.6,
      googleReviewCount: 210,
      tripadvisorRating: 4.5,
      tripadvisorReviewCount: 115,
      theforkRating: 4.5,
      theforkReviewCount: 45,
      restaurantguruRating: 4.6,
      restaurantguruReviewCount: 195,
      openTime: "19:00",
      closeTime: "01:00",
      weeklySchedule: [
        { day: "Monday", openTime: "19:00", closeTime: "01:00", isClosed: false },
        { day: "Tuesday", openTime: "19:00", closeTime: "01:00", isClosed: false },
        { day: "Wednesday", openTime: "19:00", closeTime: "01:00", isClosed: false },
        { day: "Thursday", openTime: "19:00", closeTime: "01:00", isClosed: false },
        { day: "Friday", openTime: "19:00", closeTime: "01:00", isClosed: false },
        { day: "Saturday", openTime: "19:00", closeTime: "01:00", isClosed: false },
        { day: "Sunday", openTime: "19:00", closeTime: "01:00", isClosed: false }
      ],
      seasonalHoursNote: "Open evenings 19:00–01:00; peak nightlife energy on weekends and New Year/summer programs.",
      googleMapsUrl: "https://maps.google.com/?q=Bushra+by+Buddha+Bar+Mazagan",
      reservationMethod: ["phone", "website", "online"],
      reservationContact: "+212523388000",
      bookingUrl: "https://www.mazaganbeachresort.com",
      whatsappNumber: "",
      website: "https://www.mazaganbeachresort.com",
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
        tag: "Luxury Lounge Pricing",
        tagColor: "money",
        tone: "caution",
        description: "International lounge prices (~400–650 MAD per person with cocktails); transparent resort billing and cards accepted.",
        state: "verified"
      },
      {
        id: "health-safety",
        title: "Health & Safety",
        icon: "droplets",
        tag: "5-Star Standards",
        tagColor: "water",
        tone: "good",
        description: "Five-star hotel kitchen and bar with filtered cocktail ice and crisp fresh mezze.",
        state: "verified"
      },
      {
        id: "culinary-authenticity",
        title: "Culinary Authenticity",
        icon: "chef",
        tag: "Levantine Fusion",
        tagColor: "food",
        tone: "good",
        description: "Contemporary Middle Eastern fusion (truffle hummus, spiced lamb, baklava twists) rather than classic Moroccan fare.",
        state: "verified"
      },
      {
        id: "comfort-environment",
        title: "Comfort & Atmosphere",
        icon: "megaphone",
        tag: "High-Energy DJ Lounge",
        tagColor: "safety",
        tone: "good",
        description: "Step-free, air-conditioned luxury lounge with chic terrace and upbeat DJ music late into the night.",
        state: "verified"
      },
      {
        id: "service-expectations",
        title: "Service Expectations",
        icon: "clock",
        tag: "Confirm Resort Hours",
        tagColor: "safety",
        tone: "good",
        description: "Polished bilingual team; confirm exact open nights via Mazagan concierge when visiting outside peak weekends.",
        state: "verified"
      }
    ],

    // ── 5. REVIEWS ──
    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: "e-el_jadida-dar-lhout",
    city: "el_jadida",

    // ── 1. QUIZ (personalization, mood & matching) ──
    quiz: {
      lifestyle: "balanced",
      groupTypes: ["family", "friends", "couple", "kids-friendly"],
      mealTypes: ["lunch", "dinner"],
      experienceTypes: ["seafood", "casual", "traditional"],
      foodStyles: ["Seafood", "Mediterranean", "Moroccan"],
      cuisineTags: ["seafood", "moroccan-traditional"],
      archetypeAffinity: ["sensory-seeker", "social-collector", "history-weaver", "foodie"],
      vibeTags: ["bustling", "step-free", "family-friendly", "local-favorite"],
      crowdLevel: "bustling"
    },

    // ── 2. FILTER (search criteria, dietary rules, logistics & flags) ──
    filter: {
      pricePerPerson: 16,
      isHalal: true,
      halalStatus: "halal-certified",
      isVegetarianFriendly: false,
      servesAlcohol: false,
      alcoholPolicy: "dry",
      wiFi: true,
      airConditioning: true,
      wheelchairAccessible: true,
      hasDelivery: true,
      hasParking: true,
      nearMedina: false,
      nearBeach: true,
      nearCenter: false,
      hasEnglishStaff: true,
      hasFrenchStaff: true,
      ramadanFriendly: "special-ftour",
      closedDays: [],
      seatingTypes: ["indoor", "terrace"],
      paymentMethods: ["credit_card", "visa", "mastercard", "cash"],
      tags: ["moroccan", "seafood", "halal", "dry", "traditional", "lunch", "dinner", "terrace", "wifi", "ac", "beach", "delivery", "parking", "family-friendly", "step-free", "wheelchair-accessible", "price-mid", "local-favorite", "ramadan-friendly"],
      isHiddenGem: false,
      isTemporarilyHidden: false,
      verificationStatus: "verified"
    },

    // ── 3. UI (presentation, stories, schedules, location, menus & contacts) ──
    ui: {
      name: "Dar Lhout",
      neighborhood: "Cité de l'Air",
      description: "A popular El Jadida seafood restaurant on Avenue Annasr blending Moroccan coastal traditions with Spanish-style paellas, grilled swordfish, fried squid, and family-friendly service.",
      customStory: "Literally meaning 'House of Fish', Dar Lhout draws local families from Cité de l'Air and the nearby corniche to Avenue Annasr for generous wide-pan seafood paellas and crisp Atlantic friture in a clean, dry setting.",
      tip: "Order the mixed seafood paella to share—cooked fresh in wide traditional iron pans with generous shrimp and calamari.",
      badge: "local-favorite",
      bestDishes: ["Mixed Seafood Paella", "Grilled Swordfish Steak", "Gambas a la Plancha"],
      pros: ["Generous pan-cooked seafood paella and fresh local fish", "Step-free, air-conditioned family dining room with parking", "Halal-certified and alcohol-free with local delivery"],
      cons: ["Paella takes ~30 minutes when busy", "Located along Avenue Annasr rather than directly on the sand"],
      knowBeforeYouGo: ["Situated on Avenue Annasr in Cité de l'Air", "Halal-certified and completely alcohol-free", "Cards and cash accepted"],
      viewType: "street",
      languagesSpoken: ["Arabic", "French", "English"],
      bestTimeToVisit: "13:30 – 15:00 for fresh midday paella and grilled fish lunch",
      averageWaitMinutes: 15,
      exactAddressAndCoordinates: {
        address: "Avenue Annasr, Cité de l'Air, El Jadida 24000",
        lat: 33.2512,
        lng: -8.5301
      },
      googleRating: 4.3,
      googleReviewCount: 380,
      tripadvisorRating: 4.2,
      tripadvisorReviewCount: 110,
      theforkRating: 4.2,
      theforkReviewCount: 35,
      restaurantguruRating: 4.3,
      restaurantguruReviewCount: 340,
      openTime: "12:00",
      closeTime: "23:30",
      weeklySchedule: [
        { day: "Monday", openTime: "12:00", closeTime: "23:30", isClosed: false },
        { day: "Tuesday", openTime: "12:00", closeTime: "23:30", isClosed: false },
        { day: "Wednesday", openTime: "12:00", closeTime: "23:30", isClosed: false },
        { day: "Thursday", openTime: "12:00", closeTime: "23:30", isClosed: false },
        { day: "Friday", openTime: "12:00", closeTime: "23:30", isClosed: false },
        { day: "Saturday", openTime: "12:00", closeTime: "23:30", isClosed: false },
        { day: "Sunday", openTime: "12:00", closeTime: "23:30", isClosed: false }
      ],
      seasonalHoursNote: "Open daily 12:00–23:30; busy on weekend family lunches.",
      googleMapsUrl: "https://maps.google.com/?q=Dar+Lhout+El+Jadida",
      reservationMethod: ["phone", "walk-in"],
      reservationContact: "",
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
            id: "dl-soups-salads",
            title: "Soupes & Entrées",
            titleEn: "Soups & Cold/Hot Starters",
            description: "Fresh seafood salads and warm octopus starters (prices may differ slightly between dine-in and delivery).",
            items: [
              { id: "dl-fish-soup", name: "Soupe de Poisson", nameEn: "Fish Soup", description: "Traditional aromatic Atlantic fish soup.", price: 45, dietary: ["halal"] },
              { id: "dl-moroccan-salad", name: "Salade Marocaine", nameEn: "Moroccan Salad", description: "Finely diced tomato, cucumber, and onion salad.", price: 45, dietary: ["halal", "vegan", "gluten-free", "dairy-free"] },
              { id: "dl-russian-salad", name: "Salade Russe", nameEn: "Russian Potato Salad", description: "Chilled diced vegetable and potato salad.", price: 45, dietary: ["halal", "vegetarian"] },
              { id: "dl-poulpe-gallega", name: "Poulpe à la Gallega", nameEn: "Galician-Style Octopus", description: "Sliced tender octopus over warm potatoes with olive oil and paprika.", price: 55, isSignature: true, dietary: ["halal", "gluten-free", "dairy-free"] },
              { id: "dl-salade-mixte", name: "Salade Mixte", nameEn: "Mixed Salad", description: "Generous fresh mixed house salad.", price: 58, dietary: ["halal", "vegetarian", "gluten-free"] },
              { id: "dl-salade-pecheur", name: "Salade Pêcheur", nameEn: "Fisherman's Seafood Salad", description: "Mixed fresh seafood tossed over crisp greens.", price: 75, dietary: ["halal", "gluten-free", "dairy-free"] },
              { id: "dl-salade-poulpe", name: "Salade de Poulpe", nameEn: "Octopus Salad", description: "Fresh octopus salad seasoned with lemon and herbs.", price: 83, dietary: ["halal", "gluten-free", "dairy-free"] },
              { id: "dl-avocat-crevettes", name: "Salade d'Avocat aux Crevettes", nameEn: "Avocado & Shrimp Salad", description: "Chilled ripe avocado paired with Atlantic shrimp.", price: 90, dietary: ["halal", "gluten-free"] },
              { id: "dl-salade-dar-lhout", name: "Salade Dar Lhout", nameEn: "House Signature Seafood Salad", description: "Loaded seafood platter salad with mixed local catch.", price: 95, isSignature: true, dietary: ["halal", "gluten-free"] },
              { id: "dl-poulpe-pil-pil", name: "Poulpe Pil-Pil", nameEn: "Octopus Pil-Pil", description: "Sizzling garlic and chili octopus cazuela.", price: 166, isSpicy: true, dietary: ["halal", "gluten-free"] },
              { id: "dl-cazuela-fruits-mer", name: "Cazuela de Fruits de Mer", nameEn: "Seafood Cassolette", description: "Rich sizzling pan of mixed seafood in spiced tomato-garlic sauce.", price: 166, isSignature: true, dietary: ["halal", "gluten-free"] }
            ]
          },
          {
            id: "dl-fish-grills",
            title: "Poissons Frits & Grillés",
            titleEn: "Fried & Grilled Fish",
            description: "Typically served with two side garnishes.",
            items: [
              { id: "dl-friture-mixte", name: "Friture Mixte", nameEn: "Mixed Fried Fish Platter", description: "Crispy assortment of local fried fish.", price: 80, dietary: ["halal"] },
              { id: "dl-brochette-poisson", name: "Brochette de Poisson", nameEn: "Grilled Fish Skewers", description: "Marinated Atlantic fish skewers grilled to order.", price: 80, dietary: ["halal", "gluten-free"] },
              { id: "dl-friture-royale", name: "Friture Royale", nameEn: "Royal Fried Seafood Platter", description: "Generous house selection of fried fish, squid, and shrimp.", price: 100, isSignature: true, dietary: ["halal"] },
              { id: "dl-calamar", name: "Calamar Frit ou Grillé", nameEn: "Fried or Grilled Calamari", description: "Fresh tender squid prepared fried or char-grilled.", price: 100, dietary: ["halal"] },
              { id: "dl-espadon", name: "Filet d'Espadon", nameEn: "Grilled Swordfish Fillet", description: "Meaty grilled swordfish fillet with two sides.", price: 110, dietary: ["halal", "gluten-free"] },
              { id: "dl-saumon", name: "Filet de Saumon", nameEn: "Grilled Salmon Fillet", description: "Seared salmon fillet served with two sides.", price: 125, dietary: ["halal", "gluten-free"] }
            ]
          },
          {
            id: "dl-tagines-oven",
            title: "Tajines, Pâtes, Pastilla & Pizzas",
            titleEn: "Fish Tagines, Pasta, Pastilla & Pizza",
            description: "Classic Moroccan fish clay-pots and casual family dishes.",
            items: [
              { id: "dl-tajine-sardine", name: "Tajine Boulettes de Sardine", nameEn: "Sardine Meatball Tagine", description: "Traditional spiced sardine meatballs simmered in tomato sauce.", price: 50, dietary: ["halal", "gluten-free", "dairy-free"] },
              { id: "dl-tajine-anchois", name: "Tajine d'Anchois", nameEn: "Anchovy Tagine", description: "Fresh local anchovies cooked in herb chermoula and tomato.", price: 70, dietary: ["halal", "gluten-free", "dairy-free"] },
              { id: "dl-gratin-fruits-mer", name: "Gratin Fruits de Mer", nameEn: "Seafood Gratin", description: "Oven-baked creamy seafood pasta gratin.", price: 75, dietary: ["halal"] },
              { id: "dl-pastilla", name: "Pastilla Individuelle Fruits de Mer", nameEn: "Individual Seafood Pastilla", description: "Flaky warqa pastry filled with spiced seafood and vermicelli.", price: 75, isSignature: true, dietary: ["halal"] },
              { id: "dl-pizza-fruits-mer", name: "Pizza Fruits de Mer", nameEn: "Seafood Pizza", description: "Thin-crust pizza topped with tomato sauce, cheese, and seafood.", price: 80, dietary: ["halal"] },
              { id: "dl-tajine-fruits-mer", name: "Tajine Fruits de Mer", nameEn: "Mixed Seafood Tagine", description: "Clay-pot seafood medley slow-cooked in spiced Moroccan sauce.", price: 110, isSignature: true, dietary: ["halal", "gluten-free", "dairy-free"] }
            ]
          },
          {
            id: "dl-desserts-drinks",
            title: "Desserts & Boissons",
            titleEn: "Desserts & Drinks",
            description: "Sweet classics, hot tea, and refreshing non-alcoholic drinks.",
            items: [
              { id: "dl-tiramisu", name: "Tiramisu", nameEn: "Tiramisu", description: "Classic chilled coffee-mascarpone dessert.", price: 35, dietary: ["halal", "vegetarian"] },
              { id: "dl-creme-brulee", name: "Crème Brûlée", nameEn: "Crème Brûlée", description: "Baked vanilla custard with caramelized sugar crust.", price: 35, dietary: ["halal", "vegetarian", "gluten-free"] },
              { id: "dl-water", name: "Eau Minérale (50 cl)", nameEn: "Mineral Water (50 cl)", description: "Chilled bottled water.", price: 15, dietary: ["halal", "vegan", "gluten-free", "dairy-free"] },
              { id: "dl-mint-tea", name: "Thé à la Menthe", nameEn: "Moroccan Mint Tea", description: "Traditional green tea steeped with fresh mint.", price: 16, dietary: ["halal", "vegan", "gluten-free", "dairy-free"] },
              { id: "dl-orange-juice", name: "Jus d'Orange Frais", nameEn: "Fresh Orange Juice", description: "Freshly squeezed orange juice.", price: 21, dietary: ["halal", "vegan", "gluten-free", "dairy-free"] },
              { id: "dl-virgin-mojito", name: "Virgin Mojito", nameEn: "Virgin Mojito", description: "Alcohol-free mint and lime refresher.", price: 34, dietary: ["halal", "vegan", "gluten-free", "dairy-free"] }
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
        tag: "Fair Family Seafood",
        tagColor: "money",
        tone: "good",
        description: "Reasonable mid-range family prices (~110–175 MAD per person) on printed menus; cards and cash accepted.",
        state: "verified"
      },
      {
        id: "health-safety",
        title: "Health & Safety",
        icon: "droplets",
        tag: "Halal Certified Fresh",
        tagColor: "water",
        tone: "good",
        description: "Clean modern family dining room with brisk local seafood turnover and piping-hot pan-cooked paella.",
        state: "verified"
      },
      {
        id: "culinary-authenticity",
        title: "Culinary Authenticity",
        icon: "chef",
        tag: "Moroccan-Spanish Fish",
        tagColor: "food",
        tone: "good",
        description: "Blends Spanish-influenced paella and gambas plancha with classic Moroccan grilled swordfish and chermoula.",
        state: "verified"
      },
      {
        id: "comfort-environment",
        title: "Comfort & Atmosphere",
        icon: "megaphone",
        tag: "AC & Family-Friendly",
        tagColor: "safety",
        tone: "good",
        description: "Step-free, air-conditioned interior and street-side terrace with easy parking on Avenue Annasr.",
        state: "verified"
      },
      {
        id: "service-expectations",
        title: "Service Expectations",
        icon: "clock",
        tag: "Fresh Paella Wait",
        tagColor: "safety",
        tone: "good",
        description: "Friendly bilingual servers; allow 25–30 minutes when ordering fresh paella cooked to order.",
        state: "verified"
      }
    ],

    // ── 5. REVIEWS ──
    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: "e-el_jadida-pizzeria-ragazzi",
    city: "el_jadida",

    // ── 1. QUIZ (personalization, mood & matching) ──
    quiz: {
      lifestyle: "balanced",
      groupTypes: ["family", "friends", "couple", "solo", "kids-friendly"],
      mealTypes: ["lunch", "dinner"],
      experienceTypes: ["casual", "bistro"],
      foodStyles: ["Italian", "Mediterranean"],
      cuisineTags: ["international"],
      archetypeAffinity: ["social-collector", "modern-nomad", "first-timer"],
      vibeTags: ["family-friendly", "step-free", "relaxed", "local-favorite"],
      crowdLevel: "balanced"
    },

    // ── 2. FILTER (search criteria, dietary rules, logistics & flags) ──
    filter: {
      pricePerPerson: 12,
      isHalal: true,
      halalStatus: "halal-certified",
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
      seatingTypes: ["indoor", "terrace"],
      paymentMethods: ["cash", "credit_card"],
      tags: ["halal", "dry", "vegetarian", "lunch", "dinner", "terrace", "wifi", "ac", "delivery", "family-friendly", "step-free", "wheelchair-accessible", "price-mid", "local-favorite", "ramadan-friendly"],
      isHiddenGem: false,
      isTemporarilyHidden: false,
      verificationStatus: "verified"
    },

    // ── 3. UI (presentation, stories, schedules, location, menus & contacts) ──
    ui: {
      name: "Pizzeria Ragazzi",
      neighborhood: "Plateau",
      description: "A cozy, clean Italian trattoria on Avenue Mohamed V in downtown El Jadida, well-known for artisanal thin-crust pizzas, folded Italian piadinas, classic pasta dishes, and friendly service.",
      customStory: "A trusted downtown staple along Avenue Mohamed V in Plateau, Pizzeria Ragazzi wins loyal regulars for crisp thin-crust pizzas, freshly folded piadinas, and consistent Italian comfort plates.",
      tip: "Try their freshly folded Italian piadinas for a quick, satisfying downtown lunch.",
      badge: "local-favorite",
      bestDishes: ["Pizza Diavola", "Penne al Pesto Genovese", "Italian Piadina with Beef & Mozzarella"],
      pros: ["Crisp thin-crust pizzas and Italian piadinas rare in El Jadida", "Clean, air-conditioned, step-free downtown dining room", "Reliable local delivery and reasonable mid-range pricing"],
      cons: ["Street parking along Avenue Mohamed V can be busy", "No sea view"],
      knowBeforeYouGo: ["Halal-certified Italian menu (uses halal bresaola/charcuterie)", "Step-free entry on Avenue Mohamed V", "Cash and cards accepted"],
      viewType: "city",
      languagesSpoken: ["Arabic", "French", "English"],
      bestTimeToVisit: "19:30 – 21:00 for fresh wood-baked dinner pizzas",
      averageWaitMinutes: 10,
      exactAddressAndCoordinates: {
        address: "Avenue Mohamed V, Plateau, El Jadida 24000",
        lat: 33.2512,
        lng: -8.5065
      },
      googleRating: 4.3,
      googleReviewCount: 392,
      tripadvisorRating: 4.2,
      tripadvisorReviewCount: 85,
      theforkRating: 4.2,
      theforkReviewCount: 30,
      restaurantguruRating: 4.4,
      restaurantguruReviewCount: 360,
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
      seasonalHoursNote: "Open daily 12:00–23:00; busy for takeaway and delivery on weekends.",
      googleMapsUrl: "https://maps.google.com/?q=Pizzeria+Ragazzi+El+Jadida",
      reservationMethod: ["phone", "walk-in"],
      reservationContact: "+212629671991",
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
        tag: "Affordable Italian",
        tagColor: "money",
        tone: "good",
        description: "Reasonable downtown prices (~75–130 MAD per person) clearly printed; cash and card accepted.",
        state: "verified"
      },
      {
        id: "health-safety",
        title: "Health & Safety",
        icon: "droplets",
        tag: "Clean Trattoria",
        tagColor: "water",
        tone: "good",
        description: "Halal-certified kitchen praised for clean prep, fresh dough, and hot oven-baked dishes.",
        state: "verified"
      },
      {
        id: "culinary-authenticity",
        title: "Culinary Authenticity",
        icon: "chef",
        tag: "True Thin-Crust",
        tagColor: "food",
        tone: "good",
        description: "Genuine Italian piadinas and crisp thin-crust pizzas adapted cleanly to halal Moroccan ingredients.",
        state: "verified"
      },
      {
        id: "comfort-environment",
        title: "Comfort & Atmosphere",
        icon: "megaphone",
        tag: "Cozy AC Downtown",
        tagColor: "safety",
        tone: "good",
        description: "Step-free air-conditioned trattoria with small sidewalk terrace; limited street parking outside.",
        state: "verified"
      },
      {
        id: "service-expectations",
        title: "Service Expectations",
        icon: "clock",
        tag: "Prompt Table Crew",
        tagColor: "safety",
        tone: "good",
        description: "Friendly multilingual staff; fast turnaround for dine-in and local delivery.",
        state: "verified"
      }
    ],

    // ── 5. REVIEWS ──
    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: "e-el_jadida-restaurant-l-ocean",
    city: "el_jadida",

    // ── 1. QUIZ (personalization, mood & matching) ──
    quiz: {
      lifestyle: "lean",
      groupTypes: ["solo", "couple", "family", "friends", "kids-friendly"],
      mealTypes: ["breakfast", "brunch", "lunch", "dinner", "late-night"],
      experienceTypes: ["cafes-tea", "casual", "hidden-gem"],
      foodStyles: ["Moroccan", "Mediterranean", "Cafe & Pastry"],
      cuisineTags: ["moroccan-traditional", "cafe-pastry", "international"],
      archetypeAffinity: ["modern-nomad", "quiet-mystic", "budget", "relaxed"],
      vibeTags: ["sunset-view", "relaxed", "step-free", "hidden-gem"],
      crowdLevel: "balanced"
    },

    // ── 2. FILTER (search criteria, dietary rules, logistics & flags) ──
    filter: {
      pricePerPerson: 11,
      isHalal: true,
      halalStatus: "halal-certified",
      isVegetarianFriendly: true,
      servesAlcohol: false,
      alcoholPolicy: "dry",
      wiFi: true,
      airConditioning: false,
      wheelchairAccessible: true,
      hasDelivery: false,
      hasParking: true,
      nearMedina: false,
      nearBeach: true,
      nearCenter: false,
      hasEnglishStaff: true,
      hasFrenchStaff: true,
      ramadanFriendly: "special-ftour",
      closedDays: [],
      seatingTypes: ["terrace", "indoor"],
      paymentMethods: ["cash", "credit_card"],
      tags: ["moroccan", "halal", "dry", "vegetarian", "breakfast", "brunch", "lunch", "dinner", "late-night", "cafes-tea", "cafe-pastry", "tea", "terrace", "sunset-view", "wifi", "beach", "parking", "family-friendly", "step-free", "wheelchair-accessible", "price-mid", "hidden-gem", "ramadan-friendly"],
      isHiddenGem: true,
      isTemporarilyHidden: false,
      verificationStatus: "verified"
    },

    // ── 3. UI (presentation, stories, schedules, location, menus & contacts) ──
    ui: {
      name: "L'Océan Café & Restaurant",
      neighborhood: "Sidi Bouzid",
      description: "A welcoming coastal café-restaurant at 44 Route de Sidi Bouzid with expansive Atlantic ocean views, famed for early-morning Moroccan crepe breakfasts, grilled whiting, and late-night mint tea.",
      customStory: "Perched along the scenic coastal road connecting El Jadida to Sidi Bouzid, L'Océan opens as early as 06:00 for dawn walkers and surfers—serving honey-drizzled crepes, fresh mint tea, and casual grilled fish past midnight.",
      tip: "An ideal early-morning stop at 08:00 for pancakes, mint tea, and peaceful ocean vistas on the way to Sidi Bouzid beach.",
      badge: "hidden-gem",
      bestDishes: ["Fresh Moroccan Crepes & Honey", "Grilled Whiting with Charmoula", "Moroccan Mint Tea Pot"],
      pros: ["Sweeping Atlantic views with super-long hours (06:00–01:00)", "Great budget-friendly breakfast stop on Route de Sidi Bouzid", "Easy roadside parking and step-free terrace"],
      cons: ["Breezy coastal location exposed to Atlantic wind", "Basic cafe-diner dishes later in the day"],
      knowBeforeYouGo: ["Situated at 44 Route de Sidi Bouzid between town and the bay", "Carry cash as backup", "Breezy terrace—bring a sweater in the morning or evening"],
      viewType: "ocean",
      languagesSpoken: ["Arabic", "French", "English"],
      bestTimeToVisit: "07:30 – 09:30 for peaceful morning ocean views and Moroccan breakfast",
      averageWaitMinutes: 5,
      exactAddressAndCoordinates: {
        address: "44 Route de Sidi Bouzid, El Jadida 24000",
        lat: 33.2355,
        lng: -8.5365
      },
      googleRating: 4.3,
      googleReviewCount: 310,
      tripadvisorRating: 4.1,
      tripadvisorReviewCount: 70,
      theforkRating: 4.1,
      theforkReviewCount: 25,
      restaurantguruRating: 4.2,
      restaurantguruReviewCount: 280,
      openTime: "06:00",
      closeTime: "01:00",
      weeklySchedule: [
        { day: "Monday", openTime: "06:00", closeTime: "01:00", isClosed: false },
        { day: "Tuesday", openTime: "06:00", closeTime: "01:00", isClosed: false },
        { day: "Wednesday", openTime: "06:00", closeTime: "01:00", isClosed: false },
        { day: "Thursday", openTime: "06:00", closeTime: "01:00", isClosed: false },
        { day: "Friday", openTime: "06:00", closeTime: "01:00", isClosed: false },
        { day: "Saturday", openTime: "06:00", closeTime: "01:00", isClosed: false },
        { day: "Sunday", openTime: "06:00", closeTime: "01:00", isClosed: false }
      ],
      seasonalHoursNote: "Open daily 06:00–01:00; very popular for evening breeze and coffee in summer.",
      googleMapsUrl: "https://maps.google.com/?q=L+Ocean+Route+Sidi+Bouzid+El+Jadida",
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
        tag: "Affordable Coastal Cafe",
        tagColor: "money",
        tone: "good",
        description: "Budget-to-mid pricing (~40–100 MAD per person; ~25–45 MAD breakfasts); carry cash as backup.",
        state: "verified"
      },
      {
        id: "health-safety",
        title: "Health & Safety",
        icon: "droplets",
        tag: "Simple Fresh Fare",
        tagColor: "water",
        tone: "good",
        description: "Halal-certified roadside cafe serving hot fried/grilled whiting, fresh morning msemen, and boiled mint tea.",
        state: "verified"
      },
      {
        id: "culinary-authenticity",
        title: "Culinary Authenticity",
        icon: "chef",
        tag: "Classic Road-Stop Cafe",
        tagColor: "food",
        tone: "good",
        description: "Great for authentic Moroccan breakfast crepes and afternoon tea; straightforward coastal cafe fare at dinner.",
        state: "verified"
      },
      {
        id: "comfort-environment",
        title: "Comfort & Atmosphere",
        icon: "megaphone",
        tag: "Breezy Roadside Deck",
        tagColor: "safety",
        tone: "good",
        description: "Step-free oceanfront terrace with easy roadside parking; exposed to coastal wind.",
        state: "verified"
      },
      {
        id: "service-expectations",
        title: "Service Expectations",
        icon: "clock",
        tag: "Early-to-Late Hours",
        tagColor: "safety",
        tone: "good",
        description: "Relaxed cafe crew operating from 06:00 dawn until 01:00—no reservations required.",
        state: "verified"
      }
    ],

    // ── 5. REVIEWS ──
    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: "e-el_jadida-la-grillardiere",
    city: "el_jadida",

    // ── 1. QUIZ (personalization, mood & matching) ──
    quiz: {
      lifestyle: "balanced",
      groupTypes: ["family", "friends", "large-groups", "kids-friendly"],
      mealTypes: ["lunch", "dinner", "late-night"],
      experienceTypes: ["casual", "bistro"],
      foodStyles: ["Grill & BBQ", "Moroccan", "International"],
      cuisineTags: ["moroccan-traditional", "international"],
      archetypeAffinity: ["social-collector", "first-timer", "foodie"],
      vibeTags: ["family-friendly", "step-free", "bustling", "local-favorite"],
      crowdLevel: "bustling"
    },

    // ── 2. FILTER (search criteria, dietary rules, logistics & flags) ──
    filter: {
      pricePerPerson: 15,
      isHalal: true,
      halalStatus: "halal-certified",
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
      nearCenter: false,
      hasEnglishStaff: true,
      hasFrenchStaff: true,
      ramadanFriendly: "special-ftour",
      closedDays: [],
      seatingTypes: ["indoor", "terrace", "garden"],
      paymentMethods: ["credit_card", "visa", "mastercard", "cash"],
      tags: ["moroccan", "halal", "dry", "vegetarian", "grill", "steakhouse", "lunch", "dinner", "late-night", "terrace", "wifi", "ac", "delivery", "parking", "family-friendly", "friends", "step-free", "wheelchair-accessible", "price-mid", "local-favorite", "ramadan-friendly"],
      isHiddenGem: false,
      isTemporarilyHidden: false,
      verificationStatus: "verified"
    },

    // ── 3. UI (presentation, stories, schedules, location, menus & contacts) ──
    ui: {
      name: "La Grillardière El Jadida",
      neighborhood: "Cité de l'Air",
      description: "A popular family grill house along Route de Casablanca (Lot Tazi) specializing in charcoal-grilled beef brochettes, gourmet burgers, warm goat-cheese salads, and Moroccan-Mediterranean platters.",
      customStory: "Located in a spacious villa setting along Route de Casablanca near Hôtel Ibis, La Grillardière is El Jadida's trusted suburban family steakhouse for charcoal-grilled meats, burgers, and late-night group dinners.",
      tip: "Great choice when traveling with kids or groups craving charcoal-grilled brochettes, burgers, and warm goat-cheese salads.",
      badge: "local-favorite",
      bestDishes: ["Mixed Meat Grill Brochette Platter", "Gourmet Beef Burger with Wedges", "Chevre Chaud Salad"],
      pros: ["Spacious villa-garden and AC indoor dining ideal for large families", "Consistent charcoal-grilled meats and gourmet burgers", "Easy parking on Route de Casablanca plus Glovo delivery"],
      cons: ["Located along Route de Casablanca rather than the beachfront", "Gets lively and loud during weekend family dinners"],
      knowBeforeYouGo: ["Situated on Route de Casablanca (Lot Tazi, Villa 1)—about 5 minutes from the corniche", "Halal-certified and completely alcohol-free", "Orderable for delivery via Glovo locally"],
      viewType: "garden",
      languagesSpoken: ["Arabic", "French", "English"],
      bestTimeToVisit: "19:30 – 21:00 before peak late-evening family rush",
      averageWaitMinutes: 10,
      exactAddressAndCoordinates: {
        address: "Route de Casablanca, Lot Tazi, Villa 1, El Jadida 24000",
        lat: 33.2455,
        lng: -8.486
      },
      googleRating: 4.2,
      googleReviewCount: 650,
      tripadvisorRating: 4.1,
      tripadvisorReviewCount: 130,
      theforkRating: 4.1,
      theforkReviewCount: 40,
      restaurantguruRating: 4.2,
      restaurantguruReviewCount: 590,
      openTime: "12:00",
      closeTime: "00:00",
      weeklySchedule: [
        { day: "Monday", openTime: "12:00", closeTime: "00:00", isClosed: false },
        { day: "Tuesday", openTime: "12:00", closeTime: "00:00", isClosed: false },
        { day: "Wednesday", openTime: "12:00", closeTime: "00:00", isClosed: false },
        { day: "Thursday", openTime: "12:00", closeTime: "00:00", isClosed: false },
        { day: "Friday", openTime: "12:00", closeTime: "00:00", isClosed: false },
        { day: "Saturday", openTime: "12:00", closeTime: "00:00", isClosed: false },
        { day: "Sunday", openTime: "12:00", closeTime: "00:00", isClosed: false }
      ],
      seasonalHoursNote: "Open daily 12:00–00:00; very popular for family Ftour buffets/platters during Ramadan.",
      googleMapsUrl: "https://maps.google.com/?q=La+Grillardiere+El+Jadida",
      reservationMethod: ["phone", "walk-in"],
      reservationContact: "+212523395253",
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
        tag: "Fair Family Grill",
        tagColor: "money",
        tone: "good",
        description: "Transparent menu pricing (~95–165 MAD per person); Visa, Mastercard, and cash accepted cleanly.",
        state: "verified"
      },
      {
        id: "health-safety",
        title: "Health & Safety",
        icon: "droplets",
        tag: "Halal Certified Grill",
        tagColor: "water",
        tone: "good",
        description: "Clean modern family grill house serving freshly char-grilled meats, burgers, and warm salads.",
        state: "verified"
      },
      {
        id: "culinary-authenticity",
        title: "Culinary Authenticity",
        icon: "chef",
        tag: "Moroccan-French Grill",
        tagColor: "food",
        tone: "good",
        description: "Combines traditional Moroccan charcoal brochettes with French-style burgers, steaks, and salads.",
        state: "verified"
      },
      {
        id: "comfort-environment",
        title: "Comfort & Atmosphere",
        icon: "megaphone",
        tag: "Villa Garden & AC",
        tagColor: "safety",
        tone: "good",
        description: "Step-free accessible villa with air-conditioned dining hall, terrace seating, and easy parking.",
        state: "verified"
      },
      {
        id: "service-expectations",
        title: "Service Expectations",
        icon: "clock",
        tag: "Group-Friendly Crew",
        tagColor: "safety",
        tone: "good",
        description: "Efficient multilingual service even for large family tables; open until midnight.",
        state: "verified"
      }
    ],

    // ── 5. REVIEWS ──
    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: "e-el_jadida-mcdonalds-corniche",
    city: "el_jadida",

    // ── 1. QUIZ (personalization, mood & matching) ──
    quiz: {
      lifestyle: "lean",
      groupTypes: ["family", "friends", "solo", "kids-friendly"],
      mealTypes: ["lunch", "dinner", "late-night", "snack"],
      experienceTypes: ["casual", "street-food"],
      foodStyles: ["International", "Grill & BBQ", "Cafe & Pastry"],
      cuisineTags: ["international"],
      archetypeAffinity: ["social-collector", "modern-nomad", "budget"],
      vibeTags: ["bustling", "step-free", "family-friendly", "local-favorite"],
      crowdLevel: "bustling"
    },

    // ── 2. FILTER (search criteria, dietary rules, logistics & flags) ──
    filter: {
      pricePerPerson: 8,
      isHalal: true,
      halalStatus: "halal-certified",
      isVegetarianFriendly: true,
      servesAlcohol: false,
      alcoholPolicy: "dry",
      wiFi: true,
      airConditioning: true,
      wheelchairAccessible: true,
      hasDelivery: true,
      hasParking: true,
      nearMedina: false,
      nearBeach: true,
      nearCenter: true,
      hasEnglishStaff: true,
      hasFrenchStaff: true,
      ramadanFriendly: "special-ftour",
      closedDays: [],
      seatingTypes: ["indoor", "terrace"],
      paymentMethods: ["cash", "credit_card", "contactless"],
      tags: ["halal", "dry", "vegetarian", "street-food", "breakfast", "lunch", "dinner", "late-night", "snack", "coffee", "terrace", "wifi", "ac", "beach", "delivery", "parking", "family-friendly", "step-free", "wheelchair-accessible", "budget", "price-budget", "ramadan-friendly"],
      isHiddenGem: false,
      isTemporarilyHidden: false,
      verificationStatus: "verified"
    },

    // ── 3. UI (presentation, stories, schedules, location, menus & contacts) ──
    ui: {
      name: "McDonald's Corniche",
      neighborhood: "Plateau",
      description: "Beachside McDonald's on El Jadida's Boulevard de Suez waterfront featuring an ocean-view terrace, McCafé counter, drive-thru, self-order kiosks, and late-night hours until 02:00.",
      customStory: "Occupying a prime beachfront corner along Boulevard de Suez, McDonald's Corniche serves as El Jadida's busiest late-night pit stop, pairing 100% halal-certified Morocco combos with McCafé pastries and sea-breeze terrace tables.",
      tip: "Use the digital self-order kiosks inside to skip counter queues and grab an upstairs or beachfront terrace table.",
      badge: "local-favorite",
      bestDishes: ["Menu Best Of Big Tasty", "Menu Best Of Big Mac", "McFlurry Oreo or KitKat"],
      pros: ["Open late until 02:00 with drive-thru, McCafé, and beach terrace", "100% halal-certified beef and chicken with transparent kiosk pricing", "Step-free access, AC, WiFi, and parking"],
      cons: ["Extremely crowded on summer evenings and weekend nights", "Pricier than local Moroccan street-food sandwiches"],
      knowBeforeYouGo: ["Self-order kiosks accept cards and contactless; cash orders pay at the counter", "Check your takeaway bag before leaving the drive-thru during peak rush", "Completely dry and 100% halal-certified"],
      viewType: "beach",
      languagesSpoken: ["Arabic", "French", "English"],
      bestTimeToVisit: "10:00 – 12:00 for quiet McCafé coffee or after 23:00 for late-night drive-thru",
      averageWaitMinutes: 10,
      exactAddressAndCoordinates: {
        address: "Boulevard de Suez, Front de Mer, Plateau, El Jadida 24000",
        lat: 33.2542,
        lng: -8.5028
      },
      googleRating: 4.1,
      googleReviewCount: 3900,
      tripadvisorRating: 3.9,
      tripadvisorReviewCount: 95,
      theforkRating: 4.0,
      theforkReviewCount: 25,
      restaurantguruRating: 4.1,
      restaurantguruReviewCount: 3900,
      openTime: "08:00",
      closeTime: "02:00",
      weeklySchedule: [
        { day: "Monday", openTime: "08:00", closeTime: "02:00", isClosed: false },
        { day: "Tuesday", openTime: "08:00", closeTime: "02:00", isClosed: false },
        { day: "Wednesday", openTime: "08:00", closeTime: "02:00", isClosed: false },
        { day: "Thursday", openTime: "08:00", closeTime: "02:00", isClosed: false },
        { day: "Friday", openTime: "08:00", closeTime: "02:00", isClosed: false },
        { day: "Saturday", openTime: "08:00", closeTime: "02:00", isClosed: false },
        { day: "Sunday", openTime: "08:00", closeTime: "02:00", isClosed: false }
      ],
      seasonalHoursNote: "Open daily 08:00–02:00; drive-thru often extends later on summer weekends.",
      googleMapsUrl: "https://maps.google.com/?cid=9605142374859605142",
      reservationMethod: ["walk-in"],
      reservationContact: "",
      bookingUrl: "",
      whatsappNumber: "",
      website: "https://mcdonalds.ma",
      instagram: "https://instagram.com/mcdonalds_maroc",
      menu: {
        currency: "MAD",
        lastUpdated: "2026-11-01",
        serviceChargeIncluded: true,
        sections: [
          {
            id: "menus-best-of",
            title: "Best Of™ Meals (Burger + Fries + Drink)",
            description: "Indicative McDonald's Morocco combo pricing in MAD (counter and delivery app rates vary slightly by ~2–5 MAD).",
            items: [
              { id: "mcd-bo-bigtasty", name: "Menu Best Of™ Big Tasty", description: "Grilled 100% halal beef patty, Emmental cheese, lettuce, tomato, onions, and smoky Tasty sauce with medium fries and drink.", price: 83, isSignature: true, dietary: ["halal"] },
              { id: "mcd-bo-bigtastychicken", name: "Menu Best Of™ Big Tasty Chicken", description: "Crispy breaded halal chicken breast with Emmental cheese and smoky Tasty sauce, fries, and drink.", price: 81, dietary: ["halal"] },
              { id: "mcd-bo-mythic", name: "Menu Best Of™ Chicken Mythic®", description: "Crunchy chicken fillet with cheddar, crispy onions, and savory sauce in a toasted bun, served with fries and drink.", price: 81, dietary: ["halal"] },
              { id: "mcd-bo-mccrispy", name: "Menu Best Of™ McCrispy®", description: "Golden crispy chicken breast fillet with lettuce and creamy sauce on a brioche-style bun, plus fries and drink.", price: 73, dietary: ["halal"] },
              { id: "mcd-bo-bigmac", name: "Menu Best Of™ Big Mac®", description: "Double 100% halal beef patties, iconic Big Mac® sauce, lettuce, cheddar, pickles, and onions with fries and drink.", price: 68, isSignature: true, dietary: ["halal"] },
              { id: "mcd-bo-triplecheese", name: "Menu Best Of™ Triple Cheese", description: "Three halal beef patties layered with melted cheddar, pickles, onions, ketchup, and mustard with fries and drink.", price: 68, dietary: ["halal"] },
              { id: "mcd-bo-grandmcwrap", name: "Menu Best Of™ Grand McWrap®", description: "Grilled tortilla wrap with chicken or beef, crisp greens, tomato, and signature sauce, plus fries and drink.", price: 68, dietary: ["halal"], portionNotes: "Choice of Beef Tasty Sauce or Chicken (Honey Mustard / Algerian)" },
              { id: "mcd-bo-mcchicken", name: "Menu Best Of™ McChicken®", description: "Breaded halal chicken patty, shredded lettuce, and classic McChicken® sauce with fries and drink.", price: 66, dietary: ["halal"] },
              { id: "mcd-bo-royalcheese", name: "Menu Best Of™ Royal Cheese", description: "Quarter-pound halal beef patty with double cheddar, pickles, onions, ketchup, and mustard with fries and drink.", price: 65, dietary: ["halal"] },
              { id: "mcd-bo-doublecheese", name: "Menu Best Of™ Double Cheeseburger", description: "Two halal beef patties with double melted cheddar, pickles, and onions, served with fries and drink.", price: 63, dietary: ["halal"] },
              { id: "mcd-bo-filetofish", name: "Menu Best Of™ Filet-O-Fish®", description: "Crispy white fish fillet with cheddar and tartar sauce on a steamed bun, served with fries and drink.", price: 62, dietary: ["halal"] },
              { id: "mcd-bo-nuggets6", name: "Menu Best Of™ Chicken McNuggets® (6 pcs)", description: "Six golden halal chicken breast McNuggets with dipping sauce, medium fries, and drink.", price: 62, dietary: ["halal"] }
            ]
          },
          {
            id: "burgers-wraps",
            title: "Burgers & Wraps (À la Carte)",
            description: "Single halal-certified burgers and wraps available without the combo.",
            items: [
              { id: "mcd-alacarte-bigtasty", name: "Big Tasty", description: "Single Big Tasty beef burger with smoky sauce and Emmental cheese.", price: 71, dietary: ["halal"] },
              { id: "mcd-alacarte-grandwrap", name: "Grand McWrap®", description: "Full-size toasted tortilla wrap with beef or chicken and fresh vegetables.", price: 58, dietary: ["halal"] },
              { id: "mcd-alacarte-bigmac", name: "Big Mac®", description: "Classic double-patty halal Big Mac® burger.", price: 55, isSignature: true, dietary: ["halal"] },
              { id: "mcd-alacarte-mcchicken", name: "McChicken®", description: "Crispy breaded halal chicken burger with lettuce and mayo.", price: 54, dietary: ["halal"] },
              { id: "mcd-alacarte-royalcheese", name: "Royal Cheese", description: "Single halal beef patty with double cheddar cheese.", price: 53, dietary: ["halal"] },
              { id: "mcd-alacarte-doublecheese", name: "Double Cheeseburger", description: "Two halal beef patties and two slices of melted cheddar.", price: 50, dietary: ["halal"] },
              { id: "mcd-alacarte-ptitwrap", name: "P'tit Wrap", description: "Snack-sized chicken wrap with honey mustard sauce and lettuce.", price: 30, dietary: ["halal"] },
              { id: "mcd-alacarte-chickenburger", name: "Chickenburger", description: "Classic value crispy chicken sandwich.", price: 23, dietary: ["halal"] },
              { id: "mcd-alacarte-cheeseburger", name: "Cheeseburger", description: "Halal beef patty with cheddar, pickles, ketchup, and mustard.", price: 22, dietary: ["halal"] },
              { id: "mcd-alacarte-hamburger", name: "Hamburger", description: "Classic single halal beef patty burger.", price: 19, dietary: ["halal"] }
            ]
          },
          {
            id: "nuggets-sides-kids",
            title: "McNuggets®, Fries & Happy Meal®",
            description: "Crispy chicken bites, share boxes, fries, and kids meals.",
            items: [
              { id: "mcd-side-chickenbox21", name: "Chicken Box (21 pcs)", description: "Large sharing box of crispy halal chicken pieces and nuggets.", price: 116, dietary: ["halal"] },
              { id: "mcd-side-nuggets9", name: "Chicken McNuggets® (9 pcs)", description: "Nine halal chicken McNuggets served with two dipping sauces.", price: 57, dietary: ["halal"] },
              { id: "mcd-side-nuggets6", name: "Chicken McNuggets® (6 pcs)", description: "Six halal chicken McNuggets served with dipping sauce.", price: 49, dietary: ["halal"] },
              { id: "mcd-side-nuggets4", name: "Chicken McNuggets® (4 pcs)", description: "Four halal chicken McNuggets served with dipping sauce.", price: 35, dietary: ["halal"] },
              { id: "mcd-kids-happymeal", name: "Happy Meal®", description: "Kids meal with choice of burger or 4 McNuggets, small fries or fruit, drink, and toy.", price: 36, dietary: ["halal"] },
              { id: "mcd-side-mcflavorfries", name: "McFlavor Fries", description: "Loaded fries topped with melted cheddar and crispy onions or Algerian sauce.", price: 27, dietary: ["halal", "vegetarian"] },
              { id: "mcd-side-mediumfries", name: "Medium Fries / Crinkle Fries", description: "Medium portion of golden salted fries or crinkle-cut potatoes.", price: 20, dietary: ["halal", "vegan", "vegetarian"] },
              { id: "mcd-side-smallfries", name: "Small Fries", description: "Classic small golden French fries.", price: 16, dietary: ["halal", "vegan", "vegetarian"] }
            ]
          },
          {
            id: "desserts-drinks",
            title: "McFlurry®, Drinks & Cold Treats",
            description: "Soft-serve ice cream cups and chilled soft drinks.",
            items: [
              { id: "mcd-dessert-mcflurry-special", name: "Golden / Special Edition McFlurry®", description: "Creamy vanilla soft serve swirled with seasonal toppings.", price: 32, dietary: ["halal", "vegetarian"] },
              { id: "mcd-dessert-mcflurry", name: "McFlurry® (Oreo, KitKat, or M&M's)", description: "Vanilla soft-serve ice cream blended with classic chocolate or cookie mix-ins.", price: 30, isSignature: true, dietary: ["halal", "vegetarian"] },
              { id: "mcd-drink-mcfizz", name: "McFizz®", description: "Sparkling fruit refresher available in Passion Fruit or Mojito flavor.", price: 22, dietary: ["halal", "vegan", "vegetarian"] },
              { id: "mcd-drink-hawaii", name: "Small Hawaii™", description: "Iconic Moroccan tropical soda served ice-cold.", price: 18, dietary: ["halal", "vegan", "vegetarian"] },
              { id: "mcd-drink-soda", name: "Small Coca-Cola® / Zero / Fanta / Sprite", description: "Chilled 25cl fountain soft drink.", price: 16, dietary: ["halal", "vegan", "vegetarian"] }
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
        tag: "Fixed Digital Kiosk Pricing",
        tagColor: "money",
        tone: "good",
        description: "Transparent menu-board and digital kiosk pricing in MAD (Best Of combos ~62–83 MAD); card and contactless accepted.",
        state: "verified"
      },
      {
        id: "health-safety",
        title: "Health & Safety",
        icon: "droplets",
        tag: "Standardized, Busy Cleanups",
        tagColor: "water",
        tone: "caution",
        description: "Global chain food-safety standards, though high corniche foot traffic during peak evenings can temporarily strain table and restroom upkeep.",
        state: "verified"
      },
      {
        id: "culinary-authenticity",
        title: "Culinary Authenticity",
        icon: "chef",
        tag: "100% Halal Certified Chain",
        tagColor: "food",
        tone: "good",
        description: "All beef and chicken served at McDonald's Morocco is 100% halal-certified; international fast-food menu rather than Moroccan dishes, completely dry.",
        state: "verified"
      },
      {
        id: "comfort-environment",
        title: "Comfort & Atmosphere",
        icon: "megaphone",
        tag: "Bustling Beachside Terrace",
        tagColor: "safety",
        tone: "caution",
        description: "Air-conditioned dining room, drive-thru, and waterfront terrace; expect lively crowds on sunny weekends and summer evenings.",
        state: "verified"
      },
      {
        id: "service-expectations",
        title: "Service Expectations",
        icon: "clock",
        tag: "Kiosks Speed Up Ordering",
        tagColor: "safety",
        tone: "good",
        description: "Self-order touchscreen kiosks streamline queues; peak-hour waits and occasional takeaway bag mix-ups can occur during rush periods.",
        state: "verified"
      }
    ],

    // ── 5. REVIEWS ──
    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: "e-el_jadida-kfc-sela-park",
    city: "el_jadida",

    // ── 1. QUIZ (personalization, mood & matching) ──
    quiz: {
      lifestyle: "lean",
      groupTypes: ["family", "friends", "solo", "kids-friendly"],
      mealTypes: ["lunch", "dinner", "snack"],
      experienceTypes: ["casual", "street-food"],
      foodStyles: ["International", "Grill & BBQ"],
      cuisineTags: ["international"],
      archetypeAffinity: ["social-collector", "modern-nomad", "budget"],
      vibeTags: ["bustling", "step-free", "family-friendly"],
      crowdLevel: "bustling"
    },

    // ── 2. FILTER (search criteria, dietary rules, logistics & flags) ──
    filter: {
      pricePerPerson: 7,
      isHalal: true,
      halalStatus: "halal-certified",
      isVegetarianFriendly: false,
      servesAlcohol: false,
      alcoholPolicy: "dry",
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
      ramadanFriendly: "special-ftour",
      closedDays: [],
      seatingTypes: ["indoor", "terrace"],
      paymentMethods: ["cash", "credit_card", "contactless"],
      tags: ["halal", "dry", "street-food", "lunch", "dinner", "snack", "terrace", "wifi", "ac", "delivery", "parking", "family-friendly", "step-free", "wheelchair-accessible", "budget", "price-budget", "ramadan-friendly"],
      isHiddenGem: false,
      isTemporarilyHidden: false,
      verificationStatus: "verified"
    },

    // ── 3. UI (presentation, stories, schedules, location, menus & contacts) ──
    ui: {
      name: "KFC Sela Park",
      neighborhood: "Cité de l'Air",
      description: "Modern KFC branch inside the Sela Park shopping retail park along Route de Casablanca, serving halal crispy fried chicken buckets, spicy Zinger burgers, and family meal boxes.",
      customStory: "Anchored inside El Jadida's open-air Sela Park retail center alongside Carrefour Market, KFC Sela Park is a convenient family pit stop when driving in from Casablanca or Mazagan.",
      tip: "Check your takeaway bucket before departing Sela Park; order spicy Zinger combos via delivery apps during peak weekend evenings.",
      badge: "local-favorite",
      bestDishes: ["Spicy Zinger Box", "Crispy Chicken Bucket", "Twister Wrap"],
      pros: ["100% halal-certified crispy chicken with large retail-park parking", "Step-free, air-conditioned interior with WiFi and contactless pay", "Convenient delivery across El Jadida"],
      cons: ["Mixed traveler reviews on counter wait times and order accuracy", "Located out in Sela Park retail zone away from beach/medina"],
      knowBeforeYouGo: ["Situated inside Sela Park commercial park on Route de Casablanca", "Few vegetarian choices beyond fries and coleslaw", "Double-check takeaway orders during weekend rush"],
      viewType: "street",
      languagesSpoken: ["Arabic", "French", "English"],
      bestTimeToVisit: "14:30 – 17:30 for quieter afternoon retail-park stops",
      averageWaitMinutes: 15,
      exactAddressAndCoordinates: {
        address: "Sela Park El Jadida, Route de Casablanca, Cité de l'Air, El Jadida 24000",
        lat: 33.2425,
        lng: -8.4795
      },
      googleRating: 3.9,
      googleReviewCount: 1300,
      tripadvisorRating: 3.7,
      tripadvisorReviewCount: 45,
      theforkRating: 3.8,
      theforkReviewCount: 15,
      restaurantguruRating: 3.9,
      restaurantguruReviewCount: 1300,
      openTime: "11:00",
      closeTime: "23:30",
      weeklySchedule: [
        { day: "Monday", openTime: "11:00", closeTime: "23:30", isClosed: false },
        { day: "Tuesday", openTime: "11:00", closeTime: "23:30", isClosed: false },
        { day: "Wednesday", openTime: "11:00", closeTime: "23:30", isClosed: false },
        { day: "Thursday", openTime: "11:00", closeTime: "23:30", isClosed: false },
        { day: "Friday", openTime: "11:00", closeTime: "23:30", isClosed: false },
        { day: "Saturday", openTime: "11:00", closeTime: "23:30", isClosed: false },
        { day: "Sunday", openTime: "11:00", closeTime: "23:30", isClosed: false }
      ],
      seasonalHoursNote: "Open daily 11:00–23:30 inside Sela Park retail center.",
      googleMapsUrl: "https://maps.google.com/?cid=1716253485961716253",
      reservationMethod: ["walk-in"],
      reservationContact: "",
      bookingUrl: "",
      whatsappNumber: "",
      website: "https://kfc.ma",
      instagram: "https://instagram.com/kfc_maroc",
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
        tag: "Fixed Chain Pricing",
        tagColor: "money",
        tone: "good",
        description: "Posted combo pricing (~55–85 MAD per person, sharing buckets higher); accepts cash, card, and contactless.",
        state: "verified"
      },
      {
        id: "health-safety",
        title: "Health & Safety",
        icon: "droplets",
        tag: "Standardized Chain",
        tagColor: "water",
        tone: "good",
        description: "Standardized halal-certified franchise kitchen cooked hot to temperature, though dining room tidiness dips at rush hour.",
        state: "verified"
      },
      {
        id: "culinary-authenticity",
        title: "Culinary Authenticity",
        icon: "chef",
        tag: "100% Halal Fast Food",
        tagColor: "food",
        tone: "good",
        description: "International fried-chicken franchise with halal-certified poultry; no local Moroccan dishes.",
        state: "verified"
      },
      {
        id: "comfort-environment",
        title: "Comfort & Atmosphere",
        icon: "megaphone",
        tag: "Retail Park Setting",
        tagColor: "safety",
        tone: "good",
        description: "Step-free, air-conditioned commercial park unit with abundant free parking right outside.",
        state: "verified"
      },
      {
        id: "service-expectations",
        title: "Service Expectations",
        icon: "clock",
        tag: "Check Takeaway Bags",
        tagColor: "safety",
        tone: "caution",
        description: "Reviews note occasional slow counter service and missing sauces/sides on busy weekend takeaways.",
        state: "verified"
      }
    ],

    // ── 5. REVIEWS ──
    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: "e-el_jadida-burger-king-sela-park",
    city: "el_jadida",

    // ── 1. QUIZ (personalization, mood & matching) ──
    quiz: {
      lifestyle: "lean",
      groupTypes: ["family", "friends", "kids-friendly"],
      mealTypes: ["lunch", "dinner", "late-night", "snack"],
      experienceTypes: ["casual", "street-food"],
      foodStyles: ["International", "Grill & BBQ"],
      cuisineTags: ["international"],
      archetypeAffinity: ["social-collector", "modern-nomad", "budget"],
      vibeTags: ["bustling", "step-free", "family-friendly"],
      crowdLevel: "bustling"
    },

    // ── 2. FILTER (search criteria, dietary rules, logistics & flags) ──
    filter: {
      pricePerPerson: 8,
      isHalal: true,
      halalStatus: "halal-certified",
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
      nearCenter: false,
      hasEnglishStaff: true,
      hasFrenchStaff: true,
      ramadanFriendly: "special-ftour",
      closedDays: [],
      seatingTypes: ["indoor", "terrace"],
      paymentMethods: ["cash", "credit_card", "contactless"],
      tags: ["halal", "dry", "vegetarian", "street-food", "lunch", "dinner", "late-night", "snack", "terrace", "wifi", "ac", "delivery", "parking", "family-friendly", "step-free", "wheelchair-accessible", "budget", "price-budget", "ramadan-friendly"],
      isHiddenGem: false,
      isTemporarilyHidden: false,
      verificationStatus: "verified"
    },

    // ── 3. UI (presentation, stories, schedules, location, menus & contacts) ──
    ui: {
      name: "Burger King Sela Park",
      neighborhood: "Cité de l'Air",
      description: "Flame-broiled halal burgers and drive-thru convenience at El Jadida's Sela Park commercial complex, serving Whoppers, Steakhouse burgers, King fries, and sundaes until midnight.",
      customStory: "Sitting alongside KFC inside the Sela Park shopping park on Route de Casablanca, Burger King brings flame-grilled halal Whoppers and a convenient car drive-thru to El Jadida's eastern retail corridor.",
      tip: "Convenient highway-edge drive-thru stop when driving between Casablanca, Azemmour, and El Jadida.",
      badge: "local-favorite",
      bestDishes: ["Whopper Meal", "Steakhouse Burger", "Oreo Shake & Sundae"],
      pros: ["Convenient drive-thru and ample free Sela Park parking", "Flame-grilled 100% halal beef burgers open until midnight", "Step-free, air-conditioned dining with WiFi and card/contactless pay"],
      cons: ["Located in Sela Park commercial center away from beaches and medina", "Peak dinner queues can slow drive-thru"],
      knowBeforeYouGo: ["Situated at Sela Park on Route de Casablanca", "Halal-certified and completely dry", "Local delivery available via major Moroccan food apps"],
      viewType: "street",
      languagesSpoken: ["Arabic", "French", "English"],
      bestTimeToVisit: "15:00 – 18:00 for fast drive-thru or quiet retail-park stop",
      averageWaitMinutes: 10,
      exactAddressAndCoordinates: {
        address: "Sela Park El Jadida, Route de Casablanca, Cité de l'Air, El Jadida 24000",
        lat: 33.2425,
        lng: -8.4795
      },
      googleRating: 4.0,
      googleReviewCount: 1550,
      tripadvisorRating: 3.9,
      tripadvisorReviewCount: 55,
      theforkRating: 3.9,
      theforkReviewCount: 20,
      restaurantguruRating: 4.0,
      restaurantguruReviewCount: 1550,
      openTime: "11:00",
      closeTime: "00:00",
      weeklySchedule: [
        { day: "Monday", openTime: "11:00", closeTime: "00:00", isClosed: false },
        { day: "Tuesday", openTime: "11:00", closeTime: "00:00", isClosed: false },
        { day: "Wednesday", openTime: "11:00", closeTime: "00:00", isClosed: false },
        { day: "Thursday", openTime: "11:00", closeTime: "00:00", isClosed: false },
        { day: "Friday", openTime: "11:00", closeTime: "00:00", isClosed: false },
        { day: "Saturday", openTime: "11:00", closeTime: "00:00", isClosed: false },
        { day: "Sunday", openTime: "11:00", closeTime: "00:00", isClosed: false }
      ],
      seasonalHoursNote: "Open daily 11:00–00:00 inside Sela Park retail center.",
      googleMapsUrl: "https://maps.google.com/?cid=2827364596072827364",
      reservationMethod: ["phone", "walk-in"],
      reservationContact: "+212523801818",
      bookingUrl: "",
      whatsappNumber: "",
      website: "https://burgerking.ma",
      instagram: "https://instagram.com/burgerkingmaroc",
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
        tag: "Fixed Chain Pricing",
        tagColor: "money",
        tone: "good",
        description: "Posted combo pricing (~60–88 MAD per meal); cash, credit cards, and contactless accepted.",
        state: "verified"
      },
      {
        id: "health-safety",
        title: "Health & Safety",
        icon: "droplets",
        tag: "Standardized Chain",
        tagColor: "water",
        tone: "good",
        description: "Consistent international burger-chain hygiene standards and halal-certified grilled patties.",
        state: "verified"
      },
      {
        id: "culinary-authenticity",
        title: "Culinary Authenticity",
        icon: "chef",
        tag: "100% Halal Fast Food",
        tagColor: "food",
        tone: "good",
        description: "International flame-broiled fast food—go for standardized Whoppers rather than local flavors.",
        state: "verified"
      },
      {
        id: "comfort-environment",
        title: "Comfort & Atmosphere",
        icon: "megaphone",
        tag: "Drive-Thru & AC Mall",
        tagColor: "safety",
        tone: "good",
        description: "Step-free, air-conditioned retail-park dining hall with drive-thru lane and abundant free parking.",
        state: "verified"
      },
      {
        id: "service-expectations",
        title: "Service Expectations",
        icon: "clock",
        tag: "Moderate Rush Queues",
        tagColor: "safety",
        tone: "good",
        description: "Usually brisk counter and drive-thru pace; double-check custom burger orders during Friday/Saturday evenings.",
        state: "verified"
      }
    ],

    // ── 5. REVIEWS ──
    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: "e-el_jadida-pizza-hut-centre-ville",
    city: "el_jadida",

    // ── 1. QUIZ (personalization, mood & matching) ──
    quiz: {
      lifestyle: "lean",
      groupTypes: ["family", "friends", "kids-friendly"],
      mealTypes: ["lunch", "dinner"],
      experienceTypes: ["casual"],
      foodStyles: ["Italian", "International"],
      cuisineTags: ["international"],
      archetypeAffinity: ["social-collector", "budget", "first-timer"],
      vibeTags: ["family-friendly", "step-free", "relaxed"],
      crowdLevel: "balanced"
    },

    // ── 2. FILTER (search criteria, dietary rules, logistics & flags) ──
    filter: {
      pricePerPerson: 8,
      isHalal: true,
      halalStatus: "halal-certified",
      isVegetarianFriendly: true,
      servesAlcohol: false,
      alcoholPolicy: "dry",
      wiFi: true,
      airConditioning: true,
      wheelchairAccessible: true,
      hasDelivery: true,
      hasParking: false,
      nearMedina: true,
      nearBeach: true,
      nearCenter: true,
      hasEnglishStaff: true,
      hasFrenchStaff: true,
      ramadanFriendly: "special-ftour",
      closedDays: [],
      seatingTypes: ["indoor", "terrace"],
      paymentMethods: ["cash", "credit_card", "contactless"],
      tags: ["halal", "dry", "vegetarian", "lunch", "dinner", "terrace", "wifi", "ac", "medina", "beach", "delivery", "family-friendly", "step-free", "wheelchair-accessible", "budget", "price-budget", "ramadan-friendly"],
      isHiddenGem: false,
      isTemporarilyHidden: false,
      verificationStatus: "verified"
    },

    // ── 3. UI (presentation, stories, schedules, location, menus & contacts) ──
    ui: {
      name: "Pizza Hut Centre Ville",
      neighborhood: "Plateau",
      description: "Centrally positioned Pizza Hut along Boulevard de Suez in downtown El Jadida serving thick pan pizzas, garlic bread, and quick family takeout or delivery.",
      customStory: "Steps from Place Mohammed V and the central beach boulevard in Plateau, Pizza Hut Centre Ville provides familiar pan pizzas, cheesy crusts, and reliable delivery for families staying downtown.",
      tip: "Watch for weekday lunch box deals or order delivery directly via Pizza Hut Morocco when staying in central hotels.",
      badge: "local-favorite",
      bestDishes: ["Supreme Pan Pizza", "Cheesy Crust Margherita", "Garlic Bread with Cheese"],
      pros: ["Central walkable location near downtown hotels and the beach", "100% halal-certified pan pizzas with fast local delivery", "Step-free, air-conditioned interior with contactless pay"],
      cons: ["Mixed ratings compared to independent artisan pizzerias like Puccini or Ragazzi", "Limited parking directly on Boulevard de Suez"],
      knowBeforeYouGo: ["Halal-certified pepperoni and beef toppings", "For authentic wood-fired thin-crust pizza nearby, compare with Puccini or Ragazzi", "Cards, cash, and online app orders accepted"],
      viewType: "city",
      languagesSpoken: ["Arabic", "French", "English"],
      bestTimeToVisit: "13:00 – 15:00 for quiet weekday lunch deals",
      averageWaitMinutes: 15,
      exactAddressAndCoordinates: {
        address: "Boulevard de Suez, Centre-Ville, Plateau, El Jadida 24000",
        lat: 33.253,
        lng: -8.5035
      },
      googleRating: 3.8,
      googleReviewCount: 1150,
      tripadvisorRating: 3.7,
      tripadvisorReviewCount: 65,
      theforkRating: 3.8,
      theforkReviewCount: 20,
      restaurantguruRating: 3.8,
      restaurantguruReviewCount: 1150,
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
      seasonalHoursNote: "Open daily 11:30–23:30; busy for Ramadan Ftour boxes and weekend deliveries.",
      googleMapsUrl: "https://maps.google.com/?cid=3938475607183938475",
      reservationMethod: ["online", "walk-in"],
      reservationContact: "",
      bookingUrl: "https://pizzahut.ma",
      whatsappNumber: "",
      website: "https://pizzahut.ma",
      instagram: "https://instagram.com/pizzahut_maroc",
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
        tag: "Fixed Chain Deals",
        tagColor: "money",
        tone: "good",
        description: "Transparent franchise menu (~55–90 MAD per person; sharing combos available); cash, card, and contactless accepted.",
        state: "verified"
      },
      {
        id: "health-safety",
        title: "Health & Safety",
        icon: "droplets",
        tag: "Standardized Franchise",
        tagColor: "water",
        tone: "good",
        description: "Standardized halal-certified pizza oven chain with consistent food-safety procedures.",
        state: "verified"
      },
      {
        id: "culinary-authenticity",
        title: "Culinary Authenticity",
        icon: "chef",
        tag: "American Pan Pizza",
        tagColor: "food",
        tone: "caution",
        description: "Thick-crust American-style halal chain pizza—choose Puccini or Ragazzi nearby if seeking authentic Italian pizza.",
        state: "verified"
      },
      {
        id: "comfort-environment",
        title: "Comfort & Atmosphere",
        icon: "megaphone",
        tag: "Central AC & Step-Free",
        tagColor: "safety",
        tone: "good",
        description: "Accessible air-conditioned central dining room; street parking along Boulevard de Suez is tight.",
        state: "verified"
      },
      {
        id: "service-expectations",
        title: "Service Expectations",
        icon: "clock",
        tag: "15–20 Min Bake Wait",
        tagColor: "safety",
        tone: "caution",
        description: "Reviews note occasional slowness during peak weekend dine-in and delivery windows.",
        state: "verified"
      }
    ],

    // ── 5. REVIEWS ──
    reviewsData: { sources: [], reviews: [] }
  }
];