import type { NeighborhoodRoute } from '../schema';

/**
 * MARRAKECH — REMAINING 96 CROSS-NEIGHBORHOOD ROUTES
 * ---------------------------------------------------------------------------
 * Completes 100% of Marrakech's 276 neighborhood-to-neighborhood pairs
 * (plus 49 hub routes and 1 Jemaa el-Fna self-route = 326 total routes).
 * Includes Fair Price Checker (taxiFareCheck), French/Darija Driver Cards
 * (driverCard), +50% night fares, and group/luggage filters on every route.
 *
 * Verified against Dec 2025 Marrakech Hafila (Supratours/ONCF) city bus lines,
 * official petit taxi tariffs (~7 MAD min day, +50% after 20:00), and
 * ground-truth ride-app reports (inDrive / Roby / Uber).
 */
export const MARRAKECH_COMPLETION_ROUTES: NeighborhoodRoute[] = [
  {
    "id": "marrakech:riad-laarous->hay-hassani",
    "cityId": "marrakech",
    "fromNeighborhood": "Riad Laarous",
    "toNeighborhood": "Hay Hassani",
    "bidirectional": true,
    "estimatedDistanceKm": 5.4,
    "summary": "About 5.4 km between Riad Laarous and Hay Hassani (15–26 min by car). A metered beige petit taxi runs ~26–42 MAD by day (+50% after 20:00).",
    "options": [
      {
        "id": "mk-rl-hh-taxi",
        "mode": "petit-taxi",
        "label": "Beige Petit Taxi (Metered)",
        "recommended": true,
        "tag": "Best Overall",
        "price": {
          "currency": "MAD",
          "min": 26,
          "max": 42,
          "unit": "per-ride",
          "meterExpected": true,
          "priceNote": "Official meter estimate (~7 MAD min day, ~5–5.5 MAD/km). Parked drivers may quote higher flat rates—flag a moving cab and say \"Compteur, afak.\"",
          "nightSurchargeNote": "+50% legal night tariff after 20:00 (~40–65 MAD).",
          "nightSurchargePercent": 50,
          "nightMin": 40,
          "nightMax": 65,
          "fairPriceThresholdMad": 60
        },
        "durationMinutes": {
          "min": 15,
          "max": 26
        },
        "distanceKm": 5.4,
        "comfort": 4,
        "availability": "always",
        "maxPassengers": 3,
        "luggageFit": "cabin",
        "recommendedForGroups": false,
        "info": "Direct car ride between Place Riad Laarous / Rue El Gza and Pharmacie Hay Hassani / Avenue d’Essaouira. allow 2–6 min on foot inside narrow lanes from Place Riad Laarous to inner riads",
        "pickupPoint": "Place Riad Laarous / Rue El Gza",
        "dropoffPoint": "Pharmacie Hay Hassani / Avenue d’Essaouira"
      },
      {
        "id": "mk-rl-hh-app",
        "mode": "ride-app",
        "label": "Ride-Hailing App (inDrive / Roby / Uber)",
        "recommended": false,
        "tag": "No Haggling",
        "price": {
          "currency": "MAD",
          "min": 30,
          "max": 60,
          "unit": "per-ride",
          "meterExpected": false,
          "priceNote": "inDrive (cash bid) usually sits near 30–45 MAD; Roby adds a ~15 MAD dispatch fee on top of metered taxis; Uber uses licensed cars at higher upfront fares.",
          "nightSurchargeNote": "Late-night demand pushes app fares to ~40–80 MAD.",
          "nightSurchargePercent": 30,
          "nightMin": 40,
          "nightMax": 80,
          "fairPriceThresholdMad": 75
        },
        "durationMinutes": {
          "min": 15,
          "max": 32
        },
        "distanceKm": 5.4,
        "comfort": 4,
        "availability": "frequent",
        "maxPassengers": 4,
        "luggageFit": "cabin",
        "recommendedForGroups": false,
        "operatorsOrApps": [
          "inDrive",
          "Roby",
          "Uber"
        ],
        "info": "Good way to avoid meter arguments. Move 1–2 blocks away from parked taxi stands when calling an inDrive driver.",
        "pickupPoint": "Place Riad Laarous / Rue El Gza",
        "dropoffPoint": "Pharmacie Hay Hassani / Avenue d’Essaouira"
      },
      {
        "id": "mk-rl-hh-private",
        "mode": "private-transfer",
        "label": "Private Car / Minivan (Pre-Booked)",
        "tag": "With Luggage",
        "price": {
          "currency": "MAD",
          "min": 90,
          "max": 150,
          "unit": "per-car",
          "meterExpected": false,
          "priceNote": "Negotiated or pre-booked per car (covers 4–6 passengers and large suitcases). Especially practical when departing outer districts.",
          "nightSurchargeNote": "Slightly higher after 20:00 (~105–180 MAD).",
          "nightSurchargePercent": 15,
          "nightMin": 105,
          "nightMax": 180
        },
        "durationMinutes": {
          "min": 15,
          "max": 26
        },
        "distanceKm": 5.4,
        "comfort": 5,
        "availability": "book-ahead",
        "maxPassengers": 6,
        "luggageFit": "large-suitcases",
        "recommendedForGroups": true,
        "info": "Best choice for 4+ guests (petit taxis only hold 3), heavy suitcases, families, or guaranteed late-night return pickup.",
        "pickupPoint": "Place Riad Laarous / Rue El Gza",
        "dropoffPoint": "Pharmacie Hay Hassani / Avenue d’Essaouira"
      }
    ],
    "guides": [
      {
        "stepNumber": 1,
        "title": "Leave from Place Riad Laarous / Rue El Gza",
        "description": "Walk out of narrow inner lanes to Place Riad Laarous / Rue El Gza (allow 2–6 min on foot inside narrow lanes from Place Riad Laarous to inner riads).",
        "landmarkOrStop": "Place Riad Laarous / Rue El Gza"
      },
      {
        "stepNumber": 2,
        "title": "Confirm the Meter Before Moving",
        "description": "Show the French/Darija driver card and say \"Compteur, afak\" (Meter, please). Expected daytime fare is ~26–42 MAD (+50% after 20:00)."
      },
      {
        "stepNumber": 3,
        "title": "Arrive at Pharmacie Hay Hassani / Avenue d’Essaouira",
        "description": "Keep small coins and 20 MAD notes ready—drivers often claim they cannot break 100 or 200 MAD bills.",
        "landmarkOrStop": "Pharmacie Hay Hassani / Avenue d’Essaouira"
      }
    ],
    "advices": [
      {
        "id": "mk-rl-hh-meter",
        "type": "scam-alert",
        "title": "Skip Meter-Refusing Parked Taxis",
        "message": "If a parked driver refuses the meter and demands over 60 MAD by day (100 MAD at night), step out and hail the next moving beige cab or use Roby/inDrive."
      },
      {
        "id": "mk-rl-hh-night",
        "type": "night",
        "title": "Legal +50% Night Tariff After 20:00",
        "message": "Marrakech petit taxis switch to Tariff 2 (+50%) between 20:00 and 06:00, bringing this trip to roughly 40–65 MAD. Carry small bills for easy payment."
      },
      {
        "id": "mk-rl-hh-hay-hassani-confusion",
        "title": "Check City Pin: Marrakech Hay Hassani",
        "message": "Confirm your map pin is inside Marrakech (next to Massira 1 on Avenue d’Essaouira) and not Casablanca’s Hay Hassani.",
        "type": "warning"
      }
    ],
    "taxiFareCheck": {
      "dayFairMinMad": 26,
      "dayFairMaxMad": 42,
      "nightFairMinMad": 40,
      "nightFairMaxMad": 65,
      "overchargeDayMad": 60,
      "overchargeNightMad": 100,
      "note": "Beige petit taxis must use the meter within Marrakech city limits (+50% Tariff 2 after 20:00)."
    },
    "driverCard": {
      "destinationFrench": "Hay Hassani Marrakech (Av. d’Essaouira)",
      "destinationArabic": "الحي الحسني مراكش (شارع الصويرة)",
      "destinationPhonetic": "Hay Hassani",
      "nearestGateFrench": "Pharmacie Hay Hassani / Av. d’Essaouira",
      "nearestGateArabic": "صيدلية الحي الحسني / شارع الصويرة",
      "meterPhraseFrench": "Le compteur s’il vous plaît",
      "meterPhraseArabic": "شعل الكونتور عافاك",
      "landmarkTipFrench": "À côté de Massira 1, sur la route d’Essaouira"
    },
    "privateTransferRecommendedWhen": "4+ passengers (petit taxis only hold 3), large suitcases, late-night trips, or deep resort pickups.",
    "categoryNotes": {
      "stays": "For hotel or riad moves with rolling suitcases, use a taxi/private car between Place Riad Laarous / Rue El Gza and Pharmacie Hay Hassani / Avenue d’Essaouira and arrange a handcart porter (20–30 MAD) on the Medina side if needed.",
      "eats": "Going out for dinner after 20:00? Budget for the +50% legal night taxi rate (~40–65 MAD) and confirm your ride-app pickup pin on a lit main avenue.",
      "things-to-do": "Expect roughly 15–26 min door-to-door outside peak afternoon rush hour (17:30–19:30).",
      "shops": "If carrying bulky shopping bags, use a direct petit taxi or ride app rather than switching buses with parcels."
    }
  },
  {
    "id": "marrakech:majorelle->mhamid",
    "cityId": "marrakech",
    "fromNeighborhood": "Majorelle",
    "toNeighborhood": "M’hamid",
    "bidirectional": true,
    "estimatedDistanceKm": 8.2,
    "summary": "About 8.2 km between Majorelle and M’hamid (19–33 min by car). A metered beige petit taxi runs ~38–58 MAD by day (+50% after 20:00). Direct Marrakech Hafila bus (Line 12) costs 4–5 MAD.",
    "options": [
      {
        "id": "mk-maj-mh-taxi",
        "mode": "petit-taxi",
        "label": "Beige Petit Taxi (Metered)",
        "recommended": true,
        "tag": "Best Overall",
        "price": {
          "currency": "MAD",
          "min": 38,
          "max": 58,
          "unit": "per-ride",
          "meterExpected": true,
          "priceNote": "Official meter estimate (~7 MAD min day, ~5–5.5 MAD/km). Parked drivers may quote higher flat rates—flag a moving cab and say \"Compteur, afak.\"",
          "nightSurchargeNote": "+50% legal night tariff after 20:00 (~55–85 MAD).",
          "nightSurchargePercent": 50,
          "nightMin": 55,
          "nightMax": 85,
          "fairPriceThresholdMad": 85
        },
        "durationMinutes": {
          "min": 19,
          "max": 33
        },
        "distanceKm": 8.2,
        "comfort": 4,
        "availability": "always",
        "maxPassengers": 3,
        "luggageFit": "cabin",
        "recommendedForGroups": false,
        "info": "Door-to-door boulevard ride between Majorelle and M’hamid. Max 3 passengers per petit taxi.",
        "pickupPoint": "Rue Yves Saint Laurent / Boulevard Allal El Fassi",
        "dropoffPoint": "Qouas / M’hamid 3 (Maatallah) / M’hamid 9"
      },
      {
        "id": "mk-maj-mh-app",
        "mode": "ride-app",
        "label": "Ride-Hailing App (inDrive / Roby / Uber)",
        "recommended": false,
        "tag": "No Haggling",
        "price": {
          "currency": "MAD",
          "min": 40,
          "max": 80,
          "unit": "per-ride",
          "meterExpected": false,
          "priceNote": "inDrive (cash bid) usually sits near 40–60 MAD; Roby adds a ~15 MAD dispatch fee on top of metered taxis; Uber uses licensed cars at higher upfront fares.",
          "nightSurchargeNote": "Late-night demand pushes app fares to ~50–110 MAD.",
          "nightSurchargePercent": 30,
          "nightMin": 50,
          "nightMax": 110,
          "fairPriceThresholdMad": 100
        },
        "durationMinutes": {
          "min": 19,
          "max": 39
        },
        "distanceKm": 8.2,
        "comfort": 4,
        "availability": "frequent",
        "maxPassengers": 4,
        "luggageFit": "cabin",
        "recommendedForGroups": false,
        "operatorsOrApps": [
          "inDrive",
          "Roby",
          "Uber"
        ],
        "info": "Good way to avoid meter arguments. Move 1–2 blocks away from parked taxi stands when calling an inDrive driver.",
        "pickupPoint": "Rue Yves Saint Laurent / Boulevard Allal El Fassi",
        "dropoffPoint": "Qouas / M’hamid 3 (Maatallah) / M’hamid 9"
      },
      {
        "id": "mk-maj-mh-bus",
        "mode": "city-bus",
        "label": "Marrakech Hafila City Bus (Line 12)",
        "tag": "Cheapest",
        "price": {
          "currency": "MAD",
          "fixed": 5,
          "unit": "per-person",
          "priceNote": "4–5 MAD paid in cash/coins on board (Marrakech Hafila, formerly ALSA).",
          "nightSurchargeNote": "No reliable late-night service after ~22:00–23:00; switch to a taxi or ride app.",
          "nightSurchargePercent": 0,
          "nightMin": 5,
          "nightMax": 5
        },
        "durationMinutes": {
          "min": 31,
          "max": 51
        },
        "distanceKm": 9.4,
        "comfort": 2,
        "availability": "frequent",
        "maxPassengers": 40,
        "luggageFit": "hand-bag",
        "recommendedForGroups": false,
        "operatorsOrApps": [
          "Marrakech Hafila (Supratours / ONCF)"
        ],
        "info": "Direct urban bus option between Ben Tbib / Jardin Majorelle and Qouas / M’hamid 3 / M’hamid 9. Stops are not announced aloud—watch live GPS.",
        "pickupPoint": "Ben Tbib / Jardin Majorelle",
        "dropoffPoint": "Qouas / M’hamid 3 / M’hamid 9"
      },
      {
        "id": "mk-maj-mh-private",
        "mode": "private-transfer",
        "label": "Private Car / Minivan (Pre-Booked)",
        "tag": "With Luggage",
        "price": {
          "currency": "MAD",
          "min": 105,
          "max": 165,
          "unit": "per-car",
          "meterExpected": false,
          "priceNote": "Negotiated or pre-booked per car (covers 4–6 passengers and large suitcases). Especially practical when departing outer districts.",
          "nightSurchargeNote": "Slightly higher after 20:00 (~120–200 MAD).",
          "nightSurchargePercent": 15,
          "nightMin": 120,
          "nightMax": 200
        },
        "durationMinutes": {
          "min": 19,
          "max": 33
        },
        "distanceKm": 8.2,
        "comfort": 5,
        "availability": "book-ahead",
        "maxPassengers": 6,
        "luggageFit": "large-suitcases",
        "recommendedForGroups": true,
        "info": "Best choice for 4+ guests (petit taxis only hold 3), heavy suitcases, families, or guaranteed late-night return pickup.",
        "pickupPoint": "Rue Yves Saint Laurent / Boulevard Allal El Fassi",
        "dropoffPoint": "Qouas / M’hamid 3 (Maatallah) / M’hamid 9"
      }
    ],
    "guides": [
      {
        "stepNumber": 1,
        "title": "Leave from Rue Yves Saint Laurent / Boulevard Allal El Fassi",
        "description": "Step onto a main moving avenue near Rue Yves Saint Laurent / Boulevard Allal El Fassi—avoid standing directly next to parked taxi ranks if calling a ride app.",
        "landmarkOrStop": "Rue Yves Saint Laurent / Boulevard Allal El Fassi"
      },
      {
        "stepNumber": 2,
        "title": "Confirm the Meter Before Moving",
        "description": "Show the French/Darija driver card and say \"Compteur, afak\" (Meter, please). Expected daytime fare is ~38–58 MAD (+50% after 20:00)."
      },
      {
        "stepNumber": 3,
        "title": "Arrive at Qouas / M’hamid 3 (Maatallah) / M’hamid 9",
        "description": "Keep small coins and 20 MAD notes ready—drivers often claim they cannot break 100 or 200 MAD bills.",
        "landmarkOrStop": "Qouas / M’hamid 3 (Maatallah) / M’hamid 9"
      }
    ],
    "advices": [
      {
        "id": "mk-maj-mh-meter",
        "type": "scam-alert",
        "title": "Skip Meter-Refusing Parked Taxis",
        "message": "If a parked driver refuses the meter and demands over 85 MAD by day (125 MAD at night), step out and hail the next moving beige cab or use Roby/inDrive."
      },
      {
        "id": "mk-maj-mh-night",
        "type": "night",
        "title": "Legal +50% Night Tariff After 20:00",
        "message": "Marrakech petit taxis switch to Tariff 2 (+50%) between 20:00 and 06:00, bringing this trip to roughly 55–85 MAD. Carry small bills for easy payment."
      },
      {
        "id": "mk-maj-mh-mhamid-confusion",
        "title": "Urban M’hamid vs Desert Village",
        "message": "This is Marrakech’s residential M’hamid district south of Menara Airport—not M’hamid El Ghizlane, the Sahara village ~448 km away.",
        "type": "warning"
      }
    ],
    "taxiFareCheck": {
      "dayFairMinMad": 38,
      "dayFairMaxMad": 58,
      "nightFairMinMad": 55,
      "nightFairMaxMad": 85,
      "overchargeDayMad": 85,
      "overchargeNightMad": 125,
      "note": "Beige petit taxis must use the meter within Marrakech city limits (+50% Tariff 2 after 20:00)."
    },
    "driverCard": {
      "destinationFrench": "M’hamid (Qouas / M’hamid 3–9)",
      "destinationArabic": "المحاميد (قواس / المحاميد 3-9)",
      "destinationPhonetic": "El M’hamid",
      "nearestGateFrench": "Qouas / M’hamid 3 (Maatallah)",
      "nearestGateArabic": "قواس / المحاميد 3 (معطى الله)",
      "meterPhraseFrench": "Le compteur s’il vous plaît",
      "meterPhraseArabic": "شعل الكونتور عافاك",
      "landmarkTipFrench": "Quartier urbain après l’aéroport—préciser le numéro (ex. M’hamid 9)"
    },
    "privateTransferRecommendedWhen": "4+ passengers (petit taxis only hold 3), large suitcases, late-night trips, or deep resort pickups.",
    "categoryNotes": {
      "stays": "Full vehicle access on both ends makes door-to-door luggage transfers easy—use a private car or minivan if carrying 3+ big suitcases or travelling with 4+ guests.",
      "eats": "Going out for dinner after 20:00? Budget for the +50% legal night taxi rate (~55–85 MAD) and confirm your ride-app pickup pin on a lit main avenue.",
      "things-to-do": "Expect roughly 19–33 min door-to-door outside peak afternoon rush hour (17:30–19:30).",
      "shops": "Shoppers heading light can use Marrakech Hafila Line 12 for 4–5 MAD, or grab a beige taxi back with bags."
    }
  },
  {
    "id": "marrakech:majorelle->socoma",
    "cityId": "marrakech",
    "fromNeighborhood": "Majorelle",
    "toNeighborhood": "Socoma",
    "bidirectional": true,
    "estimatedDistanceKm": 7,
    "summary": "About 7 km between Majorelle and Socoma (17–29 min by car). A metered beige petit taxi runs ~32–52 MAD by day (+50% after 20:00).",
    "options": [
      {
        "id": "mk-maj-soc-taxi",
        "mode": "petit-taxi",
        "label": "Beige Petit Taxi (Metered)",
        "recommended": true,
        "tag": "Best Overall",
        "price": {
          "currency": "MAD",
          "min": 32,
          "max": 52,
          "unit": "per-ride",
          "meterExpected": true,
          "priceNote": "Official meter estimate (~7 MAD min day, ~5–5.5 MAD/km). Parked drivers may quote higher flat rates—flag a moving cab and say \"Compteur, afak.\"",
          "nightSurchargeNote": "+50% legal night tariff after 20:00 (~50–80 MAD).",
          "nightSurchargePercent": 50,
          "nightMin": 50,
          "nightMax": 80,
          "fairPriceThresholdMad": 75
        },
        "durationMinutes": {
          "min": 17,
          "max": 29
        },
        "distanceKm": 7,
        "comfort": 4,
        "availability": "always",
        "maxPassengers": 3,
        "luggageFit": "cabin",
        "recommendedForGroups": false,
        "info": "Door-to-door boulevard ride between Majorelle and Socoma. Max 3 passengers per petit taxi.",
        "pickupPoint": "Rue Yves Saint Laurent / Boulevard Allal El Fassi",
        "dropoffPoint": "Mosquée Socoma / Terminus Socoma"
      },
      {
        "id": "mk-maj-soc-app",
        "mode": "ride-app",
        "label": "Ride-Hailing App (inDrive / Roby / Uber)",
        "recommended": false,
        "tag": "No Haggling",
        "price": {
          "currency": "MAD",
          "min": 35,
          "max": 70,
          "unit": "per-ride",
          "meterExpected": false,
          "priceNote": "inDrive (cash bid) usually sits near 35–53 MAD; Roby adds a ~15 MAD dispatch fee on top of metered taxis; Uber uses licensed cars at higher upfront fares.",
          "nightSurchargeNote": "Late-night demand pushes app fares to ~45–95 MAD.",
          "nightSurchargePercent": 30,
          "nightMin": 45,
          "nightMax": 95,
          "fairPriceThresholdMad": 90
        },
        "durationMinutes": {
          "min": 17,
          "max": 35
        },
        "distanceKm": 7,
        "comfort": 4,
        "availability": "frequent",
        "maxPassengers": 4,
        "luggageFit": "cabin",
        "recommendedForGroups": false,
        "operatorsOrApps": [
          "inDrive",
          "Roby",
          "Uber"
        ],
        "info": "Good way to avoid meter arguments. Move 1–2 blocks away from parked taxi stands when calling an inDrive driver.",
        "pickupPoint": "Rue Yves Saint Laurent / Boulevard Allal El Fassi",
        "dropoffPoint": "Mosquée Socoma / Terminus Socoma"
      },
      {
        "id": "mk-maj-soc-bus",
        "mode": "city-bus",
        "label": "Marrakech Hafila City Bus (Transfer via Bab Doukkala or Arset El Bilk)",
        "tag": "Cheapest",
        "price": {
          "currency": "MAD",
          "fixed": 10,
          "unit": "per-person",
          "priceNote": "Requires 2 buses (~4–5 MAD each, cash/coins on board) switching at Bab Doukkala, Place 16 Novembre, or Arset El Bilk.",
          "nightSurchargeNote": "No reliable late-night service after ~22:00–23:00; switch to a taxi or ride app.",
          "nightSurchargePercent": 0,
          "nightMin": 10,
          "nightMax": 10
        },
        "durationMinutes": {
          "min": 42,
          "max": 72
        },
        "distanceKm": 8,
        "comfort": 2,
        "availability": "frequent",
        "maxPassengers": 40,
        "luggageFit": "hand-bag",
        "recommendedForGroups": false,
        "operatorsOrApps": [
          "Marrakech Hafila (Supratours / ONCF)"
        ],
        "info": "Take 12 or 15 toward central Marrakech, then switch to 66. Best for light bags only.",
        "pickupPoint": "Ben Tbib / Jardin Majorelle",
        "dropoffPoint": "Terminus Socoma / Mosquée Socoma"
      },
      {
        "id": "mk-maj-soc-private",
        "mode": "private-transfer",
        "label": "Private Car / Minivan (Pre-Booked)",
        "tag": "With Luggage",
        "price": {
          "currency": "MAD",
          "min": 95,
          "max": 155,
          "unit": "per-car",
          "meterExpected": false,
          "priceNote": "Negotiated or pre-booked per car (covers 4–6 passengers and large suitcases). Especially practical when departing outer districts.",
          "nightSurchargeNote": "Slightly higher after 20:00 (~110–185 MAD).",
          "nightSurchargePercent": 15,
          "nightMin": 110,
          "nightMax": 185
        },
        "durationMinutes": {
          "min": 17,
          "max": 29
        },
        "distanceKm": 7,
        "comfort": 5,
        "availability": "book-ahead",
        "maxPassengers": 6,
        "luggageFit": "large-suitcases",
        "recommendedForGroups": true,
        "info": "Best choice for 4+ guests (petit taxis only hold 3), heavy suitcases, families, or guaranteed late-night return pickup.",
        "pickupPoint": "Rue Yves Saint Laurent / Boulevard Allal El Fassi",
        "dropoffPoint": "Mosquée Socoma / Terminus Socoma"
      }
    ],
    "guides": [
      {
        "stepNumber": 1,
        "title": "Leave from Rue Yves Saint Laurent / Boulevard Allal El Fassi",
        "description": "Step onto a main moving avenue near Rue Yves Saint Laurent / Boulevard Allal El Fassi—avoid standing directly next to parked taxi ranks if calling a ride app.",
        "landmarkOrStop": "Rue Yves Saint Laurent / Boulevard Allal El Fassi"
      },
      {
        "stepNumber": 2,
        "title": "Confirm the Meter Before Moving",
        "description": "Show the French/Darija driver card and say \"Compteur, afak\" (Meter, please). Expected daytime fare is ~32–52 MAD (+50% after 20:00)."
      },
      {
        "stepNumber": 3,
        "title": "Arrive at Mosquée Socoma / Terminus Socoma",
        "description": "Keep small coins and 20 MAD notes ready—drivers often claim they cannot break 100 or 200 MAD bills.",
        "landmarkOrStop": "Mosquée Socoma / Terminus Socoma"
      }
    ],
    "advices": [
      {
        "id": "mk-maj-soc-meter",
        "type": "scam-alert",
        "title": "Skip Meter-Refusing Parked Taxis",
        "message": "If a parked driver refuses the meter and demands over 75 MAD by day (120 MAD at night), step out and hail the next moving beige cab or use Roby/inDrive."
      },
      {
        "id": "mk-maj-soc-night",
        "type": "night",
        "title": "Legal +50% Night Tariff After 20:00",
        "message": "Marrakech petit taxis switch to Tariff 2 (+50%) between 20:00 and 06:00, bringing this trip to roughly 50–80 MAD. Carry small bills for easy payment."
      },
      {
        "id": "mk-maj-soc-return",
        "type": "tip",
        "title": "Plan Your Return Pickup Early",
        "message": "Empty street taxis can be scarce deep inside Socoma. Save your driver’s WhatsApp number, use inDrive/Uber, or walk out to the main boulevard."
      }
    ],
    "taxiFareCheck": {
      "dayFairMinMad": 32,
      "dayFairMaxMad": 52,
      "nightFairMinMad": 50,
      "nightFairMaxMad": 80,
      "overchargeDayMad": 75,
      "overchargeNightMad": 120,
      "note": "Beige petit taxis must use the meter within Marrakech city limits (+50% Tariff 2 after 20:00)."
    },
    "driverCard": {
      "destinationFrench": "Socoma (Mosquée Socoma / Terminus)",
      "destinationArabic": "سوكوما (مسجد سوكوما / المحطة)",
      "destinationPhonetic": "Socoma",
      "nearestGateFrench": "Mosquée Socoma / Terminus Socoma",
      "nearestGateArabic": "مسجد سوكوما / تيرمينيس سوكوما",
      "meterPhraseFrench": "Le compteur s’il vous plaît",
      "meterPhraseArabic": "شعل الكونتور عافاك",
      "landmarkTipFrench": "Près d’Azli et Iziki, terminus du bus 66"
    },
    "privateTransferRecommendedWhen": "4+ passengers (petit taxis only hold 3), large suitcases, late-night trips, or deep resort pickups.",
    "categoryNotes": {
      "stays": "Full vehicle access on both ends makes door-to-door luggage transfers easy—use a private car or minivan if carrying 3+ big suitcases or travelling with 4+ guests.",
      "eats": "Going out for dinner after 20:00? Budget for the +50% legal night taxi rate (~50–80 MAD) and confirm your ride-app pickup pin on a lit main avenue.",
      "things-to-do": "Expect roughly 17–29 min door-to-door outside peak afternoon rush hour (17:30–19:30).",
      "shops": "If carrying bulky shopping bags, use a direct petit taxi or ride app rather than switching buses with parcels."
    }
  },
  {
    "id": "marrakech:majorelle->iziki",
    "cityId": "marrakech",
    "fromNeighborhood": "Majorelle",
    "toNeighborhood": "Iziki",
    "bidirectional": true,
    "estimatedDistanceKm": 6.9,
    "summary": "About 6.9 km between Majorelle and Iziki (16–28 min by car). A metered beige petit taxi runs ~32–50 MAD by day (+50% after 20:00).",
    "options": [
      {
        "id": "mk-maj-iz-taxi",
        "mode": "petit-taxi",
        "label": "Beige Petit Taxi (Metered)",
        "recommended": true,
        "tag": "Best Overall",
        "price": {
          "currency": "MAD",
          "min": 32,
          "max": 50,
          "unit": "per-ride",
          "meterExpected": true,
          "priceNote": "Official meter estimate (~7 MAD min day, ~5–5.5 MAD/km). Parked drivers may quote higher flat rates—flag a moving cab and say \"Compteur, afak.\"",
          "nightSurchargeNote": "+50% legal night tariff after 20:00 (~50–75 MAD).",
          "nightSurchargePercent": 50,
          "nightMin": 50,
          "nightMax": 75,
          "fairPriceThresholdMad": 75
        },
        "durationMinutes": {
          "min": 16,
          "max": 28
        },
        "distanceKm": 6.9,
        "comfort": 4,
        "availability": "always",
        "maxPassengers": 3,
        "luggageFit": "cabin",
        "recommendedForGroups": false,
        "info": "Door-to-door boulevard ride between Majorelle and Iziki. Max 3 passengers per petit taxi.",
        "pickupPoint": "Rue Yves Saint Laurent / Boulevard Allal El Fassi",
        "dropoffPoint": "Iziki 1 / Ferran Trab"
      },
      {
        "id": "mk-maj-iz-app",
        "mode": "ride-app",
        "label": "Ride-Hailing App (inDrive / Roby / Uber)",
        "recommended": false,
        "tag": "No Haggling",
        "price": {
          "currency": "MAD",
          "min": 35,
          "max": 70,
          "unit": "per-ride",
          "meterExpected": false,
          "priceNote": "inDrive (cash bid) usually sits near 35–53 MAD; Roby adds a ~15 MAD dispatch fee on top of metered taxis; Uber uses licensed cars at higher upfront fares.",
          "nightSurchargeNote": "Late-night demand pushes app fares to ~45–95 MAD.",
          "nightSurchargePercent": 30,
          "nightMin": 45,
          "nightMax": 95,
          "fairPriceThresholdMad": 90
        },
        "durationMinutes": {
          "min": 16,
          "max": 34
        },
        "distanceKm": 6.9,
        "comfort": 4,
        "availability": "frequent",
        "maxPassengers": 4,
        "luggageFit": "cabin",
        "recommendedForGroups": false,
        "operatorsOrApps": [
          "inDrive",
          "Roby",
          "Uber"
        ],
        "info": "Good way to avoid meter arguments. Move 1–2 blocks away from parked taxi stands when calling an inDrive driver.",
        "pickupPoint": "Rue Yves Saint Laurent / Boulevard Allal El Fassi",
        "dropoffPoint": "Iziki 1 / Ferran Trab"
      },
      {
        "id": "mk-maj-iz-bus",
        "mode": "city-bus",
        "label": "Marrakech Hafila City Bus (Transfer via Bab Doukkala or Arset El Bilk)",
        "tag": "Cheapest",
        "price": {
          "currency": "MAD",
          "fixed": 10,
          "unit": "per-person",
          "priceNote": "Requires 2 buses (~4–5 MAD each, cash/coins on board) switching at Bab Doukkala, Place 16 Novembre, or Arset El Bilk.",
          "nightSurchargeNote": "No reliable late-night service after ~22:00–23:00; switch to a taxi or ride app.",
          "nightSurchargePercent": 0,
          "nightMin": 10,
          "nightMax": 10
        },
        "durationMinutes": {
          "min": 41,
          "max": 71
        },
        "distanceKm": 7.9,
        "comfort": 2,
        "availability": "frequent",
        "maxPassengers": 40,
        "luggageFit": "hand-bag",
        "recommendedForGroups": false,
        "operatorsOrApps": [
          "Marrakech Hafila (Supratours / ONCF)"
        ],
        "info": "Take 12 or 15 toward central Marrakech, then switch to 5 or 14. Best for light bags only.",
        "pickupPoint": "Ben Tbib / Jardin Majorelle",
        "dropoffPoint": "Iziki 1 / Route d’Essaouira"
      },
      {
        "id": "mk-maj-iz-private",
        "mode": "private-transfer",
        "label": "Private Car / Minivan (Pre-Booked)",
        "tag": "With Luggage",
        "price": {
          "currency": "MAD",
          "min": 90,
          "max": 150,
          "unit": "per-car",
          "meterExpected": false,
          "priceNote": "Negotiated or pre-booked per car (covers 4–6 passengers and large suitcases). Especially practical when departing outer districts.",
          "nightSurchargeNote": "Slightly higher after 20:00 (~105–180 MAD).",
          "nightSurchargePercent": 15,
          "nightMin": 105,
          "nightMax": 180
        },
        "durationMinutes": {
          "min": 16,
          "max": 28
        },
        "distanceKm": 6.9,
        "comfort": 5,
        "availability": "book-ahead",
        "maxPassengers": 6,
        "luggageFit": "large-suitcases",
        "recommendedForGroups": true,
        "info": "Best choice for 4+ guests (petit taxis only hold 3), heavy suitcases, families, or guaranteed late-night return pickup.",
        "pickupPoint": "Rue Yves Saint Laurent / Boulevard Allal El Fassi",
        "dropoffPoint": "Iziki 1 / Ferran Trab"
      }
    ],
    "guides": [
      {
        "stepNumber": 1,
        "title": "Leave from Rue Yves Saint Laurent / Boulevard Allal El Fassi",
        "description": "Step onto a main moving avenue near Rue Yves Saint Laurent / Boulevard Allal El Fassi—avoid standing directly next to parked taxi ranks if calling a ride app.",
        "landmarkOrStop": "Rue Yves Saint Laurent / Boulevard Allal El Fassi"
      },
      {
        "stepNumber": 2,
        "title": "Confirm the Meter Before Moving",
        "description": "Show the French/Darija driver card and say \"Compteur, afak\" (Meter, please). Expected daytime fare is ~32–50 MAD (+50% after 20:00)."
      },
      {
        "stepNumber": 3,
        "title": "Arrive at Iziki 1 / Ferran Trab",
        "description": "Keep small coins and 20 MAD notes ready—drivers often claim they cannot break 100 or 200 MAD bills.",
        "landmarkOrStop": "Iziki 1 / Ferran Trab"
      }
    ],
    "advices": [
      {
        "id": "mk-maj-iz-meter",
        "type": "scam-alert",
        "title": "Skip Meter-Refusing Parked Taxis",
        "message": "If a parked driver refuses the meter and demands over 75 MAD by day (110 MAD at night), step out and hail the next moving beige cab or use Roby/inDrive."
      },
      {
        "id": "mk-maj-iz-night",
        "type": "night",
        "title": "Legal +50% Night Tariff After 20:00",
        "message": "Marrakech petit taxis switch to Tariff 2 (+50%) between 20:00 and 06:00, bringing this trip to roughly 50–75 MAD. Carry small bills for easy payment."
      },
      {
        "id": "mk-maj-iz-return",
        "type": "tip",
        "title": "Plan Your Return Pickup Early",
        "message": "Empty street taxis can be scarce deep inside Iziki. Save your driver’s WhatsApp number, use inDrive/Uber, or walk out to the main boulevard."
      }
    ],
    "taxiFareCheck": {
      "dayFairMinMad": 32,
      "dayFairMaxMad": 50,
      "nightFairMinMad": 50,
      "nightFairMaxMad": 75,
      "overchargeDayMad": 75,
      "overchargeNightMad": 110,
      "note": "Beige petit taxis must use the meter within Marrakech city limits (+50% Tariff 2 after 20:00)."
    },
    "driverCard": {
      "destinationFrench": "Iziki (Iziki 1 / Ferran Trab)",
      "destinationArabic": "إيزيكي (إيزيكي 1 / فران التراب)",
      "destinationPhonetic": "Iziki",
      "nearestGateFrench": "Iziki 1 / Ferran Trab",
      "nearestGateArabic": "إيزيكي 1 / فران التراب",
      "meterPhraseFrench": "Le compteur s’il vous plaît",
      "meterPhraseArabic": "شعل الكونتور عافاك",
      "landmarkTipFrench": "Route d’Essaouira, juste après Massira / Azli"
    },
    "privateTransferRecommendedWhen": "4+ passengers (petit taxis only hold 3), large suitcases, late-night trips, or deep resort pickups.",
    "categoryNotes": {
      "stays": "Full vehicle access on both ends makes door-to-door luggage transfers easy—use a private car or minivan if carrying 3+ big suitcases or travelling with 4+ guests.",
      "eats": "Going out for dinner after 20:00? Budget for the +50% legal night taxi rate (~50–75 MAD) and confirm your ride-app pickup pin on a lit main avenue.",
      "things-to-do": "Expect roughly 16–28 min door-to-door outside peak afternoon rush hour (17:30–19:30).",
      "shops": "If carrying bulky shopping bags, use a direct petit taxi or ride app rather than switching buses with parcels."
    }
  },
  {
    "id": "marrakech:majorelle->azli",
    "cityId": "marrakech",
    "fromNeighborhood": "Majorelle",
    "toNeighborhood": "Azli",
    "bidirectional": true,
    "estimatedDistanceKm": 5.8,
    "summary": "About 5.8 km between Majorelle and Azli (14–25 min by car). A metered beige petit taxi runs ~28–44 MAD by day (+50% after 20:00).",
    "options": [
      {
        "id": "mk-maj-az-taxi",
        "mode": "petit-taxi",
        "label": "Beige Petit Taxi (Metered)",
        "recommended": true,
        "tag": "Best Overall",
        "price": {
          "currency": "MAD",
          "min": 28,
          "max": 44,
          "unit": "per-ride",
          "meterExpected": true,
          "priceNote": "Official meter estimate (~7 MAD min day, ~5–5.5 MAD/km). Parked drivers may quote higher flat rates—flag a moving cab and say \"Compteur, afak.\"",
          "nightSurchargeNote": "+50% legal night tariff after 20:00 (~40–65 MAD).",
          "nightSurchargePercent": 50,
          "nightMin": 40,
          "nightMax": 65,
          "fairPriceThresholdMad": 65
        },
        "durationMinutes": {
          "min": 14,
          "max": 25
        },
        "distanceKm": 5.8,
        "comfort": 4,
        "availability": "always",
        "maxPassengers": 3,
        "luggageFit": "cabin",
        "recommendedForGroups": false,
        "info": "Door-to-door boulevard ride between Majorelle and Azli. Max 3 passengers per petit taxi.",
        "pickupPoint": "Rue Yves Saint Laurent / Boulevard Allal El Fassi",
        "dropoffPoint": "Souk Azli / Azli Sud"
      },
      {
        "id": "mk-maj-az-app",
        "mode": "ride-app",
        "label": "Ride-Hailing App (inDrive / Roby / Uber)",
        "recommended": false,
        "tag": "No Haggling",
        "price": {
          "currency": "MAD",
          "min": 30,
          "max": 60,
          "unit": "per-ride",
          "meterExpected": false,
          "priceNote": "inDrive (cash bid) usually sits near 30–45 MAD; Roby adds a ~15 MAD dispatch fee on top of metered taxis; Uber uses licensed cars at higher upfront fares.",
          "nightSurchargeNote": "Late-night demand pushes app fares to ~40–80 MAD.",
          "nightSurchargePercent": 30,
          "nightMin": 40,
          "nightMax": 80,
          "fairPriceThresholdMad": 75
        },
        "durationMinutes": {
          "min": 14,
          "max": 31
        },
        "distanceKm": 5.8,
        "comfort": 4,
        "availability": "frequent",
        "maxPassengers": 4,
        "luggageFit": "cabin",
        "recommendedForGroups": false,
        "operatorsOrApps": [
          "inDrive",
          "Roby",
          "Uber"
        ],
        "info": "Good way to avoid meter arguments. Move 1–2 blocks away from parked taxi stands when calling an inDrive driver.",
        "pickupPoint": "Rue Yves Saint Laurent / Boulevard Allal El Fassi",
        "dropoffPoint": "Souk Azli / Azli Sud"
      },
      {
        "id": "mk-maj-az-bus",
        "mode": "city-bus",
        "label": "Marrakech Hafila City Bus (Transfer via Bab Doukkala or Arset El Bilk)",
        "tag": "Cheapest",
        "price": {
          "currency": "MAD",
          "fixed": 10,
          "unit": "per-person",
          "priceNote": "Requires 2 buses (~4–5 MAD each, cash/coins on board) switching at Bab Doukkala, Place 16 Novembre, or Arset El Bilk.",
          "nightSurchargeNote": "No reliable late-night service after ~22:00–23:00; switch to a taxi or ride app.",
          "nightSurchargePercent": 0,
          "nightMin": 10,
          "nightMax": 10
        },
        "durationMinutes": {
          "min": 36,
          "max": 66
        },
        "distanceKm": 6.7,
        "comfort": 2,
        "availability": "frequent",
        "maxPassengers": 40,
        "luggageFit": "hand-bag",
        "recommendedForGroups": false,
        "operatorsOrApps": [
          "Marrakech Hafila (Supratours / ONCF)"
        ],
        "info": "Take 12 or 15 toward central Marrakech, then switch to 5 or 14. Best for light bags only.",
        "pickupPoint": "Ben Tbib / Jardin Majorelle",
        "dropoffPoint": "Souk Azli / Azli Sud"
      },
      {
        "id": "mk-maj-az-private",
        "mode": "private-transfer",
        "label": "Private Car / Minivan (Pre-Booked)",
        "tag": "With Luggage",
        "price": {
          "currency": "MAD",
          "min": 90,
          "max": 150,
          "unit": "per-car",
          "meterExpected": false,
          "priceNote": "Negotiated or pre-booked per car (covers 4–6 passengers and large suitcases). Especially practical when departing outer districts.",
          "nightSurchargeNote": "Slightly higher after 20:00 (~105–180 MAD).",
          "nightSurchargePercent": 15,
          "nightMin": 105,
          "nightMax": 180
        },
        "durationMinutes": {
          "min": 14,
          "max": 25
        },
        "distanceKm": 5.8,
        "comfort": 5,
        "availability": "book-ahead",
        "maxPassengers": 6,
        "luggageFit": "large-suitcases",
        "recommendedForGroups": true,
        "info": "Best choice for 4+ guests (petit taxis only hold 3), heavy suitcases, families, or guaranteed late-night return pickup.",
        "pickupPoint": "Rue Yves Saint Laurent / Boulevard Allal El Fassi",
        "dropoffPoint": "Souk Azli / Azli Sud"
      }
    ],
    "guides": [
      {
        "stepNumber": 1,
        "title": "Leave from Rue Yves Saint Laurent / Boulevard Allal El Fassi",
        "description": "Step onto a main moving avenue near Rue Yves Saint Laurent / Boulevard Allal El Fassi—avoid standing directly next to parked taxi ranks if calling a ride app.",
        "landmarkOrStop": "Rue Yves Saint Laurent / Boulevard Allal El Fassi"
      },
      {
        "stepNumber": 2,
        "title": "Confirm the Meter Before Moving",
        "description": "Show the French/Darija driver card and say \"Compteur, afak\" (Meter, please). Expected daytime fare is ~28–44 MAD (+50% after 20:00)."
      },
      {
        "stepNumber": 3,
        "title": "Arrive at Souk Azli / Azli Sud",
        "description": "Keep small coins and 20 MAD notes ready—drivers often claim they cannot break 100 or 200 MAD bills.",
        "landmarkOrStop": "Souk Azli / Azli Sud"
      }
    ],
    "advices": [
      {
        "id": "mk-maj-az-meter",
        "type": "scam-alert",
        "title": "Skip Meter-Refusing Parked Taxis",
        "message": "If a parked driver refuses the meter and demands over 65 MAD by day (100 MAD at night), step out and hail the next moving beige cab or use Roby/inDrive."
      },
      {
        "id": "mk-maj-az-night",
        "type": "night",
        "title": "Legal +50% Night Tariff After 20:00",
        "message": "Marrakech petit taxis switch to Tariff 2 (+50%) between 20:00 and 06:00, bringing this trip to roughly 40–65 MAD. Carry small bills for easy payment."
      },
      {
        "id": "mk-maj-az-return",
        "type": "tip",
        "title": "Plan Your Return Pickup Early",
        "message": "Empty street taxis can be scarce deep inside Azli. Save your driver’s WhatsApp number, use inDrive/Uber, or walk out to the main boulevard."
      }
    ],
    "taxiFareCheck": {
      "dayFairMinMad": 28,
      "dayFairMaxMad": 44,
      "nightFairMinMad": 40,
      "nightFairMaxMad": 65,
      "overchargeDayMad": 65,
      "overchargeNightMad": 100,
      "note": "Beige petit taxis must use the meter within Marrakech city limits (+50% Tariff 2 after 20:00)."
    },
    "driverCard": {
      "destinationFrench": "Azli (Souk Azli / Azli Sud)",
      "destinationArabic": "أزلي (سوق أزلي / أزلي الجنوبي)",
      "destinationPhonetic": "Azli",
      "nearestGateFrench": "Souk Azli / Azli Sud",
      "nearestGateArabic": "سوق أزلي / أزلي الجنوبي",
      "meterPhraseFrench": "Le compteur s’il vous plaît",
      "meterPhraseArabic": "شعل الكونتور عافاك",
      "landmarkTipFrench": "Près d’Iziki et Hay Hassani, côté Souk Azli"
    },
    "privateTransferRecommendedWhen": "4+ passengers (petit taxis only hold 3), large suitcases, late-night trips, or deep resort pickups.",
    "categoryNotes": {
      "stays": "Full vehicle access on both ends makes door-to-door luggage transfers easy—use a private car or minivan if carrying 3+ big suitcases or travelling with 4+ guests.",
      "eats": "Going out for dinner after 20:00? Budget for the +50% legal night taxi rate (~40–65 MAD) and confirm your ride-app pickup pin on a lit main avenue.",
      "things-to-do": "Expect roughly 14–25 min door-to-door outside peak afternoon rush hour (17:30–19:30).",
      "shops": "If carrying bulky shopping bags, use a direct petit taxi or ride app rather than switching buses with parcels."
    }
  },
  {
    "id": "marrakech:palmeraie->semlalia",
    "cityId": "marrakech",
    "fromNeighborhood": "Palmeraie",
    "toNeighborhood": "Semlalia",
    "bidirectional": true,
    "estimatedDistanceKm": 9.8,
    "summary": "About 9.8 km between Palmeraie and Semlalia (23–38 min by car). Negotiated taxis or ride apps run ~75–115 MAD by day (+50% after 20:00). Public buses only brush the outer Route de Fès edge.",
    "options": [
      {
        "id": "mk-pal-sem-taxi",
        "mode": "petit-taxi",
        "label": "Beige Petit Taxi (Meter or Agreed Outer Fare)",
        "recommended": false,
        "tag": "Direct Ride",
        "price": {
          "currency": "MAD",
          "min": 75,
          "max": 115,
          "unit": "per-ride",
          "meterExpected": false,
          "priceNote": "Palmeraie sits near/beyond the urban meter zone: expect 75–115 MAD agreed upfront by day. Confirm the price before getting in.",
          "nightSurchargeNote": "+50% legal night tariff after 20:00 (~115–175 MAD).",
          "nightSurchargePercent": 50,
          "nightMin": 115,
          "nightMax": 175,
          "fairPriceThresholdMad": 170
        },
        "durationMinutes": {
          "min": 23,
          "max": 38
        },
        "distanceKm": 9.8,
        "comfort": 4,
        "availability": "limited",
        "maxPassengers": 3,
        "luggageFit": "cabin",
        "recommendedForGroups": false,
        "info": "Door-to-door boulevard ride between Palmeraie and Semlalia. Max 3 passengers per petit taxi.",
        "pickupPoint": "Resort lobby gate / Circuit de la Palmeraie",
        "dropoffPoint": "Faculté des Sciences Semlalia / Av. Abdelkrim El Khattabi"
      },
      {
        "id": "mk-pal-sem-app",
        "mode": "ride-app",
        "label": "Ride-Hailing App (inDrive / Roby / Uber)",
        "recommended": true,
        "tag": "Best Overall",
        "price": {
          "currency": "MAD",
          "min": 85,
          "max": 150,
          "unit": "per-ride",
          "meterExpected": false,
          "priceNote": "inDrive (cash bid) usually sits near 85–118 MAD; Roby adds a ~15 MAD dispatch fee on top of metered taxis; Uber uses licensed cars at higher upfront fares.",
          "nightSurchargeNote": "Late-night demand pushes app fares to ~110–205 MAD.",
          "nightSurchargePercent": 30,
          "nightMin": 110,
          "nightMax": 205,
          "fairPriceThresholdMad": 190
        },
        "durationMinutes": {
          "min": 23,
          "max": 44
        },
        "distanceKm": 9.8,
        "comfort": 4,
        "availability": "frequent",
        "maxPassengers": 4,
        "luggageFit": "cabin",
        "recommendedForGroups": false,
        "operatorsOrApps": [
          "inDrive",
          "Roby",
          "Uber"
        ],
        "info": "Very useful for return pickups when cruising street taxis are hard to find. Set your pin 1–2 blocks away from any official taxi rank.",
        "pickupPoint": "Resort lobby gate / Circuit de la Palmeraie",
        "dropoffPoint": "Faculté des Sciences Semlalia / Av. Abdelkrim El Khattabi"
      },
      {
        "id": "mk-pal-sem-bus-edge",
        "mode": "city-bus",
        "label": "Marrakech Hafila Bus (Route de Fès Edge Only)",
        "tag": "Cheapest",
        "price": {
          "currency": "MAD",
          "min": 5,
          "max": 10,
          "unit": "per-person",
          "priceNote": "4–5 MAD per urban bus segment (cash/coins). Buses only serve the outer Route de Fès / Annakhil edges—not deep inside golf resorts or villas.",
          "nightSurchargeNote": "Daytime only for practical Palmeraie access; use a taxi or private car after dark.",
          "nightSurchargePercent": 0,
          "nightMin": 5,
          "nightMax": 10
        },
        "durationMinutes": {
          "min": 40,
          "max": 75
        },
        "distanceKm": 11.3,
        "comfort": 2,
        "availability": "daytime-only",
        "maxPassengers": 40,
        "luggageFit": "hand-bag",
        "recommendedForGroups": false,
        "operatorsOrApps": [
          "Marrakech Hafila (Supratours / ONCF)"
        ],
        "info": "Budget daytime option only; expect a walk or short taxi hop from the main highway edge to your actual villa or resort gate.",
        "pickupPoint": "Route de Fès / Palmeraie edge (limited service)",
        "dropoffPoint": "Faculté des Sciences Semlalia"
      },
      {
        "id": "mk-pal-sem-private",
        "mode": "private-transfer",
        "label": "Private Car / Minivan (Pre-Booked)",
        "tag": "With Luggage",
        "price": {
          "currency": "MAD",
          "min": 185,
          "max": 265,
          "unit": "per-car",
          "meterExpected": false,
          "priceNote": "Negotiated or pre-booked per car (covers 4–6 passengers and large suitcases). Especially practical when departing Palmeraie.",
          "nightSurchargeNote": "Slightly higher after 20:00 (~215–320 MAD).",
          "nightSurchargePercent": 15,
          "nightMin": 215,
          "nightMax": 320
        },
        "durationMinutes": {
          "min": 23,
          "max": 38
        },
        "distanceKm": 9.8,
        "comfort": 5,
        "availability": "book-ahead",
        "maxPassengers": 6,
        "luggageFit": "large-suitcases",
        "recommendedForGroups": true,
        "info": "Best choice for 4+ guests (petit taxis only hold 3), heavy suitcases, families, or guaranteed late-night return pickup.",
        "pickupPoint": "Resort lobby gate / Circuit de la Palmeraie",
        "dropoffPoint": "Faculté des Sciences Semlalia / Av. Abdelkrim El Khattabi"
      }
    ],
    "guides": [
      {
        "stepNumber": 1,
        "title": "Leave from Resort lobby gate / Circuit de la Palmeraie",
        "description": "Step onto a main moving avenue near Resort lobby gate / Circuit de la Palmeraie—avoid standing directly next to parked taxi ranks if calling a ride app.",
        "landmarkOrStop": "Resort lobby gate / Circuit de la Palmeraie"
      },
      {
        "stepNumber": 2,
        "title": "Confirm Upfront Fare or Call App",
        "description": "Because Palmeraie lies near/past the urban meter perimeter, agree on 75–115 MAD by day (115–175 MAD after 20:00) before departing—or book inDrive / Roby / Uber."
      },
      {
        "stepNumber": 3,
        "title": "Arrive at Faculté des Sciences Semlalia / Av. Abdelkrim El Khattabi",
        "description": "Keep small coins and 20 MAD notes ready—drivers often claim they cannot break 100 or 200 MAD bills.",
        "landmarkOrStop": "Faculté des Sciences Semlalia / Av. Abdelkrim El Khattabi"
      }
    ],
    "advices": [
      {
        "id": "mk-pal-sem-meter",
        "type": "scam-alert",
        "title": "Watch Outer-Zone Flat-Rate Quotes",
        "message": "Resort-gate taxis often quote 150–250+ MAD for rides that should sit closer to 75–115 MAD by day. Check ride-app pricing or pre-book a return pickup."
      },
      {
        "id": "mk-pal-sem-night",
        "type": "night",
        "title": "Legal +50% Night Tariff After 20:00",
        "message": "Marrakech petit taxis switch to Tariff 2 (+50%) between 20:00 and 06:00, bringing this trip to roughly 115–175 MAD. Carry small bills for easy payment."
      },
      {
        "id": "mk-pal-sem-return",
        "type": "tip",
        "title": "Plan Your Return Pickup Early",
        "message": "Empty street taxis can be scarce deep inside Palmeraie. Save your driver’s WhatsApp number, use inDrive/Uber, or walk out to the main boulevard."
      }
    ],
    "taxiFareCheck": {
      "dayFairMinMad": 75,
      "dayFairMaxMad": 115,
      "nightFairMinMad": 115,
      "nightFairMaxMad": 175,
      "overchargeDayMad": 170,
      "overchargeNightMad": 255,
      "note": "Palmeraie rides are normally agreed upfront—check inDrive/Uber to benchmark the quote."
    },
    "driverCard": {
      "destinationFrench": "Quartier Semlalia (Faculté des Sciences)",
      "destinationArabic": "حي السملالية (كلية العلوم)",
      "destinationPhonetic": "Semlalia",
      "nearestGateFrench": "Av. Abdelkrim El Khattabi / Faculté des Sciences",
      "nearestGateArabic": "شارع عبد الكريم الخطابي / كلية العلوم",
      "meterPhraseFrench": "Quel est votre prix aller simple s’il vous plaît ?",
      "meterPhraseArabic": "بشحال التوصيلة عافاك؟",
      "landmarkTipFrench": "Juste au nord de Guéliz, près de l’hôpital / fac"
    },
    "privateTransferRecommendedWhen": "4+ passengers (petit taxis only hold 3), large suitcases, late-night trips, or deep resort pickups.",
    "categoryNotes": {
      "stays": "Full vehicle access on both ends makes door-to-door luggage transfers easy—use a private car or minivan if carrying 3+ big suitcases or travelling with 4+ guests.",
      "eats": "Going out for dinner after 20:00? Budget for the +50% legal night taxi rate (~115–175 MAD) and confirm your ride-app pickup pin on a lit main avenue.",
      "things-to-do": "For quad, camel, or golf activities in Palmeraie, confirm whether round-trip transport is included before booking a standalone ride.",
      "shops": "If carrying bulky shopping bags, use a direct petit taxi or ride app rather than switching buses with parcels."
    }
  },
  {
    "id": "marrakech:palmeraie->victor-hugo",
    "cityId": "marrakech",
    "fromNeighborhood": "Palmeraie",
    "toNeighborhood": "Victor Hugo",
    "bidirectional": true,
    "estimatedDistanceKm": 10.6,
    "summary": "About 10.6 km between Palmeraie and Victor Hugo (24–41 min by car). Negotiated taxis or ride apps run ~80–120 MAD by day (+50% after 20:00). Public buses only brush the outer Route de Fès edge.",
    "options": [
      {
        "id": "mk-pal-vh-taxi",
        "mode": "petit-taxi",
        "label": "Beige Petit Taxi (Meter or Agreed Outer Fare)",
        "recommended": false,
        "tag": "Direct Ride",
        "price": {
          "currency": "MAD",
          "min": 80,
          "max": 120,
          "unit": "per-ride",
          "meterExpected": false,
          "priceNote": "Palmeraie sits near/beyond the urban meter zone: expect 80–120 MAD agreed upfront by day. Confirm the price before getting in.",
          "nightSurchargeNote": "+50% legal night tariff after 20:00 (~120–180 MAD).",
          "nightSurchargePercent": 50,
          "nightMin": 120,
          "nightMax": 180,
          "fairPriceThresholdMad": 175
        },
        "durationMinutes": {
          "min": 24,
          "max": 41
        },
        "distanceKm": 10.6,
        "comfort": 4,
        "availability": "limited",
        "maxPassengers": 3,
        "luggageFit": "cabin",
        "recommendedForGroups": false,
        "info": "Door-to-door boulevard ride between Palmeraie and Victor Hugo. Max 3 passengers per petit taxi.",
        "pickupPoint": "Resort lobby gate / Circuit de la Palmeraie",
        "dropoffPoint": "Lycée Victor Hugo / Route de Targa"
      },
      {
        "id": "mk-pal-vh-app",
        "mode": "ride-app",
        "label": "Ride-Hailing App (inDrive / Roby / Uber)",
        "recommended": true,
        "tag": "Best Overall",
        "price": {
          "currency": "MAD",
          "min": 90,
          "max": 155,
          "unit": "per-ride",
          "meterExpected": false,
          "priceNote": "inDrive (cash bid) usually sits near 90–123 MAD; Roby adds a ~15 MAD dispatch fee on top of metered taxis; Uber uses licensed cars at higher upfront fares.",
          "nightSurchargeNote": "Late-night demand pushes app fares to ~115–210 MAD.",
          "nightSurchargePercent": 30,
          "nightMin": 115,
          "nightMax": 210,
          "fairPriceThresholdMad": 195
        },
        "durationMinutes": {
          "min": 24,
          "max": 47
        },
        "distanceKm": 10.6,
        "comfort": 4,
        "availability": "frequent",
        "maxPassengers": 4,
        "luggageFit": "cabin",
        "recommendedForGroups": false,
        "operatorsOrApps": [
          "inDrive",
          "Roby",
          "Uber"
        ],
        "info": "Very useful for return pickups when cruising street taxis are hard to find. Set your pin 1–2 blocks away from any official taxi rank.",
        "pickupPoint": "Resort lobby gate / Circuit de la Palmeraie",
        "dropoffPoint": "Lycée Victor Hugo / Route de Targa"
      },
      {
        "id": "mk-pal-vh-bus-edge",
        "mode": "city-bus",
        "label": "Marrakech Hafila Bus (Route de Fès Edge Only)",
        "tag": "Cheapest",
        "price": {
          "currency": "MAD",
          "min": 5,
          "max": 10,
          "unit": "per-person",
          "priceNote": "4–5 MAD per urban bus segment (cash/coins). Buses only serve the outer Route de Fès / Annakhil edges—not deep inside golf resorts or villas.",
          "nightSurchargeNote": "Daytime only for practical Palmeraie access; use a taxi or private car after dark.",
          "nightSurchargePercent": 0,
          "nightMin": 5,
          "nightMax": 10
        },
        "durationMinutes": {
          "min": 40,
          "max": 75
        },
        "distanceKm": 12.2,
        "comfort": 2,
        "availability": "daytime-only",
        "maxPassengers": 40,
        "luggageFit": "hand-bag",
        "recommendedForGroups": false,
        "operatorsOrApps": [
          "Marrakech Hafila (Supratours / ONCF)"
        ],
        "info": "Budget daytime option only; expect a walk or short taxi hop from the main highway edge to your actual villa or resort gate.",
        "pickupPoint": "Route de Fès / Palmeraie edge (limited service)",
        "dropoffPoint": "Lycée Victor Hugo / Route de Targa"
      },
      {
        "id": "mk-pal-vh-private",
        "mode": "private-transfer",
        "label": "Private Car / Minivan (Pre-Booked)",
        "tag": "With Luggage",
        "price": {
          "currency": "MAD",
          "min": 190,
          "max": 270,
          "unit": "per-car",
          "meterExpected": false,
          "priceNote": "Negotiated or pre-booked per car (covers 4–6 passengers and large suitcases). Especially practical when departing Palmeraie.",
          "nightSurchargeNote": "Slightly higher after 20:00 (~220–325 MAD).",
          "nightSurchargePercent": 15,
          "nightMin": 220,
          "nightMax": 325
        },
        "durationMinutes": {
          "min": 24,
          "max": 41
        },
        "distanceKm": 10.6,
        "comfort": 5,
        "availability": "book-ahead",
        "maxPassengers": 6,
        "luggageFit": "large-suitcases",
        "recommendedForGroups": true,
        "info": "Best choice for 4+ guests (petit taxis only hold 3), heavy suitcases, families, or guaranteed late-night return pickup.",
        "pickupPoint": "Resort lobby gate / Circuit de la Palmeraie",
        "dropoffPoint": "Lycée Victor Hugo / Route de Targa"
      }
    ],
    "guides": [
      {
        "stepNumber": 1,
        "title": "Leave from Resort lobby gate / Circuit de la Palmeraie",
        "description": "Step onto a main moving avenue near Resort lobby gate / Circuit de la Palmeraie—avoid standing directly next to parked taxi ranks if calling a ride app.",
        "landmarkOrStop": "Resort lobby gate / Circuit de la Palmeraie"
      },
      {
        "stepNumber": 2,
        "title": "Confirm Upfront Fare or Call App",
        "description": "Because Palmeraie lies near/past the urban meter perimeter, agree on 80–120 MAD by day (120–180 MAD after 20:00) before departing—or book inDrive / Roby / Uber."
      },
      {
        "stepNumber": 3,
        "title": "Arrive at Lycée Victor Hugo / Route de Targa",
        "description": "Keep small coins and 20 MAD notes ready—drivers often claim they cannot break 100 or 200 MAD bills.",
        "landmarkOrStop": "Lycée Victor Hugo / Route de Targa"
      }
    ],
    "advices": [
      {
        "id": "mk-pal-vh-meter",
        "type": "scam-alert",
        "title": "Watch Outer-Zone Flat-Rate Quotes",
        "message": "Resort-gate taxis often quote 150–250+ MAD for rides that should sit closer to 80–120 MAD by day. Check ride-app pricing or pre-book a return pickup."
      },
      {
        "id": "mk-pal-vh-night",
        "type": "night",
        "title": "Legal +50% Night Tariff After 20:00",
        "message": "Marrakech petit taxis switch to Tariff 2 (+50%) between 20:00 and 06:00, bringing this trip to roughly 120–180 MAD. Carry small bills for easy payment."
      },
      {
        "id": "mk-pal-vh-return",
        "type": "tip",
        "title": "Plan Your Return Pickup Early",
        "message": "Empty street taxis can be scarce deep inside Palmeraie. Save your driver’s WhatsApp number, use inDrive/Uber, or walk out to the main boulevard."
      }
    ],
    "taxiFareCheck": {
      "dayFairMinMad": 80,
      "dayFairMaxMad": 120,
      "nightFairMinMad": 120,
      "nightFairMaxMad": 180,
      "overchargeDayMad": 175,
      "overchargeNightMad": 265,
      "note": "Palmeraie rides are normally agreed upfront—check inDrive/Uber to benchmark the quote."
    },
    "driverCard": {
      "destinationFrench": "Quartier Victor Hugo (Lycée Victor Hugo)",
      "destinationArabic": "حي فيكتور هوجو (ثانوية فيكتور هوجو)",
      "destinationPhonetic": "Victor Hugo",
      "nearestGateFrench": "Lycée Victor Hugo / Route de Targa",
      "nearestGateArabic": "ثانوية فيكتور هوجو / طريق تاركة",
      "meterPhraseFrench": "Quel est votre prix aller simple s’il vous plaît ?",
      "meterPhraseArabic": "بشحال التوصيلة عافاك؟",
      "landmarkTipFrench": "À l’ouest de Guéliz sur la Route de Targa"
    },
    "privateTransferRecommendedWhen": "4+ passengers (petit taxis only hold 3), large suitcases, late-night trips, or deep resort pickups.",
    "categoryNotes": {
      "stays": "Full vehicle access on both ends makes door-to-door luggage transfers easy—use a private car or minivan if carrying 3+ big suitcases or travelling with 4+ guests.",
      "eats": "Going out for dinner after 20:00? Budget for the +50% legal night taxi rate (~120–180 MAD) and confirm your ride-app pickup pin on a lit main avenue.",
      "things-to-do": "For quad, camel, or golf activities in Palmeraie, confirm whether round-trip transport is included before booking a standalone ride.",
      "shops": "If carrying bulky shopping bags, use a direct petit taxi or ride app rather than switching buses with parcels."
    }
  },
  {
    "id": "marrakech:palmeraie->targa",
    "cityId": "marrakech",
    "fromNeighborhood": "Palmeraie",
    "toNeighborhood": "Targa",
    "bidirectional": true,
    "estimatedDistanceKm": 14.2,
    "summary": "About 14.2 km between Palmeraie and Targa (32–53 min by car). Negotiated taxis or ride apps run ~105–150 MAD by day (+50% after 20:00). Public buses only brush the outer Route de Fès edge.",
    "options": [
      {
        "id": "mk-pal-tar-taxi",
        "mode": "petit-taxi",
        "label": "Beige Petit Taxi (Meter or Agreed Outer Fare)",
        "recommended": false,
        "tag": "Direct Ride",
        "price": {
          "currency": "MAD",
          "min": 105,
          "max": 150,
          "unit": "per-ride",
          "meterExpected": false,
          "priceNote": "Palmeraie sits near/beyond the urban meter zone: expect 105–150 MAD agreed upfront by day. Confirm the price before getting in.",
          "nightSurchargeNote": "+50% legal night tariff after 20:00 (~160–225 MAD).",
          "nightSurchargePercent": 50,
          "nightMin": 160,
          "nightMax": 225,
          "fairPriceThresholdMad": 220
        },
        "durationMinutes": {
          "min": 32,
          "max": 53
        },
        "distanceKm": 14.2,
        "comfort": 4,
        "availability": "limited",
        "maxPassengers": 3,
        "luggageFit": "cabin",
        "recommendedForGroups": false,
        "info": "Door-to-door boulevard ride between Palmeraie and Targa. Max 3 passengers per petit taxi.",
        "pickupPoint": "Resort lobby gate / Circuit de la Palmeraie",
        "dropoffPoint": "Carrefour Targa / Entrée Targa"
      },
      {
        "id": "mk-pal-tar-app",
        "mode": "ride-app",
        "label": "Ride-Hailing App (inDrive / Roby / Uber)",
        "recommended": true,
        "tag": "Best Overall",
        "price": {
          "currency": "MAD",
          "min": 115,
          "max": 195,
          "unit": "per-ride",
          "meterExpected": false,
          "priceNote": "inDrive (cash bid) usually sits near 115–155 MAD; Roby adds a ~15 MAD dispatch fee on top of metered taxis; Uber uses licensed cars at higher upfront fares.",
          "nightSurchargeNote": "Late-night demand pushes app fares to ~150–265 MAD.",
          "nightSurchargePercent": 30,
          "nightMin": 150,
          "nightMax": 265,
          "fairPriceThresholdMad": 245
        },
        "durationMinutes": {
          "min": 32,
          "max": 59
        },
        "distanceKm": 14.2,
        "comfort": 4,
        "availability": "frequent",
        "maxPassengers": 4,
        "luggageFit": "cabin",
        "recommendedForGroups": false,
        "operatorsOrApps": [
          "inDrive",
          "Roby",
          "Uber"
        ],
        "info": "Very useful for return pickups when cruising street taxis are hard to find. Set your pin 1–2 blocks away from any official taxi rank.",
        "pickupPoint": "Resort lobby gate / Circuit de la Palmeraie",
        "dropoffPoint": "Carrefour Targa / Entrée Targa"
      },
      {
        "id": "mk-pal-tar-bus-edge",
        "mode": "city-bus",
        "label": "Marrakech Hafila Bus (Route de Fès Edge Only)",
        "tag": "Cheapest",
        "price": {
          "currency": "MAD",
          "min": 5,
          "max": 10,
          "unit": "per-person",
          "priceNote": "4–5 MAD per urban bus segment (cash/coins). Buses only serve the outer Route de Fès / Annakhil edges—not deep inside golf resorts or villas.",
          "nightSurchargeNote": "Daytime only for practical Palmeraie access; use a taxi or private car after dark.",
          "nightSurchargePercent": 0,
          "nightMin": 5,
          "nightMax": 10
        },
        "durationMinutes": {
          "min": 40,
          "max": 75
        },
        "distanceKm": 16.3,
        "comfort": 2,
        "availability": "daytime-only",
        "maxPassengers": 40,
        "luggageFit": "hand-bag",
        "recommendedForGroups": false,
        "operatorsOrApps": [
          "Marrakech Hafila (Supratours / ONCF)"
        ],
        "info": "Budget daytime option only; expect a walk or short taxi hop from the main highway edge to your actual villa or resort gate.",
        "pickupPoint": "Route de Fès / Palmeraie edge (limited service)",
        "dropoffPoint": "Entrée Targa / Carrefour Targa"
      },
      {
        "id": "mk-pal-tar-private",
        "mode": "private-transfer",
        "label": "Private Car / Minivan (Pre-Booked)",
        "tag": "With Luggage",
        "price": {
          "currency": "MAD",
          "min": 240,
          "max": 320,
          "unit": "per-car",
          "meterExpected": false,
          "priceNote": "Negotiated or pre-booked per car (covers 4–6 passengers and large suitcases). Especially practical when departing Palmeraie.",
          "nightSurchargeNote": "Slightly higher after 20:00 (~275–385 MAD).",
          "nightSurchargePercent": 15,
          "nightMin": 275,
          "nightMax": 385
        },
        "durationMinutes": {
          "min": 32,
          "max": 53
        },
        "distanceKm": 14.2,
        "comfort": 5,
        "availability": "book-ahead",
        "maxPassengers": 6,
        "luggageFit": "large-suitcases",
        "recommendedForGroups": true,
        "info": "Best choice for 4+ guests (petit taxis only hold 3), heavy suitcases, families, or guaranteed late-night return pickup.",
        "pickupPoint": "Resort lobby gate / Circuit de la Palmeraie",
        "dropoffPoint": "Carrefour Targa / Entrée Targa"
      }
    ],
    "guides": [
      {
        "stepNumber": 1,
        "title": "Leave from Resort lobby gate / Circuit de la Palmeraie",
        "description": "Step onto a main moving avenue near Resort lobby gate / Circuit de la Palmeraie—avoid standing directly next to parked taxi ranks if calling a ride app.",
        "landmarkOrStop": "Resort lobby gate / Circuit de la Palmeraie"
      },
      {
        "stepNumber": 2,
        "title": "Confirm Upfront Fare or Call App",
        "description": "Because Palmeraie lies near/past the urban meter perimeter, agree on 105–150 MAD by day (160–225 MAD after 20:00) before departing—or book inDrive / Roby / Uber."
      },
      {
        "stepNumber": 3,
        "title": "Arrive at Carrefour Targa / Entrée Targa",
        "description": "Keep small coins and 20 MAD notes ready—drivers often claim they cannot break 100 or 200 MAD bills.",
        "landmarkOrStop": "Carrefour Targa / Entrée Targa"
      }
    ],
    "advices": [
      {
        "id": "mk-pal-tar-meter",
        "type": "scam-alert",
        "title": "Watch Outer-Zone Flat-Rate Quotes",
        "message": "Resort-gate taxis often quote 150–250+ MAD for rides that should sit closer to 105–150 MAD by day. Check ride-app pricing or pre-book a return pickup."
      },
      {
        "id": "mk-pal-tar-night",
        "type": "night",
        "title": "Legal +50% Night Tariff After 20:00",
        "message": "Marrakech petit taxis switch to Tariff 2 (+50%) between 20:00 and 06:00, bringing this trip to roughly 160–225 MAD. Carry small bills for easy payment."
      },
      {
        "id": "mk-pal-tar-return",
        "type": "tip",
        "title": "Plan Your Return Pickup Early",
        "message": "Empty street taxis can be scarce deep inside Palmeraie and Targa. Save your driver’s WhatsApp number, use inDrive/Uber, or walk out to the main boulevard."
      }
    ],
    "taxiFareCheck": {
      "dayFairMinMad": 105,
      "dayFairMaxMad": 150,
      "nightFairMinMad": 160,
      "nightFairMaxMad": 225,
      "overchargeDayMad": 220,
      "overchargeNightMad": 325,
      "note": "Palmeraie rides are normally agreed upfront—check inDrive/Uber to benchmark the quote."
    },
    "driverCard": {
      "destinationFrench": "Targa (Carrefour Targa / Route de Targa)",
      "destinationArabic": "تاركة (كارفور تاركة / طريق تاركة)",
      "destinationPhonetic": "Targa",
      "nearestGateFrench": "Carrefour Targa / Warda Targa",
      "nearestGateArabic": "كارفور تاركة / وردة تاركة",
      "meterPhraseFrench": "Quel est votre prix aller simple s’il vous plaît ?",
      "meterPhraseArabic": "بشحال التوصيلة عافاك؟",
      "landmarkTipFrench": "Préciser Carrefour Targa ou le nom de la résidence"
    },
    "privateTransferRecommendedWhen": "4+ passengers (petit taxis only hold 3), large suitcases, late-night trips, or deep resort pickups.",
    "categoryNotes": {
      "stays": "Full vehicle access on both ends makes door-to-door luggage transfers easy—use a private car or minivan if carrying 3+ big suitcases or travelling with 4+ guests.",
      "eats": "Going out for dinner after 20:00? Budget for the +50% legal night taxi rate (~160–225 MAD) and confirm your ride-app pickup pin on a lit main avenue.",
      "things-to-do": "For quad, camel, or golf activities in Palmeraie, confirm whether round-trip transport is included before booking a standalone ride.",
      "shops": "If carrying bulky shopping bags, use a direct petit taxi or ride app rather than switching buses with parcels."
    }
  },
  {
    "id": "marrakech:palmeraie->sidi-youssef-ben-ali",
    "cityId": "marrakech",
    "fromNeighborhood": "Palmeraie",
    "toNeighborhood": "Sidi Youssef Ben Ali",
    "bidirectional": true,
    "estimatedDistanceKm": 9.5,
    "summary": "About 9.5 km between Palmeraie and Sidi Youssef Ben Ali (22–37 min by car). Negotiated taxis or ride apps run ~75–115 MAD by day (+50% after 20:00). Public buses (Line 7) only brush the outer Route de Fès / Annakhil edge (4–5 MAD).",
    "options": [
      {
        "id": "mk-pal-syba-taxi",
        "mode": "petit-taxi",
        "label": "Beige Petit Taxi (Meter or Agreed Outer Fare)",
        "recommended": false,
        "tag": "Direct Ride",
        "price": {
          "currency": "MAD",
          "min": 75,
          "max": 115,
          "unit": "per-ride",
          "meterExpected": false,
          "priceNote": "Palmeraie sits near/beyond the urban meter zone: expect 75–115 MAD agreed upfront by day. Confirm the price before getting in.",
          "nightSurchargeNote": "+50% legal night tariff after 20:00 (~115–175 MAD).",
          "nightSurchargePercent": 50,
          "nightMin": 115,
          "nightMax": 175,
          "fairPriceThresholdMad": 170
        },
        "durationMinutes": {
          "min": 22,
          "max": 37
        },
        "distanceKm": 9.5,
        "comfort": 4,
        "availability": "limited",
        "maxPassengers": 3,
        "luggageFit": "cabin",
        "recommendedForGroups": false,
        "info": "Door-to-door boulevard ride between Palmeraie and Sidi Youssef Ben Ali. Max 3 passengers per petit taxi.",
        "pickupPoint": "Resort lobby gate / Circuit de la Palmeraie",
        "dropoffPoint": "Avenue Al Moussalla / Bab Aghmat / Marché SYBA"
      },
      {
        "id": "mk-pal-syba-app",
        "mode": "ride-app",
        "label": "Ride-Hailing App (inDrive / Roby / Uber)",
        "recommended": true,
        "tag": "Best Overall",
        "price": {
          "currency": "MAD",
          "min": 85,
          "max": 150,
          "unit": "per-ride",
          "meterExpected": false,
          "priceNote": "inDrive (cash bid) usually sits near 85–118 MAD; Roby adds a ~15 MAD dispatch fee on top of metered taxis; Uber uses licensed cars at higher upfront fares.",
          "nightSurchargeNote": "Late-night demand pushes app fares to ~110–205 MAD.",
          "nightSurchargePercent": 30,
          "nightMin": 110,
          "nightMax": 205,
          "fairPriceThresholdMad": 190
        },
        "durationMinutes": {
          "min": 22,
          "max": 43
        },
        "distanceKm": 9.5,
        "comfort": 4,
        "availability": "frequent",
        "maxPassengers": 4,
        "luggageFit": "cabin",
        "recommendedForGroups": false,
        "operatorsOrApps": [
          "inDrive",
          "Roby",
          "Uber"
        ],
        "info": "Very useful for return pickups when cruising street taxis are hard to find. Set your pin 1–2 blocks away from any official taxi rank.",
        "pickupPoint": "Resort lobby gate / Circuit de la Palmeraie",
        "dropoffPoint": "Avenue Al Moussalla / Bab Aghmat / Marché SYBA"
      },
      {
        "id": "mk-pal-syba-bus-edge",
        "mode": "city-bus",
        "label": "Marrakech Hafila Bus (Route de Fès Edge Only)",
        "tag": "Cheapest",
        "price": {
          "currency": "MAD",
          "min": 5,
          "max": 10,
          "unit": "per-person",
          "priceNote": "4–5 MAD per urban bus segment (cash/coins). Buses only serve the outer Route de Fès / Annakhil edges—not deep inside golf resorts or villas.",
          "nightSurchargeNote": "Daytime only for practical Palmeraie access; use a taxi or private car after dark.",
          "nightSurchargePercent": 0,
          "nightMin": 5,
          "nightMax": 10
        },
        "durationMinutes": {
          "min": 40,
          "max": 75
        },
        "distanceKm": 10.9,
        "comfort": 2,
        "availability": "daytime-only",
        "maxPassengers": 40,
        "luggageFit": "hand-bag",
        "recommendedForGroups": false,
        "operatorsOrApps": [
          "Marrakech Hafila (Supratours / ONCF)"
        ],
        "info": "Budget daytime option only; expect a walk or short taxi hop from the main highway edge to your actual villa or resort gate.",
        "pickupPoint": "Route de Fès / Palmeraie edge (limited service)",
        "dropoffPoint": "Bab Aghmat / Marché SYBA"
      },
      {
        "id": "mk-pal-syba-private",
        "mode": "private-transfer",
        "label": "Private Car / Minivan (Pre-Booked)",
        "tag": "With Luggage",
        "price": {
          "currency": "MAD",
          "min": 185,
          "max": 265,
          "unit": "per-car",
          "meterExpected": false,
          "priceNote": "Negotiated or pre-booked per car (covers 4–6 passengers and large suitcases). Especially practical when departing Palmeraie.",
          "nightSurchargeNote": "Slightly higher after 20:00 (~215–320 MAD).",
          "nightSurchargePercent": 15,
          "nightMin": 215,
          "nightMax": 320
        },
        "durationMinutes": {
          "min": 22,
          "max": 37
        },
        "distanceKm": 9.5,
        "comfort": 5,
        "availability": "book-ahead",
        "maxPassengers": 6,
        "luggageFit": "large-suitcases",
        "recommendedForGroups": true,
        "info": "Best choice for 4+ guests (petit taxis only hold 3), heavy suitcases, families, or guaranteed late-night return pickup.",
        "pickupPoint": "Resort lobby gate / Circuit de la Palmeraie",
        "dropoffPoint": "Avenue Al Moussalla / Bab Aghmat / Marché SYBA"
      }
    ],
    "guides": [
      {
        "stepNumber": 1,
        "title": "Leave from Resort lobby gate / Circuit de la Palmeraie",
        "description": "Step onto a main moving avenue near Resort lobby gate / Circuit de la Palmeraie—avoid standing directly next to parked taxi ranks if calling a ride app.",
        "landmarkOrStop": "Resort lobby gate / Circuit de la Palmeraie"
      },
      {
        "stepNumber": 2,
        "title": "Confirm Upfront Fare or Call App",
        "description": "Because Palmeraie lies near/past the urban meter perimeter, agree on 75–115 MAD by day (115–175 MAD after 20:00) before departing—or book inDrive / Roby / Uber."
      },
      {
        "stepNumber": 3,
        "title": "Arrive at Avenue Al Moussalla / Bab Aghmat / Marché SYBA",
        "description": "Keep small coins and 20 MAD notes ready—drivers often claim they cannot break 100 or 200 MAD bills.",
        "landmarkOrStop": "Avenue Al Moussalla / Bab Aghmat / Marché SYBA"
      }
    ],
    "advices": [
      {
        "id": "mk-pal-syba-meter",
        "type": "scam-alert",
        "title": "Watch Outer-Zone Flat-Rate Quotes",
        "message": "Resort-gate taxis often quote 150–250+ MAD for rides that should sit closer to 75–115 MAD by day. Check ride-app pricing or pre-book a return pickup."
      },
      {
        "id": "mk-pal-syba-night",
        "type": "night",
        "title": "Legal +50% Night Tariff After 20:00",
        "message": "Marrakech petit taxis switch to Tariff 2 (+50%) between 20:00 and 06:00, bringing this trip to roughly 115–175 MAD. Carry small bills for easy payment."
      },
      {
        "id": "mk-pal-syba-return",
        "type": "tip",
        "title": "Plan Your Return Pickup Early",
        "message": "Empty street taxis can be scarce deep inside Palmeraie. Save your driver’s WhatsApp number, use inDrive/Uber, or walk out to the main boulevard."
      }
    ],
    "taxiFareCheck": {
      "dayFairMinMad": 75,
      "dayFairMaxMad": 115,
      "nightFairMinMad": 115,
      "nightFairMaxMad": 175,
      "overchargeDayMad": 170,
      "overchargeNightMad": 255,
      "note": "Palmeraie rides are normally agreed upfront—check inDrive/Uber to benchmark the quote."
    },
    "driverCard": {
      "destinationFrench": "Sidi Youssef Ben Ali / SYBA (Bab Aghmat)",
      "destinationArabic": "سيدي يوسف بن علي (باب أغمات)",
      "destinationPhonetic": "Sidi Youssef Ben Ali",
      "nearestGateFrench": "Bab Aghmat / Av. Al Moussalla",
      "nearestGateArabic": "باب أغمات / شارع المصلى",
      "meterPhraseFrench": "Quel est votre prix aller simple s’il vous plaît ?",
      "meterPhraseArabic": "بشحال التوصيلة عافاك؟",
      "landmarkTipFrench": "Juste après Bab Aghmat, de l’autre côté d’Oued Issil"
    },
    "privateTransferRecommendedWhen": "4+ passengers (petit taxis only hold 3), large suitcases, late-night trips, or deep resort pickups.",
    "categoryNotes": {
      "stays": "Full vehicle access on both ends makes door-to-door luggage transfers easy—use a private car or minivan if carrying 3+ big suitcases or travelling with 4+ guests.",
      "eats": "Going out for dinner after 20:00? Budget for the +50% legal night taxi rate (~115–175 MAD) and confirm your ride-app pickup pin on a lit main avenue.",
      "things-to-do": "For quad, camel, or golf activities in Palmeraie, confirm whether round-trip transport is included before booking a standalone ride.",
      "shops": "Shoppers heading light can use Marrakech Hafila Line 7 for 4–5 MAD, or grab a beige taxi back with bags."
    }
  },
  {
    "id": "marrakech:palmeraie->bab-aylen",
    "cityId": "marrakech",
    "fromNeighborhood": "Palmeraie",
    "toNeighborhood": "Bab Aylen",
    "bidirectional": true,
    "estimatedDistanceKm": 7.4,
    "summary": "About 7.4 km between Palmeraie and Bab Aylen (20–33 min by car). Negotiated taxis or ride apps run ~60–95 MAD by day (+50% after 20:00). Public buses (Line 2) only brush the outer Route de Fès / Annakhil edge (4–5 MAD).",
    "options": [
      {
        "id": "mk-pal-ba-taxi",
        "mode": "petit-taxi",
        "label": "Beige Petit Taxi (Meter or Agreed Outer Fare)",
        "recommended": false,
        "tag": "Direct Ride",
        "price": {
          "currency": "MAD",
          "min": 60,
          "max": 95,
          "unit": "per-ride",
          "meterExpected": false,
          "priceNote": "Palmeraie sits near/beyond the urban meter zone: expect 60–95 MAD agreed upfront by day. Confirm the price before getting in.",
          "nightSurchargeNote": "+50% legal night tariff after 20:00 (~90–145 MAD).",
          "nightSurchargePercent": 50,
          "nightMin": 90,
          "nightMax": 145,
          "fairPriceThresholdMad": 145
        },
        "durationMinutes": {
          "min": 20,
          "max": 33
        },
        "distanceKm": 7.4,
        "comfort": 4,
        "availability": "limited",
        "maxPassengers": 3,
        "luggageFit": "cabin",
        "recommendedForGroups": false,
        "info": "Direct car ride between Resort lobby gate / Circuit de la Palmeraie and Porte Bab Aylen / Triq Bab Aylen. allow 2–6 min on foot from the drivable end of Triq Bab Aylen into eastern riads",
        "pickupPoint": "Resort lobby gate / Circuit de la Palmeraie",
        "dropoffPoint": "Porte Bab Aylen / Triq Bab Aylen"
      },
      {
        "id": "mk-pal-ba-app",
        "mode": "ride-app",
        "label": "Ride-Hailing App (inDrive / Roby / Uber)",
        "recommended": true,
        "tag": "Best Overall",
        "price": {
          "currency": "MAD",
          "min": 65,
          "max": 125,
          "unit": "per-ride",
          "meterExpected": false,
          "priceNote": "inDrive (cash bid) usually sits near 65–95 MAD; Roby adds a ~15 MAD dispatch fee on top of metered taxis; Uber uses licensed cars at higher upfront fares.",
          "nightSurchargeNote": "Late-night demand pushes app fares to ~85–170 MAD.",
          "nightSurchargePercent": 30,
          "nightMin": 85,
          "nightMax": 170,
          "fairPriceThresholdMad": 155
        },
        "durationMinutes": {
          "min": 20,
          "max": 39
        },
        "distanceKm": 7.4,
        "comfort": 4,
        "availability": "frequent",
        "maxPassengers": 4,
        "luggageFit": "cabin",
        "recommendedForGroups": false,
        "operatorsOrApps": [
          "inDrive",
          "Roby",
          "Uber"
        ],
        "info": "Very useful for return pickups when cruising street taxis are hard to find. Set your pin 1–2 blocks away from any official taxi rank.",
        "pickupPoint": "Resort lobby gate / Circuit de la Palmeraie",
        "dropoffPoint": "Porte Bab Aylen / Triq Bab Aylen"
      },
      {
        "id": "mk-pal-ba-bus-edge",
        "mode": "city-bus",
        "label": "Marrakech Hafila Bus (Route de Fès Edge Only)",
        "tag": "Cheapest",
        "price": {
          "currency": "MAD",
          "min": 5,
          "max": 10,
          "unit": "per-person",
          "priceNote": "4–5 MAD per urban bus segment (cash/coins). Buses only serve the outer Route de Fès / Annakhil edges—not deep inside golf resorts or villas.",
          "nightSurchargeNote": "Daytime only for practical Palmeraie access; use a taxi or private car after dark.",
          "nightSurchargePercent": 0,
          "nightMin": 5,
          "nightMax": 10
        },
        "durationMinutes": {
          "min": 40,
          "max": 75
        },
        "distanceKm": 8.5,
        "comfort": 2,
        "availability": "daytime-only",
        "maxPassengers": 40,
        "luggageFit": "hand-bag",
        "recommendedForGroups": false,
        "operatorsOrApps": [
          "Marrakech Hafila (Supratours / ONCF)"
        ],
        "info": "Budget daytime option only; expect a walk or short taxi hop from the main highway edge to your actual villa or resort gate.",
        "pickupPoint": "Route de Fès / Palmeraie edge (limited service)",
        "dropoffPoint": "Porte Bab Aylen"
      },
      {
        "id": "mk-pal-ba-private",
        "mode": "private-transfer",
        "label": "Private Car / Minivan (Pre-Booked)",
        "tag": "With Luggage",
        "price": {
          "currency": "MAD",
          "min": 150,
          "max": 240,
          "unit": "per-car",
          "meterExpected": false,
          "priceNote": "Negotiated or pre-booked per car (covers 4–6 passengers and large suitcases). Especially practical when departing Palmeraie.",
          "nightSurchargeNote": "Slightly higher after 20:00 (~175–290 MAD).",
          "nightSurchargePercent": 15,
          "nightMin": 175,
          "nightMax": 290
        },
        "durationMinutes": {
          "min": 20,
          "max": 33
        },
        "distanceKm": 7.4,
        "comfort": 5,
        "availability": "book-ahead",
        "maxPassengers": 6,
        "luggageFit": "large-suitcases",
        "recommendedForGroups": true,
        "info": "Best choice for 4+ guests (petit taxis only hold 3), heavy suitcases, families, or guaranteed late-night return pickup.",
        "pickupPoint": "Resort lobby gate / Circuit de la Palmeraie",
        "dropoffPoint": "Porte Bab Aylen / Triq Bab Aylen"
      }
    ],
    "guides": [
      {
        "stepNumber": 1,
        "title": "Leave from Resort lobby gate / Circuit de la Palmeraie",
        "description": "Step onto a main moving avenue near Resort lobby gate / Circuit de la Palmeraie—avoid standing directly next to parked taxi ranks if calling a ride app.",
        "landmarkOrStop": "Resort lobby gate / Circuit de la Palmeraie"
      },
      {
        "stepNumber": 2,
        "title": "Confirm Upfront Fare or Call App",
        "description": "Because Palmeraie lies near/past the urban meter perimeter, agree on 60–95 MAD by day (90–145 MAD after 20:00) before departing—or book inDrive / Roby / Uber."
      },
      {
        "stepNumber": 3,
        "title": "Arrive at Porte Bab Aylen / Triq Bab Aylen",
        "description": "Have the driver stop at Porte Bab Aylen / Triq Bab Aylen (allow 2–6 min on foot from the drivable end of Triq Bab Aylen into eastern riads).",
        "landmarkOrStop": "Porte Bab Aylen / Triq Bab Aylen"
      }
    ],
    "advices": [
      {
        "id": "mk-pal-ba-meter",
        "type": "scam-alert",
        "title": "Watch Outer-Zone Flat-Rate Quotes",
        "message": "Resort-gate taxis often quote 150–250+ MAD for rides that should sit closer to 60–95 MAD by day. Check ride-app pricing or pre-book a return pickup."
      },
      {
        "id": "mk-pal-ba-night",
        "type": "night",
        "title": "Legal +50% Night Tariff After 20:00",
        "message": "Marrakech petit taxis switch to Tariff 2 (+50%) between 20:00 and 06:00, bringing this trip to roughly 90–145 MAD. Carry small bills for easy payment."
      },
      {
        "id": "mk-pal-ba-return",
        "type": "tip",
        "title": "Plan Your Return Pickup Early",
        "message": "Empty street taxis can be scarce deep inside Palmeraie. Save your driver’s WhatsApp number, use inDrive/Uber, or walk out to the main boulevard."
      }
    ],
    "taxiFareCheck": {
      "dayFairMinMad": 60,
      "dayFairMaxMad": 95,
      "nightFairMinMad": 90,
      "nightFairMaxMad": 145,
      "overchargeDayMad": 145,
      "overchargeNightMad": 215,
      "note": "Palmeraie rides are normally agreed upfront—check inDrive/Uber to benchmark the quote."
    },
    "driverCard": {
      "destinationFrench": "Bab Aylen (Porte Bab Aylen)",
      "destinationArabic": "باب أيلان (مدخل باب أيلان)",
      "destinationPhonetic": "Bab Aylen",
      "nearestGateFrench": "Porte Bab Aylen / Triq Bab Aylen",
      "nearestGateArabic": "باب أيلان / طريق باب أيلان",
      "meterPhraseFrench": "Quel est votre prix aller simple s’il vous plaît ?",
      "meterPhraseArabic": "بشحال التوصيلة عافاك؟",
      "landmarkTipFrench": "Porte est de la Médina, côté Ben Saleh"
    },
    "privateTransferRecommendedWhen": "4+ passengers (petit taxis only hold 3), large suitcases, late-night trips, or deep resort pickups.",
    "categoryNotes": {
      "stays": "For hotel or riad moves with rolling suitcases, use a taxi/private car between Resort lobby gate / Circuit de la Palmeraie and Porte Bab Aylen / Triq Bab Aylen and arrange a handcart porter (20–30 MAD) on the Medina side if needed.",
      "eats": "Going out for dinner after 20:00? Budget for the +50% legal night taxi rate (~90–145 MAD) and confirm your ride-app pickup pin on a lit main avenue.",
      "things-to-do": "For quad, camel, or golf activities in Palmeraie, confirm whether round-trip transport is included before booking a standalone ride.",
      "shops": "Shoppers heading light can use Marrakech Hafila Line 2 for 4–5 MAD, or grab a beige taxi back with bags."
    }
  },
  {
    "id": "marrakech:palmeraie->daoudiate",
    "cityId": "marrakech",
    "fromNeighborhood": "Palmeraie",
    "toNeighborhood": "Daoudiate",
    "bidirectional": true,
    "estimatedDistanceKm": 7.6,
    "summary": "About 7.6 km between Palmeraie and Daoudiate (18–31 min by car). Negotiated taxis or ride apps run ~65–95 MAD by day (+50% after 20:00). Public buses (Line 2) only brush the outer Route de Fès / Annakhil edge (4–5 MAD).",
    "options": [
      {
        "id": "mk-pal-dao-taxi",
        "mode": "petit-taxi",
        "label": "Beige Petit Taxi (Meter or Agreed Outer Fare)",
        "recommended": false,
        "tag": "Direct Ride",
        "price": {
          "currency": "MAD",
          "min": 65,
          "max": 95,
          "unit": "per-ride",
          "meterExpected": false,
          "priceNote": "Palmeraie sits near/beyond the urban meter zone: expect 65–95 MAD agreed upfront by day. Confirm the price before getting in.",
          "nightSurchargeNote": "+50% legal night tariff after 20:00 (~100–145 MAD).",
          "nightSurchargePercent": 50,
          "nightMin": 100,
          "nightMax": 145,
          "fairPriceThresholdMad": 145
        },
        "durationMinutes": {
          "min": 18,
          "max": 31
        },
        "distanceKm": 7.6,
        "comfort": 4,
        "availability": "limited",
        "maxPassengers": 3,
        "luggageFit": "cabin",
        "recommendedForGroups": false,
        "info": "Door-to-door boulevard ride between Palmeraie and Daoudiate. Max 3 passengers per petit taxi.",
        "pickupPoint": "Resort lobby gate / Circuit de la Palmeraie",
        "dropoffPoint": "Avenue Allal El Fassi / Piscine Municipale / Takadoum"
      },
      {
        "id": "mk-pal-dao-app",
        "mode": "ride-app",
        "label": "Ride-Hailing App (inDrive / Roby / Uber)",
        "recommended": true,
        "tag": "Best Overall",
        "price": {
          "currency": "MAD",
          "min": 70,
          "max": 125,
          "unit": "per-ride",
          "meterExpected": false,
          "priceNote": "inDrive (cash bid) usually sits near 70–98 MAD; Roby adds a ~15 MAD dispatch fee on top of metered taxis; Uber uses licensed cars at higher upfront fares.",
          "nightSurchargeNote": "Late-night demand pushes app fares to ~90–170 MAD.",
          "nightSurchargePercent": 30,
          "nightMin": 90,
          "nightMax": 170,
          "fairPriceThresholdMad": 155
        },
        "durationMinutes": {
          "min": 18,
          "max": 37
        },
        "distanceKm": 7.6,
        "comfort": 4,
        "availability": "frequent",
        "maxPassengers": 4,
        "luggageFit": "cabin",
        "recommendedForGroups": false,
        "operatorsOrApps": [
          "inDrive",
          "Roby",
          "Uber"
        ],
        "info": "Very useful for return pickups when cruising street taxis are hard to find. Set your pin 1–2 blocks away from any official taxi rank.",
        "pickupPoint": "Resort lobby gate / Circuit de la Palmeraie",
        "dropoffPoint": "Avenue Allal El Fassi / Piscine Municipale / Takadoum"
      },
      {
        "id": "mk-pal-dao-bus-edge",
        "mode": "city-bus",
        "label": "Marrakech Hafila Bus (Route de Fès Edge Only)",
        "tag": "Cheapest",
        "price": {
          "currency": "MAD",
          "min": 5,
          "max": 10,
          "unit": "per-person",
          "priceNote": "4–5 MAD per urban bus segment (cash/coins). Buses only serve the outer Route de Fès / Annakhil edges—not deep inside golf resorts or villas.",
          "nightSurchargeNote": "Daytime only for practical Palmeraie access; use a taxi or private car after dark.",
          "nightSurchargePercent": 0,
          "nightMin": 5,
          "nightMax": 10
        },
        "durationMinutes": {
          "min": 40,
          "max": 75
        },
        "distanceKm": 8.7,
        "comfort": 2,
        "availability": "daytime-only",
        "maxPassengers": 40,
        "luggageFit": "hand-bag",
        "recommendedForGroups": false,
        "operatorsOrApps": [
          "Marrakech Hafila (Supratours / ONCF)"
        ],
        "info": "Budget daytime option only; expect a walk or short taxi hop from the main highway edge to your actual villa or resort gate.",
        "pickupPoint": "Route de Fès / Palmeraie edge (limited service)",
        "dropoffPoint": "Takadoum / Avenue Allal El Fassi"
      },
      {
        "id": "mk-pal-dao-private",
        "mode": "private-transfer",
        "label": "Private Car / Minivan (Pre-Booked)",
        "tag": "With Luggage",
        "price": {
          "currency": "MAD",
          "min": 150,
          "max": 240,
          "unit": "per-car",
          "meterExpected": false,
          "priceNote": "Negotiated or pre-booked per car (covers 4–6 passengers and large suitcases). Especially practical when departing Palmeraie.",
          "nightSurchargeNote": "Slightly higher after 20:00 (~175–290 MAD).",
          "nightSurchargePercent": 15,
          "nightMin": 175,
          "nightMax": 290
        },
        "durationMinutes": {
          "min": 18,
          "max": 31
        },
        "distanceKm": 7.6,
        "comfort": 5,
        "availability": "book-ahead",
        "maxPassengers": 6,
        "luggageFit": "large-suitcases",
        "recommendedForGroups": true,
        "info": "Best choice for 4+ guests (petit taxis only hold 3), heavy suitcases, families, or guaranteed late-night return pickup.",
        "pickupPoint": "Resort lobby gate / Circuit de la Palmeraie",
        "dropoffPoint": "Avenue Allal El Fassi / Piscine Municipale / Takadoum"
      }
    ],
    "guides": [
      {
        "stepNumber": 1,
        "title": "Leave from Resort lobby gate / Circuit de la Palmeraie",
        "description": "Step onto a main moving avenue near Resort lobby gate / Circuit de la Palmeraie—avoid standing directly next to parked taxi ranks if calling a ride app.",
        "landmarkOrStop": "Resort lobby gate / Circuit de la Palmeraie"
      },
      {
        "stepNumber": 2,
        "title": "Confirm Upfront Fare or Call App",
        "description": "Because Palmeraie lies near/past the urban meter perimeter, agree on 65–95 MAD by day (100–145 MAD after 20:00) before departing—or book inDrive / Roby / Uber."
      },
      {
        "stepNumber": 3,
        "title": "Arrive at Avenue Allal El Fassi / Piscine Municipale / Takadoum",
        "description": "Keep small coins and 20 MAD notes ready—drivers often claim they cannot break 100 or 200 MAD bills.",
        "landmarkOrStop": "Avenue Allal El Fassi / Piscine Municipale / Takadoum"
      }
    ],
    "advices": [
      {
        "id": "mk-pal-dao-meter",
        "type": "scam-alert",
        "title": "Watch Outer-Zone Flat-Rate Quotes",
        "message": "Resort-gate taxis often quote 150–250+ MAD for rides that should sit closer to 65–95 MAD by day. Check ride-app pricing or pre-book a return pickup."
      },
      {
        "id": "mk-pal-dao-night",
        "type": "night",
        "title": "Legal +50% Night Tariff After 20:00",
        "message": "Marrakech petit taxis switch to Tariff 2 (+50%) between 20:00 and 06:00, bringing this trip to roughly 100–145 MAD. Carry small bills for easy payment."
      },
      {
        "id": "mk-pal-dao-return",
        "type": "tip",
        "title": "Plan Your Return Pickup Early",
        "message": "Empty street taxis can be scarce deep inside Palmeraie. Save your driver’s WhatsApp number, use inDrive/Uber, or walk out to the main boulevard."
      }
    ],
    "taxiFareCheck": {
      "dayFairMinMad": 65,
      "dayFairMaxMad": 95,
      "nightFairMinMad": 100,
      "nightFairMaxMad": 145,
      "overchargeDayMad": 145,
      "overchargeNightMad": 215,
      "note": "Palmeraie rides are normally agreed upfront—check inDrive/Uber to benchmark the quote."
    },
    "driverCard": {
      "destinationFrench": "Daoudiate (Av. Allal El Fassi / Takadoum)",
      "destinationArabic": "الداوديات (شارع علال الفاسي / التقدم)",
      "destinationPhonetic": "Daoudiate",
      "nearestGateFrench": "Piscine Municipale / Av. Allal El Fassi",
      "nearestGateArabic": "المسبح البلدي / شارع علال الفاسي",
      "meterPhraseFrench": "Quel est votre prix aller simple s’il vous plaît ?",
      "meterPhraseArabic": "بشحال التوصيلة عافاك؟",
      "landmarkTipFrench": "Sur l’avenue Allal El Fassi, quartier Daoudiate"
    },
    "privateTransferRecommendedWhen": "4+ passengers (petit taxis only hold 3), large suitcases, late-night trips, or deep resort pickups.",
    "categoryNotes": {
      "stays": "Full vehicle access on both ends makes door-to-door luggage transfers easy—use a private car or minivan if carrying 3+ big suitcases or travelling with 4+ guests.",
      "eats": "Going out for dinner after 20:00? Budget for the +50% legal night taxi rate (~100–145 MAD) and confirm your ride-app pickup pin on a lit main avenue.",
      "things-to-do": "For quad, camel, or golf activities in Palmeraie, confirm whether round-trip transport is included before booking a standalone ride.",
      "shops": "Shoppers heading light can use Marrakech Hafila Line 2 for 4–5 MAD, or grab a beige taxi back with bags."
    }
  },
  {
    "id": "marrakech:palmeraie->mabrouka",
    "cityId": "marrakech",
    "fromNeighborhood": "Palmeraie",
    "toNeighborhood": "Mabrouka",
    "bidirectional": true,
    "estimatedDistanceKm": 10.4,
    "summary": "About 10.4 km between Palmeraie and Mabrouka (24–40 min by car). Negotiated taxis or ride apps run ~80–120 MAD by day (+50% after 20:00). Public buses only brush the outer Route de Fès edge.",
    "options": [
      {
        "id": "mk-pal-mab-taxi",
        "mode": "petit-taxi",
        "label": "Beige Petit Taxi (Meter or Agreed Outer Fare)",
        "recommended": false,
        "tag": "Direct Ride",
        "price": {
          "currency": "MAD",
          "min": 80,
          "max": 120,
          "unit": "per-ride",
          "meterExpected": false,
          "priceNote": "Palmeraie sits near/beyond the urban meter zone: expect 80–120 MAD agreed upfront by day. Confirm the price before getting in.",
          "nightSurchargeNote": "+50% legal night tariff after 20:00 (~120–180 MAD).",
          "nightSurchargePercent": 50,
          "nightMin": 120,
          "nightMax": 180,
          "fairPriceThresholdMad": 175
        },
        "durationMinutes": {
          "min": 24,
          "max": 40
        },
        "distanceKm": 10.4,
        "comfort": 4,
        "availability": "limited",
        "maxPassengers": 3,
        "luggageFit": "cabin",
        "recommendedForGroups": false,
        "info": "Door-to-door boulevard ride between Palmeraie and Mabrouka. Max 3 passengers per petit taxi.",
        "pickupPoint": "Resort lobby gate / Circuit de la Palmeraie",
        "dropoffPoint": "Hay Mabrouka / Route de Safi (near Sidi Ghanem)"
      },
      {
        "id": "mk-pal-mab-app",
        "mode": "ride-app",
        "label": "Ride-Hailing App (inDrive / Roby / Uber)",
        "recommended": true,
        "tag": "Best Overall",
        "price": {
          "currency": "MAD",
          "min": 90,
          "max": 155,
          "unit": "per-ride",
          "meterExpected": false,
          "priceNote": "inDrive (cash bid) usually sits near 90–123 MAD; Roby adds a ~15 MAD dispatch fee on top of metered taxis; Uber uses licensed cars at higher upfront fares.",
          "nightSurchargeNote": "Late-night demand pushes app fares to ~115–210 MAD.",
          "nightSurchargePercent": 30,
          "nightMin": 115,
          "nightMax": 210,
          "fairPriceThresholdMad": 195
        },
        "durationMinutes": {
          "min": 24,
          "max": 46
        },
        "distanceKm": 10.4,
        "comfort": 4,
        "availability": "frequent",
        "maxPassengers": 4,
        "luggageFit": "cabin",
        "recommendedForGroups": false,
        "operatorsOrApps": [
          "inDrive",
          "Roby",
          "Uber"
        ],
        "info": "Very useful for return pickups when cruising street taxis are hard to find. Set your pin 1–2 blocks away from any official taxi rank.",
        "pickupPoint": "Resort lobby gate / Circuit de la Palmeraie",
        "dropoffPoint": "Hay Mabrouka / Route de Safi (near Sidi Ghanem)"
      },
      {
        "id": "mk-pal-mab-bus-edge",
        "mode": "city-bus",
        "label": "Marrakech Hafila Bus (Route de Fès Edge Only)",
        "tag": "Cheapest",
        "price": {
          "currency": "MAD",
          "min": 5,
          "max": 10,
          "unit": "per-person",
          "priceNote": "4–5 MAD per urban bus segment (cash/coins). Buses only serve the outer Route de Fès / Annakhil edges—not deep inside golf resorts or villas.",
          "nightSurchargeNote": "Daytime only for practical Palmeraie access; use a taxi or private car after dark.",
          "nightSurchargePercent": 0,
          "nightMin": 5,
          "nightMax": 10
        },
        "durationMinutes": {
          "min": 40,
          "max": 75
        },
        "distanceKm": 12,
        "comfort": 2,
        "availability": "daytime-only",
        "maxPassengers": 40,
        "luggageFit": "hand-bag",
        "recommendedForGroups": false,
        "operatorsOrApps": [
          "Marrakech Hafila (Supratours / ONCF)"
        ],
        "info": "Budget daytime option only; expect a walk or short taxi hop from the main highway edge to your actual villa or resort gate.",
        "pickupPoint": "Route de Fès / Palmeraie edge (limited service)",
        "dropoffPoint": "Attijari Sidi Ghanem / Route de Safi"
      },
      {
        "id": "mk-pal-mab-private",
        "mode": "private-transfer",
        "label": "Private Car / Minivan (Pre-Booked)",
        "tag": "With Luggage",
        "price": {
          "currency": "MAD",
          "min": 190,
          "max": 270,
          "unit": "per-car",
          "meterExpected": false,
          "priceNote": "Negotiated or pre-booked per car (covers 4–6 passengers and large suitcases). Especially practical when departing Palmeraie.",
          "nightSurchargeNote": "Slightly higher after 20:00 (~220–325 MAD).",
          "nightSurchargePercent": 15,
          "nightMin": 220,
          "nightMax": 325
        },
        "durationMinutes": {
          "min": 24,
          "max": 40
        },
        "distanceKm": 10.4,
        "comfort": 5,
        "availability": "book-ahead",
        "maxPassengers": 6,
        "luggageFit": "large-suitcases",
        "recommendedForGroups": true,
        "info": "Best choice for 4+ guests (petit taxis only hold 3), heavy suitcases, families, or guaranteed late-night return pickup.",
        "pickupPoint": "Resort lobby gate / Circuit de la Palmeraie",
        "dropoffPoint": "Hay Mabrouka / Route de Safi (near Sidi Ghanem)"
      }
    ],
    "guides": [
      {
        "stepNumber": 1,
        "title": "Leave from Resort lobby gate / Circuit de la Palmeraie",
        "description": "Step onto a main moving avenue near Resort lobby gate / Circuit de la Palmeraie—avoid standing directly next to parked taxi ranks if calling a ride app.",
        "landmarkOrStop": "Resort lobby gate / Circuit de la Palmeraie"
      },
      {
        "stepNumber": 2,
        "title": "Confirm Upfront Fare or Call App",
        "description": "Because Palmeraie lies near/past the urban meter perimeter, agree on 80–120 MAD by day (120–180 MAD after 20:00) before departing—or book inDrive / Roby / Uber."
      },
      {
        "stepNumber": 3,
        "title": "Arrive at Hay Mabrouka / Route de Safi (near Sidi Ghanem)",
        "description": "Keep small coins and 20 MAD notes ready—drivers often claim they cannot break 100 or 200 MAD bills.",
        "landmarkOrStop": "Hay Mabrouka / Route de Safi (near Sidi Ghanem)"
      }
    ],
    "advices": [
      {
        "id": "mk-pal-mab-meter",
        "type": "scam-alert",
        "title": "Watch Outer-Zone Flat-Rate Quotes",
        "message": "Resort-gate taxis often quote 150–250+ MAD for rides that should sit closer to 80–120 MAD by day. Check ride-app pricing or pre-book a return pickup."
      },
      {
        "id": "mk-pal-mab-night",
        "type": "night",
        "title": "Legal +50% Night Tariff After 20:00",
        "message": "Marrakech petit taxis switch to Tariff 2 (+50%) between 20:00 and 06:00, bringing this trip to roughly 120–180 MAD. Carry small bills for easy payment."
      },
      {
        "id": "mk-pal-mab-return",
        "type": "tip",
        "title": "Plan Your Return Pickup Early",
        "message": "Empty street taxis can be scarce deep inside Palmeraie. Save your driver’s WhatsApp number, use inDrive/Uber, or walk out to the main boulevard."
      },
      {
        "id": "mk-pal-mab-mabrouka-confusion",
        "title": "Do Not Confuse Hay Mabrouka with Riad Mabrouka",
        "message": "Hay Mabrouka sits on Route de Safi near Sidi Ghanem in northwest Marrakech—it is completely separate from Riad Mabrouka inside the Medina.",
        "type": "warning"
      }
    ],
    "taxiFareCheck": {
      "dayFairMinMad": 80,
      "dayFairMaxMad": 120,
      "nightFairMinMad": 120,
      "nightFairMaxMad": 180,
      "overchargeDayMad": 175,
      "overchargeNightMad": 265,
      "note": "Palmeraie rides are normally agreed upfront—check inDrive/Uber to benchmark the quote."
    },
    "driverCard": {
      "destinationFrench": "Hay Mabrouka (Route de Safi / près Sidi Ghanem)",
      "destinationArabic": "حي مبروكة (طريق آسفي / قرب سيدي غانم)",
      "destinationPhonetic": "Hay Mabrouka",
      "nearestGateFrench": "Route de Safi / Attijari Sidi Ghanem",
      "nearestGateArabic": "طريق آسفي / التجاري سيدي غانم",
      "meterPhraseFrench": "Quel est votre prix aller simple s’il vous plaît ?",
      "meterPhraseArabic": "بشحال التوصيلة عافاك؟",
      "landmarkTipFrench": "Hay Mabrouka (Route de Safi), PAS le Riad Mabrouka en Médina"
    },
    "privateTransferRecommendedWhen": "4+ passengers (petit taxis only hold 3), large suitcases, late-night trips, or deep resort pickups.",
    "categoryNotes": {
      "stays": "Full vehicle access on both ends makes door-to-door luggage transfers easy—use a private car or minivan if carrying 3+ big suitcases or travelling with 4+ guests.",
      "eats": "Going out for dinner after 20:00? Budget for the +50% legal night taxi rate (~120–180 MAD) and confirm your ride-app pickup pin on a lit main avenue.",
      "things-to-do": "For quad, camel, or golf activities in Palmeraie, confirm whether round-trip transport is included before booking a standalone ride.",
      "shops": "If carrying bulky shopping bags, use a direct petit taxi or ride app rather than switching buses with parcels."
    }
  },
  {
    "id": "marrakech:palmeraie->massira-1-3",
    "cityId": "marrakech",
    "fromNeighborhood": "Palmeraie",
    "toNeighborhood": "Massira (1-3)",
    "bidirectional": true,
    "estimatedDistanceKm": 13.8,
    "summary": "About 13.8 km between Palmeraie and Massira (1-3) (31–52 min by car). Negotiated taxis or ride apps run ~100–150 MAD by day (+50% after 20:00). Public buses only brush the outer Route de Fès edge.",
    "options": [
      {
        "id": "mk-pal-mas-taxi",
        "mode": "petit-taxi",
        "label": "Beige Petit Taxi (Meter or Agreed Outer Fare)",
        "recommended": false,
        "tag": "Direct Ride",
        "price": {
          "currency": "MAD",
          "min": 100,
          "max": 150,
          "unit": "per-ride",
          "meterExpected": false,
          "priceNote": "Palmeraie sits near/beyond the urban meter zone: expect 100–150 MAD agreed upfront by day. Confirm the price before getting in.",
          "nightSurchargeNote": "+50% legal night tariff after 20:00 (~150–225 MAD).",
          "nightSurchargePercent": 50,
          "nightMin": 150,
          "nightMax": 225,
          "fairPriceThresholdMad": 220
        },
        "durationMinutes": {
          "min": 31,
          "max": 52
        },
        "distanceKm": 13.8,
        "comfort": 4,
        "availability": "limited",
        "maxPassengers": 3,
        "luggageFit": "cabin",
        "recommendedForGroups": false,
        "info": "Door-to-door boulevard ride between Palmeraie and Massira (1-3). Max 3 passengers per petit taxi.",
        "pickupPoint": "Resort lobby gate / Circuit de la Palmeraie",
        "dropoffPoint": "Massira 1 / Massira 3 / Rond-point Doha"
      },
      {
        "id": "mk-pal-mas-app",
        "mode": "ride-app",
        "label": "Ride-Hailing App (inDrive / Roby / Uber)",
        "recommended": true,
        "tag": "Best Overall",
        "price": {
          "currency": "MAD",
          "min": 110,
          "max": 195,
          "unit": "per-ride",
          "meterExpected": false,
          "priceNote": "inDrive (cash bid) usually sits near 110–153 MAD; Roby adds a ~15 MAD dispatch fee on top of metered taxis; Uber uses licensed cars at higher upfront fares.",
          "nightSurchargeNote": "Late-night demand pushes app fares to ~145–265 MAD.",
          "nightSurchargePercent": 30,
          "nightMin": 145,
          "nightMax": 265,
          "fairPriceThresholdMad": 245
        },
        "durationMinutes": {
          "min": 31,
          "max": 58
        },
        "distanceKm": 13.8,
        "comfort": 4,
        "availability": "frequent",
        "maxPassengers": 4,
        "luggageFit": "cabin",
        "recommendedForGroups": false,
        "operatorsOrApps": [
          "inDrive",
          "Roby",
          "Uber"
        ],
        "info": "Very useful for return pickups when cruising street taxis are hard to find. Set your pin 1–2 blocks away from any official taxi rank.",
        "pickupPoint": "Resort lobby gate / Circuit de la Palmeraie",
        "dropoffPoint": "Massira 1 / Massira 3 / Rond-point Doha"
      },
      {
        "id": "mk-pal-mas-bus-edge",
        "mode": "city-bus",
        "label": "Marrakech Hafila Bus (Route de Fès Edge Only)",
        "tag": "Cheapest",
        "price": {
          "currency": "MAD",
          "min": 5,
          "max": 10,
          "unit": "per-person",
          "priceNote": "4–5 MAD per urban bus segment (cash/coins). Buses only serve the outer Route de Fès / Annakhil edges—not deep inside golf resorts or villas.",
          "nightSurchargeNote": "Daytime only for practical Palmeraie access; use a taxi or private car after dark.",
          "nightSurchargePercent": 0,
          "nightMin": 5,
          "nightMax": 10
        },
        "durationMinutes": {
          "min": 40,
          "max": 75
        },
        "distanceKm": 15.9,
        "comfort": 2,
        "availability": "daytime-only",
        "maxPassengers": 40,
        "luggageFit": "hand-bag",
        "recommendedForGroups": false,
        "operatorsOrApps": [
          "Marrakech Hafila (Supratours / ONCF)"
        ],
        "info": "Budget daytime option only; expect a walk or short taxi hop from the main highway edge to your actual villa or resort gate.",
        "pickupPoint": "Route de Fès / Palmeraie edge (limited service)",
        "dropoffPoint": "Rond-point Doha / Massira 3"
      },
      {
        "id": "mk-pal-mas-private",
        "mode": "private-transfer",
        "label": "Private Car / Minivan (Pre-Booked)",
        "tag": "With Luggage",
        "price": {
          "currency": "MAD",
          "min": 240,
          "max": 320,
          "unit": "per-car",
          "meterExpected": false,
          "priceNote": "Negotiated or pre-booked per car (covers 4–6 passengers and large suitcases). Especially practical when departing Palmeraie.",
          "nightSurchargeNote": "Slightly higher after 20:00 (~275–385 MAD).",
          "nightSurchargePercent": 15,
          "nightMin": 275,
          "nightMax": 385
        },
        "durationMinutes": {
          "min": 31,
          "max": 52
        },
        "distanceKm": 13.8,
        "comfort": 5,
        "availability": "book-ahead",
        "maxPassengers": 6,
        "luggageFit": "large-suitcases",
        "recommendedForGroups": true,
        "info": "Best choice for 4+ guests (petit taxis only hold 3), heavy suitcases, families, or guaranteed late-night return pickup.",
        "pickupPoint": "Resort lobby gate / Circuit de la Palmeraie",
        "dropoffPoint": "Massira 1 / Massira 3 / Rond-point Doha"
      }
    ],
    "guides": [
      {
        "stepNumber": 1,
        "title": "Leave from Resort lobby gate / Circuit de la Palmeraie",
        "description": "Step onto a main moving avenue near Resort lobby gate / Circuit de la Palmeraie—avoid standing directly next to parked taxi ranks if calling a ride app.",
        "landmarkOrStop": "Resort lobby gate / Circuit de la Palmeraie"
      },
      {
        "stepNumber": 2,
        "title": "Confirm Upfront Fare or Call App",
        "description": "Because Palmeraie lies near/past the urban meter perimeter, agree on 100–150 MAD by day (150–225 MAD after 20:00) before departing—or book inDrive / Roby / Uber."
      },
      {
        "stepNumber": 3,
        "title": "Arrive at Massira 1 / Massira 3 / Rond-point Doha",
        "description": "Keep small coins and 20 MAD notes ready—drivers often claim they cannot break 100 or 200 MAD bills.",
        "landmarkOrStop": "Massira 1 / Massira 3 / Rond-point Doha"
      }
    ],
    "advices": [
      {
        "id": "mk-pal-mas-meter",
        "type": "scam-alert",
        "title": "Watch Outer-Zone Flat-Rate Quotes",
        "message": "Resort-gate taxis often quote 150–250+ MAD for rides that should sit closer to 100–150 MAD by day. Check ride-app pricing or pre-book a return pickup."
      },
      {
        "id": "mk-pal-mas-night",
        "type": "night",
        "title": "Legal +50% Night Tariff After 20:00",
        "message": "Marrakech petit taxis switch to Tariff 2 (+50%) between 20:00 and 06:00, bringing this trip to roughly 150–225 MAD. Carry small bills for easy payment."
      },
      {
        "id": "mk-pal-mas-return",
        "type": "tip",
        "title": "Plan Your Return Pickup Early",
        "message": "Empty street taxis can be scarce deep inside Palmeraie. Save your driver’s WhatsApp number, use inDrive/Uber, or walk out to the main boulevard."
      }
    ],
    "taxiFareCheck": {
      "dayFairMinMad": 100,
      "dayFairMaxMad": 150,
      "nightFairMinMad": 150,
      "nightFairMaxMad": 225,
      "overchargeDayMad": 220,
      "overchargeNightMad": 325,
      "note": "Palmeraie rides are normally agreed upfront—check inDrive/Uber to benchmark the quote."
    },
    "driverCard": {
      "destinationFrench": "Al Massira 1-3 (Rond-point Doha)",
      "destinationArabic": "المسيرة 1-3 (مدارة الضحى)",
      "destinationPhonetic": "Al Massira",
      "nearestGateFrench": "Massira 1 / Massira 3 / Rond-point Doha",
      "nearestGateArabic": "المسيرة 1 / المسيرة 3 / مدارة الضحى",
      "meterPhraseFrench": "Quel est votre prix aller simple s’il vous plaît ?",
      "meterPhraseArabic": "بشحال التوصيلة عافاك؟",
      "landmarkTipFrench": "Préciser Massira 1, 2 ou 3 selon votre adresse"
    },
    "privateTransferRecommendedWhen": "4+ passengers (petit taxis only hold 3), large suitcases, late-night trips, or deep resort pickups.",
    "categoryNotes": {
      "stays": "Full vehicle access on both ends makes door-to-door luggage transfers easy—use a private car or minivan if carrying 3+ big suitcases or travelling with 4+ guests.",
      "eats": "Going out for dinner after 20:00? Budget for the +50% legal night taxi rate (~150–225 MAD) and confirm your ride-app pickup pin on a lit main avenue.",
      "things-to-do": "For quad, camel, or golf activities in Palmeraie, confirm whether round-trip transport is included before booking a standalone ride.",
      "shops": "If carrying bulky shopping bags, use a direct petit taxi or ride app rather than switching buses with parcels."
    }
  },
  {
    "id": "marrakech:palmeraie->hay-hassani",
    "cityId": "marrakech",
    "fromNeighborhood": "Palmeraie",
    "toNeighborhood": "Hay Hassani",
    "bidirectional": true,
    "estimatedDistanceKm": 13.5,
    "summary": "About 13.5 km between Palmeraie and Hay Hassani (30–51 min by car). Negotiated taxis or ride apps run ~100–145 MAD by day (+50% after 20:00). Public buses only brush the outer Route de Fès edge.",
    "options": [
      {
        "id": "mk-pal-hh-taxi",
        "mode": "petit-taxi",
        "label": "Beige Petit Taxi (Meter or Agreed Outer Fare)",
        "recommended": false,
        "tag": "Direct Ride",
        "price": {
          "currency": "MAD",
          "min": 100,
          "max": 145,
          "unit": "per-ride",
          "meterExpected": false,
          "priceNote": "Palmeraie sits near/beyond the urban meter zone: expect 100–145 MAD agreed upfront by day. Confirm the price before getting in.",
          "nightSurchargeNote": "+50% legal night tariff after 20:00 (~150–220 MAD).",
          "nightSurchargePercent": 50,
          "nightMin": 150,
          "nightMax": 220,
          "fairPriceThresholdMad": 210
        },
        "durationMinutes": {
          "min": 30,
          "max": 51
        },
        "distanceKm": 13.5,
        "comfort": 4,
        "availability": "limited",
        "maxPassengers": 3,
        "luggageFit": "cabin",
        "recommendedForGroups": false,
        "info": "Door-to-door boulevard ride between Palmeraie and Hay Hassani. Max 3 passengers per petit taxi.",
        "pickupPoint": "Resort lobby gate / Circuit de la Palmeraie",
        "dropoffPoint": "Pharmacie Hay Hassani / Avenue d’Essaouira"
      },
      {
        "id": "mk-pal-hh-app",
        "mode": "ride-app",
        "label": "Ride-Hailing App (inDrive / Roby / Uber)",
        "recommended": true,
        "tag": "Best Overall",
        "price": {
          "currency": "MAD",
          "min": 110,
          "max": 185,
          "unit": "per-ride",
          "meterExpected": false,
          "priceNote": "inDrive (cash bid) usually sits near 110–148 MAD; Roby adds a ~15 MAD dispatch fee on top of metered taxis; Uber uses licensed cars at higher upfront fares.",
          "nightSurchargeNote": "Late-night demand pushes app fares to ~145–250 MAD.",
          "nightSurchargePercent": 30,
          "nightMin": 145,
          "nightMax": 250,
          "fairPriceThresholdMad": 230
        },
        "durationMinutes": {
          "min": 30,
          "max": 57
        },
        "distanceKm": 13.5,
        "comfort": 4,
        "availability": "frequent",
        "maxPassengers": 4,
        "luggageFit": "cabin",
        "recommendedForGroups": false,
        "operatorsOrApps": [
          "inDrive",
          "Roby",
          "Uber"
        ],
        "info": "Very useful for return pickups when cruising street taxis are hard to find. Set your pin 1–2 blocks away from any official taxi rank.",
        "pickupPoint": "Resort lobby gate / Circuit de la Palmeraie",
        "dropoffPoint": "Pharmacie Hay Hassani / Avenue d’Essaouira"
      },
      {
        "id": "mk-pal-hh-bus-edge",
        "mode": "city-bus",
        "label": "Marrakech Hafila Bus (Route de Fès Edge Only)",
        "tag": "Cheapest",
        "price": {
          "currency": "MAD",
          "min": 5,
          "max": 10,
          "unit": "per-person",
          "priceNote": "4–5 MAD per urban bus segment (cash/coins). Buses only serve the outer Route de Fès / Annakhil edges—not deep inside golf resorts or villas.",
          "nightSurchargeNote": "Daytime only for practical Palmeraie access; use a taxi or private car after dark.",
          "nightSurchargePercent": 0,
          "nightMin": 5,
          "nightMax": 10
        },
        "durationMinutes": {
          "min": 40,
          "max": 75
        },
        "distanceKm": 15.5,
        "comfort": 2,
        "availability": "daytime-only",
        "maxPassengers": 40,
        "luggageFit": "hand-bag",
        "recommendedForGroups": false,
        "operatorsOrApps": [
          "Marrakech Hafila (Supratours / ONCF)"
        ],
        "info": "Budget daytime option only; expect a walk or short taxi hop from the main highway edge to your actual villa or resort gate.",
        "pickupPoint": "Route de Fès / Palmeraie edge (limited service)",
        "dropoffPoint": "Hay Hassani / Avenue d’Essaouira"
      },
      {
        "id": "mk-pal-hh-private",
        "mode": "private-transfer",
        "label": "Private Car / Minivan (Pre-Booked)",
        "tag": "With Luggage",
        "price": {
          "currency": "MAD",
          "min": 230,
          "max": 310,
          "unit": "per-car",
          "meterExpected": false,
          "priceNote": "Negotiated or pre-booked per car (covers 4–6 passengers and large suitcases). Especially practical when departing Palmeraie.",
          "nightSurchargeNote": "Slightly higher after 20:00 (~265–370 MAD).",
          "nightSurchargePercent": 15,
          "nightMin": 265,
          "nightMax": 370
        },
        "durationMinutes": {
          "min": 30,
          "max": 51
        },
        "distanceKm": 13.5,
        "comfort": 5,
        "availability": "book-ahead",
        "maxPassengers": 6,
        "luggageFit": "large-suitcases",
        "recommendedForGroups": true,
        "info": "Best choice for 4+ guests (petit taxis only hold 3), heavy suitcases, families, or guaranteed late-night return pickup.",
        "pickupPoint": "Resort lobby gate / Circuit de la Palmeraie",
        "dropoffPoint": "Pharmacie Hay Hassani / Avenue d’Essaouira"
      }
    ],
    "guides": [
      {
        "stepNumber": 1,
        "title": "Leave from Resort lobby gate / Circuit de la Palmeraie",
        "description": "Step onto a main moving avenue near Resort lobby gate / Circuit de la Palmeraie—avoid standing directly next to parked taxi ranks if calling a ride app.",
        "landmarkOrStop": "Resort lobby gate / Circuit de la Palmeraie"
      },
      {
        "stepNumber": 2,
        "title": "Confirm Upfront Fare or Call App",
        "description": "Because Palmeraie lies near/past the urban meter perimeter, agree on 100–145 MAD by day (150–220 MAD after 20:00) before departing—or book inDrive / Roby / Uber."
      },
      {
        "stepNumber": 3,
        "title": "Arrive at Pharmacie Hay Hassani / Avenue d’Essaouira",
        "description": "Keep small coins and 20 MAD notes ready—drivers often claim they cannot break 100 or 200 MAD bills.",
        "landmarkOrStop": "Pharmacie Hay Hassani / Avenue d’Essaouira"
      }
    ],
    "advices": [
      {
        "id": "mk-pal-hh-meter",
        "type": "scam-alert",
        "title": "Watch Outer-Zone Flat-Rate Quotes",
        "message": "Resort-gate taxis often quote 150–250+ MAD for rides that should sit closer to 100–145 MAD by day. Check ride-app pricing or pre-book a return pickup."
      },
      {
        "id": "mk-pal-hh-night",
        "type": "night",
        "title": "Legal +50% Night Tariff After 20:00",
        "message": "Marrakech petit taxis switch to Tariff 2 (+50%) between 20:00 and 06:00, bringing this trip to roughly 150–220 MAD. Carry small bills for easy payment."
      },
      {
        "id": "mk-pal-hh-return",
        "type": "tip",
        "title": "Plan Your Return Pickup Early",
        "message": "Empty street taxis can be scarce deep inside Palmeraie. Save your driver’s WhatsApp number, use inDrive/Uber, or walk out to the main boulevard."
      },
      {
        "id": "mk-pal-hh-hay-hassani-confusion",
        "title": "Check City Pin: Marrakech Hay Hassani",
        "message": "Confirm your map pin is inside Marrakech (next to Massira 1 on Avenue d’Essaouira) and not Casablanca’s Hay Hassani.",
        "type": "warning"
      }
    ],
    "taxiFareCheck": {
      "dayFairMinMad": 100,
      "dayFairMaxMad": 145,
      "nightFairMinMad": 150,
      "nightFairMaxMad": 220,
      "overchargeDayMad": 210,
      "overchargeNightMad": 315,
      "note": "Palmeraie rides are normally agreed upfront—check inDrive/Uber to benchmark the quote."
    },
    "driverCard": {
      "destinationFrench": "Hay Hassani Marrakech (Av. d’Essaouira)",
      "destinationArabic": "الحي الحسني مراكش (شارع الصويرة)",
      "destinationPhonetic": "Hay Hassani",
      "nearestGateFrench": "Pharmacie Hay Hassani / Av. d’Essaouira",
      "nearestGateArabic": "صيدلية الحي الحسني / شارع الصويرة",
      "meterPhraseFrench": "Quel est votre prix aller simple s’il vous plaît ?",
      "meterPhraseArabic": "بشحال التوصيلة عافاك؟",
      "landmarkTipFrench": "À côté de Massira 1, sur la route d’Essaouira"
    },
    "privateTransferRecommendedWhen": "4+ passengers (petit taxis only hold 3), large suitcases, late-night trips, or deep resort pickups.",
    "categoryNotes": {
      "stays": "Full vehicle access on both ends makes door-to-door luggage transfers easy—use a private car or minivan if carrying 3+ big suitcases or travelling with 4+ guests.",
      "eats": "Going out for dinner after 20:00? Budget for the +50% legal night taxi rate (~150–220 MAD) and confirm your ride-app pickup pin on a lit main avenue.",
      "things-to-do": "For quad, camel, or golf activities in Palmeraie, confirm whether round-trip transport is included before booking a standalone ride.",
      "shops": "If carrying bulky shopping bags, use a direct petit taxi or ride app rather than switching buses with parcels."
    }
  },
  {
    "id": "marrakech:palmeraie->mhamid",
    "cityId": "marrakech",
    "fromNeighborhood": "Palmeraie",
    "toNeighborhood": "M’hamid",
    "bidirectional": true,
    "estimatedDistanceKm": 16.5,
    "summary": "About 16.5 km between Palmeraie and M’hamid (37–61 min by car). Negotiated taxis or ride apps run ~115–170 MAD by day (+50% after 20:00). Public buses (Line 18) only brush the outer Route de Fès / Annakhil edge (4–5 MAD).",
    "options": [
      {
        "id": "mk-pal-mh-taxi",
        "mode": "petit-taxi",
        "label": "Beige Petit Taxi (Meter or Agreed Outer Fare)",
        "recommended": false,
        "tag": "Direct Ride",
        "price": {
          "currency": "MAD",
          "min": 115,
          "max": 170,
          "unit": "per-ride",
          "meterExpected": false,
          "priceNote": "Palmeraie sits near/beyond the urban meter zone: expect 115–170 MAD agreed upfront by day. Confirm the price before getting in.",
          "nightSurchargeNote": "+50% legal night tariff after 20:00 (~175–255 MAD).",
          "nightSurchargePercent": 50,
          "nightMin": 175,
          "nightMax": 255,
          "fairPriceThresholdMad": 245
        },
        "durationMinutes": {
          "min": 37,
          "max": 61
        },
        "distanceKm": 16.5,
        "comfort": 4,
        "availability": "limited",
        "maxPassengers": 3,
        "luggageFit": "cabin",
        "recommendedForGroups": false,
        "info": "Door-to-door boulevard ride between Palmeraie and M’hamid. Max 3 passengers per petit taxi.",
        "pickupPoint": "Resort lobby gate / Circuit de la Palmeraie",
        "dropoffPoint": "Qouas / M’hamid 3 (Maatallah) / M’hamid 9"
      },
      {
        "id": "mk-pal-mh-app",
        "mode": "ride-app",
        "label": "Ride-Hailing App (inDrive / Roby / Uber)",
        "recommended": true,
        "tag": "Best Overall",
        "price": {
          "currency": "MAD",
          "min": 125,
          "max": 220,
          "unit": "per-ride",
          "meterExpected": false,
          "priceNote": "inDrive (cash bid) usually sits near 125–173 MAD; Roby adds a ~15 MAD dispatch fee on top of metered taxis; Uber uses licensed cars at higher upfront fares.",
          "nightSurchargeNote": "Late-night demand pushes app fares to ~165–295 MAD.",
          "nightSurchargePercent": 30,
          "nightMin": 165,
          "nightMax": 295,
          "fairPriceThresholdMad": 275
        },
        "durationMinutes": {
          "min": 37,
          "max": 67
        },
        "distanceKm": 16.5,
        "comfort": 4,
        "availability": "frequent",
        "maxPassengers": 4,
        "luggageFit": "cabin",
        "recommendedForGroups": false,
        "operatorsOrApps": [
          "inDrive",
          "Roby",
          "Uber"
        ],
        "info": "Very useful for return pickups when cruising street taxis are hard to find. Set your pin 1–2 blocks away from any official taxi rank.",
        "pickupPoint": "Resort lobby gate / Circuit de la Palmeraie",
        "dropoffPoint": "Qouas / M’hamid 3 (Maatallah) / M’hamid 9"
      },
      {
        "id": "mk-pal-mh-bus-edge",
        "mode": "city-bus",
        "label": "Marrakech Hafila Bus (Route de Fès Edge Only)",
        "tag": "Cheapest",
        "price": {
          "currency": "MAD",
          "min": 5,
          "max": 10,
          "unit": "per-person",
          "priceNote": "4–5 MAD per urban bus segment (cash/coins). Buses only serve the outer Route de Fès / Annakhil edges—not deep inside golf resorts or villas.",
          "nightSurchargeNote": "Daytime only for practical Palmeraie access; use a taxi or private car after dark.",
          "nightSurchargePercent": 0,
          "nightMin": 5,
          "nightMax": 10
        },
        "durationMinutes": {
          "min": 40,
          "max": 75
        },
        "distanceKm": 19,
        "comfort": 2,
        "availability": "daytime-only",
        "maxPassengers": 40,
        "luggageFit": "hand-bag",
        "recommendedForGroups": false,
        "operatorsOrApps": [
          "Marrakech Hafila (Supratours / ONCF)"
        ],
        "info": "Budget daytime option only; expect a walk or short taxi hop from the main highway edge to your actual villa or resort gate.",
        "pickupPoint": "Route de Fès / Palmeraie edge (limited service)",
        "dropoffPoint": "Qouas / M’hamid 3 / M’hamid 9"
      },
      {
        "id": "mk-pal-mh-private",
        "mode": "private-transfer",
        "label": "Private Car / Minivan (Pre-Booked)",
        "tag": "With Luggage",
        "price": {
          "currency": "MAD",
          "min": 270,
          "max": 350,
          "unit": "per-car",
          "meterExpected": false,
          "priceNote": "Negotiated or pre-booked per car (covers 4–6 passengers and large suitcases). Especially practical when departing Palmeraie.",
          "nightSurchargeNote": "Slightly higher after 20:00 (~310–420 MAD).",
          "nightSurchargePercent": 15,
          "nightMin": 310,
          "nightMax": 420
        },
        "durationMinutes": {
          "min": 37,
          "max": 61
        },
        "distanceKm": 16.5,
        "comfort": 5,
        "availability": "book-ahead",
        "maxPassengers": 6,
        "luggageFit": "large-suitcases",
        "recommendedForGroups": true,
        "info": "Best choice for 4+ guests (petit taxis only hold 3), heavy suitcases, families, or guaranteed late-night return pickup.",
        "pickupPoint": "Resort lobby gate / Circuit de la Palmeraie",
        "dropoffPoint": "Qouas / M’hamid 3 (Maatallah) / M’hamid 9"
      }
    ],
    "guides": [
      {
        "stepNumber": 1,
        "title": "Leave from Resort lobby gate / Circuit de la Palmeraie",
        "description": "Step onto a main moving avenue near Resort lobby gate / Circuit de la Palmeraie—avoid standing directly next to parked taxi ranks if calling a ride app.",
        "landmarkOrStop": "Resort lobby gate / Circuit de la Palmeraie"
      },
      {
        "stepNumber": 2,
        "title": "Confirm Upfront Fare or Call App",
        "description": "Because Palmeraie lies near/past the urban meter perimeter, agree on 115–170 MAD by day (175–255 MAD after 20:00) before departing—or book inDrive / Roby / Uber."
      },
      {
        "stepNumber": 3,
        "title": "Arrive at Qouas / M’hamid 3 (Maatallah) / M’hamid 9",
        "description": "Keep small coins and 20 MAD notes ready—drivers often claim they cannot break 100 or 200 MAD bills.",
        "landmarkOrStop": "Qouas / M’hamid 3 (Maatallah) / M’hamid 9"
      }
    ],
    "advices": [
      {
        "id": "mk-pal-mh-meter",
        "type": "scam-alert",
        "title": "Watch Outer-Zone Flat-Rate Quotes",
        "message": "Resort-gate taxis often quote 150–250+ MAD for rides that should sit closer to 115–170 MAD by day. Check ride-app pricing or pre-book a return pickup."
      },
      {
        "id": "mk-pal-mh-night",
        "type": "night",
        "title": "Legal +50% Night Tariff After 20:00",
        "message": "Marrakech petit taxis switch to Tariff 2 (+50%) between 20:00 and 06:00, bringing this trip to roughly 175–255 MAD. Carry small bills for easy payment."
      },
      {
        "id": "mk-pal-mh-return",
        "type": "tip",
        "title": "Plan Your Return Pickup Early",
        "message": "Empty street taxis can be scarce deep inside Palmeraie. Save your driver’s WhatsApp number, use inDrive/Uber, or walk out to the main boulevard."
      },
      {
        "id": "mk-pal-mh-mhamid-confusion",
        "title": "Urban M’hamid vs Desert Village",
        "message": "This is Marrakech’s residential M’hamid district south of Menara Airport—not M’hamid El Ghizlane, the Sahara village ~448 km away.",
        "type": "warning"
      }
    ],
    "taxiFareCheck": {
      "dayFairMinMad": 115,
      "dayFairMaxMad": 170,
      "nightFairMinMad": 175,
      "nightFairMaxMad": 255,
      "overchargeDayMad": 245,
      "overchargeNightMad": 365,
      "note": "Palmeraie rides are normally agreed upfront—check inDrive/Uber to benchmark the quote."
    },
    "driverCard": {
      "destinationFrench": "M’hamid (Qouas / M’hamid 3–9)",
      "destinationArabic": "المحاميد (قواس / المحاميد 3-9)",
      "destinationPhonetic": "El M’hamid",
      "nearestGateFrench": "Qouas / M’hamid 3 (Maatallah)",
      "nearestGateArabic": "قواس / المحاميد 3 (معطى الله)",
      "meterPhraseFrench": "Quel est votre prix aller simple s’il vous plaît ?",
      "meterPhraseArabic": "بشحال التوصيلة عافاك؟",
      "landmarkTipFrench": "Quartier urbain après l’aéroport—préciser le numéro (ex. M’hamid 9)"
    },
    "privateTransferRecommendedWhen": "4+ passengers (petit taxis only hold 3), large suitcases, late-night trips, or deep resort pickups.",
    "categoryNotes": {
      "stays": "Full vehicle access on both ends makes door-to-door luggage transfers easy—use a private car or minivan if carrying 3+ big suitcases or travelling with 4+ guests.",
      "eats": "Going out for dinner after 20:00? Budget for the +50% legal night taxi rate (~175–255 MAD) and confirm your ride-app pickup pin on a lit main avenue.",
      "things-to-do": "For quad, camel, or golf activities in Palmeraie, confirm whether round-trip transport is included before booking a standalone ride.",
      "shops": "Shoppers heading light can use Marrakech Hafila Line 18 for 4–5 MAD, or grab a beige taxi back with bags."
    }
  },
  {
    "id": "marrakech:palmeraie->socoma",
    "cityId": "marrakech",
    "fromNeighborhood": "Palmeraie",
    "toNeighborhood": "Socoma",
    "bidirectional": true,
    "estimatedDistanceKm": 16.2,
    "summary": "About 16.2 km between Palmeraie and Socoma (36–60 min by car). Negotiated taxis or ride apps run ~115–170 MAD by day (+50% after 20:00). Public buses only brush the outer Route de Fès edge.",
    "options": [
      {
        "id": "mk-pal-soc-taxi",
        "mode": "petit-taxi",
        "label": "Beige Petit Taxi (Meter or Agreed Outer Fare)",
        "recommended": false,
        "tag": "Direct Ride",
        "price": {
          "currency": "MAD",
          "min": 115,
          "max": 170,
          "unit": "per-ride",
          "meterExpected": false,
          "priceNote": "Palmeraie sits near/beyond the urban meter zone: expect 115–170 MAD agreed upfront by day. Confirm the price before getting in.",
          "nightSurchargeNote": "+50% legal night tariff after 20:00 (~175–255 MAD).",
          "nightSurchargePercent": 50,
          "nightMin": 175,
          "nightMax": 255,
          "fairPriceThresholdMad": 245
        },
        "durationMinutes": {
          "min": 36,
          "max": 60
        },
        "distanceKm": 16.2,
        "comfort": 4,
        "availability": "limited",
        "maxPassengers": 3,
        "luggageFit": "cabin",
        "recommendedForGroups": false,
        "info": "Door-to-door boulevard ride between Palmeraie and Socoma. Max 3 passengers per petit taxi.",
        "pickupPoint": "Resort lobby gate / Circuit de la Palmeraie",
        "dropoffPoint": "Mosquée Socoma / Terminus Socoma"
      },
      {
        "id": "mk-pal-soc-app",
        "mode": "ride-app",
        "label": "Ride-Hailing App (inDrive / Roby / Uber)",
        "recommended": true,
        "tag": "Best Overall",
        "price": {
          "currency": "MAD",
          "min": 125,
          "max": 220,
          "unit": "per-ride",
          "meterExpected": false,
          "priceNote": "inDrive (cash bid) usually sits near 125–173 MAD; Roby adds a ~15 MAD dispatch fee on top of metered taxis; Uber uses licensed cars at higher upfront fares.",
          "nightSurchargeNote": "Late-night demand pushes app fares to ~165–295 MAD.",
          "nightSurchargePercent": 30,
          "nightMin": 165,
          "nightMax": 295,
          "fairPriceThresholdMad": 275
        },
        "durationMinutes": {
          "min": 36,
          "max": 66
        },
        "distanceKm": 16.2,
        "comfort": 4,
        "availability": "frequent",
        "maxPassengers": 4,
        "luggageFit": "cabin",
        "recommendedForGroups": false,
        "operatorsOrApps": [
          "inDrive",
          "Roby",
          "Uber"
        ],
        "info": "Very useful for return pickups when cruising street taxis are hard to find. Set your pin 1–2 blocks away from any official taxi rank.",
        "pickupPoint": "Resort lobby gate / Circuit de la Palmeraie",
        "dropoffPoint": "Mosquée Socoma / Terminus Socoma"
      },
      {
        "id": "mk-pal-soc-bus-edge",
        "mode": "city-bus",
        "label": "Marrakech Hafila Bus (Route de Fès Edge Only)",
        "tag": "Cheapest",
        "price": {
          "currency": "MAD",
          "min": 5,
          "max": 10,
          "unit": "per-person",
          "priceNote": "4–5 MAD per urban bus segment (cash/coins). Buses only serve the outer Route de Fès / Annakhil edges—not deep inside golf resorts or villas.",
          "nightSurchargeNote": "Daytime only for practical Palmeraie access; use a taxi or private car after dark.",
          "nightSurchargePercent": 0,
          "nightMin": 5,
          "nightMax": 10
        },
        "durationMinutes": {
          "min": 40,
          "max": 75
        },
        "distanceKm": 18.6,
        "comfort": 2,
        "availability": "daytime-only",
        "maxPassengers": 40,
        "luggageFit": "hand-bag",
        "recommendedForGroups": false,
        "operatorsOrApps": [
          "Marrakech Hafila (Supratours / ONCF)"
        ],
        "info": "Budget daytime option only; expect a walk or short taxi hop from the main highway edge to your actual villa or resort gate.",
        "pickupPoint": "Route de Fès / Palmeraie edge (limited service)",
        "dropoffPoint": "Terminus Socoma / Mosquée Socoma"
      },
      {
        "id": "mk-pal-soc-private",
        "mode": "private-transfer",
        "label": "Private Car / Minivan (Pre-Booked)",
        "tag": "With Luggage",
        "price": {
          "currency": "MAD",
          "min": 270,
          "max": 350,
          "unit": "per-car",
          "meterExpected": false,
          "priceNote": "Negotiated or pre-booked per car (covers 4–6 passengers and large suitcases). Especially practical when departing Palmeraie.",
          "nightSurchargeNote": "Slightly higher after 20:00 (~310–420 MAD).",
          "nightSurchargePercent": 15,
          "nightMin": 310,
          "nightMax": 420
        },
        "durationMinutes": {
          "min": 36,
          "max": 60
        },
        "distanceKm": 16.2,
        "comfort": 5,
        "availability": "book-ahead",
        "maxPassengers": 6,
        "luggageFit": "large-suitcases",
        "recommendedForGroups": true,
        "info": "Best choice for 4+ guests (petit taxis only hold 3), heavy suitcases, families, or guaranteed late-night return pickup.",
        "pickupPoint": "Resort lobby gate / Circuit de la Palmeraie",
        "dropoffPoint": "Mosquée Socoma / Terminus Socoma"
      }
    ],
    "guides": [
      {
        "stepNumber": 1,
        "title": "Leave from Resort lobby gate / Circuit de la Palmeraie",
        "description": "Step onto a main moving avenue near Resort lobby gate / Circuit de la Palmeraie—avoid standing directly next to parked taxi ranks if calling a ride app.",
        "landmarkOrStop": "Resort lobby gate / Circuit de la Palmeraie"
      },
      {
        "stepNumber": 2,
        "title": "Confirm Upfront Fare or Call App",
        "description": "Because Palmeraie lies near/past the urban meter perimeter, agree on 115–170 MAD by day (175–255 MAD after 20:00) before departing—or book inDrive / Roby / Uber."
      },
      {
        "stepNumber": 3,
        "title": "Arrive at Mosquée Socoma / Terminus Socoma",
        "description": "Keep small coins and 20 MAD notes ready—drivers often claim they cannot break 100 or 200 MAD bills.",
        "landmarkOrStop": "Mosquée Socoma / Terminus Socoma"
      }
    ],
    "advices": [
      {
        "id": "mk-pal-soc-meter",
        "type": "scam-alert",
        "title": "Watch Outer-Zone Flat-Rate Quotes",
        "message": "Resort-gate taxis often quote 150–250+ MAD for rides that should sit closer to 115–170 MAD by day. Check ride-app pricing or pre-book a return pickup."
      },
      {
        "id": "mk-pal-soc-night",
        "type": "night",
        "title": "Legal +50% Night Tariff After 20:00",
        "message": "Marrakech petit taxis switch to Tariff 2 (+50%) between 20:00 and 06:00, bringing this trip to roughly 175–255 MAD. Carry small bills for easy payment."
      },
      {
        "id": "mk-pal-soc-return",
        "type": "tip",
        "title": "Plan Your Return Pickup Early",
        "message": "Empty street taxis can be scarce deep inside Palmeraie and Socoma. Save your driver’s WhatsApp number, use inDrive/Uber, or walk out to the main boulevard."
      }
    ],
    "taxiFareCheck": {
      "dayFairMinMad": 115,
      "dayFairMaxMad": 170,
      "nightFairMinMad": 175,
      "nightFairMaxMad": 255,
      "overchargeDayMad": 245,
      "overchargeNightMad": 365,
      "note": "Palmeraie rides are normally agreed upfront—check inDrive/Uber to benchmark the quote."
    },
    "driverCard": {
      "destinationFrench": "Socoma (Mosquée Socoma / Terminus)",
      "destinationArabic": "سوكوما (مسجد سوكوما / المحطة)",
      "destinationPhonetic": "Socoma",
      "nearestGateFrench": "Mosquée Socoma / Terminus Socoma",
      "nearestGateArabic": "مسجد سوكوما / تيرمينيس سوكوما",
      "meterPhraseFrench": "Quel est votre prix aller simple s’il vous plaît ?",
      "meterPhraseArabic": "بشحال التوصيلة عافاك؟",
      "landmarkTipFrench": "Près d’Azli et Iziki, terminus du bus 66"
    },
    "privateTransferRecommendedWhen": "4+ passengers (petit taxis only hold 3), large suitcases, late-night trips, or deep resort pickups.",
    "categoryNotes": {
      "stays": "Full vehicle access on both ends makes door-to-door luggage transfers easy—use a private car or minivan if carrying 3+ big suitcases or travelling with 4+ guests.",
      "eats": "Going out for dinner after 20:00? Budget for the +50% legal night taxi rate (~175–255 MAD) and confirm your ride-app pickup pin on a lit main avenue.",
      "things-to-do": "For quad, camel, or golf activities in Palmeraie, confirm whether round-trip transport is included before booking a standalone ride.",
      "shops": "If carrying bulky shopping bags, use a direct petit taxi or ride app rather than switching buses with parcels."
    }
  },
  {
    "id": "marrakech:palmeraie->iziki",
    "cityId": "marrakech",
    "fromNeighborhood": "Palmeraie",
    "toNeighborhood": "Iziki",
    "bidirectional": true,
    "estimatedDistanceKm": 15.8,
    "summary": "About 15.8 km between Palmeraie and Iziki (35–59 min by car). Negotiated taxis or ride apps run ~115–165 MAD by day (+50% after 20:00). Public buses only brush the outer Route de Fès edge.",
    "options": [
      {
        "id": "mk-pal-iz-taxi",
        "mode": "petit-taxi",
        "label": "Beige Petit Taxi (Meter or Agreed Outer Fare)",
        "recommended": false,
        "tag": "Direct Ride",
        "price": {
          "currency": "MAD",
          "min": 115,
          "max": 165,
          "unit": "per-ride",
          "meterExpected": false,
          "priceNote": "Palmeraie sits near/beyond the urban meter zone: expect 115–165 MAD agreed upfront by day. Confirm the price before getting in.",
          "nightSurchargeNote": "+50% legal night tariff after 20:00 (~175–250 MAD).",
          "nightSurchargePercent": 50,
          "nightMin": 175,
          "nightMax": 250,
          "fairPriceThresholdMad": 240
        },
        "durationMinutes": {
          "min": 35,
          "max": 59
        },
        "distanceKm": 15.8,
        "comfort": 4,
        "availability": "limited",
        "maxPassengers": 3,
        "luggageFit": "cabin",
        "recommendedForGroups": false,
        "info": "Door-to-door boulevard ride between Palmeraie and Iziki. Max 3 passengers per petit taxi.",
        "pickupPoint": "Resort lobby gate / Circuit de la Palmeraie",
        "dropoffPoint": "Iziki 1 / Ferran Trab"
      },
      {
        "id": "mk-pal-iz-app",
        "mode": "ride-app",
        "label": "Ride-Hailing App (inDrive / Roby / Uber)",
        "recommended": true,
        "tag": "Best Overall",
        "price": {
          "currency": "MAD",
          "min": 125,
          "max": 210,
          "unit": "per-ride",
          "meterExpected": false,
          "priceNote": "inDrive (cash bid) usually sits near 125–168 MAD; Roby adds a ~15 MAD dispatch fee on top of metered taxis; Uber uses licensed cars at higher upfront fares.",
          "nightSurchargeNote": "Late-night demand pushes app fares to ~165–285 MAD.",
          "nightSurchargePercent": 30,
          "nightMin": 165,
          "nightMax": 285,
          "fairPriceThresholdMad": 265
        },
        "durationMinutes": {
          "min": 35,
          "max": 65
        },
        "distanceKm": 15.8,
        "comfort": 4,
        "availability": "frequent",
        "maxPassengers": 4,
        "luggageFit": "cabin",
        "recommendedForGroups": false,
        "operatorsOrApps": [
          "inDrive",
          "Roby",
          "Uber"
        ],
        "info": "Very useful for return pickups when cruising street taxis are hard to find. Set your pin 1–2 blocks away from any official taxi rank.",
        "pickupPoint": "Resort lobby gate / Circuit de la Palmeraie",
        "dropoffPoint": "Iziki 1 / Ferran Trab"
      },
      {
        "id": "mk-pal-iz-bus-edge",
        "mode": "city-bus",
        "label": "Marrakech Hafila Bus (Route de Fès Edge Only)",
        "tag": "Cheapest",
        "price": {
          "currency": "MAD",
          "min": 5,
          "max": 10,
          "unit": "per-person",
          "priceNote": "4–5 MAD per urban bus segment (cash/coins). Buses only serve the outer Route de Fès / Annakhil edges—not deep inside golf resorts or villas.",
          "nightSurchargeNote": "Daytime only for practical Palmeraie access; use a taxi or private car after dark.",
          "nightSurchargePercent": 0,
          "nightMin": 5,
          "nightMax": 10
        },
        "durationMinutes": {
          "min": 40,
          "max": 75
        },
        "distanceKm": 18.2,
        "comfort": 2,
        "availability": "daytime-only",
        "maxPassengers": 40,
        "luggageFit": "hand-bag",
        "recommendedForGroups": false,
        "operatorsOrApps": [
          "Marrakech Hafila (Supratours / ONCF)"
        ],
        "info": "Budget daytime option only; expect a walk or short taxi hop from the main highway edge to your actual villa or resort gate.",
        "pickupPoint": "Route de Fès / Palmeraie edge (limited service)",
        "dropoffPoint": "Iziki 1 / Route d’Essaouira"
      },
      {
        "id": "mk-pal-iz-private",
        "mode": "private-transfer",
        "label": "Private Car / Minivan (Pre-Booked)",
        "tag": "With Luggage",
        "price": {
          "currency": "MAD",
          "min": 265,
          "max": 345,
          "unit": "per-car",
          "meterExpected": false,
          "priceNote": "Negotiated or pre-booked per car (covers 4–6 passengers and large suitcases). Especially practical when departing Palmeraie.",
          "nightSurchargeNote": "Slightly higher after 20:00 (~305–415 MAD).",
          "nightSurchargePercent": 15,
          "nightMin": 305,
          "nightMax": 415
        },
        "durationMinutes": {
          "min": 35,
          "max": 59
        },
        "distanceKm": 15.8,
        "comfort": 5,
        "availability": "book-ahead",
        "maxPassengers": 6,
        "luggageFit": "large-suitcases",
        "recommendedForGroups": true,
        "info": "Best choice for 4+ guests (petit taxis only hold 3), heavy suitcases, families, or guaranteed late-night return pickup.",
        "pickupPoint": "Resort lobby gate / Circuit de la Palmeraie",
        "dropoffPoint": "Iziki 1 / Ferran Trab"
      }
    ],
    "guides": [
      {
        "stepNumber": 1,
        "title": "Leave from Resort lobby gate / Circuit de la Palmeraie",
        "description": "Step onto a main moving avenue near Resort lobby gate / Circuit de la Palmeraie—avoid standing directly next to parked taxi ranks if calling a ride app.",
        "landmarkOrStop": "Resort lobby gate / Circuit de la Palmeraie"
      },
      {
        "stepNumber": 2,
        "title": "Confirm Upfront Fare or Call App",
        "description": "Because Palmeraie lies near/past the urban meter perimeter, agree on 115–165 MAD by day (175–250 MAD after 20:00) before departing—or book inDrive / Roby / Uber."
      },
      {
        "stepNumber": 3,
        "title": "Arrive at Iziki 1 / Ferran Trab",
        "description": "Keep small coins and 20 MAD notes ready—drivers often claim they cannot break 100 or 200 MAD bills.",
        "landmarkOrStop": "Iziki 1 / Ferran Trab"
      }
    ],
    "advices": [
      {
        "id": "mk-pal-iz-meter",
        "type": "scam-alert",
        "title": "Watch Outer-Zone Flat-Rate Quotes",
        "message": "Resort-gate taxis often quote 150–250+ MAD for rides that should sit closer to 115–165 MAD by day. Check ride-app pricing or pre-book a return pickup."
      },
      {
        "id": "mk-pal-iz-night",
        "type": "night",
        "title": "Legal +50% Night Tariff After 20:00",
        "message": "Marrakech petit taxis switch to Tariff 2 (+50%) between 20:00 and 06:00, bringing this trip to roughly 175–250 MAD. Carry small bills for easy payment."
      },
      {
        "id": "mk-pal-iz-return",
        "type": "tip",
        "title": "Plan Your Return Pickup Early",
        "message": "Empty street taxis can be scarce deep inside Palmeraie and Iziki. Save your driver’s WhatsApp number, use inDrive/Uber, or walk out to the main boulevard."
      }
    ],
    "taxiFareCheck": {
      "dayFairMinMad": 115,
      "dayFairMaxMad": 165,
      "nightFairMinMad": 175,
      "nightFairMaxMad": 250,
      "overchargeDayMad": 240,
      "overchargeNightMad": 360,
      "note": "Palmeraie rides are normally agreed upfront—check inDrive/Uber to benchmark the quote."
    },
    "driverCard": {
      "destinationFrench": "Iziki (Iziki 1 / Ferran Trab)",
      "destinationArabic": "إيزيكي (إيزيكي 1 / فران التراب)",
      "destinationPhonetic": "Iziki",
      "nearestGateFrench": "Iziki 1 / Ferran Trab",
      "nearestGateArabic": "إيزيكي 1 / فران التراب",
      "meterPhraseFrench": "Quel est votre prix aller simple s’il vous plaît ?",
      "meterPhraseArabic": "بشحال التوصيلة عافاك؟",
      "landmarkTipFrench": "Route d’Essaouira, juste après Massira / Azli"
    },
    "privateTransferRecommendedWhen": "4+ passengers (petit taxis only hold 3), large suitcases, late-night trips, or deep resort pickups.",
    "categoryNotes": {
      "stays": "Full vehicle access on both ends makes door-to-door luggage transfers easy—use a private car or minivan if carrying 3+ big suitcases or travelling with 4+ guests.",
      "eats": "Going out for dinner after 20:00? Budget for the +50% legal night taxi rate (~175–250 MAD) and confirm your ride-app pickup pin on a lit main avenue.",
      "things-to-do": "For quad, camel, or golf activities in Palmeraie, confirm whether round-trip transport is included before booking a standalone ride.",
      "shops": "If carrying bulky shopping bags, use a direct petit taxi or ride app rather than switching buses with parcels."
    }
  },
  {
    "id": "marrakech:palmeraie->azli",
    "cityId": "marrakech",
    "fromNeighborhood": "Palmeraie",
    "toNeighborhood": "Azli",
    "bidirectional": true,
    "estimatedDistanceKm": 14.5,
    "summary": "About 14.5 km between Palmeraie and Azli (32–54 min by car). Negotiated taxis or ride apps run ~105–155 MAD by day (+50% after 20:00). Public buses only brush the outer Route de Fès edge.",
    "options": [
      {
        "id": "mk-pal-az-taxi",
        "mode": "petit-taxi",
        "label": "Beige Petit Taxi (Meter or Agreed Outer Fare)",
        "recommended": false,
        "tag": "Direct Ride",
        "price": {
          "currency": "MAD",
          "min": 105,
          "max": 155,
          "unit": "per-ride",
          "meterExpected": false,
          "priceNote": "Palmeraie sits near/beyond the urban meter zone: expect 105–155 MAD agreed upfront by day. Confirm the price before getting in.",
          "nightSurchargeNote": "+50% legal night tariff after 20:00 (~160–235 MAD).",
          "nightSurchargePercent": 50,
          "nightMin": 160,
          "nightMax": 235,
          "fairPriceThresholdMad": 225
        },
        "durationMinutes": {
          "min": 32,
          "max": 54
        },
        "distanceKm": 14.5,
        "comfort": 4,
        "availability": "limited",
        "maxPassengers": 3,
        "luggageFit": "cabin",
        "recommendedForGroups": false,
        "info": "Door-to-door boulevard ride between Palmeraie and Azli. Max 3 passengers per petit taxi.",
        "pickupPoint": "Resort lobby gate / Circuit de la Palmeraie",
        "dropoffPoint": "Souk Azli / Azli Sud"
      },
      {
        "id": "mk-pal-az-app",
        "mode": "ride-app",
        "label": "Ride-Hailing App (inDrive / Roby / Uber)",
        "recommended": true,
        "tag": "Best Overall",
        "price": {
          "currency": "MAD",
          "min": 115,
          "max": 200,
          "unit": "per-ride",
          "meterExpected": false,
          "priceNote": "inDrive (cash bid) usually sits near 115–158 MAD; Roby adds a ~15 MAD dispatch fee on top of metered taxis; Uber uses licensed cars at higher upfront fares.",
          "nightSurchargeNote": "Late-night demand pushes app fares to ~150–270 MAD.",
          "nightSurchargePercent": 30,
          "nightMin": 150,
          "nightMax": 270,
          "fairPriceThresholdMad": 250
        },
        "durationMinutes": {
          "min": 32,
          "max": 60
        },
        "distanceKm": 14.5,
        "comfort": 4,
        "availability": "frequent",
        "maxPassengers": 4,
        "luggageFit": "cabin",
        "recommendedForGroups": false,
        "operatorsOrApps": [
          "inDrive",
          "Roby",
          "Uber"
        ],
        "info": "Very useful for return pickups when cruising street taxis are hard to find. Set your pin 1–2 blocks away from any official taxi rank.",
        "pickupPoint": "Resort lobby gate / Circuit de la Palmeraie",
        "dropoffPoint": "Souk Azli / Azli Sud"
      },
      {
        "id": "mk-pal-az-bus-edge",
        "mode": "city-bus",
        "label": "Marrakech Hafila Bus (Route de Fès Edge Only)",
        "tag": "Cheapest",
        "price": {
          "currency": "MAD",
          "min": 5,
          "max": 10,
          "unit": "per-person",
          "priceNote": "4–5 MAD per urban bus segment (cash/coins). Buses only serve the outer Route de Fès / Annakhil edges—not deep inside golf resorts or villas.",
          "nightSurchargeNote": "Daytime only for practical Palmeraie access; use a taxi or private car after dark.",
          "nightSurchargePercent": 0,
          "nightMin": 5,
          "nightMax": 10
        },
        "durationMinutes": {
          "min": 40,
          "max": 75
        },
        "distanceKm": 16.7,
        "comfort": 2,
        "availability": "daytime-only",
        "maxPassengers": 40,
        "luggageFit": "hand-bag",
        "recommendedForGroups": false,
        "operatorsOrApps": [
          "Marrakech Hafila (Supratours / ONCF)"
        ],
        "info": "Budget daytime option only; expect a walk or short taxi hop from the main highway edge to your actual villa or resort gate.",
        "pickupPoint": "Route de Fès / Palmeraie edge (limited service)",
        "dropoffPoint": "Souk Azli / Azli Sud"
      },
      {
        "id": "mk-pal-az-private",
        "mode": "private-transfer",
        "label": "Private Car / Minivan (Pre-Booked)",
        "tag": "With Luggage",
        "price": {
          "currency": "MAD",
          "min": 250,
          "max": 330,
          "unit": "per-car",
          "meterExpected": false,
          "priceNote": "Negotiated or pre-booked per car (covers 4–6 passengers and large suitcases). Especially practical when departing Palmeraie.",
          "nightSurchargeNote": "Slightly higher after 20:00 (~290–395 MAD).",
          "nightSurchargePercent": 15,
          "nightMin": 290,
          "nightMax": 395
        },
        "durationMinutes": {
          "min": 32,
          "max": 54
        },
        "distanceKm": 14.5,
        "comfort": 5,
        "availability": "book-ahead",
        "maxPassengers": 6,
        "luggageFit": "large-suitcases",
        "recommendedForGroups": true,
        "info": "Best choice for 4+ guests (petit taxis only hold 3), heavy suitcases, families, or guaranteed late-night return pickup.",
        "pickupPoint": "Resort lobby gate / Circuit de la Palmeraie",
        "dropoffPoint": "Souk Azli / Azli Sud"
      }
    ],
    "guides": [
      {
        "stepNumber": 1,
        "title": "Leave from Resort lobby gate / Circuit de la Palmeraie",
        "description": "Step onto a main moving avenue near Resort lobby gate / Circuit de la Palmeraie—avoid standing directly next to parked taxi ranks if calling a ride app.",
        "landmarkOrStop": "Resort lobby gate / Circuit de la Palmeraie"
      },
      {
        "stepNumber": 2,
        "title": "Confirm Upfront Fare or Call App",
        "description": "Because Palmeraie lies near/past the urban meter perimeter, agree on 105–155 MAD by day (160–235 MAD after 20:00) before departing—or book inDrive / Roby / Uber."
      },
      {
        "stepNumber": 3,
        "title": "Arrive at Souk Azli / Azli Sud",
        "description": "Keep small coins and 20 MAD notes ready—drivers often claim they cannot break 100 or 200 MAD bills.",
        "landmarkOrStop": "Souk Azli / Azli Sud"
      }
    ],
    "advices": [
      {
        "id": "mk-pal-az-meter",
        "type": "scam-alert",
        "title": "Watch Outer-Zone Flat-Rate Quotes",
        "message": "Resort-gate taxis often quote 150–250+ MAD for rides that should sit closer to 105–155 MAD by day. Check ride-app pricing or pre-book a return pickup."
      },
      {
        "id": "mk-pal-az-night",
        "type": "night",
        "title": "Legal +50% Night Tariff After 20:00",
        "message": "Marrakech petit taxis switch to Tariff 2 (+50%) between 20:00 and 06:00, bringing this trip to roughly 160–235 MAD. Carry small bills for easy payment."
      },
      {
        "id": "mk-pal-az-return",
        "type": "tip",
        "title": "Plan Your Return Pickup Early",
        "message": "Empty street taxis can be scarce deep inside Palmeraie and Azli. Save your driver’s WhatsApp number, use inDrive/Uber, or walk out to the main boulevard."
      }
    ],
    "taxiFareCheck": {
      "dayFairMinMad": 105,
      "dayFairMaxMad": 155,
      "nightFairMinMad": 160,
      "nightFairMaxMad": 235,
      "overchargeDayMad": 225,
      "overchargeNightMad": 335,
      "note": "Palmeraie rides are normally agreed upfront—check inDrive/Uber to benchmark the quote."
    },
    "driverCard": {
      "destinationFrench": "Azli (Souk Azli / Azli Sud)",
      "destinationArabic": "أزلي (سوق أزلي / أزلي الجنوبي)",
      "destinationPhonetic": "Azli",
      "nearestGateFrench": "Souk Azli / Azli Sud",
      "nearestGateArabic": "سوق أزلي / أزلي الجنوبي",
      "meterPhraseFrench": "Quel est votre prix aller simple s’il vous plaît ?",
      "meterPhraseArabic": "بشحال التوصيلة عافاك؟",
      "landmarkTipFrench": "Près d’Iziki et Hay Hassani, côté Souk Azli"
    },
    "privateTransferRecommendedWhen": "4+ passengers (petit taxis only hold 3), large suitcases, late-night trips, or deep resort pickups.",
    "categoryNotes": {
      "stays": "Full vehicle access on both ends makes door-to-door luggage transfers easy—use a private car or minivan if carrying 3+ big suitcases or travelling with 4+ guests.",
      "eats": "Going out for dinner after 20:00? Budget for the +50% legal night taxi rate (~160–235 MAD) and confirm your ride-app pickup pin on a lit main avenue.",
      "things-to-do": "For quad, camel, or golf activities in Palmeraie, confirm whether round-trip transport is included before booking a standalone ride.",
      "shops": "If carrying bulky shopping bags, use a direct petit taxi or ride app rather than switching buses with parcels."
    }
  },
  {
    "id": "marrakech:semlalia->victor-hugo",
    "cityId": "marrakech",
    "fromNeighborhood": "Semlalia",
    "toNeighborhood": "Victor Hugo",
    "bidirectional": true,
    "estimatedDistanceKm": 1.4,
    "summary": "About 1.4 km between Semlalia and Victor Hugo (6–12 min by car). A metered beige petit taxi runs ~12–20 MAD by day (+50% after 20:00).",
    "options": [
      {
        "id": "mk-sem-vh-walk",
        "mode": "walk",
        "label": "Walk between Semlalia and Victor Hugo",
        "recommended": true,
        "tag": "Best Overall",
        "price": {
          "currency": "MAD",
          "fixed": 0,
          "unit": "per-person",
          "priceNote": "Free on foot.",
          "nightMin": 0,
          "nightMax": 0,
          "nightSurchargePercent": 0
        },
        "durationMinutes": {
          "min": 17,
          "max": 21
        },
        "distanceKm": 1.4,
        "comfort": 4,
        "availability": "always",
        "maxPassengers": 10,
        "luggageFit": "hand-bag",
        "recommendedForGroups": false,
        "info": "Straightforward 17–21 min urban walk linking Faculté des Sciences Semlalia / Av. Abdelkrim El Khattabi and Lycée Victor Hugo / Route de Targa. Avoid midday heat in summer.",
        "pickupPoint": "Avenue Abdelkrim El Khattabi / Rond-point Semlalia",
        "dropoffPoint": "Lycée Victor Hugo / Route de Targa"
      },
      {
        "id": "mk-sem-vh-taxi",
        "mode": "petit-taxi",
        "label": "Beige Petit Taxi (Metered)",
        "recommended": false,
        "tag": "Fastest",
        "price": {
          "currency": "MAD",
          "min": 12,
          "max": 20,
          "unit": "per-ride",
          "meterExpected": true,
          "priceNote": "Official meter estimate (~7 MAD min day, ~5–5.5 MAD/km). Parked drivers may quote higher flat rates—flag a moving cab and say \"Compteur, afak.\"",
          "nightSurchargeNote": "+50% legal night tariff after 20:00 (~20–30 MAD).",
          "nightSurchargePercent": 50,
          "nightMin": 20,
          "nightMax": 30,
          "fairPriceThresholdMad": 30
        },
        "durationMinutes": {
          "min": 6,
          "max": 12
        },
        "distanceKm": 1.4,
        "comfort": 4,
        "availability": "always",
        "maxPassengers": 3,
        "luggageFit": "cabin",
        "recommendedForGroups": false,
        "info": "Door-to-door boulevard ride between Semlalia and Victor Hugo. Max 3 passengers per petit taxi.",
        "pickupPoint": "Avenue Abdelkrim El Khattabi / Rond-point Semlalia",
        "dropoffPoint": "Lycée Victor Hugo / Route de Targa"
      },
      {
        "id": "mk-sem-vh-app",
        "mode": "ride-app",
        "label": "Ride-Hailing App (inDrive / Roby / Uber)",
        "recommended": false,
        "tag": "No Haggling",
        "price": {
          "currency": "MAD",
          "min": 15,
          "max": 30,
          "unit": "per-ride",
          "meterExpected": false,
          "priceNote": "inDrive (cash bid) usually sits near 15–23 MAD; Roby adds a ~15 MAD dispatch fee on top of metered taxis; Uber uses licensed cars at higher upfront fares.",
          "nightSurchargeNote": "Late-night demand pushes app fares to ~20–40 MAD.",
          "nightSurchargePercent": 30,
          "nightMin": 20,
          "nightMax": 40,
          "fairPriceThresholdMad": 40
        },
        "durationMinutes": {
          "min": 6,
          "max": 18
        },
        "distanceKm": 1.4,
        "comfort": 4,
        "availability": "frequent",
        "maxPassengers": 4,
        "luggageFit": "cabin",
        "recommendedForGroups": false,
        "operatorsOrApps": [
          "inDrive",
          "Roby",
          "Uber"
        ],
        "info": "Good way to avoid meter arguments. Move 1–2 blocks away from parked taxi stands when calling an inDrive driver.",
        "pickupPoint": "Avenue Abdelkrim El Khattabi / Rond-point Semlalia",
        "dropoffPoint": "Lycée Victor Hugo / Route de Targa"
      },
      {
        "id": "mk-sem-vh-bus",
        "mode": "city-bus",
        "label": "Marrakech Hafila City Bus (Transfer via Bab Doukkala or Arset El Bilk)",
        "tag": "Budget",
        "price": {
          "currency": "MAD",
          "fixed": 10,
          "unit": "per-person",
          "priceNote": "Requires 2 buses (~4–5 MAD each, cash/coins on board) switching at Bab Doukkala, Place 16 Novembre, or Arset El Bilk.",
          "nightSurchargeNote": "No reliable late-night service after ~22:00–23:00; switch to a taxi or ride app.",
          "nightSurchargePercent": 0,
          "nightMin": 10,
          "nightMax": 10
        },
        "durationMinutes": {
          "min": 25,
          "max": 55
        },
        "distanceKm": 1.6,
        "comfort": 2,
        "availability": "frequent",
        "maxPassengers": 40,
        "luggageFit": "hand-bag",
        "recommendedForGroups": false,
        "operatorsOrApps": [
          "Marrakech Hafila (Supratours / ONCF)"
        ],
        "info": "Take 1 or 12 toward central Marrakech, then switch to 16. Best for light bags only.",
        "pickupPoint": "Faculté des Sciences Semlalia",
        "dropoffPoint": "Lycée Victor Hugo / Route de Targa"
      }
    ],
    "guides": [
      {
        "stepNumber": 1,
        "title": "Leave from Avenue Abdelkrim El Khattabi / Rond-point Semlalia",
        "description": "Step onto a main moving avenue near Avenue Abdelkrim El Khattabi / Rond-point Semlalia—avoid standing directly next to parked taxi ranks if calling a ride app.",
        "landmarkOrStop": "Avenue Abdelkrim El Khattabi / Rond-point Semlalia"
      },
      {
        "stepNumber": 2,
        "title": "Confirm the Meter Before Moving",
        "description": "Show the French/Darija driver card and say \"Compteur, afak\" (Meter, please). Expected daytime fare is ~12–20 MAD (+50% after 20:00)."
      },
      {
        "stepNumber": 3,
        "title": "Arrive at Lycée Victor Hugo / Route de Targa",
        "description": "Keep small coins and 20 MAD notes ready—drivers often claim they cannot break 100 or 200 MAD bills.",
        "landmarkOrStop": "Lycée Victor Hugo / Route de Targa"
      }
    ],
    "advices": [
      {
        "id": "mk-sem-vh-meter",
        "type": "scam-alert",
        "title": "Skip Meter-Refusing Parked Taxis",
        "message": "If a parked driver refuses the meter and demands over 30 MAD by day (50 MAD at night), step out and hail the next moving beige cab or use Roby/inDrive."
      },
      {
        "id": "mk-sem-vh-night",
        "type": "night",
        "title": "Legal +50% Night Tariff After 20:00",
        "message": "Marrakech petit taxis switch to Tariff 2 (+50%) between 20:00 and 06:00, bringing this trip to roughly 20–30 MAD. Carry small bills for easy payment."
      }
    ],
    "taxiFareCheck": {
      "dayFairMinMad": 12,
      "dayFairMaxMad": 20,
      "nightFairMinMad": 20,
      "nightFairMaxMad": 30,
      "overchargeDayMad": 30,
      "overchargeNightMad": 50,
      "note": "Beige petit taxis must use the meter within Marrakech city limits (+50% Tariff 2 after 20:00)."
    },
    "driverCard": {
      "destinationFrench": "Quartier Victor Hugo (Lycée Victor Hugo)",
      "destinationArabic": "حي فيكتور هوجو (ثانوية فيكتور هوجو)",
      "destinationPhonetic": "Victor Hugo",
      "nearestGateFrench": "Lycée Victor Hugo / Route de Targa",
      "nearestGateArabic": "ثانوية فيكتور هوجو / طريق تاركة",
      "meterPhraseFrench": "Le compteur s’il vous plaît",
      "meterPhraseArabic": "شعل الكونتور عافاك",
      "landmarkTipFrench": "À l’ouest de Guéliz sur la Route de Targa"
    },
    "categoryNotes": {
      "stays": "Full vehicle access on both ends makes door-to-door luggage transfers easy—use a private car or minivan if carrying 3+ big suitcases or travelling with 4+ guests.",
      "eats": "Going out for dinner after 20:00? Budget for the +50% legal night taxi rate (~20–30 MAD) and confirm your ride-app pickup pin on a lit main avenue.",
      "things-to-do": "Expect roughly 6–12 min door-to-door outside peak afternoon rush hour (17:30–19:30).",
      "shops": "If carrying bulky shopping bags, use a direct petit taxi or ride app rather than switching buses with parcels."
    }
  },
  {
    "id": "marrakech:semlalia->targa",
    "cityId": "marrakech",
    "fromNeighborhood": "Semlalia",
    "toNeighborhood": "Targa",
    "bidirectional": true,
    "estimatedDistanceKm": 4.5,
    "summary": "About 4.5 km between Semlalia and Targa (11–20 min by car). A metered beige petit taxi runs ~24–38 MAD by day (+50% after 20:00).",
    "options": [
      {
        "id": "mk-sem-tar-taxi",
        "mode": "petit-taxi",
        "label": "Beige Petit Taxi (Metered)",
        "recommended": true,
        "tag": "Best Overall",
        "price": {
          "currency": "MAD",
          "min": 24,
          "max": 38,
          "unit": "per-ride",
          "meterExpected": true,
          "priceNote": "Official meter estimate (~7 MAD min day, ~5–5.5 MAD/km). Parked drivers may quote higher flat rates—flag a moving cab and say \"Compteur, afak.\"",
          "nightSurchargeNote": "+50% legal night tariff after 20:00 (~35–55 MAD).",
          "nightSurchargePercent": 50,
          "nightMin": 35,
          "nightMax": 55,
          "fairPriceThresholdMad": 55
        },
        "durationMinutes": {
          "min": 11,
          "max": 20
        },
        "distanceKm": 4.5,
        "comfort": 4,
        "availability": "always",
        "maxPassengers": 3,
        "luggageFit": "cabin",
        "recommendedForGroups": false,
        "info": "Door-to-door boulevard ride between Semlalia and Targa. Max 3 passengers per petit taxi.",
        "pickupPoint": "Avenue Abdelkrim El Khattabi / Rond-point Semlalia",
        "dropoffPoint": "Carrefour Targa / Entrée Targa"
      },
      {
        "id": "mk-sem-tar-app",
        "mode": "ride-app",
        "label": "Ride-Hailing App (inDrive / Roby / Uber)",
        "recommended": false,
        "tag": "No Haggling",
        "price": {
          "currency": "MAD",
          "min": 25,
          "max": 55,
          "unit": "per-ride",
          "meterExpected": false,
          "priceNote": "inDrive (cash bid) usually sits near 25–40 MAD; Roby adds a ~15 MAD dispatch fee on top of metered taxis; Uber uses licensed cars at higher upfront fares.",
          "nightSurchargeNote": "Late-night demand pushes app fares to ~35–75 MAD.",
          "nightSurchargePercent": 30,
          "nightMin": 35,
          "nightMax": 75,
          "fairPriceThresholdMad": 70
        },
        "durationMinutes": {
          "min": 11,
          "max": 26
        },
        "distanceKm": 4.5,
        "comfort": 4,
        "availability": "frequent",
        "maxPassengers": 4,
        "luggageFit": "cabin",
        "recommendedForGroups": false,
        "operatorsOrApps": [
          "inDrive",
          "Roby",
          "Uber"
        ],
        "info": "Very useful for return pickups when cruising street taxis are hard to find. Set your pin 1–2 blocks away from any official taxi rank.",
        "pickupPoint": "Avenue Abdelkrim El Khattabi / Rond-point Semlalia",
        "dropoffPoint": "Carrefour Targa / Entrée Targa"
      },
      {
        "id": "mk-sem-tar-bus",
        "mode": "city-bus",
        "label": "Marrakech Hafila City Bus (Transfer via Bab Doukkala or Arset El Bilk)",
        "tag": "Cheapest",
        "price": {
          "currency": "MAD",
          "fixed": 10,
          "unit": "per-person",
          "priceNote": "Requires 2 buses (~4–5 MAD each, cash/coins on board) switching at Bab Doukkala, Place 16 Novembre, or Arset El Bilk.",
          "nightSurchargeNote": "No reliable late-night service after ~22:00–23:00; switch to a taxi or ride app.",
          "nightSurchargePercent": 0,
          "nightMin": 10,
          "nightMax": 10
        },
        "durationMinutes": {
          "min": 30,
          "max": 60
        },
        "distanceKm": 5.2,
        "comfort": 2,
        "availability": "frequent",
        "maxPassengers": 40,
        "luggageFit": "hand-bag",
        "recommendedForGroups": false,
        "operatorsOrApps": [
          "Marrakech Hafila (Supratours / ONCF)"
        ],
        "info": "Take 1 or 12 toward central Marrakech, then switch to 10 or 16. Best for light bags only.",
        "pickupPoint": "Faculté des Sciences Semlalia",
        "dropoffPoint": "Entrée Targa / Carrefour Targa"
      },
      {
        "id": "mk-sem-tar-private",
        "mode": "private-transfer",
        "label": "Private Car / Minivan (Pre-Booked)",
        "tag": "With Luggage",
        "price": {
          "currency": "MAD",
          "min": 90,
          "max": 150,
          "unit": "per-car",
          "meterExpected": false,
          "priceNote": "Negotiated or pre-booked per car (covers 4–6 passengers and large suitcases). Especially practical when departing Targa.",
          "nightSurchargeNote": "Slightly higher after 20:00 (~105–180 MAD).",
          "nightSurchargePercent": 15,
          "nightMin": 105,
          "nightMax": 180
        },
        "durationMinutes": {
          "min": 11,
          "max": 20
        },
        "distanceKm": 4.5,
        "comfort": 5,
        "availability": "book-ahead",
        "maxPassengers": 6,
        "luggageFit": "large-suitcases",
        "recommendedForGroups": true,
        "info": "Best choice for 4+ guests (petit taxis only hold 3), heavy suitcases, families, or guaranteed late-night return pickup.",
        "pickupPoint": "Avenue Abdelkrim El Khattabi / Rond-point Semlalia",
        "dropoffPoint": "Carrefour Targa / Entrée Targa"
      }
    ],
    "guides": [
      {
        "stepNumber": 1,
        "title": "Leave from Avenue Abdelkrim El Khattabi / Rond-point Semlalia",
        "description": "Step onto a main moving avenue near Avenue Abdelkrim El Khattabi / Rond-point Semlalia—avoid standing directly next to parked taxi ranks if calling a ride app.",
        "landmarkOrStop": "Avenue Abdelkrim El Khattabi / Rond-point Semlalia"
      },
      {
        "stepNumber": 2,
        "title": "Confirm the Meter Before Moving",
        "description": "Show the French/Darija driver card and say \"Compteur, afak\" (Meter, please). Expected daytime fare is ~24–38 MAD (+50% after 20:00)."
      },
      {
        "stepNumber": 3,
        "title": "Arrive at Carrefour Targa / Entrée Targa",
        "description": "Keep small coins and 20 MAD notes ready—drivers often claim they cannot break 100 or 200 MAD bills.",
        "landmarkOrStop": "Carrefour Targa / Entrée Targa"
      }
    ],
    "advices": [
      {
        "id": "mk-sem-tar-meter",
        "type": "scam-alert",
        "title": "Skip Meter-Refusing Parked Taxis",
        "message": "If a parked driver refuses the meter and demands over 55 MAD by day (85 MAD at night), step out and hail the next moving beige cab or use Roby/inDrive."
      },
      {
        "id": "mk-sem-tar-night",
        "type": "night",
        "title": "Legal +50% Night Tariff After 20:00",
        "message": "Marrakech petit taxis switch to Tariff 2 (+50%) between 20:00 and 06:00, bringing this trip to roughly 35–55 MAD. Carry small bills for easy payment."
      },
      {
        "id": "mk-sem-tar-return",
        "type": "tip",
        "title": "Plan Your Return Pickup Early",
        "message": "Empty street taxis can be scarce deep inside Targa. Save your driver’s WhatsApp number, use inDrive/Uber, or walk out to the main boulevard."
      }
    ],
    "taxiFareCheck": {
      "dayFairMinMad": 24,
      "dayFairMaxMad": 38,
      "nightFairMinMad": 35,
      "nightFairMaxMad": 55,
      "overchargeDayMad": 55,
      "overchargeNightMad": 85,
      "note": "Beige petit taxis must use the meter within Marrakech city limits (+50% Tariff 2 after 20:00)."
    },
    "driverCard": {
      "destinationFrench": "Targa (Carrefour Targa / Route de Targa)",
      "destinationArabic": "تاركة (كارفور تاركة / طريق تاركة)",
      "destinationPhonetic": "Targa",
      "nearestGateFrench": "Carrefour Targa / Warda Targa",
      "nearestGateArabic": "كارفور تاركة / وردة تاركة",
      "meterPhraseFrench": "Le compteur s’il vous plaît",
      "meterPhraseArabic": "شعل الكونتور عافاك",
      "landmarkTipFrench": "Préciser Carrefour Targa ou le nom de la résidence"
    },
    "privateTransferRecommendedWhen": "4+ passengers (petit taxis only hold 3), large suitcases, late-night trips, or deep resort pickups.",
    "categoryNotes": {
      "stays": "Full vehicle access on both ends makes door-to-door luggage transfers easy—use a private car or minivan if carrying 3+ big suitcases or travelling with 4+ guests.",
      "eats": "Going out for dinner after 20:00? Budget for the +50% legal night taxi rate (~35–55 MAD) and confirm your ride-app pickup pin on a lit main avenue.",
      "things-to-do": "Expect roughly 11–20 min door-to-door outside peak afternoon rush hour (17:30–19:30).",
      "shops": "If carrying bulky shopping bags, use a direct petit taxi or ride app rather than switching buses with parcels."
    }
  },
  {
    "id": "marrakech:semlalia->sidi-youssef-ben-ali",
    "cityId": "marrakech",
    "fromNeighborhood": "Semlalia",
    "toNeighborhood": "Sidi Youssef Ben Ali",
    "bidirectional": true,
    "estimatedDistanceKm": 7.9,
    "summary": "About 7.9 km between Semlalia and Sidi Youssef Ben Ali (19–32 min by car). A metered beige petit taxi runs ~36–56 MAD by day (+50% after 20:00).",
    "options": [
      {
        "id": "mk-sem-syba-taxi",
        "mode": "petit-taxi",
        "label": "Beige Petit Taxi (Metered)",
        "recommended": true,
        "tag": "Best Overall",
        "price": {
          "currency": "MAD",
          "min": 36,
          "max": 56,
          "unit": "per-ride",
          "meterExpected": true,
          "priceNote": "Official meter estimate (~7 MAD min day, ~5–5.5 MAD/km). Parked drivers may quote higher flat rates—flag a moving cab and say \"Compteur, afak.\"",
          "nightSurchargeNote": "+50% legal night tariff after 20:00 (~55–85 MAD).",
          "nightSurchargePercent": 50,
          "nightMin": 55,
          "nightMax": 85,
          "fairPriceThresholdMad": 80
        },
        "durationMinutes": {
          "min": 19,
          "max": 32
        },
        "distanceKm": 7.9,
        "comfort": 4,
        "availability": "always",
        "maxPassengers": 3,
        "luggageFit": "cabin",
        "recommendedForGroups": false,
        "info": "Door-to-door boulevard ride between Semlalia and Sidi Youssef Ben Ali. Max 3 passengers per petit taxi.",
        "pickupPoint": "Avenue Abdelkrim El Khattabi / Rond-point Semlalia",
        "dropoffPoint": "Avenue Al Moussalla / Bab Aghmat / Marché SYBA"
      },
      {
        "id": "mk-sem-syba-app",
        "mode": "ride-app",
        "label": "Ride-Hailing App (inDrive / Roby / Uber)",
        "recommended": false,
        "tag": "No Haggling",
        "price": {
          "currency": "MAD",
          "min": 40,
          "max": 75,
          "unit": "per-ride",
          "meterExpected": false,
          "priceNote": "inDrive (cash bid) usually sits near 40–58 MAD; Roby adds a ~15 MAD dispatch fee on top of metered taxis; Uber uses licensed cars at higher upfront fares.",
          "nightSurchargeNote": "Late-night demand pushes app fares to ~50–100 MAD.",
          "nightSurchargePercent": 30,
          "nightMin": 50,
          "nightMax": 100,
          "fairPriceThresholdMad": 95
        },
        "durationMinutes": {
          "min": 19,
          "max": 38
        },
        "distanceKm": 7.9,
        "comfort": 4,
        "availability": "frequent",
        "maxPassengers": 4,
        "luggageFit": "cabin",
        "recommendedForGroups": false,
        "operatorsOrApps": [
          "inDrive",
          "Roby",
          "Uber"
        ],
        "info": "Good way to avoid meter arguments. Move 1–2 blocks away from parked taxi stands when calling an inDrive driver.",
        "pickupPoint": "Avenue Abdelkrim El Khattabi / Rond-point Semlalia",
        "dropoffPoint": "Avenue Al Moussalla / Bab Aghmat / Marché SYBA"
      },
      {
        "id": "mk-sem-syba-bus",
        "mode": "city-bus",
        "label": "Marrakech Hafila City Bus (Transfer via Bab Doukkala or Arset El Bilk)",
        "tag": "Cheapest",
        "price": {
          "currency": "MAD",
          "fixed": 10,
          "unit": "per-person",
          "priceNote": "Requires 2 buses (~4–5 MAD each, cash/coins on board) switching at Bab Doukkala, Place 16 Novembre, or Arset El Bilk.",
          "nightSurchargeNote": "No reliable late-night service after ~22:00–23:00; switch to a taxi or ride app.",
          "nightSurchargePercent": 0,
          "nightMin": 10,
          "nightMax": 10
        },
        "durationMinutes": {
          "min": 46,
          "max": 76
        },
        "distanceKm": 9.1,
        "comfort": 2,
        "availability": "frequent",
        "maxPassengers": 40,
        "luggageFit": "hand-bag",
        "recommendedForGroups": false,
        "operatorsOrApps": [
          "Marrakech Hafila (Supratours / ONCF)"
        ],
        "info": "Take 1 or 12 toward central Marrakech, then switch to 6 or 7. Best for light bags only.",
        "pickupPoint": "Faculté des Sciences Semlalia",
        "dropoffPoint": "Bab Aghmat / Marché SYBA"
      },
      {
        "id": "mk-sem-syba-private",
        "mode": "private-transfer",
        "label": "Private Car / Minivan (Pre-Booked)",
        "tag": "With Luggage",
        "price": {
          "currency": "MAD",
          "min": 100,
          "max": 160,
          "unit": "per-car",
          "meterExpected": false,
          "priceNote": "Negotiated or pre-booked per car (covers 4–6 passengers and large suitcases). Especially practical when departing outer districts.",
          "nightSurchargeNote": "Slightly higher after 20:00 (~115–190 MAD).",
          "nightSurchargePercent": 15,
          "nightMin": 115,
          "nightMax": 190
        },
        "durationMinutes": {
          "min": 19,
          "max": 32
        },
        "distanceKm": 7.9,
        "comfort": 5,
        "availability": "book-ahead",
        "maxPassengers": 6,
        "luggageFit": "large-suitcases",
        "recommendedForGroups": true,
        "info": "Best choice for 4+ guests (petit taxis only hold 3), heavy suitcases, families, or guaranteed late-night return pickup.",
        "pickupPoint": "Avenue Abdelkrim El Khattabi / Rond-point Semlalia",
        "dropoffPoint": "Avenue Al Moussalla / Bab Aghmat / Marché SYBA"
      }
    ],
    "guides": [
      {
        "stepNumber": 1,
        "title": "Leave from Avenue Abdelkrim El Khattabi / Rond-point Semlalia",
        "description": "Step onto a main moving avenue near Avenue Abdelkrim El Khattabi / Rond-point Semlalia—avoid standing directly next to parked taxi ranks if calling a ride app.",
        "landmarkOrStop": "Avenue Abdelkrim El Khattabi / Rond-point Semlalia"
      },
      {
        "stepNumber": 2,
        "title": "Confirm the Meter Before Moving",
        "description": "Show the French/Darija driver card and say \"Compteur, afak\" (Meter, please). Expected daytime fare is ~36–56 MAD (+50% after 20:00)."
      },
      {
        "stepNumber": 3,
        "title": "Arrive at Avenue Al Moussalla / Bab Aghmat / Marché SYBA",
        "description": "Keep small coins and 20 MAD notes ready—drivers often claim they cannot break 100 or 200 MAD bills.",
        "landmarkOrStop": "Avenue Al Moussalla / Bab Aghmat / Marché SYBA"
      }
    ],
    "advices": [
      {
        "id": "mk-sem-syba-meter",
        "type": "scam-alert",
        "title": "Skip Meter-Refusing Parked Taxis",
        "message": "If a parked driver refuses the meter and demands over 80 MAD by day (125 MAD at night), step out and hail the next moving beige cab or use Roby/inDrive."
      },
      {
        "id": "mk-sem-syba-night",
        "type": "night",
        "title": "Legal +50% Night Tariff After 20:00",
        "message": "Marrakech petit taxis switch to Tariff 2 (+50%) between 20:00 and 06:00, bringing this trip to roughly 55–85 MAD. Carry small bills for easy payment."
      }
    ],
    "taxiFareCheck": {
      "dayFairMinMad": 36,
      "dayFairMaxMad": 56,
      "nightFairMinMad": 55,
      "nightFairMaxMad": 85,
      "overchargeDayMad": 80,
      "overchargeNightMad": 125,
      "note": "Beige petit taxis must use the meter within Marrakech city limits (+50% Tariff 2 after 20:00)."
    },
    "driverCard": {
      "destinationFrench": "Sidi Youssef Ben Ali / SYBA (Bab Aghmat)",
      "destinationArabic": "سيدي يوسف بن علي (باب أغمات)",
      "destinationPhonetic": "Sidi Youssef Ben Ali",
      "nearestGateFrench": "Bab Aghmat / Av. Al Moussalla",
      "nearestGateArabic": "باب أغمات / شارع المصلى",
      "meterPhraseFrench": "Le compteur s’il vous plaît",
      "meterPhraseArabic": "شعل الكونتور عافاك",
      "landmarkTipFrench": "Juste après Bab Aghmat, de l’autre côté d’Oued Issil"
    },
    "privateTransferRecommendedWhen": "4+ passengers (petit taxis only hold 3), large suitcases, late-night trips, or deep resort pickups.",
    "categoryNotes": {
      "stays": "Full vehicle access on both ends makes door-to-door luggage transfers easy—use a private car or minivan if carrying 3+ big suitcases or travelling with 4+ guests.",
      "eats": "Going out for dinner after 20:00? Budget for the +50% legal night taxi rate (~55–85 MAD) and confirm your ride-app pickup pin on a lit main avenue.",
      "things-to-do": "Expect roughly 19–32 min door-to-door outside peak afternoon rush hour (17:30–19:30).",
      "shops": "If carrying bulky shopping bags, use a direct petit taxi or ride app rather than switching buses with parcels."
    }
  },
  {
    "id": "marrakech:semlalia->bab-aylen",
    "cityId": "marrakech",
    "fromNeighborhood": "Semlalia",
    "toNeighborhood": "Bab Aylen",
    "bidirectional": true,
    "estimatedDistanceKm": 5,
    "summary": "About 5 km between Semlalia and Bab Aylen (15–25 min by car). A metered beige petit taxi runs ~26–40 MAD by day (+50% after 20:00).",
    "options": [
      {
        "id": "mk-sem-ba-taxi",
        "mode": "petit-taxi",
        "label": "Beige Petit Taxi (Metered)",
        "recommended": true,
        "tag": "Best Overall",
        "price": {
          "currency": "MAD",
          "min": 26,
          "max": 40,
          "unit": "per-ride",
          "meterExpected": true,
          "priceNote": "Official meter estimate (~7 MAD min day, ~5–5.5 MAD/km). Parked drivers may quote higher flat rates—flag a moving cab and say \"Compteur, afak.\"",
          "nightSurchargeNote": "+50% legal night tariff after 20:00 (~40–60 MAD).",
          "nightSurchargePercent": 50,
          "nightMin": 40,
          "nightMax": 60,
          "fairPriceThresholdMad": 60
        },
        "durationMinutes": {
          "min": 15,
          "max": 25
        },
        "distanceKm": 5,
        "comfort": 4,
        "availability": "always",
        "maxPassengers": 3,
        "luggageFit": "cabin",
        "recommendedForGroups": false,
        "info": "Direct car ride between Avenue Abdelkrim El Khattabi / Rond-point Semlalia and Porte Bab Aylen / Triq Bab Aylen. allow 2–6 min on foot from the drivable end of Triq Bab Aylen into eastern riads",
        "pickupPoint": "Avenue Abdelkrim El Khattabi / Rond-point Semlalia",
        "dropoffPoint": "Porte Bab Aylen / Triq Bab Aylen"
      },
      {
        "id": "mk-sem-ba-app",
        "mode": "ride-app",
        "label": "Ride-Hailing App (inDrive / Roby / Uber)",
        "recommended": false,
        "tag": "No Haggling",
        "price": {
          "currency": "MAD",
          "min": 30,
          "max": 55,
          "unit": "per-ride",
          "meterExpected": false,
          "priceNote": "inDrive (cash bid) usually sits near 30–43 MAD; Roby adds a ~15 MAD dispatch fee on top of metered taxis; Uber uses licensed cars at higher upfront fares.",
          "nightSurchargeNote": "Late-night demand pushes app fares to ~40–75 MAD.",
          "nightSurchargePercent": 30,
          "nightMin": 40,
          "nightMax": 75,
          "fairPriceThresholdMad": 70
        },
        "durationMinutes": {
          "min": 15,
          "max": 31
        },
        "distanceKm": 5,
        "comfort": 4,
        "availability": "frequent",
        "maxPassengers": 4,
        "luggageFit": "cabin",
        "recommendedForGroups": false,
        "operatorsOrApps": [
          "inDrive",
          "Roby",
          "Uber"
        ],
        "info": "Good way to avoid meter arguments. Move 1–2 blocks away from parked taxi stands when calling an inDrive driver.",
        "pickupPoint": "Avenue Abdelkrim El Khattabi / Rond-point Semlalia",
        "dropoffPoint": "Porte Bab Aylen / Triq Bab Aylen"
      },
      {
        "id": "mk-sem-ba-bus",
        "mode": "city-bus",
        "label": "Marrakech Hafila City Bus (Transfer via Bab Doukkala or Arset El Bilk)",
        "tag": "Cheapest",
        "price": {
          "currency": "MAD",
          "fixed": 10,
          "unit": "per-person",
          "priceNote": "Requires 2 buses (~4–5 MAD each, cash/coins on board) switching at Bab Doukkala, Place 16 Novembre, or Arset El Bilk.",
          "nightSurchargeNote": "No reliable late-night service after ~22:00–23:00; switch to a taxi or ride app.",
          "nightSurchargePercent": 0,
          "nightMin": 10,
          "nightMax": 10
        },
        "durationMinutes": {
          "min": 33,
          "max": 63
        },
        "distanceKm": 5.8,
        "comfort": 2,
        "availability": "frequent",
        "maxPassengers": 40,
        "luggageFit": "hand-bag",
        "recommendedForGroups": false,
        "operatorsOrApps": [
          "Marrakech Hafila (Supratours / ONCF)"
        ],
        "info": "Take 1 or 12 toward central Marrakech, then switch to 2 or 20. Best for light bags only.",
        "pickupPoint": "Faculté des Sciences Semlalia",
        "dropoffPoint": "Porte Bab Aylen"
      },
      {
        "id": "mk-sem-ba-private",
        "mode": "private-transfer",
        "label": "Private Car / Minivan (Pre-Booked)",
        "tag": "With Luggage",
        "price": {
          "currency": "MAD",
          "min": 90,
          "max": 150,
          "unit": "per-car",
          "meterExpected": false,
          "priceNote": "Negotiated or pre-booked per car (covers 4–6 passengers and large suitcases). Especially practical when departing outer districts.",
          "nightSurchargeNote": "Slightly higher after 20:00 (~105–180 MAD).",
          "nightSurchargePercent": 15,
          "nightMin": 105,
          "nightMax": 180
        },
        "durationMinutes": {
          "min": 15,
          "max": 25
        },
        "distanceKm": 5,
        "comfort": 5,
        "availability": "book-ahead",
        "maxPassengers": 6,
        "luggageFit": "large-suitcases",
        "recommendedForGroups": true,
        "info": "Best choice for 4+ guests (petit taxis only hold 3), heavy suitcases, families, or guaranteed late-night return pickup.",
        "pickupPoint": "Avenue Abdelkrim El Khattabi / Rond-point Semlalia",
        "dropoffPoint": "Porte Bab Aylen / Triq Bab Aylen"
      }
    ],
    "guides": [
      {
        "stepNumber": 1,
        "title": "Leave from Avenue Abdelkrim El Khattabi / Rond-point Semlalia",
        "description": "Step onto a main moving avenue near Avenue Abdelkrim El Khattabi / Rond-point Semlalia—avoid standing directly next to parked taxi ranks if calling a ride app.",
        "landmarkOrStop": "Avenue Abdelkrim El Khattabi / Rond-point Semlalia"
      },
      {
        "stepNumber": 2,
        "title": "Confirm the Meter Before Moving",
        "description": "Show the French/Darija driver card and say \"Compteur, afak\" (Meter, please). Expected daytime fare is ~26–40 MAD (+50% after 20:00)."
      },
      {
        "stepNumber": 3,
        "title": "Arrive at Porte Bab Aylen / Triq Bab Aylen",
        "description": "Have the driver stop at Porte Bab Aylen / Triq Bab Aylen (allow 2–6 min on foot from the drivable end of Triq Bab Aylen into eastern riads).",
        "landmarkOrStop": "Porte Bab Aylen / Triq Bab Aylen"
      }
    ],
    "advices": [
      {
        "id": "mk-sem-ba-meter",
        "type": "scam-alert",
        "title": "Skip Meter-Refusing Parked Taxis",
        "message": "If a parked driver refuses the meter and demands over 60 MAD by day (90 MAD at night), step out and hail the next moving beige cab or use Roby/inDrive."
      },
      {
        "id": "mk-sem-ba-night",
        "type": "night",
        "title": "Legal +50% Night Tariff After 20:00",
        "message": "Marrakech petit taxis switch to Tariff 2 (+50%) between 20:00 and 06:00, bringing this trip to roughly 40–60 MAD. Carry small bills for easy payment."
      }
    ],
    "taxiFareCheck": {
      "dayFairMinMad": 26,
      "dayFairMaxMad": 40,
      "nightFairMinMad": 40,
      "nightFairMaxMad": 60,
      "overchargeDayMad": 60,
      "overchargeNightMad": 90,
      "note": "Beige petit taxis must use the meter within Marrakech city limits (+50% Tariff 2 after 20:00)."
    },
    "driverCard": {
      "destinationFrench": "Bab Aylen (Porte Bab Aylen)",
      "destinationArabic": "باب أيلان (مدخل باب أيلان)",
      "destinationPhonetic": "Bab Aylen",
      "nearestGateFrench": "Porte Bab Aylen / Triq Bab Aylen",
      "nearestGateArabic": "باب أيلان / طريق باب أيلان",
      "meterPhraseFrench": "Le compteur s’il vous plaît",
      "meterPhraseArabic": "شعل الكونتور عافاك",
      "landmarkTipFrench": "Porte est de la Médina, côté Ben Saleh"
    },
    "privateTransferRecommendedWhen": "4+ passengers (petit taxis only hold 3), large suitcases, late-night trips, or deep resort pickups.",
    "categoryNotes": {
      "stays": "For hotel or riad moves with rolling suitcases, use a taxi/private car between Avenue Abdelkrim El Khattabi / Rond-point Semlalia and Porte Bab Aylen / Triq Bab Aylen and arrange a handcart porter (20–30 MAD) on the Medina side if needed.",
      "eats": "Going out for dinner after 20:00? Budget for the +50% legal night taxi rate (~40–60 MAD) and confirm your ride-app pickup pin on a lit main avenue.",
      "things-to-do": "Expect roughly 15–25 min door-to-door outside peak afternoon rush hour (17:30–19:30).",
      "shops": "If carrying bulky shopping bags, use a direct petit taxi or ride app rather than switching buses with parcels."
    }
  },
  {
    "id": "marrakech:semlalia->daoudiate",
    "cityId": "marrakech",
    "fromNeighborhood": "Semlalia",
    "toNeighborhood": "Daoudiate",
    "bidirectional": true,
    "estimatedDistanceKm": 2.3,
    "summary": "About 2.3 km between Semlalia and Daoudiate (7–13 min by car). A metered beige petit taxi runs ~14–24 MAD by day (+50% after 20:00).",
    "options": [
      {
        "id": "mk-sem-dao-walk",
        "mode": "walk",
        "label": "Walk between Semlalia and Daoudiate",
        "recommended": false,
        "tag": "Cheapest",
        "price": {
          "currency": "MAD",
          "fixed": 0,
          "unit": "per-person",
          "priceNote": "Free on foot.",
          "nightMin": 0,
          "nightMax": 0,
          "nightSurchargePercent": 0
        },
        "durationMinutes": {
          "min": 28,
          "max": 35
        },
        "distanceKm": 2.3,
        "comfort": 3,
        "availability": "always",
        "maxPassengers": 10,
        "luggageFit": "hand-bag",
        "recommendedForGroups": false,
        "info": "Straightforward 28–35 min urban walk linking Faculté des Sciences Semlalia / Av. Abdelkrim El Khattabi and Avenue Allal El Fassi / Piscine Municipale / Takadoum. Avoid midday heat in summer.",
        "pickupPoint": "Avenue Abdelkrim El Khattabi / Rond-point Semlalia",
        "dropoffPoint": "Avenue Allal El Fassi / Piscine Municipale / Takadoum"
      },
      {
        "id": "mk-sem-dao-taxi",
        "mode": "petit-taxi",
        "label": "Beige Petit Taxi (Metered)",
        "recommended": true,
        "tag": "Best Overall",
        "price": {
          "currency": "MAD",
          "min": 14,
          "max": 24,
          "unit": "per-ride",
          "meterExpected": true,
          "priceNote": "Official meter estimate (~7 MAD min day, ~5–5.5 MAD/km). Parked drivers may quote higher flat rates—flag a moving cab and say \"Compteur, afak.\"",
          "nightSurchargeNote": "+50% legal night tariff after 20:00 (~20–35 MAD).",
          "nightSurchargePercent": 50,
          "nightMin": 20,
          "nightMax": 35,
          "fairPriceThresholdMad": 35
        },
        "durationMinutes": {
          "min": 7,
          "max": 13
        },
        "distanceKm": 2.3,
        "comfort": 4,
        "availability": "always",
        "maxPassengers": 3,
        "luggageFit": "cabin",
        "recommendedForGroups": false,
        "info": "Door-to-door boulevard ride between Semlalia and Daoudiate. Max 3 passengers per petit taxi.",
        "pickupPoint": "Avenue Abdelkrim El Khattabi / Rond-point Semlalia",
        "dropoffPoint": "Avenue Allal El Fassi / Piscine Municipale / Takadoum"
      },
      {
        "id": "mk-sem-dao-app",
        "mode": "ride-app",
        "label": "Ride-Hailing App (inDrive / Roby / Uber)",
        "recommended": false,
        "tag": "No Haggling",
        "price": {
          "currency": "MAD",
          "min": 15,
          "max": 35,
          "unit": "per-ride",
          "meterExpected": false,
          "priceNote": "inDrive (cash bid) usually sits near 15–25 MAD; Roby adds a ~15 MAD dispatch fee on top of metered taxis; Uber uses licensed cars at higher upfront fares.",
          "nightSurchargeNote": "Late-night demand pushes app fares to ~20–45 MAD.",
          "nightSurchargePercent": 30,
          "nightMin": 20,
          "nightMax": 45,
          "fairPriceThresholdMad": 45
        },
        "durationMinutes": {
          "min": 7,
          "max": 19
        },
        "distanceKm": 2.3,
        "comfort": 4,
        "availability": "frequent",
        "maxPassengers": 4,
        "luggageFit": "cabin",
        "recommendedForGroups": false,
        "operatorsOrApps": [
          "inDrive",
          "Roby",
          "Uber"
        ],
        "info": "Good way to avoid meter arguments. Move 1–2 blocks away from parked taxi stands when calling an inDrive driver.",
        "pickupPoint": "Avenue Abdelkrim El Khattabi / Rond-point Semlalia",
        "dropoffPoint": "Avenue Allal El Fassi / Piscine Municipale / Takadoum"
      },
      {
        "id": "mk-sem-dao-bus",
        "mode": "city-bus",
        "label": "Marrakech Hafila City Bus (Transfer via Bab Doukkala or Arset El Bilk)",
        "tag": "Cheapest",
        "price": {
          "currency": "MAD",
          "fixed": 10,
          "unit": "per-person",
          "priceNote": "Requires 2 buses (~4–5 MAD each, cash/coins on board) switching at Bab Doukkala, Place 16 Novembre, or Arset El Bilk.",
          "nightSurchargeNote": "No reliable late-night service after ~22:00–23:00; switch to a taxi or ride app.",
          "nightSurchargePercent": 0,
          "nightMin": 10,
          "nightMax": 10
        },
        "durationMinutes": {
          "min": 25,
          "max": 55
        },
        "distanceKm": 2.6,
        "comfort": 2,
        "availability": "frequent",
        "maxPassengers": 40,
        "luggageFit": "hand-bag",
        "recommendedForGroups": false,
        "operatorsOrApps": [
          "Marrakech Hafila (Supratours / ONCF)"
        ],
        "info": "Take 1 or 12 toward central Marrakech, then switch to 2 or 4. Best for light bags only.",
        "pickupPoint": "Faculté des Sciences Semlalia",
        "dropoffPoint": "Takadoum / Avenue Allal El Fassi"
      }
    ],
    "guides": [
      {
        "stepNumber": 1,
        "title": "Leave from Avenue Abdelkrim El Khattabi / Rond-point Semlalia",
        "description": "Step onto a main moving avenue near Avenue Abdelkrim El Khattabi / Rond-point Semlalia—avoid standing directly next to parked taxi ranks if calling a ride app.",
        "landmarkOrStop": "Avenue Abdelkrim El Khattabi / Rond-point Semlalia"
      },
      {
        "stepNumber": 2,
        "title": "Confirm the Meter Before Moving",
        "description": "Show the French/Darija driver card and say \"Compteur, afak\" (Meter, please). Expected daytime fare is ~14–24 MAD (+50% after 20:00)."
      },
      {
        "stepNumber": 3,
        "title": "Arrive at Avenue Allal El Fassi / Piscine Municipale / Takadoum",
        "description": "Keep small coins and 20 MAD notes ready—drivers often claim they cannot break 100 or 200 MAD bills.",
        "landmarkOrStop": "Avenue Allal El Fassi / Piscine Municipale / Takadoum"
      }
    ],
    "advices": [
      {
        "id": "mk-sem-dao-meter",
        "type": "scam-alert",
        "title": "Skip Meter-Refusing Parked Taxis",
        "message": "If a parked driver refuses the meter and demands over 35 MAD by day (55 MAD at night), step out and hail the next moving beige cab or use Roby/inDrive."
      },
      {
        "id": "mk-sem-dao-night",
        "type": "night",
        "title": "Legal +50% Night Tariff After 20:00",
        "message": "Marrakech petit taxis switch to Tariff 2 (+50%) between 20:00 and 06:00, bringing this trip to roughly 20–35 MAD. Carry small bills for easy payment."
      }
    ],
    "taxiFareCheck": {
      "dayFairMinMad": 14,
      "dayFairMaxMad": 24,
      "nightFairMinMad": 20,
      "nightFairMaxMad": 35,
      "overchargeDayMad": 35,
      "overchargeNightMad": 55,
      "note": "Beige petit taxis must use the meter within Marrakech city limits (+50% Tariff 2 after 20:00)."
    },
    "driverCard": {
      "destinationFrench": "Daoudiate (Av. Allal El Fassi / Takadoum)",
      "destinationArabic": "الداوديات (شارع علال الفاسي / التقدم)",
      "destinationPhonetic": "Daoudiate",
      "nearestGateFrench": "Piscine Municipale / Av. Allal El Fassi",
      "nearestGateArabic": "المسبح البلدي / شارع علال الفاسي",
      "meterPhraseFrench": "Le compteur s’il vous plaît",
      "meterPhraseArabic": "شعل الكونتور عافاك",
      "landmarkTipFrench": "Sur l’avenue Allal El Fassi, quartier Daoudiate"
    },
    "categoryNotes": {
      "stays": "Full vehicle access on both ends makes door-to-door luggage transfers easy—use a private car or minivan if carrying 3+ big suitcases or travelling with 4+ guests.",
      "eats": "Going out for dinner after 20:00? Budget for the +50% legal night taxi rate (~20–35 MAD) and confirm your ride-app pickup pin on a lit main avenue.",
      "things-to-do": "Expect roughly 7–13 min door-to-door outside peak afternoon rush hour (17:30–19:30).",
      "shops": "If carrying bulky shopping bags, use a direct petit taxi or ride app rather than switching buses with parcels."
    }
  },
  {
    "id": "marrakech:semlalia->mabrouka",
    "cityId": "marrakech",
    "fromNeighborhood": "Semlalia",
    "toNeighborhood": "Mabrouka",
    "bidirectional": true,
    "estimatedDistanceKm": 1.8,
    "summary": "About 1.8 km between Semlalia and Mabrouka (6–12 min by car). A metered beige petit taxi runs ~12–22 MAD by day (+50% after 20:00). Direct Marrakech Hafila bus (Line 15) costs 4–5 MAD.",
    "options": [
      {
        "id": "mk-sem-mab-walk",
        "mode": "walk",
        "label": "Walk between Semlalia and Mabrouka",
        "recommended": true,
        "tag": "Best Overall",
        "price": {
          "currency": "MAD",
          "fixed": 0,
          "unit": "per-person",
          "priceNote": "Free on foot.",
          "nightMin": 0,
          "nightMax": 0,
          "nightSurchargePercent": 0
        },
        "durationMinutes": {
          "min": 22,
          "max": 27
        },
        "distanceKm": 1.8,
        "comfort": 4,
        "availability": "always",
        "maxPassengers": 10,
        "luggageFit": "hand-bag",
        "recommendedForGroups": false,
        "info": "Straightforward 22–27 min urban walk linking Faculté des Sciences Semlalia / Av. Abdelkrim El Khattabi and Hay Mabrouka / Route de Safi (near Sidi Ghanem). Avoid midday heat in summer.",
        "pickupPoint": "Avenue Abdelkrim El Khattabi / Rond-point Semlalia",
        "dropoffPoint": "Hay Mabrouka / Route de Safi (near Sidi Ghanem)"
      },
      {
        "id": "mk-sem-mab-taxi",
        "mode": "petit-taxi",
        "label": "Beige Petit Taxi (Metered)",
        "recommended": false,
        "tag": "Fastest",
        "price": {
          "currency": "MAD",
          "min": 12,
          "max": 22,
          "unit": "per-ride",
          "meterExpected": true,
          "priceNote": "Official meter estimate (~7 MAD min day, ~5–5.5 MAD/km). Parked drivers may quote higher flat rates—flag a moving cab and say \"Compteur, afak.\"",
          "nightSurchargeNote": "+50% legal night tariff after 20:00 (~20–35 MAD).",
          "nightSurchargePercent": 50,
          "nightMin": 20,
          "nightMax": 35,
          "fairPriceThresholdMad": 35
        },
        "durationMinutes": {
          "min": 6,
          "max": 12
        },
        "distanceKm": 1.8,
        "comfort": 4,
        "availability": "always",
        "maxPassengers": 3,
        "luggageFit": "cabin",
        "recommendedForGroups": false,
        "info": "Door-to-door boulevard ride between Semlalia and Mabrouka. Max 3 passengers per petit taxi.",
        "pickupPoint": "Avenue Abdelkrim El Khattabi / Rond-point Semlalia",
        "dropoffPoint": "Hay Mabrouka / Route de Safi (near Sidi Ghanem)"
      },
      {
        "id": "mk-sem-mab-app",
        "mode": "ride-app",
        "label": "Ride-Hailing App (inDrive / Roby / Uber)",
        "recommended": false,
        "tag": "No Haggling",
        "price": {
          "currency": "MAD",
          "min": 15,
          "max": 35,
          "unit": "per-ride",
          "meterExpected": false,
          "priceNote": "inDrive (cash bid) usually sits near 15–25 MAD; Roby adds a ~15 MAD dispatch fee on top of metered taxis; Uber uses licensed cars at higher upfront fares.",
          "nightSurchargeNote": "Late-night demand pushes app fares to ~20–45 MAD.",
          "nightSurchargePercent": 30,
          "nightMin": 20,
          "nightMax": 45,
          "fairPriceThresholdMad": 45
        },
        "durationMinutes": {
          "min": 6,
          "max": 18
        },
        "distanceKm": 1.8,
        "comfort": 4,
        "availability": "frequent",
        "maxPassengers": 4,
        "luggageFit": "cabin",
        "recommendedForGroups": false,
        "operatorsOrApps": [
          "inDrive",
          "Roby",
          "Uber"
        ],
        "info": "Good way to avoid meter arguments. Move 1–2 blocks away from parked taxi stands when calling an inDrive driver.",
        "pickupPoint": "Avenue Abdelkrim El Khattabi / Rond-point Semlalia",
        "dropoffPoint": "Hay Mabrouka / Route de Safi (near Sidi Ghanem)"
      },
      {
        "id": "mk-sem-mab-bus",
        "mode": "city-bus",
        "label": "Marrakech Hafila City Bus (Line 15)",
        "tag": "Budget",
        "price": {
          "currency": "MAD",
          "fixed": 5,
          "unit": "per-person",
          "priceNote": "4–5 MAD paid in cash/coins on board (Marrakech Hafila, formerly ALSA).",
          "nightSurchargeNote": "No reliable late-night service after ~22:00–23:00; switch to a taxi or ride app.",
          "nightSurchargePercent": 0,
          "nightMin": 5,
          "nightMax": 5
        },
        "durationMinutes": {
          "min": 15,
          "max": 35
        },
        "distanceKm": 2.1,
        "comfort": 2,
        "availability": "frequent",
        "maxPassengers": 40,
        "luggageFit": "hand-bag",
        "recommendedForGroups": false,
        "operatorsOrApps": [
          "Marrakech Hafila (Supratours / ONCF)"
        ],
        "info": "Direct urban bus option between Faculté des Sciences Semlalia and Attijari Sidi Ghanem / Route de Safi. Stops are not announced aloud—watch live GPS.",
        "pickupPoint": "Faculté des Sciences Semlalia",
        "dropoffPoint": "Attijari Sidi Ghanem / Route de Safi"
      }
    ],
    "guides": [
      {
        "stepNumber": 1,
        "title": "Leave from Avenue Abdelkrim El Khattabi / Rond-point Semlalia",
        "description": "Step onto a main moving avenue near Avenue Abdelkrim El Khattabi / Rond-point Semlalia—avoid standing directly next to parked taxi ranks if calling a ride app.",
        "landmarkOrStop": "Avenue Abdelkrim El Khattabi / Rond-point Semlalia"
      },
      {
        "stepNumber": 2,
        "title": "Confirm the Meter Before Moving",
        "description": "Show the French/Darija driver card and say \"Compteur, afak\" (Meter, please). Expected daytime fare is ~12–22 MAD (+50% after 20:00)."
      },
      {
        "stepNumber": 3,
        "title": "Arrive at Hay Mabrouka / Route de Safi (near Sidi Ghanem)",
        "description": "Keep small coins and 20 MAD notes ready—drivers often claim they cannot break 100 or 200 MAD bills.",
        "landmarkOrStop": "Hay Mabrouka / Route de Safi (near Sidi Ghanem)"
      }
    ],
    "advices": [
      {
        "id": "mk-sem-mab-meter",
        "type": "scam-alert",
        "title": "Skip Meter-Refusing Parked Taxis",
        "message": "If a parked driver refuses the meter and demands over 35 MAD by day (55 MAD at night), step out and hail the next moving beige cab or use Roby/inDrive."
      },
      {
        "id": "mk-sem-mab-night",
        "type": "night",
        "title": "Legal +50% Night Tariff After 20:00",
        "message": "Marrakech petit taxis switch to Tariff 2 (+50%) between 20:00 and 06:00, bringing this trip to roughly 20–35 MAD. Carry small bills for easy payment."
      },
      {
        "id": "mk-sem-mab-mabrouka-confusion",
        "title": "Do Not Confuse Hay Mabrouka with Riad Mabrouka",
        "message": "Hay Mabrouka sits on Route de Safi near Sidi Ghanem in northwest Marrakech—it is completely separate from Riad Mabrouka inside the Medina.",
        "type": "warning"
      }
    ],
    "taxiFareCheck": {
      "dayFairMinMad": 12,
      "dayFairMaxMad": 22,
      "nightFairMinMad": 20,
      "nightFairMaxMad": 35,
      "overchargeDayMad": 35,
      "overchargeNightMad": 55,
      "note": "Beige petit taxis must use the meter within Marrakech city limits (+50% Tariff 2 after 20:00)."
    },
    "driverCard": {
      "destinationFrench": "Hay Mabrouka (Route de Safi / près Sidi Ghanem)",
      "destinationArabic": "حي مبروكة (طريق آسفي / قرب سيدي غانم)",
      "destinationPhonetic": "Hay Mabrouka",
      "nearestGateFrench": "Route de Safi / Attijari Sidi Ghanem",
      "nearestGateArabic": "طريق آسفي / التجاري سيدي غانم",
      "meterPhraseFrench": "Le compteur s’il vous plaît",
      "meterPhraseArabic": "شعل الكونتور عافاك",
      "landmarkTipFrench": "Hay Mabrouka (Route de Safi), PAS le Riad Mabrouka en Médina"
    },
    "categoryNotes": {
      "stays": "Full vehicle access on both ends makes door-to-door luggage transfers easy—use a private car or minivan if carrying 3+ big suitcases or travelling with 4+ guests.",
      "eats": "Going out for dinner after 20:00? Budget for the +50% legal night taxi rate (~20–35 MAD) and confirm your ride-app pickup pin on a lit main avenue.",
      "things-to-do": "Expect roughly 6–12 min door-to-door outside peak afternoon rush hour (17:30–19:30).",
      "shops": "Shoppers heading light can use Marrakech Hafila Line 15 for 4–5 MAD, or grab a beige taxi back with bags."
    }
  },
  {
    "id": "marrakech:semlalia->massira-1-3",
    "cityId": "marrakech",
    "fromNeighborhood": "Semlalia",
    "toNeighborhood": "Massira (1-3)",
    "bidirectional": true,
    "estimatedDistanceKm": 4.6,
    "summary": "About 4.6 km between Semlalia and Massira (1-3) (12–21 min by car). A metered beige petit taxi runs ~24–38 MAD by day (+50% after 20:00).",
    "options": [
      {
        "id": "mk-sem-mas-taxi",
        "mode": "petit-taxi",
        "label": "Beige Petit Taxi (Metered)",
        "recommended": true,
        "tag": "Best Overall",
        "price": {
          "currency": "MAD",
          "min": 24,
          "max": 38,
          "unit": "per-ride",
          "meterExpected": true,
          "priceNote": "Official meter estimate (~7 MAD min day, ~5–5.5 MAD/km). Parked drivers may quote higher flat rates—flag a moving cab and say \"Compteur, afak.\"",
          "nightSurchargeNote": "+50% legal night tariff after 20:00 (~35–55 MAD).",
          "nightSurchargePercent": 50,
          "nightMin": 35,
          "nightMax": 55,
          "fairPriceThresholdMad": 55
        },
        "durationMinutes": {
          "min": 12,
          "max": 21
        },
        "distanceKm": 4.6,
        "comfort": 4,
        "availability": "always",
        "maxPassengers": 3,
        "luggageFit": "cabin",
        "recommendedForGroups": false,
        "info": "Door-to-door boulevard ride between Semlalia and Massira (1-3). Max 3 passengers per petit taxi.",
        "pickupPoint": "Avenue Abdelkrim El Khattabi / Rond-point Semlalia",
        "dropoffPoint": "Massira 1 / Massira 3 / Rond-point Doha"
      },
      {
        "id": "mk-sem-mas-app",
        "mode": "ride-app",
        "label": "Ride-Hailing App (inDrive / Roby / Uber)",
        "recommended": false,
        "tag": "No Haggling",
        "price": {
          "currency": "MAD",
          "min": 25,
          "max": 55,
          "unit": "per-ride",
          "meterExpected": false,
          "priceNote": "inDrive (cash bid) usually sits near 25–40 MAD; Roby adds a ~15 MAD dispatch fee on top of metered taxis; Uber uses licensed cars at higher upfront fares.",
          "nightSurchargeNote": "Late-night demand pushes app fares to ~35–75 MAD.",
          "nightSurchargePercent": 30,
          "nightMin": 35,
          "nightMax": 75,
          "fairPriceThresholdMad": 70
        },
        "durationMinutes": {
          "min": 12,
          "max": 27
        },
        "distanceKm": 4.6,
        "comfort": 4,
        "availability": "frequent",
        "maxPassengers": 4,
        "luggageFit": "cabin",
        "recommendedForGroups": false,
        "operatorsOrApps": [
          "inDrive",
          "Roby",
          "Uber"
        ],
        "info": "Good way to avoid meter arguments. Move 1–2 blocks away from parked taxi stands when calling an inDrive driver.",
        "pickupPoint": "Avenue Abdelkrim El Khattabi / Rond-point Semlalia",
        "dropoffPoint": "Massira 1 / Massira 3 / Rond-point Doha"
      },
      {
        "id": "mk-sem-mas-bus",
        "mode": "city-bus",
        "label": "Marrakech Hafila City Bus (Transfer via Bab Doukkala or Arset El Bilk)",
        "tag": "Cheapest",
        "price": {
          "currency": "MAD",
          "fixed": 10,
          "unit": "per-person",
          "priceNote": "Requires 2 buses (~4–5 MAD each, cash/coins on board) switching at Bab Doukkala, Place 16 Novembre, or Arset El Bilk.",
          "nightSurchargeNote": "No reliable late-night service after ~22:00–23:00; switch to a taxi or ride app.",
          "nightSurchargePercent": 0,
          "nightMin": 10,
          "nightMax": 10
        },
        "durationMinutes": {
          "min": 31,
          "max": 61
        },
        "distanceKm": 5.3,
        "comfort": 2,
        "availability": "frequent",
        "maxPassengers": 40,
        "luggageFit": "hand-bag",
        "recommendedForGroups": false,
        "operatorsOrApps": [
          "Marrakech Hafila (Supratours / ONCF)"
        ],
        "info": "Take 1 or 12 toward central Marrakech, then switch to 5 or 6. Best for light bags only.",
        "pickupPoint": "Faculté des Sciences Semlalia",
        "dropoffPoint": "Rond-point Doha / Massira 3"
      },
      {
        "id": "mk-sem-mas-private",
        "mode": "private-transfer",
        "label": "Private Car / Minivan (Pre-Booked)",
        "tag": "With Luggage",
        "price": {
          "currency": "MAD",
          "min": 90,
          "max": 150,
          "unit": "per-car",
          "meterExpected": false,
          "priceNote": "Negotiated or pre-booked per car (covers 4–6 passengers and large suitcases). Especially practical when departing outer districts.",
          "nightSurchargeNote": "Slightly higher after 20:00 (~105–180 MAD).",
          "nightSurchargePercent": 15,
          "nightMin": 105,
          "nightMax": 180
        },
        "durationMinutes": {
          "min": 12,
          "max": 21
        },
        "distanceKm": 4.6,
        "comfort": 5,
        "availability": "book-ahead",
        "maxPassengers": 6,
        "luggageFit": "large-suitcases",
        "recommendedForGroups": true,
        "info": "Best choice for 4+ guests (petit taxis only hold 3), heavy suitcases, families, or guaranteed late-night return pickup.",
        "pickupPoint": "Avenue Abdelkrim El Khattabi / Rond-point Semlalia",
        "dropoffPoint": "Massira 1 / Massira 3 / Rond-point Doha"
      }
    ],
    "guides": [
      {
        "stepNumber": 1,
        "title": "Leave from Avenue Abdelkrim El Khattabi / Rond-point Semlalia",
        "description": "Step onto a main moving avenue near Avenue Abdelkrim El Khattabi / Rond-point Semlalia—avoid standing directly next to parked taxi ranks if calling a ride app.",
        "landmarkOrStop": "Avenue Abdelkrim El Khattabi / Rond-point Semlalia"
      },
      {
        "stepNumber": 2,
        "title": "Confirm the Meter Before Moving",
        "description": "Show the French/Darija driver card and say \"Compteur, afak\" (Meter, please). Expected daytime fare is ~24–38 MAD (+50% after 20:00)."
      },
      {
        "stepNumber": 3,
        "title": "Arrive at Massira 1 / Massira 3 / Rond-point Doha",
        "description": "Keep small coins and 20 MAD notes ready—drivers often claim they cannot break 100 or 200 MAD bills.",
        "landmarkOrStop": "Massira 1 / Massira 3 / Rond-point Doha"
      }
    ],
    "advices": [
      {
        "id": "mk-sem-mas-meter",
        "type": "scam-alert",
        "title": "Skip Meter-Refusing Parked Taxis",
        "message": "If a parked driver refuses the meter and demands over 55 MAD by day (85 MAD at night), step out and hail the next moving beige cab or use Roby/inDrive."
      },
      {
        "id": "mk-sem-mas-night",
        "type": "night",
        "title": "Legal +50% Night Tariff After 20:00",
        "message": "Marrakech petit taxis switch to Tariff 2 (+50%) between 20:00 and 06:00, bringing this trip to roughly 35–55 MAD. Carry small bills for easy payment."
      }
    ],
    "taxiFareCheck": {
      "dayFairMinMad": 24,
      "dayFairMaxMad": 38,
      "nightFairMinMad": 35,
      "nightFairMaxMad": 55,
      "overchargeDayMad": 55,
      "overchargeNightMad": 85,
      "note": "Beige petit taxis must use the meter within Marrakech city limits (+50% Tariff 2 after 20:00)."
    },
    "driverCard": {
      "destinationFrench": "Al Massira 1-3 (Rond-point Doha)",
      "destinationArabic": "المسيرة 1-3 (مدارة الضحى)",
      "destinationPhonetic": "Al Massira",
      "nearestGateFrench": "Massira 1 / Massira 3 / Rond-point Doha",
      "nearestGateArabic": "المسيرة 1 / المسيرة 3 / مدارة الضحى",
      "meterPhraseFrench": "Le compteur s’il vous plaît",
      "meterPhraseArabic": "شعل الكونتور عافاك",
      "landmarkTipFrench": "Préciser Massira 1, 2 ou 3 selon votre adresse"
    },
    "privateTransferRecommendedWhen": "4+ passengers (petit taxis only hold 3), large suitcases, late-night trips, or deep resort pickups.",
    "categoryNotes": {
      "stays": "Full vehicle access on both ends makes door-to-door luggage transfers easy—use a private car or minivan if carrying 3+ big suitcases or travelling with 4+ guests.",
      "eats": "Going out for dinner after 20:00? Budget for the +50% legal night taxi rate (~35–55 MAD) and confirm your ride-app pickup pin on a lit main avenue.",
      "things-to-do": "Expect roughly 12–21 min door-to-door outside peak afternoon rush hour (17:30–19:30).",
      "shops": "If carrying bulky shopping bags, use a direct petit taxi or ride app rather than switching buses with parcels."
    }
  },
  {
    "id": "marrakech:semlalia->hay-hassani",
    "cityId": "marrakech",
    "fromNeighborhood": "Semlalia",
    "toNeighborhood": "Hay Hassani",
    "bidirectional": true,
    "estimatedDistanceKm": 4.4,
    "summary": "About 4.4 km between Semlalia and Hay Hassani (11–20 min by car). A metered beige petit taxi runs ~22–36 MAD by day (+50% after 20:00).",
    "options": [
      {
        "id": "mk-sem-hh-taxi",
        "mode": "petit-taxi",
        "label": "Beige Petit Taxi (Metered)",
        "recommended": true,
        "tag": "Best Overall",
        "price": {
          "currency": "MAD",
          "min": 22,
          "max": 36,
          "unit": "per-ride",
          "meterExpected": true,
          "priceNote": "Official meter estimate (~7 MAD min day, ~5–5.5 MAD/km). Parked drivers may quote higher flat rates—flag a moving cab and say \"Compteur, afak.\"",
          "nightSurchargeNote": "+50% legal night tariff after 20:00 (~35–55 MAD).",
          "nightSurchargePercent": 50,
          "nightMin": 35,
          "nightMax": 55,
          "fairPriceThresholdMad": 55
        },
        "durationMinutes": {
          "min": 11,
          "max": 20
        },
        "distanceKm": 4.4,
        "comfort": 4,
        "availability": "always",
        "maxPassengers": 3,
        "luggageFit": "cabin",
        "recommendedForGroups": false,
        "info": "Door-to-door boulevard ride between Semlalia and Hay Hassani. Max 3 passengers per petit taxi.",
        "pickupPoint": "Avenue Abdelkrim El Khattabi / Rond-point Semlalia",
        "dropoffPoint": "Pharmacie Hay Hassani / Avenue d’Essaouira"
      },
      {
        "id": "mk-sem-hh-app",
        "mode": "ride-app",
        "label": "Ride-Hailing App (inDrive / Roby / Uber)",
        "recommended": false,
        "tag": "No Haggling",
        "price": {
          "currency": "MAD",
          "min": 25,
          "max": 50,
          "unit": "per-ride",
          "meterExpected": false,
          "priceNote": "inDrive (cash bid) usually sits near 25–38 MAD; Roby adds a ~15 MAD dispatch fee on top of metered taxis; Uber uses licensed cars at higher upfront fares.",
          "nightSurchargeNote": "Late-night demand pushes app fares to ~35–70 MAD.",
          "nightSurchargePercent": 30,
          "nightMin": 35,
          "nightMax": 70,
          "fairPriceThresholdMad": 65
        },
        "durationMinutes": {
          "min": 11,
          "max": 26
        },
        "distanceKm": 4.4,
        "comfort": 4,
        "availability": "frequent",
        "maxPassengers": 4,
        "luggageFit": "cabin",
        "recommendedForGroups": false,
        "operatorsOrApps": [
          "inDrive",
          "Roby",
          "Uber"
        ],
        "info": "Good way to avoid meter arguments. Move 1–2 blocks away from parked taxi stands when calling an inDrive driver.",
        "pickupPoint": "Avenue Abdelkrim El Khattabi / Rond-point Semlalia",
        "dropoffPoint": "Pharmacie Hay Hassani / Avenue d’Essaouira"
      },
      {
        "id": "mk-sem-hh-bus",
        "mode": "city-bus",
        "label": "Marrakech Hafila City Bus (Transfer via Bab Doukkala or Arset El Bilk)",
        "tag": "Cheapest",
        "price": {
          "currency": "MAD",
          "fixed": 10,
          "unit": "per-person",
          "priceNote": "Requires 2 buses (~4–5 MAD each, cash/coins on board) switching at Bab Doukkala, Place 16 Novembre, or Arset El Bilk.",
          "nightSurchargeNote": "No reliable late-night service after ~22:00–23:00; switch to a taxi or ride app.",
          "nightSurchargePercent": 0,
          "nightMin": 10,
          "nightMax": 10
        },
        "durationMinutes": {
          "min": 30,
          "max": 60
        },
        "distanceKm": 5.1,
        "comfort": 2,
        "availability": "frequent",
        "maxPassengers": 40,
        "luggageFit": "hand-bag",
        "recommendedForGroups": false,
        "operatorsOrApps": [
          "Marrakech Hafila (Supratours / ONCF)"
        ],
        "info": "Take 1 or 12 toward central Marrakech, then switch to 5 or 20. Best for light bags only.",
        "pickupPoint": "Faculté des Sciences Semlalia",
        "dropoffPoint": "Hay Hassani / Avenue d’Essaouira"
      }
    ],
    "guides": [
      {
        "stepNumber": 1,
        "title": "Leave from Avenue Abdelkrim El Khattabi / Rond-point Semlalia",
        "description": "Step onto a main moving avenue near Avenue Abdelkrim El Khattabi / Rond-point Semlalia—avoid standing directly next to parked taxi ranks if calling a ride app.",
        "landmarkOrStop": "Avenue Abdelkrim El Khattabi / Rond-point Semlalia"
      },
      {
        "stepNumber": 2,
        "title": "Confirm the Meter Before Moving",
        "description": "Show the French/Darija driver card and say \"Compteur, afak\" (Meter, please). Expected daytime fare is ~22–36 MAD (+50% after 20:00)."
      },
      {
        "stepNumber": 3,
        "title": "Arrive at Pharmacie Hay Hassani / Avenue d’Essaouira",
        "description": "Keep small coins and 20 MAD notes ready—drivers often claim they cannot break 100 or 200 MAD bills.",
        "landmarkOrStop": "Pharmacie Hay Hassani / Avenue d’Essaouira"
      }
    ],
    "advices": [
      {
        "id": "mk-sem-hh-meter",
        "type": "scam-alert",
        "title": "Skip Meter-Refusing Parked Taxis",
        "message": "If a parked driver refuses the meter and demands over 55 MAD by day (85 MAD at night), step out and hail the next moving beige cab or use Roby/inDrive."
      },
      {
        "id": "mk-sem-hh-night",
        "type": "night",
        "title": "Legal +50% Night Tariff After 20:00",
        "message": "Marrakech petit taxis switch to Tariff 2 (+50%) between 20:00 and 06:00, bringing this trip to roughly 35–55 MAD. Carry small bills for easy payment."
      },
      {
        "id": "mk-sem-hh-hay-hassani-confusion",
        "title": "Check City Pin: Marrakech Hay Hassani",
        "message": "Confirm your map pin is inside Marrakech (next to Massira 1 on Avenue d’Essaouira) and not Casablanca’s Hay Hassani.",
        "type": "warning"
      }
    ],
    "taxiFareCheck": {
      "dayFairMinMad": 22,
      "dayFairMaxMad": 36,
      "nightFairMinMad": 35,
      "nightFairMaxMad": 55,
      "overchargeDayMad": 55,
      "overchargeNightMad": 85,
      "note": "Beige petit taxis must use the meter within Marrakech city limits (+50% Tariff 2 after 20:00)."
    },
    "driverCard": {
      "destinationFrench": "Hay Hassani Marrakech (Av. d’Essaouira)",
      "destinationArabic": "الحي الحسني مراكش (شارع الصويرة)",
      "destinationPhonetic": "Hay Hassani",
      "nearestGateFrench": "Pharmacie Hay Hassani / Av. d’Essaouira",
      "nearestGateArabic": "صيدلية الحي الحسني / شارع الصويرة",
      "meterPhraseFrench": "Le compteur s’il vous plaît",
      "meterPhraseArabic": "شعل الكونتور عافاك",
      "landmarkTipFrench": "À côté de Massira 1, sur la route d’Essaouira"
    },
    "categoryNotes": {
      "stays": "Full vehicle access on both ends makes door-to-door luggage transfers easy—use a private car or minivan if carrying 3+ big suitcases or travelling with 4+ guests.",
      "eats": "Going out for dinner after 20:00? Budget for the +50% legal night taxi rate (~35–55 MAD) and confirm your ride-app pickup pin on a lit main avenue.",
      "things-to-do": "Expect roughly 11–20 min door-to-door outside peak afternoon rush hour (17:30–19:30).",
      "shops": "If carrying bulky shopping bags, use a direct petit taxi or ride app rather than switching buses with parcels."
    }
  },
  {
    "id": "marrakech:semlalia->mhamid",
    "cityId": "marrakech",
    "fromNeighborhood": "Semlalia",
    "toNeighborhood": "M’hamid",
    "bidirectional": true,
    "estimatedDistanceKm": 8.4,
    "summary": "About 8.4 km between Semlalia and M’hamid (20–34 min by car). A metered beige petit taxi runs ~38–60 MAD by day (+50% after 20:00). Direct Marrakech Hafila bus (Line 12) costs 4–5 MAD.",
    "options": [
      {
        "id": "mk-sem-mh-taxi",
        "mode": "petit-taxi",
        "label": "Beige Petit Taxi (Metered)",
        "recommended": true,
        "tag": "Best Overall",
        "price": {
          "currency": "MAD",
          "min": 38,
          "max": 60,
          "unit": "per-ride",
          "meterExpected": true,
          "priceNote": "Official meter estimate (~7 MAD min day, ~5–5.5 MAD/km). Parked drivers may quote higher flat rates—flag a moving cab and say \"Compteur, afak.\"",
          "nightSurchargeNote": "+50% legal night tariff after 20:00 (~55–90 MAD).",
          "nightSurchargePercent": 50,
          "nightMin": 55,
          "nightMax": 90,
          "fairPriceThresholdMad": 85
        },
        "durationMinutes": {
          "min": 20,
          "max": 34
        },
        "distanceKm": 8.4,
        "comfort": 4,
        "availability": "always",
        "maxPassengers": 3,
        "luggageFit": "cabin",
        "recommendedForGroups": false,
        "info": "Door-to-door boulevard ride between Semlalia and M’hamid. Max 3 passengers per petit taxi.",
        "pickupPoint": "Avenue Abdelkrim El Khattabi / Rond-point Semlalia",
        "dropoffPoint": "Qouas / M’hamid 3 (Maatallah) / M’hamid 9"
      },
      {
        "id": "mk-sem-mh-app",
        "mode": "ride-app",
        "label": "Ride-Hailing App (inDrive / Roby / Uber)",
        "recommended": false,
        "tag": "No Haggling",
        "price": {
          "currency": "MAD",
          "min": 40,
          "max": 80,
          "unit": "per-ride",
          "meterExpected": false,
          "priceNote": "inDrive (cash bid) usually sits near 40–60 MAD; Roby adds a ~15 MAD dispatch fee on top of metered taxis; Uber uses licensed cars at higher upfront fares.",
          "nightSurchargeNote": "Late-night demand pushes app fares to ~50–110 MAD.",
          "nightSurchargePercent": 30,
          "nightMin": 50,
          "nightMax": 110,
          "fairPriceThresholdMad": 100
        },
        "durationMinutes": {
          "min": 20,
          "max": 40
        },
        "distanceKm": 8.4,
        "comfort": 4,
        "availability": "frequent",
        "maxPassengers": 4,
        "luggageFit": "cabin",
        "recommendedForGroups": false,
        "operatorsOrApps": [
          "inDrive",
          "Roby",
          "Uber"
        ],
        "info": "Good way to avoid meter arguments. Move 1–2 blocks away from parked taxi stands when calling an inDrive driver.",
        "pickupPoint": "Avenue Abdelkrim El Khattabi / Rond-point Semlalia",
        "dropoffPoint": "Qouas / M’hamid 3 (Maatallah) / M’hamid 9"
      },
      {
        "id": "mk-sem-mh-bus",
        "mode": "city-bus",
        "label": "Marrakech Hafila City Bus (Line 12)",
        "tag": "Cheapest",
        "price": {
          "currency": "MAD",
          "fixed": 5,
          "unit": "per-person",
          "priceNote": "4–5 MAD paid in cash/coins on board (Marrakech Hafila, formerly ALSA).",
          "nightSurchargeNote": "No reliable late-night service after ~22:00–23:00; switch to a taxi or ride app.",
          "nightSurchargePercent": 0,
          "nightMin": 5,
          "nightMax": 5
        },
        "durationMinutes": {
          "min": 32,
          "max": 52
        },
        "distanceKm": 9.7,
        "comfort": 2,
        "availability": "frequent",
        "maxPassengers": 40,
        "luggageFit": "hand-bag",
        "recommendedForGroups": false,
        "operatorsOrApps": [
          "Marrakech Hafila (Supratours / ONCF)"
        ],
        "info": "Direct urban bus option between Faculté des Sciences Semlalia and Qouas / M’hamid 3 / M’hamid 9. Stops are not announced aloud—watch live GPS.",
        "pickupPoint": "Faculté des Sciences Semlalia",
        "dropoffPoint": "Qouas / M’hamid 3 / M’hamid 9"
      },
      {
        "id": "mk-sem-mh-private",
        "mode": "private-transfer",
        "label": "Private Car / Minivan (Pre-Booked)",
        "tag": "With Luggage",
        "price": {
          "currency": "MAD",
          "min": 110,
          "max": 170,
          "unit": "per-car",
          "meterExpected": false,
          "priceNote": "Negotiated or pre-booked per car (covers 4–6 passengers and large suitcases). Especially practical when departing outer districts.",
          "nightSurchargeNote": "Slightly higher after 20:00 (~125–205 MAD).",
          "nightSurchargePercent": 15,
          "nightMin": 125,
          "nightMax": 205
        },
        "durationMinutes": {
          "min": 20,
          "max": 34
        },
        "distanceKm": 8.4,
        "comfort": 5,
        "availability": "book-ahead",
        "maxPassengers": 6,
        "luggageFit": "large-suitcases",
        "recommendedForGroups": true,
        "info": "Best choice for 4+ guests (petit taxis only hold 3), heavy suitcases, families, or guaranteed late-night return pickup.",
        "pickupPoint": "Avenue Abdelkrim El Khattabi / Rond-point Semlalia",
        "dropoffPoint": "Qouas / M’hamid 3 (Maatallah) / M’hamid 9"
      }
    ],
    "guides": [
      {
        "stepNumber": 1,
        "title": "Leave from Avenue Abdelkrim El Khattabi / Rond-point Semlalia",
        "description": "Step onto a main moving avenue near Avenue Abdelkrim El Khattabi / Rond-point Semlalia—avoid standing directly next to parked taxi ranks if calling a ride app.",
        "landmarkOrStop": "Avenue Abdelkrim El Khattabi / Rond-point Semlalia"
      },
      {
        "stepNumber": 2,
        "title": "Confirm the Meter Before Moving",
        "description": "Show the French/Darija driver card and say \"Compteur, afak\" (Meter, please). Expected daytime fare is ~38–60 MAD (+50% after 20:00)."
      },
      {
        "stepNumber": 3,
        "title": "Arrive at Qouas / M’hamid 3 (Maatallah) / M’hamid 9",
        "description": "Keep small coins and 20 MAD notes ready—drivers often claim they cannot break 100 or 200 MAD bills.",
        "landmarkOrStop": "Qouas / M’hamid 3 (Maatallah) / M’hamid 9"
      }
    ],
    "advices": [
      {
        "id": "mk-sem-mh-meter",
        "type": "scam-alert",
        "title": "Skip Meter-Refusing Parked Taxis",
        "message": "If a parked driver refuses the meter and demands over 85 MAD by day (130 MAD at night), step out and hail the next moving beige cab or use Roby/inDrive."
      },
      {
        "id": "mk-sem-mh-night",
        "type": "night",
        "title": "Legal +50% Night Tariff After 20:00",
        "message": "Marrakech petit taxis switch to Tariff 2 (+50%) between 20:00 and 06:00, bringing this trip to roughly 55–90 MAD. Carry small bills for easy payment."
      },
      {
        "id": "mk-sem-mh-mhamid-confusion",
        "title": "Urban M’hamid vs Desert Village",
        "message": "This is Marrakech’s residential M’hamid district south of Menara Airport—not M’hamid El Ghizlane, the Sahara village ~448 km away.",
        "type": "warning"
      }
    ],
    "taxiFareCheck": {
      "dayFairMinMad": 38,
      "dayFairMaxMad": 60,
      "nightFairMinMad": 55,
      "nightFairMaxMad": 90,
      "overchargeDayMad": 85,
      "overchargeNightMad": 130,
      "note": "Beige petit taxis must use the meter within Marrakech city limits (+50% Tariff 2 after 20:00)."
    },
    "driverCard": {
      "destinationFrench": "M’hamid (Qouas / M’hamid 3–9)",
      "destinationArabic": "المحاميد (قواس / المحاميد 3-9)",
      "destinationPhonetic": "El M’hamid",
      "nearestGateFrench": "Qouas / M’hamid 3 (Maatallah)",
      "nearestGateArabic": "قواس / المحاميد 3 (معطى الله)",
      "meterPhraseFrench": "Le compteur s’il vous plaît",
      "meterPhraseArabic": "شعل الكونتور عافاك",
      "landmarkTipFrench": "Quartier urbain après l’aéroport—préciser le numéro (ex. M’hamid 9)"
    },
    "privateTransferRecommendedWhen": "4+ passengers (petit taxis only hold 3), large suitcases, late-night trips, or deep resort pickups.",
    "categoryNotes": {
      "stays": "Full vehicle access on both ends makes door-to-door luggage transfers easy—use a private car or minivan if carrying 3+ big suitcases or travelling with 4+ guests.",
      "eats": "Going out for dinner after 20:00? Budget for the +50% legal night taxi rate (~55–90 MAD) and confirm your ride-app pickup pin on a lit main avenue.",
      "things-to-do": "Expect roughly 20–34 min door-to-door outside peak afternoon rush hour (17:30–19:30).",
      "shops": "Shoppers heading light can use Marrakech Hafila Line 12 for 4–5 MAD, or grab a beige taxi back with bags."
    }
  },
  {
    "id": "marrakech:semlalia->socoma",
    "cityId": "marrakech",
    "fromNeighborhood": "Semlalia",
    "toNeighborhood": "Socoma",
    "bidirectional": true,
    "estimatedDistanceKm": 6.9,
    "summary": "About 6.9 km between Semlalia and Socoma (16–28 min by car). A metered beige petit taxi runs ~32–50 MAD by day (+50% after 20:00).",
    "options": [
      {
        "id": "mk-sem-soc-taxi",
        "mode": "petit-taxi",
        "label": "Beige Petit Taxi (Metered)",
        "recommended": true,
        "tag": "Best Overall",
        "price": {
          "currency": "MAD",
          "min": 32,
          "max": 50,
          "unit": "per-ride",
          "meterExpected": true,
          "priceNote": "Official meter estimate (~7 MAD min day, ~5–5.5 MAD/km). Parked drivers may quote higher flat rates—flag a moving cab and say \"Compteur, afak.\"",
          "nightSurchargeNote": "+50% legal night tariff after 20:00 (~50–75 MAD).",
          "nightSurchargePercent": 50,
          "nightMin": 50,
          "nightMax": 75,
          "fairPriceThresholdMad": 75
        },
        "durationMinutes": {
          "min": 16,
          "max": 28
        },
        "distanceKm": 6.9,
        "comfort": 4,
        "availability": "always",
        "maxPassengers": 3,
        "luggageFit": "cabin",
        "recommendedForGroups": false,
        "info": "Door-to-door boulevard ride between Semlalia and Socoma. Max 3 passengers per petit taxi.",
        "pickupPoint": "Avenue Abdelkrim El Khattabi / Rond-point Semlalia",
        "dropoffPoint": "Mosquée Socoma / Terminus Socoma"
      },
      {
        "id": "mk-sem-soc-app",
        "mode": "ride-app",
        "label": "Ride-Hailing App (inDrive / Roby / Uber)",
        "recommended": false,
        "tag": "No Haggling",
        "price": {
          "currency": "MAD",
          "min": 35,
          "max": 70,
          "unit": "per-ride",
          "meterExpected": false,
          "priceNote": "inDrive (cash bid) usually sits near 35–53 MAD; Roby adds a ~15 MAD dispatch fee on top of metered taxis; Uber uses licensed cars at higher upfront fares.",
          "nightSurchargeNote": "Late-night demand pushes app fares to ~45–95 MAD.",
          "nightSurchargePercent": 30,
          "nightMin": 45,
          "nightMax": 95,
          "fairPriceThresholdMad": 90
        },
        "durationMinutes": {
          "min": 16,
          "max": 34
        },
        "distanceKm": 6.9,
        "comfort": 4,
        "availability": "frequent",
        "maxPassengers": 4,
        "luggageFit": "cabin",
        "recommendedForGroups": false,
        "operatorsOrApps": [
          "inDrive",
          "Roby",
          "Uber"
        ],
        "info": "Good way to avoid meter arguments. Move 1–2 blocks away from parked taxi stands when calling an inDrive driver.",
        "pickupPoint": "Avenue Abdelkrim El Khattabi / Rond-point Semlalia",
        "dropoffPoint": "Mosquée Socoma / Terminus Socoma"
      },
      {
        "id": "mk-sem-soc-bus",
        "mode": "city-bus",
        "label": "Marrakech Hafila City Bus (Transfer via Bab Doukkala or Arset El Bilk)",
        "tag": "Cheapest",
        "price": {
          "currency": "MAD",
          "fixed": 10,
          "unit": "per-person",
          "priceNote": "Requires 2 buses (~4–5 MAD each, cash/coins on board) switching at Bab Doukkala, Place 16 Novembre, or Arset El Bilk.",
          "nightSurchargeNote": "No reliable late-night service after ~22:00–23:00; switch to a taxi or ride app.",
          "nightSurchargePercent": 0,
          "nightMin": 10,
          "nightMax": 10
        },
        "durationMinutes": {
          "min": 41,
          "max": 71
        },
        "distanceKm": 7.9,
        "comfort": 2,
        "availability": "frequent",
        "maxPassengers": 40,
        "luggageFit": "hand-bag",
        "recommendedForGroups": false,
        "operatorsOrApps": [
          "Marrakech Hafila (Supratours / ONCF)"
        ],
        "info": "Take 1 or 12 toward central Marrakech, then switch to 66. Best for light bags only.",
        "pickupPoint": "Faculté des Sciences Semlalia",
        "dropoffPoint": "Terminus Socoma / Mosquée Socoma"
      },
      {
        "id": "mk-sem-soc-private",
        "mode": "private-transfer",
        "label": "Private Car / Minivan (Pre-Booked)",
        "tag": "With Luggage",
        "price": {
          "currency": "MAD",
          "min": 90,
          "max": 150,
          "unit": "per-car",
          "meterExpected": false,
          "priceNote": "Negotiated or pre-booked per car (covers 4–6 passengers and large suitcases). Especially practical when departing outer districts.",
          "nightSurchargeNote": "Slightly higher after 20:00 (~105–180 MAD).",
          "nightSurchargePercent": 15,
          "nightMin": 105,
          "nightMax": 180
        },
        "durationMinutes": {
          "min": 16,
          "max": 28
        },
        "distanceKm": 6.9,
        "comfort": 5,
        "availability": "book-ahead",
        "maxPassengers": 6,
        "luggageFit": "large-suitcases",
        "recommendedForGroups": true,
        "info": "Best choice for 4+ guests (petit taxis only hold 3), heavy suitcases, families, or guaranteed late-night return pickup.",
        "pickupPoint": "Avenue Abdelkrim El Khattabi / Rond-point Semlalia",
        "dropoffPoint": "Mosquée Socoma / Terminus Socoma"
      }
    ],
    "guides": [
      {
        "stepNumber": 1,
        "title": "Leave from Avenue Abdelkrim El Khattabi / Rond-point Semlalia",
        "description": "Step onto a main moving avenue near Avenue Abdelkrim El Khattabi / Rond-point Semlalia—avoid standing directly next to parked taxi ranks if calling a ride app.",
        "landmarkOrStop": "Avenue Abdelkrim El Khattabi / Rond-point Semlalia"
      },
      {
        "stepNumber": 2,
        "title": "Confirm the Meter Before Moving",
        "description": "Show the French/Darija driver card and say \"Compteur, afak\" (Meter, please). Expected daytime fare is ~32–50 MAD (+50% after 20:00)."
      },
      {
        "stepNumber": 3,
        "title": "Arrive at Mosquée Socoma / Terminus Socoma",
        "description": "Keep small coins and 20 MAD notes ready—drivers often claim they cannot break 100 or 200 MAD bills.",
        "landmarkOrStop": "Mosquée Socoma / Terminus Socoma"
      }
    ],
    "advices": [
      {
        "id": "mk-sem-soc-meter",
        "type": "scam-alert",
        "title": "Skip Meter-Refusing Parked Taxis",
        "message": "If a parked driver refuses the meter and demands over 75 MAD by day (110 MAD at night), step out and hail the next moving beige cab or use Roby/inDrive."
      },
      {
        "id": "mk-sem-soc-night",
        "type": "night",
        "title": "Legal +50% Night Tariff After 20:00",
        "message": "Marrakech petit taxis switch to Tariff 2 (+50%) between 20:00 and 06:00, bringing this trip to roughly 50–75 MAD. Carry small bills for easy payment."
      },
      {
        "id": "mk-sem-soc-return",
        "type": "tip",
        "title": "Plan Your Return Pickup Early",
        "message": "Empty street taxis can be scarce deep inside Socoma. Save your driver’s WhatsApp number, use inDrive/Uber, or walk out to the main boulevard."
      }
    ],
    "taxiFareCheck": {
      "dayFairMinMad": 32,
      "dayFairMaxMad": 50,
      "nightFairMinMad": 50,
      "nightFairMaxMad": 75,
      "overchargeDayMad": 75,
      "overchargeNightMad": 110,
      "note": "Beige petit taxis must use the meter within Marrakech city limits (+50% Tariff 2 after 20:00)."
    },
    "driverCard": {
      "destinationFrench": "Socoma (Mosquée Socoma / Terminus)",
      "destinationArabic": "سوكوما (مسجد سوكوما / المحطة)",
      "destinationPhonetic": "Socoma",
      "nearestGateFrench": "Mosquée Socoma / Terminus Socoma",
      "nearestGateArabic": "مسجد سوكوما / تيرمينيس سوكوما",
      "meterPhraseFrench": "Le compteur s’il vous plaît",
      "meterPhraseArabic": "شعل الكونتور عافاك",
      "landmarkTipFrench": "Près d’Azli et Iziki, terminus du bus 66"
    },
    "privateTransferRecommendedWhen": "4+ passengers (petit taxis only hold 3), large suitcases, late-night trips, or deep resort pickups.",
    "categoryNotes": {
      "stays": "Full vehicle access on both ends makes door-to-door luggage transfers easy—use a private car or minivan if carrying 3+ big suitcases or travelling with 4+ guests.",
      "eats": "Going out for dinner after 20:00? Budget for the +50% legal night taxi rate (~50–75 MAD) and confirm your ride-app pickup pin on a lit main avenue.",
      "things-to-do": "Expect roughly 16–28 min door-to-door outside peak afternoon rush hour (17:30–19:30).",
      "shops": "If carrying bulky shopping bags, use a direct petit taxi or ride app rather than switching buses with parcels."
    }
  },
  {
    "id": "marrakech:semlalia->iziki",
    "cityId": "marrakech",
    "fromNeighborhood": "Semlalia",
    "toNeighborhood": "Iziki",
    "bidirectional": true,
    "estimatedDistanceKm": 6.5,
    "summary": "About 6.5 km between Semlalia and Iziki (16–27 min by car). A metered beige petit taxi runs ~30–48 MAD by day (+50% after 20:00).",
    "options": [
      {
        "id": "mk-sem-iz-taxi",
        "mode": "petit-taxi",
        "label": "Beige Petit Taxi (Metered)",
        "recommended": true,
        "tag": "Best Overall",
        "price": {
          "currency": "MAD",
          "min": 30,
          "max": 48,
          "unit": "per-ride",
          "meterExpected": true,
          "priceNote": "Official meter estimate (~7 MAD min day, ~5–5.5 MAD/km). Parked drivers may quote higher flat rates—flag a moving cab and say \"Compteur, afak.\"",
          "nightSurchargeNote": "+50% legal night tariff after 20:00 (~45–70 MAD).",
          "nightSurchargePercent": 50,
          "nightMin": 45,
          "nightMax": 70,
          "fairPriceThresholdMad": 70
        },
        "durationMinutes": {
          "min": 16,
          "max": 27
        },
        "distanceKm": 6.5,
        "comfort": 4,
        "availability": "always",
        "maxPassengers": 3,
        "luggageFit": "cabin",
        "recommendedForGroups": false,
        "info": "Door-to-door boulevard ride between Semlalia and Iziki. Max 3 passengers per petit taxi.",
        "pickupPoint": "Avenue Abdelkrim El Khattabi / Rond-point Semlalia",
        "dropoffPoint": "Iziki 1 / Ferran Trab"
      },
      {
        "id": "mk-sem-iz-app",
        "mode": "ride-app",
        "label": "Ride-Hailing App (inDrive / Roby / Uber)",
        "recommended": false,
        "tag": "No Haggling",
        "price": {
          "currency": "MAD",
          "min": 35,
          "max": 65,
          "unit": "per-ride",
          "meterExpected": false,
          "priceNote": "inDrive (cash bid) usually sits near 35–50 MAD; Roby adds a ~15 MAD dispatch fee on top of metered taxis; Uber uses licensed cars at higher upfront fares.",
          "nightSurchargeNote": "Late-night demand pushes app fares to ~45–90 MAD.",
          "nightSurchargePercent": 30,
          "nightMin": 45,
          "nightMax": 90,
          "fairPriceThresholdMad": 80
        },
        "durationMinutes": {
          "min": 16,
          "max": 33
        },
        "distanceKm": 6.5,
        "comfort": 4,
        "availability": "frequent",
        "maxPassengers": 4,
        "luggageFit": "cabin",
        "recommendedForGroups": false,
        "operatorsOrApps": [
          "inDrive",
          "Roby",
          "Uber"
        ],
        "info": "Good way to avoid meter arguments. Move 1–2 blocks away from parked taxi stands when calling an inDrive driver.",
        "pickupPoint": "Avenue Abdelkrim El Khattabi / Rond-point Semlalia",
        "dropoffPoint": "Iziki 1 / Ferran Trab"
      },
      {
        "id": "mk-sem-iz-bus",
        "mode": "city-bus",
        "label": "Marrakech Hafila City Bus (Transfer via Bab Doukkala or Arset El Bilk)",
        "tag": "Cheapest",
        "price": {
          "currency": "MAD",
          "fixed": 10,
          "unit": "per-person",
          "priceNote": "Requires 2 buses (~4–5 MAD each, cash/coins on board) switching at Bab Doukkala, Place 16 Novembre, or Arset El Bilk.",
          "nightSurchargeNote": "No reliable late-night service after ~22:00–23:00; switch to a taxi or ride app.",
          "nightSurchargePercent": 0,
          "nightMin": 10,
          "nightMax": 10
        },
        "durationMinutes": {
          "min": 39,
          "max": 69
        },
        "distanceKm": 7.5,
        "comfort": 2,
        "availability": "frequent",
        "maxPassengers": 40,
        "luggageFit": "hand-bag",
        "recommendedForGroups": false,
        "operatorsOrApps": [
          "Marrakech Hafila (Supratours / ONCF)"
        ],
        "info": "Take 1 or 12 toward central Marrakech, then switch to 5 or 14. Best for light bags only.",
        "pickupPoint": "Faculté des Sciences Semlalia",
        "dropoffPoint": "Iziki 1 / Route d’Essaouira"
      },
      {
        "id": "mk-sem-iz-private",
        "mode": "private-transfer",
        "label": "Private Car / Minivan (Pre-Booked)",
        "tag": "With Luggage",
        "price": {
          "currency": "MAD",
          "min": 90,
          "max": 150,
          "unit": "per-car",
          "meterExpected": false,
          "priceNote": "Negotiated or pre-booked per car (covers 4–6 passengers and large suitcases). Especially practical when departing outer districts.",
          "nightSurchargeNote": "Slightly higher after 20:00 (~105–180 MAD).",
          "nightSurchargePercent": 15,
          "nightMin": 105,
          "nightMax": 180
        },
        "durationMinutes": {
          "min": 16,
          "max": 27
        },
        "distanceKm": 6.5,
        "comfort": 5,
        "availability": "book-ahead",
        "maxPassengers": 6,
        "luggageFit": "large-suitcases",
        "recommendedForGroups": true,
        "info": "Best choice for 4+ guests (petit taxis only hold 3), heavy suitcases, families, or guaranteed late-night return pickup.",
        "pickupPoint": "Avenue Abdelkrim El Khattabi / Rond-point Semlalia",
        "dropoffPoint": "Iziki 1 / Ferran Trab"
      }
    ],
    "guides": [
      {
        "stepNumber": 1,
        "title": "Leave from Avenue Abdelkrim El Khattabi / Rond-point Semlalia",
        "description": "Step onto a main moving avenue near Avenue Abdelkrim El Khattabi / Rond-point Semlalia—avoid standing directly next to parked taxi ranks if calling a ride app.",
        "landmarkOrStop": "Avenue Abdelkrim El Khattabi / Rond-point Semlalia"
      },
      {
        "stepNumber": 2,
        "title": "Confirm the Meter Before Moving",
        "description": "Show the French/Darija driver card and say \"Compteur, afak\" (Meter, please). Expected daytime fare is ~30–48 MAD (+50% after 20:00)."
      },
      {
        "stepNumber": 3,
        "title": "Arrive at Iziki 1 / Ferran Trab",
        "description": "Keep small coins and 20 MAD notes ready—drivers often claim they cannot break 100 or 200 MAD bills.",
        "landmarkOrStop": "Iziki 1 / Ferran Trab"
      }
    ],
    "advices": [
      {
        "id": "mk-sem-iz-meter",
        "type": "scam-alert",
        "title": "Skip Meter-Refusing Parked Taxis",
        "message": "If a parked driver refuses the meter and demands over 70 MAD by day (105 MAD at night), step out and hail the next moving beige cab or use Roby/inDrive."
      },
      {
        "id": "mk-sem-iz-night",
        "type": "night",
        "title": "Legal +50% Night Tariff After 20:00",
        "message": "Marrakech petit taxis switch to Tariff 2 (+50%) between 20:00 and 06:00, bringing this trip to roughly 45–70 MAD. Carry small bills for easy payment."
      },
      {
        "id": "mk-sem-iz-return",
        "type": "tip",
        "title": "Plan Your Return Pickup Early",
        "message": "Empty street taxis can be scarce deep inside Iziki. Save your driver’s WhatsApp number, use inDrive/Uber, or walk out to the main boulevard."
      }
    ],
    "taxiFareCheck": {
      "dayFairMinMad": 30,
      "dayFairMaxMad": 48,
      "nightFairMinMad": 45,
      "nightFairMaxMad": 70,
      "overchargeDayMad": 70,
      "overchargeNightMad": 105,
      "note": "Beige petit taxis must use the meter within Marrakech city limits (+50% Tariff 2 after 20:00)."
    },
    "driverCard": {
      "destinationFrench": "Iziki (Iziki 1 / Ferran Trab)",
      "destinationArabic": "إيزيكي (إيزيكي 1 / فران التراب)",
      "destinationPhonetic": "Iziki",
      "nearestGateFrench": "Iziki 1 / Ferran Trab",
      "nearestGateArabic": "إيزيكي 1 / فران التراب",
      "meterPhraseFrench": "Le compteur s’il vous plaît",
      "meterPhraseArabic": "شعل الكونتور عافاك",
      "landmarkTipFrench": "Route d’Essaouira, juste après Massira / Azli"
    },
    "privateTransferRecommendedWhen": "4+ passengers (petit taxis only hold 3), large suitcases, late-night trips, or deep resort pickups.",
    "categoryNotes": {
      "stays": "Full vehicle access on both ends makes door-to-door luggage transfers easy—use a private car or minivan if carrying 3+ big suitcases or travelling with 4+ guests.",
      "eats": "Going out for dinner after 20:00? Budget for the +50% legal night taxi rate (~45–70 MAD) and confirm your ride-app pickup pin on a lit main avenue.",
      "things-to-do": "Expect roughly 16–27 min door-to-door outside peak afternoon rush hour (17:30–19:30).",
      "shops": "If carrying bulky shopping bags, use a direct petit taxi or ride app rather than switching buses with parcels."
    }
  },
  {
    "id": "marrakech:semlalia->azli",
    "cityId": "marrakech",
    "fromNeighborhood": "Semlalia",
    "toNeighborhood": "Azli",
    "bidirectional": true,
    "estimatedDistanceKm": 5.7,
    "summary": "About 5.7 km between Semlalia and Azli (14–24 min by car). A metered beige petit taxi runs ~28–44 MAD by day (+50% after 20:00).",
    "options": [
      {
        "id": "mk-sem-az-taxi",
        "mode": "petit-taxi",
        "label": "Beige Petit Taxi (Metered)",
        "recommended": true,
        "tag": "Best Overall",
        "price": {
          "currency": "MAD",
          "min": 28,
          "max": 44,
          "unit": "per-ride",
          "meterExpected": true,
          "priceNote": "Official meter estimate (~7 MAD min day, ~5–5.5 MAD/km). Parked drivers may quote higher flat rates—flag a moving cab and say \"Compteur, afak.\"",
          "nightSurchargeNote": "+50% legal night tariff after 20:00 (~40–65 MAD).",
          "nightSurchargePercent": 50,
          "nightMin": 40,
          "nightMax": 65,
          "fairPriceThresholdMad": 65
        },
        "durationMinutes": {
          "min": 14,
          "max": 24
        },
        "distanceKm": 5.7,
        "comfort": 4,
        "availability": "always",
        "maxPassengers": 3,
        "luggageFit": "cabin",
        "recommendedForGroups": false,
        "info": "Door-to-door boulevard ride between Semlalia and Azli. Max 3 passengers per petit taxi.",
        "pickupPoint": "Avenue Abdelkrim El Khattabi / Rond-point Semlalia",
        "dropoffPoint": "Souk Azli / Azli Sud"
      },
      {
        "id": "mk-sem-az-app",
        "mode": "ride-app",
        "label": "Ride-Hailing App (inDrive / Roby / Uber)",
        "recommended": false,
        "tag": "No Haggling",
        "price": {
          "currency": "MAD",
          "min": 30,
          "max": 60,
          "unit": "per-ride",
          "meterExpected": false,
          "priceNote": "inDrive (cash bid) usually sits near 30–45 MAD; Roby adds a ~15 MAD dispatch fee on top of metered taxis; Uber uses licensed cars at higher upfront fares.",
          "nightSurchargeNote": "Late-night demand pushes app fares to ~40–80 MAD.",
          "nightSurchargePercent": 30,
          "nightMin": 40,
          "nightMax": 80,
          "fairPriceThresholdMad": 75
        },
        "durationMinutes": {
          "min": 14,
          "max": 30
        },
        "distanceKm": 5.7,
        "comfort": 4,
        "availability": "frequent",
        "maxPassengers": 4,
        "luggageFit": "cabin",
        "recommendedForGroups": false,
        "operatorsOrApps": [
          "inDrive",
          "Roby",
          "Uber"
        ],
        "info": "Good way to avoid meter arguments. Move 1–2 blocks away from parked taxi stands when calling an inDrive driver.",
        "pickupPoint": "Avenue Abdelkrim El Khattabi / Rond-point Semlalia",
        "dropoffPoint": "Souk Azli / Azli Sud"
      },
      {
        "id": "mk-sem-az-bus",
        "mode": "city-bus",
        "label": "Marrakech Hafila City Bus (Transfer via Bab Doukkala or Arset El Bilk)",
        "tag": "Cheapest",
        "price": {
          "currency": "MAD",
          "fixed": 10,
          "unit": "per-person",
          "priceNote": "Requires 2 buses (~4–5 MAD each, cash/coins on board) switching at Bab Doukkala, Place 16 Novembre, or Arset El Bilk.",
          "nightSurchargeNote": "No reliable late-night service after ~22:00–23:00; switch to a taxi or ride app.",
          "nightSurchargePercent": 0,
          "nightMin": 10,
          "nightMax": 10
        },
        "durationMinutes": {
          "min": 36,
          "max": 66
        },
        "distanceKm": 6.6,
        "comfort": 2,
        "availability": "frequent",
        "maxPassengers": 40,
        "luggageFit": "hand-bag",
        "recommendedForGroups": false,
        "operatorsOrApps": [
          "Marrakech Hafila (Supratours / ONCF)"
        ],
        "info": "Take 1 or 12 toward central Marrakech, then switch to 5 or 14. Best for light bags only.",
        "pickupPoint": "Faculté des Sciences Semlalia",
        "dropoffPoint": "Souk Azli / Azli Sud"
      },
      {
        "id": "mk-sem-az-private",
        "mode": "private-transfer",
        "label": "Private Car / Minivan (Pre-Booked)",
        "tag": "With Luggage",
        "price": {
          "currency": "MAD",
          "min": 90,
          "max": 150,
          "unit": "per-car",
          "meterExpected": false,
          "priceNote": "Negotiated or pre-booked per car (covers 4–6 passengers and large suitcases). Especially practical when departing outer districts.",
          "nightSurchargeNote": "Slightly higher after 20:00 (~105–180 MAD).",
          "nightSurchargePercent": 15,
          "nightMin": 105,
          "nightMax": 180
        },
        "durationMinutes": {
          "min": 14,
          "max": 24
        },
        "distanceKm": 5.7,
        "comfort": 5,
        "availability": "book-ahead",
        "maxPassengers": 6,
        "luggageFit": "large-suitcases",
        "recommendedForGroups": true,
        "info": "Best choice for 4+ guests (petit taxis only hold 3), heavy suitcases, families, or guaranteed late-night return pickup.",
        "pickupPoint": "Avenue Abdelkrim El Khattabi / Rond-point Semlalia",
        "dropoffPoint": "Souk Azli / Azli Sud"
      }
    ],
    "guides": [
      {
        "stepNumber": 1,
        "title": "Leave from Avenue Abdelkrim El Khattabi / Rond-point Semlalia",
        "description": "Step onto a main moving avenue near Avenue Abdelkrim El Khattabi / Rond-point Semlalia—avoid standing directly next to parked taxi ranks if calling a ride app.",
        "landmarkOrStop": "Avenue Abdelkrim El Khattabi / Rond-point Semlalia"
      },
      {
        "stepNumber": 2,
        "title": "Confirm the Meter Before Moving",
        "description": "Show the French/Darija driver card and say \"Compteur, afak\" (Meter, please). Expected daytime fare is ~28–44 MAD (+50% after 20:00)."
      },
      {
        "stepNumber": 3,
        "title": "Arrive at Souk Azli / Azli Sud",
        "description": "Keep small coins and 20 MAD notes ready—drivers often claim they cannot break 100 or 200 MAD bills.",
        "landmarkOrStop": "Souk Azli / Azli Sud"
      }
    ],
    "advices": [
      {
        "id": "mk-sem-az-meter",
        "type": "scam-alert",
        "title": "Skip Meter-Refusing Parked Taxis",
        "message": "If a parked driver refuses the meter and demands over 65 MAD by day (100 MAD at night), step out and hail the next moving beige cab or use Roby/inDrive."
      },
      {
        "id": "mk-sem-az-night",
        "type": "night",
        "title": "Legal +50% Night Tariff After 20:00",
        "message": "Marrakech petit taxis switch to Tariff 2 (+50%) between 20:00 and 06:00, bringing this trip to roughly 40–65 MAD. Carry small bills for easy payment."
      },
      {
        "id": "mk-sem-az-return",
        "type": "tip",
        "title": "Plan Your Return Pickup Early",
        "message": "Empty street taxis can be scarce deep inside Azli. Save your driver’s WhatsApp number, use inDrive/Uber, or walk out to the main boulevard."
      }
    ],
    "taxiFareCheck": {
      "dayFairMinMad": 28,
      "dayFairMaxMad": 44,
      "nightFairMinMad": 40,
      "nightFairMaxMad": 65,
      "overchargeDayMad": 65,
      "overchargeNightMad": 100,
      "note": "Beige petit taxis must use the meter within Marrakech city limits (+50% Tariff 2 after 20:00)."
    },
    "driverCard": {
      "destinationFrench": "Azli (Souk Azli / Azli Sud)",
      "destinationArabic": "أزلي (سوق أزلي / أزلي الجنوبي)",
      "destinationPhonetic": "Azli",
      "nearestGateFrench": "Souk Azli / Azli Sud",
      "nearestGateArabic": "سوق أزلي / أزلي الجنوبي",
      "meterPhraseFrench": "Le compteur s’il vous plaît",
      "meterPhraseArabic": "شعل الكونتور عافاك",
      "landmarkTipFrench": "Près d’Iziki et Hay Hassani, côté Souk Azli"
    },
    "privateTransferRecommendedWhen": "4+ passengers (petit taxis only hold 3), large suitcases, late-night trips, or deep resort pickups.",
    "categoryNotes": {
      "stays": "Full vehicle access on both ends makes door-to-door luggage transfers easy—use a private car or minivan if carrying 3+ big suitcases or travelling with 4+ guests.",
      "eats": "Going out for dinner after 20:00? Budget for the +50% legal night taxi rate (~40–65 MAD) and confirm your ride-app pickup pin on a lit main avenue.",
      "things-to-do": "Expect roughly 14–24 min door-to-door outside peak afternoon rush hour (17:30–19:30).",
      "shops": "If carrying bulky shopping bags, use a direct petit taxi or ride app rather than switching buses with parcels."
    }
  },
  {
    "id": "marrakech:victor-hugo->targa",
    "cityId": "marrakech",
    "fromNeighborhood": "Victor Hugo",
    "toNeighborhood": "Targa",
    "bidirectional": true,
    "estimatedDistanceKm": 3.9,
    "summary": "About 3.9 km between Victor Hugo and Targa (10–18 min by car). A metered beige petit taxi runs ~20–34 MAD by day (+50% after 20:00). Direct Marrakech Hafila bus (Line 16) costs 4–5 MAD.",
    "options": [
      {
        "id": "mk-vh-tar-taxi",
        "mode": "petit-taxi",
        "label": "Beige Petit Taxi (Metered)",
        "recommended": true,
        "tag": "Best Overall",
        "price": {
          "currency": "MAD",
          "min": 20,
          "max": 34,
          "unit": "per-ride",
          "meterExpected": true,
          "priceNote": "Official meter estimate (~7 MAD min day, ~5–5.5 MAD/km). Parked drivers may quote higher flat rates—flag a moving cab and say \"Compteur, afak.\"",
          "nightSurchargeNote": "+50% legal night tariff after 20:00 (~30–50 MAD).",
          "nightSurchargePercent": 50,
          "nightMin": 30,
          "nightMax": 50,
          "fairPriceThresholdMad": 50
        },
        "durationMinutes": {
          "min": 10,
          "max": 18
        },
        "distanceKm": 3.9,
        "comfort": 4,
        "availability": "always",
        "maxPassengers": 3,
        "luggageFit": "cabin",
        "recommendedForGroups": false,
        "info": "Door-to-door boulevard ride between Victor Hugo and Targa. Max 3 passengers per petit taxi.",
        "pickupPoint": "Petit Marché / Lycée Victor Hugo (Route de Targa)",
        "dropoffPoint": "Carrefour Targa / Entrée Targa"
      },
      {
        "id": "mk-vh-tar-app",
        "mode": "ride-app",
        "label": "Ride-Hailing App (inDrive / Roby / Uber)",
        "recommended": false,
        "tag": "No Haggling",
        "price": {
          "currency": "MAD",
          "min": 20,
          "max": 50,
          "unit": "per-ride",
          "meterExpected": false,
          "priceNote": "inDrive (cash bid) usually sits near 20–35 MAD; Roby adds a ~15 MAD dispatch fee on top of metered taxis; Uber uses licensed cars at higher upfront fares.",
          "nightSurchargeNote": "Late-night demand pushes app fares to ~25–70 MAD.",
          "nightSurchargePercent": 30,
          "nightMin": 25,
          "nightMax": 70,
          "fairPriceThresholdMad": 65
        },
        "durationMinutes": {
          "min": 10,
          "max": 24
        },
        "distanceKm": 3.9,
        "comfort": 4,
        "availability": "frequent",
        "maxPassengers": 4,
        "luggageFit": "cabin",
        "recommendedForGroups": false,
        "operatorsOrApps": [
          "inDrive",
          "Roby",
          "Uber"
        ],
        "info": "Very useful for return pickups when cruising street taxis are hard to find. Set your pin 1–2 blocks away from any official taxi rank.",
        "pickupPoint": "Petit Marché / Lycée Victor Hugo (Route de Targa)",
        "dropoffPoint": "Carrefour Targa / Entrée Targa"
      },
      {
        "id": "mk-vh-tar-bus",
        "mode": "city-bus",
        "label": "Marrakech Hafila City Bus (Line 16)",
        "tag": "Cheapest",
        "price": {
          "currency": "MAD",
          "fixed": 5,
          "unit": "per-person",
          "priceNote": "4–5 MAD paid in cash/coins on board (Marrakech Hafila, formerly ALSA).",
          "nightSurchargeNote": "No reliable late-night service after ~22:00–23:00; switch to a taxi or ride app.",
          "nightSurchargePercent": 0,
          "nightMin": 5,
          "nightMax": 5
        },
        "durationMinutes": {
          "min": 15,
          "max": 35
        },
        "distanceKm": 4.5,
        "comfort": 2,
        "availability": "frequent",
        "maxPassengers": 40,
        "luggageFit": "hand-bag",
        "recommendedForGroups": false,
        "operatorsOrApps": [
          "Marrakech Hafila (Supratours / ONCF)"
        ],
        "info": "Direct urban bus option between Lycée Victor Hugo / Route de Targa and Entrée Targa / Carrefour Targa. Stops are not announced aloud—watch live GPS.",
        "pickupPoint": "Lycée Victor Hugo / Route de Targa",
        "dropoffPoint": "Entrée Targa / Carrefour Targa"
      },
      {
        "id": "mk-vh-tar-private",
        "mode": "private-transfer",
        "label": "Private Car / Minivan (Pre-Booked)",
        "tag": "With Luggage",
        "price": {
          "currency": "MAD",
          "min": 90,
          "max": 150,
          "unit": "per-car",
          "meterExpected": false,
          "priceNote": "Negotiated or pre-booked per car (covers 4–6 passengers and large suitcases). Especially practical when departing Targa.",
          "nightSurchargeNote": "Slightly higher after 20:00 (~105–180 MAD).",
          "nightSurchargePercent": 15,
          "nightMin": 105,
          "nightMax": 180
        },
        "durationMinutes": {
          "min": 10,
          "max": 18
        },
        "distanceKm": 3.9,
        "comfort": 5,
        "availability": "book-ahead",
        "maxPassengers": 6,
        "luggageFit": "large-suitcases",
        "recommendedForGroups": true,
        "info": "Best choice for 4+ guests (petit taxis only hold 3), heavy suitcases, families, or guaranteed late-night return pickup.",
        "pickupPoint": "Petit Marché / Lycée Victor Hugo (Route de Targa)",
        "dropoffPoint": "Carrefour Targa / Entrée Targa"
      }
    ],
    "guides": [
      {
        "stepNumber": 1,
        "title": "Leave from Petit Marché / Lycée Victor Hugo (Route de Targa)",
        "description": "Step onto a main moving avenue near Petit Marché / Lycée Victor Hugo (Route de Targa)—avoid standing directly next to parked taxi ranks if calling a ride app.",
        "landmarkOrStop": "Petit Marché / Lycée Victor Hugo (Route de Targa)"
      },
      {
        "stepNumber": 2,
        "title": "Confirm the Meter Before Moving",
        "description": "Show the French/Darija driver card and say \"Compteur, afak\" (Meter, please). Expected daytime fare is ~20–34 MAD (+50% after 20:00)."
      },
      {
        "stepNumber": 3,
        "title": "Arrive at Carrefour Targa / Entrée Targa",
        "description": "Keep small coins and 20 MAD notes ready—drivers often claim they cannot break 100 or 200 MAD bills.",
        "landmarkOrStop": "Carrefour Targa / Entrée Targa"
      }
    ],
    "advices": [
      {
        "id": "mk-vh-tar-meter",
        "type": "scam-alert",
        "title": "Skip Meter-Refusing Parked Taxis",
        "message": "If a parked driver refuses the meter and demands over 50 MAD by day (80 MAD at night), step out and hail the next moving beige cab or use Roby/inDrive."
      },
      {
        "id": "mk-vh-tar-night",
        "type": "night",
        "title": "Legal +50% Night Tariff After 20:00",
        "message": "Marrakech petit taxis switch to Tariff 2 (+50%) between 20:00 and 06:00, bringing this trip to roughly 30–50 MAD. Carry small bills for easy payment."
      },
      {
        "id": "mk-vh-tar-return",
        "type": "tip",
        "title": "Plan Your Return Pickup Early",
        "message": "Empty street taxis can be scarce deep inside Targa. Save your driver’s WhatsApp number, use inDrive/Uber, or walk out to the main boulevard."
      }
    ],
    "taxiFareCheck": {
      "dayFairMinMad": 20,
      "dayFairMaxMad": 34,
      "nightFairMinMad": 30,
      "nightFairMaxMad": 50,
      "overchargeDayMad": 50,
      "overchargeNightMad": 80,
      "note": "Beige petit taxis must use the meter within Marrakech city limits (+50% Tariff 2 after 20:00)."
    },
    "driverCard": {
      "destinationFrench": "Targa (Carrefour Targa / Route de Targa)",
      "destinationArabic": "تاركة (كارفور تاركة / طريق تاركة)",
      "destinationPhonetic": "Targa",
      "nearestGateFrench": "Carrefour Targa / Warda Targa",
      "nearestGateArabic": "كارفور تاركة / وردة تاركة",
      "meterPhraseFrench": "Le compteur s’il vous plaît",
      "meterPhraseArabic": "شعل الكونتور عافاك",
      "landmarkTipFrench": "Préciser Carrefour Targa ou le nom de la résidence"
    },
    "privateTransferRecommendedWhen": "4+ passengers (petit taxis only hold 3), large suitcases, late-night trips, or deep resort pickups.",
    "categoryNotes": {
      "stays": "Full vehicle access on both ends makes door-to-door luggage transfers easy—use a private car or minivan if carrying 3+ big suitcases or travelling with 4+ guests.",
      "eats": "Going out for dinner after 20:00? Budget for the +50% legal night taxi rate (~30–50 MAD) and confirm your ride-app pickup pin on a lit main avenue.",
      "things-to-do": "Expect roughly 10–18 min door-to-door outside peak afternoon rush hour (17:30–19:30).",
      "shops": "Shoppers heading light can use Marrakech Hafila Line 16 for 4–5 MAD, or grab a beige taxi back with bags."
    }
  },
  {
    "id": "marrakech:victor-hugo->sidi-youssef-ben-ali",
    "cityId": "marrakech",
    "fromNeighborhood": "Victor Hugo",
    "toNeighborhood": "Sidi Youssef Ben Ali",
    "bidirectional": true,
    "estimatedDistanceKm": 8,
    "summary": "About 8 km between Victor Hugo and Sidi Youssef Ben Ali (19–32 min by car). A metered beige petit taxi runs ~36–56 MAD by day (+50% after 20:00).",
    "options": [
      {
        "id": "mk-vh-syba-taxi",
        "mode": "petit-taxi",
        "label": "Beige Petit Taxi (Metered)",
        "recommended": true,
        "tag": "Best Overall",
        "price": {
          "currency": "MAD",
          "min": 36,
          "max": 56,
          "unit": "per-ride",
          "meterExpected": true,
          "priceNote": "Official meter estimate (~7 MAD min day, ~5–5.5 MAD/km). Parked drivers may quote higher flat rates—flag a moving cab and say \"Compteur, afak.\"",
          "nightSurchargeNote": "+50% legal night tariff after 20:00 (~55–85 MAD).",
          "nightSurchargePercent": 50,
          "nightMin": 55,
          "nightMax": 85,
          "fairPriceThresholdMad": 80
        },
        "durationMinutes": {
          "min": 19,
          "max": 32
        },
        "distanceKm": 8,
        "comfort": 4,
        "availability": "always",
        "maxPassengers": 3,
        "luggageFit": "cabin",
        "recommendedForGroups": false,
        "info": "Door-to-door boulevard ride between Victor Hugo and Sidi Youssef Ben Ali. Max 3 passengers per petit taxi.",
        "pickupPoint": "Petit Marché / Lycée Victor Hugo (Route de Targa)",
        "dropoffPoint": "Avenue Al Moussalla / Bab Aghmat / Marché SYBA"
      },
      {
        "id": "mk-vh-syba-app",
        "mode": "ride-app",
        "label": "Ride-Hailing App (inDrive / Roby / Uber)",
        "recommended": false,
        "tag": "No Haggling",
        "price": {
          "currency": "MAD",
          "min": 40,
          "max": 75,
          "unit": "per-ride",
          "meterExpected": false,
          "priceNote": "inDrive (cash bid) usually sits near 40–58 MAD; Roby adds a ~15 MAD dispatch fee on top of metered taxis; Uber uses licensed cars at higher upfront fares.",
          "nightSurchargeNote": "Late-night demand pushes app fares to ~50–100 MAD.",
          "nightSurchargePercent": 30,
          "nightMin": 50,
          "nightMax": 100,
          "fairPriceThresholdMad": 95
        },
        "durationMinutes": {
          "min": 19,
          "max": 38
        },
        "distanceKm": 8,
        "comfort": 4,
        "availability": "frequent",
        "maxPassengers": 4,
        "luggageFit": "cabin",
        "recommendedForGroups": false,
        "operatorsOrApps": [
          "inDrive",
          "Roby",
          "Uber"
        ],
        "info": "Good way to avoid meter arguments. Move 1–2 blocks away from parked taxi stands when calling an inDrive driver.",
        "pickupPoint": "Petit Marché / Lycée Victor Hugo (Route de Targa)",
        "dropoffPoint": "Avenue Al Moussalla / Bab Aghmat / Marché SYBA"
      },
      {
        "id": "mk-vh-syba-bus",
        "mode": "city-bus",
        "label": "Marrakech Hafila City Bus (Transfer via Bab Doukkala or Arset El Bilk)",
        "tag": "Cheapest",
        "price": {
          "currency": "MAD",
          "fixed": 10,
          "unit": "per-person",
          "priceNote": "Requires 2 buses (~4–5 MAD each, cash/coins on board) switching at Bab Doukkala, Place 16 Novembre, or Arset El Bilk.",
          "nightSurchargeNote": "No reliable late-night service after ~22:00–23:00; switch to a taxi or ride app.",
          "nightSurchargePercent": 0,
          "nightMin": 10,
          "nightMax": 10
        },
        "durationMinutes": {
          "min": 46,
          "max": 76
        },
        "distanceKm": 9.2,
        "comfort": 2,
        "availability": "frequent",
        "maxPassengers": 40,
        "luggageFit": "hand-bag",
        "recommendedForGroups": false,
        "operatorsOrApps": [
          "Marrakech Hafila (Supratours / ONCF)"
        ],
        "info": "Take 16 toward central Marrakech, then switch to 6 or 7. Best for light bags only.",
        "pickupPoint": "Lycée Victor Hugo / Route de Targa",
        "dropoffPoint": "Bab Aghmat / Marché SYBA"
      },
      {
        "id": "mk-vh-syba-private",
        "mode": "private-transfer",
        "label": "Private Car / Minivan (Pre-Booked)",
        "tag": "With Luggage",
        "price": {
          "currency": "MAD",
          "min": 100,
          "max": 160,
          "unit": "per-car",
          "meterExpected": false,
          "priceNote": "Negotiated or pre-booked per car (covers 4–6 passengers and large suitcases). Especially practical when departing outer districts.",
          "nightSurchargeNote": "Slightly higher after 20:00 (~115–190 MAD).",
          "nightSurchargePercent": 15,
          "nightMin": 115,
          "nightMax": 190
        },
        "durationMinutes": {
          "min": 19,
          "max": 32
        },
        "distanceKm": 8,
        "comfort": 5,
        "availability": "book-ahead",
        "maxPassengers": 6,
        "luggageFit": "large-suitcases",
        "recommendedForGroups": true,
        "info": "Best choice for 4+ guests (petit taxis only hold 3), heavy suitcases, families, or guaranteed late-night return pickup.",
        "pickupPoint": "Petit Marché / Lycée Victor Hugo (Route de Targa)",
        "dropoffPoint": "Avenue Al Moussalla / Bab Aghmat / Marché SYBA"
      }
    ],
    "guides": [
      {
        "stepNumber": 1,
        "title": "Leave from Petit Marché / Lycée Victor Hugo (Route de Targa)",
        "description": "Step onto a main moving avenue near Petit Marché / Lycée Victor Hugo (Route de Targa)—avoid standing directly next to parked taxi ranks if calling a ride app.",
        "landmarkOrStop": "Petit Marché / Lycée Victor Hugo (Route de Targa)"
      },
      {
        "stepNumber": 2,
        "title": "Confirm the Meter Before Moving",
        "description": "Show the French/Darija driver card and say \"Compteur, afak\" (Meter, please). Expected daytime fare is ~36–56 MAD (+50% after 20:00)."
      },
      {
        "stepNumber": 3,
        "title": "Arrive at Avenue Al Moussalla / Bab Aghmat / Marché SYBA",
        "description": "Keep small coins and 20 MAD notes ready—drivers often claim they cannot break 100 or 200 MAD bills.",
        "landmarkOrStop": "Avenue Al Moussalla / Bab Aghmat / Marché SYBA"
      }
    ],
    "advices": [
      {
        "id": "mk-vh-syba-meter",
        "type": "scam-alert",
        "title": "Skip Meter-Refusing Parked Taxis",
        "message": "If a parked driver refuses the meter and demands over 80 MAD by day (125 MAD at night), step out and hail the next moving beige cab or use Roby/inDrive."
      },
      {
        "id": "mk-vh-syba-night",
        "type": "night",
        "title": "Legal +50% Night Tariff After 20:00",
        "message": "Marrakech petit taxis switch to Tariff 2 (+50%) between 20:00 and 06:00, bringing this trip to roughly 55–85 MAD. Carry small bills for easy payment."
      }
    ],
    "taxiFareCheck": {
      "dayFairMinMad": 36,
      "dayFairMaxMad": 56,
      "nightFairMinMad": 55,
      "nightFairMaxMad": 85,
      "overchargeDayMad": 80,
      "overchargeNightMad": 125,
      "note": "Beige petit taxis must use the meter within Marrakech city limits (+50% Tariff 2 after 20:00)."
    },
    "driverCard": {
      "destinationFrench": "Sidi Youssef Ben Ali / SYBA (Bab Aghmat)",
      "destinationArabic": "سيدي يوسف بن علي (باب أغمات)",
      "destinationPhonetic": "Sidi Youssef Ben Ali",
      "nearestGateFrench": "Bab Aghmat / Av. Al Moussalla",
      "nearestGateArabic": "باب أغمات / شارع المصلى",
      "meterPhraseFrench": "Le compteur s’il vous plaît",
      "meterPhraseArabic": "شعل الكونتور عافاك",
      "landmarkTipFrench": "Juste après Bab Aghmat, de l’autre côté d’Oued Issil"
    },
    "privateTransferRecommendedWhen": "4+ passengers (petit taxis only hold 3), large suitcases, late-night trips, or deep resort pickups.",
    "categoryNotes": {
      "stays": "Full vehicle access on both ends makes door-to-door luggage transfers easy—use a private car or minivan if carrying 3+ big suitcases or travelling with 4+ guests.",
      "eats": "Going out for dinner after 20:00? Budget for the +50% legal night taxi rate (~55–85 MAD) and confirm your ride-app pickup pin on a lit main avenue.",
      "things-to-do": "Expect roughly 19–32 min door-to-door outside peak afternoon rush hour (17:30–19:30).",
      "shops": "If carrying bulky shopping bags, use a direct petit taxi or ride app rather than switching buses with parcels."
    }
  },
  {
    "id": "marrakech:victor-hugo->bab-aylen",
    "cityId": "marrakech",
    "fromNeighborhood": "Victor Hugo",
    "toNeighborhood": "Bab Aylen",
    "bidirectional": true,
    "estimatedDistanceKm": 5.5,
    "summary": "About 5.5 km between Victor Hugo and Bab Aylen (16–27 min by car). A metered beige petit taxi runs ~26–42 MAD by day (+50% after 20:00).",
    "options": [
      {
        "id": "mk-vh-ba-taxi",
        "mode": "petit-taxi",
        "label": "Beige Petit Taxi (Metered)",
        "recommended": true,
        "tag": "Best Overall",
        "price": {
          "currency": "MAD",
          "min": 26,
          "max": 42,
          "unit": "per-ride",
          "meterExpected": true,
          "priceNote": "Official meter estimate (~7 MAD min day, ~5–5.5 MAD/km). Parked drivers may quote higher flat rates—flag a moving cab and say \"Compteur, afak.\"",
          "nightSurchargeNote": "+50% legal night tariff after 20:00 (~40–65 MAD).",
          "nightSurchargePercent": 50,
          "nightMin": 40,
          "nightMax": 65,
          "fairPriceThresholdMad": 60
        },
        "durationMinutes": {
          "min": 16,
          "max": 27
        },
        "distanceKm": 5.5,
        "comfort": 4,
        "availability": "always",
        "maxPassengers": 3,
        "luggageFit": "cabin",
        "recommendedForGroups": false,
        "info": "Direct car ride between Petit Marché / Lycée Victor Hugo (Route de Targa) and Porte Bab Aylen / Triq Bab Aylen. allow 2–6 min on foot from the drivable end of Triq Bab Aylen into eastern riads",
        "pickupPoint": "Petit Marché / Lycée Victor Hugo (Route de Targa)",
        "dropoffPoint": "Porte Bab Aylen / Triq Bab Aylen"
      },
      {
        "id": "mk-vh-ba-app",
        "mode": "ride-app",
        "label": "Ride-Hailing App (inDrive / Roby / Uber)",
        "recommended": false,
        "tag": "No Haggling",
        "price": {
          "currency": "MAD",
          "min": 30,
          "max": 60,
          "unit": "per-ride",
          "meterExpected": false,
          "priceNote": "inDrive (cash bid) usually sits near 30–45 MAD; Roby adds a ~15 MAD dispatch fee on top of metered taxis; Uber uses licensed cars at higher upfront fares.",
          "nightSurchargeNote": "Late-night demand pushes app fares to ~40–80 MAD.",
          "nightSurchargePercent": 30,
          "nightMin": 40,
          "nightMax": 80,
          "fairPriceThresholdMad": 75
        },
        "durationMinutes": {
          "min": 16,
          "max": 33
        },
        "distanceKm": 5.5,
        "comfort": 4,
        "availability": "frequent",
        "maxPassengers": 4,
        "luggageFit": "cabin",
        "recommendedForGroups": false,
        "operatorsOrApps": [
          "inDrive",
          "Roby",
          "Uber"
        ],
        "info": "Good way to avoid meter arguments. Move 1–2 blocks away from parked taxi stands when calling an inDrive driver.",
        "pickupPoint": "Petit Marché / Lycée Victor Hugo (Route de Targa)",
        "dropoffPoint": "Porte Bab Aylen / Triq Bab Aylen"
      },
      {
        "id": "mk-vh-ba-bus",
        "mode": "city-bus",
        "label": "Marrakech Hafila City Bus (Transfer via Bab Doukkala or Arset El Bilk)",
        "tag": "Cheapest",
        "price": {
          "currency": "MAD",
          "fixed": 10,
          "unit": "per-person",
          "priceNote": "Requires 2 buses (~4–5 MAD each, cash/coins on board) switching at Bab Doukkala, Place 16 Novembre, or Arset El Bilk.",
          "nightSurchargeNote": "No reliable late-night service after ~22:00–23:00; switch to a taxi or ride app.",
          "nightSurchargePercent": 0,
          "nightMin": 10,
          "nightMax": 10
        },
        "durationMinutes": {
          "min": 35,
          "max": 65
        },
        "distanceKm": 6.3,
        "comfort": 2,
        "availability": "frequent",
        "maxPassengers": 40,
        "luggageFit": "hand-bag",
        "recommendedForGroups": false,
        "operatorsOrApps": [
          "Marrakech Hafila (Supratours / ONCF)"
        ],
        "info": "Take 16 toward central Marrakech, then switch to 2 or 20. Best for light bags only.",
        "pickupPoint": "Lycée Victor Hugo / Route de Targa",
        "dropoffPoint": "Porte Bab Aylen"
      },
      {
        "id": "mk-vh-ba-private",
        "mode": "private-transfer",
        "label": "Private Car / Minivan (Pre-Booked)",
        "tag": "With Luggage",
        "price": {
          "currency": "MAD",
          "min": 90,
          "max": 150,
          "unit": "per-car",
          "meterExpected": false,
          "priceNote": "Negotiated or pre-booked per car (covers 4–6 passengers and large suitcases). Especially practical when departing outer districts.",
          "nightSurchargeNote": "Slightly higher after 20:00 (~105–180 MAD).",
          "nightSurchargePercent": 15,
          "nightMin": 105,
          "nightMax": 180
        },
        "durationMinutes": {
          "min": 16,
          "max": 27
        },
        "distanceKm": 5.5,
        "comfort": 5,
        "availability": "book-ahead",
        "maxPassengers": 6,
        "luggageFit": "large-suitcases",
        "recommendedForGroups": true,
        "info": "Best choice for 4+ guests (petit taxis only hold 3), heavy suitcases, families, or guaranteed late-night return pickup.",
        "pickupPoint": "Petit Marché / Lycée Victor Hugo (Route de Targa)",
        "dropoffPoint": "Porte Bab Aylen / Triq Bab Aylen"
      }
    ],
    "guides": [
      {
        "stepNumber": 1,
        "title": "Leave from Petit Marché / Lycée Victor Hugo (Route de Targa)",
        "description": "Step onto a main moving avenue near Petit Marché / Lycée Victor Hugo (Route de Targa)—avoid standing directly next to parked taxi ranks if calling a ride app.",
        "landmarkOrStop": "Petit Marché / Lycée Victor Hugo (Route de Targa)"
      },
      {
        "stepNumber": 2,
        "title": "Confirm the Meter Before Moving",
        "description": "Show the French/Darija driver card and say \"Compteur, afak\" (Meter, please). Expected daytime fare is ~26–42 MAD (+50% after 20:00)."
      },
      {
        "stepNumber": 3,
        "title": "Arrive at Porte Bab Aylen / Triq Bab Aylen",
        "description": "Have the driver stop at Porte Bab Aylen / Triq Bab Aylen (allow 2–6 min on foot from the drivable end of Triq Bab Aylen into eastern riads).",
        "landmarkOrStop": "Porte Bab Aylen / Triq Bab Aylen"
      }
    ],
    "advices": [
      {
        "id": "mk-vh-ba-meter",
        "type": "scam-alert",
        "title": "Skip Meter-Refusing Parked Taxis",
        "message": "If a parked driver refuses the meter and demands over 60 MAD by day (100 MAD at night), step out and hail the next moving beige cab or use Roby/inDrive."
      },
      {
        "id": "mk-vh-ba-night",
        "type": "night",
        "title": "Legal +50% Night Tariff After 20:00",
        "message": "Marrakech petit taxis switch to Tariff 2 (+50%) between 20:00 and 06:00, bringing this trip to roughly 40–65 MAD. Carry small bills for easy payment."
      }
    ],
    "taxiFareCheck": {
      "dayFairMinMad": 26,
      "dayFairMaxMad": 42,
      "nightFairMinMad": 40,
      "nightFairMaxMad": 65,
      "overchargeDayMad": 60,
      "overchargeNightMad": 100,
      "note": "Beige petit taxis must use the meter within Marrakech city limits (+50% Tariff 2 after 20:00)."
    },
    "driverCard": {
      "destinationFrench": "Bab Aylen (Porte Bab Aylen)",
      "destinationArabic": "باب أيلان (مدخل باب أيلان)",
      "destinationPhonetic": "Bab Aylen",
      "nearestGateFrench": "Porte Bab Aylen / Triq Bab Aylen",
      "nearestGateArabic": "باب أيلان / طريق باب أيلان",
      "meterPhraseFrench": "Le compteur s’il vous plaît",
      "meterPhraseArabic": "شعل الكونتور عافاك",
      "landmarkTipFrench": "Porte est de la Médina, côté Ben Saleh"
    },
    "privateTransferRecommendedWhen": "4+ passengers (petit taxis only hold 3), large suitcases, late-night trips, or deep resort pickups.",
    "categoryNotes": {
      "stays": "For hotel or riad moves with rolling suitcases, use a taxi/private car between Petit Marché / Lycée Victor Hugo (Route de Targa) and Porte Bab Aylen / Triq Bab Aylen and arrange a handcart porter (20–30 MAD) on the Medina side if needed.",
      "eats": "Going out for dinner after 20:00? Budget for the +50% legal night taxi rate (~40–65 MAD) and confirm your ride-app pickup pin on a lit main avenue.",
      "things-to-do": "Expect roughly 16–27 min door-to-door outside peak afternoon rush hour (17:30–19:30).",
      "shops": "If carrying bulky shopping bags, use a direct petit taxi or ride app rather than switching buses with parcels."
    }
  },
  {
    "id": "marrakech:victor-hugo->daoudiate",
    "cityId": "marrakech",
    "fromNeighborhood": "Victor Hugo",
    "toNeighborhood": "Daoudiate",
    "bidirectional": true,
    "estimatedDistanceKm": 3.6,
    "summary": "About 3.6 km between Victor Hugo and Daoudiate (10–17 min by car). A metered beige petit taxi runs ~20–32 MAD by day (+50% after 20:00).",
    "options": [
      {
        "id": "mk-vh-dao-taxi",
        "mode": "petit-taxi",
        "label": "Beige Petit Taxi (Metered)",
        "recommended": true,
        "tag": "Best Overall",
        "price": {
          "currency": "MAD",
          "min": 20,
          "max": 32,
          "unit": "per-ride",
          "meterExpected": true,
          "priceNote": "Official meter estimate (~7 MAD min day, ~5–5.5 MAD/km). Parked drivers may quote higher flat rates—flag a moving cab and say \"Compteur, afak.\"",
          "nightSurchargeNote": "+50% legal night tariff after 20:00 (~30–50 MAD).",
          "nightSurchargePercent": 50,
          "nightMin": 30,
          "nightMax": 50,
          "fairPriceThresholdMad": 50
        },
        "durationMinutes": {
          "min": 10,
          "max": 17
        },
        "distanceKm": 3.6,
        "comfort": 4,
        "availability": "always",
        "maxPassengers": 3,
        "luggageFit": "cabin",
        "recommendedForGroups": false,
        "info": "Door-to-door boulevard ride between Victor Hugo and Daoudiate. Max 3 passengers per petit taxi.",
        "pickupPoint": "Petit Marché / Lycée Victor Hugo (Route de Targa)",
        "dropoffPoint": "Avenue Allal El Fassi / Piscine Municipale / Takadoum"
      },
      {
        "id": "mk-vh-dao-app",
        "mode": "ride-app",
        "label": "Ride-Hailing App (inDrive / Roby / Uber)",
        "recommended": false,
        "tag": "No Haggling",
        "price": {
          "currency": "MAD",
          "min": 20,
          "max": 45,
          "unit": "per-ride",
          "meterExpected": false,
          "priceNote": "inDrive (cash bid) usually sits near 20–33 MAD; Roby adds a ~15 MAD dispatch fee on top of metered taxis; Uber uses licensed cars at higher upfront fares.",
          "nightSurchargeNote": "Late-night demand pushes app fares to ~25–60 MAD.",
          "nightSurchargePercent": 30,
          "nightMin": 25,
          "nightMax": 60,
          "fairPriceThresholdMad": 55
        },
        "durationMinutes": {
          "min": 10,
          "max": 23
        },
        "distanceKm": 3.6,
        "comfort": 4,
        "availability": "frequent",
        "maxPassengers": 4,
        "luggageFit": "cabin",
        "recommendedForGroups": false,
        "operatorsOrApps": [
          "inDrive",
          "Roby",
          "Uber"
        ],
        "info": "Good way to avoid meter arguments. Move 1–2 blocks away from parked taxi stands when calling an inDrive driver.",
        "pickupPoint": "Petit Marché / Lycée Victor Hugo (Route de Targa)",
        "dropoffPoint": "Avenue Allal El Fassi / Piscine Municipale / Takadoum"
      },
      {
        "id": "mk-vh-dao-bus",
        "mode": "city-bus",
        "label": "Marrakech Hafila City Bus (Transfer via Bab Doukkala or Arset El Bilk)",
        "tag": "Cheapest",
        "price": {
          "currency": "MAD",
          "fixed": 10,
          "unit": "per-person",
          "priceNote": "Requires 2 buses (~4–5 MAD each, cash/coins on board) switching at Bab Doukkala, Place 16 Novembre, or Arset El Bilk.",
          "nightSurchargeNote": "No reliable late-night service after ~22:00–23:00; switch to a taxi or ride app.",
          "nightSurchargePercent": 0,
          "nightMin": 10,
          "nightMax": 10
        },
        "durationMinutes": {
          "min": 26,
          "max": 56
        },
        "distanceKm": 4.1,
        "comfort": 2,
        "availability": "frequent",
        "maxPassengers": 40,
        "luggageFit": "hand-bag",
        "recommendedForGroups": false,
        "operatorsOrApps": [
          "Marrakech Hafila (Supratours / ONCF)"
        ],
        "info": "Take 16 toward central Marrakech, then switch to 2 or 4. Best for light bags only.",
        "pickupPoint": "Lycée Victor Hugo / Route de Targa",
        "dropoffPoint": "Takadoum / Avenue Allal El Fassi"
      }
    ],
    "guides": [
      {
        "stepNumber": 1,
        "title": "Leave from Petit Marché / Lycée Victor Hugo (Route de Targa)",
        "description": "Step onto a main moving avenue near Petit Marché / Lycée Victor Hugo (Route de Targa)—avoid standing directly next to parked taxi ranks if calling a ride app.",
        "landmarkOrStop": "Petit Marché / Lycée Victor Hugo (Route de Targa)"
      },
      {
        "stepNumber": 2,
        "title": "Confirm the Meter Before Moving",
        "description": "Show the French/Darija driver card and say \"Compteur, afak\" (Meter, please). Expected daytime fare is ~20–32 MAD (+50% after 20:00)."
      },
      {
        "stepNumber": 3,
        "title": "Arrive at Avenue Allal El Fassi / Piscine Municipale / Takadoum",
        "description": "Keep small coins and 20 MAD notes ready—drivers often claim they cannot break 100 or 200 MAD bills.",
        "landmarkOrStop": "Avenue Allal El Fassi / Piscine Municipale / Takadoum"
      }
    ],
    "advices": [
      {
        "id": "mk-vh-dao-meter",
        "type": "scam-alert",
        "title": "Skip Meter-Refusing Parked Taxis",
        "message": "If a parked driver refuses the meter and demands over 50 MAD by day (80 MAD at night), step out and hail the next moving beige cab or use Roby/inDrive."
      },
      {
        "id": "mk-vh-dao-night",
        "type": "night",
        "title": "Legal +50% Night Tariff After 20:00",
        "message": "Marrakech petit taxis switch to Tariff 2 (+50%) between 20:00 and 06:00, bringing this trip to roughly 30–50 MAD. Carry small bills for easy payment."
      }
    ],
    "taxiFareCheck": {
      "dayFairMinMad": 20,
      "dayFairMaxMad": 32,
      "nightFairMinMad": 30,
      "nightFairMaxMad": 50,
      "overchargeDayMad": 50,
      "overchargeNightMad": 80,
      "note": "Beige petit taxis must use the meter within Marrakech city limits (+50% Tariff 2 after 20:00)."
    },
    "driverCard": {
      "destinationFrench": "Daoudiate (Av. Allal El Fassi / Takadoum)",
      "destinationArabic": "الداوديات (شارع علال الفاسي / التقدم)",
      "destinationPhonetic": "Daoudiate",
      "nearestGateFrench": "Piscine Municipale / Av. Allal El Fassi",
      "nearestGateArabic": "المسبح البلدي / شارع علال الفاسي",
      "meterPhraseFrench": "Le compteur s’il vous plaît",
      "meterPhraseArabic": "شعل الكونتور عافاك",
      "landmarkTipFrench": "Sur l’avenue Allal El Fassi, quartier Daoudiate"
    },
    "categoryNotes": {
      "stays": "Full vehicle access on both ends makes door-to-door luggage transfers easy—use a private car or minivan if carrying 3+ big suitcases or travelling with 4+ guests.",
      "eats": "Going out for dinner after 20:00? Budget for the +50% legal night taxi rate (~30–50 MAD) and confirm your ride-app pickup pin on a lit main avenue.",
      "things-to-do": "Expect roughly 10–17 min door-to-door outside peak afternoon rush hour (17:30–19:30).",
      "shops": "If carrying bulky shopping bags, use a direct petit taxi or ride app rather than switching buses with parcels."
    }
  },
  {
    "id": "marrakech:victor-hugo->mabrouka",
    "cityId": "marrakech",
    "fromNeighborhood": "Victor Hugo",
    "toNeighborhood": "Mabrouka",
    "bidirectional": true,
    "estimatedDistanceKm": 2.7,
    "summary": "About 2.7 km between Victor Hugo and Mabrouka (8–14 min by car). A metered beige petit taxi runs ~16–28 MAD by day (+50% after 20:00).",
    "options": [
      {
        "id": "mk-vh-mab-walk",
        "mode": "walk",
        "label": "Walk between Victor Hugo and Mabrouka",
        "recommended": false,
        "tag": "Cheapest",
        "price": {
          "currency": "MAD",
          "fixed": 0,
          "unit": "per-person",
          "priceNote": "Free on foot.",
          "nightMin": 0,
          "nightMax": 0,
          "nightSurchargePercent": 0
        },
        "durationMinutes": {
          "min": 32,
          "max": 41
        },
        "distanceKm": 2.7,
        "comfort": 3,
        "availability": "always",
        "maxPassengers": 10,
        "luggageFit": "hand-bag",
        "recommendedForGroups": false,
        "info": "Straightforward 32–41 min urban walk linking Lycée Victor Hugo / Route de Targa and Hay Mabrouka / Route de Safi (near Sidi Ghanem). Avoid midday heat in summer.",
        "pickupPoint": "Petit Marché / Lycée Victor Hugo (Route de Targa)",
        "dropoffPoint": "Hay Mabrouka / Route de Safi (near Sidi Ghanem)"
      },
      {
        "id": "mk-vh-mab-taxi",
        "mode": "petit-taxi",
        "label": "Beige Petit Taxi (Metered)",
        "recommended": true,
        "tag": "Best Overall",
        "price": {
          "currency": "MAD",
          "min": 16,
          "max": 28,
          "unit": "per-ride",
          "meterExpected": true,
          "priceNote": "Official meter estimate (~7 MAD min day, ~5–5.5 MAD/km). Parked drivers may quote higher flat rates—flag a moving cab and say \"Compteur, afak.\"",
          "nightSurchargeNote": "+50% legal night tariff after 20:00 (~25–40 MAD).",
          "nightSurchargePercent": 50,
          "nightMin": 25,
          "nightMax": 40,
          "fairPriceThresholdMad": 45
        },
        "durationMinutes": {
          "min": 8,
          "max": 14
        },
        "distanceKm": 2.7,
        "comfort": 4,
        "availability": "always",
        "maxPassengers": 3,
        "luggageFit": "cabin",
        "recommendedForGroups": false,
        "info": "Door-to-door boulevard ride between Victor Hugo and Mabrouka. Max 3 passengers per petit taxi.",
        "pickupPoint": "Petit Marché / Lycée Victor Hugo (Route de Targa)",
        "dropoffPoint": "Hay Mabrouka / Route de Safi (near Sidi Ghanem)"
      },
      {
        "id": "mk-vh-mab-app",
        "mode": "ride-app",
        "label": "Ride-Hailing App (inDrive / Roby / Uber)",
        "recommended": false,
        "tag": "No Haggling",
        "price": {
          "currency": "MAD",
          "min": 20,
          "max": 40,
          "unit": "per-ride",
          "meterExpected": false,
          "priceNote": "inDrive (cash bid) usually sits near 20–30 MAD; Roby adds a ~15 MAD dispatch fee on top of metered taxis; Uber uses licensed cars at higher upfront fares.",
          "nightSurchargeNote": "Late-night demand pushes app fares to ~25–55 MAD.",
          "nightSurchargePercent": 30,
          "nightMin": 25,
          "nightMax": 55,
          "fairPriceThresholdMad": 50
        },
        "durationMinutes": {
          "min": 8,
          "max": 20
        },
        "distanceKm": 2.7,
        "comfort": 4,
        "availability": "frequent",
        "maxPassengers": 4,
        "luggageFit": "cabin",
        "recommendedForGroups": false,
        "operatorsOrApps": [
          "inDrive",
          "Roby",
          "Uber"
        ],
        "info": "Good way to avoid meter arguments. Move 1–2 blocks away from parked taxi stands when calling an inDrive driver.",
        "pickupPoint": "Petit Marché / Lycée Victor Hugo (Route de Targa)",
        "dropoffPoint": "Hay Mabrouka / Route de Safi (near Sidi Ghanem)"
      },
      {
        "id": "mk-vh-mab-bus",
        "mode": "city-bus",
        "label": "Marrakech Hafila City Bus (Transfer via Bab Doukkala or Arset El Bilk)",
        "tag": "Cheapest",
        "price": {
          "currency": "MAD",
          "fixed": 10,
          "unit": "per-person",
          "priceNote": "Requires 2 buses (~4–5 MAD each, cash/coins on board) switching at Bab Doukkala, Place 16 Novembre, or Arset El Bilk.",
          "nightSurchargeNote": "No reliable late-night service after ~22:00–23:00; switch to a taxi or ride app.",
          "nightSurchargePercent": 0,
          "nightMin": 10,
          "nightMax": 10
        },
        "durationMinutes": {
          "min": 25,
          "max": 55
        },
        "distanceKm": 3.1,
        "comfort": 2,
        "availability": "frequent",
        "maxPassengers": 40,
        "luggageFit": "hand-bag",
        "recommendedForGroups": false,
        "operatorsOrApps": [
          "Marrakech Hafila (Supratours / ONCF)"
        ],
        "info": "Take 16 toward central Marrakech, then switch to 15. Best for light bags only.",
        "pickupPoint": "Lycée Victor Hugo / Route de Targa",
        "dropoffPoint": "Attijari Sidi Ghanem / Route de Safi"
      }
    ],
    "guides": [
      {
        "stepNumber": 1,
        "title": "Leave from Petit Marché / Lycée Victor Hugo (Route de Targa)",
        "description": "Step onto a main moving avenue near Petit Marché / Lycée Victor Hugo (Route de Targa)—avoid standing directly next to parked taxi ranks if calling a ride app.",
        "landmarkOrStop": "Petit Marché / Lycée Victor Hugo (Route de Targa)"
      },
      {
        "stepNumber": 2,
        "title": "Confirm the Meter Before Moving",
        "description": "Show the French/Darija driver card and say \"Compteur, afak\" (Meter, please). Expected daytime fare is ~16–28 MAD (+50% after 20:00)."
      },
      {
        "stepNumber": 3,
        "title": "Arrive at Hay Mabrouka / Route de Safi (near Sidi Ghanem)",
        "description": "Keep small coins and 20 MAD notes ready—drivers often claim they cannot break 100 or 200 MAD bills.",
        "landmarkOrStop": "Hay Mabrouka / Route de Safi (near Sidi Ghanem)"
      }
    ],
    "advices": [
      {
        "id": "mk-vh-mab-meter",
        "type": "scam-alert",
        "title": "Skip Meter-Refusing Parked Taxis",
        "message": "If a parked driver refuses the meter and demands over 45 MAD by day (65 MAD at night), step out and hail the next moving beige cab or use Roby/inDrive."
      },
      {
        "id": "mk-vh-mab-night",
        "type": "night",
        "title": "Legal +50% Night Tariff After 20:00",
        "message": "Marrakech petit taxis switch to Tariff 2 (+50%) between 20:00 and 06:00, bringing this trip to roughly 25–40 MAD. Carry small bills for easy payment."
      },
      {
        "id": "mk-vh-mab-mabrouka-confusion",
        "title": "Do Not Confuse Hay Mabrouka with Riad Mabrouka",
        "message": "Hay Mabrouka sits on Route de Safi near Sidi Ghanem in northwest Marrakech—it is completely separate from Riad Mabrouka inside the Medina.",
        "type": "warning"
      }
    ],
    "taxiFareCheck": {
      "dayFairMinMad": 16,
      "dayFairMaxMad": 28,
      "nightFairMinMad": 25,
      "nightFairMaxMad": 40,
      "overchargeDayMad": 45,
      "overchargeNightMad": 65,
      "note": "Beige petit taxis must use the meter within Marrakech city limits (+50% Tariff 2 after 20:00)."
    },
    "driverCard": {
      "destinationFrench": "Hay Mabrouka (Route de Safi / près Sidi Ghanem)",
      "destinationArabic": "حي مبروكة (طريق آسفي / قرب سيدي غانم)",
      "destinationPhonetic": "Hay Mabrouka",
      "nearestGateFrench": "Route de Safi / Attijari Sidi Ghanem",
      "nearestGateArabic": "طريق آسفي / التجاري سيدي غانم",
      "meterPhraseFrench": "Le compteur s’il vous plaît",
      "meterPhraseArabic": "شعل الكونتور عافاك",
      "landmarkTipFrench": "Hay Mabrouka (Route de Safi), PAS le Riad Mabrouka en Médina"
    },
    "categoryNotes": {
      "stays": "Full vehicle access on both ends makes door-to-door luggage transfers easy—use a private car or minivan if carrying 3+ big suitcases or travelling with 4+ guests.",
      "eats": "Going out for dinner after 20:00? Budget for the +50% legal night taxi rate (~25–40 MAD) and confirm your ride-app pickup pin on a lit main avenue.",
      "things-to-do": "Expect roughly 8–14 min door-to-door outside peak afternoon rush hour (17:30–19:30).",
      "shops": "If carrying bulky shopping bags, use a direct petit taxi or ride app rather than switching buses with parcels."
    }
  },
  {
    "id": "marrakech:victor-hugo->massira-1-3",
    "cityId": "marrakech",
    "fromNeighborhood": "Victor Hugo",
    "toNeighborhood": "Massira (1-3)",
    "bidirectional": true,
    "estimatedDistanceKm": 3.3,
    "summary": "About 3.3 km between Victor Hugo and Massira (1-3) (9–16 min by car). A metered beige petit taxi runs ~18–30 MAD by day (+50% after 20:00).",
    "options": [
      {
        "id": "mk-vh-mas-walk",
        "mode": "walk",
        "label": "Walk between Victor Hugo and Massira (1-3)",
        "recommended": false,
        "tag": "Cheapest",
        "price": {
          "currency": "MAD",
          "fixed": 0,
          "unit": "per-person",
          "priceNote": "Free on foot.",
          "nightMin": 0,
          "nightMax": 0,
          "nightSurchargePercent": 0
        },
        "durationMinutes": {
          "min": 40,
          "max": 50
        },
        "distanceKm": 3.3,
        "comfort": 3,
        "availability": "always",
        "maxPassengers": 10,
        "luggageFit": "hand-bag",
        "recommendedForGroups": false,
        "info": "Straightforward 40–50 min urban walk linking Lycée Victor Hugo / Route de Targa and Massira 1 / Massira 3 / Rond-point Doha. Avoid midday heat in summer.",
        "pickupPoint": "Petit Marché / Lycée Victor Hugo (Route de Targa)",
        "dropoffPoint": "Massira 1 / Massira 3 / Rond-point Doha"
      },
      {
        "id": "mk-vh-mas-taxi",
        "mode": "petit-taxi",
        "label": "Beige Petit Taxi (Metered)",
        "recommended": true,
        "tag": "Best Overall",
        "price": {
          "currency": "MAD",
          "min": 18,
          "max": 30,
          "unit": "per-ride",
          "meterExpected": true,
          "priceNote": "Official meter estimate (~7 MAD min day, ~5–5.5 MAD/km). Parked drivers may quote higher flat rates—flag a moving cab and say \"Compteur, afak.\"",
          "nightSurchargeNote": "+50% legal night tariff after 20:00 (~25–45 MAD).",
          "nightSurchargePercent": 50,
          "nightMin": 25,
          "nightMax": 45,
          "fairPriceThresholdMad": 45
        },
        "durationMinutes": {
          "min": 9,
          "max": 16
        },
        "distanceKm": 3.3,
        "comfort": 4,
        "availability": "always",
        "maxPassengers": 3,
        "luggageFit": "cabin",
        "recommendedForGroups": false,
        "info": "Door-to-door boulevard ride between Victor Hugo and Massira (1-3). Max 3 passengers per petit taxi.",
        "pickupPoint": "Petit Marché / Lycée Victor Hugo (Route de Targa)",
        "dropoffPoint": "Massira 1 / Massira 3 / Rond-point Doha"
      },
      {
        "id": "mk-vh-mas-app",
        "mode": "ride-app",
        "label": "Ride-Hailing App (inDrive / Roby / Uber)",
        "recommended": false,
        "tag": "No Haggling",
        "price": {
          "currency": "MAD",
          "min": 20,
          "max": 45,
          "unit": "per-ride",
          "meterExpected": false,
          "priceNote": "inDrive (cash bid) usually sits near 20–33 MAD; Roby adds a ~15 MAD dispatch fee on top of metered taxis; Uber uses licensed cars at higher upfront fares.",
          "nightSurchargeNote": "Late-night demand pushes app fares to ~25–60 MAD.",
          "nightSurchargePercent": 30,
          "nightMin": 25,
          "nightMax": 60,
          "fairPriceThresholdMad": 55
        },
        "durationMinutes": {
          "min": 9,
          "max": 22
        },
        "distanceKm": 3.3,
        "comfort": 4,
        "availability": "frequent",
        "maxPassengers": 4,
        "luggageFit": "cabin",
        "recommendedForGroups": false,
        "operatorsOrApps": [
          "inDrive",
          "Roby",
          "Uber"
        ],
        "info": "Good way to avoid meter arguments. Move 1–2 blocks away from parked taxi stands when calling an inDrive driver.",
        "pickupPoint": "Petit Marché / Lycée Victor Hugo (Route de Targa)",
        "dropoffPoint": "Massira 1 / Massira 3 / Rond-point Doha"
      },
      {
        "id": "mk-vh-mas-bus",
        "mode": "city-bus",
        "label": "Marrakech Hafila City Bus (Transfer via Bab Doukkala or Arset El Bilk)",
        "tag": "Cheapest",
        "price": {
          "currency": "MAD",
          "fixed": 10,
          "unit": "per-person",
          "priceNote": "Requires 2 buses (~4–5 MAD each, cash/coins on board) switching at Bab Doukkala, Place 16 Novembre, or Arset El Bilk.",
          "nightSurchargeNote": "No reliable late-night service after ~22:00–23:00; switch to a taxi or ride app.",
          "nightSurchargePercent": 0,
          "nightMin": 10,
          "nightMax": 10
        },
        "durationMinutes": {
          "min": 25,
          "max": 55
        },
        "distanceKm": 3.8,
        "comfort": 2,
        "availability": "frequent",
        "maxPassengers": 40,
        "luggageFit": "hand-bag",
        "recommendedForGroups": false,
        "operatorsOrApps": [
          "Marrakech Hafila (Supratours / ONCF)"
        ],
        "info": "Take 16 toward central Marrakech, then switch to 5 or 6. Best for light bags only.",
        "pickupPoint": "Lycée Victor Hugo / Route de Targa",
        "dropoffPoint": "Rond-point Doha / Massira 3"
      }
    ],
    "guides": [
      {
        "stepNumber": 1,
        "title": "Leave from Petit Marché / Lycée Victor Hugo (Route de Targa)",
        "description": "Step onto a main moving avenue near Petit Marché / Lycée Victor Hugo (Route de Targa)—avoid standing directly next to parked taxi ranks if calling a ride app.",
        "landmarkOrStop": "Petit Marché / Lycée Victor Hugo (Route de Targa)"
      },
      {
        "stepNumber": 2,
        "title": "Confirm the Meter Before Moving",
        "description": "Show the French/Darija driver card and say \"Compteur, afak\" (Meter, please). Expected daytime fare is ~18–30 MAD (+50% after 20:00)."
      },
      {
        "stepNumber": 3,
        "title": "Arrive at Massira 1 / Massira 3 / Rond-point Doha",
        "description": "Keep small coins and 20 MAD notes ready—drivers often claim they cannot break 100 or 200 MAD bills.",
        "landmarkOrStop": "Massira 1 / Massira 3 / Rond-point Doha"
      }
    ],
    "advices": [
      {
        "id": "mk-vh-mas-meter",
        "type": "scam-alert",
        "title": "Skip Meter-Refusing Parked Taxis",
        "message": "If a parked driver refuses the meter and demands over 45 MAD by day (70 MAD at night), step out and hail the next moving beige cab or use Roby/inDrive."
      },
      {
        "id": "mk-vh-mas-night",
        "type": "night",
        "title": "Legal +50% Night Tariff After 20:00",
        "message": "Marrakech petit taxis switch to Tariff 2 (+50%) between 20:00 and 06:00, bringing this trip to roughly 25–45 MAD. Carry small bills for easy payment."
      }
    ],
    "taxiFareCheck": {
      "dayFairMinMad": 18,
      "dayFairMaxMad": 30,
      "nightFairMinMad": 25,
      "nightFairMaxMad": 45,
      "overchargeDayMad": 45,
      "overchargeNightMad": 70,
      "note": "Beige petit taxis must use the meter within Marrakech city limits (+50% Tariff 2 after 20:00)."
    },
    "driverCard": {
      "destinationFrench": "Al Massira 1-3 (Rond-point Doha)",
      "destinationArabic": "المسيرة 1-3 (مدارة الضحى)",
      "destinationPhonetic": "Al Massira",
      "nearestGateFrench": "Massira 1 / Massira 3 / Rond-point Doha",
      "nearestGateArabic": "المسيرة 1 / المسيرة 3 / مدارة الضحى",
      "meterPhraseFrench": "Le compteur s’il vous plaît",
      "meterPhraseArabic": "شعل الكونتور عافاك",
      "landmarkTipFrench": "Préciser Massira 1, 2 ou 3 selon votre adresse"
    },
    "categoryNotes": {
      "stays": "Full vehicle access on both ends makes door-to-door luggage transfers easy—use a private car or minivan if carrying 3+ big suitcases or travelling with 4+ guests.",
      "eats": "Going out for dinner after 20:00? Budget for the +50% legal night taxi rate (~25–45 MAD) and confirm your ride-app pickup pin on a lit main avenue.",
      "things-to-do": "Expect roughly 9–16 min door-to-door outside peak afternoon rush hour (17:30–19:30).",
      "shops": "If carrying bulky shopping bags, use a direct petit taxi or ride app rather than switching buses with parcels."
    }
  },
  {
    "id": "marrakech:victor-hugo->hay-hassani",
    "cityId": "marrakech",
    "fromNeighborhood": "Victor Hugo",
    "toNeighborhood": "Hay Hassani",
    "bidirectional": true,
    "estimatedDistanceKm": 3,
    "summary": "About 3 km between Victor Hugo and Hay Hassani (8–15 min by car). A metered beige petit taxi runs ~18–28 MAD by day (+50% after 20:00).",
    "options": [
      {
        "id": "mk-vh-hh-walk",
        "mode": "walk",
        "label": "Walk between Victor Hugo and Hay Hassani",
        "recommended": false,
        "tag": "Cheapest",
        "price": {
          "currency": "MAD",
          "fixed": 0,
          "unit": "per-person",
          "priceNote": "Free on foot.",
          "nightMin": 0,
          "nightMax": 0,
          "nightSurchargePercent": 0
        },
        "durationMinutes": {
          "min": 36,
          "max": 45
        },
        "distanceKm": 3,
        "comfort": 3,
        "availability": "always",
        "maxPassengers": 10,
        "luggageFit": "hand-bag",
        "recommendedForGroups": false,
        "info": "Straightforward 36–45 min urban walk linking Lycée Victor Hugo / Route de Targa and Pharmacie Hay Hassani / Avenue d’Essaouira. Avoid midday heat in summer.",
        "pickupPoint": "Petit Marché / Lycée Victor Hugo (Route de Targa)",
        "dropoffPoint": "Pharmacie Hay Hassani / Avenue d’Essaouira"
      },
      {
        "id": "mk-vh-hh-taxi",
        "mode": "petit-taxi",
        "label": "Beige Petit Taxi (Metered)",
        "recommended": true,
        "tag": "Best Overall",
        "price": {
          "currency": "MAD",
          "min": 18,
          "max": 28,
          "unit": "per-ride",
          "meterExpected": true,
          "priceNote": "Official meter estimate (~7 MAD min day, ~5–5.5 MAD/km). Parked drivers may quote higher flat rates—flag a moving cab and say \"Compteur, afak.\"",
          "nightSurchargeNote": "+50% legal night tariff after 20:00 (~25–40 MAD).",
          "nightSurchargePercent": 50,
          "nightMin": 25,
          "nightMax": 40,
          "fairPriceThresholdMad": 45
        },
        "durationMinutes": {
          "min": 8,
          "max": 15
        },
        "distanceKm": 3,
        "comfort": 4,
        "availability": "always",
        "maxPassengers": 3,
        "luggageFit": "cabin",
        "recommendedForGroups": false,
        "info": "Door-to-door boulevard ride between Victor Hugo and Hay Hassani. Max 3 passengers per petit taxi.",
        "pickupPoint": "Petit Marché / Lycée Victor Hugo (Route de Targa)",
        "dropoffPoint": "Pharmacie Hay Hassani / Avenue d’Essaouira"
      },
      {
        "id": "mk-vh-hh-app",
        "mode": "ride-app",
        "label": "Ride-Hailing App (inDrive / Roby / Uber)",
        "recommended": false,
        "tag": "No Haggling",
        "price": {
          "currency": "MAD",
          "min": 20,
          "max": 40,
          "unit": "per-ride",
          "meterExpected": false,
          "priceNote": "inDrive (cash bid) usually sits near 20–30 MAD; Roby adds a ~15 MAD dispatch fee on top of metered taxis; Uber uses licensed cars at higher upfront fares.",
          "nightSurchargeNote": "Late-night demand pushes app fares to ~25–55 MAD.",
          "nightSurchargePercent": 30,
          "nightMin": 25,
          "nightMax": 55,
          "fairPriceThresholdMad": 50
        },
        "durationMinutes": {
          "min": 8,
          "max": 21
        },
        "distanceKm": 3,
        "comfort": 4,
        "availability": "frequent",
        "maxPassengers": 4,
        "luggageFit": "cabin",
        "recommendedForGroups": false,
        "operatorsOrApps": [
          "inDrive",
          "Roby",
          "Uber"
        ],
        "info": "Good way to avoid meter arguments. Move 1–2 blocks away from parked taxi stands when calling an inDrive driver.",
        "pickupPoint": "Petit Marché / Lycée Victor Hugo (Route de Targa)",
        "dropoffPoint": "Pharmacie Hay Hassani / Avenue d’Essaouira"
      },
      {
        "id": "mk-vh-hh-bus",
        "mode": "city-bus",
        "label": "Marrakech Hafila City Bus (Transfer via Bab Doukkala or Arset El Bilk)",
        "tag": "Cheapest",
        "price": {
          "currency": "MAD",
          "fixed": 10,
          "unit": "per-person",
          "priceNote": "Requires 2 buses (~4–5 MAD each, cash/coins on board) switching at Bab Doukkala, Place 16 Novembre, or Arset El Bilk.",
          "nightSurchargeNote": "No reliable late-night service after ~22:00–23:00; switch to a taxi or ride app.",
          "nightSurchargePercent": 0,
          "nightMin": 10,
          "nightMax": 10
        },
        "durationMinutes": {
          "min": 25,
          "max": 55
        },
        "distanceKm": 3.5,
        "comfort": 2,
        "availability": "frequent",
        "maxPassengers": 40,
        "luggageFit": "hand-bag",
        "recommendedForGroups": false,
        "operatorsOrApps": [
          "Marrakech Hafila (Supratours / ONCF)"
        ],
        "info": "Take 16 toward central Marrakech, then switch to 5 or 20. Best for light bags only.",
        "pickupPoint": "Lycée Victor Hugo / Route de Targa",
        "dropoffPoint": "Hay Hassani / Avenue d’Essaouira"
      }
    ],
    "guides": [
      {
        "stepNumber": 1,
        "title": "Leave from Petit Marché / Lycée Victor Hugo (Route de Targa)",
        "description": "Step onto a main moving avenue near Petit Marché / Lycée Victor Hugo (Route de Targa)—avoid standing directly next to parked taxi ranks if calling a ride app.",
        "landmarkOrStop": "Petit Marché / Lycée Victor Hugo (Route de Targa)"
      },
      {
        "stepNumber": 2,
        "title": "Confirm the Meter Before Moving",
        "description": "Show the French/Darija driver card and say \"Compteur, afak\" (Meter, please). Expected daytime fare is ~18–28 MAD (+50% after 20:00)."
      },
      {
        "stepNumber": 3,
        "title": "Arrive at Pharmacie Hay Hassani / Avenue d’Essaouira",
        "description": "Keep small coins and 20 MAD notes ready—drivers often claim they cannot break 100 or 200 MAD bills.",
        "landmarkOrStop": "Pharmacie Hay Hassani / Avenue d’Essaouira"
      }
    ],
    "advices": [
      {
        "id": "mk-vh-hh-meter",
        "type": "scam-alert",
        "title": "Skip Meter-Refusing Parked Taxis",
        "message": "If a parked driver refuses the meter and demands over 45 MAD by day (65 MAD at night), step out and hail the next moving beige cab or use Roby/inDrive."
      },
      {
        "id": "mk-vh-hh-night",
        "type": "night",
        "title": "Legal +50% Night Tariff After 20:00",
        "message": "Marrakech petit taxis switch to Tariff 2 (+50%) between 20:00 and 06:00, bringing this trip to roughly 25–40 MAD. Carry small bills for easy payment."
      },
      {
        "id": "mk-vh-hh-hay-hassani-confusion",
        "title": "Check City Pin: Marrakech Hay Hassani",
        "message": "Confirm your map pin is inside Marrakech (next to Massira 1 on Avenue d’Essaouira) and not Casablanca’s Hay Hassani.",
        "type": "warning"
      }
    ],
    "taxiFareCheck": {
      "dayFairMinMad": 18,
      "dayFairMaxMad": 28,
      "nightFairMinMad": 25,
      "nightFairMaxMad": 40,
      "overchargeDayMad": 45,
      "overchargeNightMad": 65,
      "note": "Beige petit taxis must use the meter within Marrakech city limits (+50% Tariff 2 after 20:00)."
    },
    "driverCard": {
      "destinationFrench": "Hay Hassani Marrakech (Av. d’Essaouira)",
      "destinationArabic": "الحي الحسني مراكش (شارع الصويرة)",
      "destinationPhonetic": "Hay Hassani",
      "nearestGateFrench": "Pharmacie Hay Hassani / Av. d’Essaouira",
      "nearestGateArabic": "صيدلية الحي الحسني / شارع الصويرة",
      "meterPhraseFrench": "Le compteur s’il vous plaît",
      "meterPhraseArabic": "شعل الكونتور عافاك",
      "landmarkTipFrench": "À côté de Massira 1, sur la route d’Essaouira"
    },
    "categoryNotes": {
      "stays": "Full vehicle access on both ends makes door-to-door luggage transfers easy—use a private car or minivan if carrying 3+ big suitcases or travelling with 4+ guests.",
      "eats": "Going out for dinner after 20:00? Budget for the +50% legal night taxi rate (~25–40 MAD) and confirm your ride-app pickup pin on a lit main avenue.",
      "things-to-do": "Expect roughly 8–15 min door-to-door outside peak afternoon rush hour (17:30–19:30).",
      "shops": "If carrying bulky shopping bags, use a direct petit taxi or ride app rather than switching buses with parcels."
    }
  },
  {
    "id": "marrakech:victor-hugo->mhamid",
    "cityId": "marrakech",
    "fromNeighborhood": "Victor Hugo",
    "toNeighborhood": "M’hamid",
    "bidirectional": true,
    "estimatedDistanceKm": 7.1,
    "summary": "About 7.1 km between Victor Hugo and M’hamid (17–29 min by car). A metered beige petit taxi runs ~32–52 MAD by day (+50% after 20:00).",
    "options": [
      {
        "id": "mk-vh-mh-taxi",
        "mode": "petit-taxi",
        "label": "Beige Petit Taxi (Metered)",
        "recommended": true,
        "tag": "Best Overall",
        "price": {
          "currency": "MAD",
          "min": 32,
          "max": 52,
          "unit": "per-ride",
          "meterExpected": true,
          "priceNote": "Official meter estimate (~7 MAD min day, ~5–5.5 MAD/km). Parked drivers may quote higher flat rates—flag a moving cab and say \"Compteur, afak.\"",
          "nightSurchargeNote": "+50% legal night tariff after 20:00 (~50–80 MAD).",
          "nightSurchargePercent": 50,
          "nightMin": 50,
          "nightMax": 80,
          "fairPriceThresholdMad": 75
        },
        "durationMinutes": {
          "min": 17,
          "max": 29
        },
        "distanceKm": 7.1,
        "comfort": 4,
        "availability": "always",
        "maxPassengers": 3,
        "luggageFit": "cabin",
        "recommendedForGroups": false,
        "info": "Door-to-door boulevard ride between Victor Hugo and M’hamid. Max 3 passengers per petit taxi.",
        "pickupPoint": "Petit Marché / Lycée Victor Hugo (Route de Targa)",
        "dropoffPoint": "Qouas / M’hamid 3 (Maatallah) / M’hamid 9"
      },
      {
        "id": "mk-vh-mh-app",
        "mode": "ride-app",
        "label": "Ride-Hailing App (inDrive / Roby / Uber)",
        "recommended": false,
        "tag": "No Haggling",
        "price": {
          "currency": "MAD",
          "min": 35,
          "max": 70,
          "unit": "per-ride",
          "meterExpected": false,
          "priceNote": "inDrive (cash bid) usually sits near 35–53 MAD; Roby adds a ~15 MAD dispatch fee on top of metered taxis; Uber uses licensed cars at higher upfront fares.",
          "nightSurchargeNote": "Late-night demand pushes app fares to ~45–95 MAD.",
          "nightSurchargePercent": 30,
          "nightMin": 45,
          "nightMax": 95,
          "fairPriceThresholdMad": 90
        },
        "durationMinutes": {
          "min": 17,
          "max": 35
        },
        "distanceKm": 7.1,
        "comfort": 4,
        "availability": "frequent",
        "maxPassengers": 4,
        "luggageFit": "cabin",
        "recommendedForGroups": false,
        "operatorsOrApps": [
          "inDrive",
          "Roby",
          "Uber"
        ],
        "info": "Good way to avoid meter arguments. Move 1–2 blocks away from parked taxi stands when calling an inDrive driver.",
        "pickupPoint": "Petit Marché / Lycée Victor Hugo (Route de Targa)",
        "dropoffPoint": "Qouas / M’hamid 3 (Maatallah) / M’hamid 9"
      },
      {
        "id": "mk-vh-mh-bus",
        "mode": "city-bus",
        "label": "Marrakech Hafila City Bus (Transfer via Bab Doukkala or Arset El Bilk)",
        "tag": "Cheapest",
        "price": {
          "currency": "MAD",
          "fixed": 10,
          "unit": "per-person",
          "priceNote": "Requires 2 buses (~4–5 MAD each, cash/coins on board) switching at Bab Doukkala, Place 16 Novembre, or Arset El Bilk.",
          "nightSurchargeNote": "No reliable late-night service after ~22:00–23:00; switch to a taxi or ride app.",
          "nightSurchargePercent": 0,
          "nightMin": 10,
          "nightMax": 10
        },
        "durationMinutes": {
          "min": 42,
          "max": 72
        },
        "distanceKm": 8.2,
        "comfort": 2,
        "availability": "frequent",
        "maxPassengers": 40,
        "luggageFit": "hand-bag",
        "recommendedForGroups": false,
        "operatorsOrApps": [
          "Marrakech Hafila (Supratours / ONCF)"
        ],
        "info": "Take 16 toward central Marrakech, then switch to 11 or 12. Best for light bags only.",
        "pickupPoint": "Lycée Victor Hugo / Route de Targa",
        "dropoffPoint": "Qouas / M’hamid 3 / M’hamid 9"
      },
      {
        "id": "mk-vh-mh-private",
        "mode": "private-transfer",
        "label": "Private Car / Minivan (Pre-Booked)",
        "tag": "With Luggage",
        "price": {
          "currency": "MAD",
          "min": 95,
          "max": 155,
          "unit": "per-car",
          "meterExpected": false,
          "priceNote": "Negotiated or pre-booked per car (covers 4–6 passengers and large suitcases). Especially practical when departing outer districts.",
          "nightSurchargeNote": "Slightly higher after 20:00 (~110–185 MAD).",
          "nightSurchargePercent": 15,
          "nightMin": 110,
          "nightMax": 185
        },
        "durationMinutes": {
          "min": 17,
          "max": 29
        },
        "distanceKm": 7.1,
        "comfort": 5,
        "availability": "book-ahead",
        "maxPassengers": 6,
        "luggageFit": "large-suitcases",
        "recommendedForGroups": true,
        "info": "Best choice for 4+ guests (petit taxis only hold 3), heavy suitcases, families, or guaranteed late-night return pickup.",
        "pickupPoint": "Petit Marché / Lycée Victor Hugo (Route de Targa)",
        "dropoffPoint": "Qouas / M’hamid 3 (Maatallah) / M’hamid 9"
      }
    ],
    "guides": [
      {
        "stepNumber": 1,
        "title": "Leave from Petit Marché / Lycée Victor Hugo (Route de Targa)",
        "description": "Step onto a main moving avenue near Petit Marché / Lycée Victor Hugo (Route de Targa)—avoid standing directly next to parked taxi ranks if calling a ride app.",
        "landmarkOrStop": "Petit Marché / Lycée Victor Hugo (Route de Targa)"
      },
      {
        "stepNumber": 2,
        "title": "Confirm the Meter Before Moving",
        "description": "Show the French/Darija driver card and say \"Compteur, afak\" (Meter, please). Expected daytime fare is ~32–52 MAD (+50% after 20:00)."
      },
      {
        "stepNumber": 3,
        "title": "Arrive at Qouas / M’hamid 3 (Maatallah) / M’hamid 9",
        "description": "Keep small coins and 20 MAD notes ready—drivers often claim they cannot break 100 or 200 MAD bills.",
        "landmarkOrStop": "Qouas / M’hamid 3 (Maatallah) / M’hamid 9"
      }
    ],
    "advices": [
      {
        "id": "mk-vh-mh-meter",
        "type": "scam-alert",
        "title": "Skip Meter-Refusing Parked Taxis",
        "message": "If a parked driver refuses the meter and demands over 75 MAD by day (120 MAD at night), step out and hail the next moving beige cab or use Roby/inDrive."
      },
      {
        "id": "mk-vh-mh-night",
        "type": "night",
        "title": "Legal +50% Night Tariff After 20:00",
        "message": "Marrakech petit taxis switch to Tariff 2 (+50%) between 20:00 and 06:00, bringing this trip to roughly 50–80 MAD. Carry small bills for easy payment."
      },
      {
        "id": "mk-vh-mh-mhamid-confusion",
        "title": "Urban M’hamid vs Desert Village",
        "message": "This is Marrakech’s residential M’hamid district south of Menara Airport—not M’hamid El Ghizlane, the Sahara village ~448 km away.",
        "type": "warning"
      }
    ],
    "taxiFareCheck": {
      "dayFairMinMad": 32,
      "dayFairMaxMad": 52,
      "nightFairMinMad": 50,
      "nightFairMaxMad": 80,
      "overchargeDayMad": 75,
      "overchargeNightMad": 120,
      "note": "Beige petit taxis must use the meter within Marrakech city limits (+50% Tariff 2 after 20:00)."
    },
    "driverCard": {
      "destinationFrench": "M’hamid (Qouas / M’hamid 3–9)",
      "destinationArabic": "المحاميد (قواس / المحاميد 3-9)",
      "destinationPhonetic": "El M’hamid",
      "nearestGateFrench": "Qouas / M’hamid 3 (Maatallah)",
      "nearestGateArabic": "قواس / المحاميد 3 (معطى الله)",
      "meterPhraseFrench": "Le compteur s’il vous plaît",
      "meterPhraseArabic": "شعل الكونتور عافاك",
      "landmarkTipFrench": "Quartier urbain après l’aéroport—préciser le numéro (ex. M’hamid 9)"
    },
    "privateTransferRecommendedWhen": "4+ passengers (petit taxis only hold 3), large suitcases, late-night trips, or deep resort pickups.",
    "categoryNotes": {
      "stays": "Full vehicle access on both ends makes door-to-door luggage transfers easy—use a private car or minivan if carrying 3+ big suitcases or travelling with 4+ guests.",
      "eats": "Going out for dinner after 20:00? Budget for the +50% legal night taxi rate (~50–80 MAD) and confirm your ride-app pickup pin on a lit main avenue.",
      "things-to-do": "Expect roughly 17–29 min door-to-door outside peak afternoon rush hour (17:30–19:30).",
      "shops": "If carrying bulky shopping bags, use a direct petit taxi or ride app rather than switching buses with parcels."
    }
  },
  {
    "id": "marrakech:victor-hugo->socoma",
    "cityId": "marrakech",
    "fromNeighborhood": "Victor Hugo",
    "toNeighborhood": "Socoma",
    "bidirectional": true,
    "estimatedDistanceKm": 5.5,
    "summary": "About 5.5 km between Victor Hugo and Socoma (14–24 min by car). A metered beige petit taxi runs ~26–42 MAD by day (+50% after 20:00).",
    "options": [
      {
        "id": "mk-vh-soc-taxi",
        "mode": "petit-taxi",
        "label": "Beige Petit Taxi (Metered)",
        "recommended": true,
        "tag": "Best Overall",
        "price": {
          "currency": "MAD",
          "min": 26,
          "max": 42,
          "unit": "per-ride",
          "meterExpected": true,
          "priceNote": "Official meter estimate (~7 MAD min day, ~5–5.5 MAD/km). Parked drivers may quote higher flat rates—flag a moving cab and say \"Compteur, afak.\"",
          "nightSurchargeNote": "+50% legal night tariff after 20:00 (~40–65 MAD).",
          "nightSurchargePercent": 50,
          "nightMin": 40,
          "nightMax": 65,
          "fairPriceThresholdMad": 60
        },
        "durationMinutes": {
          "min": 14,
          "max": 24
        },
        "distanceKm": 5.5,
        "comfort": 4,
        "availability": "always",
        "maxPassengers": 3,
        "luggageFit": "cabin",
        "recommendedForGroups": false,
        "info": "Door-to-door boulevard ride between Victor Hugo and Socoma. Max 3 passengers per petit taxi.",
        "pickupPoint": "Petit Marché / Lycée Victor Hugo (Route de Targa)",
        "dropoffPoint": "Mosquée Socoma / Terminus Socoma"
      },
      {
        "id": "mk-vh-soc-app",
        "mode": "ride-app",
        "label": "Ride-Hailing App (inDrive / Roby / Uber)",
        "recommended": false,
        "tag": "No Haggling",
        "price": {
          "currency": "MAD",
          "min": 30,
          "max": 60,
          "unit": "per-ride",
          "meterExpected": false,
          "priceNote": "inDrive (cash bid) usually sits near 30–45 MAD; Roby adds a ~15 MAD dispatch fee on top of metered taxis; Uber uses licensed cars at higher upfront fares.",
          "nightSurchargeNote": "Late-night demand pushes app fares to ~40–80 MAD.",
          "nightSurchargePercent": 30,
          "nightMin": 40,
          "nightMax": 80,
          "fairPriceThresholdMad": 75
        },
        "durationMinutes": {
          "min": 14,
          "max": 30
        },
        "distanceKm": 5.5,
        "comfort": 4,
        "availability": "frequent",
        "maxPassengers": 4,
        "luggageFit": "cabin",
        "recommendedForGroups": false,
        "operatorsOrApps": [
          "inDrive",
          "Roby",
          "Uber"
        ],
        "info": "Good way to avoid meter arguments. Move 1–2 blocks away from parked taxi stands when calling an inDrive driver.",
        "pickupPoint": "Petit Marché / Lycée Victor Hugo (Route de Targa)",
        "dropoffPoint": "Mosquée Socoma / Terminus Socoma"
      },
      {
        "id": "mk-vh-soc-bus",
        "mode": "city-bus",
        "label": "Marrakech Hafila City Bus (Transfer via Bab Doukkala or Arset El Bilk)",
        "tag": "Cheapest",
        "price": {
          "currency": "MAD",
          "fixed": 10,
          "unit": "per-person",
          "priceNote": "Requires 2 buses (~4–5 MAD each, cash/coins on board) switching at Bab Doukkala, Place 16 Novembre, or Arset El Bilk.",
          "nightSurchargeNote": "No reliable late-night service after ~22:00–23:00; switch to a taxi or ride app.",
          "nightSurchargePercent": 0,
          "nightMin": 10,
          "nightMax": 10
        },
        "durationMinutes": {
          "min": 35,
          "max": 65
        },
        "distanceKm": 6.3,
        "comfort": 2,
        "availability": "frequent",
        "maxPassengers": 40,
        "luggageFit": "hand-bag",
        "recommendedForGroups": false,
        "operatorsOrApps": [
          "Marrakech Hafila (Supratours / ONCF)"
        ],
        "info": "Take 16 toward central Marrakech, then switch to 66. Best for light bags only.",
        "pickupPoint": "Lycée Victor Hugo / Route de Targa",
        "dropoffPoint": "Terminus Socoma / Mosquée Socoma"
      },
      {
        "id": "mk-vh-soc-private",
        "mode": "private-transfer",
        "label": "Private Car / Minivan (Pre-Booked)",
        "tag": "With Luggage",
        "price": {
          "currency": "MAD",
          "min": 90,
          "max": 150,
          "unit": "per-car",
          "meterExpected": false,
          "priceNote": "Negotiated or pre-booked per car (covers 4–6 passengers and large suitcases). Especially practical when departing outer districts.",
          "nightSurchargeNote": "Slightly higher after 20:00 (~105–180 MAD).",
          "nightSurchargePercent": 15,
          "nightMin": 105,
          "nightMax": 180
        },
        "durationMinutes": {
          "min": 14,
          "max": 24
        },
        "distanceKm": 5.5,
        "comfort": 5,
        "availability": "book-ahead",
        "maxPassengers": 6,
        "luggageFit": "large-suitcases",
        "recommendedForGroups": true,
        "info": "Best choice for 4+ guests (petit taxis only hold 3), heavy suitcases, families, or guaranteed late-night return pickup.",
        "pickupPoint": "Petit Marché / Lycée Victor Hugo (Route de Targa)",
        "dropoffPoint": "Mosquée Socoma / Terminus Socoma"
      }
    ],
    "guides": [
      {
        "stepNumber": 1,
        "title": "Leave from Petit Marché / Lycée Victor Hugo (Route de Targa)",
        "description": "Step onto a main moving avenue near Petit Marché / Lycée Victor Hugo (Route de Targa)—avoid standing directly next to parked taxi ranks if calling a ride app.",
        "landmarkOrStop": "Petit Marché / Lycée Victor Hugo (Route de Targa)"
      },
      {
        "stepNumber": 2,
        "title": "Confirm the Meter Before Moving",
        "description": "Show the French/Darija driver card and say \"Compteur, afak\" (Meter, please). Expected daytime fare is ~26–42 MAD (+50% after 20:00)."
      },
      {
        "stepNumber": 3,
        "title": "Arrive at Mosquée Socoma / Terminus Socoma",
        "description": "Keep small coins and 20 MAD notes ready—drivers often claim they cannot break 100 or 200 MAD bills.",
        "landmarkOrStop": "Mosquée Socoma / Terminus Socoma"
      }
    ],
    "advices": [
      {
        "id": "mk-vh-soc-meter",
        "type": "scam-alert",
        "title": "Skip Meter-Refusing Parked Taxis",
        "message": "If a parked driver refuses the meter and demands over 60 MAD by day (100 MAD at night), step out and hail the next moving beige cab or use Roby/inDrive."
      },
      {
        "id": "mk-vh-soc-night",
        "type": "night",
        "title": "Legal +50% Night Tariff After 20:00",
        "message": "Marrakech petit taxis switch to Tariff 2 (+50%) between 20:00 and 06:00, bringing this trip to roughly 40–65 MAD. Carry small bills for easy payment."
      },
      {
        "id": "mk-vh-soc-return",
        "type": "tip",
        "title": "Plan Your Return Pickup Early",
        "message": "Empty street taxis can be scarce deep inside Socoma. Save your driver’s WhatsApp number, use inDrive/Uber, or walk out to the main boulevard."
      }
    ],
    "taxiFareCheck": {
      "dayFairMinMad": 26,
      "dayFairMaxMad": 42,
      "nightFairMinMad": 40,
      "nightFairMaxMad": 65,
      "overchargeDayMad": 60,
      "overchargeNightMad": 100,
      "note": "Beige petit taxis must use the meter within Marrakech city limits (+50% Tariff 2 after 20:00)."
    },
    "driverCard": {
      "destinationFrench": "Socoma (Mosquée Socoma / Terminus)",
      "destinationArabic": "سوكوما (مسجد سوكوما / المحطة)",
      "destinationPhonetic": "Socoma",
      "nearestGateFrench": "Mosquée Socoma / Terminus Socoma",
      "nearestGateArabic": "مسجد سوكوما / تيرمينيس سوكوما",
      "meterPhraseFrench": "Le compteur s’il vous plaît",
      "meterPhraseArabic": "شعل الكونتور عافاك",
      "landmarkTipFrench": "Près d’Azli et Iziki, terminus du bus 66"
    },
    "privateTransferRecommendedWhen": "4+ passengers (petit taxis only hold 3), large suitcases, late-night trips, or deep resort pickups.",
    "categoryNotes": {
      "stays": "Full vehicle access on both ends makes door-to-door luggage transfers easy—use a private car or minivan if carrying 3+ big suitcases or travelling with 4+ guests.",
      "eats": "Going out for dinner after 20:00? Budget for the +50% legal night taxi rate (~40–65 MAD) and confirm your ride-app pickup pin on a lit main avenue.",
      "things-to-do": "Expect roughly 14–24 min door-to-door outside peak afternoon rush hour (17:30–19:30).",
      "shops": "If carrying bulky shopping bags, use a direct petit taxi or ride app rather than switching buses with parcels."
    }
  },
  {
    "id": "marrakech:victor-hugo->iziki",
    "cityId": "marrakech",
    "fromNeighborhood": "Victor Hugo",
    "toNeighborhood": "Iziki",
    "bidirectional": true,
    "estimatedDistanceKm": 5.1,
    "summary": "About 5.1 km between Victor Hugo and Iziki (13–22 min by car). A metered beige petit taxi runs ~26–40 MAD by day (+50% after 20:00).",
    "options": [
      {
        "id": "mk-vh-iz-taxi",
        "mode": "petit-taxi",
        "label": "Beige Petit Taxi (Metered)",
        "recommended": true,
        "tag": "Best Overall",
        "price": {
          "currency": "MAD",
          "min": 26,
          "max": 40,
          "unit": "per-ride",
          "meterExpected": true,
          "priceNote": "Official meter estimate (~7 MAD min day, ~5–5.5 MAD/km). Parked drivers may quote higher flat rates—flag a moving cab and say \"Compteur, afak.\"",
          "nightSurchargeNote": "+50% legal night tariff after 20:00 (~40–60 MAD).",
          "nightSurchargePercent": 50,
          "nightMin": 40,
          "nightMax": 60,
          "fairPriceThresholdMad": 60
        },
        "durationMinutes": {
          "min": 13,
          "max": 22
        },
        "distanceKm": 5.1,
        "comfort": 4,
        "availability": "always",
        "maxPassengers": 3,
        "luggageFit": "cabin",
        "recommendedForGroups": false,
        "info": "Door-to-door boulevard ride between Victor Hugo and Iziki. Max 3 passengers per petit taxi.",
        "pickupPoint": "Petit Marché / Lycée Victor Hugo (Route de Targa)",
        "dropoffPoint": "Iziki 1 / Ferran Trab"
      },
      {
        "id": "mk-vh-iz-app",
        "mode": "ride-app",
        "label": "Ride-Hailing App (inDrive / Roby / Uber)",
        "recommended": false,
        "tag": "No Haggling",
        "price": {
          "currency": "MAD",
          "min": 30,
          "max": 55,
          "unit": "per-ride",
          "meterExpected": false,
          "priceNote": "inDrive (cash bid) usually sits near 30–43 MAD; Roby adds a ~15 MAD dispatch fee on top of metered taxis; Uber uses licensed cars at higher upfront fares.",
          "nightSurchargeNote": "Late-night demand pushes app fares to ~40–75 MAD.",
          "nightSurchargePercent": 30,
          "nightMin": 40,
          "nightMax": 75,
          "fairPriceThresholdMad": 70
        },
        "durationMinutes": {
          "min": 13,
          "max": 28
        },
        "distanceKm": 5.1,
        "comfort": 4,
        "availability": "frequent",
        "maxPassengers": 4,
        "luggageFit": "cabin",
        "recommendedForGroups": false,
        "operatorsOrApps": [
          "inDrive",
          "Roby",
          "Uber"
        ],
        "info": "Good way to avoid meter arguments. Move 1–2 blocks away from parked taxi stands when calling an inDrive driver.",
        "pickupPoint": "Petit Marché / Lycée Victor Hugo (Route de Targa)",
        "dropoffPoint": "Iziki 1 / Ferran Trab"
      },
      {
        "id": "mk-vh-iz-bus",
        "mode": "city-bus",
        "label": "Marrakech Hafila City Bus (Transfer via Bab Doukkala or Arset El Bilk)",
        "tag": "Cheapest",
        "price": {
          "currency": "MAD",
          "fixed": 10,
          "unit": "per-person",
          "priceNote": "Requires 2 buses (~4–5 MAD each, cash/coins on board) switching at Bab Doukkala, Place 16 Novembre, or Arset El Bilk.",
          "nightSurchargeNote": "No reliable late-night service after ~22:00–23:00; switch to a taxi or ride app.",
          "nightSurchargePercent": 0,
          "nightMin": 10,
          "nightMax": 10
        },
        "durationMinutes": {
          "min": 33,
          "max": 63
        },
        "distanceKm": 5.9,
        "comfort": 2,
        "availability": "frequent",
        "maxPassengers": 40,
        "luggageFit": "hand-bag",
        "recommendedForGroups": false,
        "operatorsOrApps": [
          "Marrakech Hafila (Supratours / ONCF)"
        ],
        "info": "Take 16 toward central Marrakech, then switch to 5 or 14. Best for light bags only.",
        "pickupPoint": "Lycée Victor Hugo / Route de Targa",
        "dropoffPoint": "Iziki 1 / Route d’Essaouira"
      },
      {
        "id": "mk-vh-iz-private",
        "mode": "private-transfer",
        "label": "Private Car / Minivan (Pre-Booked)",
        "tag": "With Luggage",
        "price": {
          "currency": "MAD",
          "min": 90,
          "max": 150,
          "unit": "per-car",
          "meterExpected": false,
          "priceNote": "Negotiated or pre-booked per car (covers 4–6 passengers and large suitcases). Especially practical when departing outer districts.",
          "nightSurchargeNote": "Slightly higher after 20:00 (~105–180 MAD).",
          "nightSurchargePercent": 15,
          "nightMin": 105,
          "nightMax": 180
        },
        "durationMinutes": {
          "min": 13,
          "max": 22
        },
        "distanceKm": 5.1,
        "comfort": 5,
        "availability": "book-ahead",
        "maxPassengers": 6,
        "luggageFit": "large-suitcases",
        "recommendedForGroups": true,
        "info": "Best choice for 4+ guests (petit taxis only hold 3), heavy suitcases, families, or guaranteed late-night return pickup.",
        "pickupPoint": "Petit Marché / Lycée Victor Hugo (Route de Targa)",
        "dropoffPoint": "Iziki 1 / Ferran Trab"
      }
    ],
    "guides": [
      {
        "stepNumber": 1,
        "title": "Leave from Petit Marché / Lycée Victor Hugo (Route de Targa)",
        "description": "Step onto a main moving avenue near Petit Marché / Lycée Victor Hugo (Route de Targa)—avoid standing directly next to parked taxi ranks if calling a ride app.",
        "landmarkOrStop": "Petit Marché / Lycée Victor Hugo (Route de Targa)"
      },
      {
        "stepNumber": 2,
        "title": "Confirm the Meter Before Moving",
        "description": "Show the French/Darija driver card and say \"Compteur, afak\" (Meter, please). Expected daytime fare is ~26–40 MAD (+50% after 20:00)."
      },
      {
        "stepNumber": 3,
        "title": "Arrive at Iziki 1 / Ferran Trab",
        "description": "Keep small coins and 20 MAD notes ready—drivers often claim they cannot break 100 or 200 MAD bills.",
        "landmarkOrStop": "Iziki 1 / Ferran Trab"
      }
    ],
    "advices": [
      {
        "id": "mk-vh-iz-meter",
        "type": "scam-alert",
        "title": "Skip Meter-Refusing Parked Taxis",
        "message": "If a parked driver refuses the meter and demands over 60 MAD by day (90 MAD at night), step out and hail the next moving beige cab or use Roby/inDrive."
      },
      {
        "id": "mk-vh-iz-night",
        "type": "night",
        "title": "Legal +50% Night Tariff After 20:00",
        "message": "Marrakech petit taxis switch to Tariff 2 (+50%) between 20:00 and 06:00, bringing this trip to roughly 40–60 MAD. Carry small bills for easy payment."
      },
      {
        "id": "mk-vh-iz-return",
        "type": "tip",
        "title": "Plan Your Return Pickup Early",
        "message": "Empty street taxis can be scarce deep inside Iziki. Save your driver’s WhatsApp number, use inDrive/Uber, or walk out to the main boulevard."
      }
    ],
    "taxiFareCheck": {
      "dayFairMinMad": 26,
      "dayFairMaxMad": 40,
      "nightFairMinMad": 40,
      "nightFairMaxMad": 60,
      "overchargeDayMad": 60,
      "overchargeNightMad": 90,
      "note": "Beige petit taxis must use the meter within Marrakech city limits (+50% Tariff 2 after 20:00)."
    },
    "driverCard": {
      "destinationFrench": "Iziki (Iziki 1 / Ferran Trab)",
      "destinationArabic": "إيزيكي (إيزيكي 1 / فران التراب)",
      "destinationPhonetic": "Iziki",
      "nearestGateFrench": "Iziki 1 / Ferran Trab",
      "nearestGateArabic": "إيزيكي 1 / فران التراب",
      "meterPhraseFrench": "Le compteur s’il vous plaît",
      "meterPhraseArabic": "شعل الكونتور عافاك",
      "landmarkTipFrench": "Route d’Essaouira, juste après Massira / Azli"
    },
    "privateTransferRecommendedWhen": "4+ passengers (petit taxis only hold 3), large suitcases, late-night trips, or deep resort pickups.",
    "categoryNotes": {
      "stays": "Full vehicle access on both ends makes door-to-door luggage transfers easy—use a private car or minivan if carrying 3+ big suitcases or travelling with 4+ guests.",
      "eats": "Going out for dinner after 20:00? Budget for the +50% legal night taxi rate (~40–60 MAD) and confirm your ride-app pickup pin on a lit main avenue.",
      "things-to-do": "Expect roughly 13–22 min door-to-door outside peak afternoon rush hour (17:30–19:30).",
      "shops": "If carrying bulky shopping bags, use a direct petit taxi or ride app rather than switching buses with parcels."
    }
  },
  {
    "id": "marrakech:victor-hugo->azli",
    "cityId": "marrakech",
    "fromNeighborhood": "Victor Hugo",
    "toNeighborhood": "Azli",
    "bidirectional": true,
    "estimatedDistanceKm": 4.3,
    "summary": "About 4.3 km between Victor Hugo and Azli (11–20 min by car). A metered beige petit taxi runs ~22–36 MAD by day (+50% after 20:00).",
    "options": [
      {
        "id": "mk-vh-az-taxi",
        "mode": "petit-taxi",
        "label": "Beige Petit Taxi (Metered)",
        "recommended": true,
        "tag": "Best Overall",
        "price": {
          "currency": "MAD",
          "min": 22,
          "max": 36,
          "unit": "per-ride",
          "meterExpected": true,
          "priceNote": "Official meter estimate (~7 MAD min day, ~5–5.5 MAD/km). Parked drivers may quote higher flat rates—flag a moving cab and say \"Compteur, afak.\"",
          "nightSurchargeNote": "+50% legal night tariff after 20:00 (~35–55 MAD).",
          "nightSurchargePercent": 50,
          "nightMin": 35,
          "nightMax": 55,
          "fairPriceThresholdMad": 55
        },
        "durationMinutes": {
          "min": 11,
          "max": 20
        },
        "distanceKm": 4.3,
        "comfort": 4,
        "availability": "always",
        "maxPassengers": 3,
        "luggageFit": "cabin",
        "recommendedForGroups": false,
        "info": "Door-to-door boulevard ride between Victor Hugo and Azli. Max 3 passengers per petit taxi.",
        "pickupPoint": "Petit Marché / Lycée Victor Hugo (Route de Targa)",
        "dropoffPoint": "Souk Azli / Azli Sud"
      },
      {
        "id": "mk-vh-az-app",
        "mode": "ride-app",
        "label": "Ride-Hailing App (inDrive / Roby / Uber)",
        "recommended": false,
        "tag": "No Haggling",
        "price": {
          "currency": "MAD",
          "min": 25,
          "max": 50,
          "unit": "per-ride",
          "meterExpected": false,
          "priceNote": "inDrive (cash bid) usually sits near 25–38 MAD; Roby adds a ~15 MAD dispatch fee on top of metered taxis; Uber uses licensed cars at higher upfront fares.",
          "nightSurchargeNote": "Late-night demand pushes app fares to ~35–70 MAD.",
          "nightSurchargePercent": 30,
          "nightMin": 35,
          "nightMax": 70,
          "fairPriceThresholdMad": 65
        },
        "durationMinutes": {
          "min": 11,
          "max": 26
        },
        "distanceKm": 4.3,
        "comfort": 4,
        "availability": "frequent",
        "maxPassengers": 4,
        "luggageFit": "cabin",
        "recommendedForGroups": false,
        "operatorsOrApps": [
          "inDrive",
          "Roby",
          "Uber"
        ],
        "info": "Good way to avoid meter arguments. Move 1–2 blocks away from parked taxi stands when calling an inDrive driver.",
        "pickupPoint": "Petit Marché / Lycée Victor Hugo (Route de Targa)",
        "dropoffPoint": "Souk Azli / Azli Sud"
      },
      {
        "id": "mk-vh-az-bus",
        "mode": "city-bus",
        "label": "Marrakech Hafila City Bus (Transfer via Bab Doukkala or Arset El Bilk)",
        "tag": "Cheapest",
        "price": {
          "currency": "MAD",
          "fixed": 10,
          "unit": "per-person",
          "priceNote": "Requires 2 buses (~4–5 MAD each, cash/coins on board) switching at Bab Doukkala, Place 16 Novembre, or Arset El Bilk.",
          "nightSurchargeNote": "No reliable late-night service after ~22:00–23:00; switch to a taxi or ride app.",
          "nightSurchargePercent": 0,
          "nightMin": 10,
          "nightMax": 10
        },
        "durationMinutes": {
          "min": 29,
          "max": 59
        },
        "distanceKm": 4.9,
        "comfort": 2,
        "availability": "frequent",
        "maxPassengers": 40,
        "luggageFit": "hand-bag",
        "recommendedForGroups": false,
        "operatorsOrApps": [
          "Marrakech Hafila (Supratours / ONCF)"
        ],
        "info": "Take 16 toward central Marrakech, then switch to 5 or 14. Best for light bags only.",
        "pickupPoint": "Lycée Victor Hugo / Route de Targa",
        "dropoffPoint": "Souk Azli / Azli Sud"
      }
    ],
    "guides": [
      {
        "stepNumber": 1,
        "title": "Leave from Petit Marché / Lycée Victor Hugo (Route de Targa)",
        "description": "Step onto a main moving avenue near Petit Marché / Lycée Victor Hugo (Route de Targa)—avoid standing directly next to parked taxi ranks if calling a ride app.",
        "landmarkOrStop": "Petit Marché / Lycée Victor Hugo (Route de Targa)"
      },
      {
        "stepNumber": 2,
        "title": "Confirm the Meter Before Moving",
        "description": "Show the French/Darija driver card and say \"Compteur, afak\" (Meter, please). Expected daytime fare is ~22–36 MAD (+50% after 20:00)."
      },
      {
        "stepNumber": 3,
        "title": "Arrive at Souk Azli / Azli Sud",
        "description": "Keep small coins and 20 MAD notes ready—drivers often claim they cannot break 100 or 200 MAD bills.",
        "landmarkOrStop": "Souk Azli / Azli Sud"
      }
    ],
    "advices": [
      {
        "id": "mk-vh-az-meter",
        "type": "scam-alert",
        "title": "Skip Meter-Refusing Parked Taxis",
        "message": "If a parked driver refuses the meter and demands over 55 MAD by day (85 MAD at night), step out and hail the next moving beige cab or use Roby/inDrive."
      },
      {
        "id": "mk-vh-az-night",
        "type": "night",
        "title": "Legal +50% Night Tariff After 20:00",
        "message": "Marrakech petit taxis switch to Tariff 2 (+50%) between 20:00 and 06:00, bringing this trip to roughly 35–55 MAD. Carry small bills for easy payment."
      },
      {
        "id": "mk-vh-az-return",
        "type": "tip",
        "title": "Plan Your Return Pickup Early",
        "message": "Empty street taxis can be scarce deep inside Azli. Save your driver’s WhatsApp number, use inDrive/Uber, or walk out to the main boulevard."
      }
    ],
    "taxiFareCheck": {
      "dayFairMinMad": 22,
      "dayFairMaxMad": 36,
      "nightFairMinMad": 35,
      "nightFairMaxMad": 55,
      "overchargeDayMad": 55,
      "overchargeNightMad": 85,
      "note": "Beige petit taxis must use the meter within Marrakech city limits (+50% Tariff 2 after 20:00)."
    },
    "driverCard": {
      "destinationFrench": "Azli (Souk Azli / Azli Sud)",
      "destinationArabic": "أزلي (سوق أزلي / أزلي الجنوبي)",
      "destinationPhonetic": "Azli",
      "nearestGateFrench": "Souk Azli / Azli Sud",
      "nearestGateArabic": "سوق أزلي / أزلي الجنوبي",
      "meterPhraseFrench": "Le compteur s’il vous plaît",
      "meterPhraseArabic": "شعل الكونتور عافاك",
      "landmarkTipFrench": "Près d’Iziki et Hay Hassani, côté Souk Azli"
    },
    "categoryNotes": {
      "stays": "Full vehicle access on both ends makes door-to-door luggage transfers easy—use a private car or minivan if carrying 3+ big suitcases or travelling with 4+ guests.",
      "eats": "Going out for dinner after 20:00? Budget for the +50% legal night taxi rate (~35–55 MAD) and confirm your ride-app pickup pin on a lit main avenue.",
      "things-to-do": "Expect roughly 11–20 min door-to-door outside peak afternoon rush hour (17:30–19:30).",
      "shops": "If carrying bulky shopping bags, use a direct petit taxi or ride app rather than switching buses with parcels."
    }
  },
  {
    "id": "marrakech:targa->sidi-youssef-ben-ali",
    "cityId": "marrakech",
    "fromNeighborhood": "Targa",
    "toNeighborhood": "Sidi Youssef Ben Ali",
    "bidirectional": true,
    "estimatedDistanceKm": 11.8,
    "summary": "About 11.8 km between Targa and Sidi Youssef Ben Ali (27–45 min by car). A metered beige petit taxi runs ~60–95 MAD by day (+50% after 20:00).",
    "options": [
      {
        "id": "mk-tar-syba-taxi",
        "mode": "petit-taxi",
        "label": "Beige Petit Taxi (Metered)",
        "recommended": true,
        "tag": "Best Overall",
        "price": {
          "currency": "MAD",
          "min": 60,
          "max": 95,
          "unit": "per-ride",
          "meterExpected": true,
          "priceNote": "Official meter estimate (~7 MAD min day, ~5–5.5 MAD/km). Parked drivers may quote higher flat rates—flag a moving cab and say \"Compteur, afak.\"",
          "nightSurchargeNote": "+50% legal night tariff after 20:00 (~90–145 MAD).",
          "nightSurchargePercent": 50,
          "nightMin": 90,
          "nightMax": 145,
          "fairPriceThresholdMad": 135
        },
        "durationMinutes": {
          "min": 27,
          "max": 45
        },
        "distanceKm": 11.8,
        "comfort": 4,
        "availability": "always",
        "maxPassengers": 3,
        "luggageFit": "cabin",
        "recommendedForGroups": false,
        "info": "Door-to-door boulevard ride between Targa and Sidi Youssef Ben Ali. Max 3 passengers per petit taxi.",
        "pickupPoint": "Carrefour Targa / Avenue Mohammed VI extension",
        "dropoffPoint": "Avenue Al Moussalla / Bab Aghmat / Marché SYBA"
      },
      {
        "id": "mk-tar-syba-app",
        "mode": "ride-app",
        "label": "Ride-Hailing App (inDrive / Roby / Uber)",
        "recommended": false,
        "tag": "No Haggling",
        "price": {
          "currency": "MAD",
          "min": 65,
          "max": 125,
          "unit": "per-ride",
          "meterExpected": false,
          "priceNote": "inDrive (cash bid) usually sits near 65–95 MAD; Roby adds a ~15 MAD dispatch fee on top of metered taxis; Uber uses licensed cars at higher upfront fares.",
          "nightSurchargeNote": "Late-night demand pushes app fares to ~85–170 MAD.",
          "nightSurchargePercent": 30,
          "nightMin": 85,
          "nightMax": 170,
          "fairPriceThresholdMad": 155
        },
        "durationMinutes": {
          "min": 27,
          "max": 51
        },
        "distanceKm": 11.8,
        "comfort": 4,
        "availability": "frequent",
        "maxPassengers": 4,
        "luggageFit": "cabin",
        "recommendedForGroups": false,
        "operatorsOrApps": [
          "inDrive",
          "Roby",
          "Uber"
        ],
        "info": "Very useful for return pickups when cruising street taxis are hard to find. Set your pin 1–2 blocks away from any official taxi rank.",
        "pickupPoint": "Carrefour Targa / Avenue Mohammed VI extension",
        "dropoffPoint": "Avenue Al Moussalla / Bab Aghmat / Marché SYBA"
      },
      {
        "id": "mk-tar-syba-bus",
        "mode": "city-bus",
        "label": "Marrakech Hafila City Bus (Transfer via Bab Doukkala or Arset El Bilk)",
        "tag": "Cheapest",
        "price": {
          "currency": "MAD",
          "fixed": 10,
          "unit": "per-person",
          "priceNote": "Requires 2 buses (~4–5 MAD each, cash/coins on board) switching at Bab Doukkala, Place 16 Novembre, or Arset El Bilk.",
          "nightSurchargeNote": "No reliable late-night service after ~22:00–23:00; switch to a taxi or ride app.",
          "nightSurchargePercent": 0,
          "nightMin": 10,
          "nightMax": 10
        },
        "durationMinutes": {
          "min": 63,
          "max": 93
        },
        "distanceKm": 13.6,
        "comfort": 2,
        "availability": "frequent",
        "maxPassengers": 40,
        "luggageFit": "hand-bag",
        "recommendedForGroups": false,
        "operatorsOrApps": [
          "Marrakech Hafila (Supratours / ONCF)"
        ],
        "info": "Take 10 or 16 toward central Marrakech, then switch to 6 or 7. Best for light bags only.",
        "pickupPoint": "Entrée Targa / Carrefour Targa",
        "dropoffPoint": "Bab Aghmat / Marché SYBA"
      },
      {
        "id": "mk-tar-syba-private",
        "mode": "private-transfer",
        "label": "Private Car / Minivan (Pre-Booked)",
        "tag": "With Luggage",
        "price": {
          "currency": "MAD",
          "min": 170,
          "max": 230,
          "unit": "per-car",
          "meterExpected": false,
          "priceNote": "Negotiated or pre-booked per car (covers 4–6 passengers and large suitcases). Especially practical when departing Targa.",
          "nightSurchargeNote": "Slightly higher after 20:00 (~195–275 MAD).",
          "nightSurchargePercent": 15,
          "nightMin": 195,
          "nightMax": 275
        },
        "durationMinutes": {
          "min": 27,
          "max": 45
        },
        "distanceKm": 11.8,
        "comfort": 5,
        "availability": "book-ahead",
        "maxPassengers": 6,
        "luggageFit": "large-suitcases",
        "recommendedForGroups": true,
        "info": "Best choice for 4+ guests (petit taxis only hold 3), heavy suitcases, families, or guaranteed late-night return pickup.",
        "pickupPoint": "Carrefour Targa / Avenue Mohammed VI extension",
        "dropoffPoint": "Avenue Al Moussalla / Bab Aghmat / Marché SYBA"
      }
    ],
    "guides": [
      {
        "stepNumber": 1,
        "title": "Leave from Carrefour Targa / Avenue Mohammed VI extension",
        "description": "Step onto a main moving avenue near Carrefour Targa / Avenue Mohammed VI extension—avoid standing directly next to parked taxi ranks if calling a ride app.",
        "landmarkOrStop": "Carrefour Targa / Avenue Mohammed VI extension"
      },
      {
        "stepNumber": 2,
        "title": "Confirm the Meter Before Moving",
        "description": "Show the French/Darija driver card and say \"Compteur, afak\" (Meter, please). Expected daytime fare is ~60–95 MAD (+50% after 20:00)."
      },
      {
        "stepNumber": 3,
        "title": "Arrive at Avenue Al Moussalla / Bab Aghmat / Marché SYBA",
        "description": "Keep small coins and 20 MAD notes ready—drivers often claim they cannot break 100 or 200 MAD bills.",
        "landmarkOrStop": "Avenue Al Moussalla / Bab Aghmat / Marché SYBA"
      }
    ],
    "advices": [
      {
        "id": "mk-tar-syba-meter",
        "type": "scam-alert",
        "title": "Skip Meter-Refusing Parked Taxis",
        "message": "If a parked driver refuses the meter and demands over 135 MAD by day (205 MAD at night), step out and hail the next moving beige cab or use Roby/inDrive."
      },
      {
        "id": "mk-tar-syba-night",
        "type": "night",
        "title": "Legal +50% Night Tariff After 20:00",
        "message": "Marrakech petit taxis switch to Tariff 2 (+50%) between 20:00 and 06:00, bringing this trip to roughly 90–145 MAD. Carry small bills for easy payment."
      },
      {
        "id": "mk-tar-syba-return",
        "type": "tip",
        "title": "Plan Your Return Pickup Early",
        "message": "Empty street taxis can be scarce deep inside Targa. Save your driver’s WhatsApp number, use inDrive/Uber, or walk out to the main boulevard."
      }
    ],
    "taxiFareCheck": {
      "dayFairMinMad": 60,
      "dayFairMaxMad": 95,
      "nightFairMinMad": 90,
      "nightFairMaxMad": 145,
      "overchargeDayMad": 135,
      "overchargeNightMad": 205,
      "note": "Beige petit taxis must use the meter within Marrakech city limits (+50% Tariff 2 after 20:00)."
    },
    "driverCard": {
      "destinationFrench": "Sidi Youssef Ben Ali / SYBA (Bab Aghmat)",
      "destinationArabic": "سيدي يوسف بن علي (باب أغمات)",
      "destinationPhonetic": "Sidi Youssef Ben Ali",
      "nearestGateFrench": "Bab Aghmat / Av. Al Moussalla",
      "nearestGateArabic": "باب أغمات / شارع المصلى",
      "meterPhraseFrench": "Le compteur s’il vous plaît",
      "meterPhraseArabic": "شعل الكونتور عافاك",
      "landmarkTipFrench": "Juste après Bab Aghmat, de l’autre côté d’Oued Issil"
    },
    "privateTransferRecommendedWhen": "4+ passengers (petit taxis only hold 3), large suitcases, late-night trips, or deep resort pickups.",
    "categoryNotes": {
      "stays": "Full vehicle access on both ends makes door-to-door luggage transfers easy—use a private car or minivan if carrying 3+ big suitcases or travelling with 4+ guests.",
      "eats": "Going out for dinner after 20:00? Budget for the +50% legal night taxi rate (~90–145 MAD) and confirm your ride-app pickup pin on a lit main avenue.",
      "things-to-do": "Expect roughly 27–45 min door-to-door outside peak afternoon rush hour (17:30–19:30).",
      "shops": "If carrying bulky shopping bags, use a direct petit taxi or ride app rather than switching buses with parcels."
    }
  },
  {
    "id": "marrakech:targa->bab-aylen",
    "cityId": "marrakech",
    "fromNeighborhood": "Targa",
    "toNeighborhood": "Bab Aylen",
    "bidirectional": true,
    "estimatedDistanceKm": 9.4,
    "summary": "About 9.4 km between Targa and Bab Aylen (24–40 min by car). A metered beige petit taxi runs ~50–80 MAD by day (+50% after 20:00).",
    "options": [
      {
        "id": "mk-tar-ba-taxi",
        "mode": "petit-taxi",
        "label": "Beige Petit Taxi (Metered)",
        "recommended": true,
        "tag": "Best Overall",
        "price": {
          "currency": "MAD",
          "min": 50,
          "max": 80,
          "unit": "per-ride",
          "meterExpected": true,
          "priceNote": "Official meter estimate (~7 MAD min day, ~5–5.5 MAD/km). Parked drivers may quote higher flat rates—flag a moving cab and say \"Compteur, afak.\"",
          "nightSurchargeNote": "+50% legal night tariff after 20:00 (~75–120 MAD).",
          "nightSurchargePercent": 50,
          "nightMin": 75,
          "nightMax": 120,
          "fairPriceThresholdMad": 115
        },
        "durationMinutes": {
          "min": 24,
          "max": 40
        },
        "distanceKm": 9.4,
        "comfort": 4,
        "availability": "always",
        "maxPassengers": 3,
        "luggageFit": "cabin",
        "recommendedForGroups": false,
        "info": "Direct car ride between Carrefour Targa / Avenue Mohammed VI extension and Porte Bab Aylen / Triq Bab Aylen. allow 2–6 min on foot from the drivable end of Triq Bab Aylen into eastern riads",
        "pickupPoint": "Carrefour Targa / Avenue Mohammed VI extension",
        "dropoffPoint": "Porte Bab Aylen / Triq Bab Aylen"
      },
      {
        "id": "mk-tar-ba-app",
        "mode": "ride-app",
        "label": "Ride-Hailing App (inDrive / Roby / Uber)",
        "recommended": false,
        "tag": "No Haggling",
        "price": {
          "currency": "MAD",
          "min": 55,
          "max": 105,
          "unit": "per-ride",
          "meterExpected": false,
          "priceNote": "inDrive (cash bid) usually sits near 55–80 MAD; Roby adds a ~15 MAD dispatch fee on top of metered taxis; Uber uses licensed cars at higher upfront fares.",
          "nightSurchargeNote": "Late-night demand pushes app fares to ~70–140 MAD.",
          "nightSurchargePercent": 30,
          "nightMin": 70,
          "nightMax": 140,
          "fairPriceThresholdMad": 130
        },
        "durationMinutes": {
          "min": 24,
          "max": 46
        },
        "distanceKm": 9.4,
        "comfort": 4,
        "availability": "frequent",
        "maxPassengers": 4,
        "luggageFit": "cabin",
        "recommendedForGroups": false,
        "operatorsOrApps": [
          "inDrive",
          "Roby",
          "Uber"
        ],
        "info": "Very useful for return pickups when cruising street taxis are hard to find. Set your pin 1–2 blocks away from any official taxi rank.",
        "pickupPoint": "Carrefour Targa / Avenue Mohammed VI extension",
        "dropoffPoint": "Porte Bab Aylen / Triq Bab Aylen"
      },
      {
        "id": "mk-tar-ba-bus",
        "mode": "city-bus",
        "label": "Marrakech Hafila City Bus (Transfer via Bab Doukkala or Arset El Bilk)",
        "tag": "Cheapest",
        "price": {
          "currency": "MAD",
          "fixed": 10,
          "unit": "per-person",
          "priceNote": "Requires 2 buses (~4–5 MAD each, cash/coins on board) switching at Bab Doukkala, Place 16 Novembre, or Arset El Bilk.",
          "nightSurchargeNote": "No reliable late-night service after ~22:00–23:00; switch to a taxi or ride app.",
          "nightSurchargePercent": 0,
          "nightMin": 10,
          "nightMax": 10
        },
        "durationMinutes": {
          "min": 52,
          "max": 82
        },
        "distanceKm": 10.8,
        "comfort": 2,
        "availability": "frequent",
        "maxPassengers": 40,
        "luggageFit": "hand-bag",
        "recommendedForGroups": false,
        "operatorsOrApps": [
          "Marrakech Hafila (Supratours / ONCF)"
        ],
        "info": "Take 10 or 16 toward central Marrakech, then switch to 2 or 20. Best for light bags only.",
        "pickupPoint": "Entrée Targa / Carrefour Targa",
        "dropoffPoint": "Porte Bab Aylen"
      },
      {
        "id": "mk-tar-ba-private",
        "mode": "private-transfer",
        "label": "Private Car / Minivan (Pre-Booked)",
        "tag": "With Luggage",
        "price": {
          "currency": "MAD",
          "min": 145,
          "max": 205,
          "unit": "per-car",
          "meterExpected": false,
          "priceNote": "Negotiated or pre-booked per car (covers 4–6 passengers and large suitcases). Especially practical when departing Targa.",
          "nightSurchargeNote": "Slightly higher after 20:00 (~165–245 MAD).",
          "nightSurchargePercent": 15,
          "nightMin": 165,
          "nightMax": 245
        },
        "durationMinutes": {
          "min": 24,
          "max": 40
        },
        "distanceKm": 9.4,
        "comfort": 5,
        "availability": "book-ahead",
        "maxPassengers": 6,
        "luggageFit": "large-suitcases",
        "recommendedForGroups": true,
        "info": "Best choice for 4+ guests (petit taxis only hold 3), heavy suitcases, families, or guaranteed late-night return pickup.",
        "pickupPoint": "Carrefour Targa / Avenue Mohammed VI extension",
        "dropoffPoint": "Porte Bab Aylen / Triq Bab Aylen"
      }
    ],
    "guides": [
      {
        "stepNumber": 1,
        "title": "Leave from Carrefour Targa / Avenue Mohammed VI extension",
        "description": "Step onto a main moving avenue near Carrefour Targa / Avenue Mohammed VI extension—avoid standing directly next to parked taxi ranks if calling a ride app.",
        "landmarkOrStop": "Carrefour Targa / Avenue Mohammed VI extension"
      },
      {
        "stepNumber": 2,
        "title": "Confirm the Meter Before Moving",
        "description": "Show the French/Darija driver card and say \"Compteur, afak\" (Meter, please). Expected daytime fare is ~50–80 MAD (+50% after 20:00)."
      },
      {
        "stepNumber": 3,
        "title": "Arrive at Porte Bab Aylen / Triq Bab Aylen",
        "description": "Have the driver stop at Porte Bab Aylen / Triq Bab Aylen (allow 2–6 min on foot from the drivable end of Triq Bab Aylen into eastern riads).",
        "landmarkOrStop": "Porte Bab Aylen / Triq Bab Aylen"
      }
    ],
    "advices": [
      {
        "id": "mk-tar-ba-meter",
        "type": "scam-alert",
        "title": "Skip Meter-Refusing Parked Taxis",
        "message": "If a parked driver refuses the meter and demands over 115 MAD by day (170 MAD at night), step out and hail the next moving beige cab or use Roby/inDrive."
      },
      {
        "id": "mk-tar-ba-night",
        "type": "night",
        "title": "Legal +50% Night Tariff After 20:00",
        "message": "Marrakech petit taxis switch to Tariff 2 (+50%) between 20:00 and 06:00, bringing this trip to roughly 75–120 MAD. Carry small bills for easy payment."
      },
      {
        "id": "mk-tar-ba-return",
        "type": "tip",
        "title": "Plan Your Return Pickup Early",
        "message": "Empty street taxis can be scarce deep inside Targa. Save your driver’s WhatsApp number, use inDrive/Uber, or walk out to the main boulevard."
      }
    ],
    "taxiFareCheck": {
      "dayFairMinMad": 50,
      "dayFairMaxMad": 80,
      "nightFairMinMad": 75,
      "nightFairMaxMad": 120,
      "overchargeDayMad": 115,
      "overchargeNightMad": 170,
      "note": "Beige petit taxis must use the meter within Marrakech city limits (+50% Tariff 2 after 20:00)."
    },
    "driverCard": {
      "destinationFrench": "Bab Aylen (Porte Bab Aylen)",
      "destinationArabic": "باب أيلان (مدخل باب أيلان)",
      "destinationPhonetic": "Bab Aylen",
      "nearestGateFrench": "Porte Bab Aylen / Triq Bab Aylen",
      "nearestGateArabic": "باب أيلان / طريق باب أيلان",
      "meterPhraseFrench": "Le compteur s’il vous plaît",
      "meterPhraseArabic": "شعل الكونتور عافاك",
      "landmarkTipFrench": "Porte est de la Médina, côté Ben Saleh"
    },
    "privateTransferRecommendedWhen": "4+ passengers (petit taxis only hold 3), large suitcases, late-night trips, or deep resort pickups.",
    "categoryNotes": {
      "stays": "For hotel or riad moves with rolling suitcases, use a taxi/private car between Carrefour Targa / Avenue Mohammed VI extension and Porte Bab Aylen / Triq Bab Aylen and arrange a handcart porter (20–30 MAD) on the Medina side if needed.",
      "eats": "Going out for dinner after 20:00? Budget for the +50% legal night taxi rate (~75–120 MAD) and confirm your ride-app pickup pin on a lit main avenue.",
      "things-to-do": "Expect roughly 24–40 min door-to-door outside peak afternoon rush hour (17:30–19:30).",
      "shops": "If carrying bulky shopping bags, use a direct petit taxi or ride app rather than switching buses with parcels."
    }
  },
  {
    "id": "marrakech:targa->daoudiate",
    "cityId": "marrakech",
    "fromNeighborhood": "Targa",
    "toNeighborhood": "Daoudiate",
    "bidirectional": true,
    "estimatedDistanceKm": 6.5,
    "summary": "About 6.5 km between Targa and Daoudiate (16–27 min by car). A metered beige petit taxi runs ~30–48 MAD by day (+50% after 20:00).",
    "options": [
      {
        "id": "mk-tar-dao-taxi",
        "mode": "petit-taxi",
        "label": "Beige Petit Taxi (Metered)",
        "recommended": true,
        "tag": "Best Overall",
        "price": {
          "currency": "MAD",
          "min": 30,
          "max": 48,
          "unit": "per-ride",
          "meterExpected": true,
          "priceNote": "Official meter estimate (~7 MAD min day, ~5–5.5 MAD/km). Parked drivers may quote higher flat rates—flag a moving cab and say \"Compteur, afak.\"",
          "nightSurchargeNote": "+50% legal night tariff after 20:00 (~45–70 MAD).",
          "nightSurchargePercent": 50,
          "nightMin": 45,
          "nightMax": 70,
          "fairPriceThresholdMad": 70
        },
        "durationMinutes": {
          "min": 16,
          "max": 27
        },
        "distanceKm": 6.5,
        "comfort": 4,
        "availability": "always",
        "maxPassengers": 3,
        "luggageFit": "cabin",
        "recommendedForGroups": false,
        "info": "Door-to-door boulevard ride between Targa and Daoudiate. Max 3 passengers per petit taxi.",
        "pickupPoint": "Carrefour Targa / Avenue Mohammed VI extension",
        "dropoffPoint": "Avenue Allal El Fassi / Piscine Municipale / Takadoum"
      },
      {
        "id": "mk-tar-dao-app",
        "mode": "ride-app",
        "label": "Ride-Hailing App (inDrive / Roby / Uber)",
        "recommended": false,
        "tag": "No Haggling",
        "price": {
          "currency": "MAD",
          "min": 35,
          "max": 65,
          "unit": "per-ride",
          "meterExpected": false,
          "priceNote": "inDrive (cash bid) usually sits near 35–50 MAD; Roby adds a ~15 MAD dispatch fee on top of metered taxis; Uber uses licensed cars at higher upfront fares.",
          "nightSurchargeNote": "Late-night demand pushes app fares to ~45–90 MAD.",
          "nightSurchargePercent": 30,
          "nightMin": 45,
          "nightMax": 90,
          "fairPriceThresholdMad": 80
        },
        "durationMinutes": {
          "min": 16,
          "max": 33
        },
        "distanceKm": 6.5,
        "comfort": 4,
        "availability": "frequent",
        "maxPassengers": 4,
        "luggageFit": "cabin",
        "recommendedForGroups": false,
        "operatorsOrApps": [
          "inDrive",
          "Roby",
          "Uber"
        ],
        "info": "Very useful for return pickups when cruising street taxis are hard to find. Set your pin 1–2 blocks away from any official taxi rank.",
        "pickupPoint": "Carrefour Targa / Avenue Mohammed VI extension",
        "dropoffPoint": "Avenue Allal El Fassi / Piscine Municipale / Takadoum"
      },
      {
        "id": "mk-tar-dao-bus",
        "mode": "city-bus",
        "label": "Marrakech Hafila City Bus (Transfer via Bab Doukkala or Arset El Bilk)",
        "tag": "Cheapest",
        "price": {
          "currency": "MAD",
          "fixed": 10,
          "unit": "per-person",
          "priceNote": "Requires 2 buses (~4–5 MAD each, cash/coins on board) switching at Bab Doukkala, Place 16 Novembre, or Arset El Bilk.",
          "nightSurchargeNote": "No reliable late-night service after ~22:00–23:00; switch to a taxi or ride app.",
          "nightSurchargePercent": 0,
          "nightMin": 10,
          "nightMax": 10
        },
        "durationMinutes": {
          "min": 39,
          "max": 69
        },
        "distanceKm": 7.5,
        "comfort": 2,
        "availability": "frequent",
        "maxPassengers": 40,
        "luggageFit": "hand-bag",
        "recommendedForGroups": false,
        "operatorsOrApps": [
          "Marrakech Hafila (Supratours / ONCF)"
        ],
        "info": "Take 10 or 16 toward central Marrakech, then switch to 2 or 4. Best for light bags only.",
        "pickupPoint": "Entrée Targa / Carrefour Targa",
        "dropoffPoint": "Takadoum / Avenue Allal El Fassi"
      },
      {
        "id": "mk-tar-dao-private",
        "mode": "private-transfer",
        "label": "Private Car / Minivan (Pre-Booked)",
        "tag": "With Luggage",
        "price": {
          "currency": "MAD",
          "min": 90,
          "max": 150,
          "unit": "per-car",
          "meterExpected": false,
          "priceNote": "Negotiated or pre-booked per car (covers 4–6 passengers and large suitcases). Especially practical when departing Targa.",
          "nightSurchargeNote": "Slightly higher after 20:00 (~105–180 MAD).",
          "nightSurchargePercent": 15,
          "nightMin": 105,
          "nightMax": 180
        },
        "durationMinutes": {
          "min": 16,
          "max": 27
        },
        "distanceKm": 6.5,
        "comfort": 5,
        "availability": "book-ahead",
        "maxPassengers": 6,
        "luggageFit": "large-suitcases",
        "recommendedForGroups": true,
        "info": "Best choice for 4+ guests (petit taxis only hold 3), heavy suitcases, families, or guaranteed late-night return pickup.",
        "pickupPoint": "Carrefour Targa / Avenue Mohammed VI extension",
        "dropoffPoint": "Avenue Allal El Fassi / Piscine Municipale / Takadoum"
      }
    ],
    "guides": [
      {
        "stepNumber": 1,
        "title": "Leave from Carrefour Targa / Avenue Mohammed VI extension",
        "description": "Step onto a main moving avenue near Carrefour Targa / Avenue Mohammed VI extension—avoid standing directly next to parked taxi ranks if calling a ride app.",
        "landmarkOrStop": "Carrefour Targa / Avenue Mohammed VI extension"
      },
      {
        "stepNumber": 2,
        "title": "Confirm the Meter Before Moving",
        "description": "Show the French/Darija driver card and say \"Compteur, afak\" (Meter, please). Expected daytime fare is ~30–48 MAD (+50% after 20:00)."
      },
      {
        "stepNumber": 3,
        "title": "Arrive at Avenue Allal El Fassi / Piscine Municipale / Takadoum",
        "description": "Keep small coins and 20 MAD notes ready—drivers often claim they cannot break 100 or 200 MAD bills.",
        "landmarkOrStop": "Avenue Allal El Fassi / Piscine Municipale / Takadoum"
      }
    ],
    "advices": [
      {
        "id": "mk-tar-dao-meter",
        "type": "scam-alert",
        "title": "Skip Meter-Refusing Parked Taxis",
        "message": "If a parked driver refuses the meter and demands over 70 MAD by day (105 MAD at night), step out and hail the next moving beige cab or use Roby/inDrive."
      },
      {
        "id": "mk-tar-dao-night",
        "type": "night",
        "title": "Legal +50% Night Tariff After 20:00",
        "message": "Marrakech petit taxis switch to Tariff 2 (+50%) between 20:00 and 06:00, bringing this trip to roughly 45–70 MAD. Carry small bills for easy payment."
      },
      {
        "id": "mk-tar-dao-return",
        "type": "tip",
        "title": "Plan Your Return Pickup Early",
        "message": "Empty street taxis can be scarce deep inside Targa. Save your driver’s WhatsApp number, use inDrive/Uber, or walk out to the main boulevard."
      }
    ],
    "taxiFareCheck": {
      "dayFairMinMad": 30,
      "dayFairMaxMad": 48,
      "nightFairMinMad": 45,
      "nightFairMaxMad": 70,
      "overchargeDayMad": 70,
      "overchargeNightMad": 105,
      "note": "Beige petit taxis must use the meter within Marrakech city limits (+50% Tariff 2 after 20:00)."
    },
    "driverCard": {
      "destinationFrench": "Daoudiate (Av. Allal El Fassi / Takadoum)",
      "destinationArabic": "الداوديات (شارع علال الفاسي / التقدم)",
      "destinationPhonetic": "Daoudiate",
      "nearestGateFrench": "Piscine Municipale / Av. Allal El Fassi",
      "nearestGateArabic": "المسبح البلدي / شارع علال الفاسي",
      "meterPhraseFrench": "Le compteur s’il vous plaît",
      "meterPhraseArabic": "شعل الكونتور عافاك",
      "landmarkTipFrench": "Sur l’avenue Allal El Fassi, quartier Daoudiate"
    },
    "privateTransferRecommendedWhen": "4+ passengers (petit taxis only hold 3), large suitcases, late-night trips, or deep resort pickups.",
    "categoryNotes": {
      "stays": "Full vehicle access on both ends makes door-to-door luggage transfers easy—use a private car or minivan if carrying 3+ big suitcases or travelling with 4+ guests.",
      "eats": "Going out for dinner after 20:00? Budget for the +50% legal night taxi rate (~45–70 MAD) and confirm your ride-app pickup pin on a lit main avenue.",
      "things-to-do": "Expect roughly 16–27 min door-to-door outside peak afternoon rush hour (17:30–19:30).",
      "shops": "If carrying bulky shopping bags, use a direct petit taxi or ride app rather than switching buses with parcels."
    }
  },
  {
    "id": "marrakech:targa->mabrouka",
    "cityId": "marrakech",
    "fromNeighborhood": "Targa",
    "toNeighborhood": "Mabrouka",
    "bidirectional": true,
    "estimatedDistanceKm": 3.6,
    "summary": "About 3.6 km between Targa and Mabrouka (10–17 min by car). A metered beige petit taxi runs ~20–32 MAD by day (+50% after 20:00).",
    "options": [
      {
        "id": "mk-tar-mab-taxi",
        "mode": "petit-taxi",
        "label": "Beige Petit Taxi (Metered)",
        "recommended": true,
        "tag": "Best Overall",
        "price": {
          "currency": "MAD",
          "min": 20,
          "max": 32,
          "unit": "per-ride",
          "meterExpected": true,
          "priceNote": "Official meter estimate (~7 MAD min day, ~5–5.5 MAD/km). Parked drivers may quote higher flat rates—flag a moving cab and say \"Compteur, afak.\"",
          "nightSurchargeNote": "+50% legal night tariff after 20:00 (~30–50 MAD).",
          "nightSurchargePercent": 50,
          "nightMin": 30,
          "nightMax": 50,
          "fairPriceThresholdMad": 50
        },
        "durationMinutes": {
          "min": 10,
          "max": 17
        },
        "distanceKm": 3.6,
        "comfort": 4,
        "availability": "always",
        "maxPassengers": 3,
        "luggageFit": "cabin",
        "recommendedForGroups": false,
        "info": "Door-to-door boulevard ride between Targa and Mabrouka. Max 3 passengers per petit taxi.",
        "pickupPoint": "Carrefour Targa / Avenue Mohammed VI extension",
        "dropoffPoint": "Hay Mabrouka / Route de Safi (near Sidi Ghanem)"
      },
      {
        "id": "mk-tar-mab-app",
        "mode": "ride-app",
        "label": "Ride-Hailing App (inDrive / Roby / Uber)",
        "recommended": false,
        "tag": "No Haggling",
        "price": {
          "currency": "MAD",
          "min": 20,
          "max": 45,
          "unit": "per-ride",
          "meterExpected": false,
          "priceNote": "inDrive (cash bid) usually sits near 20–33 MAD; Roby adds a ~15 MAD dispatch fee on top of metered taxis; Uber uses licensed cars at higher upfront fares.",
          "nightSurchargeNote": "Late-night demand pushes app fares to ~25–60 MAD.",
          "nightSurchargePercent": 30,
          "nightMin": 25,
          "nightMax": 60,
          "fairPriceThresholdMad": 55
        },
        "durationMinutes": {
          "min": 10,
          "max": 23
        },
        "distanceKm": 3.6,
        "comfort": 4,
        "availability": "frequent",
        "maxPassengers": 4,
        "luggageFit": "cabin",
        "recommendedForGroups": false,
        "operatorsOrApps": [
          "inDrive",
          "Roby",
          "Uber"
        ],
        "info": "Very useful for return pickups when cruising street taxis are hard to find. Set your pin 1–2 blocks away from any official taxi rank.",
        "pickupPoint": "Carrefour Targa / Avenue Mohammed VI extension",
        "dropoffPoint": "Hay Mabrouka / Route de Safi (near Sidi Ghanem)"
      },
      {
        "id": "mk-tar-mab-bus",
        "mode": "city-bus",
        "label": "Marrakech Hafila City Bus (Transfer via Bab Doukkala or Arset El Bilk)",
        "tag": "Cheapest",
        "price": {
          "currency": "MAD",
          "fixed": 10,
          "unit": "per-person",
          "priceNote": "Requires 2 buses (~4–5 MAD each, cash/coins on board) switching at Bab Doukkala, Place 16 Novembre, or Arset El Bilk.",
          "nightSurchargeNote": "No reliable late-night service after ~22:00–23:00; switch to a taxi or ride app.",
          "nightSurchargePercent": 0,
          "nightMin": 10,
          "nightMax": 10
        },
        "durationMinutes": {
          "min": 26,
          "max": 56
        },
        "distanceKm": 4.1,
        "comfort": 2,
        "availability": "frequent",
        "maxPassengers": 40,
        "luggageFit": "hand-bag",
        "recommendedForGroups": false,
        "operatorsOrApps": [
          "Marrakech Hafila (Supratours / ONCF)"
        ],
        "info": "Take 10 or 16 toward central Marrakech, then switch to 15. Best for light bags only.",
        "pickupPoint": "Entrée Targa / Carrefour Targa",
        "dropoffPoint": "Attijari Sidi Ghanem / Route de Safi"
      },
      {
        "id": "mk-tar-mab-private",
        "mode": "private-transfer",
        "label": "Private Car / Minivan (Pre-Booked)",
        "tag": "With Luggage",
        "price": {
          "currency": "MAD",
          "min": 90,
          "max": 150,
          "unit": "per-car",
          "meterExpected": false,
          "priceNote": "Negotiated or pre-booked per car (covers 4–6 passengers and large suitcases). Especially practical when departing Targa.",
          "nightSurchargeNote": "Slightly higher after 20:00 (~105–180 MAD).",
          "nightSurchargePercent": 15,
          "nightMin": 105,
          "nightMax": 180
        },
        "durationMinutes": {
          "min": 10,
          "max": 17
        },
        "distanceKm": 3.6,
        "comfort": 5,
        "availability": "book-ahead",
        "maxPassengers": 6,
        "luggageFit": "large-suitcases",
        "recommendedForGroups": true,
        "info": "Best choice for 4+ guests (petit taxis only hold 3), heavy suitcases, families, or guaranteed late-night return pickup.",
        "pickupPoint": "Carrefour Targa / Avenue Mohammed VI extension",
        "dropoffPoint": "Hay Mabrouka / Route de Safi (near Sidi Ghanem)"
      }
    ],
    "guides": [
      {
        "stepNumber": 1,
        "title": "Leave from Carrefour Targa / Avenue Mohammed VI extension",
        "description": "Step onto a main moving avenue near Carrefour Targa / Avenue Mohammed VI extension—avoid standing directly next to parked taxi ranks if calling a ride app.",
        "landmarkOrStop": "Carrefour Targa / Avenue Mohammed VI extension"
      },
      {
        "stepNumber": 2,
        "title": "Confirm the Meter Before Moving",
        "description": "Show the French/Darija driver card and say \"Compteur, afak\" (Meter, please). Expected daytime fare is ~20–32 MAD (+50% after 20:00)."
      },
      {
        "stepNumber": 3,
        "title": "Arrive at Hay Mabrouka / Route de Safi (near Sidi Ghanem)",
        "description": "Keep small coins and 20 MAD notes ready—drivers often claim they cannot break 100 or 200 MAD bills.",
        "landmarkOrStop": "Hay Mabrouka / Route de Safi (near Sidi Ghanem)"
      }
    ],
    "advices": [
      {
        "id": "mk-tar-mab-meter",
        "type": "scam-alert",
        "title": "Skip Meter-Refusing Parked Taxis",
        "message": "If a parked driver refuses the meter and demands over 50 MAD by day (80 MAD at night), step out and hail the next moving beige cab or use Roby/inDrive."
      },
      {
        "id": "mk-tar-mab-night",
        "type": "night",
        "title": "Legal +50% Night Tariff After 20:00",
        "message": "Marrakech petit taxis switch to Tariff 2 (+50%) between 20:00 and 06:00, bringing this trip to roughly 30–50 MAD. Carry small bills for easy payment."
      },
      {
        "id": "mk-tar-mab-return",
        "type": "tip",
        "title": "Plan Your Return Pickup Early",
        "message": "Empty street taxis can be scarce deep inside Targa. Save your driver’s WhatsApp number, use inDrive/Uber, or walk out to the main boulevard."
      },
      {
        "id": "mk-tar-mab-mabrouka-confusion",
        "title": "Do Not Confuse Hay Mabrouka with Riad Mabrouka",
        "message": "Hay Mabrouka sits on Route de Safi near Sidi Ghanem in northwest Marrakech—it is completely separate from Riad Mabrouka inside the Medina.",
        "type": "warning"
      }
    ],
    "taxiFareCheck": {
      "dayFairMinMad": 20,
      "dayFairMaxMad": 32,
      "nightFairMinMad": 30,
      "nightFairMaxMad": 50,
      "overchargeDayMad": 50,
      "overchargeNightMad": 80,
      "note": "Beige petit taxis must use the meter within Marrakech city limits (+50% Tariff 2 after 20:00)."
    },
    "driverCard": {
      "destinationFrench": "Hay Mabrouka (Route de Safi / près Sidi Ghanem)",
      "destinationArabic": "حي مبروكة (طريق آسفي / قرب سيدي غانم)",
      "destinationPhonetic": "Hay Mabrouka",
      "nearestGateFrench": "Route de Safi / Attijari Sidi Ghanem",
      "nearestGateArabic": "طريق آسفي / التجاري سيدي غانم",
      "meterPhraseFrench": "Le compteur s’il vous plaît",
      "meterPhraseArabic": "شعل الكونتور عافاك",
      "landmarkTipFrench": "Hay Mabrouka (Route de Safi), PAS le Riad Mabrouka en Médina"
    },
    "privateTransferRecommendedWhen": "4+ passengers (petit taxis only hold 3), large suitcases, late-night trips, or deep resort pickups.",
    "categoryNotes": {
      "stays": "Full vehicle access on both ends makes door-to-door luggage transfers easy—use a private car or minivan if carrying 3+ big suitcases or travelling with 4+ guests.",
      "eats": "Going out for dinner after 20:00? Budget for the +50% legal night taxi rate (~30–50 MAD) and confirm your ride-app pickup pin on a lit main avenue.",
      "things-to-do": "Expect roughly 10–17 min door-to-door outside peak afternoon rush hour (17:30–19:30).",
      "shops": "If carrying bulky shopping bags, use a direct petit taxi or ride app rather than switching buses with parcels."
    }
  },
  {
    "id": "marrakech:targa->massira-1-3",
    "cityId": "marrakech",
    "fromNeighborhood": "Targa",
    "toNeighborhood": "Massira (1-3)",
    "bidirectional": true,
    "estimatedDistanceKm": 3,
    "summary": "About 3 km between Targa and Massira (1-3) (8–15 min by car). A metered beige petit taxi runs ~18–28 MAD by day (+50% after 20:00). Direct Marrakech Hafila bus (Line 10) costs 4–5 MAD.",
    "options": [
      {
        "id": "mk-tar-mas-walk",
        "mode": "walk",
        "label": "Walk between Targa and Massira (1-3)",
        "recommended": false,
        "tag": "Cheapest",
        "price": {
          "currency": "MAD",
          "fixed": 0,
          "unit": "per-person",
          "priceNote": "Free on foot.",
          "nightMin": 0,
          "nightMax": 0,
          "nightSurchargePercent": 0
        },
        "durationMinutes": {
          "min": 36,
          "max": 45
        },
        "distanceKm": 3,
        "comfort": 3,
        "availability": "always",
        "maxPassengers": 10,
        "luggageFit": "hand-bag",
        "recommendedForGroups": false,
        "info": "Straightforward 36–45 min urban walk linking Carrefour Targa / Entrée Targa and Massira 1 / Massira 3 / Rond-point Doha. Avoid midday heat in summer.",
        "pickupPoint": "Carrefour Targa / Avenue Mohammed VI extension",
        "dropoffPoint": "Massira 1 / Massira 3 / Rond-point Doha"
      },
      {
        "id": "mk-tar-mas-taxi",
        "mode": "petit-taxi",
        "label": "Beige Petit Taxi (Metered)",
        "recommended": true,
        "tag": "Best Overall",
        "price": {
          "currency": "MAD",
          "min": 18,
          "max": 28,
          "unit": "per-ride",
          "meterExpected": true,
          "priceNote": "Official meter estimate (~7 MAD min day, ~5–5.5 MAD/km). Parked drivers may quote higher flat rates—flag a moving cab and say \"Compteur, afak.\"",
          "nightSurchargeNote": "+50% legal night tariff after 20:00 (~25–40 MAD).",
          "nightSurchargePercent": 50,
          "nightMin": 25,
          "nightMax": 40,
          "fairPriceThresholdMad": 45
        },
        "durationMinutes": {
          "min": 8,
          "max": 15
        },
        "distanceKm": 3,
        "comfort": 4,
        "availability": "always",
        "maxPassengers": 3,
        "luggageFit": "cabin",
        "recommendedForGroups": false,
        "info": "Door-to-door boulevard ride between Targa and Massira (1-3). Max 3 passengers per petit taxi.",
        "pickupPoint": "Carrefour Targa / Avenue Mohammed VI extension",
        "dropoffPoint": "Massira 1 / Massira 3 / Rond-point Doha"
      },
      {
        "id": "mk-tar-mas-app",
        "mode": "ride-app",
        "label": "Ride-Hailing App (inDrive / Roby / Uber)",
        "recommended": false,
        "tag": "No Haggling",
        "price": {
          "currency": "MAD",
          "min": 20,
          "max": 40,
          "unit": "per-ride",
          "meterExpected": false,
          "priceNote": "inDrive (cash bid) usually sits near 20–30 MAD; Roby adds a ~15 MAD dispatch fee on top of metered taxis; Uber uses licensed cars at higher upfront fares.",
          "nightSurchargeNote": "Late-night demand pushes app fares to ~25–55 MAD.",
          "nightSurchargePercent": 30,
          "nightMin": 25,
          "nightMax": 55,
          "fairPriceThresholdMad": 50
        },
        "durationMinutes": {
          "min": 8,
          "max": 21
        },
        "distanceKm": 3,
        "comfort": 4,
        "availability": "frequent",
        "maxPassengers": 4,
        "luggageFit": "cabin",
        "recommendedForGroups": false,
        "operatorsOrApps": [
          "inDrive",
          "Roby",
          "Uber"
        ],
        "info": "Very useful for return pickups when cruising street taxis are hard to find. Set your pin 1–2 blocks away from any official taxi rank.",
        "pickupPoint": "Carrefour Targa / Avenue Mohammed VI extension",
        "dropoffPoint": "Massira 1 / Massira 3 / Rond-point Doha"
      },
      {
        "id": "mk-tar-mas-bus",
        "mode": "city-bus",
        "label": "Marrakech Hafila City Bus (Line 10)",
        "tag": "Cheapest",
        "price": {
          "currency": "MAD",
          "fixed": 5,
          "unit": "per-person",
          "priceNote": "4–5 MAD paid in cash/coins on board (Marrakech Hafila, formerly ALSA).",
          "nightSurchargeNote": "No reliable late-night service after ~22:00–23:00; switch to a taxi or ride app.",
          "nightSurchargePercent": 0,
          "nightMin": 5,
          "nightMax": 5
        },
        "durationMinutes": {
          "min": 15,
          "max": 35
        },
        "distanceKm": 3.5,
        "comfort": 2,
        "availability": "frequent",
        "maxPassengers": 40,
        "luggageFit": "hand-bag",
        "recommendedForGroups": false,
        "operatorsOrApps": [
          "Marrakech Hafila (Supratours / ONCF)"
        ],
        "info": "Direct urban bus option between Entrée Targa / Carrefour Targa and Rond-point Doha / Massira 3. Stops are not announced aloud—watch live GPS.",
        "pickupPoint": "Entrée Targa / Carrefour Targa",
        "dropoffPoint": "Rond-point Doha / Massira 3"
      },
      {
        "id": "mk-tar-mas-private",
        "mode": "private-transfer",
        "label": "Private Car / Minivan (Pre-Booked)",
        "tag": "With Luggage",
        "price": {
          "currency": "MAD",
          "min": 90,
          "max": 150,
          "unit": "per-car",
          "meterExpected": false,
          "priceNote": "Negotiated or pre-booked per car (covers 4–6 passengers and large suitcases). Especially practical when departing Targa.",
          "nightSurchargeNote": "Slightly higher after 20:00 (~105–180 MAD).",
          "nightSurchargePercent": 15,
          "nightMin": 105,
          "nightMax": 180
        },
        "durationMinutes": {
          "min": 8,
          "max": 15
        },
        "distanceKm": 3,
        "comfort": 5,
        "availability": "book-ahead",
        "maxPassengers": 6,
        "luggageFit": "large-suitcases",
        "recommendedForGroups": true,
        "info": "Best choice for 4+ guests (petit taxis only hold 3), heavy suitcases, families, or guaranteed late-night return pickup.",
        "pickupPoint": "Carrefour Targa / Avenue Mohammed VI extension",
        "dropoffPoint": "Massira 1 / Massira 3 / Rond-point Doha"
      }
    ],
    "guides": [
      {
        "stepNumber": 1,
        "title": "Leave from Carrefour Targa / Avenue Mohammed VI extension",
        "description": "Step onto a main moving avenue near Carrefour Targa / Avenue Mohammed VI extension—avoid standing directly next to parked taxi ranks if calling a ride app.",
        "landmarkOrStop": "Carrefour Targa / Avenue Mohammed VI extension"
      },
      {
        "stepNumber": 2,
        "title": "Confirm the Meter Before Moving",
        "description": "Show the French/Darija driver card and say \"Compteur, afak\" (Meter, please). Expected daytime fare is ~18–28 MAD (+50% after 20:00)."
      },
      {
        "stepNumber": 3,
        "title": "Arrive at Massira 1 / Massira 3 / Rond-point Doha",
        "description": "Keep small coins and 20 MAD notes ready—drivers often claim they cannot break 100 or 200 MAD bills.",
        "landmarkOrStop": "Massira 1 / Massira 3 / Rond-point Doha"
      }
    ],
    "advices": [
      {
        "id": "mk-tar-mas-meter",
        "type": "scam-alert",
        "title": "Skip Meter-Refusing Parked Taxis",
        "message": "If a parked driver refuses the meter and demands over 45 MAD by day (65 MAD at night), step out and hail the next moving beige cab or use Roby/inDrive."
      },
      {
        "id": "mk-tar-mas-night",
        "type": "night",
        "title": "Legal +50% Night Tariff After 20:00",
        "message": "Marrakech petit taxis switch to Tariff 2 (+50%) between 20:00 and 06:00, bringing this trip to roughly 25–40 MAD. Carry small bills for easy payment."
      },
      {
        "id": "mk-tar-mas-return",
        "type": "tip",
        "title": "Plan Your Return Pickup Early",
        "message": "Empty street taxis can be scarce deep inside Targa. Save your driver’s WhatsApp number, use inDrive/Uber, or walk out to the main boulevard."
      }
    ],
    "taxiFareCheck": {
      "dayFairMinMad": 18,
      "dayFairMaxMad": 28,
      "nightFairMinMad": 25,
      "nightFairMaxMad": 40,
      "overchargeDayMad": 45,
      "overchargeNightMad": 65,
      "note": "Beige petit taxis must use the meter within Marrakech city limits (+50% Tariff 2 after 20:00)."
    },
    "driverCard": {
      "destinationFrench": "Al Massira 1-3 (Rond-point Doha)",
      "destinationArabic": "المسيرة 1-3 (مدارة الضحى)",
      "destinationPhonetic": "Al Massira",
      "nearestGateFrench": "Massira 1 / Massira 3 / Rond-point Doha",
      "nearestGateArabic": "المسيرة 1 / المسيرة 3 / مدارة الضحى",
      "meterPhraseFrench": "Le compteur s’il vous plaît",
      "meterPhraseArabic": "شعل الكونتور عافاك",
      "landmarkTipFrench": "Préciser Massira 1, 2 ou 3 selon votre adresse"
    },
    "privateTransferRecommendedWhen": "4+ passengers (petit taxis only hold 3), large suitcases, late-night trips, or deep resort pickups.",
    "categoryNotes": {
      "stays": "Full vehicle access on both ends makes door-to-door luggage transfers easy—use a private car or minivan if carrying 3+ big suitcases or travelling with 4+ guests.",
      "eats": "Going out for dinner after 20:00? Budget for the +50% legal night taxi rate (~25–40 MAD) and confirm your ride-app pickup pin on a lit main avenue.",
      "things-to-do": "Expect roughly 8–15 min door-to-door outside peak afternoon rush hour (17:30–19:30).",
      "shops": "Shoppers heading light can use Marrakech Hafila Line 10 for 4–5 MAD, or grab a beige taxi back with bags."
    }
  },
  {
    "id": "marrakech:targa->hay-hassani",
    "cityId": "marrakech",
    "fromNeighborhood": "Targa",
    "toNeighborhood": "Hay Hassani",
    "bidirectional": true,
    "estimatedDistanceKm": 4.6,
    "summary": "About 4.6 km between Targa and Hay Hassani (12–21 min by car). A metered beige petit taxi runs ~24–38 MAD by day (+50% after 20:00).",
    "options": [
      {
        "id": "mk-tar-hh-taxi",
        "mode": "petit-taxi",
        "label": "Beige Petit Taxi (Metered)",
        "recommended": true,
        "tag": "Best Overall",
        "price": {
          "currency": "MAD",
          "min": 24,
          "max": 38,
          "unit": "per-ride",
          "meterExpected": true,
          "priceNote": "Official meter estimate (~7 MAD min day, ~5–5.5 MAD/km). Parked drivers may quote higher flat rates—flag a moving cab and say \"Compteur, afak.\"",
          "nightSurchargeNote": "+50% legal night tariff after 20:00 (~35–55 MAD).",
          "nightSurchargePercent": 50,
          "nightMin": 35,
          "nightMax": 55,
          "fairPriceThresholdMad": 55
        },
        "durationMinutes": {
          "min": 12,
          "max": 21
        },
        "distanceKm": 4.6,
        "comfort": 4,
        "availability": "always",
        "maxPassengers": 3,
        "luggageFit": "cabin",
        "recommendedForGroups": false,
        "info": "Door-to-door boulevard ride between Targa and Hay Hassani. Max 3 passengers per petit taxi.",
        "pickupPoint": "Carrefour Targa / Avenue Mohammed VI extension",
        "dropoffPoint": "Pharmacie Hay Hassani / Avenue d’Essaouira"
      },
      {
        "id": "mk-tar-hh-app",
        "mode": "ride-app",
        "label": "Ride-Hailing App (inDrive / Roby / Uber)",
        "recommended": false,
        "tag": "No Haggling",
        "price": {
          "currency": "MAD",
          "min": 25,
          "max": 55,
          "unit": "per-ride",
          "meterExpected": false,
          "priceNote": "inDrive (cash bid) usually sits near 25–40 MAD; Roby adds a ~15 MAD dispatch fee on top of metered taxis; Uber uses licensed cars at higher upfront fares.",
          "nightSurchargeNote": "Late-night demand pushes app fares to ~35–75 MAD.",
          "nightSurchargePercent": 30,
          "nightMin": 35,
          "nightMax": 75,
          "fairPriceThresholdMad": 70
        },
        "durationMinutes": {
          "min": 12,
          "max": 27
        },
        "distanceKm": 4.6,
        "comfort": 4,
        "availability": "frequent",
        "maxPassengers": 4,
        "luggageFit": "cabin",
        "recommendedForGroups": false,
        "operatorsOrApps": [
          "inDrive",
          "Roby",
          "Uber"
        ],
        "info": "Very useful for return pickups when cruising street taxis are hard to find. Set your pin 1–2 blocks away from any official taxi rank.",
        "pickupPoint": "Carrefour Targa / Avenue Mohammed VI extension",
        "dropoffPoint": "Pharmacie Hay Hassani / Avenue d’Essaouira"
      },
      {
        "id": "mk-tar-hh-bus",
        "mode": "city-bus",
        "label": "Marrakech Hafila City Bus (Transfer via Bab Doukkala or Arset El Bilk)",
        "tag": "Cheapest",
        "price": {
          "currency": "MAD",
          "fixed": 10,
          "unit": "per-person",
          "priceNote": "Requires 2 buses (~4–5 MAD each, cash/coins on board) switching at Bab Doukkala, Place 16 Novembre, or Arset El Bilk.",
          "nightSurchargeNote": "No reliable late-night service after ~22:00–23:00; switch to a taxi or ride app.",
          "nightSurchargePercent": 0,
          "nightMin": 10,
          "nightMax": 10
        },
        "durationMinutes": {
          "min": 31,
          "max": 61
        },
        "distanceKm": 5.3,
        "comfort": 2,
        "availability": "frequent",
        "maxPassengers": 40,
        "luggageFit": "hand-bag",
        "recommendedForGroups": false,
        "operatorsOrApps": [
          "Marrakech Hafila (Supratours / ONCF)"
        ],
        "info": "Take 10 or 16 toward central Marrakech, then switch to 5 or 20. Best for light bags only.",
        "pickupPoint": "Entrée Targa / Carrefour Targa",
        "dropoffPoint": "Hay Hassani / Avenue d’Essaouira"
      },
      {
        "id": "mk-tar-hh-private",
        "mode": "private-transfer",
        "label": "Private Car / Minivan (Pre-Booked)",
        "tag": "With Luggage",
        "price": {
          "currency": "MAD",
          "min": 90,
          "max": 150,
          "unit": "per-car",
          "meterExpected": false,
          "priceNote": "Negotiated or pre-booked per car (covers 4–6 passengers and large suitcases). Especially practical when departing Targa.",
          "nightSurchargeNote": "Slightly higher after 20:00 (~105–180 MAD).",
          "nightSurchargePercent": 15,
          "nightMin": 105,
          "nightMax": 180
        },
        "durationMinutes": {
          "min": 12,
          "max": 21
        },
        "distanceKm": 4.6,
        "comfort": 5,
        "availability": "book-ahead",
        "maxPassengers": 6,
        "luggageFit": "large-suitcases",
        "recommendedForGroups": true,
        "info": "Best choice for 4+ guests (petit taxis only hold 3), heavy suitcases, families, or guaranteed late-night return pickup.",
        "pickupPoint": "Carrefour Targa / Avenue Mohammed VI extension",
        "dropoffPoint": "Pharmacie Hay Hassani / Avenue d’Essaouira"
      }
    ],
    "guides": [
      {
        "stepNumber": 1,
        "title": "Leave from Carrefour Targa / Avenue Mohammed VI extension",
        "description": "Step onto a main moving avenue near Carrefour Targa / Avenue Mohammed VI extension—avoid standing directly next to parked taxi ranks if calling a ride app.",
        "landmarkOrStop": "Carrefour Targa / Avenue Mohammed VI extension"
      },
      {
        "stepNumber": 2,
        "title": "Confirm the Meter Before Moving",
        "description": "Show the French/Darija driver card and say \"Compteur, afak\" (Meter, please). Expected daytime fare is ~24–38 MAD (+50% after 20:00)."
      },
      {
        "stepNumber": 3,
        "title": "Arrive at Pharmacie Hay Hassani / Avenue d’Essaouira",
        "description": "Keep small coins and 20 MAD notes ready—drivers often claim they cannot break 100 or 200 MAD bills.",
        "landmarkOrStop": "Pharmacie Hay Hassani / Avenue d’Essaouira"
      }
    ],
    "advices": [
      {
        "id": "mk-tar-hh-meter",
        "type": "scam-alert",
        "title": "Skip Meter-Refusing Parked Taxis",
        "message": "If a parked driver refuses the meter and demands over 55 MAD by day (85 MAD at night), step out and hail the next moving beige cab or use Roby/inDrive."
      },
      {
        "id": "mk-tar-hh-night",
        "type": "night",
        "title": "Legal +50% Night Tariff After 20:00",
        "message": "Marrakech petit taxis switch to Tariff 2 (+50%) between 20:00 and 06:00, bringing this trip to roughly 35–55 MAD. Carry small bills for easy payment."
      },
      {
        "id": "mk-tar-hh-return",
        "type": "tip",
        "title": "Plan Your Return Pickup Early",
        "message": "Empty street taxis can be scarce deep inside Targa. Save your driver’s WhatsApp number, use inDrive/Uber, or walk out to the main boulevard."
      },
      {
        "id": "mk-tar-hh-hay-hassani-confusion",
        "title": "Check City Pin: Marrakech Hay Hassani",
        "message": "Confirm your map pin is inside Marrakech (next to Massira 1 on Avenue d’Essaouira) and not Casablanca’s Hay Hassani.",
        "type": "warning"
      }
    ],
    "taxiFareCheck": {
      "dayFairMinMad": 24,
      "dayFairMaxMad": 38,
      "nightFairMinMad": 35,
      "nightFairMaxMad": 55,
      "overchargeDayMad": 55,
      "overchargeNightMad": 85,
      "note": "Beige petit taxis must use the meter within Marrakech city limits (+50% Tariff 2 after 20:00)."
    },
    "driverCard": {
      "destinationFrench": "Hay Hassani Marrakech (Av. d’Essaouira)",
      "destinationArabic": "الحي الحسني مراكش (شارع الصويرة)",
      "destinationPhonetic": "Hay Hassani",
      "nearestGateFrench": "Pharmacie Hay Hassani / Av. d’Essaouira",
      "nearestGateArabic": "صيدلية الحي الحسني / شارع الصويرة",
      "meterPhraseFrench": "Le compteur s’il vous plaît",
      "meterPhraseArabic": "شعل الكونتور عافاك",
      "landmarkTipFrench": "À côté de Massira 1, sur la route d’Essaouira"
    },
    "privateTransferRecommendedWhen": "4+ passengers (petit taxis only hold 3), large suitcases, late-night trips, or deep resort pickups.",
    "categoryNotes": {
      "stays": "Full vehicle access on both ends makes door-to-door luggage transfers easy—use a private car or minivan if carrying 3+ big suitcases or travelling with 4+ guests.",
      "eats": "Going out for dinner after 20:00? Budget for the +50% legal night taxi rate (~35–55 MAD) and confirm your ride-app pickup pin on a lit main avenue.",
      "things-to-do": "Expect roughly 12–21 min door-to-door outside peak afternoon rush hour (17:30–19:30).",
      "shops": "If carrying bulky shopping bags, use a direct petit taxi or ride app rather than switching buses with parcels."
    }
  },
  {
    "id": "marrakech:targa->mhamid",
    "cityId": "marrakech",
    "fromNeighborhood": "Targa",
    "toNeighborhood": "M’hamid",
    "bidirectional": true,
    "estimatedDistanceKm": 9.2,
    "summary": "About 9.2 km between Targa and M’hamid (21–36 min by car). A metered beige petit taxi runs ~50–80 MAD by day (+50% after 20:00).",
    "options": [
      {
        "id": "mk-tar-mh-taxi",
        "mode": "petit-taxi",
        "label": "Beige Petit Taxi (Metered)",
        "recommended": true,
        "tag": "Best Overall",
        "price": {
          "currency": "MAD",
          "min": 50,
          "max": 80,
          "unit": "per-ride",
          "meterExpected": true,
          "priceNote": "Official meter estimate (~7 MAD min day, ~5–5.5 MAD/km). Parked drivers may quote higher flat rates—flag a moving cab and say \"Compteur, afak.\"",
          "nightSurchargeNote": "+50% legal night tariff after 20:00 (~75–120 MAD).",
          "nightSurchargePercent": 50,
          "nightMin": 75,
          "nightMax": 120,
          "fairPriceThresholdMad": 115
        },
        "durationMinutes": {
          "min": 21,
          "max": 36
        },
        "distanceKm": 9.2,
        "comfort": 4,
        "availability": "always",
        "maxPassengers": 3,
        "luggageFit": "cabin",
        "recommendedForGroups": false,
        "info": "Door-to-door boulevard ride between Targa and M’hamid. Max 3 passengers per petit taxi.",
        "pickupPoint": "Carrefour Targa / Avenue Mohammed VI extension",
        "dropoffPoint": "Qouas / M’hamid 3 (Maatallah) / M’hamid 9"
      },
      {
        "id": "mk-tar-mh-app",
        "mode": "ride-app",
        "label": "Ride-Hailing App (inDrive / Roby / Uber)",
        "recommended": false,
        "tag": "No Haggling",
        "price": {
          "currency": "MAD",
          "min": 55,
          "max": 105,
          "unit": "per-ride",
          "meterExpected": false,
          "priceNote": "inDrive (cash bid) usually sits near 55–80 MAD; Roby adds a ~15 MAD dispatch fee on top of metered taxis; Uber uses licensed cars at higher upfront fares.",
          "nightSurchargeNote": "Late-night demand pushes app fares to ~70–140 MAD.",
          "nightSurchargePercent": 30,
          "nightMin": 70,
          "nightMax": 140,
          "fairPriceThresholdMad": 130
        },
        "durationMinutes": {
          "min": 21,
          "max": 42
        },
        "distanceKm": 9.2,
        "comfort": 4,
        "availability": "frequent",
        "maxPassengers": 4,
        "luggageFit": "cabin",
        "recommendedForGroups": false,
        "operatorsOrApps": [
          "inDrive",
          "Roby",
          "Uber"
        ],
        "info": "Very useful for return pickups when cruising street taxis are hard to find. Set your pin 1–2 blocks away from any official taxi rank.",
        "pickupPoint": "Carrefour Targa / Avenue Mohammed VI extension",
        "dropoffPoint": "Qouas / M’hamid 3 (Maatallah) / M’hamid 9"
      },
      {
        "id": "mk-tar-mh-bus",
        "mode": "city-bus",
        "label": "Marrakech Hafila City Bus (Transfer via Bab Doukkala or Arset El Bilk)",
        "tag": "Cheapest",
        "price": {
          "currency": "MAD",
          "fixed": 10,
          "unit": "per-person",
          "priceNote": "Requires 2 buses (~4–5 MAD each, cash/coins on board) switching at Bab Doukkala, Place 16 Novembre, or Arset El Bilk.",
          "nightSurchargeNote": "No reliable late-night service after ~22:00–23:00; switch to a taxi or ride app.",
          "nightSurchargePercent": 0,
          "nightMin": 10,
          "nightMax": 10
        },
        "durationMinutes": {
          "min": 51,
          "max": 81
        },
        "distanceKm": 10.6,
        "comfort": 2,
        "availability": "frequent",
        "maxPassengers": 40,
        "luggageFit": "hand-bag",
        "recommendedForGroups": false,
        "operatorsOrApps": [
          "Marrakech Hafila (Supratours / ONCF)"
        ],
        "info": "Take 10 or 16 toward central Marrakech, then switch to 11 or 12. Best for light bags only.",
        "pickupPoint": "Entrée Targa / Carrefour Targa",
        "dropoffPoint": "Qouas / M’hamid 3 / M’hamid 9"
      },
      {
        "id": "mk-tar-mh-private",
        "mode": "private-transfer",
        "label": "Private Car / Minivan (Pre-Booked)",
        "tag": "With Luggage",
        "price": {
          "currency": "MAD",
          "min": 145,
          "max": 205,
          "unit": "per-car",
          "meterExpected": false,
          "priceNote": "Negotiated or pre-booked per car (covers 4–6 passengers and large suitcases). Especially practical when departing Targa.",
          "nightSurchargeNote": "Slightly higher after 20:00 (~165–245 MAD).",
          "nightSurchargePercent": 15,
          "nightMin": 165,
          "nightMax": 245
        },
        "durationMinutes": {
          "min": 21,
          "max": 36
        },
        "distanceKm": 9.2,
        "comfort": 5,
        "availability": "book-ahead",
        "maxPassengers": 6,
        "luggageFit": "large-suitcases",
        "recommendedForGroups": true,
        "info": "Best choice for 4+ guests (petit taxis only hold 3), heavy suitcases, families, or guaranteed late-night return pickup.",
        "pickupPoint": "Carrefour Targa / Avenue Mohammed VI extension",
        "dropoffPoint": "Qouas / M’hamid 3 (Maatallah) / M’hamid 9"
      }
    ],
    "guides": [
      {
        "stepNumber": 1,
        "title": "Leave from Carrefour Targa / Avenue Mohammed VI extension",
        "description": "Step onto a main moving avenue near Carrefour Targa / Avenue Mohammed VI extension—avoid standing directly next to parked taxi ranks if calling a ride app.",
        "landmarkOrStop": "Carrefour Targa / Avenue Mohammed VI extension"
      },
      {
        "stepNumber": 2,
        "title": "Confirm the Meter Before Moving",
        "description": "Show the French/Darija driver card and say \"Compteur, afak\" (Meter, please). Expected daytime fare is ~50–80 MAD (+50% after 20:00)."
      },
      {
        "stepNumber": 3,
        "title": "Arrive at Qouas / M’hamid 3 (Maatallah) / M’hamid 9",
        "description": "Keep small coins and 20 MAD notes ready—drivers often claim they cannot break 100 or 200 MAD bills.",
        "landmarkOrStop": "Qouas / M’hamid 3 (Maatallah) / M’hamid 9"
      }
    ],
    "advices": [
      {
        "id": "mk-tar-mh-meter",
        "type": "scam-alert",
        "title": "Skip Meter-Refusing Parked Taxis",
        "message": "If a parked driver refuses the meter and demands over 115 MAD by day (170 MAD at night), step out and hail the next moving beige cab or use Roby/inDrive."
      },
      {
        "id": "mk-tar-mh-night",
        "type": "night",
        "title": "Legal +50% Night Tariff After 20:00",
        "message": "Marrakech petit taxis switch to Tariff 2 (+50%) between 20:00 and 06:00, bringing this trip to roughly 75–120 MAD. Carry small bills for easy payment."
      },
      {
        "id": "mk-tar-mh-return",
        "type": "tip",
        "title": "Plan Your Return Pickup Early",
        "message": "Empty street taxis can be scarce deep inside Targa. Save your driver’s WhatsApp number, use inDrive/Uber, or walk out to the main boulevard."
      },
      {
        "id": "mk-tar-mh-mhamid-confusion",
        "title": "Urban M’hamid vs Desert Village",
        "message": "This is Marrakech’s residential M’hamid district south of Menara Airport—not M’hamid El Ghizlane, the Sahara village ~448 km away.",
        "type": "warning"
      }
    ],
    "taxiFareCheck": {
      "dayFairMinMad": 50,
      "dayFairMaxMad": 80,
      "nightFairMinMad": 75,
      "nightFairMaxMad": 120,
      "overchargeDayMad": 115,
      "overchargeNightMad": 170,
      "note": "Beige petit taxis must use the meter within Marrakech city limits (+50% Tariff 2 after 20:00)."
    },
    "driverCard": {
      "destinationFrench": "M’hamid (Qouas / M’hamid 3–9)",
      "destinationArabic": "المحاميد (قواس / المحاميد 3-9)",
      "destinationPhonetic": "El M’hamid",
      "nearestGateFrench": "Qouas / M’hamid 3 (Maatallah)",
      "nearestGateArabic": "قواس / المحاميد 3 (معطى الله)",
      "meterPhraseFrench": "Le compteur s’il vous plaît",
      "meterPhraseArabic": "شعل الكونتور عافاك",
      "landmarkTipFrench": "Quartier urbain après l’aéroport—préciser le numéro (ex. M’hamid 9)"
    },
    "privateTransferRecommendedWhen": "4+ passengers (petit taxis only hold 3), large suitcases, late-night trips, or deep resort pickups.",
    "categoryNotes": {
      "stays": "Full vehicle access on both ends makes door-to-door luggage transfers easy—use a private car or minivan if carrying 3+ big suitcases or travelling with 4+ guests.",
      "eats": "Going out for dinner after 20:00? Budget for the +50% legal night taxi rate (~75–120 MAD) and confirm your ride-app pickup pin on a lit main avenue.",
      "things-to-do": "Expect roughly 21–36 min door-to-door outside peak afternoon rush hour (17:30–19:30).",
      "shops": "If carrying bulky shopping bags, use a direct petit taxi or ride app rather than switching buses with parcels."
    }
  },
  {
    "id": "marrakech:targa->socoma",
    "cityId": "marrakech",
    "fromNeighborhood": "Targa",
    "toNeighborhood": "Socoma",
    "bidirectional": true,
    "estimatedDistanceKm": 6.6,
    "summary": "About 6.6 km between Targa and Socoma (16–27 min by car). A metered beige petit taxi runs ~32–48 MAD by day (+50% after 20:00).",
    "options": [
      {
        "id": "mk-tar-soc-taxi",
        "mode": "petit-taxi",
        "label": "Beige Petit Taxi (Metered)",
        "recommended": true,
        "tag": "Best Overall",
        "price": {
          "currency": "MAD",
          "min": 32,
          "max": 48,
          "unit": "per-ride",
          "meterExpected": true,
          "priceNote": "Official meter estimate (~7 MAD min day, ~5–5.5 MAD/km). Parked drivers may quote higher flat rates—flag a moving cab and say \"Compteur, afak.\"",
          "nightSurchargeNote": "+50% legal night tariff after 20:00 (~50–70 MAD).",
          "nightSurchargePercent": 50,
          "nightMin": 50,
          "nightMax": 70,
          "fairPriceThresholdMad": 70
        },
        "durationMinutes": {
          "min": 16,
          "max": 27
        },
        "distanceKm": 6.6,
        "comfort": 4,
        "availability": "always",
        "maxPassengers": 3,
        "luggageFit": "cabin",
        "recommendedForGroups": false,
        "info": "Door-to-door boulevard ride between Targa and Socoma. Max 3 passengers per petit taxi.",
        "pickupPoint": "Carrefour Targa / Avenue Mohammed VI extension",
        "dropoffPoint": "Mosquée Socoma / Terminus Socoma"
      },
      {
        "id": "mk-tar-soc-app",
        "mode": "ride-app",
        "label": "Ride-Hailing App (inDrive / Roby / Uber)",
        "recommended": false,
        "tag": "No Haggling",
        "price": {
          "currency": "MAD",
          "min": 35,
          "max": 65,
          "unit": "per-ride",
          "meterExpected": false,
          "priceNote": "inDrive (cash bid) usually sits near 35–50 MAD; Roby adds a ~15 MAD dispatch fee on top of metered taxis; Uber uses licensed cars at higher upfront fares.",
          "nightSurchargeNote": "Late-night demand pushes app fares to ~45–90 MAD.",
          "nightSurchargePercent": 30,
          "nightMin": 45,
          "nightMax": 90,
          "fairPriceThresholdMad": 80
        },
        "durationMinutes": {
          "min": 16,
          "max": 33
        },
        "distanceKm": 6.6,
        "comfort": 4,
        "availability": "frequent",
        "maxPassengers": 4,
        "luggageFit": "cabin",
        "recommendedForGroups": false,
        "operatorsOrApps": [
          "inDrive",
          "Roby",
          "Uber"
        ],
        "info": "Very useful for return pickups when cruising street taxis are hard to find. Set your pin 1–2 blocks away from any official taxi rank.",
        "pickupPoint": "Carrefour Targa / Avenue Mohammed VI extension",
        "dropoffPoint": "Mosquée Socoma / Terminus Socoma"
      },
      {
        "id": "mk-tar-soc-bus",
        "mode": "city-bus",
        "label": "Marrakech Hafila City Bus (Transfer via Bab Doukkala or Arset El Bilk)",
        "tag": "Cheapest",
        "price": {
          "currency": "MAD",
          "fixed": 10,
          "unit": "per-person",
          "priceNote": "Requires 2 buses (~4–5 MAD each, cash/coins on board) switching at Bab Doukkala, Place 16 Novembre, or Arset El Bilk.",
          "nightSurchargeNote": "No reliable late-night service after ~22:00–23:00; switch to a taxi or ride app.",
          "nightSurchargePercent": 0,
          "nightMin": 10,
          "nightMax": 10
        },
        "durationMinutes": {
          "min": 40,
          "max": 70
        },
        "distanceKm": 7.6,
        "comfort": 2,
        "availability": "frequent",
        "maxPassengers": 40,
        "luggageFit": "hand-bag",
        "recommendedForGroups": false,
        "operatorsOrApps": [
          "Marrakech Hafila (Supratours / ONCF)"
        ],
        "info": "Take 10 or 16 toward central Marrakech, then switch to 66. Best for light bags only.",
        "pickupPoint": "Entrée Targa / Carrefour Targa",
        "dropoffPoint": "Terminus Socoma / Mosquée Socoma"
      },
      {
        "id": "mk-tar-soc-private",
        "mode": "private-transfer",
        "label": "Private Car / Minivan (Pre-Booked)",
        "tag": "With Luggage",
        "price": {
          "currency": "MAD",
          "min": 90,
          "max": 150,
          "unit": "per-car",
          "meterExpected": false,
          "priceNote": "Negotiated or pre-booked per car (covers 4–6 passengers and large suitcases). Especially practical when departing Targa.",
          "nightSurchargeNote": "Slightly higher after 20:00 (~105–180 MAD).",
          "nightSurchargePercent": 15,
          "nightMin": 105,
          "nightMax": 180
        },
        "durationMinutes": {
          "min": 16,
          "max": 27
        },
        "distanceKm": 6.6,
        "comfort": 5,
        "availability": "book-ahead",
        "maxPassengers": 6,
        "luggageFit": "large-suitcases",
        "recommendedForGroups": true,
        "info": "Best choice for 4+ guests (petit taxis only hold 3), heavy suitcases, families, or guaranteed late-night return pickup.",
        "pickupPoint": "Carrefour Targa / Avenue Mohammed VI extension",
        "dropoffPoint": "Mosquée Socoma / Terminus Socoma"
      }
    ],
    "guides": [
      {
        "stepNumber": 1,
        "title": "Leave from Carrefour Targa / Avenue Mohammed VI extension",
        "description": "Step onto a main moving avenue near Carrefour Targa / Avenue Mohammed VI extension—avoid standing directly next to parked taxi ranks if calling a ride app.",
        "landmarkOrStop": "Carrefour Targa / Avenue Mohammed VI extension"
      },
      {
        "stepNumber": 2,
        "title": "Confirm the Meter Before Moving",
        "description": "Show the French/Darija driver card and say \"Compteur, afak\" (Meter, please). Expected daytime fare is ~32–48 MAD (+50% after 20:00)."
      },
      {
        "stepNumber": 3,
        "title": "Arrive at Mosquée Socoma / Terminus Socoma",
        "description": "Keep small coins and 20 MAD notes ready—drivers often claim they cannot break 100 or 200 MAD bills.",
        "landmarkOrStop": "Mosquée Socoma / Terminus Socoma"
      }
    ],
    "advices": [
      {
        "id": "mk-tar-soc-meter",
        "type": "scam-alert",
        "title": "Skip Meter-Refusing Parked Taxis",
        "message": "If a parked driver refuses the meter and demands over 70 MAD by day (105 MAD at night), step out and hail the next moving beige cab or use Roby/inDrive."
      },
      {
        "id": "mk-tar-soc-night",
        "type": "night",
        "title": "Legal +50% Night Tariff After 20:00",
        "message": "Marrakech petit taxis switch to Tariff 2 (+50%) between 20:00 and 06:00, bringing this trip to roughly 50–70 MAD. Carry small bills for easy payment."
      },
      {
        "id": "mk-tar-soc-return",
        "type": "tip",
        "title": "Plan Your Return Pickup Early",
        "message": "Empty street taxis can be scarce deep inside Targa and Socoma. Save your driver’s WhatsApp number, use inDrive/Uber, or walk out to the main boulevard."
      }
    ],
    "taxiFareCheck": {
      "dayFairMinMad": 32,
      "dayFairMaxMad": 48,
      "nightFairMinMad": 50,
      "nightFairMaxMad": 70,
      "overchargeDayMad": 70,
      "overchargeNightMad": 105,
      "note": "Beige petit taxis must use the meter within Marrakech city limits (+50% Tariff 2 after 20:00)."
    },
    "driverCard": {
      "destinationFrench": "Socoma (Mosquée Socoma / Terminus)",
      "destinationArabic": "سوكوما (مسجد سوكوما / المحطة)",
      "destinationPhonetic": "Socoma",
      "nearestGateFrench": "Mosquée Socoma / Terminus Socoma",
      "nearestGateArabic": "مسجد سوكوما / تيرمينيس سوكوما",
      "meterPhraseFrench": "Le compteur s’il vous plaît",
      "meterPhraseArabic": "شعل الكونتور عافاك",
      "landmarkTipFrench": "Près d’Azli et Iziki, terminus du bus 66"
    },
    "privateTransferRecommendedWhen": "4+ passengers (petit taxis only hold 3), large suitcases, late-night trips, or deep resort pickups.",
    "categoryNotes": {
      "stays": "Full vehicle access on both ends makes door-to-door luggage transfers easy—use a private car or minivan if carrying 3+ big suitcases or travelling with 4+ guests.",
      "eats": "Going out for dinner after 20:00? Budget for the +50% legal night taxi rate (~50–70 MAD) and confirm your ride-app pickup pin on a lit main avenue.",
      "things-to-do": "Expect roughly 16–27 min door-to-door outside peak afternoon rush hour (17:30–19:30).",
      "shops": "If carrying bulky shopping bags, use a direct petit taxi or ride app rather than switching buses with parcels."
    }
  },
  {
    "id": "marrakech:targa->iziki",
    "cityId": "marrakech",
    "fromNeighborhood": "Targa",
    "toNeighborhood": "Iziki",
    "bidirectional": true,
    "estimatedDistanceKm": 5.6,
    "summary": "About 5.6 km between Targa and Iziki (14–24 min by car). A metered beige petit taxi runs ~28–44 MAD by day (+50% after 20:00).",
    "options": [
      {
        "id": "mk-tar-iz-taxi",
        "mode": "petit-taxi",
        "label": "Beige Petit Taxi (Metered)",
        "recommended": true,
        "tag": "Best Overall",
        "price": {
          "currency": "MAD",
          "min": 28,
          "max": 44,
          "unit": "per-ride",
          "meterExpected": true,
          "priceNote": "Official meter estimate (~7 MAD min day, ~5–5.5 MAD/km). Parked drivers may quote higher flat rates—flag a moving cab and say \"Compteur, afak.\"",
          "nightSurchargeNote": "+50% legal night tariff after 20:00 (~40–65 MAD).",
          "nightSurchargePercent": 50,
          "nightMin": 40,
          "nightMax": 65,
          "fairPriceThresholdMad": 65
        },
        "durationMinutes": {
          "min": 14,
          "max": 24
        },
        "distanceKm": 5.6,
        "comfort": 4,
        "availability": "always",
        "maxPassengers": 3,
        "luggageFit": "cabin",
        "recommendedForGroups": false,
        "info": "Door-to-door boulevard ride between Targa and Iziki. Max 3 passengers per petit taxi.",
        "pickupPoint": "Carrefour Targa / Avenue Mohammed VI extension",
        "dropoffPoint": "Iziki 1 / Ferran Trab"
      },
      {
        "id": "mk-tar-iz-app",
        "mode": "ride-app",
        "label": "Ride-Hailing App (inDrive / Roby / Uber)",
        "recommended": false,
        "tag": "No Haggling",
        "price": {
          "currency": "MAD",
          "min": 30,
          "max": 60,
          "unit": "per-ride",
          "meterExpected": false,
          "priceNote": "inDrive (cash bid) usually sits near 30–45 MAD; Roby adds a ~15 MAD dispatch fee on top of metered taxis; Uber uses licensed cars at higher upfront fares.",
          "nightSurchargeNote": "Late-night demand pushes app fares to ~40–80 MAD.",
          "nightSurchargePercent": 30,
          "nightMin": 40,
          "nightMax": 80,
          "fairPriceThresholdMad": 75
        },
        "durationMinutes": {
          "min": 14,
          "max": 30
        },
        "distanceKm": 5.6,
        "comfort": 4,
        "availability": "frequent",
        "maxPassengers": 4,
        "luggageFit": "cabin",
        "recommendedForGroups": false,
        "operatorsOrApps": [
          "inDrive",
          "Roby",
          "Uber"
        ],
        "info": "Very useful for return pickups when cruising street taxis are hard to find. Set your pin 1–2 blocks away from any official taxi rank.",
        "pickupPoint": "Carrefour Targa / Avenue Mohammed VI extension",
        "dropoffPoint": "Iziki 1 / Ferran Trab"
      },
      {
        "id": "mk-tar-iz-bus",
        "mode": "city-bus",
        "label": "Marrakech Hafila City Bus (Transfer via Bab Doukkala or Arset El Bilk)",
        "tag": "Cheapest",
        "price": {
          "currency": "MAD",
          "fixed": 10,
          "unit": "per-person",
          "priceNote": "Requires 2 buses (~4–5 MAD each, cash/coins on board) switching at Bab Doukkala, Place 16 Novembre, or Arset El Bilk.",
          "nightSurchargeNote": "No reliable late-night service after ~22:00–23:00; switch to a taxi or ride app.",
          "nightSurchargePercent": 0,
          "nightMin": 10,
          "nightMax": 10
        },
        "durationMinutes": {
          "min": 35,
          "max": 65
        },
        "distanceKm": 6.4,
        "comfort": 2,
        "availability": "frequent",
        "maxPassengers": 40,
        "luggageFit": "hand-bag",
        "recommendedForGroups": false,
        "operatorsOrApps": [
          "Marrakech Hafila (Supratours / ONCF)"
        ],
        "info": "Take 10 or 16 toward central Marrakech, then switch to 5 or 14. Best for light bags only.",
        "pickupPoint": "Entrée Targa / Carrefour Targa",
        "dropoffPoint": "Iziki 1 / Route d’Essaouira"
      },
      {
        "id": "mk-tar-iz-private",
        "mode": "private-transfer",
        "label": "Private Car / Minivan (Pre-Booked)",
        "tag": "With Luggage",
        "price": {
          "currency": "MAD",
          "min": 90,
          "max": 150,
          "unit": "per-car",
          "meterExpected": false,
          "priceNote": "Negotiated or pre-booked per car (covers 4–6 passengers and large suitcases). Especially practical when departing Targa.",
          "nightSurchargeNote": "Slightly higher after 20:00 (~105–180 MAD).",
          "nightSurchargePercent": 15,
          "nightMin": 105,
          "nightMax": 180
        },
        "durationMinutes": {
          "min": 14,
          "max": 24
        },
        "distanceKm": 5.6,
        "comfort": 5,
        "availability": "book-ahead",
        "maxPassengers": 6,
        "luggageFit": "large-suitcases",
        "recommendedForGroups": true,
        "info": "Best choice for 4+ guests (petit taxis only hold 3), heavy suitcases, families, or guaranteed late-night return pickup.",
        "pickupPoint": "Carrefour Targa / Avenue Mohammed VI extension",
        "dropoffPoint": "Iziki 1 / Ferran Trab"
      }
    ],
    "guides": [
      {
        "stepNumber": 1,
        "title": "Leave from Carrefour Targa / Avenue Mohammed VI extension",
        "description": "Step onto a main moving avenue near Carrefour Targa / Avenue Mohammed VI extension—avoid standing directly next to parked taxi ranks if calling a ride app.",
        "landmarkOrStop": "Carrefour Targa / Avenue Mohammed VI extension"
      },
      {
        "stepNumber": 2,
        "title": "Confirm the Meter Before Moving",
        "description": "Show the French/Darija driver card and say \"Compteur, afak\" (Meter, please). Expected daytime fare is ~28–44 MAD (+50% after 20:00)."
      },
      {
        "stepNumber": 3,
        "title": "Arrive at Iziki 1 / Ferran Trab",
        "description": "Keep small coins and 20 MAD notes ready—drivers often claim they cannot break 100 or 200 MAD bills.",
        "landmarkOrStop": "Iziki 1 / Ferran Trab"
      }
    ],
    "advices": [
      {
        "id": "mk-tar-iz-meter",
        "type": "scam-alert",
        "title": "Skip Meter-Refusing Parked Taxis",
        "message": "If a parked driver refuses the meter and demands over 65 MAD by day (100 MAD at night), step out and hail the next moving beige cab or use Roby/inDrive."
      },
      {
        "id": "mk-tar-iz-night",
        "type": "night",
        "title": "Legal +50% Night Tariff After 20:00",
        "message": "Marrakech petit taxis switch to Tariff 2 (+50%) between 20:00 and 06:00, bringing this trip to roughly 40–65 MAD. Carry small bills for easy payment."
      },
      {
        "id": "mk-tar-iz-return",
        "type": "tip",
        "title": "Plan Your Return Pickup Early",
        "message": "Empty street taxis can be scarce deep inside Targa and Iziki. Save your driver’s WhatsApp number, use inDrive/Uber, or walk out to the main boulevard."
      }
    ],
    "taxiFareCheck": {
      "dayFairMinMad": 28,
      "dayFairMaxMad": 44,
      "nightFairMinMad": 40,
      "nightFairMaxMad": 65,
      "overchargeDayMad": 65,
      "overchargeNightMad": 100,
      "note": "Beige petit taxis must use the meter within Marrakech city limits (+50% Tariff 2 after 20:00)."
    },
    "driverCard": {
      "destinationFrench": "Iziki (Iziki 1 / Ferran Trab)",
      "destinationArabic": "إيزيكي (إيزيكي 1 / فران التراب)",
      "destinationPhonetic": "Iziki",
      "nearestGateFrench": "Iziki 1 / Ferran Trab",
      "nearestGateArabic": "إيزيكي 1 / فران التراب",
      "meterPhraseFrench": "Le compteur s’il vous plaît",
      "meterPhraseArabic": "شعل الكونتور عافاك",
      "landmarkTipFrench": "Route d’Essaouira, juste après Massira / Azli"
    },
    "privateTransferRecommendedWhen": "4+ passengers (petit taxis only hold 3), large suitcases, late-night trips, or deep resort pickups.",
    "categoryNotes": {
      "stays": "Full vehicle access on both ends makes door-to-door luggage transfers easy—use a private car or minivan if carrying 3+ big suitcases or travelling with 4+ guests.",
      "eats": "Going out for dinner after 20:00? Budget for the +50% legal night taxi rate (~40–65 MAD) and confirm your ride-app pickup pin on a lit main avenue.",
      "things-to-do": "Expect roughly 14–24 min door-to-door outside peak afternoon rush hour (17:30–19:30).",
      "shops": "If carrying bulky shopping bags, use a direct petit taxi or ride app rather than switching buses with parcels."
    }
  },
  {
    "id": "marrakech:targa->azli",
    "cityId": "marrakech",
    "fromNeighborhood": "Targa",
    "toNeighborhood": "Azli",
    "bidirectional": true,
    "estimatedDistanceKm": 5.7,
    "summary": "About 5.7 km between Targa and Azli (14–24 min by car). A metered beige petit taxi runs ~28–44 MAD by day (+50% after 20:00).",
    "options": [
      {
        "id": "mk-tar-az-taxi",
        "mode": "petit-taxi",
        "label": "Beige Petit Taxi (Metered)",
        "recommended": true,
        "tag": "Best Overall",
        "price": {
          "currency": "MAD",
          "min": 28,
          "max": 44,
          "unit": "per-ride",
          "meterExpected": true,
          "priceNote": "Official meter estimate (~7 MAD min day, ~5–5.5 MAD/km). Parked drivers may quote higher flat rates—flag a moving cab and say \"Compteur, afak.\"",
          "nightSurchargeNote": "+50% legal night tariff after 20:00 (~40–65 MAD).",
          "nightSurchargePercent": 50,
          "nightMin": 40,
          "nightMax": 65,
          "fairPriceThresholdMad": 65
        },
        "durationMinutes": {
          "min": 14,
          "max": 24
        },
        "distanceKm": 5.7,
        "comfort": 4,
        "availability": "always",
        "maxPassengers": 3,
        "luggageFit": "cabin",
        "recommendedForGroups": false,
        "info": "Door-to-door boulevard ride between Targa and Azli. Max 3 passengers per petit taxi.",
        "pickupPoint": "Carrefour Targa / Avenue Mohammed VI extension",
        "dropoffPoint": "Souk Azli / Azli Sud"
      },
      {
        "id": "mk-tar-az-app",
        "mode": "ride-app",
        "label": "Ride-Hailing App (inDrive / Roby / Uber)",
        "recommended": false,
        "tag": "No Haggling",
        "price": {
          "currency": "MAD",
          "min": 30,
          "max": 60,
          "unit": "per-ride",
          "meterExpected": false,
          "priceNote": "inDrive (cash bid) usually sits near 30–45 MAD; Roby adds a ~15 MAD dispatch fee on top of metered taxis; Uber uses licensed cars at higher upfront fares.",
          "nightSurchargeNote": "Late-night demand pushes app fares to ~40–80 MAD.",
          "nightSurchargePercent": 30,
          "nightMin": 40,
          "nightMax": 80,
          "fairPriceThresholdMad": 75
        },
        "durationMinutes": {
          "min": 14,
          "max": 30
        },
        "distanceKm": 5.7,
        "comfort": 4,
        "availability": "frequent",
        "maxPassengers": 4,
        "luggageFit": "cabin",
        "recommendedForGroups": false,
        "operatorsOrApps": [
          "inDrive",
          "Roby",
          "Uber"
        ],
        "info": "Very useful for return pickups when cruising street taxis are hard to find. Set your pin 1–2 blocks away from any official taxi rank.",
        "pickupPoint": "Carrefour Targa / Avenue Mohammed VI extension",
        "dropoffPoint": "Souk Azli / Azli Sud"
      },
      {
        "id": "mk-tar-az-bus",
        "mode": "city-bus",
        "label": "Marrakech Hafila City Bus (Transfer via Bab Doukkala or Arset El Bilk)",
        "tag": "Cheapest",
        "price": {
          "currency": "MAD",
          "fixed": 10,
          "unit": "per-person",
          "priceNote": "Requires 2 buses (~4–5 MAD each, cash/coins on board) switching at Bab Doukkala, Place 16 Novembre, or Arset El Bilk.",
          "nightSurchargeNote": "No reliable late-night service after ~22:00–23:00; switch to a taxi or ride app.",
          "nightSurchargePercent": 0,
          "nightMin": 10,
          "nightMax": 10
        },
        "durationMinutes": {
          "min": 36,
          "max": 66
        },
        "distanceKm": 6.6,
        "comfort": 2,
        "availability": "frequent",
        "maxPassengers": 40,
        "luggageFit": "hand-bag",
        "recommendedForGroups": false,
        "operatorsOrApps": [
          "Marrakech Hafila (Supratours / ONCF)"
        ],
        "info": "Take 10 or 16 toward central Marrakech, then switch to 5 or 14. Best for light bags only.",
        "pickupPoint": "Entrée Targa / Carrefour Targa",
        "dropoffPoint": "Souk Azli / Azli Sud"
      },
      {
        "id": "mk-tar-az-private",
        "mode": "private-transfer",
        "label": "Private Car / Minivan (Pre-Booked)",
        "tag": "With Luggage",
        "price": {
          "currency": "MAD",
          "min": 90,
          "max": 150,
          "unit": "per-car",
          "meterExpected": false,
          "priceNote": "Negotiated or pre-booked per car (covers 4–6 passengers and large suitcases). Especially practical when departing Targa.",
          "nightSurchargeNote": "Slightly higher after 20:00 (~105–180 MAD).",
          "nightSurchargePercent": 15,
          "nightMin": 105,
          "nightMax": 180
        },
        "durationMinutes": {
          "min": 14,
          "max": 24
        },
        "distanceKm": 5.7,
        "comfort": 5,
        "availability": "book-ahead",
        "maxPassengers": 6,
        "luggageFit": "large-suitcases",
        "recommendedForGroups": true,
        "info": "Best choice for 4+ guests (petit taxis only hold 3), heavy suitcases, families, or guaranteed late-night return pickup.",
        "pickupPoint": "Carrefour Targa / Avenue Mohammed VI extension",
        "dropoffPoint": "Souk Azli / Azli Sud"
      }
    ],
    "guides": [
      {
        "stepNumber": 1,
        "title": "Leave from Carrefour Targa / Avenue Mohammed VI extension",
        "description": "Step onto a main moving avenue near Carrefour Targa / Avenue Mohammed VI extension—avoid standing directly next to parked taxi ranks if calling a ride app.",
        "landmarkOrStop": "Carrefour Targa / Avenue Mohammed VI extension"
      },
      {
        "stepNumber": 2,
        "title": "Confirm the Meter Before Moving",
        "description": "Show the French/Darija driver card and say \"Compteur, afak\" (Meter, please). Expected daytime fare is ~28–44 MAD (+50% after 20:00)."
      },
      {
        "stepNumber": 3,
        "title": "Arrive at Souk Azli / Azli Sud",
        "description": "Keep small coins and 20 MAD notes ready—drivers often claim they cannot break 100 or 200 MAD bills.",
        "landmarkOrStop": "Souk Azli / Azli Sud"
      }
    ],
    "advices": [
      {
        "id": "mk-tar-az-meter",
        "type": "scam-alert",
        "title": "Skip Meter-Refusing Parked Taxis",
        "message": "If a parked driver refuses the meter and demands over 65 MAD by day (100 MAD at night), step out and hail the next moving beige cab or use Roby/inDrive."
      },
      {
        "id": "mk-tar-az-night",
        "type": "night",
        "title": "Legal +50% Night Tariff After 20:00",
        "message": "Marrakech petit taxis switch to Tariff 2 (+50%) between 20:00 and 06:00, bringing this trip to roughly 40–65 MAD. Carry small bills for easy payment."
      },
      {
        "id": "mk-tar-az-return",
        "type": "tip",
        "title": "Plan Your Return Pickup Early",
        "message": "Empty street taxis can be scarce deep inside Targa and Azli. Save your driver’s WhatsApp number, use inDrive/Uber, or walk out to the main boulevard."
      }
    ],
    "taxiFareCheck": {
      "dayFairMinMad": 28,
      "dayFairMaxMad": 44,
      "nightFairMinMad": 40,
      "nightFairMaxMad": 65,
      "overchargeDayMad": 65,
      "overchargeNightMad": 100,
      "note": "Beige petit taxis must use the meter within Marrakech city limits (+50% Tariff 2 after 20:00)."
    },
    "driverCard": {
      "destinationFrench": "Azli (Souk Azli / Azli Sud)",
      "destinationArabic": "أزلي (سوق أزلي / أزلي الجنوبي)",
      "destinationPhonetic": "Azli",
      "nearestGateFrench": "Souk Azli / Azli Sud",
      "nearestGateArabic": "سوق أزلي / أزلي الجنوبي",
      "meterPhraseFrench": "Le compteur s’il vous plaît",
      "meterPhraseArabic": "شعل الكونتور عافاك",
      "landmarkTipFrench": "Près d’Iziki et Hay Hassani, côté Souk Azli"
    },
    "privateTransferRecommendedWhen": "4+ passengers (petit taxis only hold 3), large suitcases, late-night trips, or deep resort pickups.",
    "categoryNotes": {
      "stays": "Full vehicle access on both ends makes door-to-door luggage transfers easy—use a private car or minivan if carrying 3+ big suitcases or travelling with 4+ guests.",
      "eats": "Going out for dinner after 20:00? Budget for the +50% legal night taxi rate (~40–65 MAD) and confirm your ride-app pickup pin on a lit main avenue.",
      "things-to-do": "Expect roughly 14–24 min door-to-door outside peak afternoon rush hour (17:30–19:30).",
      "shops": "If carrying bulky shopping bags, use a direct petit taxi or ride app rather than switching buses with parcels."
    }
  },
  {
    "id": "marrakech:sidi-youssef-ben-ali->bab-aylen",
    "cityId": "marrakech",
    "fromNeighborhood": "Sidi Youssef Ben Ali",
    "toNeighborhood": "Bab Aylen",
    "bidirectional": true,
    "estimatedDistanceKm": 3.1,
    "summary": "About 3.1 km between Sidi Youssef Ben Ali and Bab Aylen (11–19 min by car). A metered beige petit taxi runs ~18–30 MAD by day (+50% after 20:00). Direct Marrakech Hafila bus (Line 20) costs 4–5 MAD.",
    "options": [
      {
        "id": "mk-syba-ba-walk",
        "mode": "walk",
        "label": "Walk between Sidi Youssef Ben Ali and Bab Aylen",
        "recommended": false,
        "tag": "Cheapest",
        "price": {
          "currency": "MAD",
          "fixed": 0,
          "unit": "per-person",
          "priceNote": "Free on foot.",
          "nightMin": 0,
          "nightMax": 0,
          "nightSurchargePercent": 0
        },
        "durationMinutes": {
          "min": 37,
          "max": 47
        },
        "distanceKm": 3.1,
        "comfort": 3,
        "availability": "always",
        "maxPassengers": 10,
        "luggageFit": "hand-bag",
        "recommendedForGroups": false,
        "info": "Straightforward 37–47 min urban walk linking Avenue Al Moussalla / Bab Aghmat / Marché SYBA and Porte Bab Aylen / Triq Bab Aylen. Avoid midday heat in summer.",
        "pickupPoint": "Avenue Al Moussalla / Bab Aghmat",
        "dropoffPoint": "Porte Bab Aylen / Triq Bab Aylen"
      },
      {
        "id": "mk-syba-ba-taxi",
        "mode": "petit-taxi",
        "label": "Beige Petit Taxi (Metered)",
        "recommended": true,
        "tag": "Best Overall",
        "price": {
          "currency": "MAD",
          "min": 18,
          "max": 30,
          "unit": "per-ride",
          "meterExpected": true,
          "priceNote": "Official meter estimate (~7 MAD min day, ~5–5.5 MAD/km). Parked drivers may quote higher flat rates—flag a moving cab and say \"Compteur, afak.\"",
          "nightSurchargeNote": "+50% legal night tariff after 20:00 (~25–45 MAD).",
          "nightSurchargePercent": 50,
          "nightMin": 25,
          "nightMax": 45,
          "fairPriceThresholdMad": 45
        },
        "durationMinutes": {
          "min": 11,
          "max": 19
        },
        "distanceKm": 3.1,
        "comfort": 4,
        "availability": "always",
        "maxPassengers": 3,
        "luggageFit": "cabin",
        "recommendedForGroups": false,
        "info": "Direct car ride between Avenue Al Moussalla / Bab Aghmat and Porte Bab Aylen / Triq Bab Aylen. allow 2–6 min on foot from the drivable end of Triq Bab Aylen into eastern riads",
        "pickupPoint": "Avenue Al Moussalla / Bab Aghmat",
        "dropoffPoint": "Porte Bab Aylen / Triq Bab Aylen"
      },
      {
        "id": "mk-syba-ba-app",
        "mode": "ride-app",
        "label": "Ride-Hailing App (inDrive / Roby / Uber)",
        "recommended": false,
        "tag": "No Haggling",
        "price": {
          "currency": "MAD",
          "min": 20,
          "max": 45,
          "unit": "per-ride",
          "meterExpected": false,
          "priceNote": "inDrive (cash bid) usually sits near 20–33 MAD; Roby adds a ~15 MAD dispatch fee on top of metered taxis; Uber uses licensed cars at higher upfront fares.",
          "nightSurchargeNote": "Late-night demand pushes app fares to ~25–60 MAD.",
          "nightSurchargePercent": 30,
          "nightMin": 25,
          "nightMax": 60,
          "fairPriceThresholdMad": 55
        },
        "durationMinutes": {
          "min": 11,
          "max": 25
        },
        "distanceKm": 3.1,
        "comfort": 4,
        "availability": "frequent",
        "maxPassengers": 4,
        "luggageFit": "cabin",
        "recommendedForGroups": false,
        "operatorsOrApps": [
          "inDrive",
          "Roby",
          "Uber"
        ],
        "info": "Good way to avoid meter arguments. Move 1–2 blocks away from parked taxi stands when calling an inDrive driver.",
        "pickupPoint": "Avenue Al Moussalla / Bab Aghmat",
        "dropoffPoint": "Porte Bab Aylen / Triq Bab Aylen"
      },
      {
        "id": "mk-syba-ba-bus",
        "mode": "city-bus",
        "label": "Marrakech Hafila City Bus (Line 20)",
        "tag": "Cheapest",
        "price": {
          "currency": "MAD",
          "fixed": 5,
          "unit": "per-person",
          "priceNote": "4–5 MAD paid in cash/coins on board (Marrakech Hafila, formerly ALSA).",
          "nightSurchargeNote": "No reliable late-night service after ~22:00–23:00; switch to a taxi or ride app.",
          "nightSurchargePercent": 0,
          "nightMin": 5,
          "nightMax": 5
        },
        "durationMinutes": {
          "min": 15,
          "max": 35
        },
        "distanceKm": 3.6,
        "comfort": 2,
        "availability": "frequent",
        "maxPassengers": 40,
        "luggageFit": "hand-bag",
        "recommendedForGroups": false,
        "operatorsOrApps": [
          "Marrakech Hafila (Supratours / ONCF)"
        ],
        "info": "Direct urban bus option between Bab Aghmat / Marché SYBA and Porte Bab Aylen. Stops are not announced aloud—watch live GPS.",
        "pickupPoint": "Bab Aghmat / Marché SYBA",
        "dropoffPoint": "Porte Bab Aylen"
      }
    ],
    "guides": [
      {
        "stepNumber": 1,
        "title": "Leave from Avenue Al Moussalla / Bab Aghmat",
        "description": "Step onto a main moving avenue near Avenue Al Moussalla / Bab Aghmat—avoid standing directly next to parked taxi ranks if calling a ride app.",
        "landmarkOrStop": "Avenue Al Moussalla / Bab Aghmat"
      },
      {
        "stepNumber": 2,
        "title": "Confirm the Meter Before Moving",
        "description": "Show the French/Darija driver card and say \"Compteur, afak\" (Meter, please). Expected daytime fare is ~18–30 MAD (+50% after 20:00)."
      },
      {
        "stepNumber": 3,
        "title": "Arrive at Porte Bab Aylen / Triq Bab Aylen",
        "description": "Have the driver stop at Porte Bab Aylen / Triq Bab Aylen (allow 2–6 min on foot from the drivable end of Triq Bab Aylen into eastern riads).",
        "landmarkOrStop": "Porte Bab Aylen / Triq Bab Aylen"
      }
    ],
    "advices": [
      {
        "id": "mk-syba-ba-meter",
        "type": "scam-alert",
        "title": "Skip Meter-Refusing Parked Taxis",
        "message": "If a parked driver refuses the meter and demands over 45 MAD by day (70 MAD at night), step out and hail the next moving beige cab or use Roby/inDrive."
      },
      {
        "id": "mk-syba-ba-night",
        "type": "night",
        "title": "Legal +50% Night Tariff After 20:00",
        "message": "Marrakech petit taxis switch to Tariff 2 (+50%) between 20:00 and 06:00, bringing this trip to roughly 25–45 MAD. Carry small bills for easy payment."
      }
    ],
    "taxiFareCheck": {
      "dayFairMinMad": 18,
      "dayFairMaxMad": 30,
      "nightFairMinMad": 25,
      "nightFairMaxMad": 45,
      "overchargeDayMad": 45,
      "overchargeNightMad": 70,
      "note": "Beige petit taxis must use the meter within Marrakech city limits (+50% Tariff 2 after 20:00)."
    },
    "driverCard": {
      "destinationFrench": "Bab Aylen (Porte Bab Aylen)",
      "destinationArabic": "باب أيلان (مدخل باب أيلان)",
      "destinationPhonetic": "Bab Aylen",
      "nearestGateFrench": "Porte Bab Aylen / Triq Bab Aylen",
      "nearestGateArabic": "باب أيلان / طريق باب أيلان",
      "meterPhraseFrench": "Le compteur s’il vous plaît",
      "meterPhraseArabic": "شعل الكونتور عافاك",
      "landmarkTipFrench": "Porte est de la Médina, côté Ben Saleh"
    },
    "categoryNotes": {
      "stays": "For hotel or riad moves with rolling suitcases, use a taxi/private car between Avenue Al Moussalla / Bab Aghmat and Porte Bab Aylen / Triq Bab Aylen and arrange a handcart porter (20–30 MAD) on the Medina side if needed.",
      "eats": "Going out for dinner after 20:00? Budget for the +50% legal night taxi rate (~25–45 MAD) and confirm your ride-app pickup pin on a lit main avenue.",
      "things-to-do": "Expect roughly 11–19 min door-to-door outside peak afternoon rush hour (17:30–19:30).",
      "shops": "Shoppers heading light can use Marrakech Hafila Line 20 for 4–5 MAD, or grab a beige taxi back with bags."
    }
  },
  {
    "id": "marrakech:sidi-youssef-ben-ali->daoudiate",
    "cityId": "marrakech",
    "fromNeighborhood": "Sidi Youssef Ben Ali",
    "toNeighborhood": "Daoudiate",
    "bidirectional": true,
    "estimatedDistanceKm": 7.5,
    "summary": "About 7.5 km between Sidi Youssef Ben Ali and Daoudiate (18–31 min by car). A metered beige petit taxi runs ~34–54 MAD by day (+50% after 20:00).",
    "options": [
      {
        "id": "mk-syba-dao-taxi",
        "mode": "petit-taxi",
        "label": "Beige Petit Taxi (Metered)",
        "recommended": true,
        "tag": "Best Overall",
        "price": {
          "currency": "MAD",
          "min": 34,
          "max": 54,
          "unit": "per-ride",
          "meterExpected": true,
          "priceNote": "Official meter estimate (~7 MAD min day, ~5–5.5 MAD/km). Parked drivers may quote higher flat rates—flag a moving cab and say \"Compteur, afak.\"",
          "nightSurchargeNote": "+50% legal night tariff after 20:00 (~50–80 MAD).",
          "nightSurchargePercent": 50,
          "nightMin": 50,
          "nightMax": 80,
          "fairPriceThresholdMad": 80
        },
        "durationMinutes": {
          "min": 18,
          "max": 31
        },
        "distanceKm": 7.5,
        "comfort": 4,
        "availability": "always",
        "maxPassengers": 3,
        "luggageFit": "cabin",
        "recommendedForGroups": false,
        "info": "Door-to-door boulevard ride between Sidi Youssef Ben Ali and Daoudiate. Max 3 passengers per petit taxi.",
        "pickupPoint": "Avenue Al Moussalla / Bab Aghmat",
        "dropoffPoint": "Avenue Allal El Fassi / Piscine Municipale / Takadoum"
      },
      {
        "id": "mk-syba-dao-app",
        "mode": "ride-app",
        "label": "Ride-Hailing App (inDrive / Roby / Uber)",
        "recommended": false,
        "tag": "No Haggling",
        "price": {
          "currency": "MAD",
          "min": 35,
          "max": 75,
          "unit": "per-ride",
          "meterExpected": false,
          "priceNote": "inDrive (cash bid) usually sits near 35–55 MAD; Roby adds a ~15 MAD dispatch fee on top of metered taxis; Uber uses licensed cars at higher upfront fares.",
          "nightSurchargeNote": "Late-night demand pushes app fares to ~45–100 MAD.",
          "nightSurchargePercent": 30,
          "nightMin": 45,
          "nightMax": 100,
          "fairPriceThresholdMad": 95
        },
        "durationMinutes": {
          "min": 18,
          "max": 37
        },
        "distanceKm": 7.5,
        "comfort": 4,
        "availability": "frequent",
        "maxPassengers": 4,
        "luggageFit": "cabin",
        "recommendedForGroups": false,
        "operatorsOrApps": [
          "inDrive",
          "Roby",
          "Uber"
        ],
        "info": "Good way to avoid meter arguments. Move 1–2 blocks away from parked taxi stands when calling an inDrive driver.",
        "pickupPoint": "Avenue Al Moussalla / Bab Aghmat",
        "dropoffPoint": "Avenue Allal El Fassi / Piscine Municipale / Takadoum"
      },
      {
        "id": "mk-syba-dao-bus",
        "mode": "city-bus",
        "label": "Marrakech Hafila City Bus (Transfer via Bab Doukkala or Arset El Bilk)",
        "tag": "Cheapest",
        "price": {
          "currency": "MAD",
          "fixed": 10,
          "unit": "per-person",
          "priceNote": "Requires 2 buses (~4–5 MAD each, cash/coins on board) switching at Bab Doukkala, Place 16 Novembre, or Arset El Bilk.",
          "nightSurchargeNote": "No reliable late-night service after ~22:00–23:00; switch to a taxi or ride app.",
          "nightSurchargePercent": 0,
          "nightMin": 10,
          "nightMax": 10
        },
        "durationMinutes": {
          "min": 44,
          "max": 74
        },
        "distanceKm": 8.6,
        "comfort": 2,
        "availability": "frequent",
        "maxPassengers": 40,
        "luggageFit": "hand-bag",
        "recommendedForGroups": false,
        "operatorsOrApps": [
          "Marrakech Hafila (Supratours / ONCF)"
        ],
        "info": "Take 6 or 7 toward central Marrakech, then switch to 2 or 4. Best for light bags only.",
        "pickupPoint": "Bab Aghmat / Marché SYBA",
        "dropoffPoint": "Takadoum / Avenue Allal El Fassi"
      },
      {
        "id": "mk-syba-dao-private",
        "mode": "private-transfer",
        "label": "Private Car / Minivan (Pre-Booked)",
        "tag": "With Luggage",
        "price": {
          "currency": "MAD",
          "min": 95,
          "max": 155,
          "unit": "per-car",
          "meterExpected": false,
          "priceNote": "Negotiated or pre-booked per car (covers 4–6 passengers and large suitcases). Especially practical when departing outer districts.",
          "nightSurchargeNote": "Slightly higher after 20:00 (~110–185 MAD).",
          "nightSurchargePercent": 15,
          "nightMin": 110,
          "nightMax": 185
        },
        "durationMinutes": {
          "min": 18,
          "max": 31
        },
        "distanceKm": 7.5,
        "comfort": 5,
        "availability": "book-ahead",
        "maxPassengers": 6,
        "luggageFit": "large-suitcases",
        "recommendedForGroups": true,
        "info": "Best choice for 4+ guests (petit taxis only hold 3), heavy suitcases, families, or guaranteed late-night return pickup.",
        "pickupPoint": "Avenue Al Moussalla / Bab Aghmat",
        "dropoffPoint": "Avenue Allal El Fassi / Piscine Municipale / Takadoum"
      }
    ],
    "guides": [
      {
        "stepNumber": 1,
        "title": "Leave from Avenue Al Moussalla / Bab Aghmat",
        "description": "Step onto a main moving avenue near Avenue Al Moussalla / Bab Aghmat—avoid standing directly next to parked taxi ranks if calling a ride app.",
        "landmarkOrStop": "Avenue Al Moussalla / Bab Aghmat"
      },
      {
        "stepNumber": 2,
        "title": "Confirm the Meter Before Moving",
        "description": "Show the French/Darija driver card and say \"Compteur, afak\" (Meter, please). Expected daytime fare is ~34–54 MAD (+50% after 20:00)."
      },
      {
        "stepNumber": 3,
        "title": "Arrive at Avenue Allal El Fassi / Piscine Municipale / Takadoum",
        "description": "Keep small coins and 20 MAD notes ready—drivers often claim they cannot break 100 or 200 MAD bills.",
        "landmarkOrStop": "Avenue Allal El Fassi / Piscine Municipale / Takadoum"
      }
    ],
    "advices": [
      {
        "id": "mk-syba-dao-meter",
        "type": "scam-alert",
        "title": "Skip Meter-Refusing Parked Taxis",
        "message": "If a parked driver refuses the meter and demands over 80 MAD by day (120 MAD at night), step out and hail the next moving beige cab or use Roby/inDrive."
      },
      {
        "id": "mk-syba-dao-night",
        "type": "night",
        "title": "Legal +50% Night Tariff After 20:00",
        "message": "Marrakech petit taxis switch to Tariff 2 (+50%) between 20:00 and 06:00, bringing this trip to roughly 50–80 MAD. Carry small bills for easy payment."
      }
    ],
    "taxiFareCheck": {
      "dayFairMinMad": 34,
      "dayFairMaxMad": 54,
      "nightFairMinMad": 50,
      "nightFairMaxMad": 80,
      "overchargeDayMad": 80,
      "overchargeNightMad": 120,
      "note": "Beige petit taxis must use the meter within Marrakech city limits (+50% Tariff 2 after 20:00)."
    },
    "driverCard": {
      "destinationFrench": "Daoudiate (Av. Allal El Fassi / Takadoum)",
      "destinationArabic": "الداوديات (شارع علال الفاسي / التقدم)",
      "destinationPhonetic": "Daoudiate",
      "nearestGateFrench": "Piscine Municipale / Av. Allal El Fassi",
      "nearestGateArabic": "المسبح البلدي / شارع علال الفاسي",
      "meterPhraseFrench": "Le compteur s’il vous plaît",
      "meterPhraseArabic": "شعل الكونتور عافاك",
      "landmarkTipFrench": "Sur l’avenue Allal El Fassi, quartier Daoudiate"
    },
    "privateTransferRecommendedWhen": "4+ passengers (petit taxis only hold 3), large suitcases, late-night trips, or deep resort pickups.",
    "categoryNotes": {
      "stays": "Full vehicle access on both ends makes door-to-door luggage transfers easy—use a private car or minivan if carrying 3+ big suitcases or travelling with 4+ guests.",
      "eats": "Going out for dinner after 20:00? Budget for the +50% legal night taxi rate (~50–80 MAD) and confirm your ride-app pickup pin on a lit main avenue.",
      "things-to-do": "Expect roughly 18–31 min door-to-door outside peak afternoon rush hour (17:30–19:30).",
      "shops": "If carrying bulky shopping bags, use a direct petit taxi or ride app rather than switching buses with parcels."
    }
  },
  {
    "id": "marrakech:sidi-youssef-ben-ali->mabrouka",
    "cityId": "marrakech",
    "fromNeighborhood": "Sidi Youssef Ben Ali",
    "toNeighborhood": "Mabrouka",
    "bidirectional": true,
    "estimatedDistanceKm": 9.4,
    "summary": "About 9.4 km between Sidi Youssef Ben Ali and Mabrouka (22–37 min by car). A metered beige petit taxi runs ~42–64 MAD by day (+50% after 20:00).",
    "options": [
      {
        "id": "mk-syba-mab-taxi",
        "mode": "petit-taxi",
        "label": "Beige Petit Taxi (Metered)",
        "recommended": true,
        "tag": "Best Overall",
        "price": {
          "currency": "MAD",
          "min": 42,
          "max": 64,
          "unit": "per-ride",
          "meterExpected": true,
          "priceNote": "Official meter estimate (~7 MAD min day, ~5–5.5 MAD/km). Parked drivers may quote higher flat rates—flag a moving cab and say \"Compteur, afak.\"",
          "nightSurchargeNote": "+50% legal night tariff after 20:00 (~65–95 MAD).",
          "nightSurchargePercent": 50,
          "nightMin": 65,
          "nightMax": 95,
          "fairPriceThresholdMad": 90
        },
        "durationMinutes": {
          "min": 22,
          "max": 37
        },
        "distanceKm": 9.4,
        "comfort": 4,
        "availability": "always",
        "maxPassengers": 3,
        "luggageFit": "cabin",
        "recommendedForGroups": false,
        "info": "Door-to-door boulevard ride between Sidi Youssef Ben Ali and Mabrouka. Max 3 passengers per petit taxi.",
        "pickupPoint": "Avenue Al Moussalla / Bab Aghmat",
        "dropoffPoint": "Hay Mabrouka / Route de Safi (near Sidi Ghanem)"
      },
      {
        "id": "mk-syba-mab-app",
        "mode": "ride-app",
        "label": "Ride-Hailing App (inDrive / Roby / Uber)",
        "recommended": false,
        "tag": "No Haggling",
        "price": {
          "currency": "MAD",
          "min": 45,
          "max": 85,
          "unit": "per-ride",
          "meterExpected": false,
          "priceNote": "inDrive (cash bid) usually sits near 45–65 MAD; Roby adds a ~15 MAD dispatch fee on top of metered taxis; Uber uses licensed cars at higher upfront fares.",
          "nightSurchargeNote": "Late-night demand pushes app fares to ~60–115 MAD.",
          "nightSurchargePercent": 30,
          "nightMin": 60,
          "nightMax": 115,
          "fairPriceThresholdMad": 105
        },
        "durationMinutes": {
          "min": 22,
          "max": 43
        },
        "distanceKm": 9.4,
        "comfort": 4,
        "availability": "frequent",
        "maxPassengers": 4,
        "luggageFit": "cabin",
        "recommendedForGroups": false,
        "operatorsOrApps": [
          "inDrive",
          "Roby",
          "Uber"
        ],
        "info": "Good way to avoid meter arguments. Move 1–2 blocks away from parked taxi stands when calling an inDrive driver.",
        "pickupPoint": "Avenue Al Moussalla / Bab Aghmat",
        "dropoffPoint": "Hay Mabrouka / Route de Safi (near Sidi Ghanem)"
      },
      {
        "id": "mk-syba-mab-bus",
        "mode": "city-bus",
        "label": "Marrakech Hafila City Bus (Transfer via Bab Doukkala or Arset El Bilk)",
        "tag": "Cheapest",
        "price": {
          "currency": "MAD",
          "fixed": 10,
          "unit": "per-person",
          "priceNote": "Requires 2 buses (~4–5 MAD each, cash/coins on board) switching at Bab Doukkala, Place 16 Novembre, or Arset El Bilk.",
          "nightSurchargeNote": "No reliable late-night service after ~22:00–23:00; switch to a taxi or ride app.",
          "nightSurchargePercent": 0,
          "nightMin": 10,
          "nightMax": 10
        },
        "durationMinutes": {
          "min": 52,
          "max": 82
        },
        "distanceKm": 10.8,
        "comfort": 2,
        "availability": "frequent",
        "maxPassengers": 40,
        "luggageFit": "hand-bag",
        "recommendedForGroups": false,
        "operatorsOrApps": [
          "Marrakech Hafila (Supratours / ONCF)"
        ],
        "info": "Take 6 or 7 toward central Marrakech, then switch to 15. Best for light bags only.",
        "pickupPoint": "Bab Aghmat / Marché SYBA",
        "dropoffPoint": "Attijari Sidi Ghanem / Route de Safi"
      },
      {
        "id": "mk-syba-mab-private",
        "mode": "private-transfer",
        "label": "Private Car / Minivan (Pre-Booked)",
        "tag": "With Luggage",
        "price": {
          "currency": "MAD",
          "min": 115,
          "max": 175,
          "unit": "per-car",
          "meterExpected": false,
          "priceNote": "Negotiated or pre-booked per car (covers 4–6 passengers and large suitcases). Especially practical when departing outer districts.",
          "nightSurchargeNote": "Slightly higher after 20:00 (~130–210 MAD).",
          "nightSurchargePercent": 15,
          "nightMin": 130,
          "nightMax": 210
        },
        "durationMinutes": {
          "min": 22,
          "max": 37
        },
        "distanceKm": 9.4,
        "comfort": 5,
        "availability": "book-ahead",
        "maxPassengers": 6,
        "luggageFit": "large-suitcases",
        "recommendedForGroups": true,
        "info": "Best choice for 4+ guests (petit taxis only hold 3), heavy suitcases, families, or guaranteed late-night return pickup.",
        "pickupPoint": "Avenue Al Moussalla / Bab Aghmat",
        "dropoffPoint": "Hay Mabrouka / Route de Safi (near Sidi Ghanem)"
      }
    ],
    "guides": [
      {
        "stepNumber": 1,
        "title": "Leave from Avenue Al Moussalla / Bab Aghmat",
        "description": "Step onto a main moving avenue near Avenue Al Moussalla / Bab Aghmat—avoid standing directly next to parked taxi ranks if calling a ride app.",
        "landmarkOrStop": "Avenue Al Moussalla / Bab Aghmat"
      },
      {
        "stepNumber": 2,
        "title": "Confirm the Meter Before Moving",
        "description": "Show the French/Darija driver card and say \"Compteur, afak\" (Meter, please). Expected daytime fare is ~42–64 MAD (+50% after 20:00)."
      },
      {
        "stepNumber": 3,
        "title": "Arrive at Hay Mabrouka / Route de Safi (near Sidi Ghanem)",
        "description": "Keep small coins and 20 MAD notes ready—drivers often claim they cannot break 100 or 200 MAD bills.",
        "landmarkOrStop": "Hay Mabrouka / Route de Safi (near Sidi Ghanem)"
      }
    ],
    "advices": [
      {
        "id": "mk-syba-mab-meter",
        "type": "scam-alert",
        "title": "Skip Meter-Refusing Parked Taxis",
        "message": "If a parked driver refuses the meter and demands over 90 MAD by day (140 MAD at night), step out and hail the next moving beige cab or use Roby/inDrive."
      },
      {
        "id": "mk-syba-mab-night",
        "type": "night",
        "title": "Legal +50% Night Tariff After 20:00",
        "message": "Marrakech petit taxis switch to Tariff 2 (+50%) between 20:00 and 06:00, bringing this trip to roughly 65–95 MAD. Carry small bills for easy payment."
      },
      {
        "id": "mk-syba-mab-mabrouka-confusion",
        "title": "Do Not Confuse Hay Mabrouka with Riad Mabrouka",
        "message": "Hay Mabrouka sits on Route de Safi near Sidi Ghanem in northwest Marrakech—it is completely separate from Riad Mabrouka inside the Medina.",
        "type": "warning"
      }
    ],
    "taxiFareCheck": {
      "dayFairMinMad": 42,
      "dayFairMaxMad": 64,
      "nightFairMinMad": 65,
      "nightFairMaxMad": 95,
      "overchargeDayMad": 90,
      "overchargeNightMad": 140,
      "note": "Beige petit taxis must use the meter within Marrakech city limits (+50% Tariff 2 after 20:00)."
    },
    "driverCard": {
      "destinationFrench": "Hay Mabrouka (Route de Safi / près Sidi Ghanem)",
      "destinationArabic": "حي مبروكة (طريق آسفي / قرب سيدي غانم)",
      "destinationPhonetic": "Hay Mabrouka",
      "nearestGateFrench": "Route de Safi / Attijari Sidi Ghanem",
      "nearestGateArabic": "طريق آسفي / التجاري سيدي غانم",
      "meterPhraseFrench": "Le compteur s’il vous plaît",
      "meterPhraseArabic": "شعل الكونتور عافاك",
      "landmarkTipFrench": "Hay Mabrouka (Route de Safi), PAS le Riad Mabrouka en Médina"
    },
    "privateTransferRecommendedWhen": "4+ passengers (petit taxis only hold 3), large suitcases, late-night trips, or deep resort pickups.",
    "categoryNotes": {
      "stays": "Full vehicle access on both ends makes door-to-door luggage transfers easy—use a private car or minivan if carrying 3+ big suitcases or travelling with 4+ guests.",
      "eats": "Going out for dinner after 20:00? Budget for the +50% legal night taxi rate (~65–95 MAD) and confirm your ride-app pickup pin on a lit main avenue.",
      "things-to-do": "Expect roughly 22–37 min door-to-door outside peak afternoon rush hour (17:30–19:30).",
      "shops": "If carrying bulky shopping bags, use a direct petit taxi or ride app rather than switching buses with parcels."
    }
  },
  {
    "id": "marrakech:sidi-youssef-ben-ali->massira-1-3",
    "cityId": "marrakech",
    "fromNeighborhood": "Sidi Youssef Ben Ali",
    "toNeighborhood": "Massira (1-3)",
    "bidirectional": true,
    "estimatedDistanceKm": 10.2,
    "summary": "About 10.2 km between Sidi Youssef Ben Ali and Massira (1-3) (23–40 min by car). A metered beige petit taxi runs ~44–70 MAD by day (+50% after 20:00). Direct Marrakech Hafila buses (Lines 6, 9) cost 4–5 MAD.",
    "options": [
      {
        "id": "mk-syba-mas-taxi",
        "mode": "petit-taxi",
        "label": "Beige Petit Taxi (Metered)",
        "recommended": true,
        "tag": "Best Overall",
        "price": {
          "currency": "MAD",
          "min": 44,
          "max": 70,
          "unit": "per-ride",
          "meterExpected": true,
          "priceNote": "Official meter estimate (~7 MAD min day, ~5–5.5 MAD/km). Parked drivers may quote higher flat rates—flag a moving cab and say \"Compteur, afak.\"",
          "nightSurchargeNote": "+50% legal night tariff after 20:00 (~65–105 MAD).",
          "nightSurchargePercent": 50,
          "nightMin": 65,
          "nightMax": 105,
          "fairPriceThresholdMad": 100
        },
        "durationMinutes": {
          "min": 23,
          "max": 40
        },
        "distanceKm": 10.2,
        "comfort": 4,
        "availability": "always",
        "maxPassengers": 3,
        "luggageFit": "cabin",
        "recommendedForGroups": false,
        "info": "Door-to-door boulevard ride between Sidi Youssef Ben Ali and Massira (1-3). Max 3 passengers per petit taxi.",
        "pickupPoint": "Avenue Al Moussalla / Bab Aghmat",
        "dropoffPoint": "Massira 1 / Massira 3 / Rond-point Doha"
      },
      {
        "id": "mk-syba-mas-app",
        "mode": "ride-app",
        "label": "Ride-Hailing App (inDrive / Roby / Uber)",
        "recommended": false,
        "tag": "No Haggling",
        "price": {
          "currency": "MAD",
          "min": 50,
          "max": 95,
          "unit": "per-ride",
          "meterExpected": false,
          "priceNote": "inDrive (cash bid) usually sits near 50–73 MAD; Roby adds a ~15 MAD dispatch fee on top of metered taxis; Uber uses licensed cars at higher upfront fares.",
          "nightSurchargeNote": "Late-night demand pushes app fares to ~65–130 MAD.",
          "nightSurchargePercent": 30,
          "nightMin": 65,
          "nightMax": 130,
          "fairPriceThresholdMad": 120
        },
        "durationMinutes": {
          "min": 23,
          "max": 46
        },
        "distanceKm": 10.2,
        "comfort": 4,
        "availability": "frequent",
        "maxPassengers": 4,
        "luggageFit": "cabin",
        "recommendedForGroups": false,
        "operatorsOrApps": [
          "inDrive",
          "Roby",
          "Uber"
        ],
        "info": "Good way to avoid meter arguments. Move 1–2 blocks away from parked taxi stands when calling an inDrive driver.",
        "pickupPoint": "Avenue Al Moussalla / Bab Aghmat",
        "dropoffPoint": "Massira 1 / Massira 3 / Rond-point Doha"
      },
      {
        "id": "mk-syba-mas-bus",
        "mode": "city-bus",
        "label": "Marrakech Hafila City Bus (Lines 6, 9)",
        "tag": "Cheapest",
        "price": {
          "currency": "MAD",
          "fixed": 5,
          "unit": "per-person",
          "priceNote": "4–5 MAD paid in cash/coins on board (Marrakech Hafila, formerly ALSA).",
          "nightSurchargeNote": "No reliable late-night service after ~22:00–23:00; switch to a taxi or ride app.",
          "nightSurchargePercent": 0,
          "nightMin": 5,
          "nightMax": 5
        },
        "durationMinutes": {
          "min": 39,
          "max": 59
        },
        "distanceKm": 11.7,
        "comfort": 2,
        "availability": "frequent",
        "maxPassengers": 40,
        "luggageFit": "hand-bag",
        "recommendedForGroups": false,
        "operatorsOrApps": [
          "Marrakech Hafila (Supratours / ONCF)"
        ],
        "info": "Direct urban bus option between Bab Aghmat / Marché SYBA and Rond-point Doha / Massira 3. Stops are not announced aloud—watch live GPS.",
        "pickupPoint": "Bab Aghmat / Marché SYBA",
        "dropoffPoint": "Rond-point Doha / Massira 3"
      },
      {
        "id": "mk-syba-mas-private",
        "mode": "private-transfer",
        "label": "Private Car / Minivan (Pre-Booked)",
        "tag": "With Luggage",
        "price": {
          "currency": "MAD",
          "min": 125,
          "max": 185,
          "unit": "per-car",
          "meterExpected": false,
          "priceNote": "Negotiated or pre-booked per car (covers 4–6 passengers and large suitcases). Especially practical when departing outer districts.",
          "nightSurchargeNote": "Slightly higher after 20:00 (~145–220 MAD).",
          "nightSurchargePercent": 15,
          "nightMin": 145,
          "nightMax": 220
        },
        "durationMinutes": {
          "min": 23,
          "max": 40
        },
        "distanceKm": 10.2,
        "comfort": 5,
        "availability": "book-ahead",
        "maxPassengers": 6,
        "luggageFit": "large-suitcases",
        "recommendedForGroups": true,
        "info": "Best choice for 4+ guests (petit taxis only hold 3), heavy suitcases, families, or guaranteed late-night return pickup.",
        "pickupPoint": "Avenue Al Moussalla / Bab Aghmat",
        "dropoffPoint": "Massira 1 / Massira 3 / Rond-point Doha"
      }
    ],
    "guides": [
      {
        "stepNumber": 1,
        "title": "Leave from Avenue Al Moussalla / Bab Aghmat",
        "description": "Step onto a main moving avenue near Avenue Al Moussalla / Bab Aghmat—avoid standing directly next to parked taxi ranks if calling a ride app.",
        "landmarkOrStop": "Avenue Al Moussalla / Bab Aghmat"
      },
      {
        "stepNumber": 2,
        "title": "Confirm the Meter Before Moving",
        "description": "Show the French/Darija driver card and say \"Compteur, afak\" (Meter, please). Expected daytime fare is ~44–70 MAD (+50% after 20:00)."
      },
      {
        "stepNumber": 3,
        "title": "Arrive at Massira 1 / Massira 3 / Rond-point Doha",
        "description": "Keep small coins and 20 MAD notes ready—drivers often claim they cannot break 100 or 200 MAD bills.",
        "landmarkOrStop": "Massira 1 / Massira 3 / Rond-point Doha"
      }
    ],
    "advices": [
      {
        "id": "mk-syba-mas-meter",
        "type": "scam-alert",
        "title": "Skip Meter-Refusing Parked Taxis",
        "message": "If a parked driver refuses the meter and demands over 100 MAD by day (150 MAD at night), step out and hail the next moving beige cab or use Roby/inDrive."
      },
      {
        "id": "mk-syba-mas-night",
        "type": "night",
        "title": "Legal +50% Night Tariff After 20:00",
        "message": "Marrakech petit taxis switch to Tariff 2 (+50%) between 20:00 and 06:00, bringing this trip to roughly 65–105 MAD. Carry small bills for easy payment."
      }
    ],
    "taxiFareCheck": {
      "dayFairMinMad": 44,
      "dayFairMaxMad": 70,
      "nightFairMinMad": 65,
      "nightFairMaxMad": 105,
      "overchargeDayMad": 100,
      "overchargeNightMad": 150,
      "note": "Beige petit taxis must use the meter within Marrakech city limits (+50% Tariff 2 after 20:00)."
    },
    "driverCard": {
      "destinationFrench": "Al Massira 1-3 (Rond-point Doha)",
      "destinationArabic": "المسيرة 1-3 (مدارة الضحى)",
      "destinationPhonetic": "Al Massira",
      "nearestGateFrench": "Massira 1 / Massira 3 / Rond-point Doha",
      "nearestGateArabic": "المسيرة 1 / المسيرة 3 / مدارة الضحى",
      "meterPhraseFrench": "Le compteur s’il vous plaît",
      "meterPhraseArabic": "شعل الكونتور عافاك",
      "landmarkTipFrench": "Préciser Massira 1, 2 ou 3 selon votre adresse"
    },
    "privateTransferRecommendedWhen": "4+ passengers (petit taxis only hold 3), large suitcases, late-night trips, or deep resort pickups.",
    "categoryNotes": {
      "stays": "Full vehicle access on both ends makes door-to-door luggage transfers easy—use a private car or minivan if carrying 3+ big suitcases or travelling with 4+ guests.",
      "eats": "Going out for dinner after 20:00? Budget for the +50% legal night taxi rate (~65–105 MAD) and confirm your ride-app pickup pin on a lit main avenue.",
      "things-to-do": "Expect roughly 23–40 min door-to-door outside peak afternoon rush hour (17:30–19:30).",
      "shops": "Shoppers heading light can use Marrakech Hafila Lines 6, 9 for 4–5 MAD, or grab a beige taxi back with bags."
    }
  },
  {
    "id": "marrakech:sidi-youssef-ben-ali->hay-hassani",
    "cityId": "marrakech",
    "fromNeighborhood": "Sidi Youssef Ben Ali",
    "toNeighborhood": "Hay Hassani",
    "bidirectional": true,
    "estimatedDistanceKm": 8.5,
    "summary": "About 8.5 km between Sidi Youssef Ben Ali and Hay Hassani (20–34 min by car). A metered beige petit taxi runs ~38–60 MAD by day (+50% after 20:00). Direct Marrakech Hafila bus (Line 20) costs 4–5 MAD.",
    "options": [
      {
        "id": "mk-syba-hh-taxi",
        "mode": "petit-taxi",
        "label": "Beige Petit Taxi (Metered)",
        "recommended": true,
        "tag": "Best Overall",
        "price": {
          "currency": "MAD",
          "min": 38,
          "max": 60,
          "unit": "per-ride",
          "meterExpected": true,
          "priceNote": "Official meter estimate (~7 MAD min day, ~5–5.5 MAD/km). Parked drivers may quote higher flat rates—flag a moving cab and say \"Compteur, afak.\"",
          "nightSurchargeNote": "+50% legal night tariff after 20:00 (~55–90 MAD).",
          "nightSurchargePercent": 50,
          "nightMin": 55,
          "nightMax": 90,
          "fairPriceThresholdMad": 85
        },
        "durationMinutes": {
          "min": 20,
          "max": 34
        },
        "distanceKm": 8.5,
        "comfort": 4,
        "availability": "always",
        "maxPassengers": 3,
        "luggageFit": "cabin",
        "recommendedForGroups": false,
        "info": "Door-to-door boulevard ride between Sidi Youssef Ben Ali and Hay Hassani. Max 3 passengers per petit taxi.",
        "pickupPoint": "Avenue Al Moussalla / Bab Aghmat",
        "dropoffPoint": "Pharmacie Hay Hassani / Avenue d’Essaouira"
      },
      {
        "id": "mk-syba-hh-app",
        "mode": "ride-app",
        "label": "Ride-Hailing App (inDrive / Roby / Uber)",
        "recommended": false,
        "tag": "No Haggling",
        "price": {
          "currency": "MAD",
          "min": 40,
          "max": 80,
          "unit": "per-ride",
          "meterExpected": false,
          "priceNote": "inDrive (cash bid) usually sits near 40–60 MAD; Roby adds a ~15 MAD dispatch fee on top of metered taxis; Uber uses licensed cars at higher upfront fares.",
          "nightSurchargeNote": "Late-night demand pushes app fares to ~50–110 MAD.",
          "nightSurchargePercent": 30,
          "nightMin": 50,
          "nightMax": 110,
          "fairPriceThresholdMad": 100
        },
        "durationMinutes": {
          "min": 20,
          "max": 40
        },
        "distanceKm": 8.5,
        "comfort": 4,
        "availability": "frequent",
        "maxPassengers": 4,
        "luggageFit": "cabin",
        "recommendedForGroups": false,
        "operatorsOrApps": [
          "inDrive",
          "Roby",
          "Uber"
        ],
        "info": "Good way to avoid meter arguments. Move 1–2 blocks away from parked taxi stands when calling an inDrive driver.",
        "pickupPoint": "Avenue Al Moussalla / Bab Aghmat",
        "dropoffPoint": "Pharmacie Hay Hassani / Avenue d’Essaouira"
      },
      {
        "id": "mk-syba-hh-bus",
        "mode": "city-bus",
        "label": "Marrakech Hafila City Bus (Line 20)",
        "tag": "Cheapest",
        "price": {
          "currency": "MAD",
          "fixed": 5,
          "unit": "per-person",
          "priceNote": "4–5 MAD paid in cash/coins on board (Marrakech Hafila, formerly ALSA).",
          "nightSurchargeNote": "No reliable late-night service after ~22:00–23:00; switch to a taxi or ride app.",
          "nightSurchargePercent": 0,
          "nightMin": 5,
          "nightMax": 5
        },
        "durationMinutes": {
          "min": 32,
          "max": 52
        },
        "distanceKm": 9.8,
        "comfort": 2,
        "availability": "frequent",
        "maxPassengers": 40,
        "luggageFit": "hand-bag",
        "recommendedForGroups": false,
        "operatorsOrApps": [
          "Marrakech Hafila (Supratours / ONCF)"
        ],
        "info": "Direct urban bus option between Bab Aghmat / Marché SYBA and Hay Hassani / Avenue d’Essaouira. Stops are not announced aloud—watch live GPS.",
        "pickupPoint": "Bab Aghmat / Marché SYBA",
        "dropoffPoint": "Hay Hassani / Avenue d’Essaouira"
      },
      {
        "id": "mk-syba-hh-private",
        "mode": "private-transfer",
        "label": "Private Car / Minivan (Pre-Booked)",
        "tag": "With Luggage",
        "price": {
          "currency": "MAD",
          "min": 110,
          "max": 170,
          "unit": "per-car",
          "meterExpected": false,
          "priceNote": "Negotiated or pre-booked per car (covers 4–6 passengers and large suitcases). Especially practical when departing outer districts.",
          "nightSurchargeNote": "Slightly higher after 20:00 (~125–205 MAD).",
          "nightSurchargePercent": 15,
          "nightMin": 125,
          "nightMax": 205
        },
        "durationMinutes": {
          "min": 20,
          "max": 34
        },
        "distanceKm": 8.5,
        "comfort": 5,
        "availability": "book-ahead",
        "maxPassengers": 6,
        "luggageFit": "large-suitcases",
        "recommendedForGroups": true,
        "info": "Best choice for 4+ guests (petit taxis only hold 3), heavy suitcases, families, or guaranteed late-night return pickup.",
        "pickupPoint": "Avenue Al Moussalla / Bab Aghmat",
        "dropoffPoint": "Pharmacie Hay Hassani / Avenue d’Essaouira"
      }
    ],
    "guides": [
      {
        "stepNumber": 1,
        "title": "Leave from Avenue Al Moussalla / Bab Aghmat",
        "description": "Step onto a main moving avenue near Avenue Al Moussalla / Bab Aghmat—avoid standing directly next to parked taxi ranks if calling a ride app.",
        "landmarkOrStop": "Avenue Al Moussalla / Bab Aghmat"
      },
      {
        "stepNumber": 2,
        "title": "Confirm the Meter Before Moving",
        "description": "Show the French/Darija driver card and say \"Compteur, afak\" (Meter, please). Expected daytime fare is ~38–60 MAD (+50% after 20:00)."
      },
      {
        "stepNumber": 3,
        "title": "Arrive at Pharmacie Hay Hassani / Avenue d’Essaouira",
        "description": "Keep small coins and 20 MAD notes ready—drivers often claim they cannot break 100 or 200 MAD bills.",
        "landmarkOrStop": "Pharmacie Hay Hassani / Avenue d’Essaouira"
      }
    ],
    "advices": [
      {
        "id": "mk-syba-hh-meter",
        "type": "scam-alert",
        "title": "Skip Meter-Refusing Parked Taxis",
        "message": "If a parked driver refuses the meter and demands over 85 MAD by day (130 MAD at night), step out and hail the next moving beige cab or use Roby/inDrive."
      },
      {
        "id": "mk-syba-hh-night",
        "type": "night",
        "title": "Legal +50% Night Tariff After 20:00",
        "message": "Marrakech petit taxis switch to Tariff 2 (+50%) between 20:00 and 06:00, bringing this trip to roughly 55–90 MAD. Carry small bills for easy payment."
      },
      {
        "id": "mk-syba-hh-hay-hassani-confusion",
        "title": "Check City Pin: Marrakech Hay Hassani",
        "message": "Confirm your map pin is inside Marrakech (next to Massira 1 on Avenue d’Essaouira) and not Casablanca’s Hay Hassani.",
        "type": "warning"
      }
    ],
    "taxiFareCheck": {
      "dayFairMinMad": 38,
      "dayFairMaxMad": 60,
      "nightFairMinMad": 55,
      "nightFairMaxMad": 90,
      "overchargeDayMad": 85,
      "overchargeNightMad": 130,
      "note": "Beige petit taxis must use the meter within Marrakech city limits (+50% Tariff 2 after 20:00)."
    },
    "driverCard": {
      "destinationFrench": "Hay Hassani Marrakech (Av. d’Essaouira)",
      "destinationArabic": "الحي الحسني مراكش (شارع الصويرة)",
      "destinationPhonetic": "Hay Hassani",
      "nearestGateFrench": "Pharmacie Hay Hassani / Av. d’Essaouira",
      "nearestGateArabic": "صيدلية الحي الحسني / شارع الصويرة",
      "meterPhraseFrench": "Le compteur s’il vous plaît",
      "meterPhraseArabic": "شعل الكونتور عافاك",
      "landmarkTipFrench": "À côté de Massira 1, sur la route d’Essaouira"
    },
    "privateTransferRecommendedWhen": "4+ passengers (petit taxis only hold 3), large suitcases, late-night trips, or deep resort pickups.",
    "categoryNotes": {
      "stays": "Full vehicle access on both ends makes door-to-door luggage transfers easy—use a private car or minivan if carrying 3+ big suitcases or travelling with 4+ guests.",
      "eats": "Going out for dinner after 20:00? Budget for the +50% legal night taxi rate (~55–90 MAD) and confirm your ride-app pickup pin on a lit main avenue.",
      "things-to-do": "Expect roughly 20–34 min door-to-door outside peak afternoon rush hour (17:30–19:30).",
      "shops": "Shoppers heading light can use Marrakech Hafila Line 20 for 4–5 MAD, or grab a beige taxi back with bags."
    }
  },
  {
    "id": "marrakech:sidi-youssef-ben-ali->mhamid",
    "cityId": "marrakech",
    "fromNeighborhood": "Sidi Youssef Ben Ali",
    "toNeighborhood": "M’hamid",
    "bidirectional": true,
    "estimatedDistanceKm": 8.6,
    "summary": "About 8.6 km between Sidi Youssef Ben Ali and M’hamid (20–34 min by car). A metered beige petit taxi runs ~38–60 MAD by day (+50% after 20:00). Direct Marrakech Hafila bus (Line 20) costs 4–5 MAD.",
    "options": [
      {
        "id": "mk-syba-mh-taxi",
        "mode": "petit-taxi",
        "label": "Beige Petit Taxi (Metered)",
        "recommended": true,
        "tag": "Best Overall",
        "price": {
          "currency": "MAD",
          "min": 38,
          "max": 60,
          "unit": "per-ride",
          "meterExpected": true,
          "priceNote": "Official meter estimate (~7 MAD min day, ~5–5.5 MAD/km). Parked drivers may quote higher flat rates—flag a moving cab and say \"Compteur, afak.\"",
          "nightSurchargeNote": "+50% legal night tariff after 20:00 (~55–90 MAD).",
          "nightSurchargePercent": 50,
          "nightMin": 55,
          "nightMax": 90,
          "fairPriceThresholdMad": 85
        },
        "durationMinutes": {
          "min": 20,
          "max": 34
        },
        "distanceKm": 8.6,
        "comfort": 4,
        "availability": "always",
        "maxPassengers": 3,
        "luggageFit": "cabin",
        "recommendedForGroups": false,
        "info": "Door-to-door boulevard ride between Sidi Youssef Ben Ali and M’hamid. Max 3 passengers per petit taxi.",
        "pickupPoint": "Avenue Al Moussalla / Bab Aghmat",
        "dropoffPoint": "Qouas / M’hamid 3 (Maatallah) / M’hamid 9"
      },
      {
        "id": "mk-syba-mh-app",
        "mode": "ride-app",
        "label": "Ride-Hailing App (inDrive / Roby / Uber)",
        "recommended": false,
        "tag": "No Haggling",
        "price": {
          "currency": "MAD",
          "min": 40,
          "max": 80,
          "unit": "per-ride",
          "meterExpected": false,
          "priceNote": "inDrive (cash bid) usually sits near 40–60 MAD; Roby adds a ~15 MAD dispatch fee on top of metered taxis; Uber uses licensed cars at higher upfront fares.",
          "nightSurchargeNote": "Late-night demand pushes app fares to ~50–110 MAD.",
          "nightSurchargePercent": 30,
          "nightMin": 50,
          "nightMax": 110,
          "fairPriceThresholdMad": 100
        },
        "durationMinutes": {
          "min": 20,
          "max": 40
        },
        "distanceKm": 8.6,
        "comfort": 4,
        "availability": "frequent",
        "maxPassengers": 4,
        "luggageFit": "cabin",
        "recommendedForGroups": false,
        "operatorsOrApps": [
          "inDrive",
          "Roby",
          "Uber"
        ],
        "info": "Good way to avoid meter arguments. Move 1–2 blocks away from parked taxi stands when calling an inDrive driver.",
        "pickupPoint": "Avenue Al Moussalla / Bab Aghmat",
        "dropoffPoint": "Qouas / M’hamid 3 (Maatallah) / M’hamid 9"
      },
      {
        "id": "mk-syba-mh-bus",
        "mode": "city-bus",
        "label": "Marrakech Hafila City Bus (Line 20)",
        "tag": "Cheapest",
        "price": {
          "currency": "MAD",
          "fixed": 5,
          "unit": "per-person",
          "priceNote": "4–5 MAD paid in cash/coins on board (Marrakech Hafila, formerly ALSA).",
          "nightSurchargeNote": "No reliable late-night service after ~22:00–23:00; switch to a taxi or ride app.",
          "nightSurchargePercent": 0,
          "nightMin": 5,
          "nightMax": 5
        },
        "durationMinutes": {
          "min": 33,
          "max": 53
        },
        "distanceKm": 9.9,
        "comfort": 2,
        "availability": "frequent",
        "maxPassengers": 40,
        "luggageFit": "hand-bag",
        "recommendedForGroups": false,
        "operatorsOrApps": [
          "Marrakech Hafila (Supratours / ONCF)"
        ],
        "info": "Direct urban bus option between Bab Aghmat / Marché SYBA and Qouas / M’hamid 3 / M’hamid 9. Stops are not announced aloud—watch live GPS.",
        "pickupPoint": "Bab Aghmat / Marché SYBA",
        "dropoffPoint": "Qouas / M’hamid 3 / M’hamid 9"
      },
      {
        "id": "mk-syba-mh-private",
        "mode": "private-transfer",
        "label": "Private Car / Minivan (Pre-Booked)",
        "tag": "With Luggage",
        "price": {
          "currency": "MAD",
          "min": 110,
          "max": 170,
          "unit": "per-car",
          "meterExpected": false,
          "priceNote": "Negotiated or pre-booked per car (covers 4–6 passengers and large suitcases). Especially practical when departing outer districts.",
          "nightSurchargeNote": "Slightly higher after 20:00 (~125–205 MAD).",
          "nightSurchargePercent": 15,
          "nightMin": 125,
          "nightMax": 205
        },
        "durationMinutes": {
          "min": 20,
          "max": 34
        },
        "distanceKm": 8.6,
        "comfort": 5,
        "availability": "book-ahead",
        "maxPassengers": 6,
        "luggageFit": "large-suitcases",
        "recommendedForGroups": true,
        "info": "Best choice for 4+ guests (petit taxis only hold 3), heavy suitcases, families, or guaranteed late-night return pickup.",
        "pickupPoint": "Avenue Al Moussalla / Bab Aghmat",
        "dropoffPoint": "Qouas / M’hamid 3 (Maatallah) / M’hamid 9"
      }
    ],
    "guides": [
      {
        "stepNumber": 1,
        "title": "Leave from Avenue Al Moussalla / Bab Aghmat",
        "description": "Step onto a main moving avenue near Avenue Al Moussalla / Bab Aghmat—avoid standing directly next to parked taxi ranks if calling a ride app.",
        "landmarkOrStop": "Avenue Al Moussalla / Bab Aghmat"
      },
      {
        "stepNumber": 2,
        "title": "Confirm the Meter Before Moving",
        "description": "Show the French/Darija driver card and say \"Compteur, afak\" (Meter, please). Expected daytime fare is ~38–60 MAD (+50% after 20:00)."
      },
      {
        "stepNumber": 3,
        "title": "Arrive at Qouas / M’hamid 3 (Maatallah) / M’hamid 9",
        "description": "Keep small coins and 20 MAD notes ready—drivers often claim they cannot break 100 or 200 MAD bills.",
        "landmarkOrStop": "Qouas / M’hamid 3 (Maatallah) / M’hamid 9"
      }
    ],
    "advices": [
      {
        "id": "mk-syba-mh-meter",
        "type": "scam-alert",
        "title": "Skip Meter-Refusing Parked Taxis",
        "message": "If a parked driver refuses the meter and demands over 85 MAD by day (130 MAD at night), step out and hail the next moving beige cab or use Roby/inDrive."
      },
      {
        "id": "mk-syba-mh-night",
        "type": "night",
        "title": "Legal +50% Night Tariff After 20:00",
        "message": "Marrakech petit taxis switch to Tariff 2 (+50%) between 20:00 and 06:00, bringing this trip to roughly 55–90 MAD. Carry small bills for easy payment."
      },
      {
        "id": "mk-syba-mh-mhamid-confusion",
        "title": "Urban M’hamid vs Desert Village",
        "message": "This is Marrakech’s residential M’hamid district south of Menara Airport—not M’hamid El Ghizlane, the Sahara village ~448 km away.",
        "type": "warning"
      }
    ],
    "taxiFareCheck": {
      "dayFairMinMad": 38,
      "dayFairMaxMad": 60,
      "nightFairMinMad": 55,
      "nightFairMaxMad": 90,
      "overchargeDayMad": 85,
      "overchargeNightMad": 130,
      "note": "Beige petit taxis must use the meter within Marrakech city limits (+50% Tariff 2 after 20:00)."
    },
    "driverCard": {
      "destinationFrench": "M’hamid (Qouas / M’hamid 3–9)",
      "destinationArabic": "المحاميد (قواس / المحاميد 3-9)",
      "destinationPhonetic": "El M’hamid",
      "nearestGateFrench": "Qouas / M’hamid 3 (Maatallah)",
      "nearestGateArabic": "قواس / المحاميد 3 (معطى الله)",
      "meterPhraseFrench": "Le compteur s’il vous plaît",
      "meterPhraseArabic": "شعل الكونتور عافاك",
      "landmarkTipFrench": "Quartier urbain après l’aéroport—préciser le numéro (ex. M’hamid 9)"
    },
    "privateTransferRecommendedWhen": "4+ passengers (petit taxis only hold 3), large suitcases, late-night trips, or deep resort pickups.",
    "categoryNotes": {
      "stays": "Full vehicle access on both ends makes door-to-door luggage transfers easy—use a private car or minivan if carrying 3+ big suitcases or travelling with 4+ guests.",
      "eats": "Going out for dinner after 20:00? Budget for the +50% legal night taxi rate (~55–90 MAD) and confirm your ride-app pickup pin on a lit main avenue.",
      "things-to-do": "Expect roughly 20–34 min door-to-door outside peak afternoon rush hour (17:30–19:30).",
      "shops": "Shoppers heading light can use Marrakech Hafila Line 20 for 4–5 MAD, or grab a beige taxi back with bags."
    }
  },
  {
    "id": "marrakech:sidi-youssef-ben-ali->socoma",
    "cityId": "marrakech",
    "fromNeighborhood": "Sidi Youssef Ben Ali",
    "toNeighborhood": "Socoma",
    "bidirectional": true,
    "estimatedDistanceKm": 9.2,
    "summary": "About 9.2 km between Sidi Youssef Ben Ali and Socoma (21–36 min by car). A metered beige petit taxi runs ~40–64 MAD by day (+50% after 20:00).",
    "options": [
      {
        "id": "mk-syba-soc-taxi",
        "mode": "petit-taxi",
        "label": "Beige Petit Taxi (Metered)",
        "recommended": true,
        "tag": "Best Overall",
        "price": {
          "currency": "MAD",
          "min": 40,
          "max": 64,
          "unit": "per-ride",
          "meterExpected": true,
          "priceNote": "Official meter estimate (~7 MAD min day, ~5–5.5 MAD/km). Parked drivers may quote higher flat rates—flag a moving cab and say \"Compteur, afak.\"",
          "nightSurchargeNote": "+50% legal night tariff after 20:00 (~60–95 MAD).",
          "nightSurchargePercent": 50,
          "nightMin": 60,
          "nightMax": 95,
          "fairPriceThresholdMad": 90
        },
        "durationMinutes": {
          "min": 21,
          "max": 36
        },
        "distanceKm": 9.2,
        "comfort": 4,
        "availability": "always",
        "maxPassengers": 3,
        "luggageFit": "cabin",
        "recommendedForGroups": false,
        "info": "Door-to-door boulevard ride between Sidi Youssef Ben Ali and Socoma. Max 3 passengers per petit taxi.",
        "pickupPoint": "Avenue Al Moussalla / Bab Aghmat",
        "dropoffPoint": "Mosquée Socoma / Terminus Socoma"
      },
      {
        "id": "mk-syba-soc-app",
        "mode": "ride-app",
        "label": "Ride-Hailing App (inDrive / Roby / Uber)",
        "recommended": false,
        "tag": "No Haggling",
        "price": {
          "currency": "MAD",
          "min": 45,
          "max": 85,
          "unit": "per-ride",
          "meterExpected": false,
          "priceNote": "inDrive (cash bid) usually sits near 45–65 MAD; Roby adds a ~15 MAD dispatch fee on top of metered taxis; Uber uses licensed cars at higher upfront fares.",
          "nightSurchargeNote": "Late-night demand pushes app fares to ~60–115 MAD.",
          "nightSurchargePercent": 30,
          "nightMin": 60,
          "nightMax": 115,
          "fairPriceThresholdMad": 105
        },
        "durationMinutes": {
          "min": 21,
          "max": 42
        },
        "distanceKm": 9.2,
        "comfort": 4,
        "availability": "frequent",
        "maxPassengers": 4,
        "luggageFit": "cabin",
        "recommendedForGroups": false,
        "operatorsOrApps": [
          "inDrive",
          "Roby",
          "Uber"
        ],
        "info": "Good way to avoid meter arguments. Move 1–2 blocks away from parked taxi stands when calling an inDrive driver.",
        "pickupPoint": "Avenue Al Moussalla / Bab Aghmat",
        "dropoffPoint": "Mosquée Socoma / Terminus Socoma"
      },
      {
        "id": "mk-syba-soc-bus",
        "mode": "city-bus",
        "label": "Marrakech Hafila City Bus (Transfer via Bab Doukkala or Arset El Bilk)",
        "tag": "Cheapest",
        "price": {
          "currency": "MAD",
          "fixed": 10,
          "unit": "per-person",
          "priceNote": "Requires 2 buses (~4–5 MAD each, cash/coins on board) switching at Bab Doukkala, Place 16 Novembre, or Arset El Bilk.",
          "nightSurchargeNote": "No reliable late-night service after ~22:00–23:00; switch to a taxi or ride app.",
          "nightSurchargePercent": 0,
          "nightMin": 10,
          "nightMax": 10
        },
        "durationMinutes": {
          "min": 51,
          "max": 81
        },
        "distanceKm": 10.6,
        "comfort": 2,
        "availability": "frequent",
        "maxPassengers": 40,
        "luggageFit": "hand-bag",
        "recommendedForGroups": false,
        "operatorsOrApps": [
          "Marrakech Hafila (Supratours / ONCF)"
        ],
        "info": "Take 6 or 7 toward central Marrakech, then switch to 66. Best for light bags only.",
        "pickupPoint": "Bab Aghmat / Marché SYBA",
        "dropoffPoint": "Terminus Socoma / Mosquée Socoma"
      },
      {
        "id": "mk-syba-soc-private",
        "mode": "private-transfer",
        "label": "Private Car / Minivan (Pre-Booked)",
        "tag": "With Luggage",
        "price": {
          "currency": "MAD",
          "min": 115,
          "max": 175,
          "unit": "per-car",
          "meterExpected": false,
          "priceNote": "Negotiated or pre-booked per car (covers 4–6 passengers and large suitcases). Especially practical when departing outer districts.",
          "nightSurchargeNote": "Slightly higher after 20:00 (~130–210 MAD).",
          "nightSurchargePercent": 15,
          "nightMin": 130,
          "nightMax": 210
        },
        "durationMinutes": {
          "min": 21,
          "max": 36
        },
        "distanceKm": 9.2,
        "comfort": 5,
        "availability": "book-ahead",
        "maxPassengers": 6,
        "luggageFit": "large-suitcases",
        "recommendedForGroups": true,
        "info": "Best choice for 4+ guests (petit taxis only hold 3), heavy suitcases, families, or guaranteed late-night return pickup.",
        "pickupPoint": "Avenue Al Moussalla / Bab Aghmat",
        "dropoffPoint": "Mosquée Socoma / Terminus Socoma"
      }
    ],
    "guides": [
      {
        "stepNumber": 1,
        "title": "Leave from Avenue Al Moussalla / Bab Aghmat",
        "description": "Step onto a main moving avenue near Avenue Al Moussalla / Bab Aghmat—avoid standing directly next to parked taxi ranks if calling a ride app.",
        "landmarkOrStop": "Avenue Al Moussalla / Bab Aghmat"
      },
      {
        "stepNumber": 2,
        "title": "Confirm the Meter Before Moving",
        "description": "Show the French/Darija driver card and say \"Compteur, afak\" (Meter, please). Expected daytime fare is ~40–64 MAD (+50% after 20:00)."
      },
      {
        "stepNumber": 3,
        "title": "Arrive at Mosquée Socoma / Terminus Socoma",
        "description": "Keep small coins and 20 MAD notes ready—drivers often claim they cannot break 100 or 200 MAD bills.",
        "landmarkOrStop": "Mosquée Socoma / Terminus Socoma"
      }
    ],
    "advices": [
      {
        "id": "mk-syba-soc-meter",
        "type": "scam-alert",
        "title": "Skip Meter-Refusing Parked Taxis",
        "message": "If a parked driver refuses the meter and demands over 90 MAD by day (140 MAD at night), step out and hail the next moving beige cab or use Roby/inDrive."
      },
      {
        "id": "mk-syba-soc-night",
        "type": "night",
        "title": "Legal +50% Night Tariff After 20:00",
        "message": "Marrakech petit taxis switch to Tariff 2 (+50%) between 20:00 and 06:00, bringing this trip to roughly 60–95 MAD. Carry small bills for easy payment."
      },
      {
        "id": "mk-syba-soc-return",
        "type": "tip",
        "title": "Plan Your Return Pickup Early",
        "message": "Empty street taxis can be scarce deep inside Socoma. Save your driver’s WhatsApp number, use inDrive/Uber, or walk out to the main boulevard."
      }
    ],
    "taxiFareCheck": {
      "dayFairMinMad": 40,
      "dayFairMaxMad": 64,
      "nightFairMinMad": 60,
      "nightFairMaxMad": 95,
      "overchargeDayMad": 90,
      "overchargeNightMad": 140,
      "note": "Beige petit taxis must use the meter within Marrakech city limits (+50% Tariff 2 after 20:00)."
    },
    "driverCard": {
      "destinationFrench": "Socoma (Mosquée Socoma / Terminus)",
      "destinationArabic": "سوكوما (مسجد سوكوما / المحطة)",
      "destinationPhonetic": "Socoma",
      "nearestGateFrench": "Mosquée Socoma / Terminus Socoma",
      "nearestGateArabic": "مسجد سوكوما / تيرمينيس سوكوما",
      "meterPhraseFrench": "Le compteur s’il vous plaît",
      "meterPhraseArabic": "شعل الكونتور عافاك",
      "landmarkTipFrench": "Près d’Azli et Iziki, terminus du bus 66"
    },
    "privateTransferRecommendedWhen": "4+ passengers (petit taxis only hold 3), large suitcases, late-night trips, or deep resort pickups.",
    "categoryNotes": {
      "stays": "Full vehicle access on both ends makes door-to-door luggage transfers easy—use a private car or minivan if carrying 3+ big suitcases or travelling with 4+ guests.",
      "eats": "Going out for dinner after 20:00? Budget for the +50% legal night taxi rate (~60–95 MAD) and confirm your ride-app pickup pin on a lit main avenue.",
      "things-to-do": "Expect roughly 21–36 min door-to-door outside peak afternoon rush hour (17:30–19:30).",
      "shops": "If carrying bulky shopping bags, use a direct petit taxi or ride app rather than switching buses with parcels."
    }
  },
  {
    "id": "marrakech:sidi-youssef-ben-ali->iziki",
    "cityId": "marrakech",
    "fromNeighborhood": "Sidi Youssef Ben Ali",
    "toNeighborhood": "Iziki",
    "bidirectional": true,
    "estimatedDistanceKm": 10,
    "summary": "About 10 km between Sidi Youssef Ben Ali and Iziki (23–39 min by car). A metered beige petit taxi runs ~44–68 MAD by day (+50% after 20:00).",
    "options": [
      {
        "id": "mk-syba-iz-taxi",
        "mode": "petit-taxi",
        "label": "Beige Petit Taxi (Metered)",
        "recommended": true,
        "tag": "Best Overall",
        "price": {
          "currency": "MAD",
          "min": 44,
          "max": 68,
          "unit": "per-ride",
          "meterExpected": true,
          "priceNote": "Official meter estimate (~7 MAD min day, ~5–5.5 MAD/km). Parked drivers may quote higher flat rates—flag a moving cab and say \"Compteur, afak.\"",
          "nightSurchargeNote": "+50% legal night tariff after 20:00 (~65–100 MAD).",
          "nightSurchargePercent": 50,
          "nightMin": 65,
          "nightMax": 100,
          "fairPriceThresholdMad": 95
        },
        "durationMinutes": {
          "min": 23,
          "max": 39
        },
        "distanceKm": 10,
        "comfort": 4,
        "availability": "always",
        "maxPassengers": 3,
        "luggageFit": "cabin",
        "recommendedForGroups": false,
        "info": "Door-to-door boulevard ride between Sidi Youssef Ben Ali and Iziki. Max 3 passengers per petit taxi.",
        "pickupPoint": "Avenue Al Moussalla / Bab Aghmat",
        "dropoffPoint": "Iziki 1 / Ferran Trab"
      },
      {
        "id": "mk-syba-iz-app",
        "mode": "ride-app",
        "label": "Ride-Hailing App (inDrive / Roby / Uber)",
        "recommended": false,
        "tag": "No Haggling",
        "price": {
          "currency": "MAD",
          "min": 50,
          "max": 90,
          "unit": "per-ride",
          "meterExpected": false,
          "priceNote": "inDrive (cash bid) usually sits near 50–70 MAD; Roby adds a ~15 MAD dispatch fee on top of metered taxis; Uber uses licensed cars at higher upfront fares.",
          "nightSurchargeNote": "Late-night demand pushes app fares to ~65–120 MAD.",
          "nightSurchargePercent": 30,
          "nightMin": 65,
          "nightMax": 120,
          "fairPriceThresholdMad": 115
        },
        "durationMinutes": {
          "min": 23,
          "max": 45
        },
        "distanceKm": 10,
        "comfort": 4,
        "availability": "frequent",
        "maxPassengers": 4,
        "luggageFit": "cabin",
        "recommendedForGroups": false,
        "operatorsOrApps": [
          "inDrive",
          "Roby",
          "Uber"
        ],
        "info": "Good way to avoid meter arguments. Move 1–2 blocks away from parked taxi stands when calling an inDrive driver.",
        "pickupPoint": "Avenue Al Moussalla / Bab Aghmat",
        "dropoffPoint": "Iziki 1 / Ferran Trab"
      },
      {
        "id": "mk-syba-iz-bus",
        "mode": "city-bus",
        "label": "Marrakech Hafila City Bus (Transfer via Bab Doukkala or Arset El Bilk)",
        "tag": "Cheapest",
        "price": {
          "currency": "MAD",
          "fixed": 10,
          "unit": "per-person",
          "priceNote": "Requires 2 buses (~4–5 MAD each, cash/coins on board) switching at Bab Doukkala, Place 16 Novembre, or Arset El Bilk.",
          "nightSurchargeNote": "No reliable late-night service after ~22:00–23:00; switch to a taxi or ride app.",
          "nightSurchargePercent": 0,
          "nightMin": 10,
          "nightMax": 10
        },
        "durationMinutes": {
          "min": 55,
          "max": 85
        },
        "distanceKm": 11.5,
        "comfort": 2,
        "availability": "frequent",
        "maxPassengers": 40,
        "luggageFit": "hand-bag",
        "recommendedForGroups": false,
        "operatorsOrApps": [
          "Marrakech Hafila (Supratours / ONCF)"
        ],
        "info": "Take 6 or 7 toward central Marrakech, then switch to 5 or 14. Best for light bags only.",
        "pickupPoint": "Bab Aghmat / Marché SYBA",
        "dropoffPoint": "Iziki 1 / Route d’Essaouira"
      },
      {
        "id": "mk-syba-iz-private",
        "mode": "private-transfer",
        "label": "Private Car / Minivan (Pre-Booked)",
        "tag": "With Luggage",
        "price": {
          "currency": "MAD",
          "min": 120,
          "max": 180,
          "unit": "per-car",
          "meterExpected": false,
          "priceNote": "Negotiated or pre-booked per car (covers 4–6 passengers and large suitcases). Especially practical when departing outer districts.",
          "nightSurchargeNote": "Slightly higher after 20:00 (~140–215 MAD).",
          "nightSurchargePercent": 15,
          "nightMin": 140,
          "nightMax": 215
        },
        "durationMinutes": {
          "min": 23,
          "max": 39
        },
        "distanceKm": 10,
        "comfort": 5,
        "availability": "book-ahead",
        "maxPassengers": 6,
        "luggageFit": "large-suitcases",
        "recommendedForGroups": true,
        "info": "Best choice for 4+ guests (petit taxis only hold 3), heavy suitcases, families, or guaranteed late-night return pickup.",
        "pickupPoint": "Avenue Al Moussalla / Bab Aghmat",
        "dropoffPoint": "Iziki 1 / Ferran Trab"
      }
    ],
    "guides": [
      {
        "stepNumber": 1,
        "title": "Leave from Avenue Al Moussalla / Bab Aghmat",
        "description": "Step onto a main moving avenue near Avenue Al Moussalla / Bab Aghmat—avoid standing directly next to parked taxi ranks if calling a ride app.",
        "landmarkOrStop": "Avenue Al Moussalla / Bab Aghmat"
      },
      {
        "stepNumber": 2,
        "title": "Confirm the Meter Before Moving",
        "description": "Show the French/Darija driver card and say \"Compteur, afak\" (Meter, please). Expected daytime fare is ~44–68 MAD (+50% after 20:00)."
      },
      {
        "stepNumber": 3,
        "title": "Arrive at Iziki 1 / Ferran Trab",
        "description": "Keep small coins and 20 MAD notes ready—drivers often claim they cannot break 100 or 200 MAD bills.",
        "landmarkOrStop": "Iziki 1 / Ferran Trab"
      }
    ],
    "advices": [
      {
        "id": "mk-syba-iz-meter",
        "type": "scam-alert",
        "title": "Skip Meter-Refusing Parked Taxis",
        "message": "If a parked driver refuses the meter and demands over 95 MAD by day (145 MAD at night), step out and hail the next moving beige cab or use Roby/inDrive."
      },
      {
        "id": "mk-syba-iz-night",
        "type": "night",
        "title": "Legal +50% Night Tariff After 20:00",
        "message": "Marrakech petit taxis switch to Tariff 2 (+50%) between 20:00 and 06:00, bringing this trip to roughly 65–100 MAD. Carry small bills for easy payment."
      },
      {
        "id": "mk-syba-iz-return",
        "type": "tip",
        "title": "Plan Your Return Pickup Early",
        "message": "Empty street taxis can be scarce deep inside Iziki. Save your driver’s WhatsApp number, use inDrive/Uber, or walk out to the main boulevard."
      }
    ],
    "taxiFareCheck": {
      "dayFairMinMad": 44,
      "dayFairMaxMad": 68,
      "nightFairMinMad": 65,
      "nightFairMaxMad": 100,
      "overchargeDayMad": 95,
      "overchargeNightMad": 145,
      "note": "Beige petit taxis must use the meter within Marrakech city limits (+50% Tariff 2 after 20:00)."
    },
    "driverCard": {
      "destinationFrench": "Iziki (Iziki 1 / Ferran Trab)",
      "destinationArabic": "إيزيكي (إيزيكي 1 / فران التراب)",
      "destinationPhonetic": "Iziki",
      "nearestGateFrench": "Iziki 1 / Ferran Trab",
      "nearestGateArabic": "إيزيكي 1 / فران التراب",
      "meterPhraseFrench": "Le compteur s’il vous plaît",
      "meterPhraseArabic": "شعل الكونتور عافاك",
      "landmarkTipFrench": "Route d’Essaouira, juste après Massira / Azli"
    },
    "privateTransferRecommendedWhen": "4+ passengers (petit taxis only hold 3), large suitcases, late-night trips, or deep resort pickups.",
    "categoryNotes": {
      "stays": "Full vehicle access on both ends makes door-to-door luggage transfers easy—use a private car or minivan if carrying 3+ big suitcases or travelling with 4+ guests.",
      "eats": "Going out for dinner after 20:00? Budget for the +50% legal night taxi rate (~65–100 MAD) and confirm your ride-app pickup pin on a lit main avenue.",
      "things-to-do": "Expect roughly 23–39 min door-to-door outside peak afternoon rush hour (17:30–19:30).",
      "shops": "If carrying bulky shopping bags, use a direct petit taxi or ride app rather than switching buses with parcels."
    }
  },
  {
    "id": "marrakech:sidi-youssef-ben-ali->azli",
    "cityId": "marrakech",
    "fromNeighborhood": "Sidi Youssef Ben Ali",
    "toNeighborhood": "Azli",
    "bidirectional": true,
    "estimatedDistanceKm": 8.7,
    "summary": "About 8.7 km between Sidi Youssef Ben Ali and Azli (20–35 min by car). A metered beige petit taxi runs ~40–60 MAD by day (+50% after 20:00).",
    "options": [
      {
        "id": "mk-syba-az-taxi",
        "mode": "petit-taxi",
        "label": "Beige Petit Taxi (Metered)",
        "recommended": true,
        "tag": "Best Overall",
        "price": {
          "currency": "MAD",
          "min": 40,
          "max": 60,
          "unit": "per-ride",
          "meterExpected": true,
          "priceNote": "Official meter estimate (~7 MAD min day, ~5–5.5 MAD/km). Parked drivers may quote higher flat rates—flag a moving cab and say \"Compteur, afak.\"",
          "nightSurchargeNote": "+50% legal night tariff after 20:00 (~60–90 MAD).",
          "nightSurchargePercent": 50,
          "nightMin": 60,
          "nightMax": 90,
          "fairPriceThresholdMad": 85
        },
        "durationMinutes": {
          "min": 20,
          "max": 35
        },
        "distanceKm": 8.7,
        "comfort": 4,
        "availability": "always",
        "maxPassengers": 3,
        "luggageFit": "cabin",
        "recommendedForGroups": false,
        "info": "Door-to-door boulevard ride between Sidi Youssef Ben Ali and Azli. Max 3 passengers per petit taxi.",
        "pickupPoint": "Avenue Al Moussalla / Bab Aghmat",
        "dropoffPoint": "Souk Azli / Azli Sud"
      },
      {
        "id": "mk-syba-az-app",
        "mode": "ride-app",
        "label": "Ride-Hailing App (inDrive / Roby / Uber)",
        "recommended": false,
        "tag": "No Haggling",
        "price": {
          "currency": "MAD",
          "min": 45,
          "max": 80,
          "unit": "per-ride",
          "meterExpected": false,
          "priceNote": "inDrive (cash bid) usually sits near 45–63 MAD; Roby adds a ~15 MAD dispatch fee on top of metered taxis; Uber uses licensed cars at higher upfront fares.",
          "nightSurchargeNote": "Late-night demand pushes app fares to ~60–110 MAD.",
          "nightSurchargePercent": 30,
          "nightMin": 60,
          "nightMax": 110,
          "fairPriceThresholdMad": 100
        },
        "durationMinutes": {
          "min": 20,
          "max": 41
        },
        "distanceKm": 8.7,
        "comfort": 4,
        "availability": "frequent",
        "maxPassengers": 4,
        "luggageFit": "cabin",
        "recommendedForGroups": false,
        "operatorsOrApps": [
          "inDrive",
          "Roby",
          "Uber"
        ],
        "info": "Good way to avoid meter arguments. Move 1–2 blocks away from parked taxi stands when calling an inDrive driver.",
        "pickupPoint": "Avenue Al Moussalla / Bab Aghmat",
        "dropoffPoint": "Souk Azli / Azli Sud"
      },
      {
        "id": "mk-syba-az-bus",
        "mode": "city-bus",
        "label": "Marrakech Hafila City Bus (Transfer via Bab Doukkala or Arset El Bilk)",
        "tag": "Cheapest",
        "price": {
          "currency": "MAD",
          "fixed": 10,
          "unit": "per-person",
          "priceNote": "Requires 2 buses (~4–5 MAD each, cash/coins on board) switching at Bab Doukkala, Place 16 Novembre, or Arset El Bilk.",
          "nightSurchargeNote": "No reliable late-night service after ~22:00–23:00; switch to a taxi or ride app.",
          "nightSurchargePercent": 0,
          "nightMin": 10,
          "nightMax": 10
        },
        "durationMinutes": {
          "min": 49,
          "max": 79
        },
        "distanceKm": 10,
        "comfort": 2,
        "availability": "frequent",
        "maxPassengers": 40,
        "luggageFit": "hand-bag",
        "recommendedForGroups": false,
        "operatorsOrApps": [
          "Marrakech Hafila (Supratours / ONCF)"
        ],
        "info": "Take 6 or 7 toward central Marrakech, then switch to 5 or 14. Best for light bags only.",
        "pickupPoint": "Bab Aghmat / Marché SYBA",
        "dropoffPoint": "Souk Azli / Azli Sud"
      },
      {
        "id": "mk-syba-az-private",
        "mode": "private-transfer",
        "label": "Private Car / Minivan (Pre-Booked)",
        "tag": "With Luggage",
        "price": {
          "currency": "MAD",
          "min": 110,
          "max": 170,
          "unit": "per-car",
          "meterExpected": false,
          "priceNote": "Negotiated or pre-booked per car (covers 4–6 passengers and large suitcases). Especially practical when departing outer districts.",
          "nightSurchargeNote": "Slightly higher after 20:00 (~125–205 MAD).",
          "nightSurchargePercent": 15,
          "nightMin": 125,
          "nightMax": 205
        },
        "durationMinutes": {
          "min": 20,
          "max": 35
        },
        "distanceKm": 8.7,
        "comfort": 5,
        "availability": "book-ahead",
        "maxPassengers": 6,
        "luggageFit": "large-suitcases",
        "recommendedForGroups": true,
        "info": "Best choice for 4+ guests (petit taxis only hold 3), heavy suitcases, families, or guaranteed late-night return pickup.",
        "pickupPoint": "Avenue Al Moussalla / Bab Aghmat",
        "dropoffPoint": "Souk Azli / Azli Sud"
      }
    ],
    "guides": [
      {
        "stepNumber": 1,
        "title": "Leave from Avenue Al Moussalla / Bab Aghmat",
        "description": "Step onto a main moving avenue near Avenue Al Moussalla / Bab Aghmat—avoid standing directly next to parked taxi ranks if calling a ride app.",
        "landmarkOrStop": "Avenue Al Moussalla / Bab Aghmat"
      },
      {
        "stepNumber": 2,
        "title": "Confirm the Meter Before Moving",
        "description": "Show the French/Darija driver card and say \"Compteur, afak\" (Meter, please). Expected daytime fare is ~40–60 MAD (+50% after 20:00)."
      },
      {
        "stepNumber": 3,
        "title": "Arrive at Souk Azli / Azli Sud",
        "description": "Keep small coins and 20 MAD notes ready—drivers often claim they cannot break 100 or 200 MAD bills.",
        "landmarkOrStop": "Souk Azli / Azli Sud"
      }
    ],
    "advices": [
      {
        "id": "mk-syba-az-meter",
        "type": "scam-alert",
        "title": "Skip Meter-Refusing Parked Taxis",
        "message": "If a parked driver refuses the meter and demands over 85 MAD by day (130 MAD at night), step out and hail the next moving beige cab or use Roby/inDrive."
      },
      {
        "id": "mk-syba-az-night",
        "type": "night",
        "title": "Legal +50% Night Tariff After 20:00",
        "message": "Marrakech petit taxis switch to Tariff 2 (+50%) between 20:00 and 06:00, bringing this trip to roughly 60–90 MAD. Carry small bills for easy payment."
      },
      {
        "id": "mk-syba-az-return",
        "type": "tip",
        "title": "Plan Your Return Pickup Early",
        "message": "Empty street taxis can be scarce deep inside Azli. Save your driver’s WhatsApp number, use inDrive/Uber, or walk out to the main boulevard."
      }
    ],
    "taxiFareCheck": {
      "dayFairMinMad": 40,
      "dayFairMaxMad": 60,
      "nightFairMinMad": 60,
      "nightFairMaxMad": 90,
      "overchargeDayMad": 85,
      "overchargeNightMad": 130,
      "note": "Beige petit taxis must use the meter within Marrakech city limits (+50% Tariff 2 after 20:00)."
    },
    "driverCard": {
      "destinationFrench": "Azli (Souk Azli / Azli Sud)",
      "destinationArabic": "أزلي (سوق أزلي / أزلي الجنوبي)",
      "destinationPhonetic": "Azli",
      "nearestGateFrench": "Souk Azli / Azli Sud",
      "nearestGateArabic": "سوق أزلي / أزلي الجنوبي",
      "meterPhraseFrench": "Le compteur s’il vous plaît",
      "meterPhraseArabic": "شعل الكونتور عافاك",
      "landmarkTipFrench": "Près d’Iziki et Hay Hassani, côté Souk Azli"
    },
    "privateTransferRecommendedWhen": "4+ passengers (petit taxis only hold 3), large suitcases, late-night trips, or deep resort pickups.",
    "categoryNotes": {
      "stays": "Full vehicle access on both ends makes door-to-door luggage transfers easy—use a private car or minivan if carrying 3+ big suitcases or travelling with 4+ guests.",
      "eats": "Going out for dinner after 20:00? Budget for the +50% legal night taxi rate (~60–90 MAD) and confirm your ride-app pickup pin on a lit main avenue.",
      "things-to-do": "Expect roughly 20–35 min door-to-door outside peak afternoon rush hour (17:30–19:30).",
      "shops": "If carrying bulky shopping bags, use a direct petit taxi or ride app rather than switching buses with parcels."
    }
  },
  {
    "id": "marrakech:bab-aylen->daoudiate",
    "cityId": "marrakech",
    "fromNeighborhood": "Bab Aylen",
    "toNeighborhood": "Daoudiate",
    "bidirectional": true,
    "estimatedDistanceKm": 4.2,
    "summary": "About 4.2 km between Bab Aylen and Daoudiate (13–22 min by car). A metered beige petit taxi runs ~22–36 MAD by day (+50% after 20:00). Direct Marrakech Hafila bus (Line 2) costs 4–5 MAD.",
    "options": [
      {
        "id": "mk-ba-dao-taxi",
        "mode": "petit-taxi",
        "label": "Beige Petit Taxi (Metered)",
        "recommended": true,
        "tag": "Best Overall",
        "price": {
          "currency": "MAD",
          "min": 22,
          "max": 36,
          "unit": "per-ride",
          "meterExpected": true,
          "priceNote": "Official meter estimate (~7 MAD min day, ~5–5.5 MAD/km). Parked drivers may quote higher flat rates—flag a moving cab and say \"Compteur, afak.\"",
          "nightSurchargeNote": "+50% legal night tariff after 20:00 (~35–55 MAD).",
          "nightSurchargePercent": 50,
          "nightMin": 35,
          "nightMax": 55,
          "fairPriceThresholdMad": 55
        },
        "durationMinutes": {
          "min": 13,
          "max": 22
        },
        "distanceKm": 4.2,
        "comfort": 4,
        "availability": "always",
        "maxPassengers": 3,
        "luggageFit": "cabin",
        "recommendedForGroups": false,
        "info": "Direct car ride between Porte Bab Aylen exterior boulevard and Avenue Allal El Fassi / Piscine Municipale / Takadoum. allow 2–6 min on foot from the drivable end of Triq Bab Aylen into eastern riads",
        "pickupPoint": "Porte Bab Aylen exterior boulevard",
        "dropoffPoint": "Avenue Allal El Fassi / Piscine Municipale / Takadoum"
      },
      {
        "id": "mk-ba-dao-app",
        "mode": "ride-app",
        "label": "Ride-Hailing App (inDrive / Roby / Uber)",
        "recommended": false,
        "tag": "No Haggling",
        "price": {
          "currency": "MAD",
          "min": 25,
          "max": 50,
          "unit": "per-ride",
          "meterExpected": false,
          "priceNote": "inDrive (cash bid) usually sits near 25–38 MAD; Roby adds a ~15 MAD dispatch fee on top of metered taxis; Uber uses licensed cars at higher upfront fares.",
          "nightSurchargeNote": "Late-night demand pushes app fares to ~35–70 MAD.",
          "nightSurchargePercent": 30,
          "nightMin": 35,
          "nightMax": 70,
          "fairPriceThresholdMad": 65
        },
        "durationMinutes": {
          "min": 13,
          "max": 28
        },
        "distanceKm": 4.2,
        "comfort": 4,
        "availability": "frequent",
        "maxPassengers": 4,
        "luggageFit": "cabin",
        "recommendedForGroups": false,
        "operatorsOrApps": [
          "inDrive",
          "Roby",
          "Uber"
        ],
        "info": "Good way to avoid meter arguments. Move 1–2 blocks away from parked taxi stands when calling an inDrive driver.",
        "pickupPoint": "Porte Bab Aylen exterior boulevard",
        "dropoffPoint": "Avenue Allal El Fassi / Piscine Municipale / Takadoum"
      },
      {
        "id": "mk-ba-dao-bus",
        "mode": "city-bus",
        "label": "Marrakech Hafila City Bus (Line 2)",
        "tag": "Cheapest",
        "price": {
          "currency": "MAD",
          "fixed": 5,
          "unit": "per-person",
          "priceNote": "4–5 MAD paid in cash/coins on board (Marrakech Hafila, formerly ALSA).",
          "nightSurchargeNote": "No reliable late-night service after ~22:00–23:00; switch to a taxi or ride app.",
          "nightSurchargePercent": 0,
          "nightMin": 5,
          "nightMax": 5
        },
        "durationMinutes": {
          "min": 16,
          "max": 36
        },
        "distanceKm": 4.8,
        "comfort": 2,
        "availability": "frequent",
        "maxPassengers": 40,
        "luggageFit": "hand-bag",
        "recommendedForGroups": false,
        "operatorsOrApps": [
          "Marrakech Hafila (Supratours / ONCF)"
        ],
        "info": "Direct urban bus option between Porte Bab Aylen and Takadoum / Avenue Allal El Fassi. Stops are not announced aloud—watch live GPS.",
        "pickupPoint": "Porte Bab Aylen",
        "dropoffPoint": "Takadoum / Avenue Allal El Fassi"
      }
    ],
    "guides": [
      {
        "stepNumber": 1,
        "title": "Leave from Porte Bab Aylen exterior boulevard",
        "description": "Walk out of narrow inner lanes to Porte Bab Aylen exterior boulevard (allow 2–6 min on foot from the drivable end of Triq Bab Aylen into eastern riads).",
        "landmarkOrStop": "Porte Bab Aylen exterior boulevard"
      },
      {
        "stepNumber": 2,
        "title": "Confirm the Meter Before Moving",
        "description": "Show the French/Darija driver card and say \"Compteur, afak\" (Meter, please). Expected daytime fare is ~22–36 MAD (+50% after 20:00)."
      },
      {
        "stepNumber": 3,
        "title": "Arrive at Avenue Allal El Fassi / Piscine Municipale / Takadoum",
        "description": "Keep small coins and 20 MAD notes ready—drivers often claim they cannot break 100 or 200 MAD bills.",
        "landmarkOrStop": "Avenue Allal El Fassi / Piscine Municipale / Takadoum"
      }
    ],
    "advices": [
      {
        "id": "mk-ba-dao-meter",
        "type": "scam-alert",
        "title": "Skip Meter-Refusing Parked Taxis",
        "message": "If a parked driver refuses the meter and demands over 55 MAD by day (85 MAD at night), step out and hail the next moving beige cab or use Roby/inDrive."
      },
      {
        "id": "mk-ba-dao-night",
        "type": "night",
        "title": "Legal +50% Night Tariff After 20:00",
        "message": "Marrakech petit taxis switch to Tariff 2 (+50%) between 20:00 and 06:00, bringing this trip to roughly 35–55 MAD. Carry small bills for easy payment."
      }
    ],
    "taxiFareCheck": {
      "dayFairMinMad": 22,
      "dayFairMaxMad": 36,
      "nightFairMinMad": 35,
      "nightFairMaxMad": 55,
      "overchargeDayMad": 55,
      "overchargeNightMad": 85,
      "note": "Beige petit taxis must use the meter within Marrakech city limits (+50% Tariff 2 after 20:00)."
    },
    "driverCard": {
      "destinationFrench": "Daoudiate (Av. Allal El Fassi / Takadoum)",
      "destinationArabic": "الداوديات (شارع علال الفاسي / التقدم)",
      "destinationPhonetic": "Daoudiate",
      "nearestGateFrench": "Piscine Municipale / Av. Allal El Fassi",
      "nearestGateArabic": "المسبح البلدي / شارع علال الفاسي",
      "meterPhraseFrench": "Le compteur s’il vous plaît",
      "meterPhraseArabic": "شعل الكونتور عافاك",
      "landmarkTipFrench": "Sur l’avenue Allal El Fassi, quartier Daoudiate"
    },
    "categoryNotes": {
      "stays": "For hotel or riad moves with rolling suitcases, use a taxi/private car between Porte Bab Aylen exterior boulevard and Avenue Allal El Fassi / Piscine Municipale / Takadoum and arrange a handcart porter (20–30 MAD) on the Medina side if needed.",
      "eats": "Going out for dinner after 20:00? Budget for the +50% legal night taxi rate (~35–55 MAD) and confirm your ride-app pickup pin on a lit main avenue.",
      "things-to-do": "Expect roughly 13–22 min door-to-door outside peak afternoon rush hour (17:30–19:30).",
      "shops": "Shoppers heading light can use Marrakech Hafila Line 2 for 4–5 MAD, or grab a beige taxi back with bags."
    }
  },
  {
    "id": "marrakech:bab-aylen->mabrouka",
    "cityId": "marrakech",
    "fromNeighborhood": "Bab Aylen",
    "toNeighborhood": "Mabrouka",
    "bidirectional": true,
    "estimatedDistanceKm": 6.4,
    "summary": "About 6.4 km between Bab Aylen and Mabrouka (17–30 min by car). A metered beige petit taxi runs ~30–48 MAD by day (+50% after 20:00).",
    "options": [
      {
        "id": "mk-ba-mab-taxi",
        "mode": "petit-taxi",
        "label": "Beige Petit Taxi (Metered)",
        "recommended": true,
        "tag": "Best Overall",
        "price": {
          "currency": "MAD",
          "min": 30,
          "max": 48,
          "unit": "per-ride",
          "meterExpected": true,
          "priceNote": "Official meter estimate (~7 MAD min day, ~5–5.5 MAD/km). Parked drivers may quote higher flat rates—flag a moving cab and say \"Compteur, afak.\"",
          "nightSurchargeNote": "+50% legal night tariff after 20:00 (~45–70 MAD).",
          "nightSurchargePercent": 50,
          "nightMin": 45,
          "nightMax": 70,
          "fairPriceThresholdMad": 70
        },
        "durationMinutes": {
          "min": 17,
          "max": 30
        },
        "distanceKm": 6.4,
        "comfort": 4,
        "availability": "always",
        "maxPassengers": 3,
        "luggageFit": "cabin",
        "recommendedForGroups": false,
        "info": "Direct car ride between Porte Bab Aylen exterior boulevard and Hay Mabrouka / Route de Safi (near Sidi Ghanem). allow 2–6 min on foot from the drivable end of Triq Bab Aylen into eastern riads",
        "pickupPoint": "Porte Bab Aylen exterior boulevard",
        "dropoffPoint": "Hay Mabrouka / Route de Safi (near Sidi Ghanem)"
      },
      {
        "id": "mk-ba-mab-app",
        "mode": "ride-app",
        "label": "Ride-Hailing App (inDrive / Roby / Uber)",
        "recommended": false,
        "tag": "No Haggling",
        "price": {
          "currency": "MAD",
          "min": 35,
          "max": 65,
          "unit": "per-ride",
          "meterExpected": false,
          "priceNote": "inDrive (cash bid) usually sits near 35–50 MAD; Roby adds a ~15 MAD dispatch fee on top of metered taxis; Uber uses licensed cars at higher upfront fares.",
          "nightSurchargeNote": "Late-night demand pushes app fares to ~45–90 MAD.",
          "nightSurchargePercent": 30,
          "nightMin": 45,
          "nightMax": 90,
          "fairPriceThresholdMad": 80
        },
        "durationMinutes": {
          "min": 17,
          "max": 36
        },
        "distanceKm": 6.4,
        "comfort": 4,
        "availability": "frequent",
        "maxPassengers": 4,
        "luggageFit": "cabin",
        "recommendedForGroups": false,
        "operatorsOrApps": [
          "inDrive",
          "Roby",
          "Uber"
        ],
        "info": "Good way to avoid meter arguments. Move 1–2 blocks away from parked taxi stands when calling an inDrive driver.",
        "pickupPoint": "Porte Bab Aylen exterior boulevard",
        "dropoffPoint": "Hay Mabrouka / Route de Safi (near Sidi Ghanem)"
      },
      {
        "id": "mk-ba-mab-bus",
        "mode": "city-bus",
        "label": "Marrakech Hafila City Bus (Transfer via Bab Doukkala or Arset El Bilk)",
        "tag": "Cheapest",
        "price": {
          "currency": "MAD",
          "fixed": 10,
          "unit": "per-person",
          "priceNote": "Requires 2 buses (~4–5 MAD each, cash/coins on board) switching at Bab Doukkala, Place 16 Novembre, or Arset El Bilk.",
          "nightSurchargeNote": "No reliable late-night service after ~22:00–23:00; switch to a taxi or ride app.",
          "nightSurchargePercent": 0,
          "nightMin": 10,
          "nightMax": 10
        },
        "durationMinutes": {
          "min": 39,
          "max": 69
        },
        "distanceKm": 7.4,
        "comfort": 2,
        "availability": "frequent",
        "maxPassengers": 40,
        "luggageFit": "hand-bag",
        "recommendedForGroups": false,
        "operatorsOrApps": [
          "Marrakech Hafila (Supratours / ONCF)"
        ],
        "info": "Take 2 or 20 toward central Marrakech, then switch to 15. Best for light bags only.",
        "pickupPoint": "Porte Bab Aylen",
        "dropoffPoint": "Attijari Sidi Ghanem / Route de Safi"
      },
      {
        "id": "mk-ba-mab-private",
        "mode": "private-transfer",
        "label": "Private Car / Minivan (Pre-Booked)",
        "tag": "With Luggage",
        "price": {
          "currency": "MAD",
          "min": 90,
          "max": 150,
          "unit": "per-car",
          "meterExpected": false,
          "priceNote": "Negotiated or pre-booked per car (covers 4–6 passengers and large suitcases). Especially practical when departing outer districts.",
          "nightSurchargeNote": "Slightly higher after 20:00 (~105–180 MAD).",
          "nightSurchargePercent": 15,
          "nightMin": 105,
          "nightMax": 180
        },
        "durationMinutes": {
          "min": 17,
          "max": 30
        },
        "distanceKm": 6.4,
        "comfort": 5,
        "availability": "book-ahead",
        "maxPassengers": 6,
        "luggageFit": "large-suitcases",
        "recommendedForGroups": true,
        "info": "Best choice for 4+ guests (petit taxis only hold 3), heavy suitcases, families, or guaranteed late-night return pickup.",
        "pickupPoint": "Porte Bab Aylen exterior boulevard",
        "dropoffPoint": "Hay Mabrouka / Route de Safi (near Sidi Ghanem)"
      }
    ],
    "guides": [
      {
        "stepNumber": 1,
        "title": "Leave from Porte Bab Aylen exterior boulevard",
        "description": "Walk out of narrow inner lanes to Porte Bab Aylen exterior boulevard (allow 2–6 min on foot from the drivable end of Triq Bab Aylen into eastern riads).",
        "landmarkOrStop": "Porte Bab Aylen exterior boulevard"
      },
      {
        "stepNumber": 2,
        "title": "Confirm the Meter Before Moving",
        "description": "Show the French/Darija driver card and say \"Compteur, afak\" (Meter, please). Expected daytime fare is ~30–48 MAD (+50% after 20:00)."
      },
      {
        "stepNumber": 3,
        "title": "Arrive at Hay Mabrouka / Route de Safi (near Sidi Ghanem)",
        "description": "Keep small coins and 20 MAD notes ready—drivers often claim they cannot break 100 or 200 MAD bills.",
        "landmarkOrStop": "Hay Mabrouka / Route de Safi (near Sidi Ghanem)"
      }
    ],
    "advices": [
      {
        "id": "mk-ba-mab-meter",
        "type": "scam-alert",
        "title": "Skip Meter-Refusing Parked Taxis",
        "message": "If a parked driver refuses the meter and demands over 70 MAD by day (105 MAD at night), step out and hail the next moving beige cab or use Roby/inDrive."
      },
      {
        "id": "mk-ba-mab-night",
        "type": "night",
        "title": "Legal +50% Night Tariff After 20:00",
        "message": "Marrakech petit taxis switch to Tariff 2 (+50%) between 20:00 and 06:00, bringing this trip to roughly 45–70 MAD. Carry small bills for easy payment."
      },
      {
        "id": "mk-ba-mab-mabrouka-confusion",
        "title": "Do Not Confuse Hay Mabrouka with Riad Mabrouka",
        "message": "Hay Mabrouka sits on Route de Safi near Sidi Ghanem in northwest Marrakech—it is completely separate from Riad Mabrouka inside the Medina.",
        "type": "warning"
      }
    ],
    "taxiFareCheck": {
      "dayFairMinMad": 30,
      "dayFairMaxMad": 48,
      "nightFairMinMad": 45,
      "nightFairMaxMad": 70,
      "overchargeDayMad": 70,
      "overchargeNightMad": 105,
      "note": "Beige petit taxis must use the meter within Marrakech city limits (+50% Tariff 2 after 20:00)."
    },
    "driverCard": {
      "destinationFrench": "Hay Mabrouka (Route de Safi / près Sidi Ghanem)",
      "destinationArabic": "حي مبروكة (طريق آسفي / قرب سيدي غانم)",
      "destinationPhonetic": "Hay Mabrouka",
      "nearestGateFrench": "Route de Safi / Attijari Sidi Ghanem",
      "nearestGateArabic": "طريق آسفي / التجاري سيدي غانم",
      "meterPhraseFrench": "Le compteur s’il vous plaît",
      "meterPhraseArabic": "شعل الكونتور عافاك",
      "landmarkTipFrench": "Hay Mabrouka (Route de Safi), PAS le Riad Mabrouka en Médina"
    },
    "privateTransferRecommendedWhen": "4+ passengers (petit taxis only hold 3), large suitcases, late-night trips, or deep resort pickups.",
    "categoryNotes": {
      "stays": "For hotel or riad moves with rolling suitcases, use a taxi/private car between Porte Bab Aylen exterior boulevard and Hay Mabrouka / Route de Safi (near Sidi Ghanem) and arrange a handcart porter (20–30 MAD) on the Medina side if needed.",
      "eats": "Going out for dinner after 20:00? Budget for the +50% legal night taxi rate (~45–70 MAD) and confirm your ride-app pickup pin on a lit main avenue.",
      "things-to-do": "Expect roughly 17–30 min door-to-door outside peak afternoon rush hour (17:30–19:30).",
      "shops": "If carrying bulky shopping bags, use a direct petit taxi or ride app rather than switching buses with parcels."
    }
  },
  {
    "id": "marrakech:bab-aylen->massira-1-3",
    "cityId": "marrakech",
    "fromNeighborhood": "Bab Aylen",
    "toNeighborhood": "Massira (1-3)",
    "bidirectional": true,
    "estimatedDistanceKm": 8.5,
    "summary": "About 8.5 km between Bab Aylen and Massira (1-3) (22–37 min by car). A metered beige petit taxi runs ~38–60 MAD by day (+50% after 20:00).",
    "options": [
      {
        "id": "mk-ba-mas-taxi",
        "mode": "petit-taxi",
        "label": "Beige Petit Taxi (Metered)",
        "recommended": true,
        "tag": "Best Overall",
        "price": {
          "currency": "MAD",
          "min": 38,
          "max": 60,
          "unit": "per-ride",
          "meterExpected": true,
          "priceNote": "Official meter estimate (~7 MAD min day, ~5–5.5 MAD/km). Parked drivers may quote higher flat rates—flag a moving cab and say \"Compteur, afak.\"",
          "nightSurchargeNote": "+50% legal night tariff after 20:00 (~55–90 MAD).",
          "nightSurchargePercent": 50,
          "nightMin": 55,
          "nightMax": 90,
          "fairPriceThresholdMad": 85
        },
        "durationMinutes": {
          "min": 22,
          "max": 37
        },
        "distanceKm": 8.5,
        "comfort": 4,
        "availability": "always",
        "maxPassengers": 3,
        "luggageFit": "cabin",
        "recommendedForGroups": false,
        "info": "Direct car ride between Porte Bab Aylen exterior boulevard and Massira 1 / Massira 3 / Rond-point Doha. allow 2–6 min on foot from the drivable end of Triq Bab Aylen into eastern riads",
        "pickupPoint": "Porte Bab Aylen exterior boulevard",
        "dropoffPoint": "Massira 1 / Massira 3 / Rond-point Doha"
      },
      {
        "id": "mk-ba-mas-app",
        "mode": "ride-app",
        "label": "Ride-Hailing App (inDrive / Roby / Uber)",
        "recommended": false,
        "tag": "No Haggling",
        "price": {
          "currency": "MAD",
          "min": 40,
          "max": 80,
          "unit": "per-ride",
          "meterExpected": false,
          "priceNote": "inDrive (cash bid) usually sits near 40–60 MAD; Roby adds a ~15 MAD dispatch fee on top of metered taxis; Uber uses licensed cars at higher upfront fares.",
          "nightSurchargeNote": "Late-night demand pushes app fares to ~50–110 MAD.",
          "nightSurchargePercent": 30,
          "nightMin": 50,
          "nightMax": 110,
          "fairPriceThresholdMad": 100
        },
        "durationMinutes": {
          "min": 22,
          "max": 43
        },
        "distanceKm": 8.5,
        "comfort": 4,
        "availability": "frequent",
        "maxPassengers": 4,
        "luggageFit": "cabin",
        "recommendedForGroups": false,
        "operatorsOrApps": [
          "inDrive",
          "Roby",
          "Uber"
        ],
        "info": "Good way to avoid meter arguments. Move 1–2 blocks away from parked taxi stands when calling an inDrive driver.",
        "pickupPoint": "Porte Bab Aylen exterior boulevard",
        "dropoffPoint": "Massira 1 / Massira 3 / Rond-point Doha"
      },
      {
        "id": "mk-ba-mas-bus",
        "mode": "city-bus",
        "label": "Marrakech Hafila City Bus (Transfer via Bab Doukkala or Arset El Bilk)",
        "tag": "Cheapest",
        "price": {
          "currency": "MAD",
          "fixed": 10,
          "unit": "per-person",
          "priceNote": "Requires 2 buses (~4–5 MAD each, cash/coins on board) switching at Bab Doukkala, Place 16 Novembre, or Arset El Bilk.",
          "nightSurchargeNote": "No reliable late-night service after ~22:00–23:00; switch to a taxi or ride app.",
          "nightSurchargePercent": 0,
          "nightMin": 10,
          "nightMax": 10
        },
        "durationMinutes": {
          "min": 48,
          "max": 78
        },
        "distanceKm": 9.8,
        "comfort": 2,
        "availability": "frequent",
        "maxPassengers": 40,
        "luggageFit": "hand-bag",
        "recommendedForGroups": false,
        "operatorsOrApps": [
          "Marrakech Hafila (Supratours / ONCF)"
        ],
        "info": "Take 2 or 20 toward central Marrakech, then switch to 5 or 6. Best for light bags only.",
        "pickupPoint": "Porte Bab Aylen",
        "dropoffPoint": "Rond-point Doha / Massira 3"
      },
      {
        "id": "mk-ba-mas-private",
        "mode": "private-transfer",
        "label": "Private Car / Minivan (Pre-Booked)",
        "tag": "With Luggage",
        "price": {
          "currency": "MAD",
          "min": 110,
          "max": 170,
          "unit": "per-car",
          "meterExpected": false,
          "priceNote": "Negotiated or pre-booked per car (covers 4–6 passengers and large suitcases). Especially practical when departing outer districts.",
          "nightSurchargeNote": "Slightly higher after 20:00 (~125–205 MAD).",
          "nightSurchargePercent": 15,
          "nightMin": 125,
          "nightMax": 205
        },
        "durationMinutes": {
          "min": 22,
          "max": 37
        },
        "distanceKm": 8.5,
        "comfort": 5,
        "availability": "book-ahead",
        "maxPassengers": 6,
        "luggageFit": "large-suitcases",
        "recommendedForGroups": true,
        "info": "Best choice for 4+ guests (petit taxis only hold 3), heavy suitcases, families, or guaranteed late-night return pickup.",
        "pickupPoint": "Porte Bab Aylen exterior boulevard",
        "dropoffPoint": "Massira 1 / Massira 3 / Rond-point Doha"
      }
    ],
    "guides": [
      {
        "stepNumber": 1,
        "title": "Leave from Porte Bab Aylen exterior boulevard",
        "description": "Walk out of narrow inner lanes to Porte Bab Aylen exterior boulevard (allow 2–6 min on foot from the drivable end of Triq Bab Aylen into eastern riads).",
        "landmarkOrStop": "Porte Bab Aylen exterior boulevard"
      },
      {
        "stepNumber": 2,
        "title": "Confirm the Meter Before Moving",
        "description": "Show the French/Darija driver card and say \"Compteur, afak\" (Meter, please). Expected daytime fare is ~38–60 MAD (+50% after 20:00)."
      },
      {
        "stepNumber": 3,
        "title": "Arrive at Massira 1 / Massira 3 / Rond-point Doha",
        "description": "Keep small coins and 20 MAD notes ready—drivers often claim they cannot break 100 or 200 MAD bills.",
        "landmarkOrStop": "Massira 1 / Massira 3 / Rond-point Doha"
      }
    ],
    "advices": [
      {
        "id": "mk-ba-mas-meter",
        "type": "scam-alert",
        "title": "Skip Meter-Refusing Parked Taxis",
        "message": "If a parked driver refuses the meter and demands over 85 MAD by day (130 MAD at night), step out and hail the next moving beige cab or use Roby/inDrive."
      },
      {
        "id": "mk-ba-mas-night",
        "type": "night",
        "title": "Legal +50% Night Tariff After 20:00",
        "message": "Marrakech petit taxis switch to Tariff 2 (+50%) between 20:00 and 06:00, bringing this trip to roughly 55–90 MAD. Carry small bills for easy payment."
      }
    ],
    "taxiFareCheck": {
      "dayFairMinMad": 38,
      "dayFairMaxMad": 60,
      "nightFairMinMad": 55,
      "nightFairMaxMad": 90,
      "overchargeDayMad": 85,
      "overchargeNightMad": 130,
      "note": "Beige petit taxis must use the meter within Marrakech city limits (+50% Tariff 2 after 20:00)."
    },
    "driverCard": {
      "destinationFrench": "Al Massira 1-3 (Rond-point Doha)",
      "destinationArabic": "المسيرة 1-3 (مدارة الضحى)",
      "destinationPhonetic": "Al Massira",
      "nearestGateFrench": "Massira 1 / Massira 3 / Rond-point Doha",
      "nearestGateArabic": "المسيرة 1 / المسيرة 3 / مدارة الضحى",
      "meterPhraseFrench": "Le compteur s’il vous plaît",
      "meterPhraseArabic": "شعل الكونتور عافاك",
      "landmarkTipFrench": "Préciser Massira 1, 2 ou 3 selon votre adresse"
    },
    "privateTransferRecommendedWhen": "4+ passengers (petit taxis only hold 3), large suitcases, late-night trips, or deep resort pickups.",
    "categoryNotes": {
      "stays": "For hotel or riad moves with rolling suitcases, use a taxi/private car between Porte Bab Aylen exterior boulevard and Massira 1 / Massira 3 / Rond-point Doha and arrange a handcart porter (20–30 MAD) on the Medina side if needed.",
      "eats": "Going out for dinner after 20:00? Budget for the +50% legal night taxi rate (~55–90 MAD) and confirm your ride-app pickup pin on a lit main avenue.",
      "things-to-do": "Expect roughly 22–37 min door-to-door outside peak afternoon rush hour (17:30–19:30).",
      "shops": "If carrying bulky shopping bags, use a direct petit taxi or ride app rather than switching buses with parcels."
    }
  },
  {
    "id": "marrakech:bab-aylen->hay-hassani",
    "cityId": "marrakech",
    "fromNeighborhood": "Bab Aylen",
    "toNeighborhood": "Hay Hassani",
    "bidirectional": true,
    "estimatedDistanceKm": 7.1,
    "summary": "About 7.1 km between Bab Aylen and Hay Hassani (19–32 min by car). A metered beige petit taxi runs ~32–52 MAD by day (+50% after 20:00). Direct Marrakech Hafila bus (Line 20) costs 4–5 MAD.",
    "options": [
      {
        "id": "mk-ba-hh-taxi",
        "mode": "petit-taxi",
        "label": "Beige Petit Taxi (Metered)",
        "recommended": true,
        "tag": "Best Overall",
        "price": {
          "currency": "MAD",
          "min": 32,
          "max": 52,
          "unit": "per-ride",
          "meterExpected": true,
          "priceNote": "Official meter estimate (~7 MAD min day, ~5–5.5 MAD/km). Parked drivers may quote higher flat rates—flag a moving cab and say \"Compteur, afak.\"",
          "nightSurchargeNote": "+50% legal night tariff after 20:00 (~50–80 MAD).",
          "nightSurchargePercent": 50,
          "nightMin": 50,
          "nightMax": 80,
          "fairPriceThresholdMad": 75
        },
        "durationMinutes": {
          "min": 19,
          "max": 32
        },
        "distanceKm": 7.1,
        "comfort": 4,
        "availability": "always",
        "maxPassengers": 3,
        "luggageFit": "cabin",
        "recommendedForGroups": false,
        "info": "Direct car ride between Porte Bab Aylen exterior boulevard and Pharmacie Hay Hassani / Avenue d’Essaouira. allow 2–6 min on foot from the drivable end of Triq Bab Aylen into eastern riads",
        "pickupPoint": "Porte Bab Aylen exterior boulevard",
        "dropoffPoint": "Pharmacie Hay Hassani / Avenue d’Essaouira"
      },
      {
        "id": "mk-ba-hh-app",
        "mode": "ride-app",
        "label": "Ride-Hailing App (inDrive / Roby / Uber)",
        "recommended": false,
        "tag": "No Haggling",
        "price": {
          "currency": "MAD",
          "min": 35,
          "max": 70,
          "unit": "per-ride",
          "meterExpected": false,
          "priceNote": "inDrive (cash bid) usually sits near 35–53 MAD; Roby adds a ~15 MAD dispatch fee on top of metered taxis; Uber uses licensed cars at higher upfront fares.",
          "nightSurchargeNote": "Late-night demand pushes app fares to ~45–95 MAD.",
          "nightSurchargePercent": 30,
          "nightMin": 45,
          "nightMax": 95,
          "fairPriceThresholdMad": 90
        },
        "durationMinutes": {
          "min": 19,
          "max": 38
        },
        "distanceKm": 7.1,
        "comfort": 4,
        "availability": "frequent",
        "maxPassengers": 4,
        "luggageFit": "cabin",
        "recommendedForGroups": false,
        "operatorsOrApps": [
          "inDrive",
          "Roby",
          "Uber"
        ],
        "info": "Good way to avoid meter arguments. Move 1–2 blocks away from parked taxi stands when calling an inDrive driver.",
        "pickupPoint": "Porte Bab Aylen exterior boulevard",
        "dropoffPoint": "Pharmacie Hay Hassani / Avenue d’Essaouira"
      },
      {
        "id": "mk-ba-hh-bus",
        "mode": "city-bus",
        "label": "Marrakech Hafila City Bus (Line 20)",
        "tag": "Cheapest",
        "price": {
          "currency": "MAD",
          "fixed": 5,
          "unit": "per-person",
          "priceNote": "4–5 MAD paid in cash/coins on board (Marrakech Hafila, formerly ALSA).",
          "nightSurchargeNote": "No reliable late-night service after ~22:00–23:00; switch to a taxi or ride app.",
          "nightSurchargePercent": 0,
          "nightMin": 5,
          "nightMax": 5
        },
        "durationMinutes": {
          "min": 27,
          "max": 47
        },
        "distanceKm": 8.2,
        "comfort": 2,
        "availability": "frequent",
        "maxPassengers": 40,
        "luggageFit": "hand-bag",
        "recommendedForGroups": false,
        "operatorsOrApps": [
          "Marrakech Hafila (Supratours / ONCF)"
        ],
        "info": "Direct urban bus option between Porte Bab Aylen and Hay Hassani / Avenue d’Essaouira. Stops are not announced aloud—watch live GPS.",
        "pickupPoint": "Porte Bab Aylen",
        "dropoffPoint": "Hay Hassani / Avenue d’Essaouira"
      },
      {
        "id": "mk-ba-hh-private",
        "mode": "private-transfer",
        "label": "Private Car / Minivan (Pre-Booked)",
        "tag": "With Luggage",
        "price": {
          "currency": "MAD",
          "min": 95,
          "max": 155,
          "unit": "per-car",
          "meterExpected": false,
          "priceNote": "Negotiated or pre-booked per car (covers 4–6 passengers and large suitcases). Especially practical when departing outer districts.",
          "nightSurchargeNote": "Slightly higher after 20:00 (~110–185 MAD).",
          "nightSurchargePercent": 15,
          "nightMin": 110,
          "nightMax": 185
        },
        "durationMinutes": {
          "min": 19,
          "max": 32
        },
        "distanceKm": 7.1,
        "comfort": 5,
        "availability": "book-ahead",
        "maxPassengers": 6,
        "luggageFit": "large-suitcases",
        "recommendedForGroups": true,
        "info": "Best choice for 4+ guests (petit taxis only hold 3), heavy suitcases, families, or guaranteed late-night return pickup.",
        "pickupPoint": "Porte Bab Aylen exterior boulevard",
        "dropoffPoint": "Pharmacie Hay Hassani / Avenue d’Essaouira"
      }
    ],
    "guides": [
      {
        "stepNumber": 1,
        "title": "Leave from Porte Bab Aylen exterior boulevard",
        "description": "Walk out of narrow inner lanes to Porte Bab Aylen exterior boulevard (allow 2–6 min on foot from the drivable end of Triq Bab Aylen into eastern riads).",
        "landmarkOrStop": "Porte Bab Aylen exterior boulevard"
      },
      {
        "stepNumber": 2,
        "title": "Confirm the Meter Before Moving",
        "description": "Show the French/Darija driver card and say \"Compteur, afak\" (Meter, please). Expected daytime fare is ~32–52 MAD (+50% after 20:00)."
      },
      {
        "stepNumber": 3,
        "title": "Arrive at Pharmacie Hay Hassani / Avenue d’Essaouira",
        "description": "Keep small coins and 20 MAD notes ready—drivers often claim they cannot break 100 or 200 MAD bills.",
        "landmarkOrStop": "Pharmacie Hay Hassani / Avenue d’Essaouira"
      }
    ],
    "advices": [
      {
        "id": "mk-ba-hh-meter",
        "type": "scam-alert",
        "title": "Skip Meter-Refusing Parked Taxis",
        "message": "If a parked driver refuses the meter and demands over 75 MAD by day (120 MAD at night), step out and hail the next moving beige cab or use Roby/inDrive."
      },
      {
        "id": "mk-ba-hh-night",
        "type": "night",
        "title": "Legal +50% Night Tariff After 20:00",
        "message": "Marrakech petit taxis switch to Tariff 2 (+50%) between 20:00 and 06:00, bringing this trip to roughly 50–80 MAD. Carry small bills for easy payment."
      },
      {
        "id": "mk-ba-hh-hay-hassani-confusion",
        "title": "Check City Pin: Marrakech Hay Hassani",
        "message": "Confirm your map pin is inside Marrakech (next to Massira 1 on Avenue d’Essaouira) and not Casablanca’s Hay Hassani.",
        "type": "warning"
      }
    ],
    "taxiFareCheck": {
      "dayFairMinMad": 32,
      "dayFairMaxMad": 52,
      "nightFairMinMad": 50,
      "nightFairMaxMad": 80,
      "overchargeDayMad": 75,
      "overchargeNightMad": 120,
      "note": "Beige petit taxis must use the meter within Marrakech city limits (+50% Tariff 2 after 20:00)."
    },
    "driverCard": {
      "destinationFrench": "Hay Hassani Marrakech (Av. d’Essaouira)",
      "destinationArabic": "الحي الحسني مراكش (شارع الصويرة)",
      "destinationPhonetic": "Hay Hassani",
      "nearestGateFrench": "Pharmacie Hay Hassani / Av. d’Essaouira",
      "nearestGateArabic": "صيدلية الحي الحسني / شارع الصويرة",
      "meterPhraseFrench": "Le compteur s’il vous plaît",
      "meterPhraseArabic": "شعل الكونتور عافاك",
      "landmarkTipFrench": "À côté de Massira 1, sur la route d’Essaouira"
    },
    "privateTransferRecommendedWhen": "4+ passengers (petit taxis only hold 3), large suitcases, late-night trips, or deep resort pickups.",
    "categoryNotes": {
      "stays": "For hotel or riad moves with rolling suitcases, use a taxi/private car between Porte Bab Aylen exterior boulevard and Pharmacie Hay Hassani / Avenue d’Essaouira and arrange a handcart porter (20–30 MAD) on the Medina side if needed.",
      "eats": "Going out for dinner after 20:00? Budget for the +50% legal night taxi rate (~50–80 MAD) and confirm your ride-app pickup pin on a lit main avenue.",
      "things-to-do": "Expect roughly 19–32 min door-to-door outside peak afternoon rush hour (17:30–19:30).",
      "shops": "Shoppers heading light can use Marrakech Hafila Line 20 for 4–5 MAD, or grab a beige taxi back with bags."
    }
  },
  {
    "id": "marrakech:bab-aylen->mhamid",
    "cityId": "marrakech",
    "fromNeighborhood": "Bab Aylen",
    "toNeighborhood": "M’hamid",
    "bidirectional": true,
    "estimatedDistanceKm": 8.9,
    "summary": "About 8.9 km between Bab Aylen and M’hamid (23–38 min by car). A metered beige petit taxi runs ~40–62 MAD by day (+50% after 20:00). Direct Marrakech Hafila bus (Line 20) costs 4–5 MAD.",
    "options": [
      {
        "id": "mk-ba-mh-taxi",
        "mode": "petit-taxi",
        "label": "Beige Petit Taxi (Metered)",
        "recommended": true,
        "tag": "Best Overall",
        "price": {
          "currency": "MAD",
          "min": 40,
          "max": 62,
          "unit": "per-ride",
          "meterExpected": true,
          "priceNote": "Official meter estimate (~7 MAD min day, ~5–5.5 MAD/km). Parked drivers may quote higher flat rates—flag a moving cab and say \"Compteur, afak.\"",
          "nightSurchargeNote": "+50% legal night tariff after 20:00 (~60–95 MAD).",
          "nightSurchargePercent": 50,
          "nightMin": 60,
          "nightMax": 95,
          "fairPriceThresholdMad": 90
        },
        "durationMinutes": {
          "min": 23,
          "max": 38
        },
        "distanceKm": 8.9,
        "comfort": 4,
        "availability": "always",
        "maxPassengers": 3,
        "luggageFit": "cabin",
        "recommendedForGroups": false,
        "info": "Direct car ride between Porte Bab Aylen exterior boulevard and Qouas / M’hamid 3 (Maatallah) / M’hamid 9. allow 2–6 min on foot from the drivable end of Triq Bab Aylen into eastern riads",
        "pickupPoint": "Porte Bab Aylen exterior boulevard",
        "dropoffPoint": "Qouas / M’hamid 3 (Maatallah) / M’hamid 9"
      },
      {
        "id": "mk-ba-mh-app",
        "mode": "ride-app",
        "label": "Ride-Hailing App (inDrive / Roby / Uber)",
        "recommended": false,
        "tag": "No Haggling",
        "price": {
          "currency": "MAD",
          "min": 45,
          "max": 85,
          "unit": "per-ride",
          "meterExpected": false,
          "priceNote": "inDrive (cash bid) usually sits near 45–65 MAD; Roby adds a ~15 MAD dispatch fee on top of metered taxis; Uber uses licensed cars at higher upfront fares.",
          "nightSurchargeNote": "Late-night demand pushes app fares to ~60–115 MAD.",
          "nightSurchargePercent": 30,
          "nightMin": 60,
          "nightMax": 115,
          "fairPriceThresholdMad": 105
        },
        "durationMinutes": {
          "min": 23,
          "max": 44
        },
        "distanceKm": 8.9,
        "comfort": 4,
        "availability": "frequent",
        "maxPassengers": 4,
        "luggageFit": "cabin",
        "recommendedForGroups": false,
        "operatorsOrApps": [
          "inDrive",
          "Roby",
          "Uber"
        ],
        "info": "Good way to avoid meter arguments. Move 1–2 blocks away from parked taxi stands when calling an inDrive driver.",
        "pickupPoint": "Porte Bab Aylen exterior boulevard",
        "dropoffPoint": "Qouas / M’hamid 3 (Maatallah) / M’hamid 9"
      },
      {
        "id": "mk-ba-mh-bus",
        "mode": "city-bus",
        "label": "Marrakech Hafila City Bus (Line 20)",
        "tag": "Cheapest",
        "price": {
          "currency": "MAD",
          "fixed": 5,
          "unit": "per-person",
          "priceNote": "4–5 MAD paid in cash/coins on board (Marrakech Hafila, formerly ALSA).",
          "nightSurchargeNote": "No reliable late-night service after ~22:00–23:00; switch to a taxi or ride app.",
          "nightSurchargePercent": 0,
          "nightMin": 5,
          "nightMax": 5
        },
        "durationMinutes": {
          "min": 34,
          "max": 54
        },
        "distanceKm": 10.2,
        "comfort": 2,
        "availability": "frequent",
        "maxPassengers": 40,
        "luggageFit": "hand-bag",
        "recommendedForGroups": false,
        "operatorsOrApps": [
          "Marrakech Hafila (Supratours / ONCF)"
        ],
        "info": "Direct urban bus option between Porte Bab Aylen and Qouas / M’hamid 3 / M’hamid 9. Stops are not announced aloud—watch live GPS.",
        "pickupPoint": "Porte Bab Aylen",
        "dropoffPoint": "Qouas / M’hamid 3 / M’hamid 9"
      },
      {
        "id": "mk-ba-mh-private",
        "mode": "private-transfer",
        "label": "Private Car / Minivan (Pre-Booked)",
        "tag": "With Luggage",
        "price": {
          "currency": "MAD",
          "min": 110,
          "max": 170,
          "unit": "per-car",
          "meterExpected": false,
          "priceNote": "Negotiated or pre-booked per car (covers 4–6 passengers and large suitcases). Especially practical when departing outer districts.",
          "nightSurchargeNote": "Slightly higher after 20:00 (~125–205 MAD).",
          "nightSurchargePercent": 15,
          "nightMin": 125,
          "nightMax": 205
        },
        "durationMinutes": {
          "min": 23,
          "max": 38
        },
        "distanceKm": 8.9,
        "comfort": 5,
        "availability": "book-ahead",
        "maxPassengers": 6,
        "luggageFit": "large-suitcases",
        "recommendedForGroups": true,
        "info": "Best choice for 4+ guests (petit taxis only hold 3), heavy suitcases, families, or guaranteed late-night return pickup.",
        "pickupPoint": "Porte Bab Aylen exterior boulevard",
        "dropoffPoint": "Qouas / M’hamid 3 (Maatallah) / M’hamid 9"
      }
    ],
    "guides": [
      {
        "stepNumber": 1,
        "title": "Leave from Porte Bab Aylen exterior boulevard",
        "description": "Walk out of narrow inner lanes to Porte Bab Aylen exterior boulevard (allow 2–6 min on foot from the drivable end of Triq Bab Aylen into eastern riads).",
        "landmarkOrStop": "Porte Bab Aylen exterior boulevard"
      },
      {
        "stepNumber": 2,
        "title": "Confirm the Meter Before Moving",
        "description": "Show the French/Darija driver card and say \"Compteur, afak\" (Meter, please). Expected daytime fare is ~40–62 MAD (+50% after 20:00)."
      },
      {
        "stepNumber": 3,
        "title": "Arrive at Qouas / M’hamid 3 (Maatallah) / M’hamid 9",
        "description": "Keep small coins and 20 MAD notes ready—drivers often claim they cannot break 100 or 200 MAD bills.",
        "landmarkOrStop": "Qouas / M’hamid 3 (Maatallah) / M’hamid 9"
      }
    ],
    "advices": [
      {
        "id": "mk-ba-mh-meter",
        "type": "scam-alert",
        "title": "Skip Meter-Refusing Parked Taxis",
        "message": "If a parked driver refuses the meter and demands over 90 MAD by day (140 MAD at night), step out and hail the next moving beige cab or use Roby/inDrive."
      },
      {
        "id": "mk-ba-mh-night",
        "type": "night",
        "title": "Legal +50% Night Tariff After 20:00",
        "message": "Marrakech petit taxis switch to Tariff 2 (+50%) between 20:00 and 06:00, bringing this trip to roughly 60–95 MAD. Carry small bills for easy payment."
      },
      {
        "id": "mk-ba-mh-mhamid-confusion",
        "title": "Urban M’hamid vs Desert Village",
        "message": "This is Marrakech’s residential M’hamid district south of Menara Airport—not M’hamid El Ghizlane, the Sahara village ~448 km away.",
        "type": "warning"
      }
    ],
    "taxiFareCheck": {
      "dayFairMinMad": 40,
      "dayFairMaxMad": 62,
      "nightFairMinMad": 60,
      "nightFairMaxMad": 95,
      "overchargeDayMad": 90,
      "overchargeNightMad": 140,
      "note": "Beige petit taxis must use the meter within Marrakech city limits (+50% Tariff 2 after 20:00)."
    },
    "driverCard": {
      "destinationFrench": "M’hamid (Qouas / M’hamid 3–9)",
      "destinationArabic": "المحاميد (قواس / المحاميد 3-9)",
      "destinationPhonetic": "El M’hamid",
      "nearestGateFrench": "Qouas / M’hamid 3 (Maatallah)",
      "nearestGateArabic": "قواس / المحاميد 3 (معطى الله)",
      "meterPhraseFrench": "Le compteur s’il vous plaît",
      "meterPhraseArabic": "شعل الكونتور عافاك",
      "landmarkTipFrench": "Quartier urbain après l’aéroport—préciser le numéro (ex. M’hamid 9)"
    },
    "privateTransferRecommendedWhen": "4+ passengers (petit taxis only hold 3), large suitcases, late-night trips, or deep resort pickups.",
    "categoryNotes": {
      "stays": "For hotel or riad moves with rolling suitcases, use a taxi/private car between Porte Bab Aylen exterior boulevard and Qouas / M’hamid 3 (Maatallah) / M’hamid 9 and arrange a handcart porter (20–30 MAD) on the Medina side if needed.",
      "eats": "Going out for dinner after 20:00? Budget for the +50% legal night taxi rate (~60–95 MAD) and confirm your ride-app pickup pin on a lit main avenue.",
      "things-to-do": "Expect roughly 23–38 min door-to-door outside peak afternoon rush hour (17:30–19:30).",
      "shops": "Shoppers heading light can use Marrakech Hafila Line 20 for 4–5 MAD, or grab a beige taxi back with bags."
    }
  },
  {
    "id": "marrakech:bab-aylen->socoma",
    "cityId": "marrakech",
    "fromNeighborhood": "Bab Aylen",
    "toNeighborhood": "Socoma",
    "bidirectional": true,
    "estimatedDistanceKm": 8.7,
    "summary": "About 8.7 km between Bab Aylen and Socoma (22–38 min by car). A metered beige petit taxi runs ~40–60 MAD by day (+50% after 20:00).",
    "options": [
      {
        "id": "mk-ba-soc-taxi",
        "mode": "petit-taxi",
        "label": "Beige Petit Taxi (Metered)",
        "recommended": true,
        "tag": "Best Overall",
        "price": {
          "currency": "MAD",
          "min": 40,
          "max": 60,
          "unit": "per-ride",
          "meterExpected": true,
          "priceNote": "Official meter estimate (~7 MAD min day, ~5–5.5 MAD/km). Parked drivers may quote higher flat rates—flag a moving cab and say \"Compteur, afak.\"",
          "nightSurchargeNote": "+50% legal night tariff after 20:00 (~60–90 MAD).",
          "nightSurchargePercent": 50,
          "nightMin": 60,
          "nightMax": 90,
          "fairPriceThresholdMad": 85
        },
        "durationMinutes": {
          "min": 22,
          "max": 38
        },
        "distanceKm": 8.7,
        "comfort": 4,
        "availability": "always",
        "maxPassengers": 3,
        "luggageFit": "cabin",
        "recommendedForGroups": false,
        "info": "Direct car ride between Porte Bab Aylen exterior boulevard and Mosquée Socoma / Terminus Socoma. allow 2–6 min on foot from the drivable end of Triq Bab Aylen into eastern riads",
        "pickupPoint": "Porte Bab Aylen exterior boulevard",
        "dropoffPoint": "Mosquée Socoma / Terminus Socoma"
      },
      {
        "id": "mk-ba-soc-app",
        "mode": "ride-app",
        "label": "Ride-Hailing App (inDrive / Roby / Uber)",
        "recommended": false,
        "tag": "No Haggling",
        "price": {
          "currency": "MAD",
          "min": 45,
          "max": 80,
          "unit": "per-ride",
          "meterExpected": false,
          "priceNote": "inDrive (cash bid) usually sits near 45–63 MAD; Roby adds a ~15 MAD dispatch fee on top of metered taxis; Uber uses licensed cars at higher upfront fares.",
          "nightSurchargeNote": "Late-night demand pushes app fares to ~60–110 MAD.",
          "nightSurchargePercent": 30,
          "nightMin": 60,
          "nightMax": 110,
          "fairPriceThresholdMad": 100
        },
        "durationMinutes": {
          "min": 22,
          "max": 44
        },
        "distanceKm": 8.7,
        "comfort": 4,
        "availability": "frequent",
        "maxPassengers": 4,
        "luggageFit": "cabin",
        "recommendedForGroups": false,
        "operatorsOrApps": [
          "inDrive",
          "Roby",
          "Uber"
        ],
        "info": "Good way to avoid meter arguments. Move 1–2 blocks away from parked taxi stands when calling an inDrive driver.",
        "pickupPoint": "Porte Bab Aylen exterior boulevard",
        "dropoffPoint": "Mosquée Socoma / Terminus Socoma"
      },
      {
        "id": "mk-ba-soc-bus",
        "mode": "city-bus",
        "label": "Marrakech Hafila City Bus (Transfer via Bab Doukkala or Arset El Bilk)",
        "tag": "Cheapest",
        "price": {
          "currency": "MAD",
          "fixed": 10,
          "unit": "per-person",
          "priceNote": "Requires 2 buses (~4–5 MAD each, cash/coins on board) switching at Bab Doukkala, Place 16 Novembre, or Arset El Bilk.",
          "nightSurchargeNote": "No reliable late-night service after ~22:00–23:00; switch to a taxi or ride app.",
          "nightSurchargePercent": 0,
          "nightMin": 10,
          "nightMax": 10
        },
        "durationMinutes": {
          "min": 49,
          "max": 79
        },
        "distanceKm": 10,
        "comfort": 2,
        "availability": "frequent",
        "maxPassengers": 40,
        "luggageFit": "hand-bag",
        "recommendedForGroups": false,
        "operatorsOrApps": [
          "Marrakech Hafila (Supratours / ONCF)"
        ],
        "info": "Take 2 or 20 toward central Marrakech, then switch to 66. Best for light bags only.",
        "pickupPoint": "Porte Bab Aylen",
        "dropoffPoint": "Terminus Socoma / Mosquée Socoma"
      },
      {
        "id": "mk-ba-soc-private",
        "mode": "private-transfer",
        "label": "Private Car / Minivan (Pre-Booked)",
        "tag": "With Luggage",
        "price": {
          "currency": "MAD",
          "min": 110,
          "max": 170,
          "unit": "per-car",
          "meterExpected": false,
          "priceNote": "Negotiated or pre-booked per car (covers 4–6 passengers and large suitcases). Especially practical when departing outer districts.",
          "nightSurchargeNote": "Slightly higher after 20:00 (~125–205 MAD).",
          "nightSurchargePercent": 15,
          "nightMin": 125,
          "nightMax": 205
        },
        "durationMinutes": {
          "min": 22,
          "max": 38
        },
        "distanceKm": 8.7,
        "comfort": 5,
        "availability": "book-ahead",
        "maxPassengers": 6,
        "luggageFit": "large-suitcases",
        "recommendedForGroups": true,
        "info": "Best choice for 4+ guests (petit taxis only hold 3), heavy suitcases, families, or guaranteed late-night return pickup.",
        "pickupPoint": "Porte Bab Aylen exterior boulevard",
        "dropoffPoint": "Mosquée Socoma / Terminus Socoma"
      }
    ],
    "guides": [
      {
        "stepNumber": 1,
        "title": "Leave from Porte Bab Aylen exterior boulevard",
        "description": "Walk out of narrow inner lanes to Porte Bab Aylen exterior boulevard (allow 2–6 min on foot from the drivable end of Triq Bab Aylen into eastern riads).",
        "landmarkOrStop": "Porte Bab Aylen exterior boulevard"
      },
      {
        "stepNumber": 2,
        "title": "Confirm the Meter Before Moving",
        "description": "Show the French/Darija driver card and say \"Compteur, afak\" (Meter, please). Expected daytime fare is ~40–60 MAD (+50% after 20:00)."
      },
      {
        "stepNumber": 3,
        "title": "Arrive at Mosquée Socoma / Terminus Socoma",
        "description": "Keep small coins and 20 MAD notes ready—drivers often claim they cannot break 100 or 200 MAD bills.",
        "landmarkOrStop": "Mosquée Socoma / Terminus Socoma"
      }
    ],
    "advices": [
      {
        "id": "mk-ba-soc-meter",
        "type": "scam-alert",
        "title": "Skip Meter-Refusing Parked Taxis",
        "message": "If a parked driver refuses the meter and demands over 85 MAD by day (130 MAD at night), step out and hail the next moving beige cab or use Roby/inDrive."
      },
      {
        "id": "mk-ba-soc-night",
        "type": "night",
        "title": "Legal +50% Night Tariff After 20:00",
        "message": "Marrakech petit taxis switch to Tariff 2 (+50%) between 20:00 and 06:00, bringing this trip to roughly 60–90 MAD. Carry small bills for easy payment."
      },
      {
        "id": "mk-ba-soc-return",
        "type": "tip",
        "title": "Plan Your Return Pickup Early",
        "message": "Empty street taxis can be scarce deep inside Socoma. Save your driver’s WhatsApp number, use inDrive/Uber, or walk out to the main boulevard."
      }
    ],
    "taxiFareCheck": {
      "dayFairMinMad": 40,
      "dayFairMaxMad": 60,
      "nightFairMinMad": 60,
      "nightFairMaxMad": 90,
      "overchargeDayMad": 85,
      "overchargeNightMad": 130,
      "note": "Beige petit taxis must use the meter within Marrakech city limits (+50% Tariff 2 after 20:00)."
    },
    "driverCard": {
      "destinationFrench": "Socoma (Mosquée Socoma / Terminus)",
      "destinationArabic": "سوكوما (مسجد سوكوما / المحطة)",
      "destinationPhonetic": "Socoma",
      "nearestGateFrench": "Mosquée Socoma / Terminus Socoma",
      "nearestGateArabic": "مسجد سوكوما / تيرمينيس سوكوما",
      "meterPhraseFrench": "Le compteur s’il vous plaît",
      "meterPhraseArabic": "شعل الكونتور عافاك",
      "landmarkTipFrench": "Près d’Azli et Iziki, terminus du bus 66"
    },
    "privateTransferRecommendedWhen": "4+ passengers (petit taxis only hold 3), large suitcases, late-night trips, or deep resort pickups.",
    "categoryNotes": {
      "stays": "For hotel or riad moves with rolling suitcases, use a taxi/private car between Porte Bab Aylen exterior boulevard and Mosquée Socoma / Terminus Socoma and arrange a handcart porter (20–30 MAD) on the Medina side if needed.",
      "eats": "Going out for dinner after 20:00? Budget for the +50% legal night taxi rate (~60–90 MAD) and confirm your ride-app pickup pin on a lit main avenue.",
      "things-to-do": "Expect roughly 22–38 min door-to-door outside peak afternoon rush hour (17:30–19:30).",
      "shops": "If carrying bulky shopping bags, use a direct petit taxi or ride app rather than switching buses with parcels."
    }
  },
  {
    "id": "marrakech:bab-aylen->iziki",
    "cityId": "marrakech",
    "fromNeighborhood": "Bab Aylen",
    "toNeighborhood": "Iziki",
    "bidirectional": true,
    "estimatedDistanceKm": 9.1,
    "summary": "About 9.1 km between Bab Aylen and Iziki (23–39 min by car). A metered beige petit taxi runs ~40–62 MAD by day (+50% after 20:00).",
    "options": [
      {
        "id": "mk-ba-iz-taxi",
        "mode": "petit-taxi",
        "label": "Beige Petit Taxi (Metered)",
        "recommended": true,
        "tag": "Best Overall",
        "price": {
          "currency": "MAD",
          "min": 40,
          "max": 62,
          "unit": "per-ride",
          "meterExpected": true,
          "priceNote": "Official meter estimate (~7 MAD min day, ~5–5.5 MAD/km). Parked drivers may quote higher flat rates—flag a moving cab and say \"Compteur, afak.\"",
          "nightSurchargeNote": "+50% legal night tariff after 20:00 (~60–95 MAD).",
          "nightSurchargePercent": 50,
          "nightMin": 60,
          "nightMax": 95,
          "fairPriceThresholdMad": 90
        },
        "durationMinutes": {
          "min": 23,
          "max": 39
        },
        "distanceKm": 9.1,
        "comfort": 4,
        "availability": "always",
        "maxPassengers": 3,
        "luggageFit": "cabin",
        "recommendedForGroups": false,
        "info": "Direct car ride between Porte Bab Aylen exterior boulevard and Iziki 1 / Ferran Trab. allow 2–6 min on foot from the drivable end of Triq Bab Aylen into eastern riads",
        "pickupPoint": "Porte Bab Aylen exterior boulevard",
        "dropoffPoint": "Iziki 1 / Ferran Trab"
      },
      {
        "id": "mk-ba-iz-app",
        "mode": "ride-app",
        "label": "Ride-Hailing App (inDrive / Roby / Uber)",
        "recommended": false,
        "tag": "No Haggling",
        "price": {
          "currency": "MAD",
          "min": 45,
          "max": 85,
          "unit": "per-ride",
          "meterExpected": false,
          "priceNote": "inDrive (cash bid) usually sits near 45–65 MAD; Roby adds a ~15 MAD dispatch fee on top of metered taxis; Uber uses licensed cars at higher upfront fares.",
          "nightSurchargeNote": "Late-night demand pushes app fares to ~60–115 MAD.",
          "nightSurchargePercent": 30,
          "nightMin": 60,
          "nightMax": 115,
          "fairPriceThresholdMad": 105
        },
        "durationMinutes": {
          "min": 23,
          "max": 45
        },
        "distanceKm": 9.1,
        "comfort": 4,
        "availability": "frequent",
        "maxPassengers": 4,
        "luggageFit": "cabin",
        "recommendedForGroups": false,
        "operatorsOrApps": [
          "inDrive",
          "Roby",
          "Uber"
        ],
        "info": "Good way to avoid meter arguments. Move 1–2 blocks away from parked taxi stands when calling an inDrive driver.",
        "pickupPoint": "Porte Bab Aylen exterior boulevard",
        "dropoffPoint": "Iziki 1 / Ferran Trab"
      },
      {
        "id": "mk-ba-iz-bus",
        "mode": "city-bus",
        "label": "Marrakech Hafila City Bus (Transfer via Bab Doukkala or Arset El Bilk)",
        "tag": "Cheapest",
        "price": {
          "currency": "MAD",
          "fixed": 10,
          "unit": "per-person",
          "priceNote": "Requires 2 buses (~4–5 MAD each, cash/coins on board) switching at Bab Doukkala, Place 16 Novembre, or Arset El Bilk.",
          "nightSurchargeNote": "No reliable late-night service after ~22:00–23:00; switch to a taxi or ride app.",
          "nightSurchargePercent": 0,
          "nightMin": 10,
          "nightMax": 10
        },
        "durationMinutes": {
          "min": 51,
          "max": 81
        },
        "distanceKm": 10.5,
        "comfort": 2,
        "availability": "frequent",
        "maxPassengers": 40,
        "luggageFit": "hand-bag",
        "recommendedForGroups": false,
        "operatorsOrApps": [
          "Marrakech Hafila (Supratours / ONCF)"
        ],
        "info": "Take 2 or 20 toward central Marrakech, then switch to 5 or 14. Best for light bags only.",
        "pickupPoint": "Porte Bab Aylen",
        "dropoffPoint": "Iziki 1 / Route d’Essaouira"
      },
      {
        "id": "mk-ba-iz-private",
        "mode": "private-transfer",
        "label": "Private Car / Minivan (Pre-Booked)",
        "tag": "With Luggage",
        "price": {
          "currency": "MAD",
          "min": 110,
          "max": 170,
          "unit": "per-car",
          "meterExpected": false,
          "priceNote": "Negotiated or pre-booked per car (covers 4–6 passengers and large suitcases). Especially practical when departing outer districts.",
          "nightSurchargeNote": "Slightly higher after 20:00 (~125–205 MAD).",
          "nightSurchargePercent": 15,
          "nightMin": 125,
          "nightMax": 205
        },
        "durationMinutes": {
          "min": 23,
          "max": 39
        },
        "distanceKm": 9.1,
        "comfort": 5,
        "availability": "book-ahead",
        "maxPassengers": 6,
        "luggageFit": "large-suitcases",
        "recommendedForGroups": true,
        "info": "Best choice for 4+ guests (petit taxis only hold 3), heavy suitcases, families, or guaranteed late-night return pickup.",
        "pickupPoint": "Porte Bab Aylen exterior boulevard",
        "dropoffPoint": "Iziki 1 / Ferran Trab"
      }
    ],
    "guides": [
      {
        "stepNumber": 1,
        "title": "Leave from Porte Bab Aylen exterior boulevard",
        "description": "Walk out of narrow inner lanes to Porte Bab Aylen exterior boulevard (allow 2–6 min on foot from the drivable end of Triq Bab Aylen into eastern riads).",
        "landmarkOrStop": "Porte Bab Aylen exterior boulevard"
      },
      {
        "stepNumber": 2,
        "title": "Confirm the Meter Before Moving",
        "description": "Show the French/Darija driver card and say \"Compteur, afak\" (Meter, please). Expected daytime fare is ~40–62 MAD (+50% after 20:00)."
      },
      {
        "stepNumber": 3,
        "title": "Arrive at Iziki 1 / Ferran Trab",
        "description": "Keep small coins and 20 MAD notes ready—drivers often claim they cannot break 100 or 200 MAD bills.",
        "landmarkOrStop": "Iziki 1 / Ferran Trab"
      }
    ],
    "advices": [
      {
        "id": "mk-ba-iz-meter",
        "type": "scam-alert",
        "title": "Skip Meter-Refusing Parked Taxis",
        "message": "If a parked driver refuses the meter and demands over 90 MAD by day (140 MAD at night), step out and hail the next moving beige cab or use Roby/inDrive."
      },
      {
        "id": "mk-ba-iz-night",
        "type": "night",
        "title": "Legal +50% Night Tariff After 20:00",
        "message": "Marrakech petit taxis switch to Tariff 2 (+50%) between 20:00 and 06:00, bringing this trip to roughly 60–95 MAD. Carry small bills for easy payment."
      },
      {
        "id": "mk-ba-iz-return",
        "type": "tip",
        "title": "Plan Your Return Pickup Early",
        "message": "Empty street taxis can be scarce deep inside Iziki. Save your driver’s WhatsApp number, use inDrive/Uber, or walk out to the main boulevard."
      }
    ],
    "taxiFareCheck": {
      "dayFairMinMad": 40,
      "dayFairMaxMad": 62,
      "nightFairMinMad": 60,
      "nightFairMaxMad": 95,
      "overchargeDayMad": 90,
      "overchargeNightMad": 140,
      "note": "Beige petit taxis must use the meter within Marrakech city limits (+50% Tariff 2 after 20:00)."
    },
    "driverCard": {
      "destinationFrench": "Iziki (Iziki 1 / Ferran Trab)",
      "destinationArabic": "إيزيكي (إيزيكي 1 / فران التراب)",
      "destinationPhonetic": "Iziki",
      "nearestGateFrench": "Iziki 1 / Ferran Trab",
      "nearestGateArabic": "إيزيكي 1 / فران التراب",
      "meterPhraseFrench": "Le compteur s’il vous plaît",
      "meterPhraseArabic": "شعل الكونتور عافاك",
      "landmarkTipFrench": "Route d’Essaouira, juste après Massira / Azli"
    },
    "privateTransferRecommendedWhen": "4+ passengers (petit taxis only hold 3), large suitcases, late-night trips, or deep resort pickups.",
    "categoryNotes": {
      "stays": "For hotel or riad moves with rolling suitcases, use a taxi/private car between Porte Bab Aylen exterior boulevard and Iziki 1 / Ferran Trab and arrange a handcart porter (20–30 MAD) on the Medina side if needed.",
      "eats": "Going out for dinner after 20:00? Budget for the +50% legal night taxi rate (~60–95 MAD) and confirm your ride-app pickup pin on a lit main avenue.",
      "things-to-do": "Expect roughly 23–39 min door-to-door outside peak afternoon rush hour (17:30–19:30).",
      "shops": "If carrying bulky shopping bags, use a direct petit taxi or ride app rather than switching buses with parcels."
    }
  },
  {
    "id": "marrakech:bab-aylen->azli",
    "cityId": "marrakech",
    "fromNeighborhood": "Bab Aylen",
    "toNeighborhood": "Azli",
    "bidirectional": true,
    "estimatedDistanceKm": 7.8,
    "summary": "About 7.8 km between Bab Aylen and Azli (20–35 min by car). A metered beige petit taxi runs ~36–56 MAD by day (+50% after 20:00).",
    "options": [
      {
        "id": "mk-ba-az-taxi",
        "mode": "petit-taxi",
        "label": "Beige Petit Taxi (Metered)",
        "recommended": true,
        "tag": "Best Overall",
        "price": {
          "currency": "MAD",
          "min": 36,
          "max": 56,
          "unit": "per-ride",
          "meterExpected": true,
          "priceNote": "Official meter estimate (~7 MAD min day, ~5–5.5 MAD/km). Parked drivers may quote higher flat rates—flag a moving cab and say \"Compteur, afak.\"",
          "nightSurchargeNote": "+50% legal night tariff after 20:00 (~55–85 MAD).",
          "nightSurchargePercent": 50,
          "nightMin": 55,
          "nightMax": 85,
          "fairPriceThresholdMad": 80
        },
        "durationMinutes": {
          "min": 20,
          "max": 35
        },
        "distanceKm": 7.8,
        "comfort": 4,
        "availability": "always",
        "maxPassengers": 3,
        "luggageFit": "cabin",
        "recommendedForGroups": false,
        "info": "Direct car ride between Porte Bab Aylen exterior boulevard and Souk Azli / Azli Sud. allow 2–6 min on foot from the drivable end of Triq Bab Aylen into eastern riads",
        "pickupPoint": "Porte Bab Aylen exterior boulevard",
        "dropoffPoint": "Souk Azli / Azli Sud"
      },
      {
        "id": "mk-ba-az-app",
        "mode": "ride-app",
        "label": "Ride-Hailing App (inDrive / Roby / Uber)",
        "recommended": false,
        "tag": "No Haggling",
        "price": {
          "currency": "MAD",
          "min": 40,
          "max": 75,
          "unit": "per-ride",
          "meterExpected": false,
          "priceNote": "inDrive (cash bid) usually sits near 40–58 MAD; Roby adds a ~15 MAD dispatch fee on top of metered taxis; Uber uses licensed cars at higher upfront fares.",
          "nightSurchargeNote": "Late-night demand pushes app fares to ~50–100 MAD.",
          "nightSurchargePercent": 30,
          "nightMin": 50,
          "nightMax": 100,
          "fairPriceThresholdMad": 95
        },
        "durationMinutes": {
          "min": 20,
          "max": 41
        },
        "distanceKm": 7.8,
        "comfort": 4,
        "availability": "frequent",
        "maxPassengers": 4,
        "luggageFit": "cabin",
        "recommendedForGroups": false,
        "operatorsOrApps": [
          "inDrive",
          "Roby",
          "Uber"
        ],
        "info": "Good way to avoid meter arguments. Move 1–2 blocks away from parked taxi stands when calling an inDrive driver.",
        "pickupPoint": "Porte Bab Aylen exterior boulevard",
        "dropoffPoint": "Souk Azli / Azli Sud"
      },
      {
        "id": "mk-ba-az-bus",
        "mode": "city-bus",
        "label": "Marrakech Hafila City Bus (Transfer via Bab Doukkala or Arset El Bilk)",
        "tag": "Cheapest",
        "price": {
          "currency": "MAD",
          "fixed": 10,
          "unit": "per-person",
          "priceNote": "Requires 2 buses (~4–5 MAD each, cash/coins on board) switching at Bab Doukkala, Place 16 Novembre, or Arset El Bilk.",
          "nightSurchargeNote": "No reliable late-night service after ~22:00–23:00; switch to a taxi or ride app.",
          "nightSurchargePercent": 0,
          "nightMin": 10,
          "nightMax": 10
        },
        "durationMinutes": {
          "min": 45,
          "max": 75
        },
        "distanceKm": 9,
        "comfort": 2,
        "availability": "frequent",
        "maxPassengers": 40,
        "luggageFit": "hand-bag",
        "recommendedForGroups": false,
        "operatorsOrApps": [
          "Marrakech Hafila (Supratours / ONCF)"
        ],
        "info": "Take 2 or 20 toward central Marrakech, then switch to 5 or 14. Best for light bags only.",
        "pickupPoint": "Porte Bab Aylen",
        "dropoffPoint": "Souk Azli / Azli Sud"
      },
      {
        "id": "mk-ba-az-private",
        "mode": "private-transfer",
        "label": "Private Car / Minivan (Pre-Booked)",
        "tag": "With Luggage",
        "price": {
          "currency": "MAD",
          "min": 100,
          "max": 160,
          "unit": "per-car",
          "meterExpected": false,
          "priceNote": "Negotiated or pre-booked per car (covers 4–6 passengers and large suitcases). Especially practical when departing outer districts.",
          "nightSurchargeNote": "Slightly higher after 20:00 (~115–190 MAD).",
          "nightSurchargePercent": 15,
          "nightMin": 115,
          "nightMax": 190
        },
        "durationMinutes": {
          "min": 20,
          "max": 35
        },
        "distanceKm": 7.8,
        "comfort": 5,
        "availability": "book-ahead",
        "maxPassengers": 6,
        "luggageFit": "large-suitcases",
        "recommendedForGroups": true,
        "info": "Best choice for 4+ guests (petit taxis only hold 3), heavy suitcases, families, or guaranteed late-night return pickup.",
        "pickupPoint": "Porte Bab Aylen exterior boulevard",
        "dropoffPoint": "Souk Azli / Azli Sud"
      }
    ],
    "guides": [
      {
        "stepNumber": 1,
        "title": "Leave from Porte Bab Aylen exterior boulevard",
        "description": "Walk out of narrow inner lanes to Porte Bab Aylen exterior boulevard (allow 2–6 min on foot from the drivable end of Triq Bab Aylen into eastern riads).",
        "landmarkOrStop": "Porte Bab Aylen exterior boulevard"
      },
      {
        "stepNumber": 2,
        "title": "Confirm the Meter Before Moving",
        "description": "Show the French/Darija driver card and say \"Compteur, afak\" (Meter, please). Expected daytime fare is ~36–56 MAD (+50% after 20:00)."
      },
      {
        "stepNumber": 3,
        "title": "Arrive at Souk Azli / Azli Sud",
        "description": "Keep small coins and 20 MAD notes ready—drivers often claim they cannot break 100 or 200 MAD bills.",
        "landmarkOrStop": "Souk Azli / Azli Sud"
      }
    ],
    "advices": [
      {
        "id": "mk-ba-az-meter",
        "type": "scam-alert",
        "title": "Skip Meter-Refusing Parked Taxis",
        "message": "If a parked driver refuses the meter and demands over 80 MAD by day (125 MAD at night), step out and hail the next moving beige cab or use Roby/inDrive."
      },
      {
        "id": "mk-ba-az-night",
        "type": "night",
        "title": "Legal +50% Night Tariff After 20:00",
        "message": "Marrakech petit taxis switch to Tariff 2 (+50%) between 20:00 and 06:00, bringing this trip to roughly 55–85 MAD. Carry small bills for easy payment."
      },
      {
        "id": "mk-ba-az-return",
        "type": "tip",
        "title": "Plan Your Return Pickup Early",
        "message": "Empty street taxis can be scarce deep inside Azli. Save your driver’s WhatsApp number, use inDrive/Uber, or walk out to the main boulevard."
      }
    ],
    "taxiFareCheck": {
      "dayFairMinMad": 36,
      "dayFairMaxMad": 56,
      "nightFairMinMad": 55,
      "nightFairMaxMad": 85,
      "overchargeDayMad": 80,
      "overchargeNightMad": 125,
      "note": "Beige petit taxis must use the meter within Marrakech city limits (+50% Tariff 2 after 20:00)."
    },
    "driverCard": {
      "destinationFrench": "Azli (Souk Azli / Azli Sud)",
      "destinationArabic": "أزلي (سوق أزلي / أزلي الجنوبي)",
      "destinationPhonetic": "Azli",
      "nearestGateFrench": "Souk Azli / Azli Sud",
      "nearestGateArabic": "سوق أزلي / أزلي الجنوبي",
      "meterPhraseFrench": "Le compteur s’il vous plaît",
      "meterPhraseArabic": "شعل الكونتور عافاك",
      "landmarkTipFrench": "Près d’Iziki et Hay Hassani, côté Souk Azli"
    },
    "privateTransferRecommendedWhen": "4+ passengers (petit taxis only hold 3), large suitcases, late-night trips, or deep resort pickups.",
    "categoryNotes": {
      "stays": "For hotel or riad moves with rolling suitcases, use a taxi/private car between Porte Bab Aylen exterior boulevard and Souk Azli / Azli Sud and arrange a handcart porter (20–30 MAD) on the Medina side if needed.",
      "eats": "Going out for dinner after 20:00? Budget for the +50% legal night taxi rate (~55–85 MAD) and confirm your ride-app pickup pin on a lit main avenue.",
      "things-to-do": "Expect roughly 20–35 min door-to-door outside peak afternoon rush hour (17:30–19:30).",
      "shops": "If carrying bulky shopping bags, use a direct petit taxi or ride app rather than switching buses with parcels."
    }
  },
  {
    "id": "marrakech:daoudiate->mabrouka",
    "cityId": "marrakech",
    "fromNeighborhood": "Daoudiate",
    "toNeighborhood": "Mabrouka",
    "bidirectional": true,
    "estimatedDistanceKm": 2.9,
    "summary": "About 2.9 km between Daoudiate and Mabrouka (8–15 min by car). A metered beige petit taxi runs ~18–28 MAD by day (+50% after 20:00).",
    "options": [
      {
        "id": "mk-dao-mab-walk",
        "mode": "walk",
        "label": "Walk between Daoudiate and Mabrouka",
        "recommended": false,
        "tag": "Cheapest",
        "price": {
          "currency": "MAD",
          "fixed": 0,
          "unit": "per-person",
          "priceNote": "Free on foot.",
          "nightMin": 0,
          "nightMax": 0,
          "nightSurchargePercent": 0
        },
        "durationMinutes": {
          "min": 35,
          "max": 44
        },
        "distanceKm": 2.9,
        "comfort": 3,
        "availability": "always",
        "maxPassengers": 10,
        "luggageFit": "hand-bag",
        "recommendedForGroups": false,
        "info": "Straightforward 35–44 min urban walk linking Avenue Allal El Fassi / Piscine Municipale / Takadoum and Hay Mabrouka / Route de Safi (near Sidi Ghanem). Avoid midday heat in summer.",
        "pickupPoint": "Avenue Allal El Fassi (Daoudiate)",
        "dropoffPoint": "Hay Mabrouka / Route de Safi (near Sidi Ghanem)"
      },
      {
        "id": "mk-dao-mab-taxi",
        "mode": "petit-taxi",
        "label": "Beige Petit Taxi (Metered)",
        "recommended": true,
        "tag": "Best Overall",
        "price": {
          "currency": "MAD",
          "min": 18,
          "max": 28,
          "unit": "per-ride",
          "meterExpected": true,
          "priceNote": "Official meter estimate (~7 MAD min day, ~5–5.5 MAD/km). Parked drivers may quote higher flat rates—flag a moving cab and say \"Compteur, afak.\"",
          "nightSurchargeNote": "+50% legal night tariff after 20:00 (~25–40 MAD).",
          "nightSurchargePercent": 50,
          "nightMin": 25,
          "nightMax": 40,
          "fairPriceThresholdMad": 45
        },
        "durationMinutes": {
          "min": 8,
          "max": 15
        },
        "distanceKm": 2.9,
        "comfort": 4,
        "availability": "always",
        "maxPassengers": 3,
        "luggageFit": "cabin",
        "recommendedForGroups": false,
        "info": "Door-to-door boulevard ride between Daoudiate and Mabrouka. Max 3 passengers per petit taxi.",
        "pickupPoint": "Avenue Allal El Fassi (Daoudiate)",
        "dropoffPoint": "Hay Mabrouka / Route de Safi (near Sidi Ghanem)"
      },
      {
        "id": "mk-dao-mab-app",
        "mode": "ride-app",
        "label": "Ride-Hailing App (inDrive / Roby / Uber)",
        "recommended": false,
        "tag": "No Haggling",
        "price": {
          "currency": "MAD",
          "min": 20,
          "max": 40,
          "unit": "per-ride",
          "meterExpected": false,
          "priceNote": "inDrive (cash bid) usually sits near 20–30 MAD; Roby adds a ~15 MAD dispatch fee on top of metered taxis; Uber uses licensed cars at higher upfront fares.",
          "nightSurchargeNote": "Late-night demand pushes app fares to ~25–55 MAD.",
          "nightSurchargePercent": 30,
          "nightMin": 25,
          "nightMax": 55,
          "fairPriceThresholdMad": 50
        },
        "durationMinutes": {
          "min": 8,
          "max": 21
        },
        "distanceKm": 2.9,
        "comfort": 4,
        "availability": "frequent",
        "maxPassengers": 4,
        "luggageFit": "cabin",
        "recommendedForGroups": false,
        "operatorsOrApps": [
          "inDrive",
          "Roby",
          "Uber"
        ],
        "info": "Good way to avoid meter arguments. Move 1–2 blocks away from parked taxi stands when calling an inDrive driver.",
        "pickupPoint": "Avenue Allal El Fassi (Daoudiate)",
        "dropoffPoint": "Hay Mabrouka / Route de Safi (near Sidi Ghanem)"
      },
      {
        "id": "mk-dao-mab-bus",
        "mode": "city-bus",
        "label": "Marrakech Hafila City Bus (Transfer via Bab Doukkala or Arset El Bilk)",
        "tag": "Cheapest",
        "price": {
          "currency": "MAD",
          "fixed": 10,
          "unit": "per-person",
          "priceNote": "Requires 2 buses (~4–5 MAD each, cash/coins on board) switching at Bab Doukkala, Place 16 Novembre, or Arset El Bilk.",
          "nightSurchargeNote": "No reliable late-night service after ~22:00–23:00; switch to a taxi or ride app.",
          "nightSurchargePercent": 0,
          "nightMin": 10,
          "nightMax": 10
        },
        "durationMinutes": {
          "min": 25,
          "max": 55
        },
        "distanceKm": 3.3,
        "comfort": 2,
        "availability": "frequent",
        "maxPassengers": 40,
        "luggageFit": "hand-bag",
        "recommendedForGroups": false,
        "operatorsOrApps": [
          "Marrakech Hafila (Supratours / ONCF)"
        ],
        "info": "Take 2 or 4 toward central Marrakech, then switch to 15. Best for light bags only.",
        "pickupPoint": "Takadoum / Avenue Allal El Fassi",
        "dropoffPoint": "Attijari Sidi Ghanem / Route de Safi"
      }
    ],
    "guides": [
      {
        "stepNumber": 1,
        "title": "Leave from Avenue Allal El Fassi (Daoudiate)",
        "description": "Step onto a main moving avenue near Avenue Allal El Fassi (Daoudiate)—avoid standing directly next to parked taxi ranks if calling a ride app.",
        "landmarkOrStop": "Avenue Allal El Fassi (Daoudiate)"
      },
      {
        "stepNumber": 2,
        "title": "Confirm the Meter Before Moving",
        "description": "Show the French/Darija driver card and say \"Compteur, afak\" (Meter, please). Expected daytime fare is ~18–28 MAD (+50% after 20:00)."
      },
      {
        "stepNumber": 3,
        "title": "Arrive at Hay Mabrouka / Route de Safi (near Sidi Ghanem)",
        "description": "Keep small coins and 20 MAD notes ready—drivers often claim they cannot break 100 or 200 MAD bills.",
        "landmarkOrStop": "Hay Mabrouka / Route de Safi (near Sidi Ghanem)"
      }
    ],
    "advices": [
      {
        "id": "mk-dao-mab-meter",
        "type": "scam-alert",
        "title": "Skip Meter-Refusing Parked Taxis",
        "message": "If a parked driver refuses the meter and demands over 45 MAD by day (65 MAD at night), step out and hail the next moving beige cab or use Roby/inDrive."
      },
      {
        "id": "mk-dao-mab-night",
        "type": "night",
        "title": "Legal +50% Night Tariff After 20:00",
        "message": "Marrakech petit taxis switch to Tariff 2 (+50%) between 20:00 and 06:00, bringing this trip to roughly 25–40 MAD. Carry small bills for easy payment."
      },
      {
        "id": "mk-dao-mab-mabrouka-confusion",
        "title": "Do Not Confuse Hay Mabrouka with Riad Mabrouka",
        "message": "Hay Mabrouka sits on Route de Safi near Sidi Ghanem in northwest Marrakech—it is completely separate from Riad Mabrouka inside the Medina.",
        "type": "warning"
      }
    ],
    "taxiFareCheck": {
      "dayFairMinMad": 18,
      "dayFairMaxMad": 28,
      "nightFairMinMad": 25,
      "nightFairMaxMad": 40,
      "overchargeDayMad": 45,
      "overchargeNightMad": 65,
      "note": "Beige petit taxis must use the meter within Marrakech city limits (+50% Tariff 2 after 20:00)."
    },
    "driverCard": {
      "destinationFrench": "Hay Mabrouka (Route de Safi / près Sidi Ghanem)",
      "destinationArabic": "حي مبروكة (طريق آسفي / قرب سيدي غانم)",
      "destinationPhonetic": "Hay Mabrouka",
      "nearestGateFrench": "Route de Safi / Attijari Sidi Ghanem",
      "nearestGateArabic": "طريق آسفي / التجاري سيدي غانم",
      "meterPhraseFrench": "Le compteur s’il vous plaît",
      "meterPhraseArabic": "شعل الكونتور عافاك",
      "landmarkTipFrench": "Hay Mabrouka (Route de Safi), PAS le Riad Mabrouka en Médina"
    },
    "categoryNotes": {
      "stays": "Full vehicle access on both ends makes door-to-door luggage transfers easy—use a private car or minivan if carrying 3+ big suitcases or travelling with 4+ guests.",
      "eats": "Going out for dinner after 20:00? Budget for the +50% legal night taxi rate (~25–40 MAD) and confirm your ride-app pickup pin on a lit main avenue.",
      "things-to-do": "Expect roughly 8–15 min door-to-door outside peak afternoon rush hour (17:30–19:30).",
      "shops": "If carrying bulky shopping bags, use a direct petit taxi or ride app rather than switching buses with parcels."
    }
  },
  {
    "id": "marrakech:daoudiate->massira-1-3",
    "cityId": "marrakech",
    "fromNeighborhood": "Daoudiate",
    "toNeighborhood": "Massira (1-3)",
    "bidirectional": true,
    "estimatedDistanceKm": 6.9,
    "summary": "About 6.9 km between Daoudiate and Massira (1-3) (16–28 min by car). A metered beige petit taxi runs ~32–50 MAD by day (+50% after 20:00).",
    "options": [
      {
        "id": "mk-dao-mas-taxi",
        "mode": "petit-taxi",
        "label": "Beige Petit Taxi (Metered)",
        "recommended": true,
        "tag": "Best Overall",
        "price": {
          "currency": "MAD",
          "min": 32,
          "max": 50,
          "unit": "per-ride",
          "meterExpected": true,
          "priceNote": "Official meter estimate (~7 MAD min day, ~5–5.5 MAD/km). Parked drivers may quote higher flat rates—flag a moving cab and say \"Compteur, afak.\"",
          "nightSurchargeNote": "+50% legal night tariff after 20:00 (~50–75 MAD).",
          "nightSurchargePercent": 50,
          "nightMin": 50,
          "nightMax": 75,
          "fairPriceThresholdMad": 75
        },
        "durationMinutes": {
          "min": 16,
          "max": 28
        },
        "distanceKm": 6.9,
        "comfort": 4,
        "availability": "always",
        "maxPassengers": 3,
        "luggageFit": "cabin",
        "recommendedForGroups": false,
        "info": "Door-to-door boulevard ride between Daoudiate and Massira (1-3). Max 3 passengers per petit taxi.",
        "pickupPoint": "Avenue Allal El Fassi (Daoudiate)",
        "dropoffPoint": "Massira 1 / Massira 3 / Rond-point Doha"
      },
      {
        "id": "mk-dao-mas-app",
        "mode": "ride-app",
        "label": "Ride-Hailing App (inDrive / Roby / Uber)",
        "recommended": false,
        "tag": "No Haggling",
        "price": {
          "currency": "MAD",
          "min": 35,
          "max": 70,
          "unit": "per-ride",
          "meterExpected": false,
          "priceNote": "inDrive (cash bid) usually sits near 35–53 MAD; Roby adds a ~15 MAD dispatch fee on top of metered taxis; Uber uses licensed cars at higher upfront fares.",
          "nightSurchargeNote": "Late-night demand pushes app fares to ~45–95 MAD.",
          "nightSurchargePercent": 30,
          "nightMin": 45,
          "nightMax": 95,
          "fairPriceThresholdMad": 90
        },
        "durationMinutes": {
          "min": 16,
          "max": 34
        },
        "distanceKm": 6.9,
        "comfort": 4,
        "availability": "frequent",
        "maxPassengers": 4,
        "luggageFit": "cabin",
        "recommendedForGroups": false,
        "operatorsOrApps": [
          "inDrive",
          "Roby",
          "Uber"
        ],
        "info": "Good way to avoid meter arguments. Move 1–2 blocks away from parked taxi stands when calling an inDrive driver.",
        "pickupPoint": "Avenue Allal El Fassi (Daoudiate)",
        "dropoffPoint": "Massira 1 / Massira 3 / Rond-point Doha"
      },
      {
        "id": "mk-dao-mas-bus",
        "mode": "city-bus",
        "label": "Marrakech Hafila City Bus (Transfer via Bab Doukkala or Arset El Bilk)",
        "tag": "Cheapest",
        "price": {
          "currency": "MAD",
          "fixed": 10,
          "unit": "per-person",
          "priceNote": "Requires 2 buses (~4–5 MAD each, cash/coins on board) switching at Bab Doukkala, Place 16 Novembre, or Arset El Bilk.",
          "nightSurchargeNote": "No reliable late-night service after ~22:00–23:00; switch to a taxi or ride app.",
          "nightSurchargePercent": 0,
          "nightMin": 10,
          "nightMax": 10
        },
        "durationMinutes": {
          "min": 41,
          "max": 71
        },
        "distanceKm": 7.9,
        "comfort": 2,
        "availability": "frequent",
        "maxPassengers": 40,
        "luggageFit": "hand-bag",
        "recommendedForGroups": false,
        "operatorsOrApps": [
          "Marrakech Hafila (Supratours / ONCF)"
        ],
        "info": "Take 2 or 4 toward central Marrakech, then switch to 5 or 6. Best for light bags only.",
        "pickupPoint": "Takadoum / Avenue Allal El Fassi",
        "dropoffPoint": "Rond-point Doha / Massira 3"
      },
      {
        "id": "mk-dao-mas-private",
        "mode": "private-transfer",
        "label": "Private Car / Minivan (Pre-Booked)",
        "tag": "With Luggage",
        "price": {
          "currency": "MAD",
          "min": 90,
          "max": 150,
          "unit": "per-car",
          "meterExpected": false,
          "priceNote": "Negotiated or pre-booked per car (covers 4–6 passengers and large suitcases). Especially practical when departing outer districts.",
          "nightSurchargeNote": "Slightly higher after 20:00 (~105–180 MAD).",
          "nightSurchargePercent": 15,
          "nightMin": 105,
          "nightMax": 180
        },
        "durationMinutes": {
          "min": 16,
          "max": 28
        },
        "distanceKm": 6.9,
        "comfort": 5,
        "availability": "book-ahead",
        "maxPassengers": 6,
        "luggageFit": "large-suitcases",
        "recommendedForGroups": true,
        "info": "Best choice for 4+ guests (petit taxis only hold 3), heavy suitcases, families, or guaranteed late-night return pickup.",
        "pickupPoint": "Avenue Allal El Fassi (Daoudiate)",
        "dropoffPoint": "Massira 1 / Massira 3 / Rond-point Doha"
      }
    ],
    "guides": [
      {
        "stepNumber": 1,
        "title": "Leave from Avenue Allal El Fassi (Daoudiate)",
        "description": "Step onto a main moving avenue near Avenue Allal El Fassi (Daoudiate)—avoid standing directly next to parked taxi ranks if calling a ride app.",
        "landmarkOrStop": "Avenue Allal El Fassi (Daoudiate)"
      },
      {
        "stepNumber": 2,
        "title": "Confirm the Meter Before Moving",
        "description": "Show the French/Darija driver card and say \"Compteur, afak\" (Meter, please). Expected daytime fare is ~32–50 MAD (+50% after 20:00)."
      },
      {
        "stepNumber": 3,
        "title": "Arrive at Massira 1 / Massira 3 / Rond-point Doha",
        "description": "Keep small coins and 20 MAD notes ready—drivers often claim they cannot break 100 or 200 MAD bills.",
        "landmarkOrStop": "Massira 1 / Massira 3 / Rond-point Doha"
      }
    ],
    "advices": [
      {
        "id": "mk-dao-mas-meter",
        "type": "scam-alert",
        "title": "Skip Meter-Refusing Parked Taxis",
        "message": "If a parked driver refuses the meter and demands over 75 MAD by day (110 MAD at night), step out and hail the next moving beige cab or use Roby/inDrive."
      },
      {
        "id": "mk-dao-mas-night",
        "type": "night",
        "title": "Legal +50% Night Tariff After 20:00",
        "message": "Marrakech petit taxis switch to Tariff 2 (+50%) between 20:00 and 06:00, bringing this trip to roughly 50–75 MAD. Carry small bills for easy payment."
      }
    ],
    "taxiFareCheck": {
      "dayFairMinMad": 32,
      "dayFairMaxMad": 50,
      "nightFairMinMad": 50,
      "nightFairMaxMad": 75,
      "overchargeDayMad": 75,
      "overchargeNightMad": 110,
      "note": "Beige petit taxis must use the meter within Marrakech city limits (+50% Tariff 2 after 20:00)."
    },
    "driverCard": {
      "destinationFrench": "Al Massira 1-3 (Rond-point Doha)",
      "destinationArabic": "المسيرة 1-3 (مدارة الضحى)",
      "destinationPhonetic": "Al Massira",
      "nearestGateFrench": "Massira 1 / Massira 3 / Rond-point Doha",
      "nearestGateArabic": "المسيرة 1 / المسيرة 3 / مدارة الضحى",
      "meterPhraseFrench": "Le compteur s’il vous plaît",
      "meterPhraseArabic": "شعل الكونتور عافاك",
      "landmarkTipFrench": "Préciser Massira 1, 2 ou 3 selon votre adresse"
    },
    "privateTransferRecommendedWhen": "4+ passengers (petit taxis only hold 3), large suitcases, late-night trips, or deep resort pickups.",
    "categoryNotes": {
      "stays": "Full vehicle access on both ends makes door-to-door luggage transfers easy—use a private car or minivan if carrying 3+ big suitcases or travelling with 4+ guests.",
      "eats": "Going out for dinner after 20:00? Budget for the +50% legal night taxi rate (~50–75 MAD) and confirm your ride-app pickup pin on a lit main avenue.",
      "things-to-do": "Expect roughly 16–28 min door-to-door outside peak afternoon rush hour (17:30–19:30).",
      "shops": "If carrying bulky shopping bags, use a direct petit taxi or ride app rather than switching buses with parcels."
    }
  },
  {
    "id": "marrakech:daoudiate->hay-hassani",
    "cityId": "marrakech",
    "fromNeighborhood": "Daoudiate",
    "toNeighborhood": "Hay Hassani",
    "bidirectional": true,
    "estimatedDistanceKm": 6.5,
    "summary": "About 6.5 km between Daoudiate and Hay Hassani (16–27 min by car). A metered beige petit taxi runs ~30–48 MAD by day (+50% after 20:00).",
    "options": [
      {
        "id": "mk-dao-hh-taxi",
        "mode": "petit-taxi",
        "label": "Beige Petit Taxi (Metered)",
        "recommended": true,
        "tag": "Best Overall",
        "price": {
          "currency": "MAD",
          "min": 30,
          "max": 48,
          "unit": "per-ride",
          "meterExpected": true,
          "priceNote": "Official meter estimate (~7 MAD min day, ~5–5.5 MAD/km). Parked drivers may quote higher flat rates—flag a moving cab and say \"Compteur, afak.\"",
          "nightSurchargeNote": "+50% legal night tariff after 20:00 (~45–70 MAD).",
          "nightSurchargePercent": 50,
          "nightMin": 45,
          "nightMax": 70,
          "fairPriceThresholdMad": 70
        },
        "durationMinutes": {
          "min": 16,
          "max": 27
        },
        "distanceKm": 6.5,
        "comfort": 4,
        "availability": "always",
        "maxPassengers": 3,
        "luggageFit": "cabin",
        "recommendedForGroups": false,
        "info": "Door-to-door boulevard ride between Daoudiate and Hay Hassani. Max 3 passengers per petit taxi.",
        "pickupPoint": "Avenue Allal El Fassi (Daoudiate)",
        "dropoffPoint": "Pharmacie Hay Hassani / Avenue d’Essaouira"
      },
      {
        "id": "mk-dao-hh-app",
        "mode": "ride-app",
        "label": "Ride-Hailing App (inDrive / Roby / Uber)",
        "recommended": false,
        "tag": "No Haggling",
        "price": {
          "currency": "MAD",
          "min": 35,
          "max": 65,
          "unit": "per-ride",
          "meterExpected": false,
          "priceNote": "inDrive (cash bid) usually sits near 35–50 MAD; Roby adds a ~15 MAD dispatch fee on top of metered taxis; Uber uses licensed cars at higher upfront fares.",
          "nightSurchargeNote": "Late-night demand pushes app fares to ~45–90 MAD.",
          "nightSurchargePercent": 30,
          "nightMin": 45,
          "nightMax": 90,
          "fairPriceThresholdMad": 80
        },
        "durationMinutes": {
          "min": 16,
          "max": 33
        },
        "distanceKm": 6.5,
        "comfort": 4,
        "availability": "frequent",
        "maxPassengers": 4,
        "luggageFit": "cabin",
        "recommendedForGroups": false,
        "operatorsOrApps": [
          "inDrive",
          "Roby",
          "Uber"
        ],
        "info": "Good way to avoid meter arguments. Move 1–2 blocks away from parked taxi stands when calling an inDrive driver.",
        "pickupPoint": "Avenue Allal El Fassi (Daoudiate)",
        "dropoffPoint": "Pharmacie Hay Hassani / Avenue d’Essaouira"
      },
      {
        "id": "mk-dao-hh-bus",
        "mode": "city-bus",
        "label": "Marrakech Hafila City Bus (Transfer via Bab Doukkala or Arset El Bilk)",
        "tag": "Cheapest",
        "price": {
          "currency": "MAD",
          "fixed": 10,
          "unit": "per-person",
          "priceNote": "Requires 2 buses (~4–5 MAD each, cash/coins on board) switching at Bab Doukkala, Place 16 Novembre, or Arset El Bilk.",
          "nightSurchargeNote": "No reliable late-night service after ~22:00–23:00; switch to a taxi or ride app.",
          "nightSurchargePercent": 0,
          "nightMin": 10,
          "nightMax": 10
        },
        "durationMinutes": {
          "min": 39,
          "max": 69
        },
        "distanceKm": 7.5,
        "comfort": 2,
        "availability": "frequent",
        "maxPassengers": 40,
        "luggageFit": "hand-bag",
        "recommendedForGroups": false,
        "operatorsOrApps": [
          "Marrakech Hafila (Supratours / ONCF)"
        ],
        "info": "Take 2 or 4 toward central Marrakech, then switch to 5 or 20. Best for light bags only.",
        "pickupPoint": "Takadoum / Avenue Allal El Fassi",
        "dropoffPoint": "Hay Hassani / Avenue d’Essaouira"
      },
      {
        "id": "mk-dao-hh-private",
        "mode": "private-transfer",
        "label": "Private Car / Minivan (Pre-Booked)",
        "tag": "With Luggage",
        "price": {
          "currency": "MAD",
          "min": 90,
          "max": 150,
          "unit": "per-car",
          "meterExpected": false,
          "priceNote": "Negotiated or pre-booked per car (covers 4–6 passengers and large suitcases). Especially practical when departing outer districts.",
          "nightSurchargeNote": "Slightly higher after 20:00 (~105–180 MAD).",
          "nightSurchargePercent": 15,
          "nightMin": 105,
          "nightMax": 180
        },
        "durationMinutes": {
          "min": 16,
          "max": 27
        },
        "distanceKm": 6.5,
        "comfort": 5,
        "availability": "book-ahead",
        "maxPassengers": 6,
        "luggageFit": "large-suitcases",
        "recommendedForGroups": true,
        "info": "Best choice for 4+ guests (petit taxis only hold 3), heavy suitcases, families, or guaranteed late-night return pickup.",
        "pickupPoint": "Avenue Allal El Fassi (Daoudiate)",
        "dropoffPoint": "Pharmacie Hay Hassani / Avenue d’Essaouira"
      }
    ],
    "guides": [
      {
        "stepNumber": 1,
        "title": "Leave from Avenue Allal El Fassi (Daoudiate)",
        "description": "Step onto a main moving avenue near Avenue Allal El Fassi (Daoudiate)—avoid standing directly next to parked taxi ranks if calling a ride app.",
        "landmarkOrStop": "Avenue Allal El Fassi (Daoudiate)"
      },
      {
        "stepNumber": 2,
        "title": "Confirm the Meter Before Moving",
        "description": "Show the French/Darija driver card and say \"Compteur, afak\" (Meter, please). Expected daytime fare is ~30–48 MAD (+50% after 20:00)."
      },
      {
        "stepNumber": 3,
        "title": "Arrive at Pharmacie Hay Hassani / Avenue d’Essaouira",
        "description": "Keep small coins and 20 MAD notes ready—drivers often claim they cannot break 100 or 200 MAD bills.",
        "landmarkOrStop": "Pharmacie Hay Hassani / Avenue d’Essaouira"
      }
    ],
    "advices": [
      {
        "id": "mk-dao-hh-meter",
        "type": "scam-alert",
        "title": "Skip Meter-Refusing Parked Taxis",
        "message": "If a parked driver refuses the meter and demands over 70 MAD by day (105 MAD at night), step out and hail the next moving beige cab or use Roby/inDrive."
      },
      {
        "id": "mk-dao-hh-night",
        "type": "night",
        "title": "Legal +50% Night Tariff After 20:00",
        "message": "Marrakech petit taxis switch to Tariff 2 (+50%) between 20:00 and 06:00, bringing this trip to roughly 45–70 MAD. Carry small bills for easy payment."
      },
      {
        "id": "mk-dao-hh-hay-hassani-confusion",
        "title": "Check City Pin: Marrakech Hay Hassani",
        "message": "Confirm your map pin is inside Marrakech (next to Massira 1 on Avenue d’Essaouira) and not Casablanca’s Hay Hassani.",
        "type": "warning"
      }
    ],
    "taxiFareCheck": {
      "dayFairMinMad": 30,
      "dayFairMaxMad": 48,
      "nightFairMinMad": 45,
      "nightFairMaxMad": 70,
      "overchargeDayMad": 70,
      "overchargeNightMad": 105,
      "note": "Beige petit taxis must use the meter within Marrakech city limits (+50% Tariff 2 after 20:00)."
    },
    "driverCard": {
      "destinationFrench": "Hay Hassani Marrakech (Av. d’Essaouira)",
      "destinationArabic": "الحي الحسني مراكش (شارع الصويرة)",
      "destinationPhonetic": "Hay Hassani",
      "nearestGateFrench": "Pharmacie Hay Hassani / Av. d’Essaouira",
      "nearestGateArabic": "صيدلية الحي الحسني / شارع الصويرة",
      "meterPhraseFrench": "Le compteur s’il vous plaît",
      "meterPhraseArabic": "شعل الكونتور عافاك",
      "landmarkTipFrench": "À côté de Massira 1, sur la route d’Essaouira"
    },
    "privateTransferRecommendedWhen": "4+ passengers (petit taxis only hold 3), large suitcases, late-night trips, or deep resort pickups.",
    "categoryNotes": {
      "stays": "Full vehicle access on both ends makes door-to-door luggage transfers easy—use a private car or minivan if carrying 3+ big suitcases or travelling with 4+ guests.",
      "eats": "Going out for dinner after 20:00? Budget for the +50% legal night taxi rate (~45–70 MAD) and confirm your ride-app pickup pin on a lit main avenue.",
      "things-to-do": "Expect roughly 16–27 min door-to-door outside peak afternoon rush hour (17:30–19:30).",
      "shops": "If carrying bulky shopping bags, use a direct petit taxi or ride app rather than switching buses with parcels."
    }
  },
  {
    "id": "marrakech:daoudiate->mhamid",
    "cityId": "marrakech",
    "fromNeighborhood": "Daoudiate",
    "toNeighborhood": "M’hamid",
    "bidirectional": true,
    "estimatedDistanceKm": 10.2,
    "summary": "About 10.2 km between Daoudiate and M’hamid (23–40 min by car). A metered beige petit taxi runs ~44–70 MAD by day (+50% after 20:00).",
    "options": [
      {
        "id": "mk-dao-mh-taxi",
        "mode": "petit-taxi",
        "label": "Beige Petit Taxi (Metered)",
        "recommended": true,
        "tag": "Best Overall",
        "price": {
          "currency": "MAD",
          "min": 44,
          "max": 70,
          "unit": "per-ride",
          "meterExpected": true,
          "priceNote": "Official meter estimate (~7 MAD min day, ~5–5.5 MAD/km). Parked drivers may quote higher flat rates—flag a moving cab and say \"Compteur, afak.\"",
          "nightSurchargeNote": "+50% legal night tariff after 20:00 (~65–105 MAD).",
          "nightSurchargePercent": 50,
          "nightMin": 65,
          "nightMax": 105,
          "fairPriceThresholdMad": 100
        },
        "durationMinutes": {
          "min": 23,
          "max": 40
        },
        "distanceKm": 10.2,
        "comfort": 4,
        "availability": "always",
        "maxPassengers": 3,
        "luggageFit": "cabin",
        "recommendedForGroups": false,
        "info": "Door-to-door boulevard ride between Daoudiate and M’hamid. Max 3 passengers per petit taxi.",
        "pickupPoint": "Avenue Allal El Fassi (Daoudiate)",
        "dropoffPoint": "Qouas / M’hamid 3 (Maatallah) / M’hamid 9"
      },
      {
        "id": "mk-dao-mh-app",
        "mode": "ride-app",
        "label": "Ride-Hailing App (inDrive / Roby / Uber)",
        "recommended": false,
        "tag": "No Haggling",
        "price": {
          "currency": "MAD",
          "min": 50,
          "max": 95,
          "unit": "per-ride",
          "meterExpected": false,
          "priceNote": "inDrive (cash bid) usually sits near 50–73 MAD; Roby adds a ~15 MAD dispatch fee on top of metered taxis; Uber uses licensed cars at higher upfront fares.",
          "nightSurchargeNote": "Late-night demand pushes app fares to ~65–130 MAD.",
          "nightSurchargePercent": 30,
          "nightMin": 65,
          "nightMax": 130,
          "fairPriceThresholdMad": 120
        },
        "durationMinutes": {
          "min": 23,
          "max": 46
        },
        "distanceKm": 10.2,
        "comfort": 4,
        "availability": "frequent",
        "maxPassengers": 4,
        "luggageFit": "cabin",
        "recommendedForGroups": false,
        "operatorsOrApps": [
          "inDrive",
          "Roby",
          "Uber"
        ],
        "info": "Good way to avoid meter arguments. Move 1–2 blocks away from parked taxi stands when calling an inDrive driver.",
        "pickupPoint": "Avenue Allal El Fassi (Daoudiate)",
        "dropoffPoint": "Qouas / M’hamid 3 (Maatallah) / M’hamid 9"
      },
      {
        "id": "mk-dao-mh-bus",
        "mode": "city-bus",
        "label": "Marrakech Hafila City Bus (Transfer via Bab Doukkala or Arset El Bilk)",
        "tag": "Cheapest",
        "price": {
          "currency": "MAD",
          "fixed": 10,
          "unit": "per-person",
          "priceNote": "Requires 2 buses (~4–5 MAD each, cash/coins on board) switching at Bab Doukkala, Place 16 Novembre, or Arset El Bilk.",
          "nightSurchargeNote": "No reliable late-night service after ~22:00–23:00; switch to a taxi or ride app.",
          "nightSurchargePercent": 0,
          "nightMin": 10,
          "nightMax": 10
        },
        "durationMinutes": {
          "min": 56,
          "max": 86
        },
        "distanceKm": 11.7,
        "comfort": 2,
        "availability": "frequent",
        "maxPassengers": 40,
        "luggageFit": "hand-bag",
        "recommendedForGroups": false,
        "operatorsOrApps": [
          "Marrakech Hafila (Supratours / ONCF)"
        ],
        "info": "Take 2 or 4 toward central Marrakech, then switch to 11 or 12. Best for light bags only.",
        "pickupPoint": "Takadoum / Avenue Allal El Fassi",
        "dropoffPoint": "Qouas / M’hamid 3 / M’hamid 9"
      },
      {
        "id": "mk-dao-mh-private",
        "mode": "private-transfer",
        "label": "Private Car / Minivan (Pre-Booked)",
        "tag": "With Luggage",
        "price": {
          "currency": "MAD",
          "min": 125,
          "max": 185,
          "unit": "per-car",
          "meterExpected": false,
          "priceNote": "Negotiated or pre-booked per car (covers 4–6 passengers and large suitcases). Especially practical when departing outer districts.",
          "nightSurchargeNote": "Slightly higher after 20:00 (~145–220 MAD).",
          "nightSurchargePercent": 15,
          "nightMin": 145,
          "nightMax": 220
        },
        "durationMinutes": {
          "min": 23,
          "max": 40
        },
        "distanceKm": 10.2,
        "comfort": 5,
        "availability": "book-ahead",
        "maxPassengers": 6,
        "luggageFit": "large-suitcases",
        "recommendedForGroups": true,
        "info": "Best choice for 4+ guests (petit taxis only hold 3), heavy suitcases, families, or guaranteed late-night return pickup.",
        "pickupPoint": "Avenue Allal El Fassi (Daoudiate)",
        "dropoffPoint": "Qouas / M’hamid 3 (Maatallah) / M’hamid 9"
      }
    ],
    "guides": [
      {
        "stepNumber": 1,
        "title": "Leave from Avenue Allal El Fassi (Daoudiate)",
        "description": "Step onto a main moving avenue near Avenue Allal El Fassi (Daoudiate)—avoid standing directly next to parked taxi ranks if calling a ride app.",
        "landmarkOrStop": "Avenue Allal El Fassi (Daoudiate)"
      },
      {
        "stepNumber": 2,
        "title": "Confirm the Meter Before Moving",
        "description": "Show the French/Darija driver card and say \"Compteur, afak\" (Meter, please). Expected daytime fare is ~44–70 MAD (+50% after 20:00)."
      },
      {
        "stepNumber": 3,
        "title": "Arrive at Qouas / M’hamid 3 (Maatallah) / M’hamid 9",
        "description": "Keep small coins and 20 MAD notes ready—drivers often claim they cannot break 100 or 200 MAD bills.",
        "landmarkOrStop": "Qouas / M’hamid 3 (Maatallah) / M’hamid 9"
      }
    ],
    "advices": [
      {
        "id": "mk-dao-mh-meter",
        "type": "scam-alert",
        "title": "Skip Meter-Refusing Parked Taxis",
        "message": "If a parked driver refuses the meter and demands over 100 MAD by day (150 MAD at night), step out and hail the next moving beige cab or use Roby/inDrive."
      },
      {
        "id": "mk-dao-mh-night",
        "type": "night",
        "title": "Legal +50% Night Tariff After 20:00",
        "message": "Marrakech petit taxis switch to Tariff 2 (+50%) between 20:00 and 06:00, bringing this trip to roughly 65–105 MAD. Carry small bills for easy payment."
      },
      {
        "id": "mk-dao-mh-mhamid-confusion",
        "title": "Urban M’hamid vs Desert Village",
        "message": "This is Marrakech’s residential M’hamid district south of Menara Airport—not M’hamid El Ghizlane, the Sahara village ~448 km away.",
        "type": "warning"
      }
    ],
    "taxiFareCheck": {
      "dayFairMinMad": 44,
      "dayFairMaxMad": 70,
      "nightFairMinMad": 65,
      "nightFairMaxMad": 105,
      "overchargeDayMad": 100,
      "overchargeNightMad": 150,
      "note": "Beige petit taxis must use the meter within Marrakech city limits (+50% Tariff 2 after 20:00)."
    },
    "driverCard": {
      "destinationFrench": "M’hamid (Qouas / M’hamid 3–9)",
      "destinationArabic": "المحاميد (قواس / المحاميد 3-9)",
      "destinationPhonetic": "El M’hamid",
      "nearestGateFrench": "Qouas / M’hamid 3 (Maatallah)",
      "nearestGateArabic": "قواس / المحاميد 3 (معطى الله)",
      "meterPhraseFrench": "Le compteur s’il vous plaît",
      "meterPhraseArabic": "شعل الكونتور عافاك",
      "landmarkTipFrench": "Quartier urbain après l’aéroport—préciser le numéro (ex. M’hamid 9)"
    },
    "privateTransferRecommendedWhen": "4+ passengers (petit taxis only hold 3), large suitcases, late-night trips, or deep resort pickups.",
    "categoryNotes": {
      "stays": "Full vehicle access on both ends makes door-to-door luggage transfers easy—use a private car or minivan if carrying 3+ big suitcases or travelling with 4+ guests.",
      "eats": "Going out for dinner after 20:00? Budget for the +50% legal night taxi rate (~65–105 MAD) and confirm your ride-app pickup pin on a lit main avenue.",
      "things-to-do": "Expect roughly 23–40 min door-to-door outside peak afternoon rush hour (17:30–19:30).",
      "shops": "If carrying bulky shopping bags, use a direct petit taxi or ride app rather than switching buses with parcels."
    }
  },
  {
    "id": "marrakech:daoudiate->socoma",
    "cityId": "marrakech",
    "fromNeighborhood": "Daoudiate",
    "toNeighborhood": "Socoma",
    "bidirectional": true,
    "estimatedDistanceKm": 8.9,
    "summary": "About 8.9 km between Daoudiate and Socoma (21–35 min by car). A metered beige petit taxi runs ~40–62 MAD by day (+50% after 20:00).",
    "options": [
      {
        "id": "mk-dao-soc-taxi",
        "mode": "petit-taxi",
        "label": "Beige Petit Taxi (Metered)",
        "recommended": true,
        "tag": "Best Overall",
        "price": {
          "currency": "MAD",
          "min": 40,
          "max": 62,
          "unit": "per-ride",
          "meterExpected": true,
          "priceNote": "Official meter estimate (~7 MAD min day, ~5–5.5 MAD/km). Parked drivers may quote higher flat rates—flag a moving cab and say \"Compteur, afak.\"",
          "nightSurchargeNote": "+50% legal night tariff after 20:00 (~60–95 MAD).",
          "nightSurchargePercent": 50,
          "nightMin": 60,
          "nightMax": 95,
          "fairPriceThresholdMad": 90
        },
        "durationMinutes": {
          "min": 21,
          "max": 35
        },
        "distanceKm": 8.9,
        "comfort": 4,
        "availability": "always",
        "maxPassengers": 3,
        "luggageFit": "cabin",
        "recommendedForGroups": false,
        "info": "Door-to-door boulevard ride between Daoudiate and Socoma. Max 3 passengers per petit taxi.",
        "pickupPoint": "Avenue Allal El Fassi (Daoudiate)",
        "dropoffPoint": "Mosquée Socoma / Terminus Socoma"
      },
      {
        "id": "mk-dao-soc-app",
        "mode": "ride-app",
        "label": "Ride-Hailing App (inDrive / Roby / Uber)",
        "recommended": false,
        "tag": "No Haggling",
        "price": {
          "currency": "MAD",
          "min": 45,
          "max": 85,
          "unit": "per-ride",
          "meterExpected": false,
          "priceNote": "inDrive (cash bid) usually sits near 45–65 MAD; Roby adds a ~15 MAD dispatch fee on top of metered taxis; Uber uses licensed cars at higher upfront fares.",
          "nightSurchargeNote": "Late-night demand pushes app fares to ~60–115 MAD.",
          "nightSurchargePercent": 30,
          "nightMin": 60,
          "nightMax": 115,
          "fairPriceThresholdMad": 105
        },
        "durationMinutes": {
          "min": 21,
          "max": 41
        },
        "distanceKm": 8.9,
        "comfort": 4,
        "availability": "frequent",
        "maxPassengers": 4,
        "luggageFit": "cabin",
        "recommendedForGroups": false,
        "operatorsOrApps": [
          "inDrive",
          "Roby",
          "Uber"
        ],
        "info": "Good way to avoid meter arguments. Move 1–2 blocks away from parked taxi stands when calling an inDrive driver.",
        "pickupPoint": "Avenue Allal El Fassi (Daoudiate)",
        "dropoffPoint": "Mosquée Socoma / Terminus Socoma"
      },
      {
        "id": "mk-dao-soc-bus",
        "mode": "city-bus",
        "label": "Marrakech Hafila City Bus (Transfer via Bab Doukkala or Arset El Bilk)",
        "tag": "Cheapest",
        "price": {
          "currency": "MAD",
          "fixed": 10,
          "unit": "per-person",
          "priceNote": "Requires 2 buses (~4–5 MAD each, cash/coins on board) switching at Bab Doukkala, Place 16 Novembre, or Arset El Bilk.",
          "nightSurchargeNote": "No reliable late-night service after ~22:00–23:00; switch to a taxi or ride app.",
          "nightSurchargePercent": 0,
          "nightMin": 10,
          "nightMax": 10
        },
        "durationMinutes": {
          "min": 50,
          "max": 80
        },
        "distanceKm": 10.2,
        "comfort": 2,
        "availability": "frequent",
        "maxPassengers": 40,
        "luggageFit": "hand-bag",
        "recommendedForGroups": false,
        "operatorsOrApps": [
          "Marrakech Hafila (Supratours / ONCF)"
        ],
        "info": "Take 2 or 4 toward central Marrakech, then switch to 66. Best for light bags only.",
        "pickupPoint": "Takadoum / Avenue Allal El Fassi",
        "dropoffPoint": "Terminus Socoma / Mosquée Socoma"
      },
      {
        "id": "mk-dao-soc-private",
        "mode": "private-transfer",
        "label": "Private Car / Minivan (Pre-Booked)",
        "tag": "With Luggage",
        "price": {
          "currency": "MAD",
          "min": 110,
          "max": 170,
          "unit": "per-car",
          "meterExpected": false,
          "priceNote": "Negotiated or pre-booked per car (covers 4–6 passengers and large suitcases). Especially practical when departing outer districts.",
          "nightSurchargeNote": "Slightly higher after 20:00 (~125–205 MAD).",
          "nightSurchargePercent": 15,
          "nightMin": 125,
          "nightMax": 205
        },
        "durationMinutes": {
          "min": 21,
          "max": 35
        },
        "distanceKm": 8.9,
        "comfort": 5,
        "availability": "book-ahead",
        "maxPassengers": 6,
        "luggageFit": "large-suitcases",
        "recommendedForGroups": true,
        "info": "Best choice for 4+ guests (petit taxis only hold 3), heavy suitcases, families, or guaranteed late-night return pickup.",
        "pickupPoint": "Avenue Allal El Fassi (Daoudiate)",
        "dropoffPoint": "Mosquée Socoma / Terminus Socoma"
      }
    ],
    "guides": [
      {
        "stepNumber": 1,
        "title": "Leave from Avenue Allal El Fassi (Daoudiate)",
        "description": "Step onto a main moving avenue near Avenue Allal El Fassi (Daoudiate)—avoid standing directly next to parked taxi ranks if calling a ride app.",
        "landmarkOrStop": "Avenue Allal El Fassi (Daoudiate)"
      },
      {
        "stepNumber": 2,
        "title": "Confirm the Meter Before Moving",
        "description": "Show the French/Darija driver card and say \"Compteur, afak\" (Meter, please). Expected daytime fare is ~40–62 MAD (+50% after 20:00)."
      },
      {
        "stepNumber": 3,
        "title": "Arrive at Mosquée Socoma / Terminus Socoma",
        "description": "Keep small coins and 20 MAD notes ready—drivers often claim they cannot break 100 or 200 MAD bills.",
        "landmarkOrStop": "Mosquée Socoma / Terminus Socoma"
      }
    ],
    "advices": [
      {
        "id": "mk-dao-soc-meter",
        "type": "scam-alert",
        "title": "Skip Meter-Refusing Parked Taxis",
        "message": "If a parked driver refuses the meter and demands over 90 MAD by day (140 MAD at night), step out and hail the next moving beige cab or use Roby/inDrive."
      },
      {
        "id": "mk-dao-soc-night",
        "type": "night",
        "title": "Legal +50% Night Tariff After 20:00",
        "message": "Marrakech petit taxis switch to Tariff 2 (+50%) between 20:00 and 06:00, bringing this trip to roughly 60–95 MAD. Carry small bills for easy payment."
      },
      {
        "id": "mk-dao-soc-return",
        "type": "tip",
        "title": "Plan Your Return Pickup Early",
        "message": "Empty street taxis can be scarce deep inside Socoma. Save your driver’s WhatsApp number, use inDrive/Uber, or walk out to the main boulevard."
      }
    ],
    "taxiFareCheck": {
      "dayFairMinMad": 40,
      "dayFairMaxMad": 62,
      "nightFairMinMad": 60,
      "nightFairMaxMad": 95,
      "overchargeDayMad": 90,
      "overchargeNightMad": 140,
      "note": "Beige petit taxis must use the meter within Marrakech city limits (+50% Tariff 2 after 20:00)."
    },
    "driverCard": {
      "destinationFrench": "Socoma (Mosquée Socoma / Terminus)",
      "destinationArabic": "سوكوما (مسجد سوكوما / المحطة)",
      "destinationPhonetic": "Socoma",
      "nearestGateFrench": "Mosquée Socoma / Terminus Socoma",
      "nearestGateArabic": "مسجد سوكوما / تيرمينيس سوكوما",
      "meterPhraseFrench": "Le compteur s’il vous plaît",
      "meterPhraseArabic": "شعل الكونتور عافاك",
      "landmarkTipFrench": "Près d’Azli et Iziki, terminus du bus 66"
    },
    "privateTransferRecommendedWhen": "4+ passengers (petit taxis only hold 3), large suitcases, late-night trips, or deep resort pickups.",
    "categoryNotes": {
      "stays": "Full vehicle access on both ends makes door-to-door luggage transfers easy—use a private car or minivan if carrying 3+ big suitcases or travelling with 4+ guests.",
      "eats": "Going out for dinner after 20:00? Budget for the +50% legal night taxi rate (~60–95 MAD) and confirm your ride-app pickup pin on a lit main avenue.",
      "things-to-do": "Expect roughly 21–35 min door-to-door outside peak afternoon rush hour (17:30–19:30).",
      "shops": "If carrying bulky shopping bags, use a direct petit taxi or ride app rather than switching buses with parcels."
    }
  },
  {
    "id": "marrakech:daoudiate->iziki",
    "cityId": "marrakech",
    "fromNeighborhood": "Daoudiate",
    "toNeighborhood": "Iziki",
    "bidirectional": true,
    "estimatedDistanceKm": 8.7,
    "summary": "About 8.7 km between Daoudiate and Iziki (20–35 min by car). A metered beige petit taxi runs ~40–60 MAD by day (+50% after 20:00).",
    "options": [
      {
        "id": "mk-dao-iz-taxi",
        "mode": "petit-taxi",
        "label": "Beige Petit Taxi (Metered)",
        "recommended": true,
        "tag": "Best Overall",
        "price": {
          "currency": "MAD",
          "min": 40,
          "max": 60,
          "unit": "per-ride",
          "meterExpected": true,
          "priceNote": "Official meter estimate (~7 MAD min day, ~5–5.5 MAD/km). Parked drivers may quote higher flat rates—flag a moving cab and say \"Compteur, afak.\"",
          "nightSurchargeNote": "+50% legal night tariff after 20:00 (~60–90 MAD).",
          "nightSurchargePercent": 50,
          "nightMin": 60,
          "nightMax": 90,
          "fairPriceThresholdMad": 85
        },
        "durationMinutes": {
          "min": 20,
          "max": 35
        },
        "distanceKm": 8.7,
        "comfort": 4,
        "availability": "always",
        "maxPassengers": 3,
        "luggageFit": "cabin",
        "recommendedForGroups": false,
        "info": "Door-to-door boulevard ride between Daoudiate and Iziki. Max 3 passengers per petit taxi.",
        "pickupPoint": "Avenue Allal El Fassi (Daoudiate)",
        "dropoffPoint": "Iziki 1 / Ferran Trab"
      },
      {
        "id": "mk-dao-iz-app",
        "mode": "ride-app",
        "label": "Ride-Hailing App (inDrive / Roby / Uber)",
        "recommended": false,
        "tag": "No Haggling",
        "price": {
          "currency": "MAD",
          "min": 45,
          "max": 80,
          "unit": "per-ride",
          "meterExpected": false,
          "priceNote": "inDrive (cash bid) usually sits near 45–63 MAD; Roby adds a ~15 MAD dispatch fee on top of metered taxis; Uber uses licensed cars at higher upfront fares.",
          "nightSurchargeNote": "Late-night demand pushes app fares to ~60–110 MAD.",
          "nightSurchargePercent": 30,
          "nightMin": 60,
          "nightMax": 110,
          "fairPriceThresholdMad": 100
        },
        "durationMinutes": {
          "min": 20,
          "max": 41
        },
        "distanceKm": 8.7,
        "comfort": 4,
        "availability": "frequent",
        "maxPassengers": 4,
        "luggageFit": "cabin",
        "recommendedForGroups": false,
        "operatorsOrApps": [
          "inDrive",
          "Roby",
          "Uber"
        ],
        "info": "Good way to avoid meter arguments. Move 1–2 blocks away from parked taxi stands when calling an inDrive driver.",
        "pickupPoint": "Avenue Allal El Fassi (Daoudiate)",
        "dropoffPoint": "Iziki 1 / Ferran Trab"
      },
      {
        "id": "mk-dao-iz-bus",
        "mode": "city-bus",
        "label": "Marrakech Hafila City Bus (Transfer via Bab Doukkala or Arset El Bilk)",
        "tag": "Cheapest",
        "price": {
          "currency": "MAD",
          "fixed": 10,
          "unit": "per-person",
          "priceNote": "Requires 2 buses (~4–5 MAD each, cash/coins on board) switching at Bab Doukkala, Place 16 Novembre, or Arset El Bilk.",
          "nightSurchargeNote": "No reliable late-night service after ~22:00–23:00; switch to a taxi or ride app.",
          "nightSurchargePercent": 0,
          "nightMin": 10,
          "nightMax": 10
        },
        "durationMinutes": {
          "min": 49,
          "max": 79
        },
        "distanceKm": 10,
        "comfort": 2,
        "availability": "frequent",
        "maxPassengers": 40,
        "luggageFit": "hand-bag",
        "recommendedForGroups": false,
        "operatorsOrApps": [
          "Marrakech Hafila (Supratours / ONCF)"
        ],
        "info": "Take 2 or 4 toward central Marrakech, then switch to 5 or 14. Best for light bags only.",
        "pickupPoint": "Takadoum / Avenue Allal El Fassi",
        "dropoffPoint": "Iziki 1 / Route d’Essaouira"
      },
      {
        "id": "mk-dao-iz-private",
        "mode": "private-transfer",
        "label": "Private Car / Minivan (Pre-Booked)",
        "tag": "With Luggage",
        "price": {
          "currency": "MAD",
          "min": 110,
          "max": 170,
          "unit": "per-car",
          "meterExpected": false,
          "priceNote": "Negotiated or pre-booked per car (covers 4–6 passengers and large suitcases). Especially practical when departing outer districts.",
          "nightSurchargeNote": "Slightly higher after 20:00 (~125–205 MAD).",
          "nightSurchargePercent": 15,
          "nightMin": 125,
          "nightMax": 205
        },
        "durationMinutes": {
          "min": 20,
          "max": 35
        },
        "distanceKm": 8.7,
        "comfort": 5,
        "availability": "book-ahead",
        "maxPassengers": 6,
        "luggageFit": "large-suitcases",
        "recommendedForGroups": true,
        "info": "Best choice for 4+ guests (petit taxis only hold 3), heavy suitcases, families, or guaranteed late-night return pickup.",
        "pickupPoint": "Avenue Allal El Fassi (Daoudiate)",
        "dropoffPoint": "Iziki 1 / Ferran Trab"
      }
    ],
    "guides": [
      {
        "stepNumber": 1,
        "title": "Leave from Avenue Allal El Fassi (Daoudiate)",
        "description": "Step onto a main moving avenue near Avenue Allal El Fassi (Daoudiate)—avoid standing directly next to parked taxi ranks if calling a ride app.",
        "landmarkOrStop": "Avenue Allal El Fassi (Daoudiate)"
      },
      {
        "stepNumber": 2,
        "title": "Confirm the Meter Before Moving",
        "description": "Show the French/Darija driver card and say \"Compteur, afak\" (Meter, please). Expected daytime fare is ~40–60 MAD (+50% after 20:00)."
      },
      {
        "stepNumber": 3,
        "title": "Arrive at Iziki 1 / Ferran Trab",
        "description": "Keep small coins and 20 MAD notes ready—drivers often claim they cannot break 100 or 200 MAD bills.",
        "landmarkOrStop": "Iziki 1 / Ferran Trab"
      }
    ],
    "advices": [
      {
        "id": "mk-dao-iz-meter",
        "type": "scam-alert",
        "title": "Skip Meter-Refusing Parked Taxis",
        "message": "If a parked driver refuses the meter and demands over 85 MAD by day (130 MAD at night), step out and hail the next moving beige cab or use Roby/inDrive."
      },
      {
        "id": "mk-dao-iz-night",
        "type": "night",
        "title": "Legal +50% Night Tariff After 20:00",
        "message": "Marrakech petit taxis switch to Tariff 2 (+50%) between 20:00 and 06:00, bringing this trip to roughly 60–90 MAD. Carry small bills for easy payment."
      },
      {
        "id": "mk-dao-iz-return",
        "type": "tip",
        "title": "Plan Your Return Pickup Early",
        "message": "Empty street taxis can be scarce deep inside Iziki. Save your driver’s WhatsApp number, use inDrive/Uber, or walk out to the main boulevard."
      }
    ],
    "taxiFareCheck": {
      "dayFairMinMad": 40,
      "dayFairMaxMad": 60,
      "nightFairMinMad": 60,
      "nightFairMaxMad": 90,
      "overchargeDayMad": 85,
      "overchargeNightMad": 130,
      "note": "Beige petit taxis must use the meter within Marrakech city limits (+50% Tariff 2 after 20:00)."
    },
    "driverCard": {
      "destinationFrench": "Iziki (Iziki 1 / Ferran Trab)",
      "destinationArabic": "إيزيكي (إيزيكي 1 / فران التراب)",
      "destinationPhonetic": "Iziki",
      "nearestGateFrench": "Iziki 1 / Ferran Trab",
      "nearestGateArabic": "إيزيكي 1 / فران التراب",
      "meterPhraseFrench": "Le compteur s’il vous plaît",
      "meterPhraseArabic": "شعل الكونتور عافاك",
      "landmarkTipFrench": "Route d’Essaouira, juste après Massira / Azli"
    },
    "privateTransferRecommendedWhen": "4+ passengers (petit taxis only hold 3), large suitcases, late-night trips, or deep resort pickups.",
    "categoryNotes": {
      "stays": "Full vehicle access on both ends makes door-to-door luggage transfers easy—use a private car or minivan if carrying 3+ big suitcases or travelling with 4+ guests.",
      "eats": "Going out for dinner after 20:00? Budget for the +50% legal night taxi rate (~60–90 MAD) and confirm your ride-app pickup pin on a lit main avenue.",
      "things-to-do": "Expect roughly 20–35 min door-to-door outside peak afternoon rush hour (17:30–19:30).",
      "shops": "If carrying bulky shopping bags, use a direct petit taxi or ride app rather than switching buses with parcels."
    }
  },
  {
    "id": "marrakech:daoudiate->azli",
    "cityId": "marrakech",
    "fromNeighborhood": "Daoudiate",
    "toNeighborhood": "Azli",
    "bidirectional": true,
    "estimatedDistanceKm": 7.7,
    "summary": "About 7.7 km between Daoudiate and Azli (18–31 min by car). A metered beige petit taxi runs ~36–56 MAD by day (+50% after 20:00).",
    "options": [
      {
        "id": "mk-dao-az-taxi",
        "mode": "petit-taxi",
        "label": "Beige Petit Taxi (Metered)",
        "recommended": true,
        "tag": "Best Overall",
        "price": {
          "currency": "MAD",
          "min": 36,
          "max": 56,
          "unit": "per-ride",
          "meterExpected": true,
          "priceNote": "Official meter estimate (~7 MAD min day, ~5–5.5 MAD/km). Parked drivers may quote higher flat rates—flag a moving cab and say \"Compteur, afak.\"",
          "nightSurchargeNote": "+50% legal night tariff after 20:00 (~55–85 MAD).",
          "nightSurchargePercent": 50,
          "nightMin": 55,
          "nightMax": 85,
          "fairPriceThresholdMad": 80
        },
        "durationMinutes": {
          "min": 18,
          "max": 31
        },
        "distanceKm": 7.7,
        "comfort": 4,
        "availability": "always",
        "maxPassengers": 3,
        "luggageFit": "cabin",
        "recommendedForGroups": false,
        "info": "Door-to-door boulevard ride between Daoudiate and Azli. Max 3 passengers per petit taxi.",
        "pickupPoint": "Avenue Allal El Fassi (Daoudiate)",
        "dropoffPoint": "Souk Azli / Azli Sud"
      },
      {
        "id": "mk-dao-az-app",
        "mode": "ride-app",
        "label": "Ride-Hailing App (inDrive / Roby / Uber)",
        "recommended": false,
        "tag": "No Haggling",
        "price": {
          "currency": "MAD",
          "min": 40,
          "max": 75,
          "unit": "per-ride",
          "meterExpected": false,
          "priceNote": "inDrive (cash bid) usually sits near 40–58 MAD; Roby adds a ~15 MAD dispatch fee on top of metered taxis; Uber uses licensed cars at higher upfront fares.",
          "nightSurchargeNote": "Late-night demand pushes app fares to ~50–100 MAD.",
          "nightSurchargePercent": 30,
          "nightMin": 50,
          "nightMax": 100,
          "fairPriceThresholdMad": 95
        },
        "durationMinutes": {
          "min": 18,
          "max": 37
        },
        "distanceKm": 7.7,
        "comfort": 4,
        "availability": "frequent",
        "maxPassengers": 4,
        "luggageFit": "cabin",
        "recommendedForGroups": false,
        "operatorsOrApps": [
          "inDrive",
          "Roby",
          "Uber"
        ],
        "info": "Good way to avoid meter arguments. Move 1–2 blocks away from parked taxi stands when calling an inDrive driver.",
        "pickupPoint": "Avenue Allal El Fassi (Daoudiate)",
        "dropoffPoint": "Souk Azli / Azli Sud"
      },
      {
        "id": "mk-dao-az-bus",
        "mode": "city-bus",
        "label": "Marrakech Hafila City Bus (Transfer via Bab Doukkala or Arset El Bilk)",
        "tag": "Cheapest",
        "price": {
          "currency": "MAD",
          "fixed": 10,
          "unit": "per-person",
          "priceNote": "Requires 2 buses (~4–5 MAD each, cash/coins on board) switching at Bab Doukkala, Place 16 Novembre, or Arset El Bilk.",
          "nightSurchargeNote": "No reliable late-night service after ~22:00–23:00; switch to a taxi or ride app.",
          "nightSurchargePercent": 0,
          "nightMin": 10,
          "nightMax": 10
        },
        "durationMinutes": {
          "min": 45,
          "max": 75
        },
        "distanceKm": 8.9,
        "comfort": 2,
        "availability": "frequent",
        "maxPassengers": 40,
        "luggageFit": "hand-bag",
        "recommendedForGroups": false,
        "operatorsOrApps": [
          "Marrakech Hafila (Supratours / ONCF)"
        ],
        "info": "Take 2 or 4 toward central Marrakech, then switch to 5 or 14. Best for light bags only.",
        "pickupPoint": "Takadoum / Avenue Allal El Fassi",
        "dropoffPoint": "Souk Azli / Azli Sud"
      },
      {
        "id": "mk-dao-az-private",
        "mode": "private-transfer",
        "label": "Private Car / Minivan (Pre-Booked)",
        "tag": "With Luggage",
        "price": {
          "currency": "MAD",
          "min": 100,
          "max": 160,
          "unit": "per-car",
          "meterExpected": false,
          "priceNote": "Negotiated or pre-booked per car (covers 4–6 passengers and large suitcases). Especially practical when departing outer districts.",
          "nightSurchargeNote": "Slightly higher after 20:00 (~115–190 MAD).",
          "nightSurchargePercent": 15,
          "nightMin": 115,
          "nightMax": 190
        },
        "durationMinutes": {
          "min": 18,
          "max": 31
        },
        "distanceKm": 7.7,
        "comfort": 5,
        "availability": "book-ahead",
        "maxPassengers": 6,
        "luggageFit": "large-suitcases",
        "recommendedForGroups": true,
        "info": "Best choice for 4+ guests (petit taxis only hold 3), heavy suitcases, families, or guaranteed late-night return pickup.",
        "pickupPoint": "Avenue Allal El Fassi (Daoudiate)",
        "dropoffPoint": "Souk Azli / Azli Sud"
      }
    ],
    "guides": [
      {
        "stepNumber": 1,
        "title": "Leave from Avenue Allal El Fassi (Daoudiate)",
        "description": "Step onto a main moving avenue near Avenue Allal El Fassi (Daoudiate)—avoid standing directly next to parked taxi ranks if calling a ride app.",
        "landmarkOrStop": "Avenue Allal El Fassi (Daoudiate)"
      },
      {
        "stepNumber": 2,
        "title": "Confirm the Meter Before Moving",
        "description": "Show the French/Darija driver card and say \"Compteur, afak\" (Meter, please). Expected daytime fare is ~36–56 MAD (+50% after 20:00)."
      },
      {
        "stepNumber": 3,
        "title": "Arrive at Souk Azli / Azli Sud",
        "description": "Keep small coins and 20 MAD notes ready—drivers often claim they cannot break 100 or 200 MAD bills.",
        "landmarkOrStop": "Souk Azli / Azli Sud"
      }
    ],
    "advices": [
      {
        "id": "mk-dao-az-meter",
        "type": "scam-alert",
        "title": "Skip Meter-Refusing Parked Taxis",
        "message": "If a parked driver refuses the meter and demands over 80 MAD by day (125 MAD at night), step out and hail the next moving beige cab or use Roby/inDrive."
      },
      {
        "id": "mk-dao-az-night",
        "type": "night",
        "title": "Legal +50% Night Tariff After 20:00",
        "message": "Marrakech petit taxis switch to Tariff 2 (+50%) between 20:00 and 06:00, bringing this trip to roughly 55–85 MAD. Carry small bills for easy payment."
      },
      {
        "id": "mk-dao-az-return",
        "type": "tip",
        "title": "Plan Your Return Pickup Early",
        "message": "Empty street taxis can be scarce deep inside Azli. Save your driver’s WhatsApp number, use inDrive/Uber, or walk out to the main boulevard."
      }
    ],
    "taxiFareCheck": {
      "dayFairMinMad": 36,
      "dayFairMaxMad": 56,
      "nightFairMinMad": 55,
      "nightFairMaxMad": 85,
      "overchargeDayMad": 80,
      "overchargeNightMad": 125,
      "note": "Beige petit taxis must use the meter within Marrakech city limits (+50% Tariff 2 after 20:00)."
    },
    "driverCard": {
      "destinationFrench": "Azli (Souk Azli / Azli Sud)",
      "destinationArabic": "أزلي (سوق أزلي / أزلي الجنوبي)",
      "destinationPhonetic": "Azli",
      "nearestGateFrench": "Souk Azli / Azli Sud",
      "nearestGateArabic": "سوق أزلي / أزلي الجنوبي",
      "meterPhraseFrench": "Le compteur s’il vous plaît",
      "meterPhraseArabic": "شعل الكونتور عافاك",
      "landmarkTipFrench": "Près d’Iziki et Hay Hassani, côté Souk Azli"
    },
    "privateTransferRecommendedWhen": "4+ passengers (petit taxis only hold 3), large suitcases, late-night trips, or deep resort pickups.",
    "categoryNotes": {
      "stays": "Full vehicle access on both ends makes door-to-door luggage transfers easy—use a private car or minivan if carrying 3+ big suitcases or travelling with 4+ guests.",
      "eats": "Going out for dinner after 20:00? Budget for the +50% legal night taxi rate (~55–85 MAD) and confirm your ride-app pickup pin on a lit main avenue.",
      "things-to-do": "Expect roughly 18–31 min door-to-door outside peak afternoon rush hour (17:30–19:30).",
      "shops": "If carrying bulky shopping bags, use a direct petit taxi or ride app rather than switching buses with parcels."
    }
  },
  {
    "id": "marrakech:mabrouka->massira-1-3",
    "cityId": "marrakech",
    "fromNeighborhood": "Mabrouka",
    "toNeighborhood": "Massira (1-3)",
    "bidirectional": true,
    "estimatedDistanceKm": 4.7,
    "summary": "About 4.7 km between Mabrouka and Massira (1-3) (12–21 min by car). A metered beige petit taxi runs ~24–38 MAD by day (+50% after 20:00).",
    "options": [
      {
        "id": "mk-mab-mas-taxi",
        "mode": "petit-taxi",
        "label": "Beige Petit Taxi (Metered)",
        "recommended": true,
        "tag": "Best Overall",
        "price": {
          "currency": "MAD",
          "min": 24,
          "max": 38,
          "unit": "per-ride",
          "meterExpected": true,
          "priceNote": "Official meter estimate (~7 MAD min day, ~5–5.5 MAD/km). Parked drivers may quote higher flat rates—flag a moving cab and say \"Compteur, afak.\"",
          "nightSurchargeNote": "+50% legal night tariff after 20:00 (~35–55 MAD).",
          "nightSurchargePercent": 50,
          "nightMin": 35,
          "nightMax": 55,
          "fairPriceThresholdMad": 55
        },
        "durationMinutes": {
          "min": 12,
          "max": 21
        },
        "distanceKm": 4.7,
        "comfort": 4,
        "availability": "always",
        "maxPassengers": 3,
        "luggageFit": "cabin",
        "recommendedForGroups": false,
        "info": "Door-to-door boulevard ride between Mabrouka and Massira (1-3). Max 3 passengers per petit taxi.",
        "pickupPoint": "Route de Safi / Attijari Sidi Ghanem",
        "dropoffPoint": "Massira 1 / Massira 3 / Rond-point Doha"
      },
      {
        "id": "mk-mab-mas-app",
        "mode": "ride-app",
        "label": "Ride-Hailing App (inDrive / Roby / Uber)",
        "recommended": false,
        "tag": "No Haggling",
        "price": {
          "currency": "MAD",
          "min": 25,
          "max": 55,
          "unit": "per-ride",
          "meterExpected": false,
          "priceNote": "inDrive (cash bid) usually sits near 25–40 MAD; Roby adds a ~15 MAD dispatch fee on top of metered taxis; Uber uses licensed cars at higher upfront fares.",
          "nightSurchargeNote": "Late-night demand pushes app fares to ~35–75 MAD.",
          "nightSurchargePercent": 30,
          "nightMin": 35,
          "nightMax": 75,
          "fairPriceThresholdMad": 70
        },
        "durationMinutes": {
          "min": 12,
          "max": 27
        },
        "distanceKm": 4.7,
        "comfort": 4,
        "availability": "frequent",
        "maxPassengers": 4,
        "luggageFit": "cabin",
        "recommendedForGroups": false,
        "operatorsOrApps": [
          "inDrive",
          "Roby",
          "Uber"
        ],
        "info": "Good way to avoid meter arguments. Move 1–2 blocks away from parked taxi stands when calling an inDrive driver.",
        "pickupPoint": "Route de Safi / Attijari Sidi Ghanem",
        "dropoffPoint": "Massira 1 / Massira 3 / Rond-point Doha"
      },
      {
        "id": "mk-mab-mas-bus",
        "mode": "city-bus",
        "label": "Marrakech Hafila City Bus (Transfer via Bab Doukkala or Arset El Bilk)",
        "tag": "Cheapest",
        "price": {
          "currency": "MAD",
          "fixed": 10,
          "unit": "per-person",
          "priceNote": "Requires 2 buses (~4–5 MAD each, cash/coins on board) switching at Bab Doukkala, Place 16 Novembre, or Arset El Bilk.",
          "nightSurchargeNote": "No reliable late-night service after ~22:00–23:00; switch to a taxi or ride app.",
          "nightSurchargePercent": 0,
          "nightMin": 10,
          "nightMax": 10
        },
        "durationMinutes": {
          "min": 31,
          "max": 61
        },
        "distanceKm": 5.4,
        "comfort": 2,
        "availability": "frequent",
        "maxPassengers": 40,
        "luggageFit": "hand-bag",
        "recommendedForGroups": false,
        "operatorsOrApps": [
          "Marrakech Hafila (Supratours / ONCF)"
        ],
        "info": "Take 15 toward central Marrakech, then switch to 5 or 6. Best for light bags only.",
        "pickupPoint": "Attijari Sidi Ghanem / Route de Safi",
        "dropoffPoint": "Rond-point Doha / Massira 3"
      },
      {
        "id": "mk-mab-mas-private",
        "mode": "private-transfer",
        "label": "Private Car / Minivan (Pre-Booked)",
        "tag": "With Luggage",
        "price": {
          "currency": "MAD",
          "min": 90,
          "max": 150,
          "unit": "per-car",
          "meterExpected": false,
          "priceNote": "Negotiated or pre-booked per car (covers 4–6 passengers and large suitcases). Especially practical when departing outer districts.",
          "nightSurchargeNote": "Slightly higher after 20:00 (~105–180 MAD).",
          "nightSurchargePercent": 15,
          "nightMin": 105,
          "nightMax": 180
        },
        "durationMinutes": {
          "min": 12,
          "max": 21
        },
        "distanceKm": 4.7,
        "comfort": 5,
        "availability": "book-ahead",
        "maxPassengers": 6,
        "luggageFit": "large-suitcases",
        "recommendedForGroups": true,
        "info": "Best choice for 4+ guests (petit taxis only hold 3), heavy suitcases, families, or guaranteed late-night return pickup.",
        "pickupPoint": "Route de Safi / Attijari Sidi Ghanem",
        "dropoffPoint": "Massira 1 / Massira 3 / Rond-point Doha"
      }
    ],
    "guides": [
      {
        "stepNumber": 1,
        "title": "Leave from Route de Safi / Attijari Sidi Ghanem",
        "description": "Step onto a main moving avenue near Route de Safi / Attijari Sidi Ghanem—avoid standing directly next to parked taxi ranks if calling a ride app.",
        "landmarkOrStop": "Route de Safi / Attijari Sidi Ghanem"
      },
      {
        "stepNumber": 2,
        "title": "Confirm the Meter Before Moving",
        "description": "Show the French/Darija driver card and say \"Compteur, afak\" (Meter, please). Expected daytime fare is ~24–38 MAD (+50% after 20:00)."
      },
      {
        "stepNumber": 3,
        "title": "Arrive at Massira 1 / Massira 3 / Rond-point Doha",
        "description": "Keep small coins and 20 MAD notes ready—drivers often claim they cannot break 100 or 200 MAD bills.",
        "landmarkOrStop": "Massira 1 / Massira 3 / Rond-point Doha"
      }
    ],
    "advices": [
      {
        "id": "mk-mab-mas-meter",
        "type": "scam-alert",
        "title": "Skip Meter-Refusing Parked Taxis",
        "message": "If a parked driver refuses the meter and demands over 55 MAD by day (85 MAD at night), step out and hail the next moving beige cab or use Roby/inDrive."
      },
      {
        "id": "mk-mab-mas-night",
        "type": "night",
        "title": "Legal +50% Night Tariff After 20:00",
        "message": "Marrakech petit taxis switch to Tariff 2 (+50%) between 20:00 and 06:00, bringing this trip to roughly 35–55 MAD. Carry small bills for easy payment."
      },
      {
        "id": "mk-mab-mas-mabrouka-confusion",
        "title": "Do Not Confuse Hay Mabrouka with Riad Mabrouka",
        "message": "Hay Mabrouka sits on Route de Safi near Sidi Ghanem in northwest Marrakech—it is completely separate from Riad Mabrouka inside the Medina.",
        "type": "warning"
      }
    ],
    "taxiFareCheck": {
      "dayFairMinMad": 24,
      "dayFairMaxMad": 38,
      "nightFairMinMad": 35,
      "nightFairMaxMad": 55,
      "overchargeDayMad": 55,
      "overchargeNightMad": 85,
      "note": "Beige petit taxis must use the meter within Marrakech city limits (+50% Tariff 2 after 20:00)."
    },
    "driverCard": {
      "destinationFrench": "Al Massira 1-3 (Rond-point Doha)",
      "destinationArabic": "المسيرة 1-3 (مدارة الضحى)",
      "destinationPhonetic": "Al Massira",
      "nearestGateFrench": "Massira 1 / Massira 3 / Rond-point Doha",
      "nearestGateArabic": "المسيرة 1 / المسيرة 3 / مدارة الضحى",
      "meterPhraseFrench": "Le compteur s’il vous plaît",
      "meterPhraseArabic": "شعل الكونتور عافاك",
      "landmarkTipFrench": "Préciser Massira 1, 2 ou 3 selon votre adresse"
    },
    "privateTransferRecommendedWhen": "4+ passengers (petit taxis only hold 3), large suitcases, late-night trips, or deep resort pickups.",
    "categoryNotes": {
      "stays": "Full vehicle access on both ends makes door-to-door luggage transfers easy—use a private car or minivan if carrying 3+ big suitcases or travelling with 4+ guests.",
      "eats": "Going out for dinner after 20:00? Budget for the +50% legal night taxi rate (~35–55 MAD) and confirm your ride-app pickup pin on a lit main avenue.",
      "things-to-do": "Expect roughly 12–21 min door-to-door outside peak afternoon rush hour (17:30–19:30).",
      "shops": "If carrying bulky shopping bags, use a direct petit taxi or ride app rather than switching buses with parcels."
    }
  },
  {
    "id": "marrakech:mabrouka->hay-hassani",
    "cityId": "marrakech",
    "fromNeighborhood": "Mabrouka",
    "toNeighborhood": "Hay Hassani",
    "bidirectional": true,
    "estimatedDistanceKm": 5,
    "summary": "About 5 km between Mabrouka and Hay Hassani (13–22 min by car). A metered beige petit taxi runs ~26–40 MAD by day (+50% after 20:00).",
    "options": [
      {
        "id": "mk-mab-hh-taxi",
        "mode": "petit-taxi",
        "label": "Beige Petit Taxi (Metered)",
        "recommended": true,
        "tag": "Best Overall",
        "price": {
          "currency": "MAD",
          "min": 26,
          "max": 40,
          "unit": "per-ride",
          "meterExpected": true,
          "priceNote": "Official meter estimate (~7 MAD min day, ~5–5.5 MAD/km). Parked drivers may quote higher flat rates—flag a moving cab and say \"Compteur, afak.\"",
          "nightSurchargeNote": "+50% legal night tariff after 20:00 (~40–60 MAD).",
          "nightSurchargePercent": 50,
          "nightMin": 40,
          "nightMax": 60,
          "fairPriceThresholdMad": 60
        },
        "durationMinutes": {
          "min": 13,
          "max": 22
        },
        "distanceKm": 5,
        "comfort": 4,
        "availability": "always",
        "maxPassengers": 3,
        "luggageFit": "cabin",
        "recommendedForGroups": false,
        "info": "Door-to-door boulevard ride between Mabrouka and Hay Hassani. Max 3 passengers per petit taxi.",
        "pickupPoint": "Route de Safi / Attijari Sidi Ghanem",
        "dropoffPoint": "Pharmacie Hay Hassani / Avenue d’Essaouira"
      },
      {
        "id": "mk-mab-hh-app",
        "mode": "ride-app",
        "label": "Ride-Hailing App (inDrive / Roby / Uber)",
        "recommended": false,
        "tag": "No Haggling",
        "price": {
          "currency": "MAD",
          "min": 30,
          "max": 55,
          "unit": "per-ride",
          "meterExpected": false,
          "priceNote": "inDrive (cash bid) usually sits near 30–43 MAD; Roby adds a ~15 MAD dispatch fee on top of metered taxis; Uber uses licensed cars at higher upfront fares.",
          "nightSurchargeNote": "Late-night demand pushes app fares to ~40–75 MAD.",
          "nightSurchargePercent": 30,
          "nightMin": 40,
          "nightMax": 75,
          "fairPriceThresholdMad": 70
        },
        "durationMinutes": {
          "min": 13,
          "max": 28
        },
        "distanceKm": 5,
        "comfort": 4,
        "availability": "frequent",
        "maxPassengers": 4,
        "luggageFit": "cabin",
        "recommendedForGroups": false,
        "operatorsOrApps": [
          "inDrive",
          "Roby",
          "Uber"
        ],
        "info": "Good way to avoid meter arguments. Move 1–2 blocks away from parked taxi stands when calling an inDrive driver.",
        "pickupPoint": "Route de Safi / Attijari Sidi Ghanem",
        "dropoffPoint": "Pharmacie Hay Hassani / Avenue d’Essaouira"
      },
      {
        "id": "mk-mab-hh-bus",
        "mode": "city-bus",
        "label": "Marrakech Hafila City Bus (Transfer via Bab Doukkala or Arset El Bilk)",
        "tag": "Cheapest",
        "price": {
          "currency": "MAD",
          "fixed": 10,
          "unit": "per-person",
          "priceNote": "Requires 2 buses (~4–5 MAD each, cash/coins on board) switching at Bab Doukkala, Place 16 Novembre, or Arset El Bilk.",
          "nightSurchargeNote": "No reliable late-night service after ~22:00–23:00; switch to a taxi or ride app.",
          "nightSurchargePercent": 0,
          "nightMin": 10,
          "nightMax": 10
        },
        "durationMinutes": {
          "min": 33,
          "max": 63
        },
        "distanceKm": 5.8,
        "comfort": 2,
        "availability": "frequent",
        "maxPassengers": 40,
        "luggageFit": "hand-bag",
        "recommendedForGroups": false,
        "operatorsOrApps": [
          "Marrakech Hafila (Supratours / ONCF)"
        ],
        "info": "Take 15 toward central Marrakech, then switch to 5 or 20. Best for light bags only.",
        "pickupPoint": "Attijari Sidi Ghanem / Route de Safi",
        "dropoffPoint": "Hay Hassani / Avenue d’Essaouira"
      },
      {
        "id": "mk-mab-hh-private",
        "mode": "private-transfer",
        "label": "Private Car / Minivan (Pre-Booked)",
        "tag": "With Luggage",
        "price": {
          "currency": "MAD",
          "min": 90,
          "max": 150,
          "unit": "per-car",
          "meterExpected": false,
          "priceNote": "Negotiated or pre-booked per car (covers 4–6 passengers and large suitcases). Especially practical when departing outer districts.",
          "nightSurchargeNote": "Slightly higher after 20:00 (~105–180 MAD).",
          "nightSurchargePercent": 15,
          "nightMin": 105,
          "nightMax": 180
        },
        "durationMinutes": {
          "min": 13,
          "max": 22
        },
        "distanceKm": 5,
        "comfort": 5,
        "availability": "book-ahead",
        "maxPassengers": 6,
        "luggageFit": "large-suitcases",
        "recommendedForGroups": true,
        "info": "Best choice for 4+ guests (petit taxis only hold 3), heavy suitcases, families, or guaranteed late-night return pickup.",
        "pickupPoint": "Route de Safi / Attijari Sidi Ghanem",
        "dropoffPoint": "Pharmacie Hay Hassani / Avenue d’Essaouira"
      }
    ],
    "guides": [
      {
        "stepNumber": 1,
        "title": "Leave from Route de Safi / Attijari Sidi Ghanem",
        "description": "Step onto a main moving avenue near Route de Safi / Attijari Sidi Ghanem—avoid standing directly next to parked taxi ranks if calling a ride app.",
        "landmarkOrStop": "Route de Safi / Attijari Sidi Ghanem"
      },
      {
        "stepNumber": 2,
        "title": "Confirm the Meter Before Moving",
        "description": "Show the French/Darija driver card and say \"Compteur, afak\" (Meter, please). Expected daytime fare is ~26–40 MAD (+50% after 20:00)."
      },
      {
        "stepNumber": 3,
        "title": "Arrive at Pharmacie Hay Hassani / Avenue d’Essaouira",
        "description": "Keep small coins and 20 MAD notes ready—drivers often claim they cannot break 100 or 200 MAD bills.",
        "landmarkOrStop": "Pharmacie Hay Hassani / Avenue d’Essaouira"
      }
    ],
    "advices": [
      {
        "id": "mk-mab-hh-meter",
        "type": "scam-alert",
        "title": "Skip Meter-Refusing Parked Taxis",
        "message": "If a parked driver refuses the meter and demands over 60 MAD by day (90 MAD at night), step out and hail the next moving beige cab or use Roby/inDrive."
      },
      {
        "id": "mk-mab-hh-night",
        "type": "night",
        "title": "Legal +50% Night Tariff After 20:00",
        "message": "Marrakech petit taxis switch to Tariff 2 (+50%) between 20:00 and 06:00, bringing this trip to roughly 40–60 MAD. Carry small bills for easy payment."
      },
      {
        "id": "mk-mab-hh-mabrouka-confusion",
        "title": "Do Not Confuse Hay Mabrouka with Riad Mabrouka",
        "message": "Hay Mabrouka sits on Route de Safi near Sidi Ghanem in northwest Marrakech—it is completely separate from Riad Mabrouka inside the Medina.",
        "type": "warning"
      },
      {
        "id": "mk-mab-hh-hay-hassani-confusion",
        "title": "Check City Pin: Marrakech Hay Hassani",
        "message": "Confirm your map pin is inside Marrakech (next to Massira 1 on Avenue d’Essaouira) and not Casablanca’s Hay Hassani.",
        "type": "warning"
      }
    ],
    "taxiFareCheck": {
      "dayFairMinMad": 26,
      "dayFairMaxMad": 40,
      "nightFairMinMad": 40,
      "nightFairMaxMad": 60,
      "overchargeDayMad": 60,
      "overchargeNightMad": 90,
      "note": "Beige petit taxis must use the meter within Marrakech city limits (+50% Tariff 2 after 20:00)."
    },
    "driverCard": {
      "destinationFrench": "Hay Hassani Marrakech (Av. d’Essaouira)",
      "destinationArabic": "الحي الحسني مراكش (شارع الصويرة)",
      "destinationPhonetic": "Hay Hassani",
      "nearestGateFrench": "Pharmacie Hay Hassani / Av. d’Essaouira",
      "nearestGateArabic": "صيدلية الحي الحسني / شارع الصويرة",
      "meterPhraseFrench": "Le compteur s’il vous plaît",
      "meterPhraseArabic": "شعل الكونتور عافاك",
      "landmarkTipFrench": "À côté de Massira 1, sur la route d’Essaouira"
    },
    "privateTransferRecommendedWhen": "4+ passengers (petit taxis only hold 3), large suitcases, late-night trips, or deep resort pickups.",
    "categoryNotes": {
      "stays": "Full vehicle access on both ends makes door-to-door luggage transfers easy—use a private car or minivan if carrying 3+ big suitcases or travelling with 4+ guests.",
      "eats": "Going out for dinner after 20:00? Budget for the +50% legal night taxi rate (~40–60 MAD) and confirm your ride-app pickup pin on a lit main avenue.",
      "things-to-do": "Expect roughly 13–22 min door-to-door outside peak afternoon rush hour (17:30–19:30).",
      "shops": "If carrying bulky shopping bags, use a direct petit taxi or ride app rather than switching buses with parcels."
    }
  },
  {
    "id": "marrakech:mabrouka->mhamid",
    "cityId": "marrakech",
    "fromNeighborhood": "Mabrouka",
    "toNeighborhood": "M’hamid",
    "bidirectional": true,
    "estimatedDistanceKm": 9.5,
    "summary": "About 9.5 km between Mabrouka and M’hamid (22–37 min by car). A metered beige petit taxi runs ~42–66 MAD by day (+50% after 20:00).",
    "options": [
      {
        "id": "mk-mab-mh-taxi",
        "mode": "petit-taxi",
        "label": "Beige Petit Taxi (Metered)",
        "recommended": true,
        "tag": "Best Overall",
        "price": {
          "currency": "MAD",
          "min": 42,
          "max": 66,
          "unit": "per-ride",
          "meterExpected": true,
          "priceNote": "Official meter estimate (~7 MAD min day, ~5–5.5 MAD/km). Parked drivers may quote higher flat rates—flag a moving cab and say \"Compteur, afak.\"",
          "nightSurchargeNote": "+50% legal night tariff after 20:00 (~65–100 MAD).",
          "nightSurchargePercent": 50,
          "nightMin": 65,
          "nightMax": 100,
          "fairPriceThresholdMad": 95
        },
        "durationMinutes": {
          "min": 22,
          "max": 37
        },
        "distanceKm": 9.5,
        "comfort": 4,
        "availability": "always",
        "maxPassengers": 3,
        "luggageFit": "cabin",
        "recommendedForGroups": false,
        "info": "Door-to-door boulevard ride between Mabrouka and M’hamid. Max 3 passengers per petit taxi.",
        "pickupPoint": "Route de Safi / Attijari Sidi Ghanem",
        "dropoffPoint": "Qouas / M’hamid 3 (Maatallah) / M’hamid 9"
      },
      {
        "id": "mk-mab-mh-app",
        "mode": "ride-app",
        "label": "Ride-Hailing App (inDrive / Roby / Uber)",
        "recommended": false,
        "tag": "No Haggling",
        "price": {
          "currency": "MAD",
          "min": 45,
          "max": 90,
          "unit": "per-ride",
          "meterExpected": false,
          "priceNote": "inDrive (cash bid) usually sits near 45–68 MAD; Roby adds a ~15 MAD dispatch fee on top of metered taxis; Uber uses licensed cars at higher upfront fares.",
          "nightSurchargeNote": "Late-night demand pushes app fares to ~60–120 MAD.",
          "nightSurchargePercent": 30,
          "nightMin": 60,
          "nightMax": 120,
          "fairPriceThresholdMad": 115
        },
        "durationMinutes": {
          "min": 22,
          "max": 43
        },
        "distanceKm": 9.5,
        "comfort": 4,
        "availability": "frequent",
        "maxPassengers": 4,
        "luggageFit": "cabin",
        "recommendedForGroups": false,
        "operatorsOrApps": [
          "inDrive",
          "Roby",
          "Uber"
        ],
        "info": "Good way to avoid meter arguments. Move 1–2 blocks away from parked taxi stands when calling an inDrive driver.",
        "pickupPoint": "Route de Safi / Attijari Sidi Ghanem",
        "dropoffPoint": "Qouas / M’hamid 3 (Maatallah) / M’hamid 9"
      },
      {
        "id": "mk-mab-mh-bus",
        "mode": "city-bus",
        "label": "Marrakech Hafila City Bus (Transfer via Bab Doukkala or Arset El Bilk)",
        "tag": "Cheapest",
        "price": {
          "currency": "MAD",
          "fixed": 10,
          "unit": "per-person",
          "priceNote": "Requires 2 buses (~4–5 MAD each, cash/coins on board) switching at Bab Doukkala, Place 16 Novembre, or Arset El Bilk.",
          "nightSurchargeNote": "No reliable late-night service after ~22:00–23:00; switch to a taxi or ride app.",
          "nightSurchargePercent": 0,
          "nightMin": 10,
          "nightMax": 10
        },
        "durationMinutes": {
          "min": 53,
          "max": 83
        },
        "distanceKm": 10.9,
        "comfort": 2,
        "availability": "frequent",
        "maxPassengers": 40,
        "luggageFit": "hand-bag",
        "recommendedForGroups": false,
        "operatorsOrApps": [
          "Marrakech Hafila (Supratours / ONCF)"
        ],
        "info": "Take 15 toward central Marrakech, then switch to 11 or 12. Best for light bags only.",
        "pickupPoint": "Attijari Sidi Ghanem / Route de Safi",
        "dropoffPoint": "Qouas / M’hamid 3 / M’hamid 9"
      },
      {
        "id": "mk-mab-mh-private",
        "mode": "private-transfer",
        "label": "Private Car / Minivan (Pre-Booked)",
        "tag": "With Luggage",
        "price": {
          "currency": "MAD",
          "min": 120,
          "max": 180,
          "unit": "per-car",
          "meterExpected": false,
          "priceNote": "Negotiated or pre-booked per car (covers 4–6 passengers and large suitcases). Especially practical when departing outer districts.",
          "nightSurchargeNote": "Slightly higher after 20:00 (~140–215 MAD).",
          "nightSurchargePercent": 15,
          "nightMin": 140,
          "nightMax": 215
        },
        "durationMinutes": {
          "min": 22,
          "max": 37
        },
        "distanceKm": 9.5,
        "comfort": 5,
        "availability": "book-ahead",
        "maxPassengers": 6,
        "luggageFit": "large-suitcases",
        "recommendedForGroups": true,
        "info": "Best choice for 4+ guests (petit taxis only hold 3), heavy suitcases, families, or guaranteed late-night return pickup.",
        "pickupPoint": "Route de Safi / Attijari Sidi Ghanem",
        "dropoffPoint": "Qouas / M’hamid 3 (Maatallah) / M’hamid 9"
      }
    ],
    "guides": [
      {
        "stepNumber": 1,
        "title": "Leave from Route de Safi / Attijari Sidi Ghanem",
        "description": "Step onto a main moving avenue near Route de Safi / Attijari Sidi Ghanem—avoid standing directly next to parked taxi ranks if calling a ride app.",
        "landmarkOrStop": "Route de Safi / Attijari Sidi Ghanem"
      },
      {
        "stepNumber": 2,
        "title": "Confirm the Meter Before Moving",
        "description": "Show the French/Darija driver card and say \"Compteur, afak\" (Meter, please). Expected daytime fare is ~42–66 MAD (+50% after 20:00)."
      },
      {
        "stepNumber": 3,
        "title": "Arrive at Qouas / M’hamid 3 (Maatallah) / M’hamid 9",
        "description": "Keep small coins and 20 MAD notes ready—drivers often claim they cannot break 100 or 200 MAD bills.",
        "landmarkOrStop": "Qouas / M’hamid 3 (Maatallah) / M’hamid 9"
      }
    ],
    "advices": [
      {
        "id": "mk-mab-mh-meter",
        "type": "scam-alert",
        "title": "Skip Meter-Refusing Parked Taxis",
        "message": "If a parked driver refuses the meter and demands over 95 MAD by day (145 MAD at night), step out and hail the next moving beige cab or use Roby/inDrive."
      },
      {
        "id": "mk-mab-mh-night",
        "type": "night",
        "title": "Legal +50% Night Tariff After 20:00",
        "message": "Marrakech petit taxis switch to Tariff 2 (+50%) between 20:00 and 06:00, bringing this trip to roughly 65–100 MAD. Carry small bills for easy payment."
      },
      {
        "id": "mk-mab-mh-mabrouka-confusion",
        "title": "Do Not Confuse Hay Mabrouka with Riad Mabrouka",
        "message": "Hay Mabrouka sits on Route de Safi near Sidi Ghanem in northwest Marrakech—it is completely separate from Riad Mabrouka inside the Medina.",
        "type": "warning"
      },
      {
        "id": "mk-mab-mh-mhamid-confusion",
        "title": "Urban M’hamid vs Desert Village",
        "message": "This is Marrakech’s residential M’hamid district south of Menara Airport—not M’hamid El Ghizlane, the Sahara village ~448 km away.",
        "type": "warning"
      }
    ],
    "taxiFareCheck": {
      "dayFairMinMad": 42,
      "dayFairMaxMad": 66,
      "nightFairMinMad": 65,
      "nightFairMaxMad": 100,
      "overchargeDayMad": 95,
      "overchargeNightMad": 145,
      "note": "Beige petit taxis must use the meter within Marrakech city limits (+50% Tariff 2 after 20:00)."
    },
    "driverCard": {
      "destinationFrench": "M’hamid (Qouas / M’hamid 3–9)",
      "destinationArabic": "المحاميد (قواس / المحاميد 3-9)",
      "destinationPhonetic": "El M’hamid",
      "nearestGateFrench": "Qouas / M’hamid 3 (Maatallah)",
      "nearestGateArabic": "قواس / المحاميد 3 (معطى الله)",
      "meterPhraseFrench": "Le compteur s’il vous plaît",
      "meterPhraseArabic": "شعل الكونتور عافاك",
      "landmarkTipFrench": "Quartier urbain après l’aéroport—préciser le numéro (ex. M’hamid 9)"
    },
    "privateTransferRecommendedWhen": "4+ passengers (petit taxis only hold 3), large suitcases, late-night trips, or deep resort pickups.",
    "categoryNotes": {
      "stays": "Full vehicle access on both ends makes door-to-door luggage transfers easy—use a private car or minivan if carrying 3+ big suitcases or travelling with 4+ guests.",
      "eats": "Going out for dinner after 20:00? Budget for the +50% legal night taxi rate (~65–100 MAD) and confirm your ride-app pickup pin on a lit main avenue.",
      "things-to-do": "Expect roughly 22–37 min door-to-door outside peak afternoon rush hour (17:30–19:30).",
      "shops": "If carrying bulky shopping bags, use a direct petit taxi or ride app rather than switching buses with parcels."
    }
  },
  {
    "id": "marrakech:mabrouka->socoma",
    "cityId": "marrakech",
    "fromNeighborhood": "Mabrouka",
    "toNeighborhood": "Socoma",
    "bidirectional": true,
    "estimatedDistanceKm": 7.6,
    "summary": "About 7.6 km between Mabrouka and Socoma (18–31 min by car). A metered beige petit taxi runs ~34–54 MAD by day (+50% after 20:00).",
    "options": [
      {
        "id": "mk-mab-soc-taxi",
        "mode": "petit-taxi",
        "label": "Beige Petit Taxi (Metered)",
        "recommended": true,
        "tag": "Best Overall",
        "price": {
          "currency": "MAD",
          "min": 34,
          "max": 54,
          "unit": "per-ride",
          "meterExpected": true,
          "priceNote": "Official meter estimate (~7 MAD min day, ~5–5.5 MAD/km). Parked drivers may quote higher flat rates—flag a moving cab and say \"Compteur, afak.\"",
          "nightSurchargeNote": "+50% legal night tariff after 20:00 (~50–80 MAD).",
          "nightSurchargePercent": 50,
          "nightMin": 50,
          "nightMax": 80,
          "fairPriceThresholdMad": 80
        },
        "durationMinutes": {
          "min": 18,
          "max": 31
        },
        "distanceKm": 7.6,
        "comfort": 4,
        "availability": "always",
        "maxPassengers": 3,
        "luggageFit": "cabin",
        "recommendedForGroups": false,
        "info": "Door-to-door boulevard ride between Mabrouka and Socoma. Max 3 passengers per petit taxi.",
        "pickupPoint": "Route de Safi / Attijari Sidi Ghanem",
        "dropoffPoint": "Mosquée Socoma / Terminus Socoma"
      },
      {
        "id": "mk-mab-soc-app",
        "mode": "ride-app",
        "label": "Ride-Hailing App (inDrive / Roby / Uber)",
        "recommended": false,
        "tag": "No Haggling",
        "price": {
          "currency": "MAD",
          "min": 35,
          "max": 75,
          "unit": "per-ride",
          "meterExpected": false,
          "priceNote": "inDrive (cash bid) usually sits near 35–55 MAD; Roby adds a ~15 MAD dispatch fee on top of metered taxis; Uber uses licensed cars at higher upfront fares.",
          "nightSurchargeNote": "Late-night demand pushes app fares to ~45–100 MAD.",
          "nightSurchargePercent": 30,
          "nightMin": 45,
          "nightMax": 100,
          "fairPriceThresholdMad": 95
        },
        "durationMinutes": {
          "min": 18,
          "max": 37
        },
        "distanceKm": 7.6,
        "comfort": 4,
        "availability": "frequent",
        "maxPassengers": 4,
        "luggageFit": "cabin",
        "recommendedForGroups": false,
        "operatorsOrApps": [
          "inDrive",
          "Roby",
          "Uber"
        ],
        "info": "Good way to avoid meter arguments. Move 1–2 blocks away from parked taxi stands when calling an inDrive driver.",
        "pickupPoint": "Route de Safi / Attijari Sidi Ghanem",
        "dropoffPoint": "Mosquée Socoma / Terminus Socoma"
      },
      {
        "id": "mk-mab-soc-bus",
        "mode": "city-bus",
        "label": "Marrakech Hafila City Bus (Transfer via Bab Doukkala or Arset El Bilk)",
        "tag": "Cheapest",
        "price": {
          "currency": "MAD",
          "fixed": 10,
          "unit": "per-person",
          "priceNote": "Requires 2 buses (~4–5 MAD each, cash/coins on board) switching at Bab Doukkala, Place 16 Novembre, or Arset El Bilk.",
          "nightSurchargeNote": "No reliable late-night service after ~22:00–23:00; switch to a taxi or ride app.",
          "nightSurchargePercent": 0,
          "nightMin": 10,
          "nightMax": 10
        },
        "durationMinutes": {
          "min": 44,
          "max": 74
        },
        "distanceKm": 8.7,
        "comfort": 2,
        "availability": "frequent",
        "maxPassengers": 40,
        "luggageFit": "hand-bag",
        "recommendedForGroups": false,
        "operatorsOrApps": [
          "Marrakech Hafila (Supratours / ONCF)"
        ],
        "info": "Take 15 toward central Marrakech, then switch to 66. Best for light bags only.",
        "pickupPoint": "Attijari Sidi Ghanem / Route de Safi",
        "dropoffPoint": "Terminus Socoma / Mosquée Socoma"
      },
      {
        "id": "mk-mab-soc-private",
        "mode": "private-transfer",
        "label": "Private Car / Minivan (Pre-Booked)",
        "tag": "With Luggage",
        "price": {
          "currency": "MAD",
          "min": 95,
          "max": 155,
          "unit": "per-car",
          "meterExpected": false,
          "priceNote": "Negotiated or pre-booked per car (covers 4–6 passengers and large suitcases). Especially practical when departing outer districts.",
          "nightSurchargeNote": "Slightly higher after 20:00 (~110–185 MAD).",
          "nightSurchargePercent": 15,
          "nightMin": 110,
          "nightMax": 185
        },
        "durationMinutes": {
          "min": 18,
          "max": 31
        },
        "distanceKm": 7.6,
        "comfort": 5,
        "availability": "book-ahead",
        "maxPassengers": 6,
        "luggageFit": "large-suitcases",
        "recommendedForGroups": true,
        "info": "Best choice for 4+ guests (petit taxis only hold 3), heavy suitcases, families, or guaranteed late-night return pickup.",
        "pickupPoint": "Route de Safi / Attijari Sidi Ghanem",
        "dropoffPoint": "Mosquée Socoma / Terminus Socoma"
      }
    ],
    "guides": [
      {
        "stepNumber": 1,
        "title": "Leave from Route de Safi / Attijari Sidi Ghanem",
        "description": "Step onto a main moving avenue near Route de Safi / Attijari Sidi Ghanem—avoid standing directly next to parked taxi ranks if calling a ride app.",
        "landmarkOrStop": "Route de Safi / Attijari Sidi Ghanem"
      },
      {
        "stepNumber": 2,
        "title": "Confirm the Meter Before Moving",
        "description": "Show the French/Darija driver card and say \"Compteur, afak\" (Meter, please). Expected daytime fare is ~34–54 MAD (+50% after 20:00)."
      },
      {
        "stepNumber": 3,
        "title": "Arrive at Mosquée Socoma / Terminus Socoma",
        "description": "Keep small coins and 20 MAD notes ready—drivers often claim they cannot break 100 or 200 MAD bills.",
        "landmarkOrStop": "Mosquée Socoma / Terminus Socoma"
      }
    ],
    "advices": [
      {
        "id": "mk-mab-soc-meter",
        "type": "scam-alert",
        "title": "Skip Meter-Refusing Parked Taxis",
        "message": "If a parked driver refuses the meter and demands over 80 MAD by day (120 MAD at night), step out and hail the next moving beige cab or use Roby/inDrive."
      },
      {
        "id": "mk-mab-soc-night",
        "type": "night",
        "title": "Legal +50% Night Tariff After 20:00",
        "message": "Marrakech petit taxis switch to Tariff 2 (+50%) between 20:00 and 06:00, bringing this trip to roughly 50–80 MAD. Carry small bills for easy payment."
      },
      {
        "id": "mk-mab-soc-return",
        "type": "tip",
        "title": "Plan Your Return Pickup Early",
        "message": "Empty street taxis can be scarce deep inside Socoma. Save your driver’s WhatsApp number, use inDrive/Uber, or walk out to the main boulevard."
      },
      {
        "id": "mk-mab-soc-mabrouka-confusion",
        "title": "Do Not Confuse Hay Mabrouka with Riad Mabrouka",
        "message": "Hay Mabrouka sits on Route de Safi near Sidi Ghanem in northwest Marrakech—it is completely separate from Riad Mabrouka inside the Medina.",
        "type": "warning"
      }
    ],
    "taxiFareCheck": {
      "dayFairMinMad": 34,
      "dayFairMaxMad": 54,
      "nightFairMinMad": 50,
      "nightFairMaxMad": 80,
      "overchargeDayMad": 80,
      "overchargeNightMad": 120,
      "note": "Beige petit taxis must use the meter within Marrakech city limits (+50% Tariff 2 after 20:00)."
    },
    "driverCard": {
      "destinationFrench": "Socoma (Mosquée Socoma / Terminus)",
      "destinationArabic": "سوكوما (مسجد سوكوما / المحطة)",
      "destinationPhonetic": "Socoma",
      "nearestGateFrench": "Mosquée Socoma / Terminus Socoma",
      "nearestGateArabic": "مسجد سوكوما / تيرمينيس سوكوما",
      "meterPhraseFrench": "Le compteur s’il vous plaît",
      "meterPhraseArabic": "شعل الكونتور عافاك",
      "landmarkTipFrench": "Près d’Azli et Iziki, terminus du bus 66"
    },
    "privateTransferRecommendedWhen": "4+ passengers (petit taxis only hold 3), large suitcases, late-night trips, or deep resort pickups.",
    "categoryNotes": {
      "stays": "Full vehicle access on both ends makes door-to-door luggage transfers easy—use a private car or minivan if carrying 3+ big suitcases or travelling with 4+ guests.",
      "eats": "Going out for dinner after 20:00? Budget for the +50% legal night taxi rate (~50–80 MAD) and confirm your ride-app pickup pin on a lit main avenue.",
      "things-to-do": "Expect roughly 18–31 min door-to-door outside peak afternoon rush hour (17:30–19:30).",
      "shops": "If carrying bulky shopping bags, use a direct petit taxi or ride app rather than switching buses with parcels."
    }
  },
  {
    "id": "marrakech:mabrouka->iziki",
    "cityId": "marrakech",
    "fromNeighborhood": "Mabrouka",
    "toNeighborhood": "Iziki",
    "bidirectional": true,
    "estimatedDistanceKm": 7,
    "summary": "About 7 km between Mabrouka and Iziki (17–29 min by car). A metered beige petit taxi runs ~32–52 MAD by day (+50% after 20:00).",
    "options": [
      {
        "id": "mk-mab-iz-taxi",
        "mode": "petit-taxi",
        "label": "Beige Petit Taxi (Metered)",
        "recommended": true,
        "tag": "Best Overall",
        "price": {
          "currency": "MAD",
          "min": 32,
          "max": 52,
          "unit": "per-ride",
          "meterExpected": true,
          "priceNote": "Official meter estimate (~7 MAD min day, ~5–5.5 MAD/km). Parked drivers may quote higher flat rates—flag a moving cab and say \"Compteur, afak.\"",
          "nightSurchargeNote": "+50% legal night tariff after 20:00 (~50–80 MAD).",
          "nightSurchargePercent": 50,
          "nightMin": 50,
          "nightMax": 80,
          "fairPriceThresholdMad": 75
        },
        "durationMinutes": {
          "min": 17,
          "max": 29
        },
        "distanceKm": 7,
        "comfort": 4,
        "availability": "always",
        "maxPassengers": 3,
        "luggageFit": "cabin",
        "recommendedForGroups": false,
        "info": "Door-to-door boulevard ride between Mabrouka and Iziki. Max 3 passengers per petit taxi.",
        "pickupPoint": "Route de Safi / Attijari Sidi Ghanem",
        "dropoffPoint": "Iziki 1 / Ferran Trab"
      },
      {
        "id": "mk-mab-iz-app",
        "mode": "ride-app",
        "label": "Ride-Hailing App (inDrive / Roby / Uber)",
        "recommended": false,
        "tag": "No Haggling",
        "price": {
          "currency": "MAD",
          "min": 35,
          "max": 70,
          "unit": "per-ride",
          "meterExpected": false,
          "priceNote": "inDrive (cash bid) usually sits near 35–53 MAD; Roby adds a ~15 MAD dispatch fee on top of metered taxis; Uber uses licensed cars at higher upfront fares.",
          "nightSurchargeNote": "Late-night demand pushes app fares to ~45–95 MAD.",
          "nightSurchargePercent": 30,
          "nightMin": 45,
          "nightMax": 95,
          "fairPriceThresholdMad": 90
        },
        "durationMinutes": {
          "min": 17,
          "max": 35
        },
        "distanceKm": 7,
        "comfort": 4,
        "availability": "frequent",
        "maxPassengers": 4,
        "luggageFit": "cabin",
        "recommendedForGroups": false,
        "operatorsOrApps": [
          "inDrive",
          "Roby",
          "Uber"
        ],
        "info": "Good way to avoid meter arguments. Move 1–2 blocks away from parked taxi stands when calling an inDrive driver.",
        "pickupPoint": "Route de Safi / Attijari Sidi Ghanem",
        "dropoffPoint": "Iziki 1 / Ferran Trab"
      },
      {
        "id": "mk-mab-iz-bus",
        "mode": "city-bus",
        "label": "Marrakech Hafila City Bus (Transfer via Bab Doukkala or Arset El Bilk)",
        "tag": "Cheapest",
        "price": {
          "currency": "MAD",
          "fixed": 10,
          "unit": "per-person",
          "priceNote": "Requires 2 buses (~4–5 MAD each, cash/coins on board) switching at Bab Doukkala, Place 16 Novembre, or Arset El Bilk.",
          "nightSurchargeNote": "No reliable late-night service after ~22:00–23:00; switch to a taxi or ride app.",
          "nightSurchargePercent": 0,
          "nightMin": 10,
          "nightMax": 10
        },
        "durationMinutes": {
          "min": 42,
          "max": 72
        },
        "distanceKm": 8,
        "comfort": 2,
        "availability": "frequent",
        "maxPassengers": 40,
        "luggageFit": "hand-bag",
        "recommendedForGroups": false,
        "operatorsOrApps": [
          "Marrakech Hafila (Supratours / ONCF)"
        ],
        "info": "Take 15 toward central Marrakech, then switch to 5 or 14. Best for light bags only.",
        "pickupPoint": "Attijari Sidi Ghanem / Route de Safi",
        "dropoffPoint": "Iziki 1 / Route d’Essaouira"
      },
      {
        "id": "mk-mab-iz-private",
        "mode": "private-transfer",
        "label": "Private Car / Minivan (Pre-Booked)",
        "tag": "With Luggage",
        "price": {
          "currency": "MAD",
          "min": 95,
          "max": 155,
          "unit": "per-car",
          "meterExpected": false,
          "priceNote": "Negotiated or pre-booked per car (covers 4–6 passengers and large suitcases). Especially practical when departing outer districts.",
          "nightSurchargeNote": "Slightly higher after 20:00 (~110–185 MAD).",
          "nightSurchargePercent": 15,
          "nightMin": 110,
          "nightMax": 185
        },
        "durationMinutes": {
          "min": 17,
          "max": 29
        },
        "distanceKm": 7,
        "comfort": 5,
        "availability": "book-ahead",
        "maxPassengers": 6,
        "luggageFit": "large-suitcases",
        "recommendedForGroups": true,
        "info": "Best choice for 4+ guests (petit taxis only hold 3), heavy suitcases, families, or guaranteed late-night return pickup.",
        "pickupPoint": "Route de Safi / Attijari Sidi Ghanem",
        "dropoffPoint": "Iziki 1 / Ferran Trab"
      }
    ],
    "guides": [
      {
        "stepNumber": 1,
        "title": "Leave from Route de Safi / Attijari Sidi Ghanem",
        "description": "Step onto a main moving avenue near Route de Safi / Attijari Sidi Ghanem—avoid standing directly next to parked taxi ranks if calling a ride app.",
        "landmarkOrStop": "Route de Safi / Attijari Sidi Ghanem"
      },
      {
        "stepNumber": 2,
        "title": "Confirm the Meter Before Moving",
        "description": "Show the French/Darija driver card and say \"Compteur, afak\" (Meter, please). Expected daytime fare is ~32–52 MAD (+50% after 20:00)."
      },
      {
        "stepNumber": 3,
        "title": "Arrive at Iziki 1 / Ferran Trab",
        "description": "Keep small coins and 20 MAD notes ready—drivers often claim they cannot break 100 or 200 MAD bills.",
        "landmarkOrStop": "Iziki 1 / Ferran Trab"
      }
    ],
    "advices": [
      {
        "id": "mk-mab-iz-meter",
        "type": "scam-alert",
        "title": "Skip Meter-Refusing Parked Taxis",
        "message": "If a parked driver refuses the meter and demands over 75 MAD by day (120 MAD at night), step out and hail the next moving beige cab or use Roby/inDrive."
      },
      {
        "id": "mk-mab-iz-night",
        "type": "night",
        "title": "Legal +50% Night Tariff After 20:00",
        "message": "Marrakech petit taxis switch to Tariff 2 (+50%) between 20:00 and 06:00, bringing this trip to roughly 50–80 MAD. Carry small bills for easy payment."
      },
      {
        "id": "mk-mab-iz-return",
        "type": "tip",
        "title": "Plan Your Return Pickup Early",
        "message": "Empty street taxis can be scarce deep inside Iziki. Save your driver’s WhatsApp number, use inDrive/Uber, or walk out to the main boulevard."
      },
      {
        "id": "mk-mab-iz-mabrouka-confusion",
        "title": "Do Not Confuse Hay Mabrouka with Riad Mabrouka",
        "message": "Hay Mabrouka sits on Route de Safi near Sidi Ghanem in northwest Marrakech—it is completely separate from Riad Mabrouka inside the Medina.",
        "type": "warning"
      }
    ],
    "taxiFareCheck": {
      "dayFairMinMad": 32,
      "dayFairMaxMad": 52,
      "nightFairMinMad": 50,
      "nightFairMaxMad": 80,
      "overchargeDayMad": 75,
      "overchargeNightMad": 120,
      "note": "Beige petit taxis must use the meter within Marrakech city limits (+50% Tariff 2 after 20:00)."
    },
    "driverCard": {
      "destinationFrench": "Iziki (Iziki 1 / Ferran Trab)",
      "destinationArabic": "إيزيكي (إيزيكي 1 / فران التراب)",
      "destinationPhonetic": "Iziki",
      "nearestGateFrench": "Iziki 1 / Ferran Trab",
      "nearestGateArabic": "إيزيكي 1 / فران التراب",
      "meterPhraseFrench": "Le compteur s’il vous plaît",
      "meterPhraseArabic": "شعل الكونتور عافاك",
      "landmarkTipFrench": "Route d’Essaouira, juste après Massira / Azli"
    },
    "privateTransferRecommendedWhen": "4+ passengers (petit taxis only hold 3), large suitcases, late-night trips, or deep resort pickups.",
    "categoryNotes": {
      "stays": "Full vehicle access on both ends makes door-to-door luggage transfers easy—use a private car or minivan if carrying 3+ big suitcases or travelling with 4+ guests.",
      "eats": "Going out for dinner after 20:00? Budget for the +50% legal night taxi rate (~50–80 MAD) and confirm your ride-app pickup pin on a lit main avenue.",
      "things-to-do": "Expect roughly 17–29 min door-to-door outside peak afternoon rush hour (17:30–19:30).",
      "shops": "If carrying bulky shopping bags, use a direct petit taxi or ride app rather than switching buses with parcels."
    }
  },
  {
    "id": "marrakech:mabrouka->azli",
    "cityId": "marrakech",
    "fromNeighborhood": "Mabrouka",
    "toNeighborhood": "Azli",
    "bidirectional": true,
    "estimatedDistanceKm": 6.4,
    "summary": "About 6.4 km between Mabrouka and Azli (15–27 min by car). A metered beige petit taxi runs ~30–48 MAD by day (+50% after 20:00).",
    "options": [
      {
        "id": "mk-mab-az-taxi",
        "mode": "petit-taxi",
        "label": "Beige Petit Taxi (Metered)",
        "recommended": true,
        "tag": "Best Overall",
        "price": {
          "currency": "MAD",
          "min": 30,
          "max": 48,
          "unit": "per-ride",
          "meterExpected": true,
          "priceNote": "Official meter estimate (~7 MAD min day, ~5–5.5 MAD/km). Parked drivers may quote higher flat rates—flag a moving cab and say \"Compteur, afak.\"",
          "nightSurchargeNote": "+50% legal night tariff after 20:00 (~45–70 MAD).",
          "nightSurchargePercent": 50,
          "nightMin": 45,
          "nightMax": 70,
          "fairPriceThresholdMad": 70
        },
        "durationMinutes": {
          "min": 15,
          "max": 27
        },
        "distanceKm": 6.4,
        "comfort": 4,
        "availability": "always",
        "maxPassengers": 3,
        "luggageFit": "cabin",
        "recommendedForGroups": false,
        "info": "Door-to-door boulevard ride between Mabrouka and Azli. Max 3 passengers per petit taxi.",
        "pickupPoint": "Route de Safi / Attijari Sidi Ghanem",
        "dropoffPoint": "Souk Azli / Azli Sud"
      },
      {
        "id": "mk-mab-az-app",
        "mode": "ride-app",
        "label": "Ride-Hailing App (inDrive / Roby / Uber)",
        "recommended": false,
        "tag": "No Haggling",
        "price": {
          "currency": "MAD",
          "min": 35,
          "max": 65,
          "unit": "per-ride",
          "meterExpected": false,
          "priceNote": "inDrive (cash bid) usually sits near 35–50 MAD; Roby adds a ~15 MAD dispatch fee on top of metered taxis; Uber uses licensed cars at higher upfront fares.",
          "nightSurchargeNote": "Late-night demand pushes app fares to ~45–90 MAD.",
          "nightSurchargePercent": 30,
          "nightMin": 45,
          "nightMax": 90,
          "fairPriceThresholdMad": 80
        },
        "durationMinutes": {
          "min": 15,
          "max": 33
        },
        "distanceKm": 6.4,
        "comfort": 4,
        "availability": "frequent",
        "maxPassengers": 4,
        "luggageFit": "cabin",
        "recommendedForGroups": false,
        "operatorsOrApps": [
          "inDrive",
          "Roby",
          "Uber"
        ],
        "info": "Good way to avoid meter arguments. Move 1–2 blocks away from parked taxi stands when calling an inDrive driver.",
        "pickupPoint": "Route de Safi / Attijari Sidi Ghanem",
        "dropoffPoint": "Souk Azli / Azli Sud"
      },
      {
        "id": "mk-mab-az-bus",
        "mode": "city-bus",
        "label": "Marrakech Hafila City Bus (Transfer via Bab Doukkala or Arset El Bilk)",
        "tag": "Cheapest",
        "price": {
          "currency": "MAD",
          "fixed": 10,
          "unit": "per-person",
          "priceNote": "Requires 2 buses (~4–5 MAD each, cash/coins on board) switching at Bab Doukkala, Place 16 Novembre, or Arset El Bilk.",
          "nightSurchargeNote": "No reliable late-night service after ~22:00–23:00; switch to a taxi or ride app.",
          "nightSurchargePercent": 0,
          "nightMin": 10,
          "nightMax": 10
        },
        "durationMinutes": {
          "min": 39,
          "max": 69
        },
        "distanceKm": 7.4,
        "comfort": 2,
        "availability": "frequent",
        "maxPassengers": 40,
        "luggageFit": "hand-bag",
        "recommendedForGroups": false,
        "operatorsOrApps": [
          "Marrakech Hafila (Supratours / ONCF)"
        ],
        "info": "Take 15 toward central Marrakech, then switch to 5 or 14. Best for light bags only.",
        "pickupPoint": "Attijari Sidi Ghanem / Route de Safi",
        "dropoffPoint": "Souk Azli / Azli Sud"
      },
      {
        "id": "mk-mab-az-private",
        "mode": "private-transfer",
        "label": "Private Car / Minivan (Pre-Booked)",
        "tag": "With Luggage",
        "price": {
          "currency": "MAD",
          "min": 90,
          "max": 150,
          "unit": "per-car",
          "meterExpected": false,
          "priceNote": "Negotiated or pre-booked per car (covers 4–6 passengers and large suitcases). Especially practical when departing outer districts.",
          "nightSurchargeNote": "Slightly higher after 20:00 (~105–180 MAD).",
          "nightSurchargePercent": 15,
          "nightMin": 105,
          "nightMax": 180
        },
        "durationMinutes": {
          "min": 15,
          "max": 27
        },
        "distanceKm": 6.4,
        "comfort": 5,
        "availability": "book-ahead",
        "maxPassengers": 6,
        "luggageFit": "large-suitcases",
        "recommendedForGroups": true,
        "info": "Best choice for 4+ guests (petit taxis only hold 3), heavy suitcases, families, or guaranteed late-night return pickup.",
        "pickupPoint": "Route de Safi / Attijari Sidi Ghanem",
        "dropoffPoint": "Souk Azli / Azli Sud"
      }
    ],
    "guides": [
      {
        "stepNumber": 1,
        "title": "Leave from Route de Safi / Attijari Sidi Ghanem",
        "description": "Step onto a main moving avenue near Route de Safi / Attijari Sidi Ghanem—avoid standing directly next to parked taxi ranks if calling a ride app.",
        "landmarkOrStop": "Route de Safi / Attijari Sidi Ghanem"
      },
      {
        "stepNumber": 2,
        "title": "Confirm the Meter Before Moving",
        "description": "Show the French/Darija driver card and say \"Compteur, afak\" (Meter, please). Expected daytime fare is ~30–48 MAD (+50% after 20:00)."
      },
      {
        "stepNumber": 3,
        "title": "Arrive at Souk Azli / Azli Sud",
        "description": "Keep small coins and 20 MAD notes ready—drivers often claim they cannot break 100 or 200 MAD bills.",
        "landmarkOrStop": "Souk Azli / Azli Sud"
      }
    ],
    "advices": [
      {
        "id": "mk-mab-az-meter",
        "type": "scam-alert",
        "title": "Skip Meter-Refusing Parked Taxis",
        "message": "If a parked driver refuses the meter and demands over 70 MAD by day (105 MAD at night), step out and hail the next moving beige cab or use Roby/inDrive."
      },
      {
        "id": "mk-mab-az-night",
        "type": "night",
        "title": "Legal +50% Night Tariff After 20:00",
        "message": "Marrakech petit taxis switch to Tariff 2 (+50%) between 20:00 and 06:00, bringing this trip to roughly 45–70 MAD. Carry small bills for easy payment."
      },
      {
        "id": "mk-mab-az-return",
        "type": "tip",
        "title": "Plan Your Return Pickup Early",
        "message": "Empty street taxis can be scarce deep inside Azli. Save your driver’s WhatsApp number, use inDrive/Uber, or walk out to the main boulevard."
      },
      {
        "id": "mk-mab-az-mabrouka-confusion",
        "title": "Do Not Confuse Hay Mabrouka with Riad Mabrouka",
        "message": "Hay Mabrouka sits on Route de Safi near Sidi Ghanem in northwest Marrakech—it is completely separate from Riad Mabrouka inside the Medina.",
        "type": "warning"
      }
    ],
    "taxiFareCheck": {
      "dayFairMinMad": 30,
      "dayFairMaxMad": 48,
      "nightFairMinMad": 45,
      "nightFairMaxMad": 70,
      "overchargeDayMad": 70,
      "overchargeNightMad": 105,
      "note": "Beige petit taxis must use the meter within Marrakech city limits (+50% Tariff 2 after 20:00)."
    },
    "driverCard": {
      "destinationFrench": "Azli (Souk Azli / Azli Sud)",
      "destinationArabic": "أزلي (سوق أزلي / أزلي الجنوبي)",
      "destinationPhonetic": "Azli",
      "nearestGateFrench": "Souk Azli / Azli Sud",
      "nearestGateArabic": "سوق أزلي / أزلي الجنوبي",
      "meterPhraseFrench": "Le compteur s’il vous plaît",
      "meterPhraseArabic": "شعل الكونتور عافاك",
      "landmarkTipFrench": "Près d’Iziki et Hay Hassani, côté Souk Azli"
    },
    "privateTransferRecommendedWhen": "4+ passengers (petit taxis only hold 3), large suitcases, late-night trips, or deep resort pickups.",
    "categoryNotes": {
      "stays": "Full vehicle access on both ends makes door-to-door luggage transfers easy—use a private car or minivan if carrying 3+ big suitcases or travelling with 4+ guests.",
      "eats": "Going out for dinner after 20:00? Budget for the +50% legal night taxi rate (~45–70 MAD) and confirm your ride-app pickup pin on a lit main avenue.",
      "things-to-do": "Expect roughly 15–27 min door-to-door outside peak afternoon rush hour (17:30–19:30).",
      "shops": "If carrying bulky shopping bags, use a direct petit taxi or ride app rather than switching buses with parcels."
    }
  },
  {
    "id": "marrakech:massira-1-3->hay-hassani",
    "cityId": "marrakech",
    "fromNeighborhood": "Massira (1-3)",
    "toNeighborhood": "Hay Hassani",
    "bidirectional": true,
    "estimatedDistanceKm": 1.9,
    "summary": "About 1.9 km between Massira (1-3) and Hay Hassani (6–12 min by car). A metered beige petit taxi runs ~14–22 MAD by day (+50% after 20:00). Direct Marrakech Hafila bus (Line 5) costs 4–5 MAD.",
    "options": [
      {
        "id": "mk-mas-hh-walk",
        "mode": "walk",
        "label": "Walk between Massira (1-3) and Hay Hassani",
        "recommended": true,
        "tag": "Best Overall",
        "price": {
          "currency": "MAD",
          "fixed": 0,
          "unit": "per-person",
          "priceNote": "Free on foot.",
          "nightMin": 0,
          "nightMax": 0,
          "nightSurchargePercent": 0
        },
        "durationMinutes": {
          "min": 23,
          "max": 29
        },
        "distanceKm": 1.9,
        "comfort": 4,
        "availability": "always",
        "maxPassengers": 10,
        "luggageFit": "hand-bag",
        "recommendedForGroups": false,
        "info": "Straightforward 23–29 min urban walk linking Massira 1 / Massira 3 / Rond-point Doha and Pharmacie Hay Hassani / Avenue d’Essaouira. Avoid midday heat in summer.",
        "pickupPoint": "Massira 3 / Rond-point Doha",
        "dropoffPoint": "Pharmacie Hay Hassani / Avenue d’Essaouira"
      },
      {
        "id": "mk-mas-hh-taxi",
        "mode": "petit-taxi",
        "label": "Beige Petit Taxi (Metered)",
        "recommended": false,
        "tag": "Fastest",
        "price": {
          "currency": "MAD",
          "min": 14,
          "max": 22,
          "unit": "per-ride",
          "meterExpected": true,
          "priceNote": "Official meter estimate (~7 MAD min day, ~5–5.5 MAD/km). Parked drivers may quote higher flat rates—flag a moving cab and say \"Compteur, afak.\"",
          "nightSurchargeNote": "+50% legal night tariff after 20:00 (~20–35 MAD).",
          "nightSurchargePercent": 50,
          "nightMin": 20,
          "nightMax": 35,
          "fairPriceThresholdMad": 35
        },
        "durationMinutes": {
          "min": 6,
          "max": 12
        },
        "distanceKm": 1.9,
        "comfort": 4,
        "availability": "always",
        "maxPassengers": 3,
        "luggageFit": "cabin",
        "recommendedForGroups": false,
        "info": "Door-to-door boulevard ride between Massira (1-3) and Hay Hassani. Max 3 passengers per petit taxi.",
        "pickupPoint": "Massira 3 / Rond-point Doha",
        "dropoffPoint": "Pharmacie Hay Hassani / Avenue d’Essaouira"
      },
      {
        "id": "mk-mas-hh-app",
        "mode": "ride-app",
        "label": "Ride-Hailing App (inDrive / Roby / Uber)",
        "recommended": false,
        "tag": "No Haggling",
        "price": {
          "currency": "MAD",
          "min": 15,
          "max": 35,
          "unit": "per-ride",
          "meterExpected": false,
          "priceNote": "inDrive (cash bid) usually sits near 15–25 MAD; Roby adds a ~15 MAD dispatch fee on top of metered taxis; Uber uses licensed cars at higher upfront fares.",
          "nightSurchargeNote": "Late-night demand pushes app fares to ~20–45 MAD.",
          "nightSurchargePercent": 30,
          "nightMin": 20,
          "nightMax": 45,
          "fairPriceThresholdMad": 45
        },
        "durationMinutes": {
          "min": 6,
          "max": 18
        },
        "distanceKm": 1.9,
        "comfort": 4,
        "availability": "frequent",
        "maxPassengers": 4,
        "luggageFit": "cabin",
        "recommendedForGroups": false,
        "operatorsOrApps": [
          "inDrive",
          "Roby",
          "Uber"
        ],
        "info": "Good way to avoid meter arguments. Move 1–2 blocks away from parked taxi stands when calling an inDrive driver.",
        "pickupPoint": "Massira 3 / Rond-point Doha",
        "dropoffPoint": "Pharmacie Hay Hassani / Avenue d’Essaouira"
      },
      {
        "id": "mk-mas-hh-bus",
        "mode": "city-bus",
        "label": "Marrakech Hafila City Bus (Line 5)",
        "tag": "Budget",
        "price": {
          "currency": "MAD",
          "fixed": 5,
          "unit": "per-person",
          "priceNote": "4–5 MAD paid in cash/coins on board (Marrakech Hafila, formerly ALSA).",
          "nightSurchargeNote": "No reliable late-night service after ~22:00–23:00; switch to a taxi or ride app.",
          "nightSurchargePercent": 0,
          "nightMin": 5,
          "nightMax": 5
        },
        "durationMinutes": {
          "min": 15,
          "max": 35
        },
        "distanceKm": 2.2,
        "comfort": 2,
        "availability": "frequent",
        "maxPassengers": 40,
        "luggageFit": "hand-bag",
        "recommendedForGroups": false,
        "operatorsOrApps": [
          "Marrakech Hafila (Supratours / ONCF)"
        ],
        "info": "Direct urban bus option between Rond-point Doha / Massira 3 and Hay Hassani / Avenue d’Essaouira. Stops are not announced aloud—watch live GPS.",
        "pickupPoint": "Rond-point Doha / Massira 3",
        "dropoffPoint": "Hay Hassani / Avenue d’Essaouira"
      }
    ],
    "guides": [
      {
        "stepNumber": 1,
        "title": "Leave from Massira 3 / Rond-point Doha",
        "description": "Step onto a main moving avenue near Massira 3 / Rond-point Doha—avoid standing directly next to parked taxi ranks if calling a ride app.",
        "landmarkOrStop": "Massira 3 / Rond-point Doha"
      },
      {
        "stepNumber": 2,
        "title": "Confirm the Meter Before Moving",
        "description": "Show the French/Darija driver card and say \"Compteur, afak\" (Meter, please). Expected daytime fare is ~14–22 MAD (+50% after 20:00)."
      },
      {
        "stepNumber": 3,
        "title": "Arrive at Pharmacie Hay Hassani / Avenue d’Essaouira",
        "description": "Keep small coins and 20 MAD notes ready—drivers often claim they cannot break 100 or 200 MAD bills.",
        "landmarkOrStop": "Pharmacie Hay Hassani / Avenue d’Essaouira"
      }
    ],
    "advices": [
      {
        "id": "mk-mas-hh-meter",
        "type": "scam-alert",
        "title": "Skip Meter-Refusing Parked Taxis",
        "message": "If a parked driver refuses the meter and demands over 35 MAD by day (55 MAD at night), step out and hail the next moving beige cab or use Roby/inDrive."
      },
      {
        "id": "mk-mas-hh-night",
        "type": "night",
        "title": "Legal +50% Night Tariff After 20:00",
        "message": "Marrakech petit taxis switch to Tariff 2 (+50%) between 20:00 and 06:00, bringing this trip to roughly 20–35 MAD. Carry small bills for easy payment."
      },
      {
        "id": "mk-mas-hh-hay-hassani-confusion",
        "title": "Check City Pin: Marrakech Hay Hassani",
        "message": "Confirm your map pin is inside Marrakech (next to Massira 1 on Avenue d’Essaouira) and not Casablanca’s Hay Hassani.",
        "type": "warning"
      }
    ],
    "taxiFareCheck": {
      "dayFairMinMad": 14,
      "dayFairMaxMad": 22,
      "nightFairMinMad": 20,
      "nightFairMaxMad": 35,
      "overchargeDayMad": 35,
      "overchargeNightMad": 55,
      "note": "Beige petit taxis must use the meter within Marrakech city limits (+50% Tariff 2 after 20:00)."
    },
    "driverCard": {
      "destinationFrench": "Hay Hassani Marrakech (Av. d’Essaouira)",
      "destinationArabic": "الحي الحسني مراكش (شارع الصويرة)",
      "destinationPhonetic": "Hay Hassani",
      "nearestGateFrench": "Pharmacie Hay Hassani / Av. d’Essaouira",
      "nearestGateArabic": "صيدلية الحي الحسني / شارع الصويرة",
      "meterPhraseFrench": "Le compteur s’il vous plaît",
      "meterPhraseArabic": "شعل الكونتور عافاك",
      "landmarkTipFrench": "À côté de Massira 1, sur la route d’Essaouira"
    },
    "categoryNotes": {
      "stays": "Full vehicle access on both ends makes door-to-door luggage transfers easy—use a private car or minivan if carrying 3+ big suitcases or travelling with 4+ guests.",
      "eats": "Going out for dinner after 20:00? Budget for the +50% legal night taxi rate (~20–35 MAD) and confirm your ride-app pickup pin on a lit main avenue.",
      "things-to-do": "Expect roughly 6–12 min door-to-door outside peak afternoon rush hour (17:30–19:30).",
      "shops": "Shoppers heading light can use Marrakech Hafila Line 5 for 4–5 MAD, or grab a beige taxi back with bags."
    }
  },
  {
    "id": "marrakech:massira-1-3->mhamid",
    "cityId": "marrakech",
    "fromNeighborhood": "Massira (1-3)",
    "toNeighborhood": "M’hamid",
    "bidirectional": true,
    "estimatedDistanceKm": 6,
    "summary": "About 6 km between Massira (1-3) and M’hamid (15–25 min by car). A metered beige petit taxi runs ~28–46 MAD by day (+50% after 20:00).",
    "options": [
      {
        "id": "mk-mas-mh-taxi",
        "mode": "petit-taxi",
        "label": "Beige Petit Taxi (Metered)",
        "recommended": true,
        "tag": "Best Overall",
        "price": {
          "currency": "MAD",
          "min": 28,
          "max": 46,
          "unit": "per-ride",
          "meterExpected": true,
          "priceNote": "Official meter estimate (~7 MAD min day, ~5–5.5 MAD/km). Parked drivers may quote higher flat rates—flag a moving cab and say \"Compteur, afak.\"",
          "nightSurchargeNote": "+50% legal night tariff after 20:00 (~40–70 MAD).",
          "nightSurchargePercent": 50,
          "nightMin": 40,
          "nightMax": 70,
          "fairPriceThresholdMad": 65
        },
        "durationMinutes": {
          "min": 15,
          "max": 25
        },
        "distanceKm": 6,
        "comfort": 4,
        "availability": "always",
        "maxPassengers": 3,
        "luggageFit": "cabin",
        "recommendedForGroups": false,
        "info": "Door-to-door boulevard ride between Massira (1-3) and M’hamid. Max 3 passengers per petit taxi.",
        "pickupPoint": "Massira 3 / Rond-point Doha",
        "dropoffPoint": "Qouas / M’hamid 3 (Maatallah) / M’hamid 9"
      },
      {
        "id": "mk-mas-mh-app",
        "mode": "ride-app",
        "label": "Ride-Hailing App (inDrive / Roby / Uber)",
        "recommended": false,
        "tag": "No Haggling",
        "price": {
          "currency": "MAD",
          "min": 30,
          "max": 65,
          "unit": "per-ride",
          "meterExpected": false,
          "priceNote": "inDrive (cash bid) usually sits near 30–48 MAD; Roby adds a ~15 MAD dispatch fee on top of metered taxis; Uber uses licensed cars at higher upfront fares.",
          "nightSurchargeNote": "Late-night demand pushes app fares to ~40–90 MAD.",
          "nightSurchargePercent": 30,
          "nightMin": 40,
          "nightMax": 90,
          "fairPriceThresholdMad": 80
        },
        "durationMinutes": {
          "min": 15,
          "max": 31
        },
        "distanceKm": 6,
        "comfort": 4,
        "availability": "frequent",
        "maxPassengers": 4,
        "luggageFit": "cabin",
        "recommendedForGroups": false,
        "operatorsOrApps": [
          "inDrive",
          "Roby",
          "Uber"
        ],
        "info": "Good way to avoid meter arguments. Move 1–2 blocks away from parked taxi stands when calling an inDrive driver.",
        "pickupPoint": "Massira 3 / Rond-point Doha",
        "dropoffPoint": "Qouas / M’hamid 3 (Maatallah) / M’hamid 9"
      },
      {
        "id": "mk-mas-mh-bus",
        "mode": "city-bus",
        "label": "Marrakech Hafila City Bus (Transfer via Bab Doukkala or Arset El Bilk)",
        "tag": "Cheapest",
        "price": {
          "currency": "MAD",
          "fixed": 10,
          "unit": "per-person",
          "priceNote": "Requires 2 buses (~4–5 MAD each, cash/coins on board) switching at Bab Doukkala, Place 16 Novembre, or Arset El Bilk.",
          "nightSurchargeNote": "No reliable late-night service after ~22:00–23:00; switch to a taxi or ride app.",
          "nightSurchargePercent": 0,
          "nightMin": 10,
          "nightMax": 10
        },
        "durationMinutes": {
          "min": 37,
          "max": 67
        },
        "distanceKm": 6.9,
        "comfort": 2,
        "availability": "frequent",
        "maxPassengers": 40,
        "luggageFit": "hand-bag",
        "recommendedForGroups": false,
        "operatorsOrApps": [
          "Marrakech Hafila (Supratours / ONCF)"
        ],
        "info": "Take 5 or 6 toward central Marrakech, then switch to 11 or 12. Best for light bags only.",
        "pickupPoint": "Rond-point Doha / Massira 3",
        "dropoffPoint": "Qouas / M’hamid 3 / M’hamid 9"
      },
      {
        "id": "mk-mas-mh-private",
        "mode": "private-transfer",
        "label": "Private Car / Minivan (Pre-Booked)",
        "tag": "With Luggage",
        "price": {
          "currency": "MAD",
          "min": 90,
          "max": 150,
          "unit": "per-car",
          "meterExpected": false,
          "priceNote": "Negotiated or pre-booked per car (covers 4–6 passengers and large suitcases). Especially practical when departing outer districts.",
          "nightSurchargeNote": "Slightly higher after 20:00 (~105–180 MAD).",
          "nightSurchargePercent": 15,
          "nightMin": 105,
          "nightMax": 180
        },
        "durationMinutes": {
          "min": 15,
          "max": 25
        },
        "distanceKm": 6,
        "comfort": 5,
        "availability": "book-ahead",
        "maxPassengers": 6,
        "luggageFit": "large-suitcases",
        "recommendedForGroups": true,
        "info": "Best choice for 4+ guests (petit taxis only hold 3), heavy suitcases, families, or guaranteed late-night return pickup.",
        "pickupPoint": "Massira 3 / Rond-point Doha",
        "dropoffPoint": "Qouas / M’hamid 3 (Maatallah) / M’hamid 9"
      }
    ],
    "guides": [
      {
        "stepNumber": 1,
        "title": "Leave from Massira 3 / Rond-point Doha",
        "description": "Step onto a main moving avenue near Massira 3 / Rond-point Doha—avoid standing directly next to parked taxi ranks if calling a ride app.",
        "landmarkOrStop": "Massira 3 / Rond-point Doha"
      },
      {
        "stepNumber": 2,
        "title": "Confirm the Meter Before Moving",
        "description": "Show the French/Darija driver card and say \"Compteur, afak\" (Meter, please). Expected daytime fare is ~28–46 MAD (+50% after 20:00)."
      },
      {
        "stepNumber": 3,
        "title": "Arrive at Qouas / M’hamid 3 (Maatallah) / M’hamid 9",
        "description": "Keep small coins and 20 MAD notes ready—drivers often claim they cannot break 100 or 200 MAD bills.",
        "landmarkOrStop": "Qouas / M’hamid 3 (Maatallah) / M’hamid 9"
      }
    ],
    "advices": [
      {
        "id": "mk-mas-mh-meter",
        "type": "scam-alert",
        "title": "Skip Meter-Refusing Parked Taxis",
        "message": "If a parked driver refuses the meter and demands over 65 MAD by day (105 MAD at night), step out and hail the next moving beige cab or use Roby/inDrive."
      },
      {
        "id": "mk-mas-mh-night",
        "type": "night",
        "title": "Legal +50% Night Tariff After 20:00",
        "message": "Marrakech petit taxis switch to Tariff 2 (+50%) between 20:00 and 06:00, bringing this trip to roughly 40–70 MAD. Carry small bills for easy payment."
      },
      {
        "id": "mk-mas-mh-mhamid-confusion",
        "title": "Urban M’hamid vs Desert Village",
        "message": "This is Marrakech’s residential M’hamid district south of Menara Airport—not M’hamid El Ghizlane, the Sahara village ~448 km away.",
        "type": "warning"
      }
    ],
    "taxiFareCheck": {
      "dayFairMinMad": 28,
      "dayFairMaxMad": 46,
      "nightFairMinMad": 40,
      "nightFairMaxMad": 70,
      "overchargeDayMad": 65,
      "overchargeNightMad": 105,
      "note": "Beige petit taxis must use the meter within Marrakech city limits (+50% Tariff 2 after 20:00)."
    },
    "driverCard": {
      "destinationFrench": "M’hamid (Qouas / M’hamid 3–9)",
      "destinationArabic": "المحاميد (قواس / المحاميد 3-9)",
      "destinationPhonetic": "El M’hamid",
      "nearestGateFrench": "Qouas / M’hamid 3 (Maatallah)",
      "nearestGateArabic": "قواس / المحاميد 3 (معطى الله)",
      "meterPhraseFrench": "Le compteur s’il vous plaît",
      "meterPhraseArabic": "شعل الكونتور عافاك",
      "landmarkTipFrench": "Quartier urbain après l’aéroport—préciser le numéro (ex. M’hamid 9)"
    },
    "privateTransferRecommendedWhen": "4+ passengers (petit taxis only hold 3), large suitcases, late-night trips, or deep resort pickups.",
    "categoryNotes": {
      "stays": "Full vehicle access on both ends makes door-to-door luggage transfers easy—use a private car or minivan if carrying 3+ big suitcases or travelling with 4+ guests.",
      "eats": "Going out for dinner after 20:00? Budget for the +50% legal night taxi rate (~40–70 MAD) and confirm your ride-app pickup pin on a lit main avenue.",
      "things-to-do": "Expect roughly 15–25 min door-to-door outside peak afternoon rush hour (17:30–19:30).",
      "shops": "If carrying bulky shopping bags, use a direct petit taxi or ride app rather than switching buses with parcels."
    }
  },
  {
    "id": "marrakech:massira-1-3->socoma",
    "cityId": "marrakech",
    "fromNeighborhood": "Massira (1-3)",
    "toNeighborhood": "Socoma",
    "bidirectional": true,
    "estimatedDistanceKm": 3.6,
    "summary": "About 3.6 km between Massira (1-3) and Socoma (10–17 min by car). A metered beige petit taxi runs ~20–32 MAD by day (+50% after 20:00).",
    "options": [
      {
        "id": "mk-mas-soc-taxi",
        "mode": "petit-taxi",
        "label": "Beige Petit Taxi (Metered)",
        "recommended": true,
        "tag": "Best Overall",
        "price": {
          "currency": "MAD",
          "min": 20,
          "max": 32,
          "unit": "per-ride",
          "meterExpected": true,
          "priceNote": "Official meter estimate (~7 MAD min day, ~5–5.5 MAD/km). Parked drivers may quote higher flat rates—flag a moving cab and say \"Compteur, afak.\"",
          "nightSurchargeNote": "+50% legal night tariff after 20:00 (~30–50 MAD).",
          "nightSurchargePercent": 50,
          "nightMin": 30,
          "nightMax": 50,
          "fairPriceThresholdMad": 50
        },
        "durationMinutes": {
          "min": 10,
          "max": 17
        },
        "distanceKm": 3.6,
        "comfort": 4,
        "availability": "always",
        "maxPassengers": 3,
        "luggageFit": "cabin",
        "recommendedForGroups": false,
        "info": "Door-to-door boulevard ride between Massira (1-3) and Socoma. Max 3 passengers per petit taxi.",
        "pickupPoint": "Massira 3 / Rond-point Doha",
        "dropoffPoint": "Mosquée Socoma / Terminus Socoma"
      },
      {
        "id": "mk-mas-soc-app",
        "mode": "ride-app",
        "label": "Ride-Hailing App (inDrive / Roby / Uber)",
        "recommended": false,
        "tag": "No Haggling",
        "price": {
          "currency": "MAD",
          "min": 20,
          "max": 45,
          "unit": "per-ride",
          "meterExpected": false,
          "priceNote": "inDrive (cash bid) usually sits near 20–33 MAD; Roby adds a ~15 MAD dispatch fee on top of metered taxis; Uber uses licensed cars at higher upfront fares.",
          "nightSurchargeNote": "Late-night demand pushes app fares to ~25–60 MAD.",
          "nightSurchargePercent": 30,
          "nightMin": 25,
          "nightMax": 60,
          "fairPriceThresholdMad": 55
        },
        "durationMinutes": {
          "min": 10,
          "max": 23
        },
        "distanceKm": 3.6,
        "comfort": 4,
        "availability": "frequent",
        "maxPassengers": 4,
        "luggageFit": "cabin",
        "recommendedForGroups": false,
        "operatorsOrApps": [
          "inDrive",
          "Roby",
          "Uber"
        ],
        "info": "Good way to avoid meter arguments. Move 1–2 blocks away from parked taxi stands when calling an inDrive driver.",
        "pickupPoint": "Massira 3 / Rond-point Doha",
        "dropoffPoint": "Mosquée Socoma / Terminus Socoma"
      },
      {
        "id": "mk-mas-soc-bus",
        "mode": "city-bus",
        "label": "Marrakech Hafila City Bus (Transfer via Bab Doukkala or Arset El Bilk)",
        "tag": "Cheapest",
        "price": {
          "currency": "MAD",
          "fixed": 10,
          "unit": "per-person",
          "priceNote": "Requires 2 buses (~4–5 MAD each, cash/coins on board) switching at Bab Doukkala, Place 16 Novembre, or Arset El Bilk.",
          "nightSurchargeNote": "No reliable late-night service after ~22:00–23:00; switch to a taxi or ride app.",
          "nightSurchargePercent": 0,
          "nightMin": 10,
          "nightMax": 10
        },
        "durationMinutes": {
          "min": 26,
          "max": 56
        },
        "distanceKm": 4.1,
        "comfort": 2,
        "availability": "frequent",
        "maxPassengers": 40,
        "luggageFit": "hand-bag",
        "recommendedForGroups": false,
        "operatorsOrApps": [
          "Marrakech Hafila (Supratours / ONCF)"
        ],
        "info": "Take 5 or 6 toward central Marrakech, then switch to 66. Best for light bags only.",
        "pickupPoint": "Rond-point Doha / Massira 3",
        "dropoffPoint": "Terminus Socoma / Mosquée Socoma"
      }
    ],
    "guides": [
      {
        "stepNumber": 1,
        "title": "Leave from Massira 3 / Rond-point Doha",
        "description": "Step onto a main moving avenue near Massira 3 / Rond-point Doha—avoid standing directly next to parked taxi ranks if calling a ride app.",
        "landmarkOrStop": "Massira 3 / Rond-point Doha"
      },
      {
        "stepNumber": 2,
        "title": "Confirm the Meter Before Moving",
        "description": "Show the French/Darija driver card and say \"Compteur, afak\" (Meter, please). Expected daytime fare is ~20–32 MAD (+50% after 20:00)."
      },
      {
        "stepNumber": 3,
        "title": "Arrive at Mosquée Socoma / Terminus Socoma",
        "description": "Keep small coins and 20 MAD notes ready—drivers often claim they cannot break 100 or 200 MAD bills.",
        "landmarkOrStop": "Mosquée Socoma / Terminus Socoma"
      }
    ],
    "advices": [
      {
        "id": "mk-mas-soc-meter",
        "type": "scam-alert",
        "title": "Skip Meter-Refusing Parked Taxis",
        "message": "If a parked driver refuses the meter and demands over 50 MAD by day (80 MAD at night), step out and hail the next moving beige cab or use Roby/inDrive."
      },
      {
        "id": "mk-mas-soc-night",
        "type": "night",
        "title": "Legal +50% Night Tariff After 20:00",
        "message": "Marrakech petit taxis switch to Tariff 2 (+50%) between 20:00 and 06:00, bringing this trip to roughly 30–50 MAD. Carry small bills for easy payment."
      },
      {
        "id": "mk-mas-soc-return",
        "type": "tip",
        "title": "Plan Your Return Pickup Early",
        "message": "Empty street taxis can be scarce deep inside Socoma. Save your driver’s WhatsApp number, use inDrive/Uber, or walk out to the main boulevard."
      }
    ],
    "taxiFareCheck": {
      "dayFairMinMad": 20,
      "dayFairMaxMad": 32,
      "nightFairMinMad": 30,
      "nightFairMaxMad": 50,
      "overchargeDayMad": 50,
      "overchargeNightMad": 80,
      "note": "Beige petit taxis must use the meter within Marrakech city limits (+50% Tariff 2 after 20:00)."
    },
    "driverCard": {
      "destinationFrench": "Socoma (Mosquée Socoma / Terminus)",
      "destinationArabic": "سوكوما (مسجد سوكوما / المحطة)",
      "destinationPhonetic": "Socoma",
      "nearestGateFrench": "Mosquée Socoma / Terminus Socoma",
      "nearestGateArabic": "مسجد سوكوما / تيرمينيس سوكوما",
      "meterPhraseFrench": "Le compteur s’il vous plaît",
      "meterPhraseArabic": "شعل الكونتور عافاك",
      "landmarkTipFrench": "Près d’Azli et Iziki, terminus du bus 66"
    },
    "categoryNotes": {
      "stays": "Full vehicle access on both ends makes door-to-door luggage transfers easy—use a private car or minivan if carrying 3+ big suitcases or travelling with 4+ guests.",
      "eats": "Going out for dinner after 20:00? Budget for the +50% legal night taxi rate (~30–50 MAD) and confirm your ride-app pickup pin on a lit main avenue.",
      "things-to-do": "Expect roughly 10–17 min door-to-door outside peak afternoon rush hour (17:30–19:30).",
      "shops": "If carrying bulky shopping bags, use a direct petit taxi or ride app rather than switching buses with parcels."
    }
  },
  {
    "id": "marrakech:massira-1-3->iziki",
    "cityId": "marrakech",
    "fromNeighborhood": "Massira (1-3)",
    "toNeighborhood": "Iziki",
    "bidirectional": true,
    "estimatedDistanceKm": 2.6,
    "summary": "About 2.6 km between Massira (1-3) and Iziki (7–14 min by car). A metered beige petit taxi runs ~16–26 MAD by day (+50% after 20:00). Direct Marrakech Hafila bus (Line 5) costs 4–5 MAD.",
    "options": [
      {
        "id": "mk-mas-iz-walk",
        "mode": "walk",
        "label": "Walk between Massira (1-3) and Iziki",
        "recommended": false,
        "tag": "Cheapest",
        "price": {
          "currency": "MAD",
          "fixed": 0,
          "unit": "per-person",
          "priceNote": "Free on foot.",
          "nightMin": 0,
          "nightMax": 0,
          "nightSurchargePercent": 0
        },
        "durationMinutes": {
          "min": 31,
          "max": 39
        },
        "distanceKm": 2.6,
        "comfort": 3,
        "availability": "always",
        "maxPassengers": 10,
        "luggageFit": "hand-bag",
        "recommendedForGroups": false,
        "info": "Straightforward 31–39 min urban walk linking Massira 1 / Massira 3 / Rond-point Doha and Iziki 1 / Ferran Trab. Avoid midday heat in summer.",
        "pickupPoint": "Massira 3 / Rond-point Doha",
        "dropoffPoint": "Iziki 1 / Ferran Trab"
      },
      {
        "id": "mk-mas-iz-taxi",
        "mode": "petit-taxi",
        "label": "Beige Petit Taxi (Metered)",
        "recommended": true,
        "tag": "Best Overall",
        "price": {
          "currency": "MAD",
          "min": 16,
          "max": 26,
          "unit": "per-ride",
          "meterExpected": true,
          "priceNote": "Official meter estimate (~7 MAD min day, ~5–5.5 MAD/km). Parked drivers may quote higher flat rates—flag a moving cab and say \"Compteur, afak.\"",
          "nightSurchargeNote": "+50% legal night tariff after 20:00 (~25–40 MAD).",
          "nightSurchargePercent": 50,
          "nightMin": 25,
          "nightMax": 40,
          "fairPriceThresholdMad": 40
        },
        "durationMinutes": {
          "min": 7,
          "max": 14
        },
        "distanceKm": 2.6,
        "comfort": 4,
        "availability": "always",
        "maxPassengers": 3,
        "luggageFit": "cabin",
        "recommendedForGroups": false,
        "info": "Door-to-door boulevard ride between Massira (1-3) and Iziki. Max 3 passengers per petit taxi.",
        "pickupPoint": "Massira 3 / Rond-point Doha",
        "dropoffPoint": "Iziki 1 / Ferran Trab"
      },
      {
        "id": "mk-mas-iz-app",
        "mode": "ride-app",
        "label": "Ride-Hailing App (inDrive / Roby / Uber)",
        "recommended": false,
        "tag": "No Haggling",
        "price": {
          "currency": "MAD",
          "min": 20,
          "max": 40,
          "unit": "per-ride",
          "meterExpected": false,
          "priceNote": "inDrive (cash bid) usually sits near 20–30 MAD; Roby adds a ~15 MAD dispatch fee on top of metered taxis; Uber uses licensed cars at higher upfront fares.",
          "nightSurchargeNote": "Late-night demand pushes app fares to ~25–55 MAD.",
          "nightSurchargePercent": 30,
          "nightMin": 25,
          "nightMax": 55,
          "fairPriceThresholdMad": 50
        },
        "durationMinutes": {
          "min": 7,
          "max": 20
        },
        "distanceKm": 2.6,
        "comfort": 4,
        "availability": "frequent",
        "maxPassengers": 4,
        "luggageFit": "cabin",
        "recommendedForGroups": false,
        "operatorsOrApps": [
          "inDrive",
          "Roby",
          "Uber"
        ],
        "info": "Good way to avoid meter arguments. Move 1–2 blocks away from parked taxi stands when calling an inDrive driver.",
        "pickupPoint": "Massira 3 / Rond-point Doha",
        "dropoffPoint": "Iziki 1 / Ferran Trab"
      },
      {
        "id": "mk-mas-iz-bus",
        "mode": "city-bus",
        "label": "Marrakech Hafila City Bus (Line 5)",
        "tag": "Cheapest",
        "price": {
          "currency": "MAD",
          "fixed": 5,
          "unit": "per-person",
          "priceNote": "4–5 MAD paid in cash/coins on board (Marrakech Hafila, formerly ALSA).",
          "nightSurchargeNote": "No reliable late-night service after ~22:00–23:00; switch to a taxi or ride app.",
          "nightSurchargePercent": 0,
          "nightMin": 5,
          "nightMax": 5
        },
        "durationMinutes": {
          "min": 15,
          "max": 35
        },
        "distanceKm": 3,
        "comfort": 2,
        "availability": "frequent",
        "maxPassengers": 40,
        "luggageFit": "hand-bag",
        "recommendedForGroups": false,
        "operatorsOrApps": [
          "Marrakech Hafila (Supratours / ONCF)"
        ],
        "info": "Direct urban bus option between Rond-point Doha / Massira 3 and Iziki 1 / Route d’Essaouira. Stops are not announced aloud—watch live GPS.",
        "pickupPoint": "Rond-point Doha / Massira 3",
        "dropoffPoint": "Iziki 1 / Route d’Essaouira"
      }
    ],
    "guides": [
      {
        "stepNumber": 1,
        "title": "Leave from Massira 3 / Rond-point Doha",
        "description": "Step onto a main moving avenue near Massira 3 / Rond-point Doha—avoid standing directly next to parked taxi ranks if calling a ride app.",
        "landmarkOrStop": "Massira 3 / Rond-point Doha"
      },
      {
        "stepNumber": 2,
        "title": "Confirm the Meter Before Moving",
        "description": "Show the French/Darija driver card and say \"Compteur, afak\" (Meter, please). Expected daytime fare is ~16–26 MAD (+50% after 20:00)."
      },
      {
        "stepNumber": 3,
        "title": "Arrive at Iziki 1 / Ferran Trab",
        "description": "Keep small coins and 20 MAD notes ready—drivers often claim they cannot break 100 or 200 MAD bills.",
        "landmarkOrStop": "Iziki 1 / Ferran Trab"
      }
    ],
    "advices": [
      {
        "id": "mk-mas-iz-meter",
        "type": "scam-alert",
        "title": "Skip Meter-Refusing Parked Taxis",
        "message": "If a parked driver refuses the meter and demands over 40 MAD by day (65 MAD at night), step out and hail the next moving beige cab or use Roby/inDrive."
      },
      {
        "id": "mk-mas-iz-night",
        "type": "night",
        "title": "Legal +50% Night Tariff After 20:00",
        "message": "Marrakech petit taxis switch to Tariff 2 (+50%) between 20:00 and 06:00, bringing this trip to roughly 25–40 MAD. Carry small bills for easy payment."
      },
      {
        "id": "mk-mas-iz-return",
        "type": "tip",
        "title": "Plan Your Return Pickup Early",
        "message": "Empty street taxis can be scarce deep inside Iziki. Save your driver’s WhatsApp number, use inDrive/Uber, or walk out to the main boulevard."
      }
    ],
    "taxiFareCheck": {
      "dayFairMinMad": 16,
      "dayFairMaxMad": 26,
      "nightFairMinMad": 25,
      "nightFairMaxMad": 40,
      "overchargeDayMad": 40,
      "overchargeNightMad": 65,
      "note": "Beige petit taxis must use the meter within Marrakech city limits (+50% Tariff 2 after 20:00)."
    },
    "driverCard": {
      "destinationFrench": "Iziki (Iziki 1 / Ferran Trab)",
      "destinationArabic": "إيزيكي (إيزيكي 1 / فران التراب)",
      "destinationPhonetic": "Iziki",
      "nearestGateFrench": "Iziki 1 / Ferran Trab",
      "nearestGateArabic": "إيزيكي 1 / فران التراب",
      "meterPhraseFrench": "Le compteur s’il vous plaît",
      "meterPhraseArabic": "شعل الكونتور عافاك",
      "landmarkTipFrench": "Route d’Essaouira, juste après Massira / Azli"
    },
    "categoryNotes": {
      "stays": "Full vehicle access on both ends makes door-to-door luggage transfers easy—use a private car or minivan if carrying 3+ big suitcases or travelling with 4+ guests.",
      "eats": "Going out for dinner after 20:00? Budget for the +50% legal night taxi rate (~25–40 MAD) and confirm your ride-app pickup pin on a lit main avenue.",
      "things-to-do": "Expect roughly 7–14 min door-to-door outside peak afternoon rush hour (17:30–19:30).",
      "shops": "Shoppers heading light can use Marrakech Hafila Line 5 for 4–5 MAD, or grab a beige taxi back with bags."
    }
  },
  {
    "id": "marrakech:massira-1-3->azli",
    "cityId": "marrakech",
    "fromNeighborhood": "Massira (1-3)",
    "toNeighborhood": "Azli",
    "bidirectional": true,
    "estimatedDistanceKm": 2.7,
    "summary": "About 2.7 km between Massira (1-3) and Azli (8–14 min by car). A metered beige petit taxi runs ~16–28 MAD by day (+50% after 20:00). Direct Marrakech Hafila bus (Line 5) costs 4–5 MAD.",
    "options": [
      {
        "id": "mk-mas-az-walk",
        "mode": "walk",
        "label": "Walk between Massira (1-3) and Azli",
        "recommended": false,
        "tag": "Cheapest",
        "price": {
          "currency": "MAD",
          "fixed": 0,
          "unit": "per-person",
          "priceNote": "Free on foot.",
          "nightMin": 0,
          "nightMax": 0,
          "nightSurchargePercent": 0
        },
        "durationMinutes": {
          "min": 32,
          "max": 41
        },
        "distanceKm": 2.7,
        "comfort": 3,
        "availability": "always",
        "maxPassengers": 10,
        "luggageFit": "hand-bag",
        "recommendedForGroups": false,
        "info": "Straightforward 32–41 min urban walk linking Massira 1 / Massira 3 / Rond-point Doha and Souk Azli / Azli Sud. Avoid midday heat in summer.",
        "pickupPoint": "Massira 3 / Rond-point Doha",
        "dropoffPoint": "Souk Azli / Azli Sud"
      },
      {
        "id": "mk-mas-az-taxi",
        "mode": "petit-taxi",
        "label": "Beige Petit Taxi (Metered)",
        "recommended": true,
        "tag": "Best Overall",
        "price": {
          "currency": "MAD",
          "min": 16,
          "max": 28,
          "unit": "per-ride",
          "meterExpected": true,
          "priceNote": "Official meter estimate (~7 MAD min day, ~5–5.5 MAD/km). Parked drivers may quote higher flat rates—flag a moving cab and say \"Compteur, afak.\"",
          "nightSurchargeNote": "+50% legal night tariff after 20:00 (~25–40 MAD).",
          "nightSurchargePercent": 50,
          "nightMin": 25,
          "nightMax": 40,
          "fairPriceThresholdMad": 45
        },
        "durationMinutes": {
          "min": 8,
          "max": 14
        },
        "distanceKm": 2.7,
        "comfort": 4,
        "availability": "always",
        "maxPassengers": 3,
        "luggageFit": "cabin",
        "recommendedForGroups": false,
        "info": "Door-to-door boulevard ride between Massira (1-3) and Azli. Max 3 passengers per petit taxi.",
        "pickupPoint": "Massira 3 / Rond-point Doha",
        "dropoffPoint": "Souk Azli / Azli Sud"
      },
      {
        "id": "mk-mas-az-app",
        "mode": "ride-app",
        "label": "Ride-Hailing App (inDrive / Roby / Uber)",
        "recommended": false,
        "tag": "No Haggling",
        "price": {
          "currency": "MAD",
          "min": 20,
          "max": 40,
          "unit": "per-ride",
          "meterExpected": false,
          "priceNote": "inDrive (cash bid) usually sits near 20–30 MAD; Roby adds a ~15 MAD dispatch fee on top of metered taxis; Uber uses licensed cars at higher upfront fares.",
          "nightSurchargeNote": "Late-night demand pushes app fares to ~25–55 MAD.",
          "nightSurchargePercent": 30,
          "nightMin": 25,
          "nightMax": 55,
          "fairPriceThresholdMad": 50
        },
        "durationMinutes": {
          "min": 8,
          "max": 20
        },
        "distanceKm": 2.7,
        "comfort": 4,
        "availability": "frequent",
        "maxPassengers": 4,
        "luggageFit": "cabin",
        "recommendedForGroups": false,
        "operatorsOrApps": [
          "inDrive",
          "Roby",
          "Uber"
        ],
        "info": "Good way to avoid meter arguments. Move 1–2 blocks away from parked taxi stands when calling an inDrive driver.",
        "pickupPoint": "Massira 3 / Rond-point Doha",
        "dropoffPoint": "Souk Azli / Azli Sud"
      },
      {
        "id": "mk-mas-az-bus",
        "mode": "city-bus",
        "label": "Marrakech Hafila City Bus (Line 5)",
        "tag": "Cheapest",
        "price": {
          "currency": "MAD",
          "fixed": 5,
          "unit": "per-person",
          "priceNote": "4–5 MAD paid in cash/coins on board (Marrakech Hafila, formerly ALSA).",
          "nightSurchargeNote": "No reliable late-night service after ~22:00–23:00; switch to a taxi or ride app.",
          "nightSurchargePercent": 0,
          "nightMin": 5,
          "nightMax": 5
        },
        "durationMinutes": {
          "min": 15,
          "max": 35
        },
        "distanceKm": 3.1,
        "comfort": 2,
        "availability": "frequent",
        "maxPassengers": 40,
        "luggageFit": "hand-bag",
        "recommendedForGroups": false,
        "operatorsOrApps": [
          "Marrakech Hafila (Supratours / ONCF)"
        ],
        "info": "Direct urban bus option between Rond-point Doha / Massira 3 and Souk Azli / Azli Sud. Stops are not announced aloud—watch live GPS.",
        "pickupPoint": "Rond-point Doha / Massira 3",
        "dropoffPoint": "Souk Azli / Azli Sud"
      }
    ],
    "guides": [
      {
        "stepNumber": 1,
        "title": "Leave from Massira 3 / Rond-point Doha",
        "description": "Step onto a main moving avenue near Massira 3 / Rond-point Doha—avoid standing directly next to parked taxi ranks if calling a ride app.",
        "landmarkOrStop": "Massira 3 / Rond-point Doha"
      },
      {
        "stepNumber": 2,
        "title": "Confirm the Meter Before Moving",
        "description": "Show the French/Darija driver card and say \"Compteur, afak\" (Meter, please). Expected daytime fare is ~16–28 MAD (+50% after 20:00)."
      },
      {
        "stepNumber": 3,
        "title": "Arrive at Souk Azli / Azli Sud",
        "description": "Keep small coins and 20 MAD notes ready—drivers often claim they cannot break 100 or 200 MAD bills.",
        "landmarkOrStop": "Souk Azli / Azli Sud"
      }
    ],
    "advices": [
      {
        "id": "mk-mas-az-meter",
        "type": "scam-alert",
        "title": "Skip Meter-Refusing Parked Taxis",
        "message": "If a parked driver refuses the meter and demands over 45 MAD by day (65 MAD at night), step out and hail the next moving beige cab or use Roby/inDrive."
      },
      {
        "id": "mk-mas-az-night",
        "type": "night",
        "title": "Legal +50% Night Tariff After 20:00",
        "message": "Marrakech petit taxis switch to Tariff 2 (+50%) between 20:00 and 06:00, bringing this trip to roughly 25–40 MAD. Carry small bills for easy payment."
      },
      {
        "id": "mk-mas-az-return",
        "type": "tip",
        "title": "Plan Your Return Pickup Early",
        "message": "Empty street taxis can be scarce deep inside Azli. Save your driver’s WhatsApp number, use inDrive/Uber, or walk out to the main boulevard."
      }
    ],
    "taxiFareCheck": {
      "dayFairMinMad": 16,
      "dayFairMaxMad": 28,
      "nightFairMinMad": 25,
      "nightFairMaxMad": 40,
      "overchargeDayMad": 45,
      "overchargeNightMad": 65,
      "note": "Beige petit taxis must use the meter within Marrakech city limits (+50% Tariff 2 after 20:00)."
    },
    "driverCard": {
      "destinationFrench": "Azli (Souk Azli / Azli Sud)",
      "destinationArabic": "أزلي (سوق أزلي / أزلي الجنوبي)",
      "destinationPhonetic": "Azli",
      "nearestGateFrench": "Souk Azli / Azli Sud",
      "nearestGateArabic": "سوق أزلي / أزلي الجنوبي",
      "meterPhraseFrench": "Le compteur s’il vous plaît",
      "meterPhraseArabic": "شعل الكونتور عافاك",
      "landmarkTipFrench": "Près d’Iziki et Hay Hassani, côté Souk Azli"
    },
    "categoryNotes": {
      "stays": "Full vehicle access on both ends makes door-to-door luggage transfers easy—use a private car or minivan if carrying 3+ big suitcases or travelling with 4+ guests.",
      "eats": "Going out for dinner after 20:00? Budget for the +50% legal night taxi rate (~25–40 MAD) and confirm your ride-app pickup pin on a lit main avenue.",
      "things-to-do": "Expect roughly 8–14 min door-to-door outside peak afternoon rush hour (17:30–19:30).",
      "shops": "Shoppers heading light can use Marrakech Hafila Line 5 for 4–5 MAD, or grab a beige taxi back with bags."
    }
  },
  {
    "id": "marrakech:hay-hassani->mhamid",
    "cityId": "marrakech",
    "fromNeighborhood": "Hay Hassani",
    "toNeighborhood": "M’hamid",
    "bidirectional": true,
    "estimatedDistanceKm": 4.2,
    "summary": "About 4.2 km between Hay Hassani and M’hamid (11–19 min by car). A metered beige petit taxi runs ~22–36 MAD by day (+50% after 20:00). Direct Marrakech Hafila buses (Lines 20, 21) cost 4–5 MAD.",
    "options": [
      {
        "id": "mk-hh-mh-taxi",
        "mode": "petit-taxi",
        "label": "Beige Petit Taxi (Metered)",
        "recommended": true,
        "tag": "Best Overall",
        "price": {
          "currency": "MAD",
          "min": 22,
          "max": 36,
          "unit": "per-ride",
          "meterExpected": true,
          "priceNote": "Official meter estimate (~7 MAD min day, ~5–5.5 MAD/km). Parked drivers may quote higher flat rates—flag a moving cab and say \"Compteur, afak.\"",
          "nightSurchargeNote": "+50% legal night tariff after 20:00 (~35–55 MAD).",
          "nightSurchargePercent": 50,
          "nightMin": 35,
          "nightMax": 55,
          "fairPriceThresholdMad": 55
        },
        "durationMinutes": {
          "min": 11,
          "max": 19
        },
        "distanceKm": 4.2,
        "comfort": 4,
        "availability": "always",
        "maxPassengers": 3,
        "luggageFit": "cabin",
        "recommendedForGroups": false,
        "info": "Door-to-door boulevard ride between Hay Hassani and M’hamid. Max 3 passengers per petit taxi.",
        "pickupPoint": "Avenue d’Essaouira (Hay Hassani)",
        "dropoffPoint": "Qouas / M’hamid 3 (Maatallah) / M’hamid 9"
      },
      {
        "id": "mk-hh-mh-app",
        "mode": "ride-app",
        "label": "Ride-Hailing App (inDrive / Roby / Uber)",
        "recommended": false,
        "tag": "No Haggling",
        "price": {
          "currency": "MAD",
          "min": 25,
          "max": 50,
          "unit": "per-ride",
          "meterExpected": false,
          "priceNote": "inDrive (cash bid) usually sits near 25–38 MAD; Roby adds a ~15 MAD dispatch fee on top of metered taxis; Uber uses licensed cars at higher upfront fares.",
          "nightSurchargeNote": "Late-night demand pushes app fares to ~35–70 MAD.",
          "nightSurchargePercent": 30,
          "nightMin": 35,
          "nightMax": 70,
          "fairPriceThresholdMad": 65
        },
        "durationMinutes": {
          "min": 11,
          "max": 25
        },
        "distanceKm": 4.2,
        "comfort": 4,
        "availability": "frequent",
        "maxPassengers": 4,
        "luggageFit": "cabin",
        "recommendedForGroups": false,
        "operatorsOrApps": [
          "inDrive",
          "Roby",
          "Uber"
        ],
        "info": "Good way to avoid meter arguments. Move 1–2 blocks away from parked taxi stands when calling an inDrive driver.",
        "pickupPoint": "Avenue d’Essaouira (Hay Hassani)",
        "dropoffPoint": "Qouas / M’hamid 3 (Maatallah) / M’hamid 9"
      },
      {
        "id": "mk-hh-mh-bus",
        "mode": "city-bus",
        "label": "Marrakech Hafila City Bus (Lines 20, 21)",
        "tag": "Cheapest",
        "price": {
          "currency": "MAD",
          "fixed": 5,
          "unit": "per-person",
          "priceNote": "4–5 MAD paid in cash/coins on board (Marrakech Hafila, formerly ALSA).",
          "nightSurchargeNote": "No reliable late-night service after ~22:00–23:00; switch to a taxi or ride app.",
          "nightSurchargePercent": 0,
          "nightMin": 5,
          "nightMax": 5
        },
        "durationMinutes": {
          "min": 16,
          "max": 36
        },
        "distanceKm": 4.8,
        "comfort": 2,
        "availability": "frequent",
        "maxPassengers": 40,
        "luggageFit": "hand-bag",
        "recommendedForGroups": false,
        "operatorsOrApps": [
          "Marrakech Hafila (Supratours / ONCF)"
        ],
        "info": "Direct urban bus option between Hay Hassani / Avenue d’Essaouira and Qouas / M’hamid 3 / M’hamid 9. Stops are not announced aloud—watch live GPS.",
        "pickupPoint": "Hay Hassani / Avenue d’Essaouira",
        "dropoffPoint": "Qouas / M’hamid 3 / M’hamid 9"
      }
    ],
    "guides": [
      {
        "stepNumber": 1,
        "title": "Leave from Avenue d’Essaouira (Hay Hassani)",
        "description": "Step onto a main moving avenue near Avenue d’Essaouira (Hay Hassani)—avoid standing directly next to parked taxi ranks if calling a ride app.",
        "landmarkOrStop": "Avenue d’Essaouira (Hay Hassani)"
      },
      {
        "stepNumber": 2,
        "title": "Confirm the Meter Before Moving",
        "description": "Show the French/Darija driver card and say \"Compteur, afak\" (Meter, please). Expected daytime fare is ~22–36 MAD (+50% after 20:00)."
      },
      {
        "stepNumber": 3,
        "title": "Arrive at Qouas / M’hamid 3 (Maatallah) / M’hamid 9",
        "description": "Keep small coins and 20 MAD notes ready—drivers often claim they cannot break 100 or 200 MAD bills.",
        "landmarkOrStop": "Qouas / M’hamid 3 (Maatallah) / M’hamid 9"
      }
    ],
    "advices": [
      {
        "id": "mk-hh-mh-meter",
        "type": "scam-alert",
        "title": "Skip Meter-Refusing Parked Taxis",
        "message": "If a parked driver refuses the meter and demands over 55 MAD by day (85 MAD at night), step out and hail the next moving beige cab or use Roby/inDrive."
      },
      {
        "id": "mk-hh-mh-night",
        "type": "night",
        "title": "Legal +50% Night Tariff After 20:00",
        "message": "Marrakech petit taxis switch to Tariff 2 (+50%) between 20:00 and 06:00, bringing this trip to roughly 35–55 MAD. Carry small bills for easy payment."
      },
      {
        "id": "mk-hh-mh-hay-hassani-confusion",
        "title": "Check City Pin: Marrakech Hay Hassani",
        "message": "Confirm your map pin is inside Marrakech (next to Massira 1 on Avenue d’Essaouira) and not Casablanca’s Hay Hassani.",
        "type": "warning"
      },
      {
        "id": "mk-hh-mh-mhamid-confusion",
        "title": "Urban M’hamid vs Desert Village",
        "message": "This is Marrakech’s residential M’hamid district south of Menara Airport—not M’hamid El Ghizlane, the Sahara village ~448 km away.",
        "type": "warning"
      }
    ],
    "taxiFareCheck": {
      "dayFairMinMad": 22,
      "dayFairMaxMad": 36,
      "nightFairMinMad": 35,
      "nightFairMaxMad": 55,
      "overchargeDayMad": 55,
      "overchargeNightMad": 85,
      "note": "Beige petit taxis must use the meter within Marrakech city limits (+50% Tariff 2 after 20:00)."
    },
    "driverCard": {
      "destinationFrench": "M’hamid (Qouas / M’hamid 3–9)",
      "destinationArabic": "المحاميد (قواس / المحاميد 3-9)",
      "destinationPhonetic": "El M’hamid",
      "nearestGateFrench": "Qouas / M’hamid 3 (Maatallah)",
      "nearestGateArabic": "قواس / المحاميد 3 (معطى الله)",
      "meterPhraseFrench": "Le compteur s’il vous plaît",
      "meterPhraseArabic": "شعل الكونتور عافاك",
      "landmarkTipFrench": "Quartier urbain après l’aéroport—préciser le numéro (ex. M’hamid 9)"
    },
    "categoryNotes": {
      "stays": "Full vehicle access on both ends makes door-to-door luggage transfers easy—use a private car or minivan if carrying 3+ big suitcases or travelling with 4+ guests.",
      "eats": "Going out for dinner after 20:00? Budget for the +50% legal night taxi rate (~35–55 MAD) and confirm your ride-app pickup pin on a lit main avenue.",
      "things-to-do": "Expect roughly 11–19 min door-to-door outside peak afternoon rush hour (17:30–19:30).",
      "shops": "Shoppers heading light can use Marrakech Hafila Lines 20, 21 for 4–5 MAD, or grab a beige taxi back with bags."
    }
  },
  {
    "id": "marrakech:hay-hassani->socoma",
    "cityId": "marrakech",
    "fromNeighborhood": "Hay Hassani",
    "toNeighborhood": "Socoma",
    "bidirectional": true,
    "estimatedDistanceKm": 2.9,
    "summary": "About 2.9 km between Hay Hassani and Socoma (8–15 min by car). A metered beige petit taxi runs ~18–28 MAD by day (+50% after 20:00).",
    "options": [
      {
        "id": "mk-hh-soc-walk",
        "mode": "walk",
        "label": "Walk between Hay Hassani and Socoma",
        "recommended": false,
        "tag": "Cheapest",
        "price": {
          "currency": "MAD",
          "fixed": 0,
          "unit": "per-person",
          "priceNote": "Free on foot.",
          "nightMin": 0,
          "nightMax": 0,
          "nightSurchargePercent": 0
        },
        "durationMinutes": {
          "min": 35,
          "max": 44
        },
        "distanceKm": 2.9,
        "comfort": 3,
        "availability": "always",
        "maxPassengers": 10,
        "luggageFit": "hand-bag",
        "recommendedForGroups": false,
        "info": "Straightforward 35–44 min urban walk linking Pharmacie Hay Hassani / Avenue d’Essaouira and Mosquée Socoma / Terminus Socoma. Avoid midday heat in summer.",
        "pickupPoint": "Avenue d’Essaouira (Hay Hassani)",
        "dropoffPoint": "Mosquée Socoma / Terminus Socoma"
      },
      {
        "id": "mk-hh-soc-taxi",
        "mode": "petit-taxi",
        "label": "Beige Petit Taxi (Metered)",
        "recommended": true,
        "tag": "Best Overall",
        "price": {
          "currency": "MAD",
          "min": 18,
          "max": 28,
          "unit": "per-ride",
          "meterExpected": true,
          "priceNote": "Official meter estimate (~7 MAD min day, ~5–5.5 MAD/km). Parked drivers may quote higher flat rates—flag a moving cab and say \"Compteur, afak.\"",
          "nightSurchargeNote": "+50% legal night tariff after 20:00 (~25–40 MAD).",
          "nightSurchargePercent": 50,
          "nightMin": 25,
          "nightMax": 40,
          "fairPriceThresholdMad": 45
        },
        "durationMinutes": {
          "min": 8,
          "max": 15
        },
        "distanceKm": 2.9,
        "comfort": 4,
        "availability": "always",
        "maxPassengers": 3,
        "luggageFit": "cabin",
        "recommendedForGroups": false,
        "info": "Door-to-door boulevard ride between Hay Hassani and Socoma. Max 3 passengers per petit taxi.",
        "pickupPoint": "Avenue d’Essaouira (Hay Hassani)",
        "dropoffPoint": "Mosquée Socoma / Terminus Socoma"
      },
      {
        "id": "mk-hh-soc-app",
        "mode": "ride-app",
        "label": "Ride-Hailing App (inDrive / Roby / Uber)",
        "recommended": false,
        "tag": "No Haggling",
        "price": {
          "currency": "MAD",
          "min": 20,
          "max": 40,
          "unit": "per-ride",
          "meterExpected": false,
          "priceNote": "inDrive (cash bid) usually sits near 20–30 MAD; Roby adds a ~15 MAD dispatch fee on top of metered taxis; Uber uses licensed cars at higher upfront fares.",
          "nightSurchargeNote": "Late-night demand pushes app fares to ~25–55 MAD.",
          "nightSurchargePercent": 30,
          "nightMin": 25,
          "nightMax": 55,
          "fairPriceThresholdMad": 50
        },
        "durationMinutes": {
          "min": 8,
          "max": 21
        },
        "distanceKm": 2.9,
        "comfort": 4,
        "availability": "frequent",
        "maxPassengers": 4,
        "luggageFit": "cabin",
        "recommendedForGroups": false,
        "operatorsOrApps": [
          "inDrive",
          "Roby",
          "Uber"
        ],
        "info": "Good way to avoid meter arguments. Move 1–2 blocks away from parked taxi stands when calling an inDrive driver.",
        "pickupPoint": "Avenue d’Essaouira (Hay Hassani)",
        "dropoffPoint": "Mosquée Socoma / Terminus Socoma"
      },
      {
        "id": "mk-hh-soc-bus",
        "mode": "city-bus",
        "label": "Marrakech Hafila City Bus (Transfer via Bab Doukkala or Arset El Bilk)",
        "tag": "Cheapest",
        "price": {
          "currency": "MAD",
          "fixed": 10,
          "unit": "per-person",
          "priceNote": "Requires 2 buses (~4–5 MAD each, cash/coins on board) switching at Bab Doukkala, Place 16 Novembre, or Arset El Bilk.",
          "nightSurchargeNote": "No reliable late-night service after ~22:00–23:00; switch to a taxi or ride app.",
          "nightSurchargePercent": 0,
          "nightMin": 10,
          "nightMax": 10
        },
        "durationMinutes": {
          "min": 25,
          "max": 55
        },
        "distanceKm": 3.3,
        "comfort": 2,
        "availability": "frequent",
        "maxPassengers": 40,
        "luggageFit": "hand-bag",
        "recommendedForGroups": false,
        "operatorsOrApps": [
          "Marrakech Hafila (Supratours / ONCF)"
        ],
        "info": "Take 5 or 20 toward central Marrakech, then switch to 66. Best for light bags only.",
        "pickupPoint": "Hay Hassani / Avenue d’Essaouira",
        "dropoffPoint": "Terminus Socoma / Mosquée Socoma"
      }
    ],
    "guides": [
      {
        "stepNumber": 1,
        "title": "Leave from Avenue d’Essaouira (Hay Hassani)",
        "description": "Step onto a main moving avenue near Avenue d’Essaouira (Hay Hassani)—avoid standing directly next to parked taxi ranks if calling a ride app.",
        "landmarkOrStop": "Avenue d’Essaouira (Hay Hassani)"
      },
      {
        "stepNumber": 2,
        "title": "Confirm the Meter Before Moving",
        "description": "Show the French/Darija driver card and say \"Compteur, afak\" (Meter, please). Expected daytime fare is ~18–28 MAD (+50% after 20:00)."
      },
      {
        "stepNumber": 3,
        "title": "Arrive at Mosquée Socoma / Terminus Socoma",
        "description": "Keep small coins and 20 MAD notes ready—drivers often claim they cannot break 100 or 200 MAD bills.",
        "landmarkOrStop": "Mosquée Socoma / Terminus Socoma"
      }
    ],
    "advices": [
      {
        "id": "mk-hh-soc-meter",
        "type": "scam-alert",
        "title": "Skip Meter-Refusing Parked Taxis",
        "message": "If a parked driver refuses the meter and demands over 45 MAD by day (65 MAD at night), step out and hail the next moving beige cab or use Roby/inDrive."
      },
      {
        "id": "mk-hh-soc-night",
        "type": "night",
        "title": "Legal +50% Night Tariff After 20:00",
        "message": "Marrakech petit taxis switch to Tariff 2 (+50%) between 20:00 and 06:00, bringing this trip to roughly 25–40 MAD. Carry small bills for easy payment."
      },
      {
        "id": "mk-hh-soc-return",
        "type": "tip",
        "title": "Plan Your Return Pickup Early",
        "message": "Empty street taxis can be scarce deep inside Socoma. Save your driver’s WhatsApp number, use inDrive/Uber, or walk out to the main boulevard."
      },
      {
        "id": "mk-hh-soc-hay-hassani-confusion",
        "title": "Check City Pin: Marrakech Hay Hassani",
        "message": "Confirm your map pin is inside Marrakech (next to Massira 1 on Avenue d’Essaouira) and not Casablanca’s Hay Hassani.",
        "type": "warning"
      }
    ],
    "taxiFareCheck": {
      "dayFairMinMad": 18,
      "dayFairMaxMad": 28,
      "nightFairMinMad": 25,
      "nightFairMaxMad": 40,
      "overchargeDayMad": 45,
      "overchargeNightMad": 65,
      "note": "Beige petit taxis must use the meter within Marrakech city limits (+50% Tariff 2 after 20:00)."
    },
    "driverCard": {
      "destinationFrench": "Socoma (Mosquée Socoma / Terminus)",
      "destinationArabic": "سوكوما (مسجد سوكوما / المحطة)",
      "destinationPhonetic": "Socoma",
      "nearestGateFrench": "Mosquée Socoma / Terminus Socoma",
      "nearestGateArabic": "مسجد سوكوما / تيرمينيس سوكوما",
      "meterPhraseFrench": "Le compteur s’il vous plaît",
      "meterPhraseArabic": "شعل الكونتور عافاك",
      "landmarkTipFrench": "Près d’Azli et Iziki, terminus du bus 66"
    },
    "categoryNotes": {
      "stays": "Full vehicle access on both ends makes door-to-door luggage transfers easy—use a private car or minivan if carrying 3+ big suitcases or travelling with 4+ guests.",
      "eats": "Going out for dinner after 20:00? Budget for the +50% legal night taxi rate (~25–40 MAD) and confirm your ride-app pickup pin on a lit main avenue.",
      "things-to-do": "Expect roughly 8–15 min door-to-door outside peak afternoon rush hour (17:30–19:30).",
      "shops": "If carrying bulky shopping bags, use a direct petit taxi or ride app rather than switching buses with parcels."
    }
  },
  {
    "id": "marrakech:hay-hassani->iziki",
    "cityId": "marrakech",
    "fromNeighborhood": "Hay Hassani",
    "toNeighborhood": "Iziki",
    "bidirectional": true,
    "estimatedDistanceKm": 2.2,
    "summary": "About 2.2 km between Hay Hassani and Iziki (7–13 min by car). A metered beige petit taxi runs ~14–24 MAD by day (+50% after 20:00). Direct Marrakech Hafila bus (Line 5) costs 4–5 MAD.",
    "options": [
      {
        "id": "mk-hh-iz-walk",
        "mode": "walk",
        "label": "Walk between Hay Hassani and Iziki",
        "recommended": true,
        "tag": "Best Overall",
        "price": {
          "currency": "MAD",
          "fixed": 0,
          "unit": "per-person",
          "priceNote": "Free on foot.",
          "nightMin": 0,
          "nightMax": 0,
          "nightSurchargePercent": 0
        },
        "durationMinutes": {
          "min": 26,
          "max": 33
        },
        "distanceKm": 2.2,
        "comfort": 4,
        "availability": "always",
        "maxPassengers": 10,
        "luggageFit": "hand-bag",
        "recommendedForGroups": false,
        "info": "Straightforward 26–33 min urban walk linking Pharmacie Hay Hassani / Avenue d’Essaouira and Iziki 1 / Ferran Trab. Avoid midday heat in summer.",
        "pickupPoint": "Avenue d’Essaouira (Hay Hassani)",
        "dropoffPoint": "Iziki 1 / Ferran Trab"
      },
      {
        "id": "mk-hh-iz-taxi",
        "mode": "petit-taxi",
        "label": "Beige Petit Taxi (Metered)",
        "recommended": false,
        "tag": "Fastest",
        "price": {
          "currency": "MAD",
          "min": 14,
          "max": 24,
          "unit": "per-ride",
          "meterExpected": true,
          "priceNote": "Official meter estimate (~7 MAD min day, ~5–5.5 MAD/km). Parked drivers may quote higher flat rates—flag a moving cab and say \"Compteur, afak.\"",
          "nightSurchargeNote": "+50% legal night tariff after 20:00 (~20–35 MAD).",
          "nightSurchargePercent": 50,
          "nightMin": 20,
          "nightMax": 35,
          "fairPriceThresholdMad": 35
        },
        "durationMinutes": {
          "min": 7,
          "max": 13
        },
        "distanceKm": 2.2,
        "comfort": 4,
        "availability": "always",
        "maxPassengers": 3,
        "luggageFit": "cabin",
        "recommendedForGroups": false,
        "info": "Door-to-door boulevard ride between Hay Hassani and Iziki. Max 3 passengers per petit taxi.",
        "pickupPoint": "Avenue d’Essaouira (Hay Hassani)",
        "dropoffPoint": "Iziki 1 / Ferran Trab"
      },
      {
        "id": "mk-hh-iz-app",
        "mode": "ride-app",
        "label": "Ride-Hailing App (inDrive / Roby / Uber)",
        "recommended": false,
        "tag": "No Haggling",
        "price": {
          "currency": "MAD",
          "min": 15,
          "max": 35,
          "unit": "per-ride",
          "meterExpected": false,
          "priceNote": "inDrive (cash bid) usually sits near 15–25 MAD; Roby adds a ~15 MAD dispatch fee on top of metered taxis; Uber uses licensed cars at higher upfront fares.",
          "nightSurchargeNote": "Late-night demand pushes app fares to ~20–45 MAD.",
          "nightSurchargePercent": 30,
          "nightMin": 20,
          "nightMax": 45,
          "fairPriceThresholdMad": 45
        },
        "durationMinutes": {
          "min": 7,
          "max": 19
        },
        "distanceKm": 2.2,
        "comfort": 4,
        "availability": "frequent",
        "maxPassengers": 4,
        "luggageFit": "cabin",
        "recommendedForGroups": false,
        "operatorsOrApps": [
          "inDrive",
          "Roby",
          "Uber"
        ],
        "info": "Good way to avoid meter arguments. Move 1–2 blocks away from parked taxi stands when calling an inDrive driver.",
        "pickupPoint": "Avenue d’Essaouira (Hay Hassani)",
        "dropoffPoint": "Iziki 1 / Ferran Trab"
      },
      {
        "id": "mk-hh-iz-bus",
        "mode": "city-bus",
        "label": "Marrakech Hafila City Bus (Line 5)",
        "tag": "Budget",
        "price": {
          "currency": "MAD",
          "fixed": 5,
          "unit": "per-person",
          "priceNote": "4–5 MAD paid in cash/coins on board (Marrakech Hafila, formerly ALSA).",
          "nightSurchargeNote": "No reliable late-night service after ~22:00–23:00; switch to a taxi or ride app.",
          "nightSurchargePercent": 0,
          "nightMin": 5,
          "nightMax": 5
        },
        "durationMinutes": {
          "min": 15,
          "max": 35
        },
        "distanceKm": 2.5,
        "comfort": 2,
        "availability": "frequent",
        "maxPassengers": 40,
        "luggageFit": "hand-bag",
        "recommendedForGroups": false,
        "operatorsOrApps": [
          "Marrakech Hafila (Supratours / ONCF)"
        ],
        "info": "Direct urban bus option between Hay Hassani / Avenue d’Essaouira and Iziki 1 / Route d’Essaouira. Stops are not announced aloud—watch live GPS.",
        "pickupPoint": "Hay Hassani / Avenue d’Essaouira",
        "dropoffPoint": "Iziki 1 / Route d’Essaouira"
      }
    ],
    "guides": [
      {
        "stepNumber": 1,
        "title": "Leave from Avenue d’Essaouira (Hay Hassani)",
        "description": "Step onto a main moving avenue near Avenue d’Essaouira (Hay Hassani)—avoid standing directly next to parked taxi ranks if calling a ride app.",
        "landmarkOrStop": "Avenue d’Essaouira (Hay Hassani)"
      },
      {
        "stepNumber": 2,
        "title": "Confirm the Meter Before Moving",
        "description": "Show the French/Darija driver card and say \"Compteur, afak\" (Meter, please). Expected daytime fare is ~14–24 MAD (+50% after 20:00)."
      },
      {
        "stepNumber": 3,
        "title": "Arrive at Iziki 1 / Ferran Trab",
        "description": "Keep small coins and 20 MAD notes ready—drivers often claim they cannot break 100 or 200 MAD bills.",
        "landmarkOrStop": "Iziki 1 / Ferran Trab"
      }
    ],
    "advices": [
      {
        "id": "mk-hh-iz-meter",
        "type": "scam-alert",
        "title": "Skip Meter-Refusing Parked Taxis",
        "message": "If a parked driver refuses the meter and demands over 35 MAD by day (55 MAD at night), step out and hail the next moving beige cab or use Roby/inDrive."
      },
      {
        "id": "mk-hh-iz-night",
        "type": "night",
        "title": "Legal +50% Night Tariff After 20:00",
        "message": "Marrakech petit taxis switch to Tariff 2 (+50%) between 20:00 and 06:00, bringing this trip to roughly 20–35 MAD. Carry small bills for easy payment."
      },
      {
        "id": "mk-hh-iz-return",
        "type": "tip",
        "title": "Plan Your Return Pickup Early",
        "message": "Empty street taxis can be scarce deep inside Iziki. Save your driver’s WhatsApp number, use inDrive/Uber, or walk out to the main boulevard."
      },
      {
        "id": "mk-hh-iz-hay-hassani-confusion",
        "title": "Check City Pin: Marrakech Hay Hassani",
        "message": "Confirm your map pin is inside Marrakech (next to Massira 1 on Avenue d’Essaouira) and not Casablanca’s Hay Hassani.",
        "type": "warning"
      }
    ],
    "taxiFareCheck": {
      "dayFairMinMad": 14,
      "dayFairMaxMad": 24,
      "nightFairMinMad": 20,
      "nightFairMaxMad": 35,
      "overchargeDayMad": 35,
      "overchargeNightMad": 55,
      "note": "Beige petit taxis must use the meter within Marrakech city limits (+50% Tariff 2 after 20:00)."
    },
    "driverCard": {
      "destinationFrench": "Iziki (Iziki 1 / Ferran Trab)",
      "destinationArabic": "إيزيكي (إيزيكي 1 / فران التراب)",
      "destinationPhonetic": "Iziki",
      "nearestGateFrench": "Iziki 1 / Ferran Trab",
      "nearestGateArabic": "إيزيكي 1 / فران التراب",
      "meterPhraseFrench": "Le compteur s’il vous plaît",
      "meterPhraseArabic": "شعل الكونتور عافاك",
      "landmarkTipFrench": "Route d’Essaouira, juste après Massira / Azli"
    },
    "categoryNotes": {
      "stays": "Full vehicle access on both ends makes door-to-door luggage transfers easy—use a private car or minivan if carrying 3+ big suitcases or travelling with 4+ guests.",
      "eats": "Going out for dinner after 20:00? Budget for the +50% legal night taxi rate (~20–35 MAD) and confirm your ride-app pickup pin on a lit main avenue.",
      "things-to-do": "Expect roughly 7–13 min door-to-door outside peak afternoon rush hour (17:30–19:30).",
      "shops": "Shoppers heading light can use Marrakech Hafila Line 5 for 4–5 MAD, or grab a beige taxi back with bags."
    }
  },
  {
    "id": "marrakech:hay-hassani->azli",
    "cityId": "marrakech",
    "fromNeighborhood": "Hay Hassani",
    "toNeighborhood": "Azli",
    "bidirectional": true,
    "estimatedDistanceKm": 1.8,
    "summary": "About 1.8 km between Hay Hassani and Azli (6–12 min by car). A metered beige petit taxi runs ~12–22 MAD by day (+50% after 20:00). Direct Marrakech Hafila bus (Line 5) costs 4–5 MAD.",
    "options": [
      {
        "id": "mk-hh-az-walk",
        "mode": "walk",
        "label": "Walk between Hay Hassani and Azli",
        "recommended": true,
        "tag": "Best Overall",
        "price": {
          "currency": "MAD",
          "fixed": 0,
          "unit": "per-person",
          "priceNote": "Free on foot.",
          "nightMin": 0,
          "nightMax": 0,
          "nightSurchargePercent": 0
        },
        "durationMinutes": {
          "min": 22,
          "max": 27
        },
        "distanceKm": 1.8,
        "comfort": 4,
        "availability": "always",
        "maxPassengers": 10,
        "luggageFit": "hand-bag",
        "recommendedForGroups": false,
        "info": "Straightforward 22–27 min urban walk linking Pharmacie Hay Hassani / Avenue d’Essaouira and Souk Azli / Azli Sud. Avoid midday heat in summer.",
        "pickupPoint": "Avenue d’Essaouira (Hay Hassani)",
        "dropoffPoint": "Souk Azli / Azli Sud"
      },
      {
        "id": "mk-hh-az-taxi",
        "mode": "petit-taxi",
        "label": "Beige Petit Taxi (Metered)",
        "recommended": false,
        "tag": "Fastest",
        "price": {
          "currency": "MAD",
          "min": 12,
          "max": 22,
          "unit": "per-ride",
          "meterExpected": true,
          "priceNote": "Official meter estimate (~7 MAD min day, ~5–5.5 MAD/km). Parked drivers may quote higher flat rates—flag a moving cab and say \"Compteur, afak.\"",
          "nightSurchargeNote": "+50% legal night tariff after 20:00 (~20–35 MAD).",
          "nightSurchargePercent": 50,
          "nightMin": 20,
          "nightMax": 35,
          "fairPriceThresholdMad": 35
        },
        "durationMinutes": {
          "min": 6,
          "max": 12
        },
        "distanceKm": 1.8,
        "comfort": 4,
        "availability": "always",
        "maxPassengers": 3,
        "luggageFit": "cabin",
        "recommendedForGroups": false,
        "info": "Door-to-door boulevard ride between Hay Hassani and Azli. Max 3 passengers per petit taxi.",
        "pickupPoint": "Avenue d’Essaouira (Hay Hassani)",
        "dropoffPoint": "Souk Azli / Azli Sud"
      },
      {
        "id": "mk-hh-az-app",
        "mode": "ride-app",
        "label": "Ride-Hailing App (inDrive / Roby / Uber)",
        "recommended": false,
        "tag": "No Haggling",
        "price": {
          "currency": "MAD",
          "min": 15,
          "max": 35,
          "unit": "per-ride",
          "meterExpected": false,
          "priceNote": "inDrive (cash bid) usually sits near 15–25 MAD; Roby adds a ~15 MAD dispatch fee on top of metered taxis; Uber uses licensed cars at higher upfront fares.",
          "nightSurchargeNote": "Late-night demand pushes app fares to ~20–45 MAD.",
          "nightSurchargePercent": 30,
          "nightMin": 20,
          "nightMax": 45,
          "fairPriceThresholdMad": 45
        },
        "durationMinutes": {
          "min": 6,
          "max": 18
        },
        "distanceKm": 1.8,
        "comfort": 4,
        "availability": "frequent",
        "maxPassengers": 4,
        "luggageFit": "cabin",
        "recommendedForGroups": false,
        "operatorsOrApps": [
          "inDrive",
          "Roby",
          "Uber"
        ],
        "info": "Good way to avoid meter arguments. Move 1–2 blocks away from parked taxi stands when calling an inDrive driver.",
        "pickupPoint": "Avenue d’Essaouira (Hay Hassani)",
        "dropoffPoint": "Souk Azli / Azli Sud"
      },
      {
        "id": "mk-hh-az-bus",
        "mode": "city-bus",
        "label": "Marrakech Hafila City Bus (Line 5)",
        "tag": "Budget",
        "price": {
          "currency": "MAD",
          "fixed": 5,
          "unit": "per-person",
          "priceNote": "4–5 MAD paid in cash/coins on board (Marrakech Hafila, formerly ALSA).",
          "nightSurchargeNote": "No reliable late-night service after ~22:00–23:00; switch to a taxi or ride app.",
          "nightSurchargePercent": 0,
          "nightMin": 5,
          "nightMax": 5
        },
        "durationMinutes": {
          "min": 15,
          "max": 35
        },
        "distanceKm": 2.1,
        "comfort": 2,
        "availability": "frequent",
        "maxPassengers": 40,
        "luggageFit": "hand-bag",
        "recommendedForGroups": false,
        "operatorsOrApps": [
          "Marrakech Hafila (Supratours / ONCF)"
        ],
        "info": "Direct urban bus option between Hay Hassani / Avenue d’Essaouira and Souk Azli / Azli Sud. Stops are not announced aloud—watch live GPS.",
        "pickupPoint": "Hay Hassani / Avenue d’Essaouira",
        "dropoffPoint": "Souk Azli / Azli Sud"
      }
    ],
    "guides": [
      {
        "stepNumber": 1,
        "title": "Leave from Avenue d’Essaouira (Hay Hassani)",
        "description": "Step onto a main moving avenue near Avenue d’Essaouira (Hay Hassani)—avoid standing directly next to parked taxi ranks if calling a ride app.",
        "landmarkOrStop": "Avenue d’Essaouira (Hay Hassani)"
      },
      {
        "stepNumber": 2,
        "title": "Confirm the Meter Before Moving",
        "description": "Show the French/Darija driver card and say \"Compteur, afak\" (Meter, please). Expected daytime fare is ~12–22 MAD (+50% after 20:00)."
      },
      {
        "stepNumber": 3,
        "title": "Arrive at Souk Azli / Azli Sud",
        "description": "Keep small coins and 20 MAD notes ready—drivers often claim they cannot break 100 or 200 MAD bills.",
        "landmarkOrStop": "Souk Azli / Azli Sud"
      }
    ],
    "advices": [
      {
        "id": "mk-hh-az-meter",
        "type": "scam-alert",
        "title": "Skip Meter-Refusing Parked Taxis",
        "message": "If a parked driver refuses the meter and demands over 35 MAD by day (55 MAD at night), step out and hail the next moving beige cab or use Roby/inDrive."
      },
      {
        "id": "mk-hh-az-night",
        "type": "night",
        "title": "Legal +50% Night Tariff After 20:00",
        "message": "Marrakech petit taxis switch to Tariff 2 (+50%) between 20:00 and 06:00, bringing this trip to roughly 20–35 MAD. Carry small bills for easy payment."
      },
      {
        "id": "mk-hh-az-return",
        "type": "tip",
        "title": "Plan Your Return Pickup Early",
        "message": "Empty street taxis can be scarce deep inside Azli. Save your driver’s WhatsApp number, use inDrive/Uber, or walk out to the main boulevard."
      },
      {
        "id": "mk-hh-az-hay-hassani-confusion",
        "title": "Check City Pin: Marrakech Hay Hassani",
        "message": "Confirm your map pin is inside Marrakech (next to Massira 1 on Avenue d’Essaouira) and not Casablanca’s Hay Hassani.",
        "type": "warning"
      }
    ],
    "taxiFareCheck": {
      "dayFairMinMad": 12,
      "dayFairMaxMad": 22,
      "nightFairMinMad": 20,
      "nightFairMaxMad": 35,
      "overchargeDayMad": 35,
      "overchargeNightMad": 55,
      "note": "Beige petit taxis must use the meter within Marrakech city limits (+50% Tariff 2 after 20:00)."
    },
    "driverCard": {
      "destinationFrench": "Azli (Souk Azli / Azli Sud)",
      "destinationArabic": "أزلي (سوق أزلي / أزلي الجنوبي)",
      "destinationPhonetic": "Azli",
      "nearestGateFrench": "Souk Azli / Azli Sud",
      "nearestGateArabic": "سوق أزلي / أزلي الجنوبي",
      "meterPhraseFrench": "Le compteur s’il vous plaît",
      "meterPhraseArabic": "شعل الكونتور عافاك",
      "landmarkTipFrench": "Près d’Iziki et Hay Hassani, côté Souk Azli"
    },
    "categoryNotes": {
      "stays": "Full vehicle access on both ends makes door-to-door luggage transfers easy—use a private car or minivan if carrying 3+ big suitcases or travelling with 4+ guests.",
      "eats": "Going out for dinner after 20:00? Budget for the +50% legal night taxi rate (~20–35 MAD) and confirm your ride-app pickup pin on a lit main avenue.",
      "things-to-do": "Expect roughly 6–12 min door-to-door outside peak afternoon rush hour (17:30–19:30).",
      "shops": "Shoppers heading light can use Marrakech Hafila Line 5 for 4–5 MAD, or grab a beige taxi back with bags."
    }
  },
  {
    "id": "marrakech:mhamid->socoma",
    "cityId": "marrakech",
    "fromNeighborhood": "M’hamid",
    "toNeighborhood": "Socoma",
    "bidirectional": true,
    "estimatedDistanceKm": 2.3,
    "summary": "About 2.3 km between M’hamid and Socoma (7–13 min by car). A metered beige petit taxi runs ~14–24 MAD by day (+50% after 20:00).",
    "options": [
      {
        "id": "mk-mh-soc-walk",
        "mode": "walk",
        "label": "Walk between M’hamid and Socoma",
        "recommended": false,
        "tag": "Cheapest",
        "price": {
          "currency": "MAD",
          "fixed": 0,
          "unit": "per-person",
          "priceNote": "Free on foot.",
          "nightMin": 0,
          "nightMax": 0,
          "nightSurchargePercent": 0
        },
        "durationMinutes": {
          "min": 28,
          "max": 35
        },
        "distanceKm": 2.3,
        "comfort": 3,
        "availability": "always",
        "maxPassengers": 10,
        "luggageFit": "hand-bag",
        "recommendedForGroups": false,
        "info": "Straightforward 28–35 min urban walk linking Qouas / M’hamid 3 (Maatallah) / M’hamid 9 and Mosquée Socoma / Terminus Socoma. Avoid midday heat in summer.",
        "pickupPoint": "Qouas / Avenue Guemassa / M’hamid 9",
        "dropoffPoint": "Mosquée Socoma / Terminus Socoma"
      },
      {
        "id": "mk-mh-soc-taxi",
        "mode": "petit-taxi",
        "label": "Beige Petit Taxi (Metered)",
        "recommended": true,
        "tag": "Best Overall",
        "price": {
          "currency": "MAD",
          "min": 14,
          "max": 24,
          "unit": "per-ride",
          "meterExpected": true,
          "priceNote": "Official meter estimate (~7 MAD min day, ~5–5.5 MAD/km). Parked drivers may quote higher flat rates—flag a moving cab and say \"Compteur, afak.\"",
          "nightSurchargeNote": "+50% legal night tariff after 20:00 (~20–35 MAD).",
          "nightSurchargePercent": 50,
          "nightMin": 20,
          "nightMax": 35,
          "fairPriceThresholdMad": 35
        },
        "durationMinutes": {
          "min": 7,
          "max": 13
        },
        "distanceKm": 2.3,
        "comfort": 4,
        "availability": "always",
        "maxPassengers": 3,
        "luggageFit": "cabin",
        "recommendedForGroups": false,
        "info": "Door-to-door boulevard ride between M’hamid and Socoma. Max 3 passengers per petit taxi.",
        "pickupPoint": "Qouas / Avenue Guemassa / M’hamid 9",
        "dropoffPoint": "Mosquée Socoma / Terminus Socoma"
      },
      {
        "id": "mk-mh-soc-app",
        "mode": "ride-app",
        "label": "Ride-Hailing App (inDrive / Roby / Uber)",
        "recommended": false,
        "tag": "No Haggling",
        "price": {
          "currency": "MAD",
          "min": 15,
          "max": 35,
          "unit": "per-ride",
          "meterExpected": false,
          "priceNote": "inDrive (cash bid) usually sits near 15–25 MAD; Roby adds a ~15 MAD dispatch fee on top of metered taxis; Uber uses licensed cars at higher upfront fares.",
          "nightSurchargeNote": "Late-night demand pushes app fares to ~20–45 MAD.",
          "nightSurchargePercent": 30,
          "nightMin": 20,
          "nightMax": 45,
          "fairPriceThresholdMad": 45
        },
        "durationMinutes": {
          "min": 7,
          "max": 19
        },
        "distanceKm": 2.3,
        "comfort": 4,
        "availability": "frequent",
        "maxPassengers": 4,
        "luggageFit": "cabin",
        "recommendedForGroups": false,
        "operatorsOrApps": [
          "inDrive",
          "Roby",
          "Uber"
        ],
        "info": "Good way to avoid meter arguments. Move 1–2 blocks away from parked taxi stands when calling an inDrive driver.",
        "pickupPoint": "Qouas / Avenue Guemassa / M’hamid 9",
        "dropoffPoint": "Mosquée Socoma / Terminus Socoma"
      },
      {
        "id": "mk-mh-soc-bus",
        "mode": "city-bus",
        "label": "Marrakech Hafila City Bus (Transfer via Bab Doukkala or Arset El Bilk)",
        "tag": "Cheapest",
        "price": {
          "currency": "MAD",
          "fixed": 10,
          "unit": "per-person",
          "priceNote": "Requires 2 buses (~4–5 MAD each, cash/coins on board) switching at Bab Doukkala, Place 16 Novembre, or Arset El Bilk.",
          "nightSurchargeNote": "No reliable late-night service after ~22:00–23:00; switch to a taxi or ride app.",
          "nightSurchargePercent": 0,
          "nightMin": 10,
          "nightMax": 10
        },
        "durationMinutes": {
          "min": 25,
          "max": 55
        },
        "distanceKm": 2.6,
        "comfort": 2,
        "availability": "frequent",
        "maxPassengers": 40,
        "luggageFit": "hand-bag",
        "recommendedForGroups": false,
        "operatorsOrApps": [
          "Marrakech Hafila (Supratours / ONCF)"
        ],
        "info": "Take 11 or 12 toward central Marrakech, then switch to 66. Best for light bags only.",
        "pickupPoint": "Qouas / M’hamid 3 / M’hamid 9",
        "dropoffPoint": "Terminus Socoma / Mosquée Socoma"
      }
    ],
    "guides": [
      {
        "stepNumber": 1,
        "title": "Leave from Qouas / Avenue Guemassa / M’hamid 9",
        "description": "Step onto a main moving avenue near Qouas / Avenue Guemassa / M’hamid 9—avoid standing directly next to parked taxi ranks if calling a ride app.",
        "landmarkOrStop": "Qouas / Avenue Guemassa / M’hamid 9"
      },
      {
        "stepNumber": 2,
        "title": "Confirm the Meter Before Moving",
        "description": "Show the French/Darija driver card and say \"Compteur, afak\" (Meter, please). Expected daytime fare is ~14–24 MAD (+50% after 20:00)."
      },
      {
        "stepNumber": 3,
        "title": "Arrive at Mosquée Socoma / Terminus Socoma",
        "description": "Keep small coins and 20 MAD notes ready—drivers often claim they cannot break 100 or 200 MAD bills.",
        "landmarkOrStop": "Mosquée Socoma / Terminus Socoma"
      }
    ],
    "advices": [
      {
        "id": "mk-mh-soc-meter",
        "type": "scam-alert",
        "title": "Skip Meter-Refusing Parked Taxis",
        "message": "If a parked driver refuses the meter and demands over 35 MAD by day (55 MAD at night), step out and hail the next moving beige cab or use Roby/inDrive."
      },
      {
        "id": "mk-mh-soc-night",
        "type": "night",
        "title": "Legal +50% Night Tariff After 20:00",
        "message": "Marrakech petit taxis switch to Tariff 2 (+50%) between 20:00 and 06:00, bringing this trip to roughly 20–35 MAD. Carry small bills for easy payment."
      },
      {
        "id": "mk-mh-soc-return",
        "type": "tip",
        "title": "Plan Your Return Pickup Early",
        "message": "Empty street taxis can be scarce deep inside Socoma. Save your driver’s WhatsApp number, use inDrive/Uber, or walk out to the main boulevard."
      },
      {
        "id": "mk-mh-soc-mhamid-confusion",
        "title": "Urban M’hamid vs Desert Village",
        "message": "This is Marrakech’s residential M’hamid district south of Menara Airport—not M’hamid El Ghizlane, the Sahara village ~448 km away.",
        "type": "warning"
      }
    ],
    "taxiFareCheck": {
      "dayFairMinMad": 14,
      "dayFairMaxMad": 24,
      "nightFairMinMad": 20,
      "nightFairMaxMad": 35,
      "overchargeDayMad": 35,
      "overchargeNightMad": 55,
      "note": "Beige petit taxis must use the meter within Marrakech city limits (+50% Tariff 2 after 20:00)."
    },
    "driverCard": {
      "destinationFrench": "Socoma (Mosquée Socoma / Terminus)",
      "destinationArabic": "سوكوما (مسجد سوكوما / المحطة)",
      "destinationPhonetic": "Socoma",
      "nearestGateFrench": "Mosquée Socoma / Terminus Socoma",
      "nearestGateArabic": "مسجد سوكوما / تيرمينيس سوكوما",
      "meterPhraseFrench": "Le compteur s’il vous plaît",
      "meterPhraseArabic": "شعل الكونتور عافاك",
      "landmarkTipFrench": "Près d’Azli et Iziki, terminus du bus 66"
    },
    "categoryNotes": {
      "stays": "Full vehicle access on both ends makes door-to-door luggage transfers easy—use a private car or minivan if carrying 3+ big suitcases or travelling with 4+ guests.",
      "eats": "Going out for dinner after 20:00? Budget for the +50% legal night taxi rate (~20–35 MAD) and confirm your ride-app pickup pin on a lit main avenue.",
      "things-to-do": "Expect roughly 7–13 min door-to-door outside peak afternoon rush hour (17:30–19:30).",
      "shops": "If carrying bulky shopping bags, use a direct petit taxi or ride app rather than switching buses with parcels."
    }
  },
  {
    "id": "marrakech:mhamid->iziki",
    "cityId": "marrakech",
    "fromNeighborhood": "M’hamid",
    "toNeighborhood": "Iziki",
    "bidirectional": true,
    "estimatedDistanceKm": 3.4,
    "summary": "About 3.4 km between M’hamid and Iziki (9–17 min by car). A metered beige petit taxi runs ~18–32 MAD by day (+50% after 20:00).",
    "options": [
      {
        "id": "mk-mh-iz-walk",
        "mode": "walk",
        "label": "Walk between M’hamid and Iziki",
        "recommended": false,
        "tag": "Cheapest",
        "price": {
          "currency": "MAD",
          "fixed": 0,
          "unit": "per-person",
          "priceNote": "Free on foot.",
          "nightMin": 0,
          "nightMax": 0,
          "nightSurchargePercent": 0
        },
        "durationMinutes": {
          "min": 41,
          "max": 51
        },
        "distanceKm": 3.4,
        "comfort": 3,
        "availability": "always",
        "maxPassengers": 10,
        "luggageFit": "hand-bag",
        "recommendedForGroups": false,
        "info": "Straightforward 41–51 min urban walk linking Qouas / M’hamid 3 (Maatallah) / M’hamid 9 and Iziki 1 / Ferran Trab. Avoid midday heat in summer.",
        "pickupPoint": "Qouas / Avenue Guemassa / M’hamid 9",
        "dropoffPoint": "Iziki 1 / Ferran Trab"
      },
      {
        "id": "mk-mh-iz-taxi",
        "mode": "petit-taxi",
        "label": "Beige Petit Taxi (Metered)",
        "recommended": true,
        "tag": "Best Overall",
        "price": {
          "currency": "MAD",
          "min": 18,
          "max": 32,
          "unit": "per-ride",
          "meterExpected": true,
          "priceNote": "Official meter estimate (~7 MAD min day, ~5–5.5 MAD/km). Parked drivers may quote higher flat rates—flag a moving cab and say \"Compteur, afak.\"",
          "nightSurchargeNote": "+50% legal night tariff after 20:00 (~25–50 MAD).",
          "nightSurchargePercent": 50,
          "nightMin": 25,
          "nightMax": 50,
          "fairPriceThresholdMad": 50
        },
        "durationMinutes": {
          "min": 9,
          "max": 17
        },
        "distanceKm": 3.4,
        "comfort": 4,
        "availability": "always",
        "maxPassengers": 3,
        "luggageFit": "cabin",
        "recommendedForGroups": false,
        "info": "Door-to-door boulevard ride between M’hamid and Iziki. Max 3 passengers per petit taxi.",
        "pickupPoint": "Qouas / Avenue Guemassa / M’hamid 9",
        "dropoffPoint": "Iziki 1 / Ferran Trab"
      },
      {
        "id": "mk-mh-iz-app",
        "mode": "ride-app",
        "label": "Ride-Hailing App (inDrive / Roby / Uber)",
        "recommended": false,
        "tag": "No Haggling",
        "price": {
          "currency": "MAD",
          "min": 20,
          "max": 45,
          "unit": "per-ride",
          "meterExpected": false,
          "priceNote": "inDrive (cash bid) usually sits near 20–33 MAD; Roby adds a ~15 MAD dispatch fee on top of metered taxis; Uber uses licensed cars at higher upfront fares.",
          "nightSurchargeNote": "Late-night demand pushes app fares to ~25–60 MAD.",
          "nightSurchargePercent": 30,
          "nightMin": 25,
          "nightMax": 60,
          "fairPriceThresholdMad": 55
        },
        "durationMinutes": {
          "min": 9,
          "max": 23
        },
        "distanceKm": 3.4,
        "comfort": 4,
        "availability": "frequent",
        "maxPassengers": 4,
        "luggageFit": "cabin",
        "recommendedForGroups": false,
        "operatorsOrApps": [
          "inDrive",
          "Roby",
          "Uber"
        ],
        "info": "Good way to avoid meter arguments. Move 1–2 blocks away from parked taxi stands when calling an inDrive driver.",
        "pickupPoint": "Qouas / Avenue Guemassa / M’hamid 9",
        "dropoffPoint": "Iziki 1 / Ferran Trab"
      },
      {
        "id": "mk-mh-iz-bus",
        "mode": "city-bus",
        "label": "Marrakech Hafila City Bus (Transfer via Bab Doukkala or Arset El Bilk)",
        "tag": "Cheapest",
        "price": {
          "currency": "MAD",
          "fixed": 10,
          "unit": "per-person",
          "priceNote": "Requires 2 buses (~4–5 MAD each, cash/coins on board) switching at Bab Doukkala, Place 16 Novembre, or Arset El Bilk.",
          "nightSurchargeNote": "No reliable late-night service after ~22:00–23:00; switch to a taxi or ride app.",
          "nightSurchargePercent": 0,
          "nightMin": 10,
          "nightMax": 10
        },
        "durationMinutes": {
          "min": 25,
          "max": 55
        },
        "distanceKm": 3.9,
        "comfort": 2,
        "availability": "frequent",
        "maxPassengers": 40,
        "luggageFit": "hand-bag",
        "recommendedForGroups": false,
        "operatorsOrApps": [
          "Marrakech Hafila (Supratours / ONCF)"
        ],
        "info": "Take 11 or 12 toward central Marrakech, then switch to 5 or 14. Best for light bags only.",
        "pickupPoint": "Qouas / M’hamid 3 / M’hamid 9",
        "dropoffPoint": "Iziki 1 / Route d’Essaouira"
      }
    ],
    "guides": [
      {
        "stepNumber": 1,
        "title": "Leave from Qouas / Avenue Guemassa / M’hamid 9",
        "description": "Step onto a main moving avenue near Qouas / Avenue Guemassa / M’hamid 9—avoid standing directly next to parked taxi ranks if calling a ride app.",
        "landmarkOrStop": "Qouas / Avenue Guemassa / M’hamid 9"
      },
      {
        "stepNumber": 2,
        "title": "Confirm the Meter Before Moving",
        "description": "Show the French/Darija driver card and say \"Compteur, afak\" (Meter, please). Expected daytime fare is ~18–32 MAD (+50% after 20:00)."
      },
      {
        "stepNumber": 3,
        "title": "Arrive at Iziki 1 / Ferran Trab",
        "description": "Keep small coins and 20 MAD notes ready—drivers often claim they cannot break 100 or 200 MAD bills.",
        "landmarkOrStop": "Iziki 1 / Ferran Trab"
      }
    ],
    "advices": [
      {
        "id": "mk-mh-iz-meter",
        "type": "scam-alert",
        "title": "Skip Meter-Refusing Parked Taxis",
        "message": "If a parked driver refuses the meter and demands over 50 MAD by day (80 MAD at night), step out and hail the next moving beige cab or use Roby/inDrive."
      },
      {
        "id": "mk-mh-iz-night",
        "type": "night",
        "title": "Legal +50% Night Tariff After 20:00",
        "message": "Marrakech petit taxis switch to Tariff 2 (+50%) between 20:00 and 06:00, bringing this trip to roughly 25–50 MAD. Carry small bills for easy payment."
      },
      {
        "id": "mk-mh-iz-return",
        "type": "tip",
        "title": "Plan Your Return Pickup Early",
        "message": "Empty street taxis can be scarce deep inside Iziki. Save your driver’s WhatsApp number, use inDrive/Uber, or walk out to the main boulevard."
      },
      {
        "id": "mk-mh-iz-mhamid-confusion",
        "title": "Urban M’hamid vs Desert Village",
        "message": "This is Marrakech’s residential M’hamid district south of Menara Airport—not M’hamid El Ghizlane, the Sahara village ~448 km away.",
        "type": "warning"
      }
    ],
    "taxiFareCheck": {
      "dayFairMinMad": 18,
      "dayFairMaxMad": 32,
      "nightFairMinMad": 25,
      "nightFairMaxMad": 50,
      "overchargeDayMad": 50,
      "overchargeNightMad": 80,
      "note": "Beige petit taxis must use the meter within Marrakech city limits (+50% Tariff 2 after 20:00)."
    },
    "driverCard": {
      "destinationFrench": "Iziki (Iziki 1 / Ferran Trab)",
      "destinationArabic": "إيزيكي (إيزيكي 1 / فران التراب)",
      "destinationPhonetic": "Iziki",
      "nearestGateFrench": "Iziki 1 / Ferran Trab",
      "nearestGateArabic": "إيزيكي 1 / فران التراب",
      "meterPhraseFrench": "Le compteur s’il vous plaît",
      "meterPhraseArabic": "شعل الكونتور عافاك",
      "landmarkTipFrench": "Route d’Essaouira, juste après Massira / Azli"
    },
    "categoryNotes": {
      "stays": "Full vehicle access on both ends makes door-to-door luggage transfers easy—use a private car or minivan if carrying 3+ big suitcases or travelling with 4+ guests.",
      "eats": "Going out for dinner after 20:00? Budget for the +50% legal night taxi rate (~25–50 MAD) and confirm your ride-app pickup pin on a lit main avenue.",
      "things-to-do": "Expect roughly 9–17 min door-to-door outside peak afternoon rush hour (17:30–19:30).",
      "shops": "If carrying bulky shopping bags, use a direct petit taxi or ride app rather than switching buses with parcels."
    }
  },
  {
    "id": "marrakech:mhamid->azli",
    "cityId": "marrakech",
    "fromNeighborhood": "M’hamid",
    "toNeighborhood": "Azli",
    "bidirectional": true,
    "estimatedDistanceKm": 2.9,
    "summary": "About 2.9 km between M’hamid and Azli (8–15 min by car). A metered beige petit taxi runs ~18–28 MAD by day (+50% after 20:00).",
    "options": [
      {
        "id": "mk-mh-az-walk",
        "mode": "walk",
        "label": "Walk between M’hamid and Azli",
        "recommended": false,
        "tag": "Cheapest",
        "price": {
          "currency": "MAD",
          "fixed": 0,
          "unit": "per-person",
          "priceNote": "Free on foot.",
          "nightMin": 0,
          "nightMax": 0,
          "nightSurchargePercent": 0
        },
        "durationMinutes": {
          "min": 35,
          "max": 44
        },
        "distanceKm": 2.9,
        "comfort": 3,
        "availability": "always",
        "maxPassengers": 10,
        "luggageFit": "hand-bag",
        "recommendedForGroups": false,
        "info": "Straightforward 35–44 min urban walk linking Qouas / M’hamid 3 (Maatallah) / M’hamid 9 and Souk Azli / Azli Sud. Avoid midday heat in summer.",
        "pickupPoint": "Qouas / Avenue Guemassa / M’hamid 9",
        "dropoffPoint": "Souk Azli / Azli Sud"
      },
      {
        "id": "mk-mh-az-taxi",
        "mode": "petit-taxi",
        "label": "Beige Petit Taxi (Metered)",
        "recommended": true,
        "tag": "Best Overall",
        "price": {
          "currency": "MAD",
          "min": 18,
          "max": 28,
          "unit": "per-ride",
          "meterExpected": true,
          "priceNote": "Official meter estimate (~7 MAD min day, ~5–5.5 MAD/km). Parked drivers may quote higher flat rates—flag a moving cab and say \"Compteur, afak.\"",
          "nightSurchargeNote": "+50% legal night tariff after 20:00 (~25–40 MAD).",
          "nightSurchargePercent": 50,
          "nightMin": 25,
          "nightMax": 40,
          "fairPriceThresholdMad": 45
        },
        "durationMinutes": {
          "min": 8,
          "max": 15
        },
        "distanceKm": 2.9,
        "comfort": 4,
        "availability": "always",
        "maxPassengers": 3,
        "luggageFit": "cabin",
        "recommendedForGroups": false,
        "info": "Door-to-door boulevard ride between M’hamid and Azli. Max 3 passengers per petit taxi.",
        "pickupPoint": "Qouas / Avenue Guemassa / M’hamid 9",
        "dropoffPoint": "Souk Azli / Azli Sud"
      },
      {
        "id": "mk-mh-az-app",
        "mode": "ride-app",
        "label": "Ride-Hailing App (inDrive / Roby / Uber)",
        "recommended": false,
        "tag": "No Haggling",
        "price": {
          "currency": "MAD",
          "min": 20,
          "max": 40,
          "unit": "per-ride",
          "meterExpected": false,
          "priceNote": "inDrive (cash bid) usually sits near 20–30 MAD; Roby adds a ~15 MAD dispatch fee on top of metered taxis; Uber uses licensed cars at higher upfront fares.",
          "nightSurchargeNote": "Late-night demand pushes app fares to ~25–55 MAD.",
          "nightSurchargePercent": 30,
          "nightMin": 25,
          "nightMax": 55,
          "fairPriceThresholdMad": 50
        },
        "durationMinutes": {
          "min": 8,
          "max": 21
        },
        "distanceKm": 2.9,
        "comfort": 4,
        "availability": "frequent",
        "maxPassengers": 4,
        "luggageFit": "cabin",
        "recommendedForGroups": false,
        "operatorsOrApps": [
          "inDrive",
          "Roby",
          "Uber"
        ],
        "info": "Good way to avoid meter arguments. Move 1–2 blocks away from parked taxi stands when calling an inDrive driver.",
        "pickupPoint": "Qouas / Avenue Guemassa / M’hamid 9",
        "dropoffPoint": "Souk Azli / Azli Sud"
      },
      {
        "id": "mk-mh-az-bus",
        "mode": "city-bus",
        "label": "Marrakech Hafila City Bus (Transfer via Bab Doukkala or Arset El Bilk)",
        "tag": "Cheapest",
        "price": {
          "currency": "MAD",
          "fixed": 10,
          "unit": "per-person",
          "priceNote": "Requires 2 buses (~4–5 MAD each, cash/coins on board) switching at Bab Doukkala, Place 16 Novembre, or Arset El Bilk.",
          "nightSurchargeNote": "No reliable late-night service after ~22:00–23:00; switch to a taxi or ride app.",
          "nightSurchargePercent": 0,
          "nightMin": 10,
          "nightMax": 10
        },
        "durationMinutes": {
          "min": 25,
          "max": 55
        },
        "distanceKm": 3.3,
        "comfort": 2,
        "availability": "frequent",
        "maxPassengers": 40,
        "luggageFit": "hand-bag",
        "recommendedForGroups": false,
        "operatorsOrApps": [
          "Marrakech Hafila (Supratours / ONCF)"
        ],
        "info": "Take 11 or 12 toward central Marrakech, then switch to 5 or 14. Best for light bags only.",
        "pickupPoint": "Qouas / M’hamid 3 / M’hamid 9",
        "dropoffPoint": "Souk Azli / Azli Sud"
      }
    ],
    "guides": [
      {
        "stepNumber": 1,
        "title": "Leave from Qouas / Avenue Guemassa / M’hamid 9",
        "description": "Step onto a main moving avenue near Qouas / Avenue Guemassa / M’hamid 9—avoid standing directly next to parked taxi ranks if calling a ride app.",
        "landmarkOrStop": "Qouas / Avenue Guemassa / M’hamid 9"
      },
      {
        "stepNumber": 2,
        "title": "Confirm the Meter Before Moving",
        "description": "Show the French/Darija driver card and say \"Compteur, afak\" (Meter, please). Expected daytime fare is ~18–28 MAD (+50% after 20:00)."
      },
      {
        "stepNumber": 3,
        "title": "Arrive at Souk Azli / Azli Sud",
        "description": "Keep small coins and 20 MAD notes ready—drivers often claim they cannot break 100 or 200 MAD bills.",
        "landmarkOrStop": "Souk Azli / Azli Sud"
      }
    ],
    "advices": [
      {
        "id": "mk-mh-az-meter",
        "type": "scam-alert",
        "title": "Skip Meter-Refusing Parked Taxis",
        "message": "If a parked driver refuses the meter and demands over 45 MAD by day (65 MAD at night), step out and hail the next moving beige cab or use Roby/inDrive."
      },
      {
        "id": "mk-mh-az-night",
        "type": "night",
        "title": "Legal +50% Night Tariff After 20:00",
        "message": "Marrakech petit taxis switch to Tariff 2 (+50%) between 20:00 and 06:00, bringing this trip to roughly 25–40 MAD. Carry small bills for easy payment."
      },
      {
        "id": "mk-mh-az-return",
        "type": "tip",
        "title": "Plan Your Return Pickup Early",
        "message": "Empty street taxis can be scarce deep inside Azli. Save your driver’s WhatsApp number, use inDrive/Uber, or walk out to the main boulevard."
      },
      {
        "id": "mk-mh-az-mhamid-confusion",
        "title": "Urban M’hamid vs Desert Village",
        "message": "This is Marrakech’s residential M’hamid district south of Menara Airport—not M’hamid El Ghizlane, the Sahara village ~448 km away.",
        "type": "warning"
      }
    ],
    "taxiFareCheck": {
      "dayFairMinMad": 18,
      "dayFairMaxMad": 28,
      "nightFairMinMad": 25,
      "nightFairMaxMad": 40,
      "overchargeDayMad": 45,
      "overchargeNightMad": 65,
      "note": "Beige petit taxis must use the meter within Marrakech city limits (+50% Tariff 2 after 20:00)."
    },
    "driverCard": {
      "destinationFrench": "Azli (Souk Azli / Azli Sud)",
      "destinationArabic": "أزلي (سوق أزلي / أزلي الجنوبي)",
      "destinationPhonetic": "Azli",
      "nearestGateFrench": "Souk Azli / Azli Sud",
      "nearestGateArabic": "سوق أزلي / أزلي الجنوبي",
      "meterPhraseFrench": "Le compteur s’il vous plaît",
      "meterPhraseArabic": "شعل الكونتور عافاك",
      "landmarkTipFrench": "Près d’Iziki et Hay Hassani, côté Souk Azli"
    },
    "categoryNotes": {
      "stays": "Full vehicle access on both ends makes door-to-door luggage transfers easy—use a private car or minivan if carrying 3+ big suitcases or travelling with 4+ guests.",
      "eats": "Going out for dinner after 20:00? Budget for the +50% legal night taxi rate (~25–40 MAD) and confirm your ride-app pickup pin on a lit main avenue.",
      "things-to-do": "Expect roughly 8–15 min door-to-door outside peak afternoon rush hour (17:30–19:30).",
      "shops": "If carrying bulky shopping bags, use a direct petit taxi or ride app rather than switching buses with parcels."
    }
  },
  {
    "id": "marrakech:socoma->iziki",
    "cityId": "marrakech",
    "fromNeighborhood": "Socoma",
    "toNeighborhood": "Iziki",
    "bidirectional": true,
    "estimatedDistanceKm": 1.4,
    "summary": "About 1.4 km between Socoma and Iziki (6–12 min by car). A metered beige petit taxi runs ~12–20 MAD by day (+50% after 20:00). Direct Marrakech Hafila bus (Line 66) costs 4–5 MAD.",
    "options": [
      {
        "id": "mk-soc-iz-walk",
        "mode": "walk",
        "label": "Walk between Socoma and Iziki",
        "recommended": true,
        "tag": "Best Overall",
        "price": {
          "currency": "MAD",
          "fixed": 0,
          "unit": "per-person",
          "priceNote": "Free on foot.",
          "nightMin": 0,
          "nightMax": 0,
          "nightSurchargePercent": 0
        },
        "durationMinutes": {
          "min": 17,
          "max": 21
        },
        "distanceKm": 1.4,
        "comfort": 4,
        "availability": "always",
        "maxPassengers": 10,
        "luggageFit": "hand-bag",
        "recommendedForGroups": false,
        "info": "Straightforward 17–21 min urban walk linking Mosquée Socoma / Terminus Socoma and Iziki 1 / Ferran Trab. Avoid midday heat in summer.",
        "pickupPoint": "Mosquée Socoma / Terminus Bus 66",
        "dropoffPoint": "Iziki 1 / Ferran Trab"
      },
      {
        "id": "mk-soc-iz-taxi",
        "mode": "petit-taxi",
        "label": "Beige Petit Taxi (Metered)",
        "recommended": false,
        "tag": "Fastest",
        "price": {
          "currency": "MAD",
          "min": 12,
          "max": 20,
          "unit": "per-ride",
          "meterExpected": true,
          "priceNote": "Official meter estimate (~7 MAD min day, ~5–5.5 MAD/km). Parked drivers may quote higher flat rates—flag a moving cab and say \"Compteur, afak.\"",
          "nightSurchargeNote": "+50% legal night tariff after 20:00 (~20–30 MAD).",
          "nightSurchargePercent": 50,
          "nightMin": 20,
          "nightMax": 30,
          "fairPriceThresholdMad": 30
        },
        "durationMinutes": {
          "min": 6,
          "max": 12
        },
        "distanceKm": 1.4,
        "comfort": 4,
        "availability": "always",
        "maxPassengers": 3,
        "luggageFit": "cabin",
        "recommendedForGroups": false,
        "info": "Door-to-door boulevard ride between Socoma and Iziki. Max 3 passengers per petit taxi.",
        "pickupPoint": "Mosquée Socoma / Terminus Bus 66",
        "dropoffPoint": "Iziki 1 / Ferran Trab"
      },
      {
        "id": "mk-soc-iz-app",
        "mode": "ride-app",
        "label": "Ride-Hailing App (inDrive / Roby / Uber)",
        "recommended": false,
        "tag": "No Haggling",
        "price": {
          "currency": "MAD",
          "min": 15,
          "max": 30,
          "unit": "per-ride",
          "meterExpected": false,
          "priceNote": "inDrive (cash bid) usually sits near 15–23 MAD; Roby adds a ~15 MAD dispatch fee on top of metered taxis; Uber uses licensed cars at higher upfront fares.",
          "nightSurchargeNote": "Late-night demand pushes app fares to ~20–40 MAD.",
          "nightSurchargePercent": 30,
          "nightMin": 20,
          "nightMax": 40,
          "fairPriceThresholdMad": 40
        },
        "durationMinutes": {
          "min": 6,
          "max": 18
        },
        "distanceKm": 1.4,
        "comfort": 4,
        "availability": "frequent",
        "maxPassengers": 4,
        "luggageFit": "cabin",
        "recommendedForGroups": false,
        "operatorsOrApps": [
          "inDrive",
          "Roby",
          "Uber"
        ],
        "info": "Good way to avoid meter arguments. Move 1–2 blocks away from parked taxi stands when calling an inDrive driver.",
        "pickupPoint": "Mosquée Socoma / Terminus Bus 66",
        "dropoffPoint": "Iziki 1 / Ferran Trab"
      },
      {
        "id": "mk-soc-iz-bus",
        "mode": "city-bus",
        "label": "Marrakech Hafila City Bus (Line 66)",
        "tag": "Budget",
        "price": {
          "currency": "MAD",
          "fixed": 5,
          "unit": "per-person",
          "priceNote": "4–5 MAD paid in cash/coins on board (Marrakech Hafila, formerly ALSA).",
          "nightSurchargeNote": "No reliable late-night service after ~22:00–23:00; switch to a taxi or ride app.",
          "nightSurchargePercent": 0,
          "nightMin": 5,
          "nightMax": 5
        },
        "durationMinutes": {
          "min": 15,
          "max": 35
        },
        "distanceKm": 1.6,
        "comfort": 2,
        "availability": "frequent",
        "maxPassengers": 40,
        "luggageFit": "hand-bag",
        "recommendedForGroups": false,
        "operatorsOrApps": [
          "Marrakech Hafila (Supratours / ONCF)"
        ],
        "info": "Direct urban bus option between Terminus Socoma / Mosquée Socoma and Iziki 1 / Route d’Essaouira. Stops are not announced aloud—watch live GPS.",
        "pickupPoint": "Terminus Socoma / Mosquée Socoma",
        "dropoffPoint": "Iziki 1 / Route d’Essaouira"
      }
    ],
    "guides": [
      {
        "stepNumber": 1,
        "title": "Leave from Mosquée Socoma / Terminus Bus 66",
        "description": "Step onto a main moving avenue near Mosquée Socoma / Terminus Bus 66—avoid standing directly next to parked taxi ranks if calling a ride app.",
        "landmarkOrStop": "Mosquée Socoma / Terminus Bus 66"
      },
      {
        "stepNumber": 2,
        "title": "Confirm the Meter Before Moving",
        "description": "Show the French/Darija driver card and say \"Compteur, afak\" (Meter, please). Expected daytime fare is ~12–20 MAD (+50% after 20:00)."
      },
      {
        "stepNumber": 3,
        "title": "Arrive at Iziki 1 / Ferran Trab",
        "description": "Keep small coins and 20 MAD notes ready—drivers often claim they cannot break 100 or 200 MAD bills.",
        "landmarkOrStop": "Iziki 1 / Ferran Trab"
      }
    ],
    "advices": [
      {
        "id": "mk-soc-iz-meter",
        "type": "scam-alert",
        "title": "Skip Meter-Refusing Parked Taxis",
        "message": "If a parked driver refuses the meter and demands over 30 MAD by day (50 MAD at night), step out and hail the next moving beige cab or use Roby/inDrive."
      },
      {
        "id": "mk-soc-iz-night",
        "type": "night",
        "title": "Legal +50% Night Tariff After 20:00",
        "message": "Marrakech petit taxis switch to Tariff 2 (+50%) between 20:00 and 06:00, bringing this trip to roughly 20–30 MAD. Carry small bills for easy payment."
      },
      {
        "id": "mk-soc-iz-return",
        "type": "tip",
        "title": "Plan Your Return Pickup Early",
        "message": "Empty street taxis can be scarce deep inside Socoma and Iziki. Save your driver’s WhatsApp number, use inDrive/Uber, or walk out to the main boulevard."
      }
    ],
    "taxiFareCheck": {
      "dayFairMinMad": 12,
      "dayFairMaxMad": 20,
      "nightFairMinMad": 20,
      "nightFairMaxMad": 30,
      "overchargeDayMad": 30,
      "overchargeNightMad": 50,
      "note": "Beige petit taxis must use the meter within Marrakech city limits (+50% Tariff 2 after 20:00)."
    },
    "driverCard": {
      "destinationFrench": "Iziki (Iziki 1 / Ferran Trab)",
      "destinationArabic": "إيزيكي (إيزيكي 1 / فران التراب)",
      "destinationPhonetic": "Iziki",
      "nearestGateFrench": "Iziki 1 / Ferran Trab",
      "nearestGateArabic": "إيزيكي 1 / فران التراب",
      "meterPhraseFrench": "Le compteur s’il vous plaît",
      "meterPhraseArabic": "شعل الكونتور عافاك",
      "landmarkTipFrench": "Route d’Essaouira, juste après Massira / Azli"
    },
    "categoryNotes": {
      "stays": "Full vehicle access on both ends makes door-to-door luggage transfers easy—use a private car or minivan if carrying 3+ big suitcases or travelling with 4+ guests.",
      "eats": "Going out for dinner after 20:00? Budget for the +50% legal night taxi rate (~20–30 MAD) and confirm your ride-app pickup pin on a lit main avenue.",
      "things-to-do": "Expect roughly 6–12 min door-to-door outside peak afternoon rush hour (17:30–19:30).",
      "shops": "Shoppers heading light can use Marrakech Hafila Line 66 for 4–5 MAD, or grab a beige taxi back with bags."
    }
  },
  {
    "id": "marrakech:socoma->azli",
    "cityId": "marrakech",
    "fromNeighborhood": "Socoma",
    "toNeighborhood": "Azli",
    "bidirectional": true,
    "estimatedDistanceKm": 1.6,
    "summary": "About 1.6 km between Socoma and Azli (6–12 min by car). A metered beige petit taxi runs ~12–20 MAD by day (+50% after 20:00). Direct Marrakech Hafila bus (Line 66) costs 4–5 MAD.",
    "options": [
      {
        "id": "mk-soc-az-walk",
        "mode": "walk",
        "label": "Walk between Socoma and Azli",
        "recommended": true,
        "tag": "Best Overall",
        "price": {
          "currency": "MAD",
          "fixed": 0,
          "unit": "per-person",
          "priceNote": "Free on foot.",
          "nightMin": 0,
          "nightMax": 0,
          "nightSurchargePercent": 0
        },
        "durationMinutes": {
          "min": 19,
          "max": 24
        },
        "distanceKm": 1.6,
        "comfort": 4,
        "availability": "always",
        "maxPassengers": 10,
        "luggageFit": "hand-bag",
        "recommendedForGroups": false,
        "info": "Straightforward 19–24 min urban walk linking Mosquée Socoma / Terminus Socoma and Souk Azli / Azli Sud. Avoid midday heat in summer.",
        "pickupPoint": "Mosquée Socoma / Terminus Bus 66",
        "dropoffPoint": "Souk Azli / Azli Sud"
      },
      {
        "id": "mk-soc-az-taxi",
        "mode": "petit-taxi",
        "label": "Beige Petit Taxi (Metered)",
        "recommended": false,
        "tag": "Fastest",
        "price": {
          "currency": "MAD",
          "min": 12,
          "max": 20,
          "unit": "per-ride",
          "meterExpected": true,
          "priceNote": "Official meter estimate (~7 MAD min day, ~5–5.5 MAD/km). Parked drivers may quote higher flat rates—flag a moving cab and say \"Compteur, afak.\"",
          "nightSurchargeNote": "+50% legal night tariff after 20:00 (~20–30 MAD).",
          "nightSurchargePercent": 50,
          "nightMin": 20,
          "nightMax": 30,
          "fairPriceThresholdMad": 30
        },
        "durationMinutes": {
          "min": 6,
          "max": 12
        },
        "distanceKm": 1.6,
        "comfort": 4,
        "availability": "always",
        "maxPassengers": 3,
        "luggageFit": "cabin",
        "recommendedForGroups": false,
        "info": "Door-to-door boulevard ride between Socoma and Azli. Max 3 passengers per petit taxi.",
        "pickupPoint": "Mosquée Socoma / Terminus Bus 66",
        "dropoffPoint": "Souk Azli / Azli Sud"
      },
      {
        "id": "mk-soc-az-app",
        "mode": "ride-app",
        "label": "Ride-Hailing App (inDrive / Roby / Uber)",
        "recommended": false,
        "tag": "No Haggling",
        "price": {
          "currency": "MAD",
          "min": 15,
          "max": 30,
          "unit": "per-ride",
          "meterExpected": false,
          "priceNote": "inDrive (cash bid) usually sits near 15–23 MAD; Roby adds a ~15 MAD dispatch fee on top of metered taxis; Uber uses licensed cars at higher upfront fares.",
          "nightSurchargeNote": "Late-night demand pushes app fares to ~20–40 MAD.",
          "nightSurchargePercent": 30,
          "nightMin": 20,
          "nightMax": 40,
          "fairPriceThresholdMad": 40
        },
        "durationMinutes": {
          "min": 6,
          "max": 18
        },
        "distanceKm": 1.6,
        "comfort": 4,
        "availability": "frequent",
        "maxPassengers": 4,
        "luggageFit": "cabin",
        "recommendedForGroups": false,
        "operatorsOrApps": [
          "inDrive",
          "Roby",
          "Uber"
        ],
        "info": "Good way to avoid meter arguments. Move 1–2 blocks away from parked taxi stands when calling an inDrive driver.",
        "pickupPoint": "Mosquée Socoma / Terminus Bus 66",
        "dropoffPoint": "Souk Azli / Azli Sud"
      },
      {
        "id": "mk-soc-az-bus",
        "mode": "city-bus",
        "label": "Marrakech Hafila City Bus (Line 66)",
        "tag": "Budget",
        "price": {
          "currency": "MAD",
          "fixed": 5,
          "unit": "per-person",
          "priceNote": "4–5 MAD paid in cash/coins on board (Marrakech Hafila, formerly ALSA).",
          "nightSurchargeNote": "No reliable late-night service after ~22:00–23:00; switch to a taxi or ride app.",
          "nightSurchargePercent": 0,
          "nightMin": 5,
          "nightMax": 5
        },
        "durationMinutes": {
          "min": 15,
          "max": 35
        },
        "distanceKm": 1.8,
        "comfort": 2,
        "availability": "frequent",
        "maxPassengers": 40,
        "luggageFit": "hand-bag",
        "recommendedForGroups": false,
        "operatorsOrApps": [
          "Marrakech Hafila (Supratours / ONCF)"
        ],
        "info": "Direct urban bus option between Terminus Socoma / Mosquée Socoma and Souk Azli / Azli Sud. Stops are not announced aloud—watch live GPS.",
        "pickupPoint": "Terminus Socoma / Mosquée Socoma",
        "dropoffPoint": "Souk Azli / Azli Sud"
      }
    ],
    "guides": [
      {
        "stepNumber": 1,
        "title": "Leave from Mosquée Socoma / Terminus Bus 66",
        "description": "Step onto a main moving avenue near Mosquée Socoma / Terminus Bus 66—avoid standing directly next to parked taxi ranks if calling a ride app.",
        "landmarkOrStop": "Mosquée Socoma / Terminus Bus 66"
      },
      {
        "stepNumber": 2,
        "title": "Confirm the Meter Before Moving",
        "description": "Show the French/Darija driver card and say \"Compteur, afak\" (Meter, please). Expected daytime fare is ~12–20 MAD (+50% after 20:00)."
      },
      {
        "stepNumber": 3,
        "title": "Arrive at Souk Azli / Azli Sud",
        "description": "Keep small coins and 20 MAD notes ready—drivers often claim they cannot break 100 or 200 MAD bills.",
        "landmarkOrStop": "Souk Azli / Azli Sud"
      }
    ],
    "advices": [
      {
        "id": "mk-soc-az-meter",
        "type": "scam-alert",
        "title": "Skip Meter-Refusing Parked Taxis",
        "message": "If a parked driver refuses the meter and demands over 30 MAD by day (50 MAD at night), step out and hail the next moving beige cab or use Roby/inDrive."
      },
      {
        "id": "mk-soc-az-night",
        "type": "night",
        "title": "Legal +50% Night Tariff After 20:00",
        "message": "Marrakech petit taxis switch to Tariff 2 (+50%) between 20:00 and 06:00, bringing this trip to roughly 20–30 MAD. Carry small bills for easy payment."
      },
      {
        "id": "mk-soc-az-return",
        "type": "tip",
        "title": "Plan Your Return Pickup Early",
        "message": "Empty street taxis can be scarce deep inside Socoma and Azli. Save your driver’s WhatsApp number, use inDrive/Uber, or walk out to the main boulevard."
      }
    ],
    "taxiFareCheck": {
      "dayFairMinMad": 12,
      "dayFairMaxMad": 20,
      "nightFairMinMad": 20,
      "nightFairMaxMad": 30,
      "overchargeDayMad": 30,
      "overchargeNightMad": 50,
      "note": "Beige petit taxis must use the meter within Marrakech city limits (+50% Tariff 2 after 20:00)."
    },
    "driverCard": {
      "destinationFrench": "Azli (Souk Azli / Azli Sud)",
      "destinationArabic": "أزلي (سوق أزلي / أزلي الجنوبي)",
      "destinationPhonetic": "Azli",
      "nearestGateFrench": "Souk Azli / Azli Sud",
      "nearestGateArabic": "سوق أزلي / أزلي الجنوبي",
      "meterPhraseFrench": "Le compteur s’il vous plaît",
      "meterPhraseArabic": "شعل الكونتور عافاك",
      "landmarkTipFrench": "Près d’Iziki et Hay Hassani, côté Souk Azli"
    },
    "categoryNotes": {
      "stays": "Full vehicle access on both ends makes door-to-door luggage transfers easy—use a private car or minivan if carrying 3+ big suitcases or travelling with 4+ guests.",
      "eats": "Going out for dinner after 20:00? Budget for the +50% legal night taxi rate (~20–30 MAD) and confirm your ride-app pickup pin on a lit main avenue.",
      "things-to-do": "Expect roughly 6–12 min door-to-door outside peak afternoon rush hour (17:30–19:30).",
      "shops": "Shoppers heading light can use Marrakech Hafila Line 66 for 4–5 MAD, or grab a beige taxi back with bags."
    }
  },
  {
    "id": "marrakech:iziki->azli",
    "cityId": "marrakech",
    "fromNeighborhood": "Iziki",
    "toNeighborhood": "Azli",
    "bidirectional": true,
    "estimatedDistanceKm": 1.5,
    "summary": "About 1.5 km between Iziki and Azli (6–12 min by car). A metered beige petit taxi runs ~12–20 MAD by day (+50% after 20:00). Direct Marrakech Hafila buses (Lines 5, 14, 66) cost 4–5 MAD.",
    "options": [
      {
        "id": "mk-iz-az-walk",
        "mode": "walk",
        "label": "Walk between Iziki and Azli",
        "recommended": true,
        "tag": "Best Overall",
        "price": {
          "currency": "MAD",
          "fixed": 0,
          "unit": "per-person",
          "priceNote": "Free on foot.",
          "nightMin": 0,
          "nightMax": 0,
          "nightSurchargePercent": 0
        },
        "durationMinutes": {
          "min": 18,
          "max": 23
        },
        "distanceKm": 1.5,
        "comfort": 4,
        "availability": "always",
        "maxPassengers": 10,
        "luggageFit": "hand-bag",
        "recommendedForGroups": false,
        "info": "Straightforward 18–23 min urban walk linking Iziki 1 / Ferran Trab and Souk Azli / Azli Sud. Avoid midday heat in summer.",
        "pickupPoint": "Avenue d’Essaouira / Iziki 1",
        "dropoffPoint": "Souk Azli / Azli Sud"
      },
      {
        "id": "mk-iz-az-taxi",
        "mode": "petit-taxi",
        "label": "Beige Petit Taxi (Metered)",
        "recommended": false,
        "tag": "Fastest",
        "price": {
          "currency": "MAD",
          "min": 12,
          "max": 20,
          "unit": "per-ride",
          "meterExpected": true,
          "priceNote": "Official meter estimate (~7 MAD min day, ~5–5.5 MAD/km). Parked drivers may quote higher flat rates—flag a moving cab and say \"Compteur, afak.\"",
          "nightSurchargeNote": "+50% legal night tariff after 20:00 (~20–30 MAD).",
          "nightSurchargePercent": 50,
          "nightMin": 20,
          "nightMax": 30,
          "fairPriceThresholdMad": 30
        },
        "durationMinutes": {
          "min": 6,
          "max": 12
        },
        "distanceKm": 1.5,
        "comfort": 4,
        "availability": "always",
        "maxPassengers": 3,
        "luggageFit": "cabin",
        "recommendedForGroups": false,
        "info": "Door-to-door boulevard ride between Iziki and Azli. Max 3 passengers per petit taxi.",
        "pickupPoint": "Avenue d’Essaouira / Iziki 1",
        "dropoffPoint": "Souk Azli / Azli Sud"
      },
      {
        "id": "mk-iz-az-app",
        "mode": "ride-app",
        "label": "Ride-Hailing App (inDrive / Roby / Uber)",
        "recommended": false,
        "tag": "No Haggling",
        "price": {
          "currency": "MAD",
          "min": 15,
          "max": 30,
          "unit": "per-ride",
          "meterExpected": false,
          "priceNote": "inDrive (cash bid) usually sits near 15–23 MAD; Roby adds a ~15 MAD dispatch fee on top of metered taxis; Uber uses licensed cars at higher upfront fares.",
          "nightSurchargeNote": "Late-night demand pushes app fares to ~20–40 MAD.",
          "nightSurchargePercent": 30,
          "nightMin": 20,
          "nightMax": 40,
          "fairPriceThresholdMad": 40
        },
        "durationMinutes": {
          "min": 6,
          "max": 18
        },
        "distanceKm": 1.5,
        "comfort": 4,
        "availability": "frequent",
        "maxPassengers": 4,
        "luggageFit": "cabin",
        "recommendedForGroups": false,
        "operatorsOrApps": [
          "inDrive",
          "Roby",
          "Uber"
        ],
        "info": "Good way to avoid meter arguments. Move 1–2 blocks away from parked taxi stands when calling an inDrive driver.",
        "pickupPoint": "Avenue d’Essaouira / Iziki 1",
        "dropoffPoint": "Souk Azli / Azli Sud"
      },
      {
        "id": "mk-iz-az-bus",
        "mode": "city-bus",
        "label": "Marrakech Hafila City Bus (Lines 5, 14, 66)",
        "tag": "Budget",
        "price": {
          "currency": "MAD",
          "fixed": 5,
          "unit": "per-person",
          "priceNote": "4–5 MAD paid in cash/coins on board (Marrakech Hafila, formerly ALSA).",
          "nightSurchargeNote": "No reliable late-night service after ~22:00–23:00; switch to a taxi or ride app.",
          "nightSurchargePercent": 0,
          "nightMin": 5,
          "nightMax": 5
        },
        "durationMinutes": {
          "min": 15,
          "max": 35
        },
        "distanceKm": 1.7,
        "comfort": 2,
        "availability": "frequent",
        "maxPassengers": 40,
        "luggageFit": "hand-bag",
        "recommendedForGroups": false,
        "operatorsOrApps": [
          "Marrakech Hafila (Supratours / ONCF)"
        ],
        "info": "Direct urban bus option between Iziki 1 / Route d’Essaouira and Souk Azli / Azli Sud. Stops are not announced aloud—watch live GPS.",
        "pickupPoint": "Iziki 1 / Route d’Essaouira",
        "dropoffPoint": "Souk Azli / Azli Sud"
      }
    ],
    "guides": [
      {
        "stepNumber": 1,
        "title": "Leave from Avenue d’Essaouira / Iziki 1",
        "description": "Step onto a main moving avenue near Avenue d’Essaouira / Iziki 1—avoid standing directly next to parked taxi ranks if calling a ride app.",
        "landmarkOrStop": "Avenue d’Essaouira / Iziki 1"
      },
      {
        "stepNumber": 2,
        "title": "Confirm the Meter Before Moving",
        "description": "Show the French/Darija driver card and say \"Compteur, afak\" (Meter, please). Expected daytime fare is ~12–20 MAD (+50% after 20:00)."
      },
      {
        "stepNumber": 3,
        "title": "Arrive at Souk Azli / Azli Sud",
        "description": "Keep small coins and 20 MAD notes ready—drivers often claim they cannot break 100 or 200 MAD bills.",
        "landmarkOrStop": "Souk Azli / Azli Sud"
      }
    ],
    "advices": [
      {
        "id": "mk-iz-az-meter",
        "type": "scam-alert",
        "title": "Skip Meter-Refusing Parked Taxis",
        "message": "If a parked driver refuses the meter and demands over 30 MAD by day (50 MAD at night), step out and hail the next moving beige cab or use Roby/inDrive."
      },
      {
        "id": "mk-iz-az-night",
        "type": "night",
        "title": "Legal +50% Night Tariff After 20:00",
        "message": "Marrakech petit taxis switch to Tariff 2 (+50%) between 20:00 and 06:00, bringing this trip to roughly 20–30 MAD. Carry small bills for easy payment."
      },
      {
        "id": "mk-iz-az-return",
        "type": "tip",
        "title": "Plan Your Return Pickup Early",
        "message": "Empty street taxis can be scarce deep inside Iziki and Azli. Save your driver’s WhatsApp number, use inDrive/Uber, or walk out to the main boulevard."
      }
    ],
    "taxiFareCheck": {
      "dayFairMinMad": 12,
      "dayFairMaxMad": 20,
      "nightFairMinMad": 20,
      "nightFairMaxMad": 30,
      "overchargeDayMad": 30,
      "overchargeNightMad": 50,
      "note": "Beige petit taxis must use the meter within Marrakech city limits (+50% Tariff 2 after 20:00)."
    },
    "driverCard": {
      "destinationFrench": "Azli (Souk Azli / Azli Sud)",
      "destinationArabic": "أزلي (سوق أزلي / أزلي الجنوبي)",
      "destinationPhonetic": "Azli",
      "nearestGateFrench": "Souk Azli / Azli Sud",
      "nearestGateArabic": "سوق أزلي / أزلي الجنوبي",
      "meterPhraseFrench": "Le compteur s’il vous plaît",
      "meterPhraseArabic": "شعل الكونتور عافاك",
      "landmarkTipFrench": "Près d’Iziki et Hay Hassani, côté Souk Azli"
    },
    "categoryNotes": {
      "stays": "Full vehicle access on both ends makes door-to-door luggage transfers easy—use a private car or minivan if carrying 3+ big suitcases or travelling with 4+ guests.",
      "eats": "Going out for dinner after 20:00? Budget for the +50% legal night taxi rate (~20–30 MAD) and confirm your ride-app pickup pin on a lit main avenue.",
      "things-to-do": "Expect roughly 6–12 min door-to-door outside peak afternoon rush hour (17:30–19:30).",
      "shops": "Shoppers heading light can use Marrakech Hafila Lines 5, 14 for 4–5 MAD, or grab a beige taxi back with bags."
    }
  }
];
