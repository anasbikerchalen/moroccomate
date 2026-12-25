/**
 * =========================================================================
 * MOROCCAN MATE — FOOD (EAT) LISTINGS: TAGHAZOUT
 * =========================================================================
 * MASTER TEMPLATE REFERENCE & ALLOWED ARRAY OPTIONS BIBLE
 * Canonical Bible File: src/listings/eat/template.eat.ts
 *
 * Strictly adheres to the 3-section nested schema (quiz, filter, ui) plus
 * root worries and reviewsData defined in template.eat.ts, with exact
 * neighborhood names from touristic_organization.md:
 *   'Taghazout Village' | 'Taghazout Bay' | 'Anchor Point' | 'Hash Point' | 'Panoramas'
 * =========================================================================
 */

import type { EatListing } from '../types';

export const taghazoutEat: EatListing[] = [
  // ── 1. WORLD OF WAVES ──
  {
    id: 'e-taghazout-1',
    city: 'taghazout',
    quiz: {
      lifestyle: 'balanced',
      groupTypes: ['solo', 'couple', 'family', 'friends', 'kids-friendly'],
      mealTypes: ['breakfast', 'lunch', 'dinner', 'brunch', 'drinks', 'flexible'],
      experienceTypes: ['casual', 'beach-club', 'seafood', 'lounge'],
      foodStyles: ['Mediterranean', 'Seafood', 'Moroccan'],
      cuisineTags: ['seafood', 'international', 'moroccan-traditional'],
      archetypeAffinity: ['modern-nomad', 'sensory-seeker', 'social-collector', 'foodie', 'relaxed', 'first-timer'],
      vibeTags: ['relaxed', 'bustling', 'sunset-view', 'local-favorite'],
      crowdLevel: 'bustling'
    },
    filter: {
      pricePerPerson: 13,
      isHalal: true,
      halalStatus: 'likely-halal-food',
      isVegetarianFriendly: true,
      servesAlcohol: true,
      alcoholPolicy: 'serves-alcohol',
      wiFi: true,
      airConditioning: false,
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
      seatingTypes: ['indoor', 'terrace', 'beachfront'],
      paymentMethods: ['cash', 'credit_card', 'visa', 'mastercard'],
      tags: ['moroccan', 'halal', 'vegetarian', 'alcohol', 'breakfast', 'brunch', 'lunch', 'dinner', 'drinks', 'seafood', 'terrace', 'sunset-view', 'wifi', 'beach', 'parking', 'family-friendly', 'couple', 'friends', 'step-free', 'price-mid', 'local-favorite'],
      isHiddenGem: false,
      isTemporarilyHidden: false,
      verificationStatus: 'verified'
    },
    ui: {
      name: 'World of Waves',
      neighborhood: 'Taghazout Village',
      description: "Beachfront surf house and licensed restaurant directly over Taghazout's central bay, serving Atlantic seafood, Mediterranean bowls, Moroccan breakfast, and cold drinks on an open ocean deck.",
      customStory: "Built against the shoreline rocks in the heart of Taghazout Village, World of Waves anchors the bay's surf-and-dining scene with views across the main break.",
      tip: 'One of the very few central village terraces with a liquor license—arrive by 18:00 for a front-row sunset table.',
      badge: 'local-favorite',
      bestDishes: ['Shrimp Curry', 'Ocean Seafood Pasta', 'Moroccan Shakshuka Breakfast'],
      pros: [
        'Direct oceanfront wooden terrace right above Taghazout main beach.',
        'Licensed bar serving cold beer, Moroccan wines, and sunset drinks.',
        'All-day menu covering surf breakfasts, salads, and seafood mains.'
      ],
      cons: [
        'Terrace tables fill fast before sunset; busy surf crowd at peak hours.',
        'Higher prices than inland village tagine spots.'
      ],
      knowBeforeYouGo: [
        'Walk-ins work for lunch; reserve ahead for sunset terrace tables.',
        'Cards and cash accepted.'
      ],
      viewType: 'beach',
      languagesSpoken: ['Arabic', 'French', 'English'],
      bestTimeToVisit: 'Early evening around 18:00 for ocean sunset',
      averageWaitMinutes: 10,
      exactAddressAndCoordinates: {
        address: 'Villa Tizniti, Front de Mer, Taghazout 80022, Morocco',
        lat: 30.54516,
        lng: -9.70858
      },
      googleRating: 4.4,
      googleReviewCount: 1850,
      tripadvisorRating: 4.4,
      tripadvisorReviewCount: 620,
      theforkRating: 4.4,
      theforkReviewCount: 1850,
      restaurantguruRating: 4.4,
      restaurantguruReviewCount: 1850,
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
      seasonalHoursNote: 'Open daily 08:00–23:00; terrace can get breezy after dark.',
      googleMapsUrl: 'https://maps.google.com/?q=World+of+Waves+Taghazout',
      reservationMethod: ['phone', 'whatsapp', 'website', 'walk-in'],
      reservationContact: '+212 528 200037',
      bookingUrl: 'https://wow-surfhouse.com',
      whatsappNumber: '+212768989558',
      website: 'https://wow-surfhouse.com',
      instagram: 'https://www.instagram.com/worldofwaves_taghazout/',
      menu: {
        currency: 'MAD',
        lastUpdated: '2026-12-25',
        serviceChargeIncluded: true,
        sections: [
          {
            id: 'wow-breakfast',
            title: 'Breakfast Sets & Smoothie Bowls',
            titleEn: 'Breakfast Sets & Smoothie Bowls',
            description: 'Served oceanfront overlooking Taghazout Bay (prices from wow-surfhouse.com).',
            items: [
              { id: 'wow-continental', name: 'Continental Breakfast', nameEn: 'Continental Breakfast', description: 'Hot drink, fresh orange juice, 2 eggs, and 2 toasts with sides.', price: 50, dietary: ['halal', 'vegetarian'] },
              { id: 'wow-moroccan', name: 'Moroccan Breakfast', nameEn: 'Moroccan Breakfast', description: 'Hot drink, fresh orange juice, msemen, batbout, harcha, and bread with spreads.', price: 60, dietary: ['halal', 'vegetarian'] },
              { id: 'wow-beldi', name: 'Beldi Breakfast', nameEn: 'Beldi Breakfast', description: 'Hot drink, fresh orange juice, 2 beghrirs, eggs with khlii, and wholemeal bread.', price: 60, dietary: ['halal'] },
              { id: 'wow-surfers', name: "Surfers' Breakfast", nameEn: "Surfers' Breakfast", description: 'Hot drink, fresh orange juice, homemade muesli with fruits & yogurt, and 2 avocado egg toasts.', price: 70, isSignature: true, dietary: ['halal', 'vegetarian'] },
              { id: 'wow-smoothie-bowl', name: 'Smoothie Bowl (Berry Blast / Choco Loco / Misses Green / Vitamin Sea)', nameEn: 'Signature Smoothie Bowls', description: 'Choice of four chilled fruit and superfood smoothie bowls.', price: 65, isSignature: true, dietary: ['halal', 'vegetarian', 'gluten-free'] }
            ]
          },
          {
            id: 'wow-mains',
            title: 'Mains & Seafood',
            titleEn: 'Mains & Seafood',
            description: 'Atlantic seafood pastas and daily kitchen specials.',
            items: [
              { id: 'wow-seafood-pasta', name: 'Seafood Pasta', nameEn: 'Seafood Tagliatelle', description: 'Tagliatelle pasta with local calamari and shrimp in white cream sauce.', price: 110, isSignature: true, dietary: ['halal'] }
            ]
          },
          {
            id: 'wow-drinks',
            title: 'Hot & Cold Drinks',
            titleEn: 'Hot & Cold Drinks',
            description: 'Coffees, chai lattes, fresh juices, and homemade iced tea.',
            items: [
              { id: 'wow-water-small', name: 'Still Water (0.5l) / Sparkling (0.5l)', nameEn: 'Bottled Water (0.5l)', description: 'Still mineral water (8 MAD) or sparkling water (12 MAD).', price: 8, dietary: ['halal', 'vegan', 'gluten-free', 'dairy-free'] },
              { id: 'wow-mint-tea', name: 'Mint Tea (Small / Big)', nameEn: 'Moroccan Mint Tea', description: 'Fresh mint tea pot — 15 MAD small, 25 MAD large.', price: 15, dietary: ['halal', 'vegan', 'gluten-free', 'dairy-free'] },
              { id: 'wow-espresso', name: 'Espresso / Americano / Nos-Nos', nameEn: 'Espresso, Americano or Nos-Nos', description: 'Classic hot café coffees (alternative milk +10 MAD).', price: 16, dietary: ['halal', 'vegetarian', 'gluten-free'] },
              { id: 'wow-fresh-juice', name: 'Fresh Orange or Lemon Juice', nameEn: 'Fresh Orange or Lemon Juice (0.25l)', description: 'Freshly pressed citrus juice.', price: 20, dietary: ['halal', 'vegan', 'gluten-free', 'dairy-free'] },
              { id: 'wow-iced-tea', name: 'Homemade Ice Tea / Ginger Beer / Virgin Mojito', nameEn: 'House Cold Refreshers (0.3l)', description: 'Refreshing alcohol-free beach drinks.', price: 20, dietary: ['halal', 'vegan', 'gluten-free', 'dairy-free'] },
              { id: 'wow-chai-latte', name: 'Homemade Chai Latte / Spicy Chai', nameEn: 'Homemade Chai Latte', description: 'Warm spiced tea latte prepared in-house.', price: 25, dietary: ['halal', 'vegetarian', 'gluten-free'] }
            ]
          }
        ]
      }
    },
    worries: [
      { id: 'financial-trust', title: 'Financial Trust', icon: 'receipt', tag: 'Printed Menu & Cards', tagColor: 'money', tone: 'good', description: 'Clearly printed prices (~100–190 MAD mains, higher for licensed alcohol) with credit card and cash accepted; no hidden covers.', state: 'verified' },
      { id: 'health-safety', title: 'Health & Safety', icon: 'droplets', tag: 'Boutique Hotel Standards', tagColor: 'water', tone: 'good', description: 'Operates as part of an established boutique surf hotel with sealed water, filtered ice, and reliable daily kitchen turnover.', state: 'verified' },
      { id: 'culinary-authenticity', title: 'Culinary Authenticity', icon: 'chef', tag: 'Surf-Fusion Kitchen', tagColor: 'food', tone: 'good', description: 'Focuses on international surf comfort food, Atlantic seafood pastas, curries, and shakshuka rather than deep traditional home tagines.', state: 'verified' },
      { id: 'comfort-environment', title: 'Comfort & Atmosphere', icon: 'megaphone', tag: 'Breezy Seafront Deck', tagColor: 'safety', tone: 'good', description: 'Relaxed zero-tout surf house terrace over the bay; ocean wind and evening chatter keep energy lively.', state: 'verified' },
      { id: 'service-expectations', title: 'Service Expectations', icon: 'clock', tag: 'Busy Sunset Service', tagColor: 'alert', tone: 'caution', description: 'Friendly multilingual staff, though drink and kitchen waits lengthen noticeably during the 18:00–20:30 sunset rush.', state: 'verified' }
    ],
    reviewsData: {
      sources: [
        { source: 'Google Maps', rating: 4.3, maxRating: 5 }
      ],
      reviews: [
        {
          id: 'wow-rev-1',
          author: 'Google Maps Guest',
          gender: 'other',
          postedDate: '2026-09-20',
          source: 'Google Maps',
          rating: 5,
          sentiment: 'good',
          tags: ['Sunset View', 'Fresh Food', 'Service'],
          text: "Everything tasted fresh, the drinks were always cold and arrived quickly. Fantastic food, brilliant sunset views and an amazing team."
        },
        {
          id: 'wow-rev-2',
          author: 'Wanderlog Traveler',
          gender: 'other',
          postedDate: '2026-08-25',
          source: 'Wanderlog',
          rating: 4,
          sentiment: 'good',
          tags: ['Wi-Fi', 'Ocean View', 'Alcohol'],
          text: "This restaurant was my go-to for a lot of my time there, with an incredible view, a place to work with strong wifi, and a pretty good menu. They also sell alcohol here."
        },
        {
          id: 'wow-rev-3',
          author: 'Google Maps Guest',
          gender: 'other',
          postedDate: '2026-10-08',
          source: 'Google Maps',
          rating: 4,
          sentiment: 'neutral',
          tags: ['Pricing', 'Peak Hours', 'View'],
          text: "Slightly more expensive with longer waits at sunset, but for the ocean views a very good price."
        }
      ]
    }
  },

  // ── 2. TEAPOT CAFE ──
  {
    id: 'e-taghazout-2',
    city: 'taghazout',
    quiz: {
      lifestyle: 'lean',
      groupTypes: ['solo', 'couple', 'friends'],
      mealTypes: ['breakfast', 'brunch', 'lunch', 'afternoon-tea', 'flexible'],
      experienceTypes: ['cafes-tea', 'casual', 'bakery'],
      foodStyles: ['Cafe & Pastry', 'Mediterranean', 'Vegetarian/Vegan'],
      cuisineTags: ['cafe-pastry', 'international'],
      archetypeAffinity: ['modern-nomad', 'nomad', 'budget', 'relaxed', 'foodie'],
      vibeTags: ['relaxed', 'quiet', 'local-favorite'],
      crowdLevel: 'bustling'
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
      wheelchairAccessible: false,
      hasDelivery: false,
      hasParking: false,
      nearMedina: false,
      nearBeach: true,
      nearCenter: true,
      hasEnglishStaff: true,
      hasFrenchStaff: true,
      ramadanFriendly: 'special-ftour',
      closedDays: ['sunday'],
      seatingTypes: ['indoor', 'street-side'],
      paymentMethods: ['cash'],
      tags: ['halal', 'vegetarian', 'vegan', 'dry', 'breakfast', 'brunch', 'lunch', 'afternoon-tea', 'cafes-tea', 'cafe-pastry', 'coffee', 'tea', 'juice', 'wifi', 'beach', 'budget', 'price-budget', 'local-favorite'],
      isHiddenGem: false,
      isTemporarilyHidden: false,
      verificationStatus: 'verified'
    },
    ui: {
      name: 'Teapot Cafe',
      neighborhood: 'Taghazout Village',
      description: 'Daytime specialty coffee shop and coworking loft in central Taghazout serving sourdough toast, poached eggs, smoothie bowls, banana bread, and specialty espresso.',
      customStory: "Built for Taghazout's international surf and remote-work community, Teapot Cafe combines calm wooden workspaces upstairs with wholesome brunch plates.",
      tip: 'Closed on Sundays; head upstairs before 10:00 for the brightest coworking tables and outlets.',
      badge: 'local-favorite',
      bestDishes: ['Avocado Poached Eggs on Toast', 'Açai Power Bowl', 'Iced Almond Latte'],
      pros: [
        'Reliable Wi-Fi and laptop-friendly upper floor with outlets.',
        'Wholesome sourdough brunches, plant milks, and specialty coffee.',
        'Warm English-speaking baristas and zero sales pressure.'
      ],
      cons: [
        'Cash only—no credit card terminal.',
        'Closed Sundays; main kitchen/brunch focus runs morning through mid-afternoon.'
      ],
      knowBeforeYouGo: [
        'Closed every Sunday.',
        'Bring cash in Moroccan Dirhams before ordering.'
      ],
      viewType: 'street',
      languagesSpoken: ['Arabic', 'French', 'English'],
      bestTimeToVisit: 'Morning 08:30–10:30 for fresh pastries and desk seating',
      averageWaitMinutes: 10,
      exactAddressAndCoordinates: {
        address: "Route d'Essaouira, Centre Taghazout 80022, Morocco",
        lat: 30.54482,
        lng: -9.70775
      },
      googleRating: 4.5,
      googleReviewCount: 920,
      tripadvisorRating: 4.5,
      tripadvisorReviewCount: 280,
      theforkRating: 4.5,
      theforkReviewCount: 920,
      restaurantguruRating: 4.5,
      restaurantguruReviewCount: 920,
      openTime: '08:30',
      closeTime: '22:00',
      weeklySchedule: [
        { day: 'Monday', openTime: '08:30', closeTime: '22:00', isClosed: false },
        { day: 'Tuesday', openTime: '08:30', closeTime: '22:00', isClosed: false },
        { day: 'Wednesday', openTime: '08:30', closeTime: '22:00', isClosed: false },
        { day: 'Thursday', openTime: '08:30', closeTime: '22:00', isClosed: false },
        { day: 'Friday', openTime: '08:30', closeTime: '22:00', isClosed: false },
        { day: 'Saturday', openTime: '08:30', closeTime: '22:00', isClosed: false },
        { day: 'Sunday', openTime: '00:00', closeTime: '00:00', isClosed: true }
      ],
      seasonalHoursNote: 'Closed Sunday; daytime kitchen and coworking hub peak between 09:00 and 16:30.',
      googleMapsUrl: 'https://maps.google.com/?q=Teapot+Cafe+Taghazout',
      reservationMethod: ['phone', 'whatsapp', 'walk-in'],
      reservationContact: '+212 668 437291',
      bookingUrl: '',
      whatsappNumber: '+212668437291',
      website: 'https://teapot.cafe',
      instagram: 'https://www.instagram.com/teapotcafe_taghazout/',
      menu: { currency: 'MAD', lastUpdated: '2026-12-12', serviceChargeIncluded: true, sections: [] }
    },
    worries: [
      { id: 'financial-trust', title: 'Financial Trust', icon: 'receipt', tag: 'Cash Only, Clear Board', tagColor: 'money', tone: 'good', description: 'Posted blackboard cafe prices (~60–110 MAD for brunch and coffee); strictly cash only.', state: 'verified' },
      { id: 'health-safety', title: 'Health & Safety', icon: 'droplets', tag: 'Filtered Prep Water', tagColor: 'water', tone: 'good', description: 'Western-style cafe kitchen using filtered water for espresso, cold smoothies, and washed fruit bowls.', state: 'verified' },
      { id: 'culinary-authenticity', title: 'Culinary Authenticity', icon: 'chef', tag: 'Modern Brunch Cafe', tagColor: 'food', tone: 'good', description: 'International smoothie bowls, sourdough toasts, and specialty coffee crafted in-house rather than traditional Moroccan cuisine.', state: 'verified' },
      { id: 'comfort-environment', title: 'Comfort & Atmosphere', icon: 'megaphone', tag: 'Calm Coworking Loft', tagColor: 'safety', tone: 'good', description: 'Bright upstairs loft popular with remote workers; zero street touts, though stair access is not step-free.', state: 'verified' },
      { id: 'service-expectations', title: 'Service Expectations', icon: 'clock', tag: 'Friendly Counter Pace', tagColor: 'safety', tone: 'good', description: 'Welcoming baristas comfortable with guests working on laptops during mid-morning.', state: 'verified' }
    ],
    reviewsData: { sources: [], reviews: [] }
  },

  // ── 3. CHEZ TITRITE ──
  {
    id: 'e-taghazout-3',
    city: 'taghazout',
    quiz: {
      lifestyle: 'lean',
      groupTypes: ['solo', 'couple', 'family', 'friends', 'kids-friendly'],
      mealTypes: ['lunch', 'dinner'],
      experienceTypes: ['casual', 'traditional', 'hidden-gem'],
      foodStyles: ['Moroccan', 'Mediterranean', 'International'],
      cuisineTags: ['moroccan-traditional', 'international'],
      archetypeAffinity: ['foodie', 'budget', 'culture', 'sensory-seeker', 'first-timer'],
      vibeTags: ['authentic', 'hidden-gem', 'local-favorite', 'intimate'],
      crowdLevel: 'balanced'
    },
    filter: {
      pricePerPerson: 7.5,
      isHalal: true,
      halalStatus: 'halal-certified',
      isVegetarianFriendly: true,
      servesAlcohol: false,
      alcoholPolicy: 'dry',
      wiFi: false,
      airConditioning: false,
      wheelchairAccessible: false,
      hasDelivery: true,
      hasParking: false,
      nearMedina: false,
      nearBeach: true,
      nearCenter: true,
      hasEnglishStaff: true,
      hasFrenchStaff: true,
      ramadanFriendly: 'special-ftour',
      closedDays: ['sunday'],
      seatingTypes: ['indoor'],
      paymentMethods: ['cash'],
      tags: ['moroccan', 'halal', 'vegetarian', 'dry', 'lunch', 'dinner', 'traditional', 'delivery', 'family-friendly', 'budget', 'price-budget', 'hidden-gem', 'local-favorite', 'authentic'],
      isHiddenGem: true,
      isTemporarilyHidden: false,
      verificationStatus: 'verified'
    },
    ui: {
      name: 'Chez Titrite',
      neighborhood: 'Taghazout Village',
      description: 'Acclaimed family-run neighborhood kitchen led by a local Moroccan female chef, prized for slow-cooked Berber tagines, burgers, and homestyle noodle bowls at modest village prices.',
      customStory: 'Run by Chef Titrite in Taghazout Village, this cozy room blends deep Moroccan spice craft with comforting global favorites learned from years of welcoming surfers.',
      tip: 'Closed on Sundays. Ask Chef Titrite what spiced slow-cooked dish is fresh that day, and bring cash.',
      badge: 'local-favorite',
      bestDishes: ['Berber Plum Beef Tagine', 'Gourmet Lamb Burger', 'Homestyle Spiced Ramen'],
      pros: [
        '4.8-star flavor depth across traditional tagines and homemade burgers.',
        'Warm personal welcome directly from Chef Titrite.',
        'Generous portions at budget village prices (~55–90 MAD).'
      ],
      cons: [
        'Small dining room fills quickly at peak dinner hours.',
        'Cash only and closed on Sundays.'
      ],
      knowBeforeYouGo: [
        'Closed every Sunday.',
        'Cash only—nearest ATM is on the main village road.'
      ],
      viewType: 'interior',
      languagesSpoken: ['Arabic', 'French', 'English'],
      bestTimeToVisit: 'Early lunch at 13:00 or early dinner around 19:00',
      averageWaitMinutes: 10,
      exactAddressAndCoordinates: {
        address: 'Rue Principale, Taghazout 80022, Morocco',
        lat: 30.54592,
        lng: -9.70815
      },
      googleRating: 4.8,
      googleReviewCount: 410,
      tripadvisorRating: 4.8,
      tripadvisorReviewCount: 140,
      theforkRating: 4.8,
      theforkReviewCount: 410,
      restaurantguruRating: 4.8,
      restaurantguruReviewCount: 410,
      openTime: '11:00',
      closeTime: '23:00',
      weeklySchedule: [
        { day: 'Monday', openTime: '11:00', closeTime: '23:00', isClosed: false },
        { day: 'Tuesday', openTime: '11:00', closeTime: '23:00', isClosed: false },
        { day: 'Wednesday', openTime: '11:00', closeTime: '23:00', isClosed: false },
        { day: 'Thursday', openTime: '11:00', closeTime: '23:00', isClosed: false },
        { day: 'Friday', openTime: '11:00', closeTime: '23:00', isClosed: false },
        { day: 'Saturday', openTime: '11:00', closeTime: '23:00', isClosed: false },
        { day: 'Sunday', openTime: '00:00', closeTime: '00:00', isClosed: true }
      ],
      seasonalHoursNote: 'Closed Sunday; kitchen may stay open until midnight in high surf season.',
      googleMapsUrl: 'https://maps.google.com/?q=Chez+Titrite+Taghazout',
      reservationMethod: ['phone', 'whatsapp', 'website', 'walk-in'],
      reservationContact: '+212 619 641909',
      bookingUrl: 'https://taghazoutcheztitrite.com',
      whatsappNumber: '+212619641909',
      website: 'https://taghazoutcheztitrite.com',
      instagram: 'not-available',
      menu: {
        currency: 'MAD',
        lastUpdated: '2026-12-25',
        serviceChargeIncluded: true,
        sections: [
          {
            id: 'titrite-burgers',
            title: 'Burgers',
            titleEn: 'Gourmet & Vegan Burgers',
            description: 'All burgers served with potatoes (cash only; prices from visittagtam.com).',
            items: [
              { id: 'titrite-lentils-burger', name: 'Lentils Burger', nameEn: 'Lentils Burger', description: 'Hearty plant-based lentil patty burger.', price: 50, dietary: ['halal', 'vegetarian'] },
              { id: 'titrite-vegan-burger', name: 'Vegan Burger', nameEn: 'Vegan Burger', description: 'Sautéed vegetables, avocado, potatoes, and fresh salad.', price: 55, dietary: ['halal', 'vegan', 'dairy-free'] },
              { id: 'titrite-cheese-burger', name: 'Cheese Burger', nameEn: 'Cheese Burger', description: '150g beef patty, red cheese, and caramelized onion.', price: 60, dietary: ['halal'] },
              { id: 'titrite-hello-morocco', name: 'Hello Morocco Burger', nameEn: 'Hello Morocco Chicken Burger', description: 'Chicken, roasted eggplant, onion, camembert, tomato, and lettuce.', price: 65, isSignature: true, dietary: ['halal'] },
              { id: 'titrite-taghazout-burger', name: 'Taghazout Burger', nameEn: 'Taghazout Burger', description: '150g beef, avocado, tomato, halal ham, cheese, and caramelized onion.', price: 75, dietary: ['halal'] },
              { id: 'titrite-healthy-burger', name: 'Healthy Burger', nameEn: 'Healthy Beef & Chicken Burger', description: 'Beef, chicken, camembert, caramelized onion, and red cheese.', price: 80, dietary: ['halal'] },
              { id: 'titrite-titrite-burger', name: 'Titrite Burger', nameEn: 'Titrite Bunless Burger', description: 'Tomato in place of bread with camembert, mushrooms, halal ham, and cheese.', price: 100, isSignature: true, dietary: ['halal', 'gluten-free'] },
              { id: 'titrite-tartar-burger', name: 'Tartar Burger', nameEn: '250g Tartar Burger', description: 'Large 250g beef patty with egg, red onion, olive oil, halal ham, and pickles.', price: 110, dietary: ['halal'] }
            ]
          },
          {
            id: 'titrite-tagines',
            title: 'Tagines',
            titleEn: 'Homemade Moroccan Tagines',
            description: 'Cooked fresh to order in clay pots.',
            items: [
              { id: 'titrite-sardine-tagine', name: 'Sardine Meatballs Tagine', nameEn: 'Sardine Meatball Tagine', description: 'Served with rice, vegetables, and fries.', price: 50, dietary: ['halal'] },
              { id: 'titrite-vegan-tagine', name: 'Vegan Tagine', nameEn: 'Seasonal Vegan Tagine', description: 'Slow-cooked Moroccan vegetable tagine.', price: 55, dietary: ['halal', 'vegan', 'gluten-free', 'dairy-free'] },
              { id: 'titrite-chicken-tagine', name: 'Chicken Tagine', nameEn: 'Classic Chicken Tagine', description: 'Homestyle Moroccan chicken tagine.', price: 60, dietary: ['halal', 'gluten-free', 'dairy-free'] },
              { id: 'titrite-chicken-charmoula', name: 'Chicken Chermoula Tagine', nameEn: 'Chicken Chermoula Tagine', description: 'With boiled egg, sweet raisins, and crispy fries.', price: 65, isSignature: true, dietary: ['halal'] },
              { id: 'titrite-fish-tagine', name: 'Fish Tagine', nameEn: 'Atlantic Fish Tagine', description: 'Fresh local fish tagine served with vegetable salad.', price: 65, dietary: ['halal', 'gluten-free', 'dairy-free'] },
              { id: 'titrite-kefta-tagine', name: 'Kefta Tagine', nameEn: 'Kefta & Egg Tagine', description: 'Spiced minced beef meatballs simmered with eggs.', price: 65, dietary: ['halal', 'gluten-free', 'dairy-free'] }
            ]
          },
          {
            id: 'titrite-mains',
            title: 'Daily Specials, Curries & Tacos',
            titleEn: 'Specials, Salads, Curries & Tacos',
            description: 'Warm soups, salads, ramen, kebabs, and French tacos.',
            items: [
              { id: 'titrite-soup', name: 'Oatmeal Herbal Soup', nameEn: 'Oatmeal Herbal Soup', description: 'Warm homemade Moroccan herbal oat soup.', price: 30, dietary: ['halal', 'vegan', 'dairy-free'] },
              { id: 'titrite-moroccan-salad', name: 'Moroccan Salad', nameEn: 'Moroccan Salad', description: 'Fresh diced tomato, cucumber, and onion salad.', price: 35, dietary: ['halal', 'vegan', 'gluten-free', 'dairy-free'] },
              { id: 'titrite-tabbouleh', name: 'Tabbouleh Salad', nameEn: 'Tabbouleh Salad', description: 'Fresh herb and bulgur salad.', price: 40, dietary: ['halal', 'vegan', 'dairy-free'] },
              { id: 'titrite-tacos', name: 'French Tacos', nameEn: 'Chicken & Beef French Tacos', description: 'Grilled tortilla wrap stuffed with chicken and minced beef.', price: 45, dietary: ['halal'] },
              { id: 'titrite-vegan-curry', name: 'Vegan Curry / Vegan Ramen', nameEn: 'Vegan Curry or Ramen', description: 'Comforting plant-based curry or noodle ramen.', price: 50, dietary: ['halal', 'vegan', 'dairy-free'] },
              { id: 'titrite-chicken-curry', name: 'Chicken Curry / Chicken Ramen', nameEn: 'Chicken Curry or Ramen', description: 'Savory spiced chicken curry or ramen bowl.', price: 60, dietary: ['halal'] },
              { id: 'titrite-chicken-kebab', name: 'Chicken Kebab', nameEn: 'Chicken Kebab Plate', description: 'Served with grilled vegetables, rice, and potatoes.', price: 65, dietary: ['halal', 'gluten-free'] },
              { id: 'titrite-beef-kebab', name: 'Beef Kebab', nameEn: 'Beef Kebab Plate', description: 'Served with grilled vegetables, rice, and potatoes.', price: 70, dietary: ['halal', 'gluten-free'] }
            ]
          }
        ]
      }
    },
    worries: [
      { id: 'financial-trust', title: 'Financial Trust', icon: 'receipt', tag: 'Honest Local Prices', tagColor: 'money', tone: 'good', description: 'Straightforward printed pricing around 55–90 MAD per dish with no inflated tourist markups; cash only.', state: 'verified' },
      { id: 'health-safety', title: 'Health & Safety', icon: 'droplets', tag: 'Cooked Fresh to Order', tagColor: 'water', tone: 'good', description: 'Clean family-run kitchen where tagines and grilled meats are cooked thoroughly to order using fresh daily market ingredients.', state: 'verified' },
      { id: 'culinary-authenticity', title: 'Culinary Authenticity', icon: 'chef', tag: 'Chef-Owned Kitchen', tagColor: 'food', tone: 'good', description: 'Authentic homemade Moroccan spices alongside thoughtfully prepared global dishes—no bland pre-warmed tourist pots.', state: 'verified' },
      { id: 'comfort-environment', title: 'Comfort & Atmosphere', icon: 'megaphone', tag: 'Cozy Village Room', tagColor: 'safety', tone: 'good', description: 'Warm, intimate family dining room off the street tout circuit; limited seating during peak evening hours.', state: 'verified' },
      { id: 'service-expectations', title: 'Service Expectations', icon: 'clock', tag: 'Cooked Fresh Pace', tagColor: 'safety', tone: 'good', description: 'Personal hospitality from Chef Titrite; expect an unhurried 20-minute wait when dishes are cooked from scratch.', state: 'verified' }
    ],
    reviewsData: { sources: [], reviews: [] }
  },

  // ── 4. RED CLAY CAFE ──
  {
    id: 'e-taghazout-4',
    city: 'taghazout',
    quiz: {
      lifestyle: 'lean',
      groupTypes: ['solo', 'couple', 'friends'],
      mealTypes: ['breakfast', 'brunch', 'lunch', 'afternoon-tea', 'flexible'],
      experienceTypes: ['cafes-tea', 'casual', 'bakery', 'hidden-gem'],
      foodStyles: ['Vegetarian/Vegan', 'Cafe & Pastry', 'Mediterranean'],
      cuisineTags: ['cafe-pastry', 'international'],
      archetypeAffinity: ['modern-nomad', 'nomad', 'foodie', 'relaxed', 'budget'],
      vibeTags: ['tranquil', 'quiet', 'hidden-gem', 'local-favorite'],
      crowdLevel: 'balanced'
    },
    filter: {
      pricePerPerson: 8.5,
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
      nearMedina: false,
      nearBeach: true,
      nearCenter: true,
      hasEnglishStaff: true,
      hasFrenchStaff: true,
      ramadanFriendly: 'special-ftour',
      closedDays: ['monday', 'tuesday'],
      seatingTypes: ['indoor'],
      paymentMethods: ['cash'],
      tags: ['halal', 'vegetarian', 'vegan', 'dry', 'breakfast', 'brunch', 'lunch', 'afternoon-tea', 'cafes-tea', 'cafe-pastry', 'coffee', 'wifi', 'beach', 'step-free', 'budget', 'price-budget', 'hidden-gem', 'local-favorite'],
      isHiddenGem: true,
      isTemporarilyHidden: false,
      verificationStatus: 'verified'
    },
    ui: {
      name: 'Red Clay Cafe',
      neighborhood: 'Taghazout Village',
      description: '100% plant-based specialty coffee shop and vegan lunch cafe in central Taghazout serving oat-milk flat whites, spiced falafel bowls, and house-baked vegan cakes.',
      customStory: 'Opened by a Moroccan-British couple passionate about specialty coffee and ethical vegan cooking, Red Clay Cafe is a calm village refuge for third-wave espresso.',
      tip: 'Closed Mondays and Tuesdays. Kitchen stops hot bowls mid-afternoon (~16:00) while coffee and pastries run until 18:00.',
      badge: 'local-favorite',
      bestDishes: ['Spiced Falafel Bowl', 'Oat Milk Flat White', 'Vegan Banana Bread'],
      pros: [
        '100% vegan menu with nutritious bowls, pastries, and oat lattes.',
        'Third-wave espresso bar craftsmanship rarely found in small surf villages.',
        'Warm, calm hospitality without street noise.'
      ],
      cons: [
        'Closed Mondays and Tuesdays; shuts at 18:00 (not open for dinner).',
        'Cash only.'
      ],
      knowBeforeYouGo: [
        'Closed every Monday and Tuesday.',
        'Bring cash; hot kitchen bowls stop before the 18:00 coffee close.'
      ],
      viewType: 'interior',
      languagesSpoken: ['Arabic', 'French', 'English'],
      bestTimeToVisit: 'Wednesday to Sunday mornings 08:30–11:30',
      averageWaitMinutes: 5,
      exactAddressAndCoordinates: {
        address: 'Avenue Hassan II, Taghazout 80022, Morocco',
        lat: 30.54445,
        lng: -9.70732
      },
      googleRating: 4.7,
      googleReviewCount: 380,
      tripadvisorRating: 4.7,
      tripadvisorReviewCount: 115,
      theforkRating: 4.7,
      theforkReviewCount: 380,
      restaurantguruRating: 4.7,
      restaurantguruReviewCount: 380,
      openTime: '08:30',
      closeTime: '18:00',
      weeklySchedule: [
        { day: 'Monday', openTime: '00:00', closeTime: '00:00', isClosed: true },
        { day: 'Tuesday', openTime: '00:00', closeTime: '00:00', isClosed: true },
        { day: 'Wednesday', openTime: '08:30', closeTime: '18:00', isClosed: false },
        { day: 'Thursday', openTime: '08:30', closeTime: '18:00', isClosed: false },
        { day: 'Friday', openTime: '08:30', closeTime: '18:00', isClosed: false },
        { day: 'Saturday', openTime: '08:30', closeTime: '18:00', isClosed: false },
        { day: 'Sunday', openTime: '08:30', closeTime: '18:00', isClosed: false }
      ],
      seasonalHoursNote: 'Closed Monday & Tuesday; espresso counter opens at 07:30–08:30 depending on season.',
      googleMapsUrl: 'https://maps.google.com/?q=Red+Clay+Cafe+Taghazout',
      reservationMethod: ['phone', 'whatsapp', 'walk-in'],
      reservationContact: '+212 652 158587',
      bookingUrl: '',
      whatsappNumber: '+212652158587',
      website: 'https://redclay.ma',
      instagram: 'https://www.instagram.com/redclaycafe_/',
      menu: { currency: 'MAD', lastUpdated: '2026-12-12', serviceChargeIncluded: true, sections: [] }
    },
    worries: [
      { id: 'financial-trust', title: 'Financial Trust', icon: 'receipt', tag: 'Transparent Cafe Board', tagColor: 'money', tone: 'good', description: 'Fixed menu prices (~30–95 MAD) clearly posted at the counter; cash only.', state: 'verified' },
      { id: 'health-safety', title: 'Health & Safety', icon: 'droplets', tag: '100% Plant-Based, Clean', tagColor: 'water', tone: 'good', description: 'Dedicated vegan kitchen using filtered water for espresso, cold brews, and washed organic produce.', state: 'verified' },
      { id: 'culinary-authenticity', title: 'Culinary Authenticity', icon: 'chef', tag: 'Artisan Vegan Cafe', tagColor: 'food', tone: 'good', description: 'Specialty coffee and house-baked vegan bowls/pastries rather than traditional Moroccan tagine dining.', state: 'verified' },
      { id: 'comfort-environment', title: 'Comfort & Atmosphere', icon: 'megaphone', tag: 'Calm, Step-Free Space', tagColor: 'safety', tone: 'good', description: 'Quiet, zero-pressure interior popular with health-conscious surfers and creatives.', state: 'verified' },
      { id: 'service-expectations', title: 'Service Expectations', icon: 'clock', tag: 'Note Mon–Tue Closure', tagColor: 'alert', tone: 'caution', description: 'Warm, attentive owners, but strictly closed Mondays and Tuesdays and shuts at 18:00.', state: 'verified' }
    ],
    reviewsData: { sources: [], reviews: [] }
  },

  // ── 5. LE SPOT ──
  {
    id: 'e-taghazout-5',
    city: 'taghazout',
    quiz: {
      lifestyle: 'balanced',
      groupTypes: ['solo', 'couple', 'family', 'friends', 'kids-friendly'],
      mealTypes: ['lunch', 'dinner', 'flexible'],
      experienceTypes: ['casual', 'bistro'],
      foodStyles: ['Italian', 'Seafood', 'Moroccan'],
      cuisineTags: ['international', 'seafood', 'moroccan-traditional'],
      archetypeAffinity: ['first-timer', 'budget', 'foodie', 'social-collector'],
      vibeTags: ['bustling', 'family-friendly', 'local-favorite', 'step-free'],
      crowdLevel: 'bustling'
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
      hasDelivery: true,
      hasParking: false,
      nearMedina: false,
      nearBeach: true,
      nearCenter: true,
      hasEnglishStaff: true,
      hasFrenchStaff: true,
      ramadanFriendly: 'special-ftour',
      closedDays: [],
      seatingTypes: ['indoor', 'street-side'],
      paymentMethods: ['cash'],
      tags: ['moroccan', 'halal', 'vegetarian', 'dry', 'lunch', 'dinner', 'seafood', 'wifi', 'beach', 'delivery', 'family-friendly', 'step-free', 'budget', 'price-budget', 'local-favorite'],
      isHiddenGem: false,
      isTemporarilyHidden: false,
      verificationStatus: 'verified'
    },
    ui: {
      name: 'Le Spot',
      neighborhood: 'Taghazout Village',
      description: 'Taghazout main-street everyday bistro and pizzeria popular with surfers for thin-crust pizzas, creamy pastas, grilled calamari, tagines, and sweet crêpes.',
      customStory: "A longtime anchor along Taghazout's main strip, Le Spot is the village's fast, unfussy post-surf refueling hub where wood-oven pizzas and calamares keep coming until 23:00.",
      tip: 'Fast turnaround and cash-only billing—great when coming straight off the water hungry for seafood pizza or a crêpe.',
      badge: 'local-favorite',
      bestDishes: ['Taghazout Seafood Pizza', 'Alfredo Chicken Penne', 'Sweet Nutella Crêpe'],
      pros: [
        'Quick service and dependable thin-crust pizzas at modest prices (60–105 MAD).',
        'Wide menu mixing Italian classics, grilled fish, tagines, and crêpes.',
        'Central location along Boulevard Principal.'
      ],
      cons: [
        'Cash only payment.',
        'Lively and loud during post-sunset dinner hours.'
      ],
      knowBeforeYouGo: [
        'Cash only.',
        'No alcohol served (dry bistro).'
      ],
      viewType: 'street',
      languagesSpoken: ['Arabic', 'French', 'English'],
      bestTimeToVisit: 'Midday lunch around 13:00 or post-surf around 17:30',
      averageWaitMinutes: 10,
      exactAddressAndCoordinates: {
        address: 'Boulevard Principal, Taghazout 80022, Morocco',
        lat: 30.54638,
        lng: -9.70862
      },
      googleRating: 4.4,
      googleReviewCount: 1100,
      tripadvisorRating: 4.3,
      tripadvisorReviewCount: 380,
      theforkRating: 4.4,
      theforkReviewCount: 1100,
      restaurantguruRating: 4.4,
      restaurantguruReviewCount: 1100,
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
      seasonalHoursNote: 'Open daily 11:30–23:00.',
      googleMapsUrl: 'https://maps.google.com/?q=Le+Spot+Taghazout',
      reservationMethod: ['walk-in'],
      reservationContact: '',
      bookingUrl: '',
      whatsappNumber: '',
      website: 'not-available',
      instagram: 'not-available',
      menu: {
        currency: 'MAD',
        lastUpdated: '2026-11',
        serviceChargeIncluded: true,
        sections: [
          {
            id: 'pizzas-pastas',
            title: 'Wood-Fired Thin-Crust Pizzas & Pastas',
            titleEn: 'Wood-Fired Thin-Crust Pizzas & Pastas',
            description: "Taghazout village's classic thin-crust pizzas and hearty post-surf pasta bowls.",
            items: [
              { id: 'lespot-seafood-pizza', name: 'Taghazout Seafood Pizza', nameEn: 'Taghazout Seafood Pizza', translations: { ar: 'بيتزا ثمار البحر تاغازوت', en: 'Taghazout Seafood Pizza', es: 'Pizza de Mariscos Taghazout', de: 'Meeresfrüchte-Pizza Taghazout' }, description: 'Crispy thin crust topped with tomato sauce, mozzarella, calamari, prawns, and oregano.', price: 85, isSignature: true, dietary: ['halal'] },
              { id: 'lespot-margherita', name: 'Pizza Margherita', nameEn: 'Classic Margherita Pizza', translations: { ar: 'بيتزا مارغريتا كلاسيكية', en: 'Classic Margherita Pizza', es: 'Pizza Margarita', de: 'Pizza Margherita' }, description: 'San Marzano tomato base, mozzarella, fresh basil, and olive oil.', price: 60, dietary: ['halal', 'vegetarian'] },
              { id: 'lespot-alfredo-penne', name: 'Alfredo Chicken Penne', nameEn: 'Creamy Chicken Alfredo Penne', translations: { ar: 'باستا ألفريدو بالدجاج', en: 'Creamy Chicken Alfredo Penne', es: 'Penne Alfredo con Pollo', de: 'Penne Alfredo mit Hähnchen' }, description: 'Penne pasta tossed in creamy garlic parmesan sauce with sautéed chicken and mushrooms.', price: 75, isSignature: true, dietary: ['halal'] },
              { id: 'lespot-spaghetti-bolognese', name: 'Spaghetti Bolognese', nameEn: 'Beef Bolognese Spaghetti', translations: { ar: 'سباغيتي بولونيز', en: 'Beef Bolognese Spaghetti', es: 'Espaguetis a la Boloñesa', de: 'Spaghetti Bolognese' }, description: 'Slow-simmered minced beef and herb tomato ragù over al dente spaghetti.', price: 70, dietary: ['halal'] }
            ]
          },
          {
            id: 'tagines-seafood',
            title: 'Moroccan Tagines & Grilled Catch',
            titleEn: 'Moroccan Tagines & Grilled Catch',
            description: 'Traditional clay-pot tagines and fresh coastal seafood plates with fries and salad.',
            items: [
              { id: 'lespot-chicken-tagine', name: 'Chicken & Preserved Lemon Tagine', nameEn: 'Chicken & Preserved Lemon Tagine', localName: 'Tajine Poulet Citron', translations: { ar: 'طاجين الدجاج بالحامض المصير والزيتون', en: 'Chicken & Preserved Lemon Tagine', es: 'Tajín de Pollo al Limón Confitado', de: 'Hähnchen-Tajine mit Salzzitrone' }, description: 'Simmered chicken with local olives, preserved lemon, and crusty Moroccan khobz.', price: 75, dietary: ['halal'] },
              { id: 'lespot-kefta-tagine', name: 'Kefta & Egg Tomato Tagine', nameEn: 'Spiced Beef Kefta Tagine', translations: { ar: 'طاجين الكفتة بالبيض وصلصة الطماطم', en: 'Spiced Beef Kefta Tagine', es: 'Tajín de Kefta con Huevo', de: 'Kefta-Tajine mit Tomaten & Ei' }, description: 'Seasoned beef meatballs simmered in cumin tomato sauce topped with poached eggs.', price: 80, dietary: ['halal'] },
              { id: 'lespot-grilled-calamari', name: 'Grilled Calamari & Fish Plate', nameEn: 'Grilled Atlantic Calamari Plate', translations: { ar: 'طبق الكالمار والسمك المشوي', en: 'Grilled Atlantic Calamari Plate', es: 'Calamares y Pescado a la Plancha', de: 'Gegrillter Tintenfisch & Fischplatte' }, description: 'Char-grilled local calamari and white fish fillet served with fries, rice, and Moroccan salad.', price: 105, dietary: ['halal', 'gluten-free'] }
            ]
          },
          {
            id: 'crepes-drinks',
            title: 'Sweet & Savory Crêpes & Drinks',
            titleEn: 'Sweet & Savory Crêpes & Drinks',
            description: 'French-style crêpes, fresh juices, and hot mint tea.',
            items: [
              { id: 'lespot-nutella-crepe', name: 'Sweet Nutella Crêpe', nameEn: 'Warm Nutella & Banana Crêpe', translations: { ar: 'كريب نوتيلا دافئ', en: 'Warm Nutella & Banana Crêpe', es: 'Crepe Dulce de Nutella', de: 'Süßer Nutella-Crêpe' }, description: 'Thin golden crêpe folded generously with Nutella hazelnut spread (optional banana).', price: 35, isSignature: true, dietary: ['halal', 'vegetarian'] },
              { id: 'lespot-savory-crepe', name: 'Savory Cheese & Chicken Crêpe', nameEn: 'Savory Cheese & Chicken Crêpe', translations: { ar: 'كريب مالح بالجبن والدجاج', en: 'Savory Cheese & Chicken Crêpe', es: 'Crepe Salado de Pollo y Queso', de: 'Herzhafter Hähnchen-Käse-Crêpe' }, description: 'Folded buckwheat-style savory crêpe with melted mozzarella, chicken, and herbs.', price: 45, dietary: ['halal'] },
              { id: 'lespot-orange-juice', name: 'Fresh Squeezed Orange Juice', nameEn: 'Fresh Squeezed Orange Juice', translations: { ar: 'عصير برتقال طازج', en: 'Fresh Squeezed Orange Juice', es: 'Zumo de Naranja Natural', de: 'Frisch Gepresster Orangensaft' }, description: 'Sweet Souss Valley oranges pressed fresh to order.', price: 20, dietary: ['halal', 'vegan', 'gluten-free'] }
            ]
          }
        ]
      }
    },
    worries: [
      { id: 'financial-trust', title: 'Financial Trust', icon: 'receipt', tag: 'Fixed Menu, Cash Only', tagColor: 'money', tone: 'good', description: 'Clearly priced printed menu (pizzas 60–85 MAD, mains 70–105 MAD) with tax included; strictly cash only.', state: 'verified' },
      { id: 'health-safety', title: 'Health & Safety', icon: 'droplets', tag: 'High-Turnover Kitchen', tagColor: 'water', tone: 'good', description: 'High daily customer volume keeps pizzas, seafood, and grilled items turning over fast; order sealed water for hydration.', state: 'verified' },
      { id: 'culinary-authenticity', title: 'Culinary Authenticity', icon: 'chef', tag: 'Reliable Casual Bistro', tagColor: 'food', tone: 'good', description: 'Crowd-pleasing surf-town pizzas, pastas, crêpes, and straightforward tagines designed for fast casual comfort rather than fine dining.', state: 'verified' },
      { id: 'comfort-environment', title: 'Comfort & Atmosphere', icon: 'megaphone', tag: 'Busy Main Strip', tagColor: 'safety', tone: 'good', description: 'Step-free village dining room with indoor and street-side tables; lively evening buzz along Boulevard Principal.', state: 'verified' },
      { id: 'service-expectations', title: 'Service Expectations', icon: 'clock', tag: 'Fast Surfer Pace', tagColor: 'safety', tone: 'good', description: 'Speedy, no-nonsense service calibrated for hungry surfers coming straight off the beach.', state: 'verified' }
    ],
    reviewsData: {
      sources: [
        { source: 'Google Maps', rating: 4.1, maxRating: 5, reviewCount: 900 }
      ],
      reviews: [
        {
          id: 'spot-rev-1',
          author: 'Google Maps Guest',
          gender: 'other',
          postedDate: '2026-09-14',
          source: 'Google Maps',
          rating: 5,
          sentiment: 'good',
          tags: ['Atmosphere', 'Setting', 'Food Quality'],
          text: "Je recommande cet endroit sans hésiter. Si vous cherchez un restaurant où l'on mange très bien, dans un cadre magnifique avec une ambiance exceptionnelle, vous ne serez pas déçus !"
        },
        {
          id: 'spot-rev-2',
          author: 'Restaurant Guru Diner',
          gender: 'other',
          postedDate: '2026-08-19',
          source: 'Restaurant Guru',
          rating: 4,
          sentiment: 'good',
          tags: ['Value', 'Coastal Vibe'],
          text: "Très bonne adresse à un prix raisonnable, tout était très bon. Nous reviendrons avec plaisir."
        }
      ]
    }
  },
  // ── 6. MUNGA'S KITCHEN ──
  {
    id: 'e-taghazout-6',
    city: 'taghazout',
    quiz: {
      lifestyle: 'balanced',
      groupTypes: ['couple', 'family', 'friends', 'business-friendly'],
      mealTypes: ['lunch', 'dinner', 'drinks'],
      experienceTypes: ['fine-dining', 'bistro', 'romantic', 'seafood', 'hidden-gem'],
      foodStyles: ['Italian', 'Mediterranean', 'Seafood'],
      cuisineTags: ['international', 'seafood'],
      archetypeAffinity: ['foodie', 'sensory-seeker', 'luxury-curator', 'social-collector', 'relaxed'],
      vibeTags: ['intimate', 'romantic', 'authentic', 'local-favorite'],
      crowdLevel: 'balanced'
    },
    filter: {
      pricePerPerson: 16,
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
      nearBeach: true,
      nearCenter: true,
      hasEnglishStaff: true,
      hasFrenchStaff: true,
      ramadanFriendly: 'serves-lunch',
      closedDays: [],
      seatingTypes: ['indoor', 'courtyard'],
      paymentMethods: ['cash', 'credit_card', 'visa', 'mastercard'],
      tags: ['halal', 'vegetarian', 'vegan', 'alcohol', 'lunch', 'dinner', 'drinks', 'seafood', 'fine-dining', 'cocktails', 'wifi', 'ac', 'beach', 'parking', 'couple', 'friends', 'price-mid', 'local-favorite'],
      isHiddenGem: false,
      isTemporarilyHidden: false,
      verificationStatus: 'verified'
    },
    ui: {
      name: "Munga's Kitchen",
      neighborhood: 'Taghazout Village',
      description: 'Artisanal wood-fired pizzeria and licensed coastal restaurant inside Munga Guesthouse, known for 48-hour sourdough pizzas, yellowfin tuna, organic salads, wine, and cocktails.',
      customStory: "Set inside the architectural woodwork and salvaged driftwood interior of Munga Guesthouse in Derb Iwlite, Munga's Kitchen blends craft sourdough baking with sustainable Atlantic seafood and one of Taghazout's best wine bars.",
      tip: 'Book ahead on weekends via phone or WhatsApp; their 48-hour sourdough seafood pizza and seared tuna sell out busy evenings.',
      badge: 'local-favorite',
      bestDishes: ['Sourdough Seafood Pizza', 'Seared Yellowfin Tuna', 'Warm Goat Cheese Salad'],
      pros: [
        'Distinctive coastal driftwood interior and licensed wine/cocktail bar.',
        'Acclaimed wood-fired 48-hour sourdough crusts and seared tuna.',
        'Accepts major credit cards and provides A/C.'
      ],
      cons: [
        'Books out fast on weekends; advance booking is strongly advised.',
        'Higher prices (115–185 MAD mains) than typical village eateries.'
      ],
      knowBeforeYouGo: [
        'Reserve in advance for dinner via +212 528 200202 or WhatsApp.',
        'Guesthouse alleyway has steps (not wheelchair step-free).'
      ],
      viewType: 'interior',
      languagesSpoken: ['Arabic', 'French', 'English'],
      bestTimeToVisit: 'Evening dinner around 20:00 (book ahead)',
      averageWaitMinutes: 10,
      exactAddressAndCoordinates: {
        address: 'Derb Iwlite, Village Taghazout 80022, Morocco',
        lat: 30.54578,
        lng: -9.70823
      },
      googleRating: 4.6,
      googleReviewCount: 750,
      tripadvisorRating: 4.5,
      tripadvisorReviewCount: 310,
      theforkRating: 4.6,
      theforkReviewCount: 750,
      restaurantguruRating: 4.6,
      restaurantguruReviewCount: 750,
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
      seasonalHoursNote: 'Open daily 12:00–23:30; rooftop drinks also offered upstairs at La Favella from 17:00.',
      googleMapsUrl: 'https://maps.google.com/?q=Mungas+Kitchen+Taghazout',
      reservationMethod: ['phone', 'whatsapp', 'website'],
      reservationContact: '+212 528 200202',
      bookingUrl: 'https://mungaguesthouse.com',
      whatsappNumber: '+212698680680',
      website: 'https://mungaguesthouse.com',
      instagram: 'not-available',
      menu: {
        currency: 'MAD',
        lastUpdated: '2026-11',
        serviceChargeIncluded: true,
        sections: [
          {
            id: 'sourdough-pizzas',
            title: 'Wood-Fired Sourdough Pizzas',
            titleEn: 'Wood-Fired Sourdough Pizzas',
            description: "48-hour fermented sourdough crusts baked in Munga's wood-fired oven.",
            items: [
              { id: 'munga-seafood-pizza', name: 'Sourdough Seafood Pizza', nameEn: 'Wood-Fired Sourdough Seafood Pizza', translations: { ar: 'بيتزا العجين المخمر بثمار البحر', en: 'Wood-Fired Sourdough Seafood Pizza', es: 'Pizza de Masa Madre y Mariscos', de: 'Sauerteig-Meeresfrüchte-Pizza' }, description: 'Blistered sourdough crust topped with Atlantic prawns, calamari, garlic oil, and fresh herbs.', price: 155, isSignature: true, dietary: ['halal'] },
              { id: 'munga-burrata-pizza', name: 'Sourdough Margherita & Basil Pizza', nameEn: 'Sourdough Margherita & Mozzarella Pizza', translations: { ar: 'بيتزا مارغريتا بالعجين المخمر', en: 'Sourdough Margherita & Mozzarella Pizza', es: 'Pizza Margarita de Masa Madre', de: 'Sauerteig-Pizza Margherita' }, description: 'Slow-fermented dough with crushed San Marzano tomatoes, fior di latte, and sweet basil.', price: 120, dietary: ['halal', 'vegetarian'] },
              { id: 'munga-veggie-pizza', name: 'Roasted Seasonal Veggie & Goat Cheese Pizza', nameEn: 'Roasted Vegetable & Goat Cheese Pizza', translations: { ar: 'بيتزا الخضار المشوية وجبن الماعز', en: 'Roasted Vegetable & Goat Cheese Pizza', es: 'Pizza de Verduras Asadas y Queso de Cabra', de: 'Pizza mit Röstgemüse & Ziegenkäse' }, description: 'Charred zucchini, eggplant, caramelized onions, local goat cheese, and oregano.', price: 135, dietary: ['halal', 'vegetarian'] }
            ]
          },
          {
            id: 'salads-mains',
            title: 'Organic Salads, Seafood & Big Burgers',
            titleEn: 'Organic Salads, Seafood & Big Burgers',
            description: 'Fresh Atlantic catches, gourmet burgers, and vibrant organic bowls.',
            items: [
              { id: 'munga-yellowfin-tuna', name: 'Seared Yellowfin Tuna', nameEn: 'Sesame-Seared Yellowfin Tuna Steak', translations: { ar: 'تونة صفراء الزعانف مشوية', en: 'Sesame-Seared Yellowfin Tuna Steak', es: 'Atún Rojo Sellado a la Plancha', de: 'Gebratenes Gelbflossen-Thunfischsteak' }, description: 'Fresh local yellowfin tuna seared rare with citrus-soy glaze, avocado, and roasted potatoes.', price: 185, isSignature: true, dietary: ['halal', 'gluten-free'] },
              { id: 'munga-goat-cheese-salad', name: 'Warm Goat Cheese Salad', nameEn: 'Organic Warm Goat Cheese & Walnut Salad', translations: { ar: 'سلطة جبن الماعز الدافئ العضوية', en: 'Organic Warm Goat Cheese & Walnut Salad', es: 'Ensalada Orgánica de Queso de Cabra Templado', de: 'Bio-Salat mit Warmem Ziegenkäse' }, description: 'Organic Taghazout greens, toasted goat cheese medallions, walnuts, figs, and honey mustard dressing.', price: 115, isSignature: true, dietary: ['halal', 'vegetarian'] },
              { id: 'munga-big-burger', name: "Munga's Big Artisan Beef Burger", nameEn: "Munga's Gourmet Beef Burger", translations: { ar: 'برغر مونغا الكبير باللحم البقري', en: "Munga's Gourmet Beef Burger", es: 'Gran Hamburguesa Gourmet de Ternera', de: 'Mungas Großer Gourmet-Rindfleischburger' }, description: 'Double-seared beef patty on toasted brioche with aged cheddar, caramelized onion, and hand-cut fries.', price: 145, dietary: ['halal'] },
              { id: 'munga-vegan-bowl', name: 'Bohemian Plant-Based Harvest Bowl', nameEn: 'Vegan Roasted Vegetable & Quinoa Bowl', translations: { ar: 'طبق نباتي عضوي بالكينوا والخضار', en: 'Vegan Roasted Vegetable & Quinoa Bowl', es: 'Bowl Vegano de Quinoa y Verduras Asadas', de: 'Vegane Quinoa-Gemüse-Bowl' }, description: 'Quinoa, spiced chickpeas, avocado, roasted sweet potato, tahini dressing, and toasted seeds.', price: 110, dietary: ['halal', 'vegan', 'gluten-free'] }
            ]
          },
          {
            id: 'desserts-bar',
            title: 'Homemade Desserts & Craft Bar',
            titleEn: 'Homemade Desserts & Craft Bar',
            description: 'House-baked sweets paired with licensed wines, draft beers, and cocktails.',
            items: [
              { id: 'munga-fondant', name: 'Warm Chocolate Fondant & Ice Cream', nameEn: 'Dark Chocolate Fondant', translations: { ar: 'فوندان الشوكولاتة الداكنة الدافئ', en: 'Dark Chocolate Fondant', es: 'Coulant de Chocolate Negro', de: 'Warmer Schokoladenkuchen mit Vanilleeis' }, description: 'Molten dark chocolate cake baked fresh to order with vanilla bean ice cream.', price: 70, dietary: ['halal', 'vegetarian'] },
              { id: 'munga-sunset-cocktail', name: 'Munga Signature Cocktail / Moroccan Wine Glass', nameEn: 'House Cocktail or Glass of Moroccan Wine', translations: { ar: 'كوكتيل الدار أو نبيذ مغربي', en: 'House Cocktail or Glass of Moroccan Wine', es: 'Cóctel de la Casa o Vino Marroquí', de: 'Hauscocktail oder Glas Marokkanischer Wein' }, description: 'Licensed bar selection including Meknes/Essaouira wines, Casablanca beer, or ginger-mint cocktails.', price: 95 }
            ]
          }
        ]
      }
    },
    worries: [
      { id: 'financial-trust', title: 'Financial Trust', icon: 'receipt', tag: 'Itemized Bill & Cards', tagColor: 'money', tone: 'good', description: 'Printed menu with exact MAD pricing (110–185 MAD mains), tax included, and Visa/Mastercard accepted.', state: 'verified' },
      { id: 'health-safety', title: 'Health & Safety', icon: 'droplets', tag: 'Boutique Guesthouse Kitchen', tagColor: 'water', tone: 'good', description: 'High-standard kitchen using filtered water for salads and bar ice, plus sustainable fresh Atlantic fish deliveries.', state: 'verified' },
      { id: 'culinary-authenticity', title: 'Culinary Authenticity', icon: 'chef', tag: 'Craft Sourdough & Seafood', tagColor: 'food', tone: 'good', description: '48-hour fermented wood-fired sourdough pizzas and coastal Italian-Mediterranean plates rather than traditional Moroccan stews.', state: 'verified' },
      { id: 'comfort-environment', title: 'Comfort & Atmosphere', icon: 'megaphone', tag: 'Artisanal Driftwood Room', tagColor: 'safety', tone: 'good', description: 'Intimate designer interior inside Munga Guesthouse with zero touting; reserve ahead as tables sell out.', state: 'verified' },
      { id: 'service-expectations', title: 'Service Expectations', icon: 'clock', tag: 'Polished Hospitality', tagColor: 'safety', tone: 'good', description: 'Attentive bilingual staff; wood-fired pizzas and fresh fish are cooked to order cleanly and steadily.', state: 'verified' }
    ],
    reviewsData: { sources: [], reviews: [] }
  },

  // ── 7. KITCHEN CLUB TAGHAZOUT ──
  {
    id: 'e-taghazout-7',
    city: 'taghazout',
    quiz: {
      lifestyle: 'premium',
      groupTypes: ['couple', 'friends', 'business-friendly'],
      mealTypes: ['lunch', 'dinner', 'drinks', 'flexible'],
      experienceTypes: ['fine-dining', 'lounge', 'romantic', 'rooftop', 'seafood'],
      foodStyles: ['Mediterranean', 'Seafood', 'Moroccan', 'Grill & BBQ'],
      cuisineTags: ['seafood', 'international', 'moroccan-traditional'],
      archetypeAffinity: ['luxury-curator', 'luxury', 'sensory-seeker', 'social-collector', 'foodie'],
      vibeTags: ['romantic', 'sunset-view', 'relaxed', 'rooftop'],
      crowdLevel: 'balanced'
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
      seatingTypes: ['indoor', 'terrace', 'rooftop', 'beachfront'],
      paymentMethods: ['cash', 'credit_card', 'visa', 'mastercard'],
      tags: ['moroccan', 'halal', 'vegetarian', 'alcohol', 'lunch', 'dinner', 'drinks', 'seafood', 'fine-dining', 'cocktails', 'grill', 'rooftop', 'terrace', 'sunset-view', 'wifi', 'ac', 'beach', 'parking', 'couple', 'friends', 'step-free', 'fine', 'price-premium'],
      isHiddenGem: false,
      isTemporarilyHidden: false,
      verificationStatus: 'verified'
    },
    ui: {
      name: 'Kitchen Club Taghazout',
      neighborhood: 'Taghazout Village',
      description: 'Ocean-facing dining room and sunset cocktail bar at Dfrost Almugar Surf & Yoga in Taghazout Village, pairing Moroccan-Mediterranean plates, tapas, and charcoal seafood with panoramic Atlantic views.',
      customStory: 'Set right above the coastal path inside Dfrost Almugar in central Taghazout Village, Kitchen Club brings refined tapas boards, grilled Atlantic catches, and craft cocktails to an airy terrace overlooking the surf.',
      tip: 'Located inside Dfrost Almugar on the main road in Taghazout Village (not southern Taghazout Bay); reserve for sunset terrace seating.',
      badge: 'splurge',
      bestDishes: ['Mediterranean Mezze Board', 'Charcoal-Grilled Squid', 'Beef Ribeye Steak'],
      pros: [
        'Ocean-view terrace inside central Taghazout Village with craft cocktails and wine.',
        'Consistently plated Mediterranean seafood tapas and charcoal meats.',
        'Card payments, Wi-Fi, and easy road access.'
      ],
      cons: [
        'Upscale pricing relative to surrounding village spots.',
        'Evening chill along the open deck outside summer months.'
      ],
      knowBeforeYouGo: [
        'Found on the Main Road in Taghazout Village at Dfrost Almugar Surf & Yoga.',
        'Walk-ins welcome for lunch; reserve ahead for sunset dinner.'
      ],
      viewType: 'ocean',
      languagesSpoken: ['Arabic', 'French', 'English'],
      bestTimeToVisit: '18:00 onwards for sunset drinks and dinner',
      averageWaitMinutes: 5,
      exactAddressAndCoordinates: {
        address: 'Dfrost Almugar Surf & Yoga, Main Road, Taghazout Village 80022, Morocco',
        lat: 30.5463,
        lng: -9.7078
      },
      googleRating: 4.5,
      googleReviewCount: 310,
      tripadvisorRating: 4.5,
      tripadvisorReviewCount: 160,
      theforkRating: 4.5,
      theforkReviewCount: 310,
      restaurantguruRating: 4.5,
      restaurantguruReviewCount: 310,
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
      seasonalHoursNote: 'Open daily 12:00–23:00.',
      googleMapsUrl: 'https://maps.google.com/?q=Kitchen+Club+Dfrost+Almugar+Taghazout',
      reservationMethod: ['phone', 'website', 'walk-in'],
      reservationContact: '+212 676 358718',
      bookingUrl: 'https://www.dfrostsurfandyoga.com',
      whatsappNumber: '+212676358718',
      website: 'https://www.dfrostsurfandyoga.com',
      instagram: 'https://www.instagram.com/kitchenclubtaghazout/',
      menu: { currency: 'MAD', lastUpdated: '2026-12-12', serviceChargeIncluded: true, sections: [] }
    },
    worries: [
      { id: 'financial-trust', title: 'Financial Trust', icon: 'receipt', tag: 'Upscale Menu & Cards', tagColor: 'money', tone: 'good', description: 'Clear itemized bills and international card acceptance; expect higher resort-tier prices for steaks and cocktails.', state: 'verified' },
      { id: 'health-safety', title: 'Health & Safety', icon: 'droplets', tag: 'Hotel Kitchen Standards', tagColor: 'water', tone: 'good', description: 'Well-kept boutique hotel kitchen with filtered ice, sealed mixers, and fresh Atlantic seafood handling.', state: 'verified' },
      { id: 'culinary-authenticity', title: 'Culinary Authenticity', icon: 'chef', tag: 'Modern Coastal Fusion', tagColor: 'food', tone: 'good', description: 'Mediterranean tapas, grills, and fusion dishes rather than pure traditional Moroccan village home cooking.', state: 'verified' },
      { id: 'comfort-environment', title: 'Comfort & Atmosphere', icon: 'megaphone', tag: 'Chic Ocean Terrace', tagColor: 'safety', tone: 'good', description: 'Refined surf-lounge deck inside Dfrost Almugar free from touting; relaxed ambient music.', state: 'verified' },
      { id: 'service-expectations', title: 'Service Expectations', icon: 'clock', tag: 'Attentive Table Service', tagColor: 'safety', tone: 'good', description: 'Organized multilingual waitstaff accustomed to international travelers and cocktail service.', state: 'verified' }
    ],
    reviewsData: { sources: [], reviews: [] }
  },

  // ── 8. AMOUAGE ──
  {
    id: 'e-taghazout-8',
    city: 'taghazout',
    quiz: {
      lifestyle: 'balanced',
      groupTypes: ['solo', 'couple', 'friends', 'family'],
      mealTypes: ['breakfast', 'brunch', 'lunch', 'dinner', 'drinks', 'late-night', 'flexible'],
      experienceTypes: ['beach-club', 'lounge', 'seafood', 'casual'],
      foodStyles: ['Mediterranean', 'Seafood', 'Moroccan', 'Grill & BBQ'],
      cuisineTags: ['seafood', 'international', 'moroccan-traditional'],
      archetypeAffinity: ['social-collector', 'modern-nomad', 'sensory-seeker', 'adventure', 'foodie'],
      vibeTags: ['bustling', 'sunset-view', 'live-music', 'local-favorite'],
      crowdLevel: 'bustling'
    },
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
      nearBeach: true,
      nearCenter: true,
      hasEnglishStaff: true,
      hasFrenchStaff: true,
      ramadanFriendly: 'serves-lunch',
      closedDays: [],
      seatingTypes: ['indoor', 'terrace', 'beachfront'],
      paymentMethods: ['cash', 'credit_card', 'visa', 'mastercard'],
      tags: ['moroccan', 'halal', 'vegetarian', 'alcohol', 'breakfast', 'brunch', 'lunch', 'dinner', 'late-night', 'drinks', 'seafood', 'cocktails', 'grill', 'terrace', 'sunset-view', 'live-music', 'wifi', 'ac', 'beach', 'parking', 'step-free', 'price-mid', 'local-favorite'],
      isHiddenGem: false,
      isTemporarilyHidden: false,
      verificationStatus: 'verified'
    },
    ui: {
      name: 'Amouage',
      neighborhood: 'Hash Point',
      description: 'Surf Maroc flagship infinity-pool terrace and bar overlooking Hash Point surf break, serving all-day healthy plates, licensed cocktails, and famous themed BBQ/Moroccan nights.',
      customStory: "Built above the rocks at Hash Point, Surf Maroc's Amouage blends an infinity-pool sun deck with vibrant evening surf-house dining, cold craft beers, and sunset DJ sessions.",
      tip: 'Book ahead if attending Monday poolside BBQs or Thursday Moroccan buffet nights; open late until 01:00 for bar drinks.',
      badge: 'local-favorite',
      bestDishes: ['Spiced Lamb Chops', 'Grilled Sea Bass', 'Moroccan Night Buffet'],
      pros: [
        'Infinity pool deck with unobstructed views across Hash Point surf break.',
        'Licensed bar open late with beers, Moroccan wines, and cocktails.',
        'Lively social energy and reliable English-speaking service.'
      ],
      cons: [
        'Non-residents often need advance booking for signature BBQ and Moroccan nights.',
        'International surf-resort feel rather than quiet local village atmosphere.'
      ],
      knowBeforeYouGo: [
        'Pre-book Monday and Thursday evening buffet/BBQ events.',
        'Cash and major credit cards accepted.'
      ],
      viewType: 'ocean',
      languagesSpoken: ['Arabic', 'French', 'English'],
      bestTimeToVisit: 'Late afternoon 17:30 onwards for sunset drinks or themed evening events',
      averageWaitMinutes: 15,
      exactAddressAndCoordinates: {
        address: "Route d'Essaouira, Hash Point, Taghazout 80022, Morocco",
        lat: 30.54395,
        lng: -9.70685
      },
      googleRating: 4.4,
      googleReviewCount: 1400,
      tripadvisorRating: 4.4,
      tripadvisorReviewCount: 520,
      theforkRating: 4.4,
      theforkReviewCount: 1400,
      restaurantguruRating: 4.4,
      restaurantguruReviewCount: 1400,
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
      seasonalHoursNote: 'Restaurant and bar open daily 08:00–01:00; pool use is primarily for Surf Maroc guests or special passes.',
      googleMapsUrl: 'https://maps.google.com/?q=Amouage+Taghazout',
      reservationMethod: ['phone', 'website', 'walk-in'],
      reservationContact: '+212 611 110201',
      bookingUrl: 'https://www.surfmaroc.com',
      whatsappNumber: '+212611110201',
      website: 'https://www.surfmaroc.com',
      instagram: 'https://www.instagram.com/surfmaroc/',
      menu: { currency: 'MAD', lastUpdated: '2026-12-12', serviceChargeIncluded: true, sections: [] }
    },
    worries: [
      { id: 'financial-trust', title: 'Financial Trust', icon: 'receipt', tag: 'Fixed Menu & Cards', tagColor: 'money', tone: 'good', description: 'Clearly priced hotel menu and bar list with Visa/Mastercard accepted; special buffet nights carry fixed set prices.', state: 'verified' },
      { id: 'health-safety', title: 'Health & Safety', icon: 'droplets', tag: 'International Hotel Prep', tagColor: 'water', tone: 'good', description: 'Surf Maroc maintains international hospitality standards for washed salads, bar ice, and grilled seafood.', state: 'verified' },
      { id: 'culinary-authenticity', title: 'Culinary Authenticity', icon: 'chef', tag: 'International & BBQ Focus', tagColor: 'food', tone: 'good', description: 'Designed around healthy surf-house bowls, grilled fish, and international platters; Thursday night adds traditional Moroccan feast.', state: 'verified' },
      { id: 'comfort-environment', title: 'Comfort & Atmosphere', icon: 'megaphone', tag: 'Lively Social Sun Deck', tagColor: 'safety', tone: 'good', description: 'Safe, relaxed ocean terrace without touting; expect music and animated surf-crowd energy after 18:00.', state: 'verified' },
      { id: 'service-expectations', title: 'Service Expectations', icon: 'clock', tag: 'Peak-Hour Bar Waits', tagColor: 'alert', tone: 'caution', description: 'Fluent English/French staff, though terrace food and cocktail delivery slows slightly during sunset and themed BBQ nights.', state: 'verified' }
    ],
    reviewsData: { sources: [], reviews: [] }
  },

  // ── 9. WINDY BAY ──
  {
    id: 'e-taghazout-9',
    city: 'taghazout',
    quiz: {
      lifestyle: 'balanced',
      groupTypes: ['solo', 'couple', 'family', 'friends', 'kids-friendly'],
      mealTypes: ['breakfast', 'brunch', 'lunch', 'dinner', 'flexible'],
      experienceTypes: ['cafes-tea', 'casual', 'seafood'],
      foodStyles: ['Mediterranean', 'Italian', 'Cafe & Pastry'],
      cuisineTags: ['cafe-pastry', 'international', 'seafood'],
      archetypeAffinity: ['first-timer', 'relaxed', 'budget', 'modern-nomad', 'social-collector'],
      vibeTags: ['relaxed', 'bustling', 'family-friendly', 'local-favorite', 'step-free'],
      crowdLevel: 'bustling'
    },
    filter: {
      pricePerPerson: 11,
      isHalal: true,
      halalStatus: 'halal-certified',
      isVegetarianFriendly: true,
      servesAlcohol: false,
      alcoholPolicy: 'dry',
      wiFi: true,
      airConditioning: false,
      wheelchairAccessible: true,
      hasDelivery: true,
      hasParking: false,
      nearMedina: false,
      nearBeach: true,
      nearCenter: true,
      hasEnglishStaff: true,
      hasFrenchStaff: true,
      ramadanFriendly: 'serves-lunch',
      closedDays: [],
      seatingTypes: ['indoor', 'terrace', 'beachfront'],
      paymentMethods: ['cash'],
      tags: ['halal', 'vegetarian', 'dry', 'breakfast', 'brunch', 'lunch', 'dinner', 'cafes-tea', 'cafe-pastry', 'juice', 'terrace', 'wifi', 'beach', 'delivery', 'family-friendly', 'step-free', 'price-mid', 'local-favorite'],
      isHiddenGem: false,
      isTemporarilyHidden: false,
      verificationStatus: 'verified'
    },
    ui: {
      name: 'Windy Bay',
      neighborhood: 'Taghazout Village',
      description: 'Breezy oceanfront cafe and restaurant directly overlooking the fishing boats on Taghazout sand beach, known for generous breakfast boards, fresh juices, thin-crust pizzas, and tagines.',
      customStory: "Set right along the Front de Mer promenade overlooking Taghazout's blue fishing skiffs, Windy Bay is a go-to sunny breakfast and casual lunch spot steps from the sand.",
      tip: 'Ask for a lower deck table by the railing in the morning to watch fishing boats come in; bring cash.',
      badge: 'local-favorite',
      bestDishes: ['Pizza Windy Bay', 'Healthy Fruit Smoothie Bowl', 'Smoked Salmon Eggs Benedict'],
      pros: [
        'Lower waterfront deck directly above the sand and fishing skiffs.',
        'Hearty morning breakfasts, fresh orange juice, and quick casual mains.',
        'Relaxed family-friendly vibe with Wi-Fi and step-free street entry.'
      ],
      cons: [
        'Cash only payment.',
        'Open waterfront terrace gets breezy in late afternoon swells.'
      ],
      knowBeforeYouGo: [
        'Cash only; no alcohol served.',
        'Ideal morning to sunset spot.'
      ],
      viewType: 'beach',
      languagesSpoken: ['Arabic', 'French', 'English'],
      bestTimeToVisit: 'Morning 09:00–11:30 for seaside breakfast',
      averageWaitMinutes: 10,
      exactAddressAndCoordinates: {
        address: 'Front de Mer, Taghazout 80022, Morocco',
        lat: 30.54492,
        lng: -9.71038
      },
      googleRating: 4.2,
      googleReviewCount: 1650,
      tripadvisorRating: 4.2,
      tripadvisorReviewCount: 430,
      theforkRating: 4.2,
      theforkReviewCount: 1650,
      restaurantguruRating: 4.2,
      restaurantguruReviewCount: 1650,
      openTime: '09:00',
      closeTime: '22:00',
      weeklySchedule: [
        { day: 'Monday', openTime: '09:00', closeTime: '22:00', isClosed: false },
        { day: 'Tuesday', openTime: '09:00', closeTime: '22:00', isClosed: false },
        { day: 'Wednesday', openTime: '09:00', closeTime: '22:00', isClosed: false },
        { day: 'Thursday', openTime: '09:00', closeTime: '22:00', isClosed: false },
        { day: 'Friday', openTime: '09:00', closeTime: '22:00', isClosed: false },
        { day: 'Saturday', openTime: '09:00', closeTime: '22:00', isClosed: false },
        { day: 'Sunday', openTime: '09:00', closeTime: '22:00', isClosed: false }
      ],
      seasonalHoursNote: 'Typically 09:00–22:00; opens from 08:00 and stays until 23:00 in summer surf season.',
      googleMapsUrl: 'https://maps.google.com/?q=Windy+Bay+Taghazout',
      reservationMethod: ['phone', 'website', 'walk-in'],
      reservationContact: '+212 528 200155',
      bookingUrl: '',
      whatsappNumber: '',
      website: 'https://windybaytaghazout.com',
      instagram: 'https://www.instagram.com/windybaytaghazout/',
      menu: { currency: 'MAD', lastUpdated: '2026-12-12', serviceChargeIncluded: true, sections: [] }
    },
    worries: [
      { id: 'financial-trust', title: 'Financial Trust', icon: 'receipt', tag: 'Posted Menu, Cash Only', tagColor: 'money', tone: 'good', description: 'Clearly printed English/French menu prices (~70–120 MAD mains); strictly cash only.', state: 'verified' },
      { id: 'health-safety', title: 'Health & Safety', icon: 'droplets', tag: 'Fresh Juices & Cooked Food', tagColor: 'water', tone: 'good', description: 'High breakfast turnover and freshly pressed juices; choose bottled water when ordering cold drinks.', state: 'verified' },
      { id: 'culinary-authenticity', title: 'Culinary Authenticity', icon: 'chef', tag: 'Casual Surf Cafe', tagColor: 'food', tone: 'good', description: 'Straightforward breakfasts, pizzas, and coastal tagines geared toward beachgoers rather than gourmet dining.', state: 'verified' },
      { id: 'comfort-environment', title: 'Comfort & Atmosphere', icon: 'megaphone', tag: 'Breezy Beachfront Deck', tagColor: 'safety', tone: 'good', description: 'Relaxed waterfront balcony over the boats; can feel windy in the afternoon and draws occasional beach vendors below.', state: 'verified' },
      { id: 'service-expectations', title: 'Service Expectations', icon: 'clock', tag: 'Laid-Back Cafe Pace', tagColor: 'safety', tone: 'good', description: 'Casual, friendly beachside staff; lingering over coffee is completely normal.', state: 'verified' }
    ],
    reviewsData: {
      sources: [
        { source: 'Google Maps', rating: 4.1, maxRating: 5, reviewCount: 2700 },
        { source: 'Restaurant Guru', rating: 4.0, maxRating: 5 }
      ],
      reviews: [
        {
          id: 'wb-rev-1',
          author: 'Google Maps Guest',
          gender: 'other',
          postedDate: '2026-09-11',
          source: 'Google Maps',
          rating: 4,
          sentiment: 'neutral',
          tags: ['Beach View', 'Pricing', 'Service'],
          text: "Okay food but beautiful views. Prices are on the touristy side, but you get nice beach views, cute cats, and service was friendly."
        },
        {
          id: 'wb-rev-2',
          author: 'Google Maps Guest',
          gender: 'other',
          postedDate: '2026-08-22',
          source: 'Google Maps',
          rating: 4,
          sentiment: 'good',
          tags: ['Vegan Options', 'Poke Bowl', 'Atmosphere'],
          text: "A handful of clearly marked vegan options. I had the Tokyo poke bowl, which was good and surprisingly filling."
        },
        {
          id: 'wb-rev-3',
          author: 'Restaurant Guru Diner',
          gender: 'other',
          postedDate: '2026-10-06',
          source: 'Restaurant Guru',
          rating: 4,
          sentiment: 'good',
          tags: ['Decor', 'Relaxed Vibe'],
          text: "Un décor mignon et une ambiance belle permettent aux clients de se détendre face à l'océan."
        }
      ]
    }
  },

  // ── 10. DAR JOSEPHINE ──
  {
    id: 'e-taghazout-10',
    city: 'taghazout',
    quiz: {
      lifestyle: 'balanced',
      groupTypes: ['couple', 'family', 'friends'],
      mealTypes: ['lunch', 'dinner'],
      experienceTypes: ['bistro', 'romantic', 'hidden-gem', 'traditional'],
      foodStyles: ['French-Moroccan', 'Moroccan', 'Mediterranean'],
      cuisineTags: ['moroccan-traditional', 'international'],
      archetypeAffinity: ['foodie', 'sensory-seeker', 'quiet-mystic', 'culture', 'relaxed'],
      vibeTags: ['romantic', 'intimate', 'quiet', 'courtyard', 'hidden-gem'],
      crowdLevel: 'quiet'
    },
    filter: {
      pricePerPerson: 15,
      isHalal: true,
      halalStatus: 'halal-certified',
      isVegetarianFriendly: true,
      servesAlcohol: false,
      alcoholPolicy: 'dry',
      wiFi: true,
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
      seatingTypes: ['indoor', 'garden', 'courtyard'],
      paymentMethods: ['cash'],
      tags: ['moroccan', 'halal', 'vegetarian', 'dry', 'lunch', 'dinner', 'traditional', 'courtyard', 'wifi', 'beach', 'couple', 'price-mid', 'hidden-gem', 'authentic'],
      isHiddenGem: true,
      isTemporarilyHidden: false,
      verificationStatus: 'verified'
    },
    ui: {
      name: 'Dar Josephine',
      neighborhood: 'Taghazout Village',
      description: 'Intimate, plant-filled courtyard restaurant tucked just off the main village road, serving refined French-Moroccan bistro cooking, pastilla, fresh-baked bread, and slow-cooked stews.',
      customStory: "Set inside a quiet bougainvillea-shaded garden away from Taghazout's beachfront buzz, Dar Josephine blends classic French bistro technique with southern Moroccan seasonal market produce.",
      tip: 'Dry establishment and cash only—call ahead for weekend dinner tables in the candlelit courtyard.',
      badge: 'hidden-gem',
      bestDishes: ['Slow-Roasted Beef Pastilla', 'French Beef Bourguignon', 'Goat Cheese & Olive Tart'],
      pros: [
        'Tranquil, candlelit courtyard patio ideal for quiet dinners.',
        'Thoughtful French-Moroccan home-style cooking and homemade desserts.',
        'Attentive, discreet hospitality away from busy surf bars.'
      ],
      cons: [
        'Cash only payment and dry (no alcohol served).',
        'No ocean view—set in an enclosed garden courtyard.'
      ],
      knowBeforeYouGo: [
        'Cash only; no alcohol license.',
        'Small courtyard dining room—phone reservations helpful at dinner.'
      ],
      viewType: 'garden',
      languagesSpoken: ['Arabic', 'French', 'English'],
      bestTimeToVisit: 'Evening dinner around 19:30 in the quiet courtyard',
      averageWaitMinutes: 5,
      exactAddressAndCoordinates: {
        address: 'Rue Principale, Derb Souk, Taghazout 80022, Morocco',
        lat: 30.54545,
        lng: -9.70792
      },
      googleRating: 4.6,
      googleReviewCount: 520,
      tripadvisorRating: 4.6,
      tripadvisorReviewCount: 210,
      theforkRating: 4.6,
      theforkReviewCount: 520,
      restaurantguruRating: 4.6,
      restaurantguruReviewCount: 520,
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
      seasonalHoursNote: 'Open daily 12:00–23:30.',
      googleMapsUrl: 'https://maps.google.com/?q=Dar+Josephine+Taghazout',
      reservationMethod: ['phone', 'walk-in'],
      reservationContact: '+212 628 295122',
      bookingUrl: '',
      whatsappNumber: '+212628295122',
      website: 'not-available',
      instagram: 'not-available',
      menu: { currency: 'MAD', lastUpdated: '2026-12-12', serviceChargeIncluded: true, sections: [] }
    },
    worries: [
      { id: 'financial-trust', title: 'Financial Trust', icon: 'receipt', tag: 'Fixed Menu, Cash Only', tagColor: 'money', tone: 'good', description: 'Clearly priced bistro menu (~100–160 MAD); cash only with no surprise service extras.', state: 'verified' },
      { id: 'health-safety', title: 'Health & Safety', icon: 'droplets', tag: 'Hygienic Home Kitchen', tagColor: 'water', tone: 'good', description: 'Clean, small-batch boutique kitchen preparing stews, salads, and pastries fresh daily.', state: 'verified' },
      { id: 'culinary-authenticity', title: 'Culinary Authenticity', icon: 'chef', tag: 'French-Moroccan Bistro', tagColor: 'food', tone: 'good', description: 'Authentic artisanal preparation blending French bistro stews and tarts with Moroccan pastillas and tagines.', state: 'verified' },
      { id: 'comfort-environment', title: 'Comfort & Atmosphere', icon: 'megaphone', tag: 'Quiet Garden Oasis', tagColor: 'safety', tone: 'good', description: 'Calm, leafy enclosed patio shielded from Taghazout street noise and touting.', state: 'verified' },
      { id: 'service-expectations', title: 'Service Expectations', icon: 'clock', tag: 'Unhurried Bistro Pace', tagColor: 'safety', tone: 'good', description: 'Attentive, personal service well suited for a relaxed 90-minute dinner rather than a rushed bite.', state: 'verified' }
    ],
    reviewsData: { sources: [], reviews: [] }
  },

  // ── 11. CAFE MOUJA ──
  {
    id: 'e-taghazout-11',
    city: 'taghazout',
    quiz: {
      lifestyle: 'balanced',
      groupTypes: ['solo', 'couple', 'friends'],
      mealTypes: ['breakfast', 'brunch', 'lunch', 'afternoon-tea', 'flexible'],
      experienceTypes: ['cafes-tea', 'casual'],
      foodStyles: ['Cafe & Pastry', 'Mediterranean', 'Vegetarian/Vegan'],
      cuisineTags: ['cafe-pastry', 'international'],
      archetypeAffinity: ['modern-nomad', 'nomad', 'adventure', 'relaxed', 'foodie'],
      vibeTags: ['relaxed', 'sunset-view', 'local-favorite', 'step-free'],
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
      nearMedina: false,
      nearBeach: true,
      nearCenter: true,
      hasEnglishStaff: true,
      hasFrenchStaff: true,
      ramadanFriendly: 'serves-lunch',
      closedDays: [],
      seatingTypes: ['indoor', 'terrace'],
      paymentMethods: ['cash', 'credit_card', 'visa', 'mastercard'],
      tags: ['halal', 'vegetarian', 'dry', 'breakfast', 'brunch', 'lunch', 'afternoon-tea', 'cafes-tea', 'cafe-pastry', 'coffee', 'juice', 'terrace', 'wifi', 'beach', 'parking', 'step-free', 'budget', 'price-budget', 'local-favorite'],
      isHiddenGem: false,
      isTemporarilyHidden: false,
      verificationStatus: 'verified'
    },
    ui: {
      name: 'Cafe Mouja',
      neighborhood: 'Hash Point',
      description: 'Surf Maroc daytime cafe overlooking Hash Point surf break, serving acai bowls, protein wraps, sourdough avocado toast, cold-pressed juices, and specialty espresso.',
      customStory: 'Perched directly above the rocky point of Hash Point, Cafe Mouja pairs clean surf-cafe nutrition with sunny ocean terrace seating for post-session smoothies and espresso.',
      tip: 'Closes at 20:00—best visited for post-morning surf brunch or afternoon coffee while watching sets roll across Hash Point.',
      badge: 'local-favorite',
      bestDishes: ['Mighty Green Protein Bowl', 'Avocado Toast with Poached Egg', 'Cold-Pressed Ginger Turmeric Shot'],
      pros: [
        'Terrace view directly overlooking the Hash Point surf break.',
        'Credit cards accepted alongside good Wi-Fi.',
        'Clean, nutrient-dense wraps, bowls, and cold-pressed juices.'
      ],
      cons: [
        'Closes at 20:00 (not a late-night dinner spot) and serves no alcohol.',
        'Outdoor terrace fills quickly on sunny mornings.'
      ],
      knowBeforeYouGo: [
        'Closes daily at 20:00.',
        'Cards and cash accepted.'
      ],
      viewType: 'ocean',
      languagesSpoken: ['Arabic', 'French', 'English'],
      bestTimeToVisit: 'Morning 08:30–11:30 right after morning surf session',
      averageWaitMinutes: 10,
      exactAddressAndCoordinates: {
        address: "Route d'Essaouira, Hash Point, Taghazout 80022, Morocco",
        lat: 30.54822,
        lng: -9.71035
      },
      googleRating: 4.4,
      googleReviewCount: 880,
      tripadvisorRating: 4.4,
      tripadvisorReviewCount: 290,
      theforkRating: 4.4,
      theforkReviewCount: 880,
      restaurantguruRating: 4.4,
      restaurantguruReviewCount: 880,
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
      seasonalHoursNote: 'Open daily 08:00–20:00.',
      googleMapsUrl: 'https://maps.google.com/?q=Cafe+Mouja+Taghazout',
      reservationMethod: ['walk-in'],
      reservationContact: '',
      bookingUrl: '',
      whatsappNumber: '',
      website: 'https://www.surfmaroc.com',
      instagram: 'https://www.instagram.com/surfmaroc/',
      menu: { currency: 'MAD', lastUpdated: '2026-12-12', serviceChargeIncluded: true, sections: [] }
    },
    worries: [
      { id: 'financial-trust', title: 'Financial Trust', icon: 'receipt', tag: 'Fixed Board & Cards', tagColor: 'money', tone: 'good', description: 'Transparent counter pricing (~60–110 MAD for bowls and wraps) with cards and cash accepted.', state: 'verified' },
      { id: 'health-safety', title: 'Health & Safety', icon: 'droplets', tag: 'Filtered Juices & Wash', tagColor: 'water', tone: 'good', description: 'Operated by Surf Maroc with filtered water for cold-pressed juices, smoothies, and fresh raw produce.', state: 'verified' },
      { id: 'culinary-authenticity', title: 'Culinary Authenticity', icon: 'chef', tag: 'Modern Surf Cafe', tagColor: 'food', tone: 'good', description: 'Australian-style surf brunch cafe rather than traditional Moroccan cuisine; ingredients are fresh and wholesome.', state: 'verified' },
      { id: 'comfort-environment', title: 'Comfort & Atmosphere', icon: 'megaphone', tag: 'Sunny Hash Point View', tagColor: 'safety', tone: 'good', description: 'Open coastal deck with zero touts; bright sun and ocean wind can make midday seating warm.', state: 'verified' },
      { id: 'service-expectations', title: 'Service Expectations', icon: 'clock', tag: 'Efficient Counter Flow', tagColor: 'safety', tone: 'good', description: 'Friendly English-speaking surf staff; smoothies and brunch plates come out reliably in 10–15 minutes.', state: 'verified' }
    ],
    reviewsData: { sources: [], reviews: [] }
  },

  // ── 12. BOHEMIAN BERBER BAR ──
  {
    id: 'e-taghazout-12',
    city: 'taghazout',
    quiz: {
      lifestyle: 'balanced',
      groupTypes: ['solo', 'couple', 'friends'],
      mealTypes: ['drinks', 'dinner', 'late-night', 'flexible'],
      experienceTypes: ['lounge', 'beach-club', 'seafood', 'romantic'],
      foodStyles: ['Mediterranean', 'Seafood'],
      cuisineTags: ['seafood', 'international'],
      archetypeAffinity: ['social-collector', 'sensory-seeker', 'modern-nomad', 'relaxed'],
      vibeTags: ['sunset-view', 'romantic', 'bustling', 'local-favorite'],
      crowdLevel: 'bustling'
    },
    filter: {
      pricePerPerson: 16,
      isHalal: true,
      halalStatus: 'likely-halal-food',
      isVegetarianFriendly: true,
      servesAlcohol: true,
      alcoholPolicy: 'serves-alcohol',
      wiFi: true,
      airConditioning: false,
      wheelchairAccessible: false,
      hasDelivery: false,
      hasParking: false,
      nearMedina: false,
      nearBeach: true,
      nearCenter: true,
      hasEnglishStaff: true,
      hasFrenchStaff: true,
      ramadanFriendly: 'closed',
      closedDays: [],
      seatingTypes: ['terrace', 'beachfront', 'outdoor'],
      paymentMethods: ['cash', 'credit_card', 'visa', 'mastercard'],
      tags: ['halal', 'vegetarian', 'alcohol', 'dinner', 'late-night', 'drinks', 'seafood', 'cocktails', 'terrace', 'sunset-view', 'wifi', 'beach', 'couple', 'friends', 'price-mid', 'local-favorite'],
      isHiddenGem: false,
      isTemporarilyHidden: false,
      verificationStatus: 'verified'
    },
    ui: {
      name: 'Bohemian Berber Bar',
      neighborhood: 'Panoramas',
      description: 'Open-air seaside lounge perched on the coastal rocks north toward Panoramas, serving sunset cocktails, cold beer, grilled calamari, and sharing tapas above the tide.',
      customStory: 'Carved into the rocky Atlantic ledge on the northern edge of town at Dfrost Almugar, Bohemian Berber Bar arranges low rugs and wicker lanterns directly above the breaking swell.',
      tip: 'Opens at 16:00—arrive before 17:15 to claim a cliffside cushion before sunset; closed or dry during Ramadan.',
      badge: 'local-favorite',
      bestDishes: ['Tapas Sharing Platter', 'Fried Calamari with Alioli', 'Taghazout Sunset Spritz'],
      pros: [
        'Dramatic water-edge setting right above the rocks at sunset.',
        'Licensed bar with chilled wine, beer, and spritzes.',
        'Good sharing tapas and crispy fried seafood plates.'
      ],
      cons: [
        'First-come cushion seating fills fast around 17:30.',
        'Uneven rock steps make access unsuitable for mobility devices; sea spray on big swells.'
      ],
      knowBeforeYouGo: [
        'Opens daily at 16:00.',
        'Expect ocean mist on large swell days and limited seating during Ramadan.'
      ],
      viewType: 'ocean',
      languagesSpoken: ['Arabic', 'French', 'English'],
      bestTimeToVisit: '17:00 for sunset cocktails on the sea rocks',
      averageWaitMinutes: 15,
      exactAddressAndCoordinates: {
        address: 'Front de Mer Nord, Taghazout 80022, Morocco',
        lat: 30.54715,
        lng: -9.70992
      },
      googleRating: 4.5,
      googleReviewCount: 480,
      tripadvisorRating: 4.5,
      tripadvisorReviewCount: 190,
      theforkRating: 4.5,
      theforkReviewCount: 480,
      restaurantguruRating: 4.5,
      restaurantguruReviewCount: 480,
      openTime: '16:00',
      closeTime: '23:00',
      weeklySchedule: [
        { day: 'Monday', openTime: '16:00', closeTime: '23:00', isClosed: false },
        { day: 'Tuesday', openTime: '16:00', closeTime: '23:00', isClosed: false },
        { day: 'Wednesday', openTime: '16:00', closeTime: '23:00', isClosed: false },
        { day: 'Thursday', openTime: '16:00', closeTime: '23:00', isClosed: false },
        { day: 'Friday', openTime: '16:00', closeTime: '23:00', isClosed: false },
        { day: 'Saturday', openTime: '16:00', closeTime: '23:00', isClosed: false },
        { day: 'Sunday', openTime: '16:00', closeTime: '23:00', isClosed: false }
      ],
      seasonalHoursNote: 'Afternoon/evening venue opening at 16:00 daily; bar hours may alter during Ramadan.',
      googleMapsUrl: 'https://maps.google.com/?q=Bohemian+Berber+Bar+Taghazout',
      reservationMethod: ['phone', 'walk-in'],
      reservationContact: '+212 662 110300',
      bookingUrl: '',
      whatsappNumber: '+212662110300',
      website: 'https://www.dfrostsurfandyoga.com',
      instagram: 'not-available',
      menu: { currency: 'MAD', lastUpdated: '2026-12-12', serviceChargeIncluded: true, sections: [] }
    },
    worries: [
      { id: 'financial-trust', title: 'Financial Trust', icon: 'receipt', tag: 'Bar List & Cards', tagColor: 'money', tone: 'good', description: 'Posted cocktail and tapas prices (expect resort-tier bar pricing); cash and credit cards accepted.', state: 'verified' },
      { id: 'health-safety', title: 'Health & Safety', icon: 'droplets', tag: 'Licensed Resort Bar', tagColor: 'water', tone: 'good', description: 'Managed under Dfrost hospitality protocols using commercial bar ice and freshly cooked tapas plates.', state: 'verified' },
      { id: 'culinary-authenticity', title: 'Culinary Authenticity', icon: 'chef', tag: 'Sunset Tapas Bar', tagColor: 'food', tone: 'good', description: 'Focused on drinks, calamari, and coastal sharing plates rather than full traditional Moroccan meals.', state: 'verified' },
      { id: 'comfort-environment', title: 'Comfort & Atmosphere', icon: 'megaphone', tag: 'Rocky Open-Air Deck', tagColor: 'alert', tone: 'caution', description: 'Dramatic cliffside cushions with zero touts, though rocky steps, evening wind, and occasional swell spray require care.', state: 'verified' },
      { id: 'service-expectations', title: 'Service Expectations', icon: 'clock', tag: 'Relaxed Bar Pace', tagColor: 'safety', tone: 'good', description: 'Friendly bar staff; walk-in seating fills quickly around sunset so expect brief wait times at 18:00.', state: 'verified' }
    ],
    reviewsData: { sources: [], reviews: [] }
  },
  {
    id: 'e-taghazout-13',
    city: 'taghazout',
    quiz: {
      lifestyle: 'lean',
      groupTypes: ['solo', 'couple', 'family', 'friends', 'kids-friendly'],
      mealTypes: ['breakfast', 'lunch', 'dinner', 'late-night'],
      experienceTypes: ['casual', 'traditional'],
      foodStyles: ['Moroccan', 'Tagine & Couscous', 'Grill & BBQ'],
      cuisineTags: ['moroccan-traditional'],
      archetypeAffinity: ['budget', 'culture', 'foodie', 'first-timer', 'sensory-seeker'],
      vibeTags: ['authentic', 'local-favorite', 'bustling', 'family-friendly'],
      crowdLevel: 'balanced'
    },
    filter: {
      pricePerPerson: 5.5,
      isHalal: true,
      halalStatus: 'halal-certified',
      isVegetarianFriendly: true,
      servesAlcohol: false,
      alcoholPolicy: 'dry',
      wiFi: false,
      airConditioning: false,
      wheelchairAccessible: false,
      hasDelivery: true,
      hasParking: false,
      nearMedina: false,
      nearBeach: true,
      nearCenter: true,
      hasEnglishStaff: true,
      hasFrenchStaff: true,
      ramadanFriendly: 'special-ftour',
      closedDays: [],
      seatingTypes: ['indoor', 'street-side'],
      paymentMethods: ['cash'],
      tags: ['moroccan', 'halal', 'vegetarian', 'dry', 'breakfast', 'lunch', 'dinner', 'late-night', 'traditional', 'family-friendly', 'budget', 'price-budget', 'local-favorite', 'authentic', 'delivery'],
      isHiddenGem: false,
      isTemporarilyHidden: false,
      verificationStatus: 'verified'
    },
    ui: {
      name: 'Taghazout Tajine Palace',
      neighborhood: 'Taghazout Village',
      description: 'Busy neighborhood Moroccan kitchen along the main Taghazout road known for low-cost clay-pot tagines, grilled skewers, and fresh khobz bread from breakfast through late evening.',
      customStory: 'Built for hungry surfers and local tradespeople, Taghazout Tajine Palace keeps bubbling charcoal braziers lined along the front counter with lemon chicken and beef-prune clay pots.',
      tip: 'Order the slow-simmered beef and prune tagine with fresh khobz bread; bring Moroccan Dirham cash.',
      badge: 'local',
      bestDishes: ['Berber Beef and Prune Tagine', 'Lemon Chicken Tagine', 'Freshly Cooked Harira Soup'],
      pros: [
        'Very economical local clay-pot tagines (~45–75 MAD) with generous portions.',
        'Long daily hours from 08:00 morning tea and omelettes until 23:30.',
        'Fast table turnover ideal after an afternoon surf session.'
      ],
      cons: [
        'Cash only payment—no card machine.',
        'Roadside setup along Route Nationale 1 with no direct ocean view.'
      ],
      knowBeforeYouGo: [
        'Bring cash before ordering.',
        'Peak dinner crowds arrive between 19:30 and 21:30.'
      ],
      viewType: 'street',
      languagesSpoken: ['Arabic', 'French', 'English'],
      bestTimeToVisit: 'Early lunch at 12:30 or late dinner around 21:00',
      averageWaitMinutes: 5,
      exactAddressAndCoordinates: {
        address: 'Route Nationale 1, Taghazout 80022, Morocco',
        lat: 30.54512,
        lng: -9.70788
      },
      googleRating: 4.6,
      googleReviewCount: 1300,
      tripadvisorRating: 4.5,
      tripadvisorReviewCount: 420,
      theforkRating: 4.6,
      theforkReviewCount: 1300,
      restaurantguruRating: 4.6,
      restaurantguruReviewCount: 1300,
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
      seasonalHoursNote: 'Open daily from morning breakfast through late-night tagine service.',
      googleMapsUrl: 'https://maps.google.com/?q=Taghazout+Tajine+Palace',
      reservationMethod: ['walk-in'],
      reservationContact: '',
      bookingUrl: '',
      whatsappNumber: '',
      website: 'not-available',
      instagram: 'not-available',
      menu: { currency: 'MAD', lastUpdated: '2026-12-12', serviceChargeIncluded: true, sections: [] }
    },
    worries: [
      { id: 'financial-trust', title: 'Financial Trust', icon: 'receipt', tag: 'Low Fixed Prices', tagColor: 'money', tone: 'good', description: 'Straightforward budget village menu (~45–75 MAD per tagine) with posted prices and no hidden extras; cash only.', state: 'verified' },
      { id: 'health-safety', title: 'Health & Safety', icon: 'droplets', tag: 'Thoroughly Boiled Clay Pots', tagColor: 'water', tone: 'good', description: 'High turnover ensures tagines are cooked fresh and served piping hot; stick to sealed bottled water or mint tea.', state: 'verified' },
      { id: 'culinary-authenticity', title: 'Culinary Authenticity', icon: 'chef', tag: 'Classic Clay-Pot Kitchen', tagColor: 'food', tone: 'good', description: 'Traditional slow-simmered Moroccan tagines, harira soup, and charcoal skewers without tourist-menu shortcuts.', state: 'verified' },
      { id: 'comfort-environment', title: 'Comfort & Atmosphere', icon: 'megaphone', tag: 'Casual Main-Road Diner', tagColor: 'safety', tone: 'good', description: 'Bustling no-frills sidewalk and indoor tables near the main road; expect passing vehicle noise on street-side seats.', state: 'verified' },
      { id: 'service-expectations', title: 'Service Expectations', icon: 'clock', tag: 'Fast Walk-In Service', tagColor: 'safety', tone: 'good', description: 'Walk-in counter rhythm where pre-simmered base tagines arrive quickly alongside warm bread.', state: 'verified' }
    ],
    reviewsData: { sources: [], reviews: [] }
  },
  {
    id: 'e-taghazout-14',
    city: 'taghazout',
    quiz: {
      lifestyle: 'lean',
      groupTypes: ['solo', 'friends'],
      mealTypes: ['lunch', 'dinner', 'late-night', 'snack'],
      experienceTypes: ['street-food', 'casual', 'hidden-gem'],
      foodStyles: ['Moroccan', 'Grill & BBQ'],
      cuisineTags: ['moroccan-traditional'],
      archetypeAffinity: ['budget', 'adventure', 'foodie', 'modern-nomad'],
      vibeTags: ['bustling', 'hole-in-wall', 'local-favorite', 'authentic'],
      crowdLevel: 'bustling'
    },
    filter: {
      pricePerPerson: 3.5,
      isHalal: true,
      halalStatus: 'halal-certified',
      isVegetarianFriendly: false,
      servesAlcohol: false,
      alcoholPolicy: 'dry',
      wiFi: false,
      airConditioning: false,
      wheelchairAccessible: false,
      hasDelivery: true,
      hasParking: true,
      nearMedina: false,
      nearBeach: true,
      nearCenter: true,
      hasEnglishStaff: false,
      hasFrenchStaff: true,
      ramadanFriendly: 'special-ftour',
      closedDays: [],
      seatingTypes: ['indoor', 'street-side'],
      paymentMethods: ['cash'],
      tags: ['moroccan', 'halal', 'dry', 'lunch', 'dinner', 'late-night', 'snack', 'street-food', 'grill', 'delivery', 'parking', 'budget', 'price-budget', 'hole-in-wall', 'hidden-gem', 'local-favorite', 'authentic'],
      isHiddenGem: true,
      isTemporarilyHidden: false,
      verificationStatus: 'verified'
    },
    ui: {
      name: 'Snack Ida Omahmod',
      neighborhood: 'Taghazout Village',
      description: 'Famous late-night Moroccan street-grill counter in central Taghazout serving charcoal-seared kefta sandwiches, merguez baguettes, and fries past midnight.',
      customStory: 'Operating around a smoky open charcoal counter, Snack Ida Omahmod stays buzzing long after village restaurants close, feeding local surfers and night owls.',
      tip: 'Ask for the spiced kefta mixed sandwich with fries and harissa; mostly takeaway with minimal counter stools.',
      badge: 'local',
      bestDishes: ['Spiced Kofta Sandwich', 'Merguez Sausage Skewers', 'Fresh Fries Box'],
      pros: [
        'Cheapest hot late-night street eats in Taghazout (~25–40 MAD per sandwich).',
        'Open daily until 01:30 AM for post-sunset and midnight hunger.',
        'Meats seared fresh over open charcoal coals right in front of you.'
      ],
      cons: [
        'Minimal seating—expect to stand or take food away.',
        'Cash only and minimal vegetarian options.'
      ],
      knowBeforeYouGo: [
        'Cash only.',
        'Specify mild or spicy harissa when ordering sandwiches.'
      ],
      viewType: 'street',
      languagesSpoken: ['Arabic', 'French'],
      bestTimeToVisit: 'Late evening between 21:00 and 00:30',
      averageWaitMinutes: 5,
      exactAddressAndCoordinates: {
        address: 'Rue Centrale, Taghazout 80022, Morocco',
        lat: 30.54471,
        lng: -9.70761
      },
      googleRating: 4.5,
      googleReviewCount: 380,
      tripadvisorRating: 4.4,
      tripadvisorReviewCount: 95,
      theforkRating: 4.5,
      theforkReviewCount: 380,
      restaurantguruRating: 4.5,
      restaurantguruReviewCount: 380,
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
      seasonalHoursNote: 'Late-night charcoal grill stays open daily until 01:30.',
      googleMapsUrl: 'https://maps.google.com/?q=Snack+Ida+Omahmod+Taghazout',
      reservationMethod: ['walk-in'],
      reservationContact: '',
      bookingUrl: '',
      whatsappNumber: '',
      website: 'not-available',
      instagram: 'not-available',
      menu: { currency: 'MAD', lastUpdated: '2026-12-12', serviceChargeIncluded: true, sections: [] }
    },
    worries: [
      { id: 'financial-trust', title: 'Financial Trust', icon: 'receipt', tag: 'Street-Snack Pricing', tagColor: 'money', tone: 'good', description: 'Same local pricing charged to Taghazout residents (~25–40 MAD); cash only, pay on pickup.', state: 'verified' },
      { id: 'health-safety', title: 'Health & Safety', icon: 'droplets', tag: 'Fresh Coal-Grilled Meats', tagColor: 'water', tone: 'caution', description: 'High meat turnover seared thoroughly over open coals; street-snack prep so skip raw salad toppings if you have a sensitive stomach.', state: 'verified' },
      { id: 'culinary-authenticity', title: 'Culinary Authenticity', icon: 'chef', tag: 'Genuine Moroccan Snack', tagColor: 'food', tone: 'good', description: 'Classic street-style seasoned kefta, merguez sausages, and fries stuffed into warm local bread.', state: 'verified' },
      { id: 'comfort-environment', title: 'Comfort & Atmosphere', icon: 'megaphone', tag: 'Takeaway Counter Only', tagColor: 'safety', tone: 'caution', description: 'Noisy, smoky roadside counter with almost no sit-down room—best taken back to the beach or accommodation.', state: 'verified' },
      { id: 'service-expectations', title: 'Service Expectations', icon: 'clock', tag: 'Quick Order Pickup', tagColor: 'safety', tone: 'good', description: 'Walk-up counter with French and Darija spoken; point to toppings if language is a barrier.', state: 'verified' }
    ],
    reviewsData: { sources: [], reviews: [] }
  },
  {
    id: 'e-taghazout-15',
    city: 'taghazout',
    quiz: {
      lifestyle: 'lean',
      groupTypes: ['solo', 'couple', 'family', 'friends', 'kids-friendly'],
      mealTypes: ['lunch', 'dinner', 'snack'],
      experienceTypes: ['casual', 'bistro'],
      foodStyles: ['International', 'Grill & BBQ', 'Mediterranean'],
      cuisineTags: ['international'],
      archetypeAffinity: ['adventure', 'relaxed', 'budget', 'modern-nomad', 'sensory-seeker'],
      vibeTags: ['sunset-view', 'relaxed', 'local-favorite', 'step-free'],
      crowdLevel: 'balanced'
    },
    filter: {
      pricePerPerson: 8,
      isHalal: true,
      halalStatus: 'halal-certified',
      isVegetarianFriendly: true,
      servesAlcohol: false,
      alcoholPolicy: 'dry',
      wiFi: true,
      airConditioning: false,
      wheelchairAccessible: true,
      hasDelivery: true,
      hasParking: true,
      nearMedina: false,
      nearBeach: true,
      nearCenter: false,
      hasEnglishStaff: true,
      hasFrenchStaff: true,
      ramadanFriendly: 'special-ftour',
      closedDays: [],
      seatingTypes: ['indoor', 'terrace'],
      paymentMethods: ['cash'],
      tags: ['halal', 'vegetarian', 'dry', 'lunch', 'dinner', 'snack', 'grill', 'terrace', 'sunset-view', 'wifi', 'beach', 'delivery', 'parking', 'family-friendly', 'wheelchair-accessible', 'step-free', 'budget', 'price-budget', 'local-favorite'],
      isHiddenGem: false,
      isTemporarilyHidden: false,
      verificationStatus: 'verified'
    },
    ui: {
      name: 'Sunset Burger',
      neighborhood: 'Anchor Point',
      description: 'Laid-back surfer burger spot along the coastal road to Anchor Point serving hearty grilled beef burgers, crispy chicken burgers, and sweet potato fries overlooking Atlantic swells.',
      customStory: 'Set along the headland north of the main village, Sunset Burger became a reliable post-surf refueling stop as waves roll past the point break.',
      tip: 'Grab a sea-facing window seat around 18:00 to watch Anchor Point swells at golden hour; bring cash.',
      badge: 'local-favorite',
      bestDishes: ['Classic Cheese Burger', 'Spicy Crispy Chicken Burger', 'Sweet Potato Fries'],
      pros: [
        'Coastal headland location near Anchor Point with ocean sunset views.',
        'Filling post-surf burgers and sweet potato fries at moderate prices.',
        'Step-free ground-floor access, Wi-Fi, and easy roadside parking.'
      ],
      cons: [
        'Cash only payment—no cards accepted.',
        '10–15 minute walk north from the center of Taghazout Village.'
      ],
      knowBeforeYouGo: [
        'Cash only payment.',
        'Expect casual diner pace—burgers are cooked fresh to order.'
      ],
      viewType: 'ocean',
      languagesSpoken: ['Arabic', 'French', 'English'],
      bestTimeToVisit: '18:00–19:30 for sunset swell watching',
      averageWaitMinutes: 10,
      exactAddressAndCoordinates: {
        address: "Route d'Anchor Point, Taghazout 80022, Morocco",
        lat: 30.5491,
        lng: -9.71115
      },
      googleRating: 4.3,
      googleReviewCount: 650,
      tripadvisorRating: 4.3,
      tripadvisorReviewCount: 180,
      theforkRating: 4.3,
      theforkReviewCount: 650,
      restaurantguruRating: 4.3,
      restaurantguruReviewCount: 650,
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
      seasonalHoursNote: 'Open daily from 12:00 through 23:00.',
      googleMapsUrl: 'https://maps.google.com/?q=Sunset+Burger+Taghazout',
      reservationMethod: ['walk-in'],
      reservationContact: '',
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
            id: 'sunset-standard',
            title: 'Standard Burgers (with Fries)',
            titleEn: 'Classic Burgers (Served with Fries)',
            description: 'Single patty prices shown; double patties range 60–75 MAD. Cash only.',
            items: [
              { id: 'sunset-cheeseburger', name: 'Cheeseburger', nameEn: 'Cheeseburger', description: 'Classic beef cheeseburger with fries (double: 60 MAD).', price: 40, dietary: ['halal'] },
              { id: 'sunset-chef', name: 'Chef Burger', nameEn: 'Chef Burger', description: 'House-seasoned beef burger with fries (double: 60 MAD).', price: 40, dietary: ['halal'] },
              { id: 'sunset-chicken', name: 'Chicken Burger', nameEn: 'Chicken Burger', description: 'Grilled chicken burger with fries (double: 60 MAD).', price: 40, dietary: ['halal'] },
              { id: 'sunset-arabian', name: 'Arabian Burger', nameEn: 'Arabian Spicy Burger', description: 'Beef burger with spicy sauce and fries (double: 60 MAD).', price: 40, isSpicy: true, dietary: ['halal'] },
              { id: 'sunset-pepper', name: 'Pepper Burger', nameEn: 'Pepper Sauce Burger', description: 'Grilled patty topped with pepper sauce (double: 65 MAD).', price: 45, dietary: ['halal'] },
              { id: 'sunset-hawaiian', name: 'Hawaiian Burger', nameEn: 'Hawaiian Burger', description: 'Smoked turkey, pineapple, and fries (double: 65 MAD).', price: 45, dietary: ['halal'] },
              { id: 'sunset-vegetarian', name: 'Vegetarian Burger', nameEn: 'Vegetarian Burger', description: 'Two crispy potato patties, cheese, and egg.', price: 50, dietary: ['halal', 'vegetarian'] },
              { id: 'sunset-signature', name: 'Sunset Burger', nameEn: 'Sunset Signature Burger', description: 'Smoked turkey, melted cheese, egg, and fries (double: 75 MAD).', price: 50, isSignature: true, dietary: ['halal'] }
            ]
          },
          {
            id: 'sunset-specials',
            title: 'Special Burgers (with Fries)',
            titleEn: 'Special & Double Burgers',
            description: 'Specialty toppings with double options generally 75–90 MAD.',
            items: [
              { id: 'sunset-chicken-goat', name: 'Chicken Goat Cheese', nameEn: 'Chicken & Goat Cheese Burger', description: 'Chicken fillet topped with tangy goat cheese (double: 75 MAD).', price: 55, dietary: ['halal'] },
              { id: 'sunset-french', name: 'French Burger', nameEn: 'French Blue Cheese Burger', description: 'Beef patty with blue cheese sauce (double: 75 MAD).', price: 55, dietary: ['halal'] },
              { id: 'sunset-californian', name: 'Californian Burger', nameEn: 'Californian Avocado Burger', description: 'Avocado, crispy onions, and house sauce (double: 80 MAD).', price: 60, dietary: ['halal'] },
              { id: 'sunset-italian', name: 'Italian Burger', nameEn: 'Italian Mozzarella & Pesto Burger', description: 'Melted mozzarella, basil pesto, and fries (double: 80 MAD).', price: 60, dietary: ['halal'] },
              { id: 'sunset-vegan', name: 'Vegan Burger', nameEn: 'Vegan Burger', description: 'Plant-based patty served with fries (double: 85 MAD).', price: 60, dietary: ['halal', 'vegan', 'dairy-free'] },
              { id: 'sunset-buffalo', name: 'Buffalo Burger', nameEn: 'Buffalo Burger', description: 'Tangy buffalo-style burger with fries (double: 80 MAD).', price: 60, isSpicy: true, dietary: ['halal'] },
              { id: 'sunset-chicken-crispy', name: 'Chicken Crispy Burger', nameEn: 'Crispy Chicken Burger', description: 'Crunchy fried chicken fillet burger (double: 90 MAD).', price: 65, dietary: ['halal'] },
              { id: 'sunset-brie', name: 'Brie Burger', nameEn: 'Brie Cheese Burger', description: 'Melted creamy brie topping (double: 90 MAD).', price: 70, dietary: ['halal'] },
              { id: 'sunset-country', name: 'Country Burger', nameEn: 'Country BBQ Burger', description: 'Halal bacon, smoky BBQ sauce, and fries (double: 90 MAD).', price: 70, dietary: ['halal'] },
              { id: 'sunset-monster', name: 'Monster Burger', nameEn: 'Monster 250g Beef Burger', description: 'Big 250g beef patty with double cheese and fries.', price: 90, isSignature: true, dietary: ['halal'] }
            ]
          }
        ]
      }
    },
    worries: [
      { id: 'financial-trust', title: 'Financial Trust', icon: 'receipt', tag: 'Fixed Board Prices', tagColor: 'money', tone: 'good', description: 'Posted burger combo prices (~65–95 MAD) with no surprise add-ons; strictly cash only.', state: 'verified' },
      { id: 'health-safety', title: 'Health & Safety', icon: 'droplets', tag: 'Cooked-to-Order Grill', tagColor: 'water', tone: 'good', description: 'Hot flat-top burgers and fried sides cooked thoroughly to order; stick to bottled drinks.', state: 'verified' },
      { id: 'culinary-authenticity', title: 'Culinary Authenticity', icon: 'chef', tag: 'International Surf Diner', tagColor: 'food', tone: 'good', description: 'All-halal beef, chicken, and veggie burgers tailored to surfers rather than traditional Moroccan cuisine.', state: 'verified' },
      { id: 'comfort-environment', title: 'Comfort & Atmosphere', icon: 'megaphone', tag: 'Ocean-View Casual Spot', tagColor: 'safety', tone: 'good', description: 'Step-free surf-diner seating overlooking Anchor Point with cool Atlantic evening breezes.', state: 'verified' },
      { id: 'service-expectations', title: 'Service Expectations', icon: 'clock', tag: 'Fresh Grill Wait', tagColor: 'safety', tone: 'good', description: 'Friendly surf-town staff; allow 10–15 minutes at sunset peak since patties are grilled fresh.', state: 'verified' }
    ],
    reviewsData: { sources: [], reviews: [] }
  },
  {
    id: 'e-taghazout-16',
    city: 'taghazout',
    quiz: {
      lifestyle: 'lean',
      groupTypes: ['solo', 'couple', 'family', 'friends'],
      mealTypes: ['breakfast', 'lunch', 'dinner', 'afternoon-tea'],
      experienceTypes: ['casual', 'traditional', 'cafes-tea', 'hidden-gem'],
      foodStyles: ['Moroccan', 'Berber', 'Tagine & Couscous'],
      cuisineTags: ['moroccan-traditional'],
      archetypeAffinity: ['budget', 'culture', 'foodie', 'first-timer', 'quiet-mystic'],
      vibeTags: ['authentic', 'hidden-gem', 'local-favorite', 'relaxed'],
      crowdLevel: 'balanced'
    },
    filter: {
      pricePerPerson: 6.5,
      isHalal: true,
      halalStatus: 'halal-certified',
      isVegetarianFriendly: true,
      servesAlcohol: false,
      alcoholPolicy: 'dry',
      wiFi: false,
      airConditioning: false,
      wheelchairAccessible: false,
      hasDelivery: true,
      hasParking: false,
      nearMedina: false,
      nearBeach: true,
      nearCenter: true,
      hasEnglishStaff: true,
      hasFrenchStaff: true,
      ramadanFriendly: 'special-ftour',
      closedDays: [],
      seatingTypes: ['indoor', 'street-side'],
      paymentMethods: ['cash'],
      tags: ['moroccan', 'halal', 'vegetarian', 'dry', 'breakfast', 'lunch', 'dinner', 'afternoon-tea', 'traditional', 'cafes-tea', 'tea', 'delivery', 'budget', 'price-budget', 'hidden-gem', 'local-favorite', 'authentic'],
      isHiddenGem: true,
      isTemporarilyHidden: false,
      verificationStatus: 'verified'
    },
    ui: {
      name: 'Cafe Taliouine',
      neighborhood: 'Taghazout Village',
      description: 'Simple, modest village cafe in central Taghazout cooking straightforward Anti-Atlas style clay-pot chicken and vegetable tagines, Moroccan cooked salads, and mint tea.',
      customStory: 'Named after Morocco’s saffron capital in the Anti-Atlas, Cafe Taliouine focuses on unhurried southern Moroccan home recipes served on quiet sidewalk tables.',
      tip: 'Order the chicken tagine with preserved lemon and olives or a pot of saffron-tinged mint tea; bring cash.',
      badge: 'local',
      bestDishes: ['Chicken Tagine with Olives & Lemon', 'Kefta Tagine with Egg', 'Moroccan Cooked Salads'],
      pros: [
        'Honest southern Moroccan tagines without inflated waterfront markups.',
        'Calm sidewalk seating for tea and people-watching in central Taghazout.',
        'Warm, welcoming local owner with quick service.'
      ],
      cons: [
        'Cash only and compact indoor dining area.',
        'Limited seating during peak midday lunch.'
      ],
      knowBeforeYouGo: [
        'Bring Moroccan Dirham cash.',
        'No Wi-Fi or sea terrace—pure neighborhood village vibe.'
      ],
      viewType: 'street',
      languagesSpoken: ['Arabic', 'French', 'English'],
      bestTimeToVisit: 'Quiet midday lunch around 13:00',
      averageWaitMinutes: 5,
      exactAddressAndCoordinates: {
        address: 'Place Centrale, Taghazout 80022, Morocco',
        lat: 30.5453,
        lng: -9.70805
      },
      googleRating: 4.4,
      googleReviewCount: 420,
      tripadvisorRating: 4.4,
      tripadvisorReviewCount: 110,
      theforkRating: 4.4,
      theforkReviewCount: 420,
      restaurantguruRating: 4.4,
      restaurantguruReviewCount: 420,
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
      seasonalHoursNote: 'Open daily from 09:00 through late evening.',
      googleMapsUrl: 'https://maps.google.com/?q=Cafe+Taliouine+Taghazout',
      reservationMethod: ['walk-in'],
      reservationContact: '',
      bookingUrl: '',
      whatsappNumber: '',
      website: 'not-available',
      instagram: 'not-available',
      menu: { currency: 'MAD', lastUpdated: '2026-12-12', serviceChargeIncluded: true, sections: [] }
    },
    worries: [
      { id: 'financial-trust', title: 'Financial Trust', icon: 'receipt', tag: 'Honest Village Rates', tagColor: 'money', tone: 'good', description: 'Budget neighborhood pricing (~45–75 MAD per tagine) consistent between locals and visitors; cash only.', state: 'verified' },
      { id: 'health-safety', title: 'Health & Safety', icon: 'droplets', tag: 'Simmered Clay Pots', tagColor: 'water', tone: 'good', description: 'Tagines and cooked Moroccan salads are thoroughly heated to order; stick to bottled water.', state: 'verified' },
      { id: 'culinary-authenticity', title: 'Culinary Authenticity', icon: 'chef', tag: 'Home-Style Souss Kitchen', tagColor: 'food', tone: 'good', description: 'Authentic Berber-style chicken and kefta tagines served with warm local bread and hot mint tea.', state: 'verified' },
      { id: 'comfort-environment', title: 'Comfort & Atmosphere', icon: 'megaphone', tag: 'Simple Sidewalk Cafe', tagColor: 'safety', tone: 'good', description: 'Low-key neighborhood seating without touts; compact interior with basic wooden chairs.', state: 'verified' },
      { id: 'service-expectations', title: 'Service Expectations', icon: 'clock', tag: 'Welcoming Local Pace', tagColor: 'safety', tone: 'good', description: 'Walk-in hospitality with friendly service in Darija, French, and conversational English.', state: 'verified' }
    ],
    reviewsData: { sources: [], reviews: [] }
  },
  {
    id: 'e-taghazout-17',
    city: 'taghazout',
    quiz: {
      lifestyle: 'balanced',
      groupTypes: ['solo', 'couple', 'family', 'friends'],
      mealTypes: ['lunch', 'snack'],
      experienceTypes: ['market-stall', 'seafood', 'casual', 'traditional'],
      foodStyles: ['Seafood', 'Grill & BBQ', 'Moroccan'],
      cuisineTags: ['seafood'],
      archetypeAffinity: ['foodie', 'adventure', 'culture', 'sensory-seeker', 'first-timer'],
      vibeTags: ['bustling', 'authentic', 'local-favorite', 'step-free'],
      crowdLevel: 'bustling'
    },
    filter: {
      pricePerPerson: 10,
      isHalal: true,
      halalStatus: 'halal-certified',
      isVegetarianFriendly: false,
      servesAlcohol: false,
      alcoholPolicy: 'dry',
      wiFi: false,
      airConditioning: false,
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
      seatingTypes: ['outdoor', 'beachfront'],
      paymentMethods: ['cash'],
      tags: ['moroccan', 'halal', 'dry', 'lunch', 'snack', 'seafood', 'grill', 'beach', 'parking', 'wheelchair-accessible', 'step-free', 'budget', 'price-budget', 'local-favorite', 'authentic'],
      isHiddenGem: false,
      isTemporarilyHidden: false,
      verificationStatus: 'verified'
    },
    ui: {
      name: 'Taghazout Fish Market',
      neighborhood: 'Taghazout Village',
      description: 'Open-air artisanal fishermen stalls beside Taghazout beach where morning catches of sardines, sea bream, calamari, and prawns are picked raw and charcoal-grilled beside the blue skiffs.',
      customStory: 'Step beside the blue wooden fishing boats pulled onto the sand to pick your catch by weight and have it chermoula-marinated and seared over coals.',
      tip: 'Always confirm the total price per kilo—including grilling, bread, and tomato salad—before the fish hits the coals.',
      badge: 'local',
      bestDishes: ['Coal-Grilled Sardines', 'Grilled Jumbo Prawns', 'Crispy Squid Skewers'],
      pros: [
        'Freshest day-boat Atlantic seafood straight off Taghazout fishing skiffs.',
        'Smoky open-coal grilling served with chermoula, lemon, and warm khobz.',
        'Iconic open-air coastal atmosphere overlooking the fishing cove.'
      ],
      cons: [
        'No posted menu—agree on exact total price upfront before cooking starts.',
        'Cash only, smokey around the grills, and runs primarily daytime hours (09:00–18:00).'
      ],
      knowBeforeYouGo: [
        'Agree total price (fish weight + grilling + salad/bread) before cooking.',
        'Cash only; go between 11:30 and 15:00 for the best catch selection.'
      ],
      viewType: 'beach',
      languagesSpoken: ['Arabic', 'French', 'English'],
      bestTimeToVisit: 'Midday 11:30–14:30 when the morning boats unload',
      averageWaitMinutes: 10,
      exactAddressAndCoordinates: {
        address: 'Port de Pêche Artisanal, Taghazout 80022, Morocco',
        lat: 30.54605,
        lng: -9.70935
      },
      googleRating: 4.5,
      googleReviewCount: 1200,
      tripadvisorRating: 4.5,
      tripadvisorReviewCount: 380,
      theforkRating: 4.5,
      theforkReviewCount: 1200,
      restaurantguruRating: 4.5,
      restaurantguruReviewCount: 1200,
      openTime: '09:00',
      closeTime: '18:00',
      weeklySchedule: [
        { day: 'Monday', openTime: '09:00', closeTime: '18:00', isClosed: false },
        { day: 'Tuesday', openTime: '09:00', closeTime: '18:00', isClosed: false },
        { day: 'Wednesday', openTime: '09:00', closeTime: '18:00', isClosed: false },
        { day: 'Thursday', openTime: '09:00', closeTime: '18:00', isClosed: false },
        { day: 'Friday', openTime: '09:00', closeTime: '18:00', isClosed: false },
        { day: 'Saturday', openTime: '09:00', closeTime: '18:00', isClosed: false },
        { day: 'Sunday', openTime: '09:00', closeTime: '18:00', isClosed: false }
      ],
      seasonalHoursNote: 'Open daytime market hours (~09:00–18:00); best fish variety arrives by late morning.',
      googleMapsUrl: 'https://maps.google.com/?q=Taghazout+Fish+Market',
      reservationMethod: ['walk-in'],
      reservationContact: '',
      bookingUrl: '',
      whatsappNumber: '',
      website: 'not-available',
      instagram: 'not-available',
      menu: { currency: 'MAD', lastUpdated: '2026-12-12', serviceChargeIncluded: true, sections: [] }
    },
    worries: [
      { id: 'financial-trust', title: 'Financial Trust', icon: 'receipt', tag: 'Agree Price Before Grilling', tagColor: 'money', tone: 'caution', description: 'Open-market pricing by weight without printed menus—ask and confirm the full plate price upfront (including sides) before grilling; cash only.', state: 'verified' },
      { id: 'health-safety', title: 'Health & Safety', icon: 'droplets', tag: 'Same-Day Catch on Ice', tagColor: 'water', tone: 'good', description: 'Fish comes straight from morning village boats and is charred over high heat; check clear eyes/gills and stick to sealed drinks.', state: 'verified' },
      { id: 'culinary-authenticity', title: 'Culinary Authenticity', icon: 'chef', tag: 'True Harbor Coal Grill', tagColor: 'food', tone: 'good', description: 'Pure Atlantic sardines, calamari, sea bream, and chermoula grilled steps from the fishing skiffs.', state: 'verified' },
      { id: 'comfort-environment', title: 'Comfort & Atmosphere', icon: 'megaphone', tag: 'Smokey Open-Air Stalls', tagColor: 'alert', tone: 'caution', description: 'Lively beachside stalls with charcoal smoke, plastic stools, and active vendors calling out catches.', state: 'verified' },
      { id: 'service-expectations', title: 'Service Expectations', icon: 'clock', tag: 'Self-Pick Stall Rhythm', tagColor: 'safety', tone: 'good', description: 'Select your raw fish first, confirm the total cost, and wait ~15 minutes while it is cleaned and grilled.', state: 'verified' }
    ],
    reviewsData: { sources: [], reviews: [] }
  },
  {
    id: 'e-taghazout-18',
    city: 'taghazout',
    quiz: {
      lifestyle: 'balanced',
      groupTypes: ['couple', 'family', 'friends', 'kids-friendly'],
      mealTypes: ['dinner', 'drinks'],
      experienceTypes: ['rooftop', 'lounge', 'romantic', 'casual', 'bistro'],
      foodStyles: ['Italian', 'Mediterranean', 'Seafood'],
      cuisineTags: ['international', 'seafood'],
      archetypeAffinity: ['social-collector', 'foodie', 'luxury', 'relaxed', 'sensory-seeker'],
      vibeTags: ['rooftop', 'sunset-view', 'romantic', 'intimate', 'local-favorite'],
      crowdLevel: 'balanced'
    },
    filter: {
      pricePerPerson: 16,
      isHalal: true,
      halalStatus: 'likely-halal-food',
      isVegetarianFriendly: true,
      servesAlcohol: true,
      alcoholPolicy: 'serves-alcohol',
      wiFi: true,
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
      seatingTypes: ['indoor', 'rooftop', 'terrace'],
      paymentMethods: ['cash', 'credit_card', 'visa', 'mastercard'],
      tags: ['halal', 'vegetarian', 'alcohol', 'dinner', 'drinks', 'cocktails', 'rooftop', 'terrace', 'sunset-view', 'wifi', 'beach', 'couple', 'friends', 'family-friendly', 'price-mid', 'local-favorite'],
      isHiddenGem: false,
      isTemporarilyHidden: false,
      verificationStatus: 'verified'
    },
    ui: {
      name: 'La Favella',
      neighborhood: 'Taghazout Village',
      description: 'Stylish rooftop kitchen and licensed sunset bar atop Munga Guesthouse in central Taghazout, pairing thin-crust wood-fired pizzas and coastal pastas with craft cocktails.',
      customStory: 'Perched above the village rooftops inside Munga Guesthouse, La Favella pairs laid-back surf artistry with sunset drinks and blistered oven pizzas.',
      tip: 'Evening-only hours starting at 17:00—reserve via WhatsApp for front-row rooftop sunset seats and cocktails.',
      badge: 'local-favorite',
      bestDishes: ['Pizza La Favella', 'Shrimp Spaghetti', 'Caprese Salad'],
      pros: [
        'Elevated rooftop bar terrace with Atlantic sunset views and full alcohol license.',
        'Crisp wood-fired pizzas, handmade pastas, and cocktails.',
        'Credit cards accepted smoothly.'
      ],
      cons: [
        'Evening service only (opens 17:00); not open for lunch.',
        'Stair access to the rooftop is steep and not step-free.'
      ],
      knowBeforeYouGo: [
        'Opens at 17:00 for sunset drinks and dinner.',
        'Reserve rooftop tables in advance via WhatsApp during busy surf weekends.'
      ],
      viewType: 'rooftop',
      languagesSpoken: ['Arabic', 'French', 'English', 'Italian'],
      bestTimeToVisit: '17:30–19:30 for sunset aperitif and dinner',
      averageWaitMinutes: 10,
      exactAddressAndCoordinates: {
        address: 'Munga Guesthouse, Rue Principale, Taghazout 80022, Morocco',
        lat: 30.54568,
        lng: -9.7082
      },
      googleRating: 4.2,
      googleReviewCount: 650,
      tripadvisorRating: 4.2,
      tripadvisorReviewCount: 220,
      theforkRating: 4.2,
      theforkReviewCount: 650,
      restaurantguruRating: 4.2,
      restaurantguruReviewCount: 650,
      openTime: '17:00',
      closeTime: '23:30',
      weeklySchedule: [
        { day: 'Monday', openTime: '17:00', closeTime: '23:30', isClosed: false },
        { day: 'Tuesday', openTime: '17:00', closeTime: '23:30', isClosed: false },
        { day: 'Wednesday', openTime: '17:00', closeTime: '23:30', isClosed: false },
        { day: 'Thursday', openTime: '17:00', closeTime: '23:30', isClosed: false },
        { day: 'Friday', openTime: '17:00', closeTime: '23:30', isClosed: false },
        { day: 'Saturday', openTime: '17:00', closeTime: '23:30', isClosed: false },
        { day: 'Sunday', openTime: '17:00', closeTime: '23:30', isClosed: false }
      ],
      seasonalHoursNote: 'Evening kitchen & rooftop bar open daily 17:00–23:30.',
      googleMapsUrl: 'https://maps.google.com/?q=La+Favella+Taghazout',
      reservationMethod: ['phone', 'whatsapp', 'walk-in'],
      reservationContact: '+212 698 680680',
      bookingUrl: '',
      whatsappNumber: '+212698680680',
      website: 'https://mungaguesthouse.com',
      instagram: 'not-available',
      menu: { currency: 'MAD', lastUpdated: '2026-12-12', serviceChargeIncluded: true, sections: [] }
    },
    worries: [
      { id: 'financial-trust', title: 'Financial Trust', icon: 'receipt', tag: 'Menu Prices & Cards', tagColor: 'money', tone: 'good', description: 'Published MAD cocktail and Italian dinner pricing (~110–190 MAD mains); both cash and credit cards accepted.', state: 'verified' },
      { id: 'health-safety', title: 'Health & Safety', icon: 'droplets', tag: 'Guesthouse Bar Kitchen', tagColor: 'water', tone: 'good', description: 'Clean guesthouse kitchen and licensed bar using commercial ice and freshly baked brick-oven pizzas.', state: 'verified' },
      { id: 'culinary-authenticity', title: 'Culinary Authenticity', icon: 'chef', tag: 'Wood-Fired Italian Bar', tagColor: 'food', tone: 'good', description: 'Italian wood-fired pizzas, coastal pastas, and cocktails inside Munga Guesthouse rather than Moroccan tagines.', state: 'verified' },
      { id: 'comfort-environment', title: 'Comfort & Atmosphere', icon: 'megaphone', tag: 'Lively Rooftop Stairs', tagColor: 'safety', tone: 'caution', description: 'Cozy candlelit rooftop bar above the village with ocean views and music; steep staircase entry.', state: 'verified' },
      { id: 'service-expectations', title: 'Service Expectations', icon: 'clock', tag: 'Evening Sunset Crowd', tagColor: 'safety', tone: 'good', description: 'Polished guesthouse bar service; book via WhatsApp (+212 698 680680) for sunset terrace seats.', state: 'verified' }
    ],
    reviewsData: { sources: [], reviews: [] }
  },
  {
    id: 'e-taghazout-19',
    city: 'taghazout',
    quiz: {
      lifestyle: 'premium',
      groupTypes: ['couple', 'family', 'seniors', 'business-friendly'],
      mealTypes: ['dinner', 'drinks'],
      experienceTypes: ['fine-dining', 'romantic', 'lounge'],
      foodStyles: ['Italian', 'Seafood', 'Mediterranean', 'International'],
      cuisineTags: ['international', 'seafood'],
      archetypeAffinity: ['luxury', 'luxury-curator', 'foodie', 'sensory-seeker', 'social-collector'],
      vibeTags: ['romantic', 'intimate', 'sunset-view', 'quiet', 'step-free'],
      crowdLevel: 'quiet'
    },
    filter: {
      pricePerPerson: 42,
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
      nearCenter: false,
      hasEnglishStaff: true,
      hasFrenchStaff: true,
      ramadanFriendly: 'serves-lunch',
      closedDays: [],
      seatingTypes: ['indoor', 'terrace'],
      paymentMethods: ['cash', 'credit_card', 'visa', 'mastercard', 'cmi'],
      tags: ['halal', 'vegetarian', 'alcohol', 'dinner', 'drinks', 'cocktails', 'fine-dining', 'terrace', 'sunset-view', 'wifi', 'ac', 'beach', 'parking', 'couple', 'family', 'wheelchair-accessible', 'step-free', 'fine', 'price-premium'],
      isHiddenGem: false,
      isTemporarilyHidden: false,
      verificationStatus: 'verified'
    },
    ui: {
      name: 'Paper Moon Taghazout',
      neighborhood: 'Taghazout Bay',
      description: 'Upscale Milanese Italian dining room inside the five-star Fairmont Taghazout Bay resort, serving handmade pasta, veal Milanese, seafood crudo, and fine Italian wines.',
      customStory: 'Extending Milan’s celebrated Paper Moon dining house to the Atlantic coast, floor-to-ceiling windows open toward the ocean inside Fairmont Taghazout Bay.',
      tip: 'Dinner service only (18:30–23:00); smart-casual attire and advance resort reservations are recommended.',
      badge: 'splurge',
      bestDishes: ['Milanese Veal Cutlet', 'House-made Gnocchi', 'Paper Moon Tiramisu'],
      pros: [
        'Five-star Fairmont hospitality, designer interiors, and sweeping Atlantic horizons.',
        'Authentic handmade pasta, truffle dishes, and curated Italian cellar.',
        'Valet parking, full accessibility, and quiet refined atmosphere.'
      ],
      cons: [
        'Highest fine-dining price bracket in the Taghazout area.',
        'Dinner only (opens 18:30); smart-casual dress code expected.'
      ],
      knowBeforeYouGo: [
        'Open evenings only from 18:30 to 23:00.',
        'Reserve through Fairmont Taghazout Bay concierge; smart-casual dress applies.'
      ],
      viewType: 'ocean',
      languagesSpoken: ['Arabic', 'French', 'English', 'Italian'],
      bestTimeToVisit: '18:45 sunset reservation or 20:00 formal dinner',
      averageWaitMinutes: 0,
      exactAddressAndCoordinates: {
        address: "Fairmont Taghazout Bay Resort, KM 17 Route d'Essaouira, 80022, Morocco",
        lat: 30.5269,
        lng: -9.6877
      },
      googleRating: 4.6,
      googleReviewCount: 220,
      tripadvisorRating: 4.6,
      tripadvisorReviewCount: 85,
      theforkRating: 4.6,
      theforkReviewCount: 220,
      restaurantguruRating: 4.6,
      restaurantguruReviewCount: 220,
      openTime: '18:30',
      closeTime: '23:00',
      weeklySchedule: [
        { day: 'Monday', openTime: '18:30', closeTime: '23:00', isClosed: false },
        { day: 'Tuesday', openTime: '18:30', closeTime: '23:00', isClosed: false },
        { day: 'Wednesday', openTime: '18:30', closeTime: '23:00', isClosed: false },
        { day: 'Thursday', openTime: '18:30', closeTime: '23:00', isClosed: false },
        { day: 'Friday', openTime: '18:30', closeTime: '23:00', isClosed: false },
        { day: 'Saturday', openTime: '18:30', closeTime: '23:00', isClosed: false },
        { day: 'Sunday', openTime: '18:30', closeTime: '23:00', isClosed: false }
      ],
      seasonalHoursNote: 'Open daily for dinner 18:30–23:00; non-hotel guests welcome with booking.',
      googleMapsUrl: 'https://maps.google.com/?q=Paper+Moon+Fairmont+Taghazout+Bay',
      reservationMethod: ['phone', 'website', 'online'],
      reservationContact: '+212 528 282828',
      bookingUrl: 'https://www.fairmont.com/taghazout/dining/papper-moon/',
      whatsappNumber: '',
      website: 'https://www.fairmont.com/taghazout/dining/papper-moon/',
      instagram: 'https://www.instagram.com/fairmonttaghazoutbay/',
      menu: {
        currency: 'MAD',
        lastUpdated: '2026-12-25',
        serviceChargeIncluded: true,
        sections: [
          {
            id: 'pm-antipasti',
            title: 'Antipasti',
            titleEn: 'Italian Starters',
            description: 'Milanese fine-dining starters at Fairmont Taghazout Bay (prices indicative; seasonal updates apply).',
            items: [
              { id: 'pm-polpettine', name: 'Polpettine di Carne', nameEn: 'Italian Meatballs', description: 'Slow-braised classic meatball starter.', price: 180 },
              { id: 'pm-tonno', name: 'Tonno', nameEn: 'Atlantic Tuna Starter', description: 'Delicate raw or seared tuna plate.', price: 190 },
              { id: 'pm-parmigiana', name: 'Parmigiana', nameEn: 'Eggplant Parmigiana', description: 'Baked layered eggplant with tomato, basil, and parmesan.', price: 200, dietary: ['vegetarian'] },
              { id: 'pm-polpo', name: 'Polpo', nameEn: 'Grilled Octopus', description: 'Tender char-grilled Mediterranean octopus.', price: 220, isSignature: true, dietary: ['gluten-free'] },
              { id: 'pm-fritto-misto', name: 'Fritto Misto', nameEn: 'Fritto Misto', description: 'Lightly fried crisp Atlantic seafood assortment.', price: 220 },
              { id: 'pm-capesante', name: 'Noci di Capesante', nameEn: 'Scallops & Artichokes', description: 'Seared scallops paired with tender artichokes.', price: 230, dietary: ['gluten-free'] },
              { id: 'pm-burrata', name: 'Burrata', nameEn: 'Fresh Italian Burrata', description: 'Creamy imported burrata cheese antipasto.', price: 250, dietary: ['vegetarian', 'gluten-free'] },
              { id: 'pm-tartare-manzo', name: 'Tartare di Manzo', nameEn: 'Beef Tartare', description: 'Hand-cut seasoned beef tartare.', price: 260 }
            ]
          },
          {
            id: 'pm-primi',
            title: 'Primi Piatti',
            titleEn: 'Handmade Pasta & Risotto',
            description: 'Traditional handmade Milanese pasta dishes.',
            items: [
              { id: 'pm-minestrone', name: 'Minestrone', nameEn: 'Seasonal Minestrone Soup', description: 'Classic rich Italian vegetable soup.', price: 160, dietary: ['vegetarian'] },
              { id: 'pm-vongole', name: 'Spaghetto alle Vongole', nameEn: 'Clam Spaghetti', description: 'Spaghetti tossed with fresh clams, garlic, and olive oil.', price: 230 },
              { id: 'pm-bolognese', name: 'Tagliatelle alla Bolognese', nameEn: 'Tagliatelle Bolognese', description: 'Ribbon pasta with slow-cooked rich beef ragù.', price: 285 },
              { id: 'pm-pappardelle', name: 'Pappardelle Paper Moon', nameEn: 'Signature Paper Moon Pappardelle', description: 'Iconic house-signature handmade pappardelle pasta.', price: 290, isSignature: true },
              { id: 'pm-gnocchetti', name: 'Gnocchetti al Tartufo', nameEn: 'Black Truffle Gnocchetti', description: 'Small handmade pasta in seasonal truffle cream sauce.', price: 320, isSignature: true, dietary: ['vegetarian'] },
              { id: 'pm-raviolo', name: 'Raviolo', nameEn: 'Chef Raviolo', description: 'Delicate stuffed handmade raviolo.', price: 340 },
              { id: 'pm-astice', name: 'Linguine all’Astice', nameEn: 'Lobster Linguine', description: 'Fresh Atlantic lobster tossed with handmade linguine.', price: 750, isSignature: true }
            ]
          },
          {
            id: 'pm-secondi-pizza',
            title: 'Pizze & Secondi Piatti',
            titleEn: 'Pizzas & Catch of the Day',
            description: 'Italian pizzas and fresh whole fish priced by weight.',
            items: [
              { id: 'pm-pizza-margherita', name: 'Pizza Margherita', nameEn: 'Pizza Margherita', description: 'Classic tomato, mozzarella, and fresh basil pizza.', price: 220, dietary: ['vegetarian'] },
              { id: 'pm-catch-day', name: 'Pesce del Giorno (per 100g)', nameEn: 'Catch of the Day (per 100g)', description: 'Fresh Atlantic fish prepared to order — priced around 110 MAD per 100g.', price: 110, dietary: ['gluten-free'], portionNotes: 'Price per 100g' }
            ]
          }
        ]
      }
    },
    worries: [
      { id: 'financial-trust', title: 'Financial Trust', icon: 'receipt', tag: '5-Star Resort Billing', tagColor: 'money', tone: 'caution', description: 'Published resort dinner pricing (~220–450+ MAD per main) with taxes clearly stated and all major cards accepted.', state: 'verified' },
      { id: 'health-safety', title: 'Health & Safety', icon: 'droplets', tag: 'Five-Star Hygiene', tagColor: 'water', tone: 'good', description: 'International Fairmont kitchen standards with filtered water, imported ingredients, and spotless dining facilities.', state: 'verified' },
      { id: 'culinary-authenticity', title: 'Culinary Authenticity', icon: 'chef', tag: 'Milanese Fine Dining', tagColor: 'food', tone: 'good', description: 'Authentic Milanese Italian dishes, handmade pastas, and full wine pairing—not traditional Moroccan cuisine.', state: 'verified' },
      { id: 'comfort-environment', title: 'Comfort & Atmosphere', icon: 'megaphone', tag: 'Calm Luxury Room', tagColor: 'safety', tone: 'good', description: 'Quiet air-conditioned 5-star dining room and terrace with wheelchair access and resort valet parking.', state: 'verified' },
      { id: 'service-expectations', title: 'Service Expectations', icon: 'clock', tag: 'Concierge Booking Advised', tagColor: 'safety', tone: 'good', description: 'Attentive sommelier and formal table service; reserve ahead through Fairmont (+212 528 282828).', state: 'verified' }
    ],
    reviewsData: {
      sources: [
        { source: 'Google Maps', rating: 4.8, maxRating: 5 }
      ],
      reviews: [
        {
          id: 'pm-tag-rev-1',
          author: 'Google Maps Guest',
          gender: 'other',
          postedDate: '2026-09-28',
          source: 'Google Maps',
          rating: 5,
          sentiment: 'good',
          tags: ['Lobster Linguine', 'Italian', 'Seafood'],
          text: "The food was unreal, my partner ordered the lobster linguine and it was honestly one of the best lobster dishes we have ever had."
        },
        {
          id: 'pm-tag-rev-2',
          author: 'Wanderlog Traveler',
          gender: 'other',
          postedDate: '2026-08-31',
          source: 'Wanderlog',
          rating: 5,
          sentiment: 'good',
          tags: ['Beef Cheek', 'Pasta', 'Hospitality'],
          text: "The beef cheek was delectable and so soft, cooked to perfection. Great server, a very warm welcome, and superb limoncello and pasta."
        }
      ]
    }
  },
  {
    id: 'e-taghazout-20',
    city: 'taghazout',
    quiz: {
      lifestyle: 'premium',
      groupTypes: ['couple', 'family', 'friends', 'business-friendly'],
      mealTypes: ['lunch', 'dinner', 'drinks'],
      experienceTypes: ['fine-dining', 'seafood', 'beach-club', 'romantic'],
      foodStyles: ['Seafood', 'Grill & BBQ', 'Mediterranean', 'International'],
      cuisineTags: ['seafood', 'international'],
      archetypeAffinity: ['luxury', 'luxury-curator', 'foodie', 'sensory-seeker', 'social-collector'],
      vibeTags: ['sunset-view', 'relaxed', 'romantic', 'step-free'],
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
      wheelchairAccessible: true,
      hasDelivery: false,
      hasParking: true,
      nearMedina: false,
      nearBeach: true,
      nearCenter: false,
      hasEnglishStaff: true,
      hasFrenchStaff: true,
      ramadanFriendly: 'serves-lunch',
      closedDays: [],
      seatingTypes: ['indoor', 'beachfront', 'terrace'],
      paymentMethods: ['cash', 'credit_card', 'visa', 'mastercard', 'cmi'],
      tags: ['halal', 'vegetarian', 'alcohol', 'lunch', 'dinner', 'drinks', 'cocktails', 'seafood', 'steakhouse', 'grill', 'terrace', 'sunset-view', 'wifi', 'ac', 'beach', 'parking', 'couple', 'family', 'wheelchair-accessible', 'step-free', 'fine', 'price-premium'],
      isHiddenGem: false,
      isTemporarilyHidden: false,
      verificationStatus: 'verified'
    },
    ui: {
      name: 'Beef and Reef',
      neighborhood: 'Taghazout Bay',
      description: 'Oceanfront poolside steakhouse and seafood grill at Fairmont Taghazout Bay specializing in charcoal-grilled Wagyu beef cuts, salt-crusted sea bass, and Atlantic lobster.',
      customStory: 'Set beside Fairmont’s beachfront infinity pool looking over Taghazout Bay, Beef and Reef pairs dry-aged prime steaks and wild-caught Atlantic shellfish over natural coals.',
      tip: 'Book poolside lunch or early sunset dinner for the salt-crusted sea bass or surf-and-turf lobster burger; outside guests should reserve at the resort gate.',
      badge: 'splurge',
      bestDishes: ['Charcoal-grilled Wagyu Ribeye', 'Sea Bass in Salt Crust', 'Spiced Grilled Lobster'],
      pros: [
        'Poolside oceanfront terrace overlooking Taghazout Bay beach.',
        'Premium dry-aged steaks, wild Atlantic lobster, and salt-crusted fish.',
        'Full wine list, cocktail bar, valet parking, and step-free access.'
      ],
      cons: [
        'High resort price bracket (250–680 MAD mains).',
        'Open-air ocean terrace can feel breezy on windy afternoons.'
      ],
      knowBeforeYouGo: [
        'Located inside Fairmont Taghazout Bay—non-guests should book in advance for gate entry.',
        'Prices include 20% VAT.'
      ],
      viewType: 'beach',
      languagesSpoken: ['Arabic', 'French', 'English'],
      bestTimeToVisit: '13:00 poolside lunch or 18:30 sunset dinner',
      averageWaitMinutes: 5,
      exactAddressAndCoordinates: {
        address: 'Fairmont Taghazout Bay, Promenade Maritime, 80022, Morocco',
        lat: 30.52735,
        lng: -9.6881
      },
      googleRating: 4.5,
      googleReviewCount: 310,
      tripadvisorRating: 4.5,
      tripadvisorReviewCount: 120,
      theforkRating: 4.5,
      theforkReviewCount: 310,
      restaurantguruRating: 4.5,
      restaurantguruReviewCount: 310,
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
      seasonalHoursNote: 'Open daily 12:00–23:00 for poolside lunch and oceanfront dinner.',
      googleMapsUrl: 'https://maps.google.com/?q=Beef+and+Reef+Fairmont+Taghazout+Bay',
      reservationMethod: ['phone', 'website', 'online'],
      reservationContact: '+212 528 282828',
      bookingUrl: 'https://www.fairmont.com/taghazout/',
      whatsappNumber: '',
      website: 'https://www.fairmont.com/taghazout/',
      instagram: 'https://www.instagram.com/fairmonttaghazoutbay/',
      menu: {
        currency: 'MAD',
        lastUpdated: '2026-11',
        serviceChargeIncluded: true,
        sections: [
          {
            id: 'starters-raw-bar',
            title: 'Starters, Salads & Shellfish',
            titleEn: 'Starters, Salads & Shellfish',
            description: 'Fresh coastal starters and vibrant resort salads poolside at Fairmont Taghazout Bay.',
            items: [
              { id: 'beefreef-fritto-misto', name: 'Fritto Misto (Shellfish)', nameEn: 'Crispy Shellfish Fritto Misto', translations: { ar: 'فريتو ميستو ثمار البحر المقرمشة', en: 'Crispy Shellfish Fritto Misto', es: 'Fritto Misto de Mariscos', de: 'Knuspriges Meeresfrüchte-Fritto-Misto' }, description: 'Crisp shrimp, calamari, and baby octopus served with vegetable chips and spicy mayo.', price: 160, dietary: ['halal'] },
              { id: 'beefreef-taghazout-salad', name: 'Taghazout Salad', nameEn: 'Taghazout Orchard & Feta Salad', translations: { ar: 'سلطة تاغازوت بالجبن والرمان', en: 'Taghazout Orchard & Feta Salad', es: 'Ensalada Taghazout con Feta y Granada', de: 'Taghazout-Salat mit Feta & Granatapfel' }, description: 'Mesclun greens, tomatoes, cucumber, walnuts, raisins, feta, pomegranate, blueberries, and potato crunch.', price: 160, dietary: ['halal', 'vegetarian'] }
            ]
          },
          {
            id: 'surf-turf-mains',
            title: 'Surf & Turf Signature Burgers & Mains',
            titleEn: 'Surf & Turf Signature Burgers & Mains',
            description: 'Charcoal-grilled Wagyu cuts, Atlantic sea bass in salt crust, and lobster specialties.',
            items: [
              { id: 'beefreef-wagyu-ribeye', name: 'Charcoal-Grilled Wagyu Ribeye', nameEn: 'Charcoal-Grilled Wagyu Ribeye', translations: { ar: 'ريباي واجيو مشوي على الفحم', en: 'Charcoal-Grilled Wagyu Ribeye', es: 'Chuletón Wagyu a la Brasa', de: 'Holzkohle-gegrilltes Wagyu-Ribeye' }, description: 'Prime marbled Wagyu ribeye seared over natural coals with herb jus and choice of 40 MAD sides.', price: 680, isSignature: true, dietary: ['halal', 'gluten-free'] },
              { id: 'beefreef-seabass-salt', name: 'Sea Bass in Salt Crust', nameEn: 'Whole Atlantic Sea Bass in Sea Salt Crust', translations: { ar: 'سمك الدرعي في قشرة الملح البحري', en: 'Whole Atlantic Sea Bass in Sea Salt Crust', es: 'Lubina a la Costra de Sal Marina', de: 'Wolfsbarsch in der Meersalzkruste' }, description: 'Wild local sea bass baked whole in coarse sea salt crust, tableside filleted (350 MAD for grilled fillet).', price: 350, isSignature: true, dietary: ['halal', 'gluten-free'] },
              { id: 'beefreef-grilled-lobster', name: 'Spiced Grilled Lobster', nameEn: 'Spiced Atlantic Grilled Lobster', translations: { ar: 'كركند أطلسي مشوي بالتوابل', en: 'Spiced Atlantic Grilled Lobster', es: 'Bogavante Atlántico a la Parrilla', de: 'Gewürzter Gegrillter Atlantik-Hummer' }, description: 'Wild-caught Taghazout Bay lobster split and charcoal-grilled with coastal herb butter.', price: 590, isSignature: true, dietary: ['halal', 'gluten-free'] },
              { id: 'beefreef-signature-burger', name: '“Beef & Reef” Surf & Turf Burger', nameEn: 'Beef & Reef Lobster & Beef Burger', translations: { ar: 'برغر بيف أند ريف باللحم والكركند', en: 'Beef & Reef Lobster & Beef Burger', es: 'Hamburguesa Beef & Reef con Bogavante', de: 'Beef & Reef Burger mit Hummer' }, description: 'Prime beef patty topped with fresh lobster, iceberg lettuce, potato hay, and BBQ mushroom relish.', price: 350, isSignature: true, dietary: ['halal'] },
              { id: 'beefreef-lobster-mac', name: 'Lobster Mac and Cheese', nameEn: 'Truffle Lobster Mac & Cheese', translations: { ar: 'ماك آند تشيز بالكركند والكمأة', en: 'Truffle Lobster Mac & Cheese', es: 'Mac and Cheese de Bogavante y Trufa', de: 'Hummer-Mac-and-Cheese mit Trüffel' }, description: 'Creamy gratinated macaroni folded with sweet Atlantic lobster, leek truffle cream, and chives.', price: 320, dietary: ['halal'] },
              { id: 'beefreef-cheeseburger', name: 'Classic Fairmont Cheeseburger', nameEn: 'Prime Beef Cheeseburger', translations: { ar: 'تشيز برغر فيرمونت الكلاسيكي', en: 'Prime Beef Cheeseburger', es: 'Cheeseburger Clásica de Ternera', de: 'Klassischer Fairmont-Cheeseburger' }, description: '100% ground beef patty on brioche bun with aged cheddar and smoky BBQ onion jam.', price: 250, dietary: ['halal'] }
            ]
          },
          {
            id: 'garnitures-sides',
            title: 'Sides & Garnitures',
            titleEn: 'Sides & Garnitures',
            description: 'Accompaniments priced at 40 MAD (20% VAT included).',
            items: [
              { id: 'beefreef-side-fries', name: 'Crispy French Fries / Roasted Potatoes', nameEn: 'French Fries or Herb Roasted Potatoes', translations: { ar: 'بطاطس مقلية أو مشوية بالأعشاب', en: 'French Fries or Herb Roasted Potatoes', es: 'Patatas Fritas o Asadas', de: 'Pommes Frites oder Kräuter-Bratkartoffeln' }, description: 'Golden hand-cut fries or herb-roasted baby potatoes.', price: 40, dietary: ['halal', 'vegan', 'gluten-free'] },
              { id: 'beefreef-side-veg', name: 'Seasonal Grilled Vegetables / Chef\'s Salad', nameEn: 'Seasonal Grilled Vegetables or Garden Salad', translations: { ar: 'خضار موسمية مشوية أو سلطة الشيف', en: 'Seasonal Grilled Vegetables or Garden Salad', es: 'Verduras a la Parrilla o Ensalada', de: 'Gegrilltes Saisongemüse oder Gartensalat' }, description: 'Charred coastal vegetables or crisp mixed garden greens.', price: 40, dietary: ['halal', 'vegan', 'gluten-free'] }
            ]
          }
        ]
      }
    },
    worries: [
      { id: 'financial-trust', title: 'Financial Trust', icon: 'receipt', tag: 'Luxury Resort Pricing', tagColor: 'money', tone: 'caution', description: 'Published resort menu prices with 20% VAT included (160 MAD starters, 250–680 MAD steaks/lobster); cash and major cards accepted.', state: 'verified' },
      { id: 'health-safety', title: 'Health & Safety', icon: 'droplets', tag: 'Five-Star Cold Chain', tagColor: 'water', tone: 'good', description: 'Fairmont culinary hygiene and strict cold-chain handling for raw bar, Atlantic shellfish, and prime cuts.', state: 'verified' },
      { id: 'culinary-authenticity', title: 'Culinary Authenticity', icon: 'chef', tag: 'Resort Surf & Turf Grill', tagColor: 'food', tone: 'good', description: 'International steakhouse and coastal grill fare with wild local sea bass and full bar service.', state: 'verified' },
      { id: 'comfort-environment', title: 'Comfort & Atmosphere', icon: 'megaphone', tag: 'Oceanfront Poolside Deck', tagColor: 'safety', tone: 'good', description: 'Breezy oceanfront terrace beside the resort pool with step-free access, AC dining interior, and resort parking.', state: 'verified' },
      { id: 'service-expectations', title: 'Service Expectations', icon: 'clock', tag: 'Reserve Gate Access', tagColor: 'safety', tone: 'good', description: 'Five-star hospitality; outside visitors should book via Fairmont (+212 528 282828) for smooth resort entry.', state: 'verified' }
    ],
    reviewsData: { sources: [], reviews: [] }
  }
];