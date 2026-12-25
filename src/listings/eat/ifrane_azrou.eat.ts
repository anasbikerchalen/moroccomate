/**
 * =========================================================================
 * MOROCCAN MATE — FOOD (EAT) LISTINGS: IFRANE AZROU
 * =========================================================================
 * MASTER TEMPLATE REFERENCE & ALLOWED ARRAY OPTIONS BIBLE
 * Canonical Bible File: src/listings/eat/template.eat.ts
 *
 * This file strictly adheres to the schema and values defined in template.eat.ts.
 * Any new option MUST first be added to the canonical Bible in template.eat.ts.
 * =========================================================================
 */

import type { EatListing } from '../types';

export const ifrane_azrouEat: EatListing[] = [
  {
    id: 'eat-ifrane_azrou-la-paix',
    city: 'ifrane_azrou',

    // ── 1. QUIZ (personalization, mood & matching) ──
    quiz: {
      lifestyle: 'balanced',
      groupTypes: ['family', 'friends', 'couple', 'seniors', 'kids-friendly'],
      mealTypes: ['breakfast', 'brunch', 'lunch', 'dinner', 'afternoon-tea'],
      experienceTypes: ['casual', 'cafes-tea', 'bakery', 'traditional'],
      foodStyles: ['Moroccan', 'French', 'International', 'Cafe & Pastry', 'Bakery', 'Patisserie'],
      cuisineTags: ['moroccan-traditional', 'international', 'cafe-pastry'],
      archetypeAffinity: ['first-timer', 'social-collector', 'modern-nomad', 'foodie', 'relaxed'],
      vibeTags: ['family-friendly', 'step-free', 'bustling', 'local-favorite'],
      crowdLevel: 'bustling'
    },

    // ── 2. FILTER (search criteria, dietary rules, logistics & flags) ──
    filter: {
      pricePerPerson: 16,
      isHalal: true,
      halalStatus: 'halal-certified',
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
        'afternoon-tea',
        'traditional',
        'cafes-tea',
        'cafe-pastry',
        'coffee',
        'tea',
        'terrace',
        'wifi',
        'ac',
        'delivery',
        'parking',
        'family',
        'family-friendly',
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
      name: 'Café Restaurant La Paix',
      neighborhood: 'Centre-Ville (Chalet)',
      description: 'The iconic hearth of Ifrane town center located steps from the famous Stone Lion monument. Featuring a heated Alpine-style glass terrace, serving traditional Moroccan tagines, French onion soup, wood-fired pizzas, and rich pastries in a cozy chalet environment.',
      customStory: 'Positioned along Rue de la Cascade beside Ifrane’s Jardin du Lion, La Paix combines an all-day Alpine café-pâtisserie counter with a bustling chalet restaurant serving breakfast pastries, warming soups, and Atlas lamb tagines.',
      tip: 'Sit on the glass-enclosed heated terrace during autumn and winter for prime people-watching near the Stone Lion gardens, or stop by at 16:00 for hot chocolate and mille-feuille.',
      badge: 'local-favorite',
      bestDishes: [
        'Lamb Tagine with Prunes',
        'French Onion Soup',
        'Hot Chocolate & Croissants'
      ],
      pros: [
        'Steps from the Stone Lion with a glass-enclosed heated terrace and AC interior',
        'All-day hours (07:30–23:00) covering breakfast pastries, lunch, afternoon tea, and dinner',
        'Wheelchair-accessible ground level with nearby parking, Wi-Fi, and delivery'
      ],
      cons: [
        'Terrace service slows noticeably during busy weekend and holiday rushes',
        'Mixed online reviews on full savory meals compared to its strong café and pastry staples'
      ],
      knowBeforeYouGo: [
        'Completely dry (alcohol-free) café-restaurant and pâtisserie.',
        'Accepts both cash and credit cards.'
      ],
      viewType: 'city',
      languagesSpoken: ['Arabic', 'French', 'English'],
      bestTimeToVisit: 'Morning breakfast around 09:00 or afternoon tea at 16:30',
      averageWaitMinutes: 10,
      exactAddressAndCoordinates: {
        address: 'Rue de la Cascade (near Jardin du Lion), Centre-Ville, Ifrane 53000',
        lat: 33.5291,
        lng: -5.1074
      },
      googleRating: 4.8,
      googleReviewCount: 3258,
      tripadvisorRating: 4.5,
      tripadvisorReviewCount: 410,
      theforkRating: 4.4,
      theforkReviewCount: 85,
      restaurantguruRating: 4.8,
      restaurantguruReviewCount: 3258,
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
      seasonalHoursNote: 'Terrace is heated in autumn/winter; serves Ramadan Ftour platters.',
      googleMapsUrl: 'https://maps.google.com/?q=Cafe+Restaurant+La+Paix+Ifrane',
      reservationMethod: ['walk-in', 'phone'],
      reservationContact: '+212535566023',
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
            id: 'alpine-breakfast-pastries',
            title: 'Alpine Breakfast, Hot Chocolate & Pastries',
            titleEn: 'Alpine Breakfast, Hot Chocolate & Pastries',
            description: "Cozy chalet morning staples and afternoon pastries near Ifrane's Stone Lion.",
            items: [
              { id: 'lapaix-hot-chocolate-croissants', name: 'Hot Chocolate & Croissants', nameEn: 'Rich Hot Chocolate & Butter Croissants', translations: { ar: 'شوكولاتة ساخنة مع كرواسون بالزبدة', en: 'Rich Hot Chocolate & Butter Croissants', es: 'Chocolate Caliente y Croissants', de: 'Heiße Schokolade & Buttercroissants' }, description: 'Steaming velvety Alpine-style hot chocolate paired with two warm flaky croissants.', price: 48, isSignature: true, dietary: ['halal', 'vegetarian'] },
              { id: 'lapaix-american-breakfast', name: 'Complete American / Moroccan Breakfast', nameEn: 'Full American or Moroccan Breakfast Set', translations: { ar: 'فطور أمريكي أو مغربي متكامل', en: 'Full American or Moroccan Breakfast Set', es: 'Desayuno Completo Americano o Marroquí', de: 'Komplettes Amerikanisches oder Marokkanisches Frühstück' }, description: 'Generous morning platter with eggs, pastries, toast, cheeses, fresh orange juice, and hot beverage.', price: 110, dietary: ['halal', 'vegetarian'] },
              { id: 'lapaix-cheesecake', name: 'House Cheesecake / Tart', nameEn: 'Chilled Berry Cheesecake', translations: { ar: 'تشيز كيك منزلي بالتوت', en: 'Chilled Berry Cheesecake', es: 'Tarta de Queso Casera', de: 'Hausgemachter Käsekuchen' }, description: 'Creamy baked cheesecake slice topped with berry or caramel glaze.', price: 35, dietary: ['halal', 'vegetarian'] }
            ]
          },
          {
            id: 'lapaix-sandwiches-paninis',
            title: 'Sandwiches & Paninis',
            titleEn: 'Sandwiches & Paninis',
            description: 'Casual toasted paninis and hot baguette sandwiches served all day.',
            items: [
              { id: 'lapaix-sandwich-merguez', name: 'Sandwich Merguez / Viande Hachée', nameEn: 'Merguez or Minced Beef Sandwich', description: 'Grilled spiced merguez sausage or seasoned beef sandwich.', price: 50, dietary: ['halal'] },
              { id: 'lapaix-sandwich-poulet-mixte', name: 'Sandwich Poulet / Mixte', nameEn: 'Chicken or Mixed Grill Sandwich', description: 'Classic chicken or mixed-meat baguette sandwich.', price: 50, dietary: ['halal'] },
              { id: 'lapaix-panini-mixte', name: 'Panini Dinde, Viande Hachée ou Mixte', nameEn: 'Toasted Turkey, Beef, or Mixed Panini', description: 'Pressed warm panini with cheese and choice of turkey, minced beef, or mixed filling.', price: 50, dietary: ['halal'] }
            ]
          },
          {
            id: 'lapaix-burgers',
            title: 'Burgers',
            titleEn: 'Burgers',
            description: 'Generous bistro burgers available dine-in and via delivery (dine-in prices may vary slightly).',
            items: [
              { id: 'lapaix-burger-poulet', name: 'Burger au Poulet / Champignons', nameEn: 'Chicken or Mushroom Burger', description: 'Choice of crispy chicken or sautéed mushroom burger.', price: 65, dietary: ['halal'] },
              { id: 'lapaix-burger-bbq', name: 'Burger Barbecue Bœuf & Bacon', nameEn: 'BBQ Beef & Halal Bacon Burger', description: 'Grilled beef patty topped with smoky barbecue sauce and beef bacon.', price: 75, dietary: ['halal'] },
              { id: 'lapaix-burger-classique', name: 'Burger Classique / Double Classique', nameEn: 'Classic or Double Classic Burger', description: 'House classic beef burger with melted cheddar and fresh toppings.', price: 80, dietary: ['halal'] },
              { id: 'lapaix-burger-poulet-parmesan', name: 'Burger Poulet Parmesan', nameEn: 'Parmesan Chicken Burger', description: 'Chicken fillet burger finished with savory parmesan cheese.', price: 85, dietary: ['halal'] },
              { id: 'lapaix-burger-gourmet', name: 'Burger Gourmet La Paix', nameEn: 'La Paix Gourmet Double Burger', description: 'Double beef, double halal bacon, double cheddar, and parmesan.', price: 100, isSignature: true, dietary: ['halal'] }
            ]
          },
          {
            id: 'lapaix-pasta-lasagna',
            title: 'Pasta & Lasagna',
            titleEn: 'Pasta & Lasagna',
            description: 'Hot baked pastas and Italian comfort classics.',
            items: [
              { id: 'lapaix-pasta-pesto', name: 'Pâtes Pesto', nameEn: 'Pesto Pasta', description: 'Al dente pasta tossed with fresh basil pesto.', price: 50, dietary: ['halal', 'vegetarian'] },
              { id: 'lapaix-pasta-bolognese', name: 'Pâtes Fajitas / Bolognaise / Primavera', nameEn: 'Fajita, Bolognese, or Primavera Pasta', description: 'Choice of beef bolognese, spiced fajita chicken, or vegetable primavera sauce.', price: 60, dietary: ['halal'] },
              { id: 'lapaix-lasagna-bolognese', name: 'Lasagnes Bolognaise', nameEn: 'Beef Bolognese Lasagna', description: 'Layered baked pasta with seasoned beef sauce and melted cheese.', price: 60, dietary: ['halal'] },
              { id: 'lapaix-pasta-carbonara', name: 'Pâtes Carbonara', nameEn: 'Creamy Carbonara Pasta', description: 'Rich cream sauce pasta finished with black pepper and cheese.', price: 65, dietary: ['halal'] },
              { id: 'lapaix-pasta-seafood', name: 'Pâtes / Lasagnes aux Fruits de Mer', nameEn: 'Seafood Pasta or Lasagna', description: 'Hearty seafood pasta or baked seafood lasagna.', price: 80, dietary: ['halal'] },
              { id: 'lapaix-penne-pepperoni', name: 'Pennes Gratinées au Jambon & Pepperoni', nameEn: 'Baked Penne with Halal Ham & Pepperoni', description: 'Oven-baked gratinated penne topped with bubbling cheese.', price: 90, dietary: ['halal'] },
              { id: 'lapaix-pasta-salmon', name: 'Pâtes au Saumon', nameEn: 'Creamy Salmon Pasta', description: 'Silky cream sauce pasta with salmon flakes.', price: 100, isSignature: true, dietary: ['halal'] }
            ]
          },
          {
            id: 'soups-moroccan-mains',
            title: 'Warming Soups, Tagines & Bistro Mains',
            titleEn: 'Warming Soups, Tagines & Bistro Mains',
            description: 'Hearty Atlas mountain comfort food for cool Ifrane evenings.',
            items: [
              { id: 'lapaix-french-onion-soup', name: 'French Onion Soup', nameEn: 'Gratinated French Onion Soup', translations: { ar: 'شوربة البصل الفرنسية بالجبن', en: 'Gratinated French Onion Soup', es: 'Sopa de Cebolla Gratinada', de: 'Französische Zwiebelsuppe Überbacken' }, description: 'Caramelized onion beef broth topped with crusty baguette and melted bubbling gruyère cheese.', price: 65, isSignature: true, dietary: ['halal'] },
              { id: 'lapaix-hargma', name: 'Hargma de Veau aux Pois Chiches', nameEn: 'Veal Hargma with Chickpeas', description: 'Slow-simmered traditional Moroccan veal foot and chickpea stew.', price: 85, dietary: ['halal', 'gluten-free'] },
              { id: 'lapaix-rabbit-tagine', name: 'Tajine de Lapin aux Raisins Secs', nameEn: 'Rabbit Tagine with Raisins', description: 'Slow-cooked rabbit tagine flavored with sweet raisins and warm Atlas spices.', price: 90, isSignature: true, dietary: ['halal', 'gluten-free'] },
              { id: 'lapaix-lamb-prune-tagine', name: 'Lamb Tagine with Prunes', nameEn: 'Slow-Cooked Lamb, Prune & Almond Tagine', localName: 'Tajine Agneau Pruneaux', translations: { ar: 'طاجين اللحم بالبرقوق واللوز', en: 'Slow-Cooked Lamb, Prune & Almond Tagine', es: 'Tajín de Cordero con Ciruelas', de: 'Lamm-Tajine mit Pflaumen & Mandeln' }, description: 'Middle Atlas lamb simmered in saffron and cinnamon with sweet prunes and toasted sesame almonds.', price: 145, isSignature: true, dietary: ['halal', 'gluten-free'] },
              { id: 'lapaix-woodfired-pizza', name: 'Wood-Fired Pizza / Spaghetti Bolognese', nameEn: 'Wood-Fired Margherita or Beef Spaghetti', translations: { ar: 'بيتزا على الحطب أو سباغيتي بولونيز', en: 'Wood-Fired Margherita or Beef Spaghetti', es: 'Pizza a la Leña o Espaguetis', de: 'Holzofen-Pizza oder Spaghetti Bolognese' }, description: 'Stone-baked pizza or classic beef tomato spaghetti served piping hot.', price: 95, dietary: ['halal'] }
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
        tag: 'Clear Printed Chalet Menu',
        tagColor: 'money',
        tone: 'good',
        description: 'Transparent printed prices (~35–145 MAD per dish, ~110 MAD full breakfast); cash and credit cards accepted with no surprise fees.',
        state: 'verified'
      },
      {
        id: 'health-safety',
        title: 'Health & Safety',
        icon: 'droplets',
        tag: 'High-Turnover Downtown Kitchen',
        tagColor: 'water',
        tone: 'good',
        description: 'Busy central café-pâtisserie and restaurant near Jardin du Lion keeping pastries, hot drinks, and cooked plates fresh.',
        state: 'verified'
      },
      {
        id: 'culinary-authenticity',
        title: 'Culinary Authenticity',
        icon: 'chef',
        tag: 'Moroccan & French Café Blend',
        tagColor: 'food',
        tone: 'good',
        description: 'Combines Middle Atlas lamb tagines with French onion soup, wood-fired pizzas, and European-style patisserie; 100% halal and dry.',
        state: 'verified'
      },
      {
        id: 'comfort-environment',
        title: 'Comfort & Atmosphere',
        icon: 'megaphone',
        tag: 'Heated Glass Terrace & AC',
        tagColor: 'safety',
        tone: 'good',
        description: 'Step-free central venue with heated glass terrace for cold seasons, AC indoor seating, Wi-Fi, and nearby parking; lively on weekends.',
        state: 'verified'
      },
      {
        id: 'service-expectations',
        title: 'Service Expectations',
        icon: 'clock',
        tag: 'Slower Weekend Terrace Service',
        tagColor: 'safety',
        tone: 'caution',
        description: 'Open daily 07:30–23:00; attentive off-peak, though terrace waiting times grow during packed winter and holiday weekends.',
        state: 'verified'
      }
    ],
    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: 'eat-ifrane_azrou-my-lil-rome',
    city: 'ifrane_azrou',

    // ── 1. QUIZ ──
    quiz: {
      lifestyle: 'lean',
      groupTypes: ['friends', 'family', 'solo', 'couple', 'kids-friendly'],
      mealTypes: ['lunch', 'dinner'],
      experienceTypes: ['casual', 'bistro'],
      foodStyles: ['Italian', 'Pizza', 'International'],
      cuisineTags: ['international'],
      archetypeAffinity: ['budget', 'social-collector', 'foodie', 'first-timer'],
      vibeTags: ['family-friendly', 'local-favorite', 'relaxed', 'intimate'],
      crowdLevel: 'bustling'
    },

    // ── 2. FILTER ──
    filter: {
      pricePerPerson: 12,
      isHalal: true,
      halalStatus: 'halal-certified',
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
      paymentMethods: ['cash', 'credit_card'],
      tags: [
        'halal',
        'vegetarian',
        'dry',
        'lunch',
        'dinner',
        'terrace',
        'wifi',
        'ac',
        'delivery',
        'family-friendly',
        'price-mid',
        'local-favorite',
        'ramadan-friendly'
      ],
      isHiddenGem: false,
      isTemporarilyHidden: false,
      verificationStatus: 'verified'
    },

    // ── 3. UI ──
    ui: {
      name: 'My Lil Rome (La Mamma)',
      neighborhood: 'Centre-Ville (Chalet)',
      description: 'A cozy, highly-rated Italian pizzeria (also branded as La Mamma) in the heart of Ifrane. Popular among Al Akhawayn University students and visiting families for crisp wood-fired pizzas and freshly tossed pastas.',
      customStory: 'Tucked along the pedestrian Rue des Églantiers near Foodies, La Mamma by My Lil Rome brings stone-baked Italian comfort food and a cozy hearth vibe to Ifrane’s central promenade.',
      tip: 'Note the split lunch and dinner kitchen schedule—check midday break hours before walking over, and order ahead for delivery or takeaway.',
      badge: 'local-favorite',
      bestDishes: [
        'Pizza Margherita Special',
        'Pesto Penne',
        'Garlic Cheese Bread'
      ],
      pros: [
        'Crisp wood-fired thin-crust pizzas and freshly cooked pasta',
        'Student- and family-friendly pricing with credit cards accepted',
        'Online ordering and delivery available via La Mamma'
      ],
      cons: [
        'Located on a pedestrian street (rue piétonne), so cars must park a short walk away',
        'Pauses service between lunch and dinner shifts'
      ],
      knowBeforeYouGo: [
        'Operating as La Mamma by My Lil Rome on Rue des Églantiers.',
        'Alcohol-free; watch for the midday break between lunch and dinner.'
      ],
      viewType: 'street',
      languagesSpoken: ['Arabic', 'French', 'English'],
      bestTimeToVisit: 'Dinner around 19:30 when the wood oven is firing',
      averageWaitMinutes: 10,
      exactAddressAndCoordinates: {
        address: 'Rue des Églantiers (rue piétonne), Centre-Ville, Ifrane 53000',
        lat: 33.5279,
        lng: -5.1092
      },
      googleRating: 4.9,
      googleReviewCount: 510,
      tripadvisorRating: 4.8,
      tripadvisorReviewCount: 120,
      theforkRating: 4.6,
      theforkReviewCount: 35,
      restaurantguruRating: 4.9,
      restaurantguruReviewCount: 510,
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
      seasonalHoursNote: 'Observes a brief midday pause between lunch and dinner services.',
      googleMapsUrl: 'https://maps.google.com/?q=My+Lil+Rome+Ifrane',
      reservationMethod: ['phone', 'whatsapp', 'online', 'walk-in'],
      reservationContact: '+212616448308',
      bookingUrl: 'https://lamamma.shop',
      whatsappNumber: '+212616448308',
      website: 'https://lamamma.shop',
      instagram: 'not-available',
      menu: {
        currency: 'MAD',
        lastUpdated: '2026-12-25',
        serviceChargeIncluded: true,
        sections: [
          {
            id: 'mamma-pizzas',
            title: 'Pizzas',
            titleEn: 'Stone-Baked Pizzas',
            description: 'Popular casual Italian pizzas on Rue des Églantiers (cash only; prices indicative).',
            items: [
              { id: 'mamma-focaccia', name: 'Focaccia', nameEn: 'Focaccia Bread', description: 'Warm Italian olive oil focaccia.', price: 20, dietary: ['halal', 'vegan', 'dairy-free'] },
              { id: 'mamma-margherita', name: 'Pizza Margherita', nameEn: 'Pizza Margherita', description: 'Tomato sauce, mozzarella, and basil.', price: 45, dietary: ['halal', 'vegetarian'] },
              { id: 'mamma-pepperoni', name: 'Pizza Pepperoni / Tonno', nameEn: 'Pepperoni or Tuna Pizza', description: 'Choice of halal pepperoni or tuna with mozzarella.', price: 50, dietary: ['halal'] },
              { id: 'mamma-quattro', name: 'La Mamma / Quattro Formaggi', nameEn: 'La Mamma or Four Cheese Pizza', description: 'Cream base, mozzarella, turkey ham, artichokes, and ricotta.', price: 55, isSignature: true, dietary: ['halal'] },
              { id: 'mamma-pollo-funghi', name: 'Pollo con Funghi', nameEn: 'Chicken & Mushroom Pizza', description: 'Mushroom emulsion topped with chicken breast and cheese.', price: 60, dietary: ['halal'] },
              { id: 'mamma-vegetariana', name: 'Vegetariana', nameEn: 'Vegetarian Pizza', description: 'Seasonal roasted vegetables and melted mozzarella.', price: 65, dietary: ['halal', 'vegetarian'] },
              { id: 'mamma-speciale', name: 'La Speciale', nameEn: 'House Special Pizza', description: 'Four-cheese Italian house specialty.', price: 70, dietary: ['halal'] },
              { id: 'mamma-pere-noci', name: 'Pere e Noci', nameEn: 'Pear, Walnut & Beef Pizza', description: 'Cheese cream base, sweet pear, walnuts, and ground beef.', price: 75, isSignature: true, dietary: ['halal'] }
            ]
          },
          {
            id: 'mamma-pasta-salads',
            title: 'Pâtes, Salades & Pannuzo',
            titleEn: 'Pasta, Salads & Sandwiches',
            description: 'Comforting homemade pastas and stuffed Italian sandwiches.',
            items: [
              { id: 'mamma-pasta-classic', name: 'Carbonara / Tre Formaggi', nameEn: 'Carbonara or Three Cheese Pasta', description: 'Creamy Italian pasta classic.', price: 50, dietary: ['halal'] },
              { id: 'mamma-bolognese', name: 'Pâtes Bolognaise', nameEn: 'Bolognese Pasta', description: 'Slow-cooked tomato sauce, minced beef, carrots, onions, and basil.', price: 50, dietary: ['halal'] },
              { id: 'mamma-forestieres', name: 'Pâtes Forestières', nameEn: 'Chicken & Mushroom Cream Pasta', description: 'Mushroom cream sauce with chicken supreme.', price: 50, dietary: ['halal'] },
              { id: 'mamma-burrata-salad', name: 'Perle di Mozzarella / Salade Burrata', nameEn: 'Mozzarella or Burrata Salad', description: 'Fresh Italian cheese salad with tomatoes.', price: 58, dietary: ['halal', 'vegetarian', 'gluten-free'] },
              { id: 'mamma-pannuzo', name: 'Pannuzo Sandwich', nameEn: 'Stuffed Pannuzo Flatbread', description: 'Baked focaccia sandwich with mozzarella, garlic, cherry tomatoes, arugula, and choice of filling.', price: 80, dietary: ['halal'] }
            ]
          },
          {
            id: 'mamma-desserts-drinks',
            title: 'Desserts & Boissons',
            titleEn: 'Desserts & Drinks',
            description: 'Classic Italian desserts and refreshing soft drinks.',
            items: [
              { id: 'mamma-water', name: 'Eau / Eau Gazeuse', nameEn: 'Mineral or Sparkling Water', description: 'Bottled water.', price: 10, dietary: ['halal', 'vegan', 'gluten-free', 'dairy-free'] },
              { id: 'mamma-soda', name: 'Boissons Gazeuses', nameEn: 'Soft Drinks', description: 'Standard chilled sodas.', price: 15, dietary: ['halal', 'vegan', 'gluten-free', 'dairy-free'] },
              { id: 'mamma-panna-cotta', name: 'Panna Cotta', nameEn: 'Panna Cotta', description: 'Chilled silky vanilla cream dessert.', price: 25, dietary: ['halal', 'vegetarian', 'gluten-free'] },
              { id: 'mamma-mocktail', name: 'Virgin Mojito / Mocktail', nameEn: 'Virgin Mojito or Mocktail', description: 'Alcohol-free citrus-mint refresher.', price: 32, dietary: ['halal', 'vegan', 'gluten-free', 'dairy-free'] },
              { id: 'mamma-tiramisu', name: 'Tiramisu della Mamma', nameEn: 'Homemade Tiramisu', description: 'Signature house coffee-mascarpone tiramisu.', price: 35, isSignature: true, dietary: ['halal', 'vegetarian'] }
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
        tag: 'Transparent Pizzeria Pricing',
        tagColor: 'money',
        tone: 'good',
        description: 'Fair, clearly listed pricing (~70–140 MAD/person); cash and credit cards accepted.',
        state: 'verified'
      },
      {
        id: 'health-safety',
        title: 'Health & Safety',
        icon: 'droplets',
        tag: 'Fresh Wood-Fired Prep',
        tagColor: 'water',
        tone: 'good',
        description: 'Clean pizzeria kitchen baking fresh thin-crust pizzas and pastas to order.',
        state: 'verified'
      },
      {
        id: 'culinary-authenticity',
        title: 'Culinary Authenticity',
        icon: 'chef',
        tag: 'Halal Wood-Fired Italian',
        tagColor: 'food',
        tone: 'good',
        description: 'Crisp wood-fired pizzas and pasta bowls tailored to local halal standards (100% dry).',
        state: 'verified'
      },
      {
        id: 'comfort-environment',
        title: 'Comfort & Atmosphere',
        icon: 'megaphone',
        tag: 'Pedestrian Street Cozy Chalet',
        tagColor: 'safety',
        tone: 'good',
        description: 'Warm indoor space with AC, Wi-Fi, and outdoor tables on pedestrian Rue des Églantiers (short walk from street parking).',
        state: 'verified'
      },
      {
        id: 'service-expectations',
        title: 'Service Expectations',
        icon: 'clock',
        tag: 'Midday Break Between Shifts',
        tagColor: 'safety',
        tone: 'caution',
        description: 'Quick, friendly service popular with AUI students; keep in mind the brief pause between lunch and dinner services.',
        state: 'verified'
      }
    ],
    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: 'eat-ifrane_azrou-foodies',
    city: 'ifrane_azrou',

    // ── 1. QUIZ ──
    quiz: {
      lifestyle: 'lean',
      groupTypes: ['friends', 'solo', 'family', 'kids-friendly'],
      mealTypes: ['lunch', 'dinner', 'late-night', 'snack'],
      experienceTypes: ['casual'],
      foodStyles: ['Burger', 'International', 'Grill & BBQ'],
      cuisineTags: ['international'],
      archetypeAffinity: ['budget', 'modern-nomad', 'social-collector'],
      vibeTags: ['bustling', 'local-favorite', 'family-friendly'],
      crowdLevel: 'bustling'
    },

    // ── 2. FILTER ──
    filter: {
      pricePerPerson: 10,
      isHalal: true,
      halalStatus: 'halal-certified',
      isVegetarianFriendly: true,
      servesAlcohol: false,
      alcoholPolicy: 'dry',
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
      ramadanFriendly: 'special-ftour',
      closedDays: [],
      seatingTypes: ['indoor', 'outdoor'],
      paymentMethods: ['cash', 'credit_card'],
      tags: [
        'halal',
        'vegetarian',
        'dry',
        'lunch',
        'dinner',
        'late-night',
        'snack',
        'wifi',
        'ac',
        'delivery',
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
      name: 'Foodies Ifrane',
      neighborhood: 'Centre-Ville (Chalet)',
      description: 'A trendy gourmet burger and grill joint serving juicy smash burgers, crispy chicken tenders, loaded fries, and thick milkshakes late into the night.',
      customStory: 'Positioned on Rue des Églantiers right in central Ifrane, Foodies is an AUI student staple known for fresh, never-frozen halal beef smash burgers and late-night hours until 03:00–04:00.',
      tip: 'Indoor seating is tiny (just a couple of tables inside and outside), so plan for takeaway or delivery if visiting with a big group at peak dinner.',
      badge: 'local',
      bestDishes: [
        'Smash Cheeseburger',
        'Crispy Chicken Tender Combo',
        'Loaded Truffle Fries'
      ],
      pros: [
        'Fresh, never-frozen halal burgers, tenders, and burrito bowls',
        'Stays open super late (until 03:00 Sun–Thu and 04:00 Fri–Sat)',
        'Online/app delivery and card payments accepted'
      ],
      cons: [
        'Very small dine-in capacity (only 2 small indoor tables and 2 outdoor tables)',
        'Can get backed up on late-night weekend student orders'
      ],
      knowBeforeYouGo: [
        'Open daily from 12:00 until 03:00 (04:00 Fri–Sat); strictly dry.',
        'Order via foodies.ma or takeaway if dining with a larger group.'
      ],
      viewType: 'street',
      languagesSpoken: ['Arabic', 'French', 'English'],
      bestTimeToVisit: 'Lunch around 13:00 or late-night snack after 22:00',
      averageWaitMinutes: 10,
      exactAddressAndCoordinates: {
        address: 'Rue des Églantiers, Centre-Ville, Ifrane 53000',
        lat: 33.5278,
        lng: -5.109
      },
      googleRating: 4.8,
      googleReviewCount: 1614,
      tripadvisorRating: 4.6,
      tripadvisorReviewCount: 180,
      theforkRating: 4.5,
      theforkReviewCount: 50,
      restaurantguruRating: 4.9,
      restaurantguruReviewCount: 1614,
      openTime: '12:00',
      closeTime: '03:00',
      weeklySchedule: [
        { day: 'Monday', openTime: '12:00', closeTime: '03:00', isClosed: false },
        { day: 'Tuesday', openTime: '12:00', closeTime: '03:00', isClosed: false },
        { day: 'Wednesday', openTime: '12:00', closeTime: '03:00', isClosed: false },
        { day: 'Thursday', openTime: '12:00', closeTime: '03:00', isClosed: false },
        { day: 'Friday', openTime: '12:00', closeTime: '04:00', isClosed: false },
        { day: 'Saturday', openTime: '12:00', closeTime: '04:00', isClosed: false },
        { day: 'Sunday', openTime: '12:00', closeTime: '03:00', isClosed: false }
      ],
      seasonalHoursNote: 'Extended late-night hours until 04:00 on Fridays and Saturdays.',
      googleMapsUrl: 'https://maps.google.com/maps/search/foodies+ifrane/data=!4m2!3m1!1s0xda1d7f1d3c9fb75:0x2650ba01f42aad7a',
      reservationMethod: ['walk-in', 'online', 'phone'],
      reservationContact: '+212670820928',
      bookingUrl: 'https://www.foodies.ma',
      whatsappNumber: '',
      website: 'https://www.foodies.ma',
      instagram: 'not-available',
      menu: {
        currency: 'MAD',
        lastUpdated: '2026-12-25',
        serviceChargeIncluded: true,
        sections: [
          {
            id: 'foodies-mains',
            title: 'Burgers, Wraps, Tacos & Bowls',
            titleEn: 'Burgers, Wraps, Tacos & Bowls',
            description: 'Menu highlights from foodies.ma. Exact itemized prices vary by combo and delivery app; average spend is 50–100 MAD per person (mains typically 40–80 MAD).',
            items: [
              { id: 'foodies-burger', name: 'Signature Homemade Burgers', nameEn: 'Signature Homemade Burgers', description: 'Fresh-grilled beef or chicken burgers with melted cheese and house sauces.', price: 65, isSignature: true, dietary: ['halal'], portionNotes: 'Indicative price (mains 40–80 MAD)' },
              { id: 'foodies-wings', name: 'Crispy Chicken Wings', nameEn: 'Crispy Chicken Wings', description: 'Golden crispy fried chicken wings with dipping sauces.', price: 55, dietary: ['halal'], portionNotes: 'Indicative price' },
              { id: 'foodies-wraps-tacos', name: 'Loaded Wraps & French Tacos', nameEn: 'Loaded Wraps & Tacos', description: 'Toasted wraps and hearty fast-casual tacos.', price: 55, dietary: ['halal'], portionNotes: 'Indicative price' },
              { id: 'foodies-burrito-bowl', name: 'Burrito Bowls & Fresh Salads', nameEn: 'Burrito Bowls & Salads', description: 'Customizable rice burrito bowls and crisp salads.', price: 60, dietary: ['halal'], portionNotes: 'Indicative price' },
              { id: 'foodies-mozzarella-sticks', name: 'Mozzarella Sticks & Potato Sides', nameEn: 'Mozzarella Sticks & Sides', description: 'Shareable crispy cheese sticks and seasoned fries.', price: 35, dietary: ['halal', 'vegetarian'], portionNotes: 'Indicative price' }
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
        tag: 'Clear Student-Friendly Pricing',
        tagColor: 'money',
        tone: 'good',
        description: 'Fixed menu pricing (~80–120 MAD/person); cash, cards, and online orders accepted.',
        state: 'verified'
      },
      {
        id: 'health-safety',
        title: 'Health & Safety',
        icon: 'droplets',
        tag: 'Fresh Never-Frozen Prep',
        tagColor: 'water',
        tone: 'good',
        description: 'Clean fast-casual grill using fresh, never-frozen halal beef and chicken.',
        state: 'verified'
      },
      {
        id: 'culinary-authenticity',
        title: 'Culinary Authenticity',
        icon: 'chef',
        tag: 'Halal Smash Burgers & Tenders',
        tagColor: 'food',
        tone: 'good',
        description: 'American-style halal smash burgers, tenders, wraps, and burrito bowls; completely alcohol-free.',
        state: 'verified'
      },
      {
        id: 'comfort-environment',
        title: 'Comfort & Atmosphere',
        icon: 'megaphone',
        tag: 'Very Limited Dine-In Tables',
        tagColor: 'alert',
        tone: 'caution',
        description: 'Tiny storefront with AC, Wi-Fi, and step-free access, but only 2 indoor tables and 2 outdoor tables—best for takeaway or delivery.',
        state: 'verified'
      },
      {
        id: 'service-expectations',
        title: 'Service Expectations',
        icon: 'clock',
        tag: 'Open Late Until 03:00–04:00',
        tagColor: 'safety',
        tone: 'good',
        description: 'Fast prep from noon until 03:00 (04:00 Fri–Sat); dine-in tables fill fast at peak student meal times.',
        state: 'verified'
      }
    ],
    reviewsData: {
      sources: [
        { source: 'Google Maps', rating: 4.5, maxRating: 5, reviewCount: 1500, url: 'https://maps.google.com/maps/search/foodies+ifrane/data=!4m2!3m1!1s0xda1d7f1d3c9fb75:0x2650ba01f42aad7a' },
        { source: 'Tripadvisor', rating: 4.0, maxRating: 5 }
      ],
      reviews: [
        {
          id: 'foodies-if-rev-1',
          author: 'Google Maps Guest',
          gender: 'other',
          postedDate: '2026-09-18',
          source: 'Google Maps',
          rating: 5,
          sentiment: 'good',
          tags: ['Cozy Decor', 'Service', 'Food Quality'],
          text: "A nice and cozy restaurant with really nice decoration all wooden themed. The service is amazing, and the food here is well done and delicious."
        },
        {
          id: 'foodies-if-rev-2',
          author: 'Restaurant Guru Diner',
          gender: 'other',
          postedDate: '2026-08-24',
          source: 'Restaurant Guru',
          rating: 5,
          sentiment: 'good',
          tags: ['Atmosphere', 'Prompt Service', 'Staff'],
          text: "The intimate atmosphere of this place allows visitors to relax, and the professional staff and prompt service make it stand out."
        }
      ]
    }
  },

  {
    id: 'eat-ifrane_azrou-gite-cedre-gouraud',
    city: 'ifrane_azrou',

    // ── 1. QUIZ ──
    quiz: {
      lifestyle: 'lean',
      groupTypes: ['family', 'friends', 'solo', 'couple', 'nature-lover', 'kids-friendly'],
      mealTypes: ['breakfast', 'lunch', 'dinner'],
      experienceTypes: ['hidden-gem', 'traditional', 'casual'],
      foodStyles: ['Berber', 'Moroccan', 'Grill & BBQ'],
      cuisineTags: ['moroccan-traditional', 'cafe-pastry'],
      archetypeAffinity: ['adventure', 'quiet-mystic', 'history-weaver', 'budget', 'relaxed'],
      vibeTags: ['authentic', 'hidden-gem', 'tranquil', 'shaded', 'relaxed'],
      crowdLevel: 'balanced'
    },

    // ── 2. FILTER ──
    filter: {
      pricePerPerson: 12,
      isHalal: true,
      halalStatus: 'halal-certified',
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
      hasEnglishStaff: false,
      hasFrenchStaff: true,
      ramadanFriendly: 'serves-lunch',
      closedDays: [],
      seatingTypes: ['garden', 'terrace', 'indoor'],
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
        'grill',
        'terrace',
        'wifi',
        'parking',
        'family-friendly',
        'price-mid',
        'hidden-gem',
        'authentic'
      ],
      isHiddenGem: true,
      isTemporarilyHidden: false,
      verificationStatus: 'verified'
    },

    // ── 3. UI ──
    ui: {
      name: 'Gîte Cèdre Gouraud',
      neighborhood: 'Ahadaf (Cedar forest gateway)',
      description: 'A rustic mountain woodland eatery and terrace located along Route du Cèdre Gouraud at the edge of the ancient cedar forest, serving piping-hot Berber claypot tagines, grilled brochettes, and Middle Atlas herb tea.',
      customStory: 'Replacing informal roadside guesswork with an established cedar-forest guesthouse kitchen on Route Cèdre Gouraud, this peaceful garden terrace is a natural lunch stop after seeing the Barbary macaques.',
      tip: 'Combine a cedar-forest walk with lunch on the garden terrace, and keep snacks/belongings secured around wild Barbary macaques nearby.',
      badge: 'hidden-gem',
      bestDishes: [
        'Berber Lamb Tagine with Vegetables',
        'Charcoal Grilled Kefta Brochettes',
        'Middle Atlas Wild Thyme Tea'
      ],
      pros: [
        'Quiet garden and terrace dining surrounded by fresh cedar-forest air',
        'On-site parking and complimentary Wi-Fi unlike informal forest stalls',
        'Hearty traditional Berber tagines and charcoal grills after forest hikes'
      ],
      cons: [
        'Cash only; remote forest road location without public transit',
        'No indoor AC and limited English fluency (French and Arabic spoken)'
      ],
      knowBeforeYouGo: [
        'Located along Route Cèdre Gouraud outside Azrou; bring cash in MAD.',
        'Alcohol-free Berber kitchen.'
      ],
      viewType: 'mountain',
      languagesSpoken: ['Arabic', 'French', 'Berber / Amazigh'],
      bestTimeToVisit: 'Lunch around 13:00 after visiting the Cèdre Gouraud macaques',
      averageWaitMinutes: 15,
      exactAddressAndCoordinates: {
        address: 'Route Cèdre Gouraud, Ahadaf, Azrou 53100',
        lat: 33.4165,
        lng: -5.1765
      },
      googleRating: 4.5,
      googleReviewCount: 190,
      tripadvisorRating: 4.4,
      tripadvisorReviewCount: 65,
      theforkRating: 0,
      theforkReviewCount: 0,
      restaurantguruRating: 4.5,
      restaurantguruReviewCount: 160,
      openTime: '09:00',
      closeTime: '20:00',
      weeklySchedule: [
        { day: 'Monday', openTime: '09:00', closeTime: '20:00', isClosed: false },
        { day: 'Tuesday', openTime: '09:00', closeTime: '20:00', isClosed: false },
        { day: 'Wednesday', openTime: '09:00', closeTime: '20:00', isClosed: false },
        { day: 'Thursday', openTime: '09:00', closeTime: '20:00', isClosed: false },
        { day: 'Friday', openTime: '09:00', closeTime: '20:00', isClosed: false },
        { day: 'Saturday', openTime: '09:00', closeTime: '20:00', isClosed: false },
        { day: 'Sunday', openTime: '09:00', closeTime: '20:00', isClosed: false }
      ],
      seasonalHoursNote: 'Winter snow on Route Cèdre Gouraud can occasionally restrict road access—check weather in Jan/Feb.',
      googleMapsUrl: 'https://maps.google.com/?q=Gite+Cedre+Gouraud+Azrou',
      reservationMethod: ['walk-in', 'phone'],
      reservationContact: 'not-available',
      bookingUrl: '',
      whatsappNumber: '',
      website: 'not-available',
      instagram: 'not-available',
      menu: {
        currency: 'MAD',
        lastUpdated: '2026-01-01',
        serviceChargeIncluded: true,
        sections: []
      }
    },

    // ── 4. WORRIES ──
    worries: [
      {
        id: 'financial-trust',
        title: 'Financial Trust',
        icon: 'receipt',
        tag: 'Cash-Only Forest Dining',
        tagColor: 'money',
        tone: 'caution',
        description: 'Moderate forest-gateway pricing (~80–140 MAD/person); confirm dish totals upfront and carry cash.',
        state: 'verified'
      },
      {
        id: 'health-safety',
        title: 'Health & Safety',
        icon: 'droplets',
        tag: 'Hot Tagines & Charcoal Grills',
        tagColor: 'water',
        tone: 'good',
        description: 'Established gîte kitchen cooking tagines and grills fresh to order; stick to bottled water and thoroughly cooked meats.',
        state: 'verified'
      },
      {
        id: 'culinary-authenticity',
        title: 'Culinary Authenticity',
        icon: 'chef',
        tag: 'Middle Atlas Berber Kitchen',
        tagColor: 'food',
        tone: 'good',
        description: 'Authentic Middle Atlas Berber tagines, kefta brochettes, and wild thyme tea; 100% halal and alcohol-free.',
        state: 'verified'
      },
      {
        id: 'comfort-environment',
        title: 'Comfort & Atmosphere',
        icon: 'megaphone',
        tag: 'Cedar Forest Garden & Parking',
        tagColor: 'safety',
        tone: 'good',
        description: 'Peaceful shaded garden and terrace with parking and Wi-Fi on Route Cèdre Gouraud; no AC and chilly in winter.',
        state: 'verified'
      },
      {
        id: 'service-expectations',
        title: 'Service Expectations',
        icon: 'clock',
        tag: 'Unhurried Rural Pace',
        tagColor: 'safety',
        tone: 'good',
        description: 'Relaxed walk-in hospitality (09:00–20:00); allow 20–30 minutes for fresh claypot tagines.',
        state: 'verified'
      }
    ],
    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: 'eat-ifrane_azrou-le-cedray',
    city: 'ifrane_azrou',

    // ── 1. QUIZ ──
    quiz: {
      lifestyle: 'premium',
      groupTypes: ['couple', 'business-friendly', 'seniors'],
      mealTypes: ['dinner'],
      experienceTypes: ['fine-dining', 'romantic', 'lounge'],
      foodStyles: ['French', 'European', 'French-Moroccan'],
      cuisineTags: ['international', 'moroccan-traditional'],
      archetypeAffinity: ['luxury-curator', 'foodie', 'luxury', 'quiet-mystic'],
      vibeTags: ['romantic', 'quiet', 'intimate', 'step-free'],
      crowdLevel: 'quiet'
    },

    // ── 2. FILTER ──
    filter: {
      pricePerPerson: 65,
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
      seatingTypes: ['indoor'],
      paymentMethods: ['credit_card', 'cash'],
      tags: [
        'halal',
        'vegetarian',
        'alcohol',
        'dinner',
        'fine-dining',
        'steakhouse',
        'wifi',
        'ac',
        'parking',
        'wheelchair-accessible',
        'step-free',
        'couple',
        'fine',
        'price-premium'
      ],
      isHiddenGem: false,
      isTemporarilyHidden: false,
      verificationStatus: 'verified'
    },

    // ── 3. UI ──
    ui: {
      name: 'Le Cedray',
      neighborhood: 'Michlifen',
      description: 'Luxurious alpine chalet fine-dining venue at the 5-star Michlifen Resort & Golf, offering elevated French gastronomy, game specialties, and an exceptional wine cellar.',
      customStory: 'Framed by stone fireplaces and cedar beams at 1,650 meters altitude inside the 5-star Michlifen Resort & Golf, Le Cedray is Ifrane’s flagship destination for French haute cuisine and Middle Atlas trout.',
      tip: 'Reservations are mandatory and a smart-elegant dress code applies fitting this five-star mountain lodge.',
      badge: 'splurge',
      bestDishes: [
        'Foie Gras Poêlé',
        'Middle Atlas Trout Meunière',
        'Filet de Boeuf aux Morilles'
      ],
      pros: [
        'Five-star alpine chalet ambiance with roaring fireplaces and mountain vistas',
        'Exceptional Moroccan and French wine cellar paired with seasonal gastronomy',
        'Valet parking, AC/heating, Wi-Fi, and full step-free resort accessibility'
      ],
      cons: [
        'Highest fine-dining price tier in Ifrane (mains & sharing dishes 300–860+ MAD)',
        'Dinner-only and requires advance reservations'
      ],
      knowBeforeYouGo: [
        'Located inside Michlifen Resort & Golf (Avenue Hassan II, BP 18).',
        'Smart-elegant dress code; serves alcohol.'
      ],
      viewType: 'mountain',
      languagesSpoken: ['Arabic', 'French', 'English'],
      bestTimeToVisit: 'Dinner at 20:00 for a fireside fine-dining evening',
      averageWaitMinutes: 0,
      exactAddressAndCoordinates: {
        address: 'Michlifen Resort & Golf, Avenue Hassan II, BP n°18, Michlifen, Ifrane 53000',
        lat: 33.533466,
        lng: -5.102987
      },
      googleRating: 4.8,
      googleReviewCount: 1374,
      tripadvisorRating: 4.9,
      tripadvisorReviewCount: 320,
      theforkRating: 4.8,
      theforkReviewCount: 110,
      restaurantguruRating: 4.8,
      restaurantguruReviewCount: 1200,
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
      seasonalHoursNote: 'Open evenings; confirm exact operating days via michlifen.com in low season.',
      googleMapsUrl: 'https://maps.google.com/?q=Le+Cedray+Michlifen+Ifrane',
      reservationMethod: ['phone', 'online', 'website'],
      reservationContact: '+212535864000',
      bookingUrl: 'https://www.michlifen.com',
      whatsappNumber: '',
      website: 'https://www.michlifen.com',
      instagram: 'not-available',
      menu: {
        currency: 'MAD',
        lastUpdated: '2026-01-01',
        serviceChargeIncluded: true,
        sections: []
      }
    },

    // ── 4. WORRIES ──
    worries: [
      {
        id: 'financial-trust',
        title: 'Financial Trust',
        icon: 'receipt',
        tag: '5-Star Resort Fine-Dining Pricing',
        tagColor: 'money',
        tone: 'caution',
        description: 'Luxury 5-star pricing (starters ~160–190 MAD, mains/sharing up to 860 MAD); transparent menu and credit cards accepted.',
        state: 'verified'
      },
      {
        id: 'health-safety',
        title: 'Health & Safety',
        icon: 'droplets',
        tag: 'Five-Star Resort Kitchen',
        tagColor: 'water',
        tone: 'good',
        description: 'Luxury Michlifen Resort kitchen using local farm cheeses and fresh Atlas and coastal sourcing under strict hygiene.',
        state: 'verified'
      },
      {
        id: 'culinary-authenticity',
        title: 'Culinary Authenticity',
        icon: 'chef',
        tag: 'French Alpine Gastronomy',
        tagColor: 'food',
        tone: 'good',
        description: 'Elevated French gastronomy featuring Middle Atlas trout, game, and a serious wine cellar.',
        state: 'verified'
      },
      {
        id: 'comfort-environment',
        title: 'Comfort & Atmosphere',
        icon: 'megaphone',
        tag: 'Palatial Lodge & Valet Parking',
        tagColor: 'safety',
        tone: 'good',
        description: 'Stone-and-timber chalet dining room with fireplaces, AC/heating, Wi-Fi, valet parking, and step-free access.',
        state: 'verified'
      },
      {
        id: 'service-expectations',
        title: 'Service Expectations',
        icon: 'clock',
        tag: 'Reservation & Dress Code Required',
        tagColor: 'safety',
        tone: 'good',
        description: 'Formal dinner-only service (19:00–23:30); advance booking and smart-elegant attire required.',
        state: 'verified'
      }
    ],
    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: 'eat-ifrane_azrou-le-chalet',
    city: 'ifrane_azrou',

    // ── 1. QUIZ ──
    quiz: {
      lifestyle: 'premium',
      groupTypes: ['family', 'friends', 'couple', 'kids-friendly'],
      mealTypes: ['breakfast', 'brunch', 'lunch'],
      experienceTypes: ['casual', 'bistro'],
      foodStyles: ['French', 'Mediterranean', 'European', 'International'],
      cuisineTags: ['international'],
      archetypeAffinity: ['luxury-curator', 'relaxed', 'foodie', 'luxury'],
      vibeTags: ['family-friendly', 'step-free', 'relaxed', 'sunset-view'],
      crowdLevel: 'balanced'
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
      nearCenter: false,
      hasEnglishStaff: true,
      hasFrenchStaff: true,
      ramadanFriendly: 'serves-lunch',
      closedDays: [],
      seatingTypes: ['indoor', 'terrace'],
      paymentMethods: ['credit_card', 'cash'],
      tags: [
        'halal',
        'vegetarian',
        'alcohol',
        'breakfast',
        'brunch',
        'lunch',
        'terrace',
        'sunset-view',
        'wifi',
        'ac',
        'parking',
        'family-friendly',
        'wheelchair-accessible',
        'step-free',
        'fine',
        'price-premium'
      ],
      isHiddenGem: false,
      isTemporarilyHidden: false,
      verificationStatus: 'verified'
    },

    // ── 3. UI ──
    ui: {
      name: 'Le Chalet',
      neighborhood: 'Michlifen',
      description: 'Warm mountain brasserie and sun-drenched terrace overlooking cedar forests, serving hearty alpine classics, fondues, Mediterranean lunches, and gourmet resort breakfasts.',
      customStory: 'Positioned beside the broad sunny terrace of Michlifen Resort & Golf, Le Chalet transitions seamlessly from generous mountain breakfasts (07:30–11:00) to Mediterranean salads, pasta, and warm cheese fondues at lunch.',
      tip: 'Request a terrace table beneath the parasols on clear sunny days for sweeping views over the surrounding cedar ridge.',
      badge: 'splurge',
      bestDishes: [
        'Traditional Cheese Fondue',
        'Michlifen Club Sandwich',
        'Artisanal Hot Chocolate'
      ],
      pros: [
        'Sweeping sunny terrace looking out over cedar forests and mountain slopes',
        'Serves both breakfast (07:30–11:00) and relaxed Mediterranean/alpine lunches',
        'Full 5-star resort comfort: AC, Wi-Fi, valet parking, and step-free access'
      ],
      cons: [
        'Luxury 5-star resort pricing (~300–450 MAD/person)',
        'Closes after late-afternoon service (dinner shifts to Le Cedray or L’Oriental)'
      ],
      knowBeforeYouGo: [
        'Breakfast 07:30–11:00 and daytime brasserie service until 17:00.',
        'Serves alcohol (wines & resort bar drinks).'
      ],
      viewType: 'mountain',
      languagesSpoken: ['Arabic', 'French', 'English'],
      bestTimeToVisit: 'Lunch around 12:30 on the sunlit cedar-view terrace',
      averageWaitMinutes: 5,
      exactAddressAndCoordinates: {
        address: 'Michlifen Resort & Golf, Avenue Hassan II, BP n°18, Michlifen, Ifrane 53000',
        lat: 33.533466,
        lng: -5.102987
      },
      googleRating: 4.7,
      googleReviewCount: 950,
      tripadvisorRating: 4.7,
      tripadvisorReviewCount: 240,
      theforkRating: 4.6,
      theforkReviewCount: 60,
      restaurantguruRating: 4.7,
      restaurantguruReviewCount: 890,
      openTime: '07:30',
      closeTime: '17:00',
      weeklySchedule: [
        { day: 'Monday', openTime: '07:30', closeTime: '17:00', isClosed: false },
        { day: 'Tuesday', openTime: '07:30', closeTime: '17:00', isClosed: false },
        { day: 'Wednesday', openTime: '07:30', closeTime: '17:00', isClosed: false },
        { day: 'Thursday', openTime: '07:30', closeTime: '17:00', isClosed: false },
        { day: 'Friday', openTime: '07:30', closeTime: '17:00', isClosed: false },
        { day: 'Saturday', openTime: '07:30', closeTime: '17:00', isClosed: false },
        { day: 'Sunday', openTime: '07:30', closeTime: '17:00', isClosed: false }
      ],
      seasonalHoursNote: 'Breakfast 07:30–11:00 followed by lunch/brasserie service until 17:00.',
      googleMapsUrl: 'https://maps.google.com/?q=Le+Chalet+Michlifen+Ifrane',
      reservationMethod: ['phone', 'online', 'website', 'walk-in'],
      reservationContact: '+212535864000',
      bookingUrl: 'https://www.michlifen.com',
      whatsappNumber: '',
      website: 'https://www.michlifen.com',
      instagram: 'not-available',
      menu: {
        currency: 'MAD',
        lastUpdated: '2026-01-01',
        serviceChargeIncluded: true,
        sections: []
      }
    },

    // ── 4. WORRIES ──
    worries: [
      {
        id: 'financial-trust',
        title: 'Financial Trust',
        icon: 'receipt',
        tag: 'Upscale Resort Brasserie Pricing',
        tagColor: 'money',
        tone: 'caution',
        description: '5-star resort pricing (~300–450 MAD/person); itemized billing with credit cards and cash accepted.',
        state: 'verified'
      },
      {
        id: 'health-safety',
        title: 'Health & Safety',
        icon: 'droplets',
        tag: 'Five-Star Resort Standards',
        tagColor: 'water',
        tone: 'good',
        description: 'Michlifen Resort kitchen maintains strict 5-star food-safety and buffet temperature controls.',
        state: 'verified'
      },
      {
        id: 'culinary-authenticity',
        title: 'Culinary Authenticity',
        icon: 'chef',
        tag: 'Alpine & Mediterranean Brasserie',
        tagColor: 'food',
        tone: 'good',
        description: 'Mediterranean brasserie plates, pasta, carpaccio, and alpine cheese fondue; licensed resort bar.',
        state: 'verified'
      },
      {
        id: 'comfort-environment',
        title: 'Comfort & Atmosphere',
        icon: 'megaphone',
        tag: 'Cedar Terrace & Heated Lodge',
        tagColor: 'safety',
        tone: 'good',
        description: 'Sunlit cedar-forest terrace with parasols plus AC/heated lodge interior, Wi-Fi, parking, and step-free access.',
        state: 'verified'
      },
      {
        id: 'service-expectations',
        title: 'Service Expectations',
        icon: 'clock',
        tag: 'Daytime Breakfast & Lunch',
        tagColor: 'safety',
        tone: 'good',
        description: 'Polished resort service from 07:30 to 17:00; reserve sunny terrace tables on busy weekends.',
        state: 'verified'
      }
    ],
    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: 'eat-ifrane_azrou-l-oriental',
    city: 'ifrane_azrou',

    // ── 1. QUIZ ──
    quiz: {
      lifestyle: 'premium',
      groupTypes: ['couple', 'family', 'seniors'],
      mealTypes: ['dinner'],
      experienceTypes: ['fine-dining', 'traditional', 'romantic'],
      foodStyles: ['Moroccan', 'Middle Eastern', 'Fusion'],
      cuisineTags: ['moroccan-traditional', 'international'],
      archetypeAffinity: ['luxury-curator', 'history-weaver', 'sensory-seeker', 'luxury', 'culture'],
      vibeTags: ['authentic', 'romantic', 'quiet', 'step-free', 'intimate'],
      crowdLevel: 'quiet'
    },

    // ── 2. FILTER ──
    filter: {
      pricePerPerson: 50,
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
      seatingTypes: ['indoor'],
      paymentMethods: ['credit_card', 'cash'],
      tags: [
        'moroccan',
        'halal',
        'vegetarian',
        'alcohol',
        'dinner',
        'fine-dining',
        'traditional',
        'wifi',
        'ac',
        'parking',
        'wheelchair-accessible',
        'step-free',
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
      name: "L'Oriental",
      neighborhood: 'Michlifen',
      description: 'Regal dining sanctuary inside Michlifen Resort & Golf blending Lebanese Middle Eastern gastronomy with imperial Moroccan tagines and pastillas.',
      customStory: 'Framed by hand-painted cedar coffered ceilings and marble arches, L’Oriental unites delicate Levantine mezze with saffron-rich Atlas lamb tagines and Fassi pastillas.',
      tip: 'Reservations are mandatory and the restaurant operates on select evenings depending on season—confirm opening days directly with Michlifen Resort.',
      badge: 'splurge',
      bestDishes: [
        'Royal Pigeon Pastilla',
        'Slow-cooked Atlas Lamb Tagine with Saffron',
        'Lebanese & Moroccan Mezze Selection'
      ],
      pros: [
        'Unique Lebanese-Moroccan fusion menu in a palatial cedar-wood dining hall',
        'Five-star Michlifen comfort with valet parking, AC, and step-free access',
        'Curated wine list alongside traditional royal Moroccan recipes'
      ],
      cons: [
        'Luxury 5-star resort dinner pricing (~450–650+ MAD/person)',
        'Only opens for dinner on select days with mandatory reservations'
      ],
      knowBeforeYouGo: [
        'Advance reservation required via michlifen.com or resort concierge.',
        'Serves alcohol (wine list available).'
      ],
      viewType: 'interior',
      languagesSpoken: ['Arabic', 'French', 'English'],
      bestTimeToVisit: 'Dinner at 20:00 for the full regal atmosphere',
      averageWaitMinutes: 0,
      exactAddressAndCoordinates: {
        address: 'Michlifen Resort & Golf, Avenue Hassan II, BP n°18, Michlifen, Ifrane 53000',
        lat: 33.533466,
        lng: -5.102987
      },
      googleRating: 4.8,
      googleReviewCount: 620,
      tripadvisorRating: 4.8,
      tripadvisorReviewCount: 190,
      theforkRating: 4.7,
      theforkReviewCount: 55,
      restaurantguruRating: 4.8,
      restaurantguruReviewCount: 580,
      openTime: '19:30',
      closeTime: '23:30',
      weeklySchedule: [
        { day: 'Monday', openTime: '19:30', closeTime: '23:30', isClosed: false },
        { day: 'Tuesday', openTime: '19:30', closeTime: '23:30', isClosed: false },
        { day: 'Wednesday', openTime: '19:30', closeTime: '23:30', isClosed: false },
        { day: 'Thursday', openTime: '19:30', closeTime: '23:30', isClosed: false },
        { day: 'Friday', openTime: '19:30', closeTime: '23:30', isClosed: false },
        { day: 'Saturday', openTime: '19:30', closeTime: '23:30', isClosed: false },
        { day: 'Sunday', openTime: '19:30', closeTime: '23:30', isClosed: false }
      ],
      seasonalHoursNote: 'Open select evenings on reservation; confirm operating nights before visiting.',
      googleMapsUrl: 'https://maps.google.com/?q=L+Oriental+Michlifen+Ifrane',
      reservationMethod: ['phone', 'online', 'website'],
      reservationContact: '+212535864000',
      bookingUrl: 'https://www.michlifen.com',
      whatsappNumber: '',
      website: 'https://www.michlifen.com',
      instagram: 'not-available',
      menu: {
        currency: 'MAD',
        lastUpdated: '2026-01-01',
        serviceChargeIncluded: true,
        sections: []
      }
    },

    // ── 4. WORRIES ──
    worries: [
      {
        id: 'financial-trust',
        title: 'Financial Trust',
        icon: 'receipt',
        tag: '5-Star Resort Dinner Pricing',
        tagColor: 'money',
        tone: 'caution',
        description: 'Luxury resort dinner pricing (~450–650+ MAD/person); credit cards and cash accepted with itemized billing.',
        state: 'verified'
      },
      {
        id: 'health-safety',
        title: 'Health & Safety',
        icon: 'droplets',
        tag: 'Five-Star Resort Kitchen',
        tagColor: 'water',
        tone: 'good',
        description: 'Five-star hotel kitchen maintaining meticulous preparation and cold-chain hygiene.',
        state: 'verified'
      },
      {
        id: 'culinary-authenticity',
        title: 'Culinary Authenticity',
        icon: 'chef',
        tag: 'Lebanese-Moroccan Fusion',
        tagColor: 'food',
        tone: 'good',
        description: 'Marries Middle Eastern Lebanese mezze with imperial Fassi and Atlas tagines; wine list available.',
        state: 'verified'
      },
      {
        id: 'comfort-environment',
        title: 'Comfort & Atmosphere',
        icon: 'megaphone',
        tag: 'Ornate Cedar Dining Hall',
        tagColor: 'safety',
        tone: 'good',
        description: 'Hand-painted cedar ceilings, marble floors, AC, valet parking, and step-free access.',
        state: 'verified'
      },
      {
        id: 'service-expectations',
        title: 'Service Expectations',
        icon: 'clock',
        tag: 'Mandatory Advance Booking',
        tagColor: 'safety',
        tone: 'caution',
        description: 'Open for dinner (19:30–23:30) on select days by reservation only—confirm schedule with the resort.',
        state: 'verified'
      }
    ],
    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: 'eat-ifrane_azrou-la-ferme',
    city: 'ifrane_azrou',

    // ── 1. QUIZ ──
    quiz: {
      lifestyle: 'premium',
      groupTypes: ['family', 'couple', 'kids-friendly', 'nature-lover'],
      mealTypes: ['lunch'],
      experienceTypes: ['hidden-gem', 'traditional'],
      foodStyles: ['Moroccan', 'Berber', 'Healthy', 'Tagine & Couscous'],
      cuisineTags: ['moroccan-traditional'],
      archetypeAffinity: ['quiet-mystic', 'sensory-seeker', 'luxury-curator', 'relaxed', 'nature-lover' as never].filter((v) => v !== 'nature-lover'),
      vibeTags: ['authentic', 'hidden-gem', 'tranquil', 'shaded', 'step-free', 'family-friendly'],
      crowdLevel: 'quiet'
    },

    // ── 2. FILTER ──
    filter: {
      pricePerPerson: 30,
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
      nearCenter: false,
      hasEnglishStaff: true,
      hasFrenchStaff: true,
      ramadanFriendly: 'serves-lunch',
      closedDays: [],
      seatingTypes: ['garden', 'terrace'],
      paymentMethods: ['credit_card', 'cash'],
      tags: [
        'moroccan',
        'halal',
        'vegetarian',
        'dry',
        'lunch',
        'traditional',
        'terrace',
        'wifi',
        'parking',
        'family-friendly',
        'wheelchair-accessible',
        'step-free',
        'fine',
        'price-premium',
        'hidden-gem',
        'authentic'
      ],
      isHiddenGem: true,
      isTemporarilyHidden: false,
      verificationStatus: 'verified'
    },

    // ── 3. UI ──
    ui: {
      name: 'La Ferme Michlifen',
      neighborhood: 'Michlifen',
      description: 'Pastoral farm-to-table dining experience situated between fragrant kitchen gardens and traditional clay bread ovens, offering organic Berber tagines and outdoor tranquility.',
      customStory: 'Nestled amidst Michlifen’s forest clearing and organic vegetable plots, La Ferme lets families savor wood-fired clay-oven bread, fresh herb salads, and countryside tagines on shaded Berber cushions.',
      tip: 'Perfect for families with kids who enjoy seeing the vegetable plots and traditional clay bread ovens; open seasonally for daytime lunch by reservation.',
      badge: 'hidden-gem',
      bestDishes: [
        'Clay-oven Baked Country Bread',
        'Farm Garden Vegetable Tagine',
        'Fresh Mountain Herb Tea'
      ],
      pros: [
        'Idyllic forest-garden clearing with clay bread ovens and organic produce',
        'Authentic traditional Moroccan lunch away from downtown crowds',
        'Resort parking, Wi-Fi, and family-friendly shaded outdoor setting'
      ],
      cons: [
        'Open only for daytime lunch and subject to seasonal/weather conditions',
        'Resort pricing (~250–380 MAD/person) and no indoor AC dining room'
      ],
      knowBeforeYouGo: [
        'Reserve through Michlifen Resort concierge and verify seasonal weather opening.',
        'Alcohol-free traditional farm lunch setting.'
      ],
      viewType: 'garden',
      languagesSpoken: ['Arabic', 'French', 'English'],
      bestTimeToVisit: 'Lunch around 13:00 in warm spring, summer, or early autumn weather',
      averageWaitMinutes: 5,
      exactAddressAndCoordinates: {
        address: 'Michlifen Resort & Golf, Avenue Hassan II, BP n°18, Michlifen, Ifrane 53000',
        lat: 33.533466,
        lng: -5.102987
      },
      googleRating: 4.7,
      googleReviewCount: 430,
      tripadvisorRating: 4.6,
      tripadvisorReviewCount: 140,
      theforkRating: 4.5,
      theforkReviewCount: 40,
      restaurantguruRating: 4.7,
      restaurantguruReviewCount: 410,
      openTime: '12:00',
      closeTime: '17:00',
      weeklySchedule: [
        { day: 'Monday', openTime: '12:00', closeTime: '17:00', isClosed: false },
        { day: 'Tuesday', openTime: '12:00', closeTime: '17:00', isClosed: false },
        { day: 'Wednesday', openTime: '12:00', closeTime: '17:00', isClosed: false },
        { day: 'Thursday', openTime: '12:00', closeTime: '17:00', isClosed: false },
        { day: 'Friday', openTime: '12:00', closeTime: '17:00', isClosed: false },
        { day: 'Saturday', openTime: '12:00', closeTime: '17:00', isClosed: false },
        { day: 'Sunday', openTime: '12:00', closeTime: '17:00', isClosed: false }
      ],
      seasonalHoursNote: 'Seasonal outdoor garden lunch venue; confirm availability in winter/rainy months.',
      googleMapsUrl: 'https://maps.google.com/?q=La+Ferme+Michlifen+Ifrane',
      reservationMethod: ['phone', 'online', 'website'],
      reservationContact: '+212535864000',
      bookingUrl: 'https://www.michlifen.com',
      whatsappNumber: '',
      website: 'https://www.michlifen.com',
      instagram: 'not-available',
      menu: {
        currency: 'MAD',
        lastUpdated: '2026-01-01',
        serviceChargeIncluded: true,
        sections: []
      }
    },

    // ── 4. WORRIES ──
    worries: [
      {
        id: 'financial-trust',
        title: 'Financial Trust',
        icon: 'receipt',
        tag: 'Resort Farm-to-Table Pricing',
        tagColor: 'money',
        tone: 'caution',
        description: '5-star resort lunch pricing (~250–380 MAD/person); credit cards and cash accepted.',
        state: 'verified'
      },
      {
        id: 'health-safety',
        title: 'Health & Safety',
        icon: 'droplets',
        tag: 'Organic Garden & Clay Ovens',
        tagColor: 'water',
        tone: 'good',
        description: 'Produce harvested directly from Michlifen’s kitchen gardens and baked fresh in traditional clay ovens.',
        state: 'verified'
      },
      {
        id: 'culinary-authenticity',
        title: 'Culinary Authenticity',
        icon: 'chef',
        tag: 'Countryside Moroccan & Berber',
        tagColor: 'food',
        tone: 'good',
        description: 'Authentic farm-style tagines, seasonal couscous, hearth bread, and mint tea; 100% halal and dry.',
        state: 'verified'
      },
      {
        id: 'comfort-environment',
        title: 'Comfort & Atmosphere',
        icon: 'megaphone',
        tag: 'Shaded Forest Clearing',
        tagColor: 'safety',
        tone: 'good',
        description: 'Outdoor garden clearing with shaded Berber seating, parking, Wi-Fi, and step-free paths (weather-dependent).',
        state: 'verified'
      },
      {
        id: 'service-expectations',
        title: 'Service Expectations',
        icon: 'clock',
        tag: 'Seasonal Daytime Lunch Only',
        tagColor: 'safety',
        tone: 'good',
        description: 'Relaxed daytime pace (12:00–17:00); advance booking through Michlifen Resort is essential.',
        state: 'verified'
      }
    ],
    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: 'eat-ifrane_azrou-empreinte',
    city: 'ifrane_azrou',

    // ── 1. QUIZ ──
    quiz: {
      lifestyle: 'balanced',
      groupTypes: ['friends', 'couple', 'solo', 'family', 'kids-friendly'],
      mealTypes: ['breakfast', 'lunch', 'dinner', 'afternoon-tea'],
      experienceTypes: ['casual', 'cafes-tea', 'bakery'],
      foodStyles: ['Moroccan', 'International', 'Cafe & Pastry', 'Patisserie', 'Sushi'],
      cuisineTags: ['moroccan-traditional', 'international', 'cafe-pastry'],
      archetypeAffinity: ['modern-nomad', 'nomad', 'social-collector', 'relaxed'],
      vibeTags: ['bustling', 'step-free', 'local-favorite', 'relaxed'],
      crowdLevel: 'balanced'
    },

    // ── 2. FILTER ──
    filter: {
      pricePerPerson: 16,
      isHalal: true,
      halalStatus: 'halal-certified',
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
      seatingTypes: ['indoor', 'terrace'],
      paymentMethods: ['cash', 'credit_card'],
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
        'coffee',
        'terrace',
        'wifi',
        'ac',
        'delivery',
        'parking',
        'family-friendly',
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

    // ── 3. UI ──
    ui: {
      name: "L'Empreinte d'Ifrane",
      neighborhood: 'Centre-Ville (Chalet)',
      description: 'Spacious timber-accented boutique cafe, pastry counter, and restaurant serving coffee, gelato, waffles, Moroccan tagines, burgers, and sushi.',
      customStory: 'Occupying a bright corner at Angle Rue des Lilas et des Érables, L’Empreinte d’Ifrane is a well-known central hangout for afternoon coffee, ice cream, and mille-feuille beside a warm indoor fireplace.',
      tip: 'Best visited for afternoon espresso, pastries, gelato, or waffles—reviews are notably weaker and slower on full savory meals.',
      badge: 'local-favorite',
      bestDishes: [
        'Artisanal Waffles with Chantilly',
        'House Mille-Feuille & Gelato',
        'Beef Tagine with Almonds'
      ],
      pros: [
        'Warm fireplace interior, sunlit terrace, AC, Wi-Fi, and step-free access',
        'Wide pastry, gelato, coffee, and tea selection open early to late',
        'Accepts cash and international bank cards'
      ],
      cons: [
        'Overly broad 50+ item savory menu receives mixed quality feedback on Google',
        'Frequent traveler complaints about slow service and slow table clearing during rushes'
      ],
      knowBeforeYouGo: [
        'Alcohol-free venue at Angle Rue des Lilas et des Érables.',
        'Google rating (~3.4/5 across 1,150+ reviews) reflects service delays despite higher Restaurant Guru scores.'
      ],
      viewType: 'city',
      languagesSpoken: ['Arabic', 'French', 'English'],
      bestTimeToVisit: 'Mid-afternoon 15:30 for coffee, ice cream, and pastries',
      averageWaitMinutes: 15,
      exactAddressAndCoordinates: {
        address: 'Angle Rue des Lilas et des Érables, Centre-Ville, Ifrane 53000',
        lat: 33.52934,
        lng: -5.1075
      },
      googleRating: 3.4,
      googleReviewCount: 1157,
      tripadvisorRating: 3.5,
      tripadvisorReviewCount: 210,
      theforkRating: 4.3,
      theforkReviewCount: 65,
      restaurantguruRating: 4.8,
      restaurantguruReviewCount: 1202,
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
      seasonalHoursNote: '',
      googleMapsUrl: 'https://maps.google.com/?q=L+Empreinte+d+Ifrane',
      reservationMethod: ['walk-in', 'phone'],
      reservationContact: '+212535566184',
      bookingUrl: 'https://lempreintedifrane.com',
      whatsappNumber: '',
      website: 'https://lempreintedifrane.com',
      instagram: 'not-available',
      menu: {
        currency: 'MAD',
        lastUpdated: '2026-12-25',
        serviceChargeIncluded: true,
        sections: [
          {
            id: 'empreinte-cafe-bakery',
            title: 'Bakery, Café & Casual Plates',
            titleEn: 'Bakery, Café & Casual Plates',
            description: 'Itemized prices are not published online; guests typically spend 50–100 MAD per person (pastries under 30–50 MAD). Confirm exact printed prices before ordering.',
            items: [
              { id: 'emp-pastries', name: 'Viennoiseries & Pâtisseries', nameEn: 'Fresh Pastries & Baked Goods', description: 'Daily selection of croissants, cakes, and French-style bakery items.', price: 30, dietary: ['halal', 'vegetarian'], portionNotes: 'Indicative price (under 30–50 MAD)' },
              { id: 'emp-breakfast', name: 'Petit-Déjeuner / Café & Jus', nameEn: 'Café Breakfast & Hot Drinks', description: 'Morning coffee, mint tea, juice, and bakery breads.', price: 55, dietary: ['halal', 'vegetarian'], portionNotes: 'Indicative price' },
              { id: 'emp-casual-mains', name: 'Plats Bistro & Tagines', nameEn: 'Casual Meals & Tagines', description: 'Light café lunches, sandwiches, and Moroccan tagines.', price: 85, dietary: ['halal'], portionNotes: 'Indicative price (50–100 MAD/person)' }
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
        tag: 'Mixed Value on Savory Mains',
        tagColor: 'money',
        tone: 'caution',
        description: 'Mains start ~50+ MAD with cash and cards accepted, though diners sometimes feel full meals are overpriced for the quality.',
        state: 'verified'
      },
      {
        id: 'health-safety',
        title: 'Health & Safety',
        icon: 'droplets',
        tag: 'Table Turnover & Large Menu',
        tagColor: 'water',
        tone: 'caution',
        description: 'Huge 50+ item menu raises freshness complaints for niche items like sushi, and busy rushes leave tables slow to be cleared.',
        state: 'verified'
      },
      {
        id: 'culinary-authenticity',
        title: 'Culinary Authenticity',
        icon: 'chef',
        tag: 'Stick to Coffee & Pastries',
        tagColor: 'food',
        tone: 'caution',
        description: 'Offers Moroccan tagines, sushi, pasta, and burgers; gelato, waffles, pastries, and espresso fare far better than savory mains. Dry.',
        state: 'verified'
      },
      {
        id: 'comfort-environment',
        title: 'Comfort & Atmosphere',
        icon: 'megaphone',
        tag: 'Cozy Chalet Lounge & Terrace',
        tagColor: 'safety',
        tone: 'good',
        description: 'Bright corner café-hotel with fireplace, terrace, AC, Wi-Fi, parking, and step-free access.',
        state: 'verified'
      },
      {
        id: 'service-expectations',
        title: 'Service Expectations',
        icon: 'clock',
        tag: 'Frequent Wait & Service Delays',
        tagColor: 'alert',
        tone: 'warning',
        description: 'Consistent complaints on Google and Wanderlog about slow ordering, distracted staff, and long waits during meal rushes.',
        state: 'verified'
      }
    ],
    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: 'eat-ifrane_azrou-for-you',
    city: 'ifrane_azrou',

    // ── 1. QUIZ ──
    quiz: {
      lifestyle: 'lean',
      groupTypes: ['friends', 'solo', 'family', 'kids-friendly'],
      mealTypes: ['lunch', 'dinner'],
      experienceTypes: ['casual'],
      foodStyles: ['International', 'Burger', 'Pizza', 'Sushi'],
      cuisineTags: ['international'],
      archetypeAffinity: ['budget', 'social-collector'],
      vibeTags: ['bustling', 'family-friendly', 'step-free'],
      crowdLevel: 'bustling'
    },

    // ── 2. FILTER ──
    filter: {
      pricePerPerson: 10,
      isHalal: true,
      halalStatus: 'halal-certified',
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
        'lunch',
        'dinner',
        'wifi',
        'ac',
        'delivery',
        'parking',
        'family-friendly',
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
      name: 'For You Restaurant',
      neighborhood: 'Centre-Ville (Chalet)',
      description: 'Popular student gathering spot on Rue Akasyasse offering sweet & savory crêpes, BBQ burgers, pasta bowls, pizza, sushi, and Belgian waffles.',
      customStory: 'Set at N° 265 Rue Akasyasse near Al Akhawayn University, For You draws local students for affordable late-afternoon and evening comfort food.',
      tip: 'Reviews are split between student fans and diners flagging loud music or uneven dishes—stick to simple grilled burgers, crêpes, or waffles.',
      badge: 'local',
      bestDishes: [
        'Cheese & Smoked Turkey Crepe',
        'Double Beef Burger Deluxe',
        'Nutella Banana Waffle'
      ],
      pros: [
        'Affordable ~50–130 MAD menu with crêpes, waffles, burgers, and pasta',
        'Convenient Rue Akasyasse location with parking, AC, Wi-Fi, and delivery',
        'Accepts cash and credit cards'
      ],
      cons: [
        'Mixed Google score (3.5/5 across ~995 reviews) with complaints of loud music',
        'Occasional guest complaints on dish consistency and hygiene'
      ],
      knowBeforeYouGo: [
        'Open daily 11:00–23:00; alcohol-free venue.',
        'Can get loud with student groups in the evening.'
      ],
      viewType: 'interior',
      languagesSpoken: ['Arabic', 'French', 'English'],
      bestTimeToVisit: 'Early dinner around 19:00 before peak evening noise',
      averageWaitMinutes: 12,
      exactAddressAndCoordinates: {
        address: 'N° 265 Rue Akasyasse, Centre-Ville, Ifrane 53000',
        lat: 33.5274,
        lng: -5.1105
      },
      googleRating: 3.5,
      googleReviewCount: 995,
      tripadvisorRating: 4.0,
      tripadvisorReviewCount: 130,
      theforkRating: 4.4,
      theforkReviewCount: 45,
      restaurantguruRating: 4.7,
      restaurantguruReviewCount: 1015,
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
      seasonalHoursNote: '',
      googleMapsUrl: 'https://maps.google.com/?q=For+You+Restaurant+Ifrane',
      reservationMethod: ['walk-in', 'phone'],
      reservationContact: '+212654759878',
      bookingUrl: '',
      whatsappNumber: '+212654759878',
      website: 'not-available',
      instagram: 'not-available',
      menu: {
        currency: 'MAD',
        lastUpdated: '2026-01-01',
        serviceChargeIncluded: true,
        sections: []
      }
    },

    // ── 4. WORRIES ──
    worries: [
      {
        id: 'financial-trust',
        title: 'Financial Trust',
        icon: 'receipt',
        tag: 'Budget Student Pricing',
        tagColor: 'money',
        tone: 'good',
        description: 'Inexpensive student-friendly prices (~50–130 MAD/dish); cash and cards accepted.',
        state: 'verified'
      },
      {
        id: 'health-safety',
        title: 'Health & Safety',
        icon: 'droplets',
        tag: 'Mixed Food-Hygiene Reviews',
        tagColor: 'water',
        tone: 'caution',
        description: 'While popular with students, isolated Google reviews flag food-quality and cleanliness concerns—stick to hot burgers and crêpes.',
        state: 'verified'
      },
      {
        id: 'culinary-authenticity',
        title: 'Culinary Authenticity',
        icon: 'chef',
        tag: 'Broad Casual Comfort Menu',
        tagColor: 'food',
        tone: 'good',
        description: 'Halal burgers, pizzas, Belgian waffles, crêpes, and sushi (international comfort food, completely dry).',
        state: 'verified'
      },
      {
        id: 'comfort-environment',
        title: 'Comfort & Atmosphere',
        icon: 'megaphone',
        tag: 'Can Be Loud with Music',
        tagColor: 'alert',
        tone: 'caution',
        description: 'Air-conditioned, step-free student hangout with Wi-Fi and parking, though several diners complain of loud evening music.',
        state: 'verified'
      },
      {
        id: 'service-expectations',
        title: 'Service Expectations',
        icon: 'clock',
        tag: 'Uneven Peak-Hour Pacing',
        tagColor: 'safety',
        tone: 'caution',
        description: 'Walk-in friendly from 11:00 to 23:00; service can feel uneven during busy student evenings.',
        state: 'verified'
      }
    ],
    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: 'eat-ifrane_azrou-houari-grill',
    city: 'ifrane_azrou',

    // ── 1. QUIZ ──
    quiz: {
      lifestyle: 'lean',
      groupTypes: ['friends', 'solo', 'family', 'kids-friendly'],
      mealTypes: ['lunch', 'dinner'],
      experienceTypes: ['traditional', 'casual', 'street-food'],
      foodStyles: ['Grill & BBQ', 'Moroccan', 'Berber'],
      cuisineTags: ['moroccan-traditional'],
      archetypeAffinity: ['foodie', 'budget', 'first-timer', 'adventure'],
      vibeTags: ['authentic', 'bustling', 'local-favorite', 'step-free'],
      crowdLevel: 'bustling'
    },

    // ── 2. FILTER ──
    filter: {
      pricePerPerson: 9,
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
      nearCenter: true,
      hasEnglishStaff: false,
      hasFrenchStaff: true,
      ramadanFriendly: 'special-ftour',
      closedDays: [],
      seatingTypes: ['indoor', 'terrace'],
      paymentMethods: ['cash'],
      tags: [
        'moroccan',
        'halal',
        'dry',
        'lunch',
        'dinner',
        'street-food',
        'traditional',
        'grill',
        'terrace',
        'parking',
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

    // ── 3. UI ──
    ui: {
      name: 'Houari Grill',
      neighborhood: 'Centre-Ville (Chalet)',
      description: 'Local favorite butcher-grill near the Grand Taxi station serving spiced minced kefta skewers, Atlas lamb chops, and merguez grilled over olive charcoal with freshly baked batbout.',
      customStory: 'A beloved Middle Atlas boucherie-grillade where locals pick fresh cuts directly from the butcher display before watching them sizzle over glowing olive-wood embers.',
      tip: 'Choose your meat cuts directly at the butcher counter and bring cash; arrive around 13:00 when the charcoal grills are hottest.',
      badge: 'local',
      bestDishes: [
        'Charcoal Kefta Brochettes',
        'Atlas Lamb Chops',
        'Fresh Tomato Onion Salad'
      ],
      pros: [
        'Ultra-fresh butcher-to-grill Atlas lamb chops, kefta, and merguez',
        'Honest local value (~60–110 MAD per person) with warm batbout bread',
        'Convenient location near central Ifrane parking and grand taxis'
      ],
      cons: [
        'Cash only; no Wi-Fi, no AC, and charcoal smoke in peak seating',
        'A few recent reviewers note occasional forgotten items during busy rushes'
      ],
      knowBeforeYouGo: [
        'Cash only; open daily 11:30–22:00.',
        'Alcohol-free local butcher-grill.'
      ],
      viewType: 'street',
      languagesSpoken: ['Arabic', 'French'],
      bestTimeToVisit: 'Lunch around 13:00 when grills are smoking hot',
      averageWaitMinutes: 10,
      exactAddressAndCoordinates: {
        address: 'Near Grand Taxi Station, Centre-Ville, Ifrane 53000',
        lat: 33.52285,
        lng: -5.1197
      },
      googleRating: 4.5,
      googleReviewCount: 235,
      tripadvisorRating: 4.6,
      tripadvisorReviewCount: 50,
      theforkRating: 4.3,
      theforkReviewCount: 20,
      restaurantguruRating: 4.8,
      restaurantguruReviewCount: 235,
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
      seasonalHoursNote: '',
      googleMapsUrl: 'https://maps.google.com/?q=Houari+Grill+Ifrane',
      reservationMethod: ['walk-in', 'phone'],
      reservationContact: '+212671232456',
      bookingUrl: '',
      whatsappNumber: '',
      website: 'not-available',
      instagram: 'not-available',
      menu: {
        currency: 'MAD',
        lastUpdated: '2026-01-01',
        serviceChargeIncluded: true,
        sections: []
      }
    },

    // ── 4. WORRIES ──
    worries: [
      {
        id: 'financial-trust',
        title: 'Financial Trust',
        icon: 'receipt',
        tag: 'Honest Butcher-Counter Value',
        tagColor: 'money',
        tone: 'good',
        description: 'Great local value (~60–110 MAD/person) with cuts weighed in front of you; cash only.',
        state: 'verified'
      },
      {
        id: 'health-safety',
        title: 'Health & Safety',
        icon: 'droplets',
        tag: 'Fresh Daily Butcher Cuts',
        tagColor: 'water',
        tone: 'good',
        description: 'High daily meat turnover grilled to order over hot olive-wood charcoal directly in view.',
        state: 'verified'
      },
      {
        id: 'culinary-authenticity',
        title: 'Culinary Authenticity',
        icon: 'chef',
        tag: 'Authentic Atlas Butcher Grill',
        tagColor: 'food',
        tone: 'good',
        description: 'Classic Moroccan kefta, merguez, and lamb chops served with freshly baked batbout bread; 100% halal and dry.',
        state: 'verified'
      },
      {
        id: 'comfort-environment',
        title: 'Comfort & Atmosphere',
        icon: 'megaphone',
        tag: 'Casual Smoky Grill, No AC',
        tagColor: 'safety',
        tone: 'caution',
        description: 'Unpretentious local grill near the Grand Taxi station with terrace tables and step-free entry; no AC or Wi-Fi.',
        state: 'verified'
      },
      {
        id: 'service-expectations',
        title: 'Service Expectations',
        icon: 'clock',
        tag: 'Busy Rushes Can Drop Items',
        tagColor: 'safety',
        tone: 'caution',
        description: 'Walk-in only (11:30–22:00); fast off-peak, though recent reviews note occasional forgotten side orders during peak rushes.',
        state: 'verified'
      }
    ],
    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: 'eat-ifrane_azrou-grand-hotel',
    city: 'ifrane_azrou',

    // ── 1. QUIZ ──
    quiz: {
      lifestyle: 'balanced',
      groupTypes: ['couple', 'seniors', 'family'],
      mealTypes: ['lunch', 'dinner', 'drinks'],
      experienceTypes: ['traditional', 'bistro'],
      foodStyles: ['French', 'Moroccan', 'Seafood', 'French-Moroccan'],
      cuisineTags: ['moroccan-traditional', 'international', 'seafood'],
      archetypeAffinity: ['history-weaver', 'relaxed', 'foodie'],
      vibeTags: ['step-free', 'relaxed', 'authentic'],
      crowdLevel: 'balanced'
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
      ramadanFriendly: 'serves-lunch',
      closedDays: [],
      seatingTypes: ['indoor', 'terrace'],
      paymentMethods: ['credit_card', 'cash'],
      tags: [
        'moroccan',
        'halal',
        'vegetarian',
        'seafood',
        'alcohol',
        'lunch',
        'dinner',
        'drinks',
        'traditional',
        'terrace',
        'wifi',
        'ac',
        'parking',
        'wheelchair-accessible',
        'step-free',
        'fine',
        'price-premium'
      ],
      isHiddenGem: false,
      isTemporarilyHidden: false,
      verificationStatus: 'verified'
    },

    // ── 3. UI ──
    ui: {
      name: 'Grand Hôtel Ifrane Restaurant',
      neighborhood: 'Hay Riad',
      description: 'Historic colonial alpine dining room on Avenue de la Marche Verte serving Middle Atlas freshwater trout meunière, tender beef fillet, and classic French-Moroccan dishes.',
      customStory: 'Set inside the storied Grand Hôtel Ifrane just 400 meters from the Stone Lion, this chalet-style hotel dining room and bar has long welcomed visitors seeking mountain trout paired with Moroccan wine.',
      tip: 'One of the very few venues near central Ifrane outside Michlifen serving wine alongside Atlas trout—verify your itemized bill before paying.',
      badge: 'local-favorite',
      bestDishes: [
        'Fresh Atlas Trout with Lemon Butter',
        'Filet de Boeuf Grillé',
        'Warm Tarte Tatin'
      ],
      pros: [
        'Licensed bar & dining room serving Moroccan wine near central Ifrane',
        'Classic Middle Atlas freshwater trout and French-Moroccan staples',
        'On-site parking, AC, Wi-Fi, and step-free hotel lobby access'
      ],
      cons: [
        'Mixed hospitality reviews—hotel maintenance and service feel dated vs. 4-star billing',
        'Hotel bar area can get noisy late in the evening'
      ],
      knowBeforeYouGo: [
        'Located on Avenue de la Marche Verte in Hay Riad; serves alcohol.',
        'Dinner sets typically run ~190+ MAD; check itemized restaurant/bar totals.'
      ],
      viewType: 'city',
      languagesSpoken: ['Arabic', 'French', 'English'],
      bestTimeToVisit: 'Dinner around 19:30 for trout and wine',
      averageWaitMinutes: 5,
      exactAddressAndCoordinates: {
        address: 'Avenue de la Marche Verte, Hay Riad, Ifrane 53000',
        lat: 33.526,
        lng: -5.111
      },
      googleRating: 4.1,
      googleReviewCount: 580,
      tripadvisorRating: 3.8,
      tripadvisorReviewCount: 160,
      theforkRating: 4.2,
      theforkReviewCount: 45,
      restaurantguruRating: 4.2,
      restaurantguruReviewCount: 520,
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
      seasonalHoursNote: '',
      googleMapsUrl: 'https://maps.google.com/?q=Grand+Hotel+Ifrane',
      reservationMethod: ['phone', 'walk-in'],
      reservationContact: '+212535567531',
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
            id: 'ghi-world-cuisine',
            title: 'World Cuisine & Hotel Classics',
            titleEn: 'International & Hotel Dining',
            description: 'Grand Hôtel Ifrane does not publish exact line-item prices online. Typical hotel world-cuisine mains range 120–250+ MAD; confirm current printed menu on arrival.',
            items: [
              { id: 'ghi-pizza', name: 'Pizzas Artisanales', nameEn: 'Italian Pizzas', description: 'Classic oven-baked pizzas served in the hotel restaurant.', price: 120, dietary: ['halal'], portionNotes: 'Indicative price (confirm on-site)' },
              { id: 'ghi-beef-fillet', name: 'Filet de Bœuf Grillé', nameEn: 'Grilled Beef Fillet', description: 'Tender grilled beef fillet from the French-inspired grill menu.', price: 220, isSignature: true, dietary: ['halal', 'gluten-free'], portionNotes: 'Indicative price (120–250+ MAD)' },
              { id: 'ghi-fish', name: 'Poisson du Jour / Spécialités Asiatiques', nameEn: 'Fresh Fish & Asian Selections', description: 'Rotating seafood catches and international dishes.', price: 185, dietary: ['halal'], portionNotes: 'Indicative price (120–250+ MAD)' }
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
        tag: 'Verify Hotel & Bar Billing',
        tagColor: 'money',
        tone: 'caution',
        description: 'Mid-to-upscale hotel pricing (~190–320 MAD/person); check itemized restaurant/bar receipts carefully, cards & cash accepted.',
        state: 'verified'
      },
      {
        id: 'health-safety',
        title: 'Health & Safety',
        icon: 'droplets',
        tag: 'Standard Hotel Kitchen',
        tagColor: 'water',
        tone: 'good',
        description: 'Classic hotel kitchen operating standard halal service with cooked-to-order trout and grilled meats.',
        state: 'verified'
      },
      {
        id: 'culinary-authenticity',
        title: 'Culinary Authenticity',
        icon: 'chef',
        tag: 'French-Moroccan + Wine Bar',
        tagColor: 'food',
        tone: 'good',
        description: 'Traditional Atlas trout meunière and French-Moroccan classics; one of few non-Michlifen venues serving Moroccan wine.',
        state: 'verified'
      },
      {
        id: 'comfort-environment',
        title: 'Comfort & Atmosphere',
        icon: 'megaphone',
        tag: 'Dated Chalet, Bar Noise',
        tagColor: 'safety',
        tone: 'caution',
        description: 'Chalet-style Hay Riad hotel with AC, parking, and step-free entry, though some areas feel dated and the bar gets noisy at night.',
        state: 'verified'
      },
      {
        id: 'service-expectations',
        title: 'Service Expectations',
        icon: 'clock',
        tag: 'Mixed Hospitality Reviews',
        tagColor: 'safety',
        tone: 'caution',
        description: 'Open 12:00–23:00; mixed recent hospitality feedback suggests confirming table availability and service hours in advance.',
        state: 'verified'
      }
    ],
    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: 'eat-ifrane_azrou-restaurant-hassan',
    city: 'ifrane_azrou',

    // ── 1. QUIZ ──
    quiz: {
      lifestyle: 'lean',
      groupTypes: ['family', 'friends', 'solo', 'kids-friendly'],
      mealTypes: ['lunch', 'dinner'],
      experienceTypes: ['traditional', 'casual', 'market-stall'],
      foodStyles: ['Moroccan', 'Seafood', 'Grill & BBQ'],
      cuisineTags: ['moroccan-traditional', 'seafood'],
      archetypeAffinity: ['foodie', 'first-timer', 'budget', 'culture'],
      vibeTags: ['authentic', 'bustling', 'local-favorite', 'step-free'],
      crowdLevel: 'bustling'
    },

    // ── 2. FILTER ──
    filter: {
      pricePerPerson: 10,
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
      nearCenter: true,
      hasEnglishStaff: false,
      hasFrenchStaff: true,
      ramadanFriendly: 'special-ftour',
      closedDays: [],
      seatingTypes: ['indoor', 'terrace'],
      paymentMethods: ['cash'],
      tags: [
        'moroccan',
        'halal',
        'vegetarian',
        'seafood',
        'dry',
        'lunch',
        'dinner',
        'traditional',
        'grill',
        'terrace',
        'parking',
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

    // ── 3. UI ──
    ui: {
      name: 'Restaurant Hassan',
      neighborhood: 'Médina Ancienne',
      description: 'Legendary Azrou culinary staple at Marché Municipal celebrated for sizzling Atlas mountain trout with herbs, succulent grilled lamb cutlets, and slow-braised veal tagines.',
      customStory: 'Holding court at N° 5 Marché Municipal on the edge of Azrou’s old quarter, Restaurant Hassan is renowned across the Middle Atlas for crisp pan-fried river trout sourced from nearby Ain Aghbal.',
      tip: 'Always confirm exact dish and side prices BEFORE ordering (some foreign visitors report overcharging/unrequested extras), and bring cash.',
      badge: 'local-favorite',
      bestDishes: [
        'Fresh Pan-Fried Atlas Trout',
        'Grilled Lamb Cutlets',
        'Veal Tagine with Prunes & Almonds'
      ],
      pros: [
        'Crisp, fresh Middle Atlas river trout, lamb cutlets, and classic tagines',
        'Brisk daily turnover at Azrou’s Marché Municipal ensures fresh ingredients',
        'Generous lunches with complimentary mint tea or seasonal fruit'
      ],
      cons: [
        'Multiple foreign-traveler reviews warn to verify prices upfront to avoid overcharging',
        'Cash only; bustling market setting with no AC or Wi-Fi'
      ],
      knowBeforeYouGo: [
        'Confirm total prices before ordering; cash only.',
        'Alcohol-free traditional grill and tagine eatery.'
      ],
      viewType: 'city',
      languagesSpoken: ['Arabic', 'French', 'Berber / Amazigh'],
      bestTimeToVisit: 'Lunch between 12:30 and 14:00',
      averageWaitMinutes: 10,
      exactAddressAndCoordinates: {
        address: '5 Marché Municipal, Médina Ancienne, Azrou 53100',
        lat: 33.43701,
        lng: -5.22103
      },
      googleRating: 4.8,
      googleReviewCount: 1219,
      tripadvisorRating: 4.7,
      tripadvisorReviewCount: 290,
      theforkRating: 4.5,
      theforkReviewCount: 80,
      restaurantguruRating: 4.8,
      restaurantguruReviewCount: 1219,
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
      seasonalHoursNote: 'Especially busy during Azrou’s Tuesday weekly market.',
      googleMapsUrl: 'https://maps.google.com/?q=Restaurant+Hassan+Azrou',
      reservationMethod: ['walk-in', 'phone'],
      reservationContact: '+212661590948',
      bookingUrl: '',
      whatsappNumber: '+212661590948',
      website: 'not-available',
      instagram: 'not-available',
      menu: {
        currency: 'MAD',
        lastUpdated: '2026-01-01',
        serviceChargeIncluded: true,
        sections: []
      }
    },

    // ── 4. WORRIES ──
    worries: [
      {
        id: 'financial-trust',
        title: 'Financial Trust',
        icon: 'receipt',
        tag: 'Confirm Prices Upfront',
        tagColor: 'money',
        tone: 'warning',
        description: 'Normally great value (~80–130 MAD trout set, cash only), but multiple travelers warn of overcharging or unrequested extras for tourists—agree on prices first.',
        state: 'verified'
      },
      {
        id: 'health-safety',
        title: 'Health & Safety',
        icon: 'droplets',
        tag: 'Fresh Ain Aghbal Trout',
        tagColor: 'water',
        tone: 'good',
        description: 'High lunch turnover keeps locally farmed Middle Atlas trout and grilled lamb cuts fresh.',
        state: 'verified'
      },
      {
        id: 'culinary-authenticity',
        title: 'Culinary Authenticity',
        icon: 'chef',
        tag: 'Azrou Trout & Grill Classic',
        tagColor: 'food',
        tone: 'good',
        description: 'Celebrated Middle Atlas specialty of herb-fried river trout, lamb cutlets, and tagines; 100% halal and dry.',
        state: 'verified'
      },
      {
        id: 'comfort-environment',
        title: 'Comfort & Atmosphere',
        icon: 'megaphone',
        tag: 'Bustling Market Grill, No AC',
        tagColor: 'safety',
        tone: 'caution',
        description: 'Unpretentious Marché Municipal dining room and sidewalk terrace with step-free access; busy, noisy, and no AC or Wi-Fi.',
        state: 'verified'
      },
      {
        id: 'service-expectations',
        title: 'Service Expectations',
        icon: 'clock',
        tag: 'Fast Walk-In Lunch Service',
        tagColor: 'safety',
        tone: 'good',
        description: 'Quick, hospitable walk-in service (11:00–22:30), often including complimentary mint tea or fruit.',
        state: 'verified'
      }
    ],
    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: 'eat-ifrane_azrou-restaurant-rif',
    city: 'ifrane_azrou',

    // ── 1. QUIZ ──
    quiz: {
      lifestyle: 'lean',
      groupTypes: ['solo', 'friends', 'family', 'kids-friendly'],
      mealTypes: ['breakfast', 'lunch', 'dinner'],
      experienceTypes: ['traditional', 'casual'],
      foodStyles: ['Moroccan', 'Berber', 'Grill & BBQ'],
      cuisineTags: ['moroccan-traditional'],
      archetypeAffinity: ['first-timer', 'budget', 'culture', 'history-weaver'],
      vibeTags: ['authentic', 'bustling', 'local-favorite', 'step-free'],
      crowdLevel: 'bustling'
    },

    // ── 2. FILTER ──
    filter: {
      pricePerPerson: 8,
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
      nearMedina: true,
      nearBeach: false,
      nearCenter: true,
      hasEnglishStaff: false,
      hasFrenchStaff: true,
      ramadanFriendly: 'special-ftour',
      closedDays: [],
      seatingTypes: ['terrace', 'indoor'],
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
        'grill',
        'terrace',
        'medina',
        'parking',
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

    // ── 3. UI ──
    ui: {
      name: 'Restaurant Rif Chez Khalid',
      neighborhood: 'Médina Ancienne',
      description: 'Beloved central square terrace restaurant at the gate of Azrou’s old medina serving authentic Middle Atlas Berber tagines, tender brochettes, fresh Moroccan salads, and piping-hot mint tea.',
      customStory: 'Sitting right on Place Hassan II where Azrou’s Médina Ancienne meets daily town life, Chez Khalid’s green-umbrella terrace is an easygoing, warmly run local anchor.',
      tip: 'Grab an outdoor table on Place Hassan II—especially on Tuesday market days—to enjoy lemon chicken tagine and people-watch.',
      badge: 'local',
      bestDishes: [
        'Chicken Tagine with Preserved Lemon',
        'Mixed Charcoal Brochettes',
        'Fresh Berber Salad'
      ],
      pros: [
        'Very affordable traditional tagines and charcoal skewers (~60–100 MAD/person)',
        'Prime people-watching terrace on Place Hassan II at the old medina gate',
        'Open early from 08:00 to 22:00 with warm walk-in hospitality'
      ],
      cons: [
        'Cash only; no indoor AC or Wi-Fi',
        'Open street-square terrace can feel brisk in winter or noisy on market days'
      ],
      knowBeforeYouGo: [
        'Cash only; open daily 08:00–22:00.',
        'Alcohol-free traditional Moroccan kitchen.'
      ],
      viewType: 'city',
      languagesSpoken: ['Arabic', 'French', 'Berber / Amazigh'],
      bestTimeToVisit: 'Lunch around 13:00 (especially on Tuesday souk day)',
      averageWaitMinutes: 5,
      exactAddressAndCoordinates: {
        address: 'Place Hassan II, Médina Ancienne, Azrou 53100',
        lat: 33.4378,
        lng: -5.2225
      },
      googleRating: 4.5,
      googleReviewCount: 340,
      tripadvisorRating: 4.4,
      tripadvisorReviewCount: 120,
      theforkRating: 4.2,
      theforkReviewCount: 30,
      restaurantguruRating: 4.8,
      restaurantguruReviewCount: 340,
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
      seasonalHoursNote: 'Extra lively on Tuesdays during Azrou’s regional Berber market.',
      googleMapsUrl: 'https://maps.google.com/?q=Restaurant+Rif+Chez+Khalid+Azrou',
      reservationMethod: ['walk-in'],
      reservationContact: 'None',
      bookingUrl: '',
      whatsappNumber: '',
      website: 'not-available',
      instagram: 'not-available',
      menu: {
        currency: 'MAD',
        lastUpdated: '2026-01-01',
        serviceChargeIncluded: true,
        sections: []
      }
    },

    // ── 4. WORRIES ──
    worries: [
      {
        id: 'financial-trust',
        title: 'Financial Trust',
        icon: 'receipt',
        tag: 'Honest Local Budget Pricing',
        tagColor: 'money',
        tone: 'good',
        description: 'Very affordable local prices (~60–100 MAD/person) with friendly billing; cash only.',
        state: 'verified'
      },
      {
        id: 'health-safety',
        title: 'Health & Safety',
        icon: 'droplets',
        tag: 'Brisk Market-Day Turnover',
        tagColor: 'water',
        tone: 'good',
        description: 'Busy central square kitchen serving piping-hot claypot tagines and freshly grilled skewers.',
        state: 'verified'
      },
      {
        id: 'culinary-authenticity',
        title: 'Culinary Authenticity',
        icon: 'chef',
        tag: 'Authentic Middle Atlas Berber',
        tagColor: 'food',
        tone: 'good',
        description: 'Genuine Middle Atlas tagines, charcoal brochettes, salads, and mint tea; 100% halal and dry.',
        state: 'verified'
      },
      {
        id: 'comfort-environment',
        title: 'Comfort & Atmosphere',
        icon: 'megaphone',
        tag: 'Place Hassan II Open Terrace',
        tagColor: 'safety',
        tone: 'caution',
        description: 'Umbrella-shaded outdoor terrace and simple indoor room on Place Hassan II; no AC or Wi-Fi.',
        state: 'verified'
      },
      {
        id: 'service-expectations',
        title: 'Service Expectations',
        icon: 'clock',
        tag: 'Casual Walk-In Hospitality',
        tagColor: 'safety',
        tone: 'good',
        description: 'Welcoming walk-in service from 08:00 to 22:00.',
        state: 'verified'
      }
    ],
    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: 'eat-ifrane_azrou-foodies-azrou',
    city: 'ifrane_azrou',

    // ── 1. QUIZ ──
    quiz: {
      lifestyle: 'lean',
      groupTypes: ['friends', 'solo', 'family', 'kids-friendly'],
      mealTypes: ['lunch', 'dinner', 'late-night', 'snack'],
      experienceTypes: ['casual'],
      foodStyles: ['Burger', 'International'],
      cuisineTags: ['international'],
      archetypeAffinity: ['budget', 'modern-nomad'],
      vibeTags: ['step-free', 'family-friendly', 'bustling'],
      crowdLevel: 'bustling'
    },

    // ── 2. FILTER ──
    filter: {
      pricePerPerson: 8,
      isHalal: true,
      halalStatus: 'halal-certified',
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
      hasEnglishStaff: false,
      hasFrenchStaff: true,
      ramadanFriendly: 'special-ftour',
      closedDays: [],
      seatingTypes: ['indoor'],
      paymentMethods: ['cash', 'credit_card'],
      tags: [
        'halal',
        'vegetarian',
        'dry',
        'lunch',
        'dinner',
        'late-night',
        'snack',
        'wifi',
        'ac',
        'delivery',
        'parking',
        'family-friendly',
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
      name: 'Foodies Azrou',
      neighborhood: 'Ahadaf (Cedar forest gateway)',
      description: 'Modern casual fast-food grill in Ahadaf featuring crispy chicken tenders, smash burgers, cheesy French tacos, and milkshakes along the N13 route.',
      customStory: 'Located at Lotissement Adam in Ahadaf on the cedar-forest gateway side of Azrou, Foodies Azrou extends the popular Middle Atlas smash-burger concept to highway travelers and local youth.',
      tip: 'Great road-trip pit stop between Fès, Ifrane, and Midelt; note it typically opens mid-afternoon (around 15:00) through midnight.',
      badge: 'local',
      bestDishes: [
        'Double Cheeseburger',
        'Crispy Chicken French Tacos',
        'Oreo Shake'
      ],
      pros: [
        'Convenient Ahadaf location with easy parking off the N13 corridor',
        'Clean air-conditioned shop with Wi-Fi and delivery service',
        'Freshly grilled halal smash burgers and tacos at affordable prices'
      ],
      cons: [
        'Compact seating and typically opens mid-afternoon (~15:00) rather than early lunch',
        'Isolated reviews note tables can be slow to be wiped down during rushes'
      ],
      knowBeforeYouGo: [
        'Located at Magasin N° 56, Lotissement Adam, Ahadaf, Azrou.',
        'Alcohol-free; check opening time (around 15:00) before midday road stops.'
      ],
      viewType: 'street',
      languagesSpoken: ['Arabic', 'French'],
      bestTimeToVisit: 'Late afternoon or dinner around 19:30',
      averageWaitMinutes: 10,
      exactAddressAndCoordinates: {
        address: 'Magasin N° 56, Lotissement Adam, Ahadaf, Azrou 53100',
        lat: 33.4435,
        lng: -5.2145
      },
      googleRating: 4.8,
      googleReviewCount: 366,
      tripadvisorRating: 4.5,
      tripadvisorReviewCount: 70,
      theforkRating: 4.3,
      theforkReviewCount: 25,
      restaurantguruRating: 4.8,
      restaurantguruReviewCount: 366,
      openTime: '15:00',
      closeTime: '00:00',
      weeklySchedule: [
        { day: 'Monday', openTime: '15:00', closeTime: '00:00', isClosed: false },
        { day: 'Tuesday', openTime: '15:00', closeTime: '00:00', isClosed: false },
        { day: 'Wednesday', openTime: '15:00', closeTime: '00:00', isClosed: false },
        { day: 'Thursday', openTime: '15:00', closeTime: '00:00', isClosed: false },
        { day: 'Friday', openTime: '15:00', closeTime: '00:00', isClosed: false },
        { day: 'Saturday', openTime: '15:00', closeTime: '00:00', isClosed: false },
        { day: 'Sunday', openTime: '15:00', closeTime: '00:00', isClosed: false }
      ],
      seasonalHoursNote: 'Hours vary slightly during Ramadan and summer travel peaks.',
      googleMapsUrl: 'https://maps.google.com/?q=Foodies+Azrou',
      reservationMethod: ['walk-in', 'online', 'phone'],
      reservationContact: '+212611960572',
      bookingUrl: 'https://foodies.ma',
      whatsappNumber: '',
      website: 'https://foodies.ma',
      instagram: 'not-available',
      menu: {
        currency: 'MAD',
        lastUpdated: '2026-01-01',
        serviceChargeIncluded: true,
        sections: []
      }
    },

    // ── 4. WORRIES ──
    worries: [
      {
        id: 'financial-trust',
        title: 'Financial Trust',
        icon: 'receipt',
        tag: 'Affordable Fast-Casual Menu',
        tagColor: 'money',
        tone: 'good',
        description: 'Clear budget-friendly pricing (~60–100 MAD/person); cash and online/card options supported.',
        state: 'verified'
      },
      {
        id: 'health-safety',
        title: 'Health & Safety',
        icon: 'droplets',
        tag: 'Fresh Prep, Slow Table Wiping',
        tagColor: 'water',
        tone: 'caution',
        description: 'Fresh never-frozen burger patties grilled to order, though isolated reviews note tables can lag on wiping during busy periods.',
        state: 'verified'
      },
      {
        id: 'culinary-authenticity',
        title: 'Culinary Authenticity',
        icon: 'chef',
        tag: 'Halal Smash Burgers & Tacos',
        tagColor: 'food',
        tone: 'good',
        description: 'Casual halal smash burgers, tenders, and French tacos (international fast food, completely dry).',
        state: 'verified'
      },
      {
        id: 'comfort-environment',
        title: 'Comfort & Atmosphere',
        icon: 'megaphone',
        tag: 'Compact AC Ahadaf Shop',
        tagColor: 'safety',
        tone: 'caution',
        description: 'Modern, air-conditioned, step-free shop in Ahadaf with parking and Wi-Fi; compact indoor seating.',
        state: 'verified'
      },
      {
        id: 'service-expectations',
        title: 'Service Expectations',
        icon: 'clock',
        tag: 'Afternoon-to-Midnight Hours',
        tagColor: 'safety',
        tone: 'good',
        description: 'Welcoming staff and reliable delivery along N13; opens mid-afternoon (around 15:00) through midnight.',
        state: 'verified'
      }
    ],
    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: 'eat-ifrane_azrou-bilal',
    city: 'ifrane_azrou',

    // ── 1. QUIZ ──
    quiz: {
      lifestyle: 'lean',
      groupTypes: ['family', 'friends', 'solo', 'kids-friendly'],
      mealTypes: ['breakfast', 'lunch', 'dinner', 'afternoon-tea'],
      experienceTypes: ['traditional', 'cafes-tea', 'casual'],
      foodStyles: ['Moroccan', 'Cafe & Pastry', 'Tagine & Couscous', 'Burger'],
      cuisineTags: ['moroccan-traditional', 'cafe-pastry'],
      archetypeAffinity: ['budget', 'first-timer', 'culture'],
      vibeTags: ['bustling', 'local-favorite', 'step-free'],
      crowdLevel: 'balanced'
    },

    // ── 2. FILTER ──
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
      hasParking: true,
      nearMedina: true,
      nearBeach: false,
      nearCenter: true,
      hasEnglishStaff: false,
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
        'lunch',
        'dinner',
        'traditional',
        'cafes-tea',
        'cafe-pastry',
        'coffee',
        'tea',
        'terrace',
        'wifi',
        'medina',
        'parking',
        'family-friendly',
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
      name: 'Restaurant Café Bilal',
      neighborhood: 'Médina Ancienne',
      description: 'Multi-story family restaurant and salon de thé overlooking Place Mohammed V in central Azrou, serving Friday couscous, Moroccan tagines, snacks, and café au lait.',
      customStory: 'Facing the bustling Place Mohammed V along the N13 axis, Café Restaurant Bilal is a long-running two-level meeting point for morning coffee, Friday seven-vegetable couscous, and casual evening meals.',
      tip: 'Head upstairs to the second-floor windows for views over Place Mohammed V, and keep expectations casual since service can be laid-back.',
      badge: 'local',
      bestDishes: [
        'Friday Seven-Vegetable Couscous',
        'Beef Kefta Tajine',
        'Spiced Mint Tea with Pine Nuts'
      ],
      pros: [
        'Open early to late (07:30–23:00) right on central Place Mohammed V',
        'Very affordable everyday Moroccan staples and Friday couscous',
        'Step-free ground floor terrace with Wi-Fi and street parking nearby'
      ],
      cons: [
        'Cash only; no air conditioning',
        'Lower online ratings (3.8 Google) reflect occasional slow or casual service'
      ],
      knowBeforeYouGo: [
        'Located at 65 Place Mohammed V / Boulevard Mohammed V, Azrou; cash only.',
        'Alcohol-free local café-restaurant.'
      ],
      viewType: 'city',
      languagesSpoken: ['Arabic', 'French'],
      bestTimeToVisit: 'Friday lunch at 13:00 for couscous or morning coffee',
      averageWaitMinutes: 10,
      exactAddressAndCoordinates: {
        address: '65 Place Mohammed V (Boulevard Mohammed V), Médina Ancienne, Azrou 53100',
        lat: 33.43562,
        lng: -5.22098
      },
      googleRating: 3.8,
      googleReviewCount: 340,
      tripadvisorRating: 4.0,
      tripadvisorReviewCount: 85,
      theforkRating: 3.9,
      theforkReviewCount: 20,
      restaurantguruRating: 3.8,
      restaurantguruReviewCount: 351,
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
      seasonalHoursNote: 'Serves Friday couscous and Ramadan Ftour platters.',
      googleMapsUrl: 'https://maps.google.com/?q=Cafe+Restaurant+Bilal+Azrou',
      reservationMethod: ['walk-in', 'phone'],
      reservationContact: '+212808532029',
      bookingUrl: '',
      whatsappNumber: '',
      website: 'not-available',
      instagram: 'not-available',
      menu: {
        currency: 'MAD',
        lastUpdated: '2026-01-01',
        serviceChargeIncluded: true,
        sections: []
      }
    },

    // ── 4. WORRIES ──
    worries: [
      {
        id: 'financial-trust',
        title: 'Financial Trust',
        icon: 'receipt',
        tag: 'Inexpensive Everyday Pricing',
        tagColor: 'money',
        tone: 'good',
        description: 'Affordable local prices (~50–100 MAD/person); cash only.',
        state: 'verified'
      },
      {
        id: 'health-safety',
        title: 'Health & Safety',
        icon: 'droplets',
        tag: 'Stick to Hot Cooked Mains',
        tagColor: 'water',
        tone: 'caution',
        description: 'Busy central café-restaurant; stick to piping-hot tagines, Friday couscous, mint tea, and bottled water.',
        state: 'verified'
      },
      {
        id: 'culinary-authenticity',
        title: 'Culinary Authenticity',
        icon: 'chef',
        tag: 'Moroccan Staples & Snacks',
        tagColor: 'food',
        tone: 'good',
        description: 'Traditional Friday couscous, kefta tagine, and café drinks alongside quick snacks; 100% halal and dry.',
        state: 'verified'
      },
      {
        id: 'comfort-environment',
        title: 'Comfort & Atmosphere',
        icon: 'megaphone',
        tag: 'Two-Story Central Terrace',
        tagColor: 'safety',
        tone: 'caution',
        description: 'Two-story terrace overlooking Place Mohammed V with Wi-Fi and ground-floor step-free entry; no AC and street noise outside.',
        state: 'verified'
      },
      {
        id: 'service-expectations',
        title: 'Service Expectations',
        icon: 'clock',
        tag: 'Laid-Back / Mixed Service',
        tagColor: 'safety',
        tone: 'caution',
        description: 'Walk-in friendly from 07:30 to 23:00; moderate online ratings (~3.8) reflect occasional slow or casual service.',
        state: 'verified'
      }
    ],
    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: 'eat-ifrane_azrou-el-hanae',
    city: 'ifrane_azrou',

    // ── 1. QUIZ ──
    quiz: {
      lifestyle: 'lean',
      groupTypes: ['solo', 'family', 'friends'],
      mealTypes: ['lunch', 'dinner'],
      experienceTypes: ['hidden-gem', 'traditional', 'market-stall'],
      foodStyles: ['Moroccan', 'Berber', 'Tagine & Couscous'],
      cuisineTags: ['moroccan-traditional'],
      archetypeAffinity: ['budget', 'culture', 'history-weaver', 'foodie'],
      vibeTags: ['authentic', 'hidden-gem', 'hole-in-wall', 'intimate'],
      crowdLevel: 'balanced'
    },

    // ── 2. FILTER ──
    filter: {
      pricePerPerson: 7,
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
        'traditional',
        'medina',
        'budget',
        'price-budget',
        'hidden-gem',
        'hole-in-wall',
        'authentic',
        'ramadan-friendly'
      ],
      isHiddenGem: true,
      isTemporarilyHidden: false,
      verificationStatus: 'verified'
    },

    // ── 3. UI ──
    ui: {
      name: 'Restaurant El Hanae chez El Haja',
      neighborhood: 'Médina Ancienne',
      description: 'Humble, deeply authentic Berber market kitchen inside Azrou’s covered market serving slow-simmered beef with wild artichokes, harira, and griddled msemmen.',
      customStory: 'Tucked at Stall N° 04 inside the Marché Municipal Couvert, El Haja’s tiny homestyle kitchen cooks slow-simmered regional dishes just like an Azrou family home.',
      tip: 'Ask El Haja which pot has been simmering longest that morning, and confirm the dish price before ordering since written menus are minimal.',
      badge: 'hidden-gem',
      bestDishes: [
        'Beef Tagine with Seasonal Artichoke & Peas',
        'Bowl of Hot Harira Soup',
        'Handmade Msemmen with Mountain Honey'
      ],
      pros: [
        'Deeply authentic home-cooked Middle Atlas flavors rarely found in tourist restaurants',
        'Warm, maternal hospitality from El Haja',
        'Ultra-affordable local stall pricing when agreed upfront'
      ],
      cons: [
        'Very basic covered-market stall without AC, Wi-Fi, or card payments',
        'Mixed reviews mention occasional tourist price misunderstandings—confirm prices first'
      ],
      knowBeforeYouGo: [
        'Located at N° 04 Marché Municipal Couvert, Azrou; cash only.',
        'Confirm exact total before ordering; alcohol-free.'
      ],
      viewType: 'interior',
      languagesSpoken: ['Arabic', 'French', 'Berber / Amazigh'],
      bestTimeToVisit: 'Lunch around 12:45 when daily stews are fresh',
      averageWaitMinutes: 5,
      exactAddressAndCoordinates: {
        address: 'N° 04 Marché Municipal Couvert, Médina Ancienne, Azrou 53100',
        lat: 33.4371,
        lng: -5.2212
      },
      googleRating: 4.5,
      googleReviewCount: 222,
      tripadvisorRating: 4.5,
      tripadvisorReviewCount: 60,
      theforkRating: 4.3,
      theforkReviewCount: 15,
      restaurantguruRating: 4.5,
      restaurantguruReviewCount: 222,
      openTime: '10:30',
      closeTime: '21:30',
      weeklySchedule: [
        { day: 'Monday', openTime: '10:30', closeTime: '21:30', isClosed: false },
        { day: 'Tuesday', openTime: '10:30', closeTime: '21:30', isClosed: false },
        { day: 'Wednesday', openTime: '10:30', closeTime: '21:30', isClosed: false },
        { day: 'Thursday', openTime: '10:30', closeTime: '21:30', isClosed: false },
        { day: 'Friday', openTime: '10:30', closeTime: '21:30', isClosed: false },
        { day: 'Saturday', openTime: '10:30', closeTime: '21:30', isClosed: false },
        { day: 'Sunday', openTime: '10:30', closeTime: '21:30', isClosed: false }
      ],
      seasonalHoursNote: '',
      googleMapsUrl: 'https://maps.google.com/?q=Restaurant+El+Hanae+chez+El+Haja+Azrou',
      reservationMethod: ['walk-in', 'phone'],
      reservationContact: '+212688206045',
      bookingUrl: '',
      whatsappNumber: '+212688206045',
      website: 'not-available',
      instagram: 'not-available',
      menu: {
        currency: 'MAD',
        lastUpdated: '2026-01-01',
        serviceChargeIncluded: true,
        sections: []
      }
    },

    // ── 4. WORRIES ──
    worries: [
      {
        id: 'financial-trust',
        title: 'Financial Trust',
        icon: 'receipt',
        tag: 'Confirm Stall Prices First',
        tagColor: 'money',
        tone: 'caution',
        description: 'Normally inexpensive local prices (~50–90 MAD, cash only), though some Wanderlog reviews flag inconsistent tourist pricing—confirm price upfront.',
        state: 'verified'
      },
      {
        id: 'health-safety',
        title: 'Health & Safety',
        icon: 'droplets',
        tag: 'Humble Covered-Market Kitchen',
        tagColor: 'water',
        tone: 'caution',
        description: 'Basic covered-market kitchen; stick to slow-simmered piping-hot tagines, harira soup, and bottled water.',
        state: 'verified'
      },
      {
        id: 'culinary-authenticity',
        title: 'Culinary Authenticity',
        icon: 'chef',
        tag: 'Homestyle Berber Cooking',
        tagColor: 'food',
        tone: 'good',
        description: 'Deeply traditional Middle Atlas home cooking (beef-artichoke tagine, harira, msemmen); 100% halal and dry.',
        state: 'verified'
      },
      {
        id: 'comfort-environment',
        title: 'Comfort & Atmosphere',
        icon: 'megaphone',
        tag: 'Basic Indoor Market Stall',
        tagColor: 'safety',
        tone: 'caution',
        description: 'Simple indoor seating inside Azrou’s Marché Municipal Couvert; no AC, no Wi-Fi, and step access.',
        state: 'verified'
      },
      {
        id: 'service-expectations',
        title: 'Service Expectations',
        icon: 'clock',
        tag: 'Warm Motherly Hospitality',
        tagColor: 'safety',
        tone: 'good',
        description: 'Welcoming walk-in service from 10:30 to 21:30 led personally by El Haja.',
        state: 'verified'
      }
    ],
    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: 'eat-ifrane_azrou-rik-steakhouse',
    city: 'ifrane_azrou',

    // ── 1. QUIZ ──
    quiz: {
      lifestyle: 'balanced',
      groupTypes: ['friends', 'family', 'couple', 'kids-friendly'],
      mealTypes: ['lunch', 'dinner', 'late-night'],
      experienceTypes: ['casual', 'bistro'],
      foodStyles: ['Steakhouse', 'Grill & BBQ', 'International'],
      cuisineTags: ['moroccan-traditional', 'international'],
      archetypeAffinity: ['foodie', 'modern-nomad', 'social-collector'],
      vibeTags: ['step-free', 'family-friendly', 'local-favorite', 'relaxed'],
      crowdLevel: 'balanced'
    },

    // ── 2. FILTER ──
    filter: {
      pricePerPerson: 14,
      isHalal: true,
      halalStatus: 'halal-certified',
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
      hasEnglishStaff: false,
      hasFrenchStaff: true,
      ramadanFriendly: 'special-ftour',
      closedDays: [],
      seatingTypes: ['indoor'],
      paymentMethods: ['cash', 'credit_card'],
      tags: [
        'halal',
        'vegetarian',
        'dry',
        'lunch',
        'dinner',
        'late-night',
        'steakhouse',
        'grill',
        'wifi',
        'ac',
        'delivery',
        'parking',
        'family-friendly',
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

    // ── 3. UI ──
    ui: {
      name: 'RIK Steakhouse',
      neighborhood: 'Médina Ancienne',
      description: 'Contemporary halal steakhouse in central Azrou offering quality butchered Atlas beef steaks, grilled chicken platters, and crispy fries with house pepper sauce.',
      customStory: 'Bringing clean modern steakhouse polish to Azrou, RIK stands out for tender local Atlas cuts, attentive service, and late-night hours.',
      tip: 'Order your Atlas ribeye medium or medium-rare for the best tenderness, and note it stays open late until 02:00.',
      badge: 'local',
      bestDishes: [
        'Grilled Ribeye Steak with Herb Butter',
        'Mixed Brochette Skewer Platter',
        'Loaded Pepper Fries'
      ],
      pros: [
        'Clean, modern, air-conditioned dining room with courteous staff',
        'Tender butchered Atlas beef steaks at strong value (~80–170 MAD/person)',
        'Open late until 02:00 with Wi-Fi, card payment, and step-free access'
      ],
      cons: [
        'Limited French/English fluency beyond basic French and Arabic',
        'Focuses heavily on grilled meats—fewer options for vegans'
      ],
      knowBeforeYouGo: [
        'Alcohol-free steakhouse; cash and credit cards accepted.',
        'Open daily from 12:00 until 02:00.'
      ],
      viewType: 'interior',
      languagesSpoken: ['Arabic', 'French'],
      bestTimeToVisit: 'Dinner around 20:00',
      averageWaitMinutes: 10,
      exactAddressAndCoordinates: {
        address: 'CQXG+VHQ, Centre Azrou, Médina Ancienne, Azrou 53100',
        lat: 33.4497,
        lng: -5.2236
      },
      googleRating: 4.3,
      googleReviewCount: 120,
      tripadvisorRating: 4.2,
      tripadvisorReviewCount: 35,
      theforkRating: 4.1,
      theforkReviewCount: 15,
      restaurantguruRating: 4.2,
      restaurantguruReviewCount: 56,
      openTime: '12:00',
      closeTime: '02:00',
      weeklySchedule: [
        { day: 'Monday', openTime: '12:00', closeTime: '02:00', isClosed: false },
        { day: 'Tuesday', openTime: '12:00', closeTime: '02:00', isClosed: false },
        { day: 'Wednesday', openTime: '12:00', closeTime: '02:00', isClosed: false },
        { day: 'Thursday', openTime: '12:00', closeTime: '02:00', isClosed: false },
        { day: 'Friday', openTime: '12:00', closeTime: '02:00', isClosed: false },
        { day: 'Saturday', openTime: '12:00', closeTime: '02:00', isClosed: false },
        { day: 'Sunday', openTime: '12:00', closeTime: '02:00', isClosed: false }
      ],
      seasonalHoursNote: '',
      googleMapsUrl: 'https://maps.google.com/?q=RIK+Steakhouse+Azrou',
      reservationMethod: ['walk-in', 'phone'],
      reservationContact: '+212614223344',
      bookingUrl: '',
      whatsappNumber: '',
      website: 'not-available',
      instagram: 'not-available',
      menu: {
        currency: 'MAD',
        lastUpdated: '2026-01-01',
        serviceChargeIncluded: true,
        sections: []
      }
    },

    // ── 4. WORRIES ──
    worries: [
      {
        id: 'financial-trust',
        title: 'Financial Trust',
        icon: 'receipt',
        tag: 'Strong Value Steakhouse Pricing',
        tagColor: 'money',
        tone: 'good',
        description: 'Clear pricing and strong value for grilled steaks and platters (~80–170 MAD/person); cash and cards accepted.',
        state: 'verified'
      },
      {
        id: 'health-safety',
        title: 'Health & Safety',
        icon: 'droplets',
        tag: 'Clean Modern Grill Kitchen',
        tagColor: 'water',
        tone: 'good',
        description: 'Praised by visitors for its spotless dining room and fresh butchered beef preparation.',
        state: 'verified'
      },
      {
        id: 'culinary-authenticity',
        title: 'Culinary Authenticity',
        icon: 'chef',
        tag: 'Halal Atlas Beef Steakhouse',
        tagColor: 'food',
        tone: 'good',
        description: 'Contemporary halal steakhouse featuring Middle Atlas ribeye, brochettes, and pepper fries; completely dry.',
        state: 'verified'
      },
      {
        id: 'comfort-environment',
        title: 'Comfort & Atmosphere',
        icon: 'megaphone',
        tag: 'Modern AC Room & Parking',
        tagColor: 'safety',
        tone: 'good',
        description: 'Clean, air-conditioned, step-free indoor dining room in Azrou with Wi-Fi and nearby street parking.',
        state: 'verified'
      },
      {
        id: 'service-expectations',
        title: 'Service Expectations',
        icon: 'clock',
        tag: 'Courteous & Open Until 02:00',
        tagColor: 'safety',
        tone: 'good',
        description: 'Attentive, polite staff from 12:00 to 02:00.',
        state: 'verified'
      }
    ],
    reviewsData: { sources: [], reviews: [] }
  },

  {
    id: 'eat-ifrane_azrou-relais-ras-el-maa',
    city: 'ifrane_azrou',

    // ── 1. QUIZ ──
    quiz: {
      lifestyle: 'balanced',
      groupTypes: ['family', 'seniors', 'couple', 'nature-lover'],
      mealTypes: ['lunch'],
      experienceTypes: ['traditional', 'hidden-gem', 'seafood'],
      foodStyles: ['Seafood', 'Moroccan'],
      cuisineTags: ['moroccan-traditional', 'seafood'],
      archetypeAffinity: ['quiet-mystic', 'relaxed', 'history-weaver'],
      vibeTags: ['tranquil', 'shaded', 'step-free', 'relaxed'],
      crowdLevel: 'balanced'
    },

    // ── 2. FILTER ──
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
      ramadanFriendly: 'serves-lunch',
      closedDays: [],
      seatingTypes: ['terrace', 'garden', 'indoor'],
      paymentMethods: ['cash'],
      tags: [
        'moroccan',
        'halal',
        'vegetarian',
        'seafood',
        'dry',
        'lunch',
        'traditional',
        'terrace',
        'parking',
        'family-friendly',
        'wheelchair-accessible',
        'step-free',
        'price-mid',
        'hidden-gem'
      ],
      isHiddenGem: true,
      isTemporarilyHidden: false,
      verificationStatus: 'verified'
    },

    // ── 3. UI ──
    ui: {
      name: 'Restaurant Relais Ras El Maa',
      neighborhood: 'Hay Riad',
      description: 'Quiet pine-lined garden dining terrace on Route d’Azrou (five minutes from Ain Vittel springs), known for pan-fried Middle Atlas trout with almonds and lemon.',
      customStory: 'Attached to the quiet Hôtel Relais Ras El Maa along Avenue Mohammad VI (Hay Riad P24) on the road toward Ain Vittel and Azrou, this peaceful wooded terrace offers an unhurried lunch stop away from downtown Ifrane.',
      tip: 'Best visited as a calm midday lunch stop for fresh almond trout in the garden; recent hotel-guest reviews advise skipping the buffet breakfast.',
      badge: 'hidden-gem',
      bestDishes: [
        'Fresh Trout with Toasted Almonds',
        'Grilled Trout en Papillote',
        'Atlas Mixed Salad'
      ],
      pros: [
        'Peaceful pine-fringed garden terrace with free private on-site parking',
        'Five-minute drive from the Ain Vittel springs and cedar trails',
        'Fresh Middle Atlas trout dishes away from busy downtown crowds'
      ],
      cons: [
        'Recent 2025–2026 guest reviews report inconsistent service and underwhelming hotel breakfasts',
        'Cash only per hotel listing; no indoor AC'
      ],
      knowBeforeYouGo: [
        'Located at Avenue Mohammad VI, Route d’Azrou (Hay Riad P24), ~5 min from Ain Vittel.',
        'Cash only; alcohol-free.'
      ],
      viewType: 'garden',
      languagesSpoken: ['Arabic', 'French'],
      bestTimeToVisit: 'Lunch around 13:00 on the shaded garden terrace',
      averageWaitMinutes: 10,
      exactAddressAndCoordinates: {
        address: "Avenue Mohammad VI, Route d'Azrou (Hay Riad P24), Hay Riad, Ifrane 53000",
        lat: 33.5153,
        lng: -5.1058
      },
      googleRating: 4.1,
      googleReviewCount: 410,
      tripadvisorRating: 4.0,
      tripadvisorReviewCount: 120,
      theforkRating: 4.0,
      theforkReviewCount: 30,
      restaurantguruRating: 4.1,
      restaurantguruReviewCount: 390,
      openTime: '10:00',
      closeTime: '18:00',
      weeklySchedule: [
        { day: 'Monday', openTime: '10:00', closeTime: '18:00', isClosed: false },
        { day: 'Tuesday', openTime: '10:00', closeTime: '18:00', isClosed: false },
        { day: 'Wednesday', openTime: '10:00', closeTime: '18:00', isClosed: false },
        { day: 'Thursday', openTime: '10:00', closeTime: '18:00', isClosed: false },
        { day: 'Friday', openTime: '10:00', closeTime: '18:00', isClosed: false },
        { day: 'Saturday', openTime: '10:00', closeTime: '18:00', isClosed: false },
        { day: 'Sunday', openTime: '10:00', closeTime: '18:00', isClosed: false }
      ],
      seasonalHoursNote: 'Daytime restaurant operations centered around lunch.',
      googleMapsUrl: 'https://maps.google.com/?q=Hotel+Relais+Ras+El+Maa+Ifrane',
      reservationMethod: ['walk-in', 'phone'],
      reservationContact: '+212535566114',
      bookingUrl: '',
      whatsappNumber: '',
      website: 'not-available',
      instagram: 'not-available',
      menu: {
        currency: 'MAD',
        lastUpdated: '2026-01-01',
        serviceChargeIncluded: true,
        sections: []
      }
    },

    // ── 4. WORRIES ──
    worries: [
      {
        id: 'financial-trust',
        title: 'Financial Trust',
        icon: 'receipt',
        tag: 'Moderate Cash-Only Hotel Menu',
        tagColor: 'money',
        tone: 'caution',
        description: 'Moderate hotel-restaurant pricing (~120–180 MAD/person); property notes cash-only payment.',
        state: 'verified'
      },
      {
        id: 'health-safety',
        title: 'Health & Safety',
        icon: 'droplets',
        tag: 'Stick to Cooked Trout Lunch',
        tagColor: 'water',
        tone: 'caution',
        description: 'Simple 3-star hotel kitchen on Route d’Azrou; cooked-to-order trout dishes fare much better than buffet breakfasts.',
        state: 'verified'
      },
      {
        id: 'culinary-authenticity',
        title: 'Culinary Authenticity',
        icon: 'chef',
        tag: 'Middle Atlas Almond Trout',
        tagColor: 'food',
        tone: 'good',
        description: 'Classic regional trout with toasted almonds, grilled meats, and salads; 100% halal and dry.',
        state: 'verified'
      },
      {
        id: 'comfort-environment',
        title: 'Comfort & Atmosphere',
        icon: 'megaphone',
        tag: 'Quiet Pine Garden & Parking',
        tagColor: 'safety',
        tone: 'good',
        description: 'Peaceful pine-bordered garden terrace 5 minutes from Ain Vittel with free parking and step-free paths; no indoor AC.',
        state: 'verified'
      },
      {
        id: 'service-expectations',
        title: 'Service Expectations',
        icon: 'clock',
        tag: 'Inconsistent Hotel Dining Staff',
        tagColor: 'alert',
        tone: 'caution',
        description: 'Recent 2025–2026 guest reviews criticize inconsistent and slow dining/breakfast service; treat as an unhurried casual lunch stop.',
        state: 'verified'
      }
    ],
    reviewsData: { sources: [], reviews: [] }
  }
];
