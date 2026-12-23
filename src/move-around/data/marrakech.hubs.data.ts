import type { NeighborhoodRoute } from '../schema';

/**
 * MARRAKECH — AIRPORT & TRAIN STATION HUB ROUTES
 * ---------------------------------------------------------------------------
 * Covers 49 verified hub routes imported from move_marakkech.md:
 * - 24 Menara Airport (RAK) <-> neighborhood routes
 * - 24 Marrakech Train Station (Gare ONCF) <-> neighborhood routes
 * - 1 Menara Airport (RAK) <-> Marrakech Train Station (Gare ONCF) route
 */
export const MARRAKECH_HUB_ROUTES: NeighborhoodRoute[] = [
  {
    "id": "marrakech:menara-airport->jemaa-el-fna",
    "cityId": "marrakech",
    "fromNeighborhood": "Menara Airport (RAK)",
    "toNeighborhood": "Jemaa el-Fna",
    "bidirectional": true,
    "isHubRoute": true,
    "hubType": "airport",
    "estimatedDistanceKm": 5.8,
    "summary": "About 5.8 km between Marrakech Menara Airport (RAK) and Jemaa el-Fna (15–28 min by car). Official fixed-desk airport taxis run 100–140 MAD by day (+50% after 20:00), and pre-booked private transfers start around 160–220 MAD.",
    "options": [
      {
        "id": "rak-jemaa-el-fna-official-taxi",
        "mode": "petit-taxi",
        "label": "Official Airport Taxi (Regulated Desk)",
        "recommended": true,
        "tag": "Best Overall",
        "price": {
          "currency": "MAD",
          "min": 100,
          "max": 140,
          "unit": "per-ride",
          "meterExpected": false,
          "priceNote": "Pay at the official fixed-rate desk inside Arrivals (100–140 MAD day). Ignore touts outside quoting 200–400 MAD.",
          "nightSurchargeNote": "+50% surcharge after 20:00 (150–210 MAD).",
          "nightSurchargePercent": 50,
          "nightMin": 150,
          "nightMax": 210,
          "fairPriceThresholdMad": 190
        },
        "durationMinutes": {
          "min": 15,
          "max": 28
        },
        "distanceKm": 5.8,
        "comfort": 4,
        "availability": "always",
        "maxPassengers": 3,
        "luggageFit": "cabin",
        "recommendedForGroups": false,
        "info": "Direct official airport taxi to Jemaa el-Fna. 2–6 min walk into the square & alleys.",
        "pickupPoint": "Official Airport Taxi Desk (Arrivals Hall, RAK)",
        "dropoffPoint": "Arset El Bilk / Place Foucauld (Koutoubia perimeter)",
        "guideSteps": [
          {
            "stepNumber": 1,
            "title": "Use the Official Prepaid Desk Inside Arrivals",
            "description": "State your neighborhood and get your fixed-price ticket before walking outside to the official taxi line.",
            "landmarkOrStop": "RAK Arrivals Taxi Counter"
          },
          {
            "stepNumber": 2,
            "title": "Confirm the Drop-off Point",
            "description": "Show the driver card for Jemaa el-Fna (Arset El Bilk / Place Foucauld (Koutoubia perimeter)). 2–6 min walk into the square & alleys.",
            "landmarkOrStop": "Arset El Bilk / Place Foucauld (Koutoubia perimeter)"
          }
        ],
        "advices": [
          {
            "id": "rak-jemaa-el-fna-tout-warning",
            "type": "scam-alert",
            "title": "Skip Unofficial Touts Outside",
            "message": "Outside drivers frequently quote 260+ MAD for a ride that costs 100–140 MAD at the official desk."
          }
        ]
      },
      {
        "id": "rak-jemaa-el-fna-private-transfer",
        "mode": "private-transfer",
        "label": "Pre-Booked Private Airport Transfer",
        "recommended": false,
        "tag": "With Luggage",
        "price": {
          "currency": "MAD",
          "min": 160,
          "max": 220,
          "unit": "per-car",
          "meterExpected": false,
          "priceNote": "Fixed price day or night including flight tracking and driver waiting inside Arrivals with a name sign.",
          "nightSurchargePercent": 0,
          "nightMin": 160,
          "nightMax": 220
        },
        "durationMinutes": {
          "min": 15,
          "max": 28
        },
        "distanceKm": 5.8,
        "comfort": 5,
        "availability": "book-ahead",
        "maxPassengers": 6,
        "luggageFit": "large-suitcases",
        "recommendedForGroups": true,
        "info": "Stress-free fixed-rate sedan or minivan pickup inside Arrivals—ideal for late-night landings, families, or 4+ travelers with large suitcases.",
        "pickupPoint": "RAK Arrivals Hall (name sign meet-and-greet)",
        "dropoffPoint": "Arset El Bilk / Place Foucauld (Koutoubia perimeter)",
        "bookingLabel": "Book private transfer"
      },
      {
        "id": "rak-jemaa-el-fna-bus19",
        "mode": "shuttle",
        "label": "Airport Shuttle Bus Line 19",
        "tag": "Cheapest",
        "price": {
          "currency": "MAD",
          "fixed": 30,
          "unit": "per-person",
          "priceNote": "30 MAD one-way / 50 MAD return cash on Line 19 Airport Shuttle straight to Arset El Bilk / Koutoubia beside Jemaa el-Fna (~every 20–30 min, ~06:00–23:30).",
          "nightSurchargeNote": "No reliable late-night service after ~23:30.",
          "nightSurchargePercent": 0
        },
        "durationMinutes": {
          "min": 25,
          "max": 48
        },
        "distanceKm": 6.8,
        "comfort": 3,
        "availability": "frequent",
        "maxPassengers": 40,
        "luggageFit": "cabin",
        "recommendedForGroups": false,
        "operatorsOrApps": [
          "Line 19 Airport Shuttle (Cash only)"
        ],
        "pickupPoint": "Marked Line 19 Bus Stop (walk straight past the RAK taxi rank)",
        "dropoffPoint": "Arset El Bilk / Place Foucauld (Koutoubia perimeter)"
      }
    ],
    "taxiFareCheck": {
      "dayFairMinMad": 100,
      "dayFairMaxMad": 140,
      "nightFairMinMad": 150,
      "nightFairMaxMad": 210,
      "overchargeDayMad": 190,
      "overchargeNightMad": 260,
      "officialFixedMad": 120,
      "note": "Use the official taxi desk inside Arrivals Hall. Drivers outside the terminal often try to charge double."
    },
    "driverCard": {
      "destinationFrench": "Place Jemaa el-Fna (côté Koutoubia)",
      "destinationArabic": "ساحة جامع الفنا (جهة الكتبية)",
      "destinationPhonetic": "Sahat Jamaa el-Fna",
      "nearestGateFrench": "Arset El Bilk / Mosquée Koutoubia",
      "nearestGateArabic": "عرصة البيلك / جامع الكتبية",
      "meterPhraseFrench": "Tarif officiel guichet aéroport s’il vous plaît",
      "meterPhraseArabic": "بالتعريفة الرسمية ديال المطار عافاك"
    },
    "privateTransferRecommendedWhen": "Late-night arrivals (after 20:00), 4+ passengers, families, or large suitcases.",
    "categoryNotes": {
      "stays": "Taxis and Line 19 stop at Koutoubia / Arset El Bilk—confirm your riad meets you there if carrying big bags.",
      "eats": "Evening arrivals can reach Jemaa el-Fna food stalls straight from the Koutoubia perimeter stop.",
      "things-to-do": "Fastest direct link into Marrakech’s main square and Koutoubia Mosque.",
      "shops": "Central souk entrances start directly off the northern side of the square."
    }
  },
  {
    "id": "marrakech:menara-airport->mouassine",
    "cityId": "marrakech",
    "fromNeighborhood": "Menara Airport (RAK)",
    "toNeighborhood": "Mouassine",
    "bidirectional": true,
    "isHubRoute": true,
    "hubType": "airport",
    "estimatedDistanceKm": 6.5,
    "summary": "About 6.5 km between Marrakech Menara Airport (RAK) and Mouassine (18–32 min by car). Official fixed-desk airport taxis run 100–150 MAD by day (+50% after 20:00), and pre-booked private transfers start around 170–230 MAD.",
    "options": [
      {
        "id": "rak-mouassine-official-taxi",
        "mode": "petit-taxi",
        "label": "Official Airport Taxi (Regulated Desk)",
        "recommended": true,
        "tag": "Best Overall",
        "price": {
          "currency": "MAD",
          "min": 100,
          "max": 150,
          "unit": "per-ride",
          "meterExpected": false,
          "priceNote": "Pay at the official fixed-rate desk inside Arrivals (100–150 MAD day). Ignore touts outside quoting 200–400 MAD.",
          "nightSurchargeNote": "+50% surcharge after 20:00 (150–225 MAD).",
          "nightSurchargePercent": 50,
          "nightMin": 150,
          "nightMax": 225,
          "fairPriceThresholdMad": 200
        },
        "durationMinutes": {
          "min": 18,
          "max": 32
        },
        "distanceKm": 6.5,
        "comfort": 4,
        "availability": "always",
        "maxPassengers": 3,
        "luggageFit": "cabin",
        "recommendedForGroups": false,
        "info": "Direct official airport taxi to Mouassine. 5–10 min walk into pedestrian-only alleys.",
        "pickupPoint": "Official Airport Taxi Desk (Arrivals Hall, RAK)",
        "dropoffPoint": "Rue Dar El Bacha or Arset El Bilk / Koutoubia",
        "guideSteps": [
          {
            "stepNumber": 1,
            "title": "Use the Official Prepaid Desk Inside Arrivals",
            "description": "State your neighborhood and get your fixed-price ticket before walking outside to the official taxi line.",
            "landmarkOrStop": "RAK Arrivals Taxi Counter"
          },
          {
            "stepNumber": 2,
            "title": "Confirm the Drop-off Point",
            "description": "Show the driver card for Mouassine (Rue Dar El Bacha or Arset El Bilk / Koutoubia). 5–10 min walk into pedestrian-only alleys.",
            "landmarkOrStop": "Rue Dar El Bacha or Arset El Bilk / Koutoubia"
          }
        ],
        "advices": [
          {
            "id": "rak-mouassine-tout-warning",
            "type": "scam-alert",
            "title": "Skip Unofficial Touts Outside",
            "message": "Outside drivers frequently quote 280+ MAD for a ride that costs 100–150 MAD at the official desk."
          }
        ]
      },
      {
        "id": "rak-mouassine-private-transfer",
        "mode": "private-transfer",
        "label": "Pre-Booked Private Airport Transfer",
        "recommended": false,
        "tag": "With Luggage",
        "price": {
          "currency": "MAD",
          "min": 170,
          "max": 230,
          "unit": "per-car",
          "meterExpected": false,
          "priceNote": "Fixed price day or night including flight tracking and driver waiting inside Arrivals with a name sign.",
          "nightSurchargePercent": 0,
          "nightMin": 170,
          "nightMax": 230
        },
        "durationMinutes": {
          "min": 18,
          "max": 32
        },
        "distanceKm": 6.5,
        "comfort": 5,
        "availability": "book-ahead",
        "maxPassengers": 6,
        "luggageFit": "large-suitcases",
        "recommendedForGroups": true,
        "info": "Stress-free fixed-rate sedan or minivan pickup inside Arrivals—ideal for late-night landings, families, or 4+ travelers with large suitcases.",
        "pickupPoint": "RAK Arrivals Hall (name sign meet-and-greet)",
        "dropoffPoint": "Rue Dar El Bacha or Arset El Bilk / Koutoubia",
        "bookingLabel": "Book private transfer"
      },
      {
        "id": "rak-mouassine-bus19",
        "mode": "shuttle",
        "label": "Airport Shuttle Bus Line 19",
        "tag": "Cheapest",
        "price": {
          "currency": "MAD",
          "fixed": 30,
          "unit": "per-person",
          "priceNote": "30 MAD cash on Line 19 to Koutoubia / Jemaa el-Fna (or Bab Doukkala), then a 7–12 min flat walk into pedestrian-only Mouassine.",
          "nightSurchargeNote": "No reliable late-night service after ~23:30.",
          "nightSurchargePercent": 0
        },
        "durationMinutes": {
          "min": 28,
          "max": 52
        },
        "distanceKm": 7.5,
        "comfort": 3,
        "availability": "frequent",
        "maxPassengers": 40,
        "luggageFit": "cabin",
        "recommendedForGroups": false,
        "operatorsOrApps": [
          "Line 19 Airport Shuttle (Cash only)"
        ],
        "pickupPoint": "Marked Line 19 Bus Stop (walk straight past the RAK taxi rank)",
        "dropoffPoint": "Rue Dar El Bacha or Arset El Bilk / Koutoubia"
      }
    ],
    "taxiFareCheck": {
      "dayFairMinMad": 100,
      "dayFairMaxMad": 150,
      "nightFairMinMad": 150,
      "nightFairMaxMad": 225,
      "overchargeDayMad": 200,
      "overchargeNightMad": 280,
      "officialFixedMad": 125,
      "note": "Use the official taxi desk inside Arrivals Hall. Drivers outside the terminal often try to charge double."
    },
    "driverCard": {
      "destinationFrench": "Quartier Mouassine (arrêt Dar El Bacha)",
      "destinationArabic": "حي المواسين (جهة دار الباشا)",
      "destinationPhonetic": "El-Mouassine",
      "nearestGateFrench": "Rue Dar El Bacha / Koutoubia",
      "nearestGateArabic": "دار الباشا / الكتبية",
      "meterPhraseFrench": "Tarif officiel guichet aéroport s’il vous plaît",
      "meterPhraseArabic": "بالتعريفة الرسمية ديال المطار عافاك"
    },
    "privateTransferRecommendedWhen": "Late-night arrivals (after 20:00), 4+ passengers, families, or large suitcases.",
    "categoryNotes": {
      "stays": "Mouassine is strictly car-free—ask your riad for a luggage porter meeting at Dar El Bacha or Koutoubia.",
      "eats": "Popular rooftop restaurants sit 5–8 min walk inside from Dar El Bacha.",
      "things-to-do": "Short walk to Mouassine Fountain, Le Jardin Secret, and central souks.",
      "shops": "Boutique alleys around Mouassine are easiest reached on foot from Dar El Bacha."
    }
  },
  {
    "id": "marrakech:menara-airport->mellah",
    "cityId": "marrakech",
    "fromNeighborhood": "Menara Airport (RAK)",
    "toNeighborhood": "Mellah",
    "bidirectional": true,
    "isHubRoute": true,
    "hubType": "airport",
    "estimatedDistanceKm": 5.9,
    "summary": "About 5.9 km between Marrakech Menara Airport (RAK) and Mellah (16–28 min by car). Official fixed-desk airport taxis run 100–145 MAD by day (+50% after 20:00), and pre-booked private transfers start around 160–220 MAD.",
    "options": [
      {
        "id": "rak-mellah-official-taxi",
        "mode": "petit-taxi",
        "label": "Official Airport Taxi (Regulated Desk)",
        "recommended": true,
        "tag": "Best Overall",
        "price": {
          "currency": "MAD",
          "min": 100,
          "max": 145,
          "unit": "per-ride",
          "meterExpected": false,
          "priceNote": "Pay at the official fixed-rate desk inside Arrivals (100–145 MAD day). Ignore touts outside quoting 200–400 MAD.",
          "nightSurchargeNote": "+50% surcharge after 20:00 (150–220 MAD).",
          "nightSurchargePercent": 50,
          "nightMin": 150,
          "nightMax": 220,
          "fairPriceThresholdMad": 195
        },
        "durationMinutes": {
          "min": 16,
          "max": 28
        },
        "distanceKm": 5.9,
        "comfort": 4,
        "availability": "always",
        "maxPassengers": 3,
        "luggageFit": "cabin",
        "recommendedForGroups": false,
        "info": "Direct official airport taxi to Mellah. 2–6 min flat walk to inner Mellah riads.",
        "pickupPoint": "Official Airport Taxi Desk (Arrivals Hall, RAK)",
        "dropoffPoint": "Place des Ferblantiers / Bab Mellah",
        "guideSteps": [
          {
            "stepNumber": 1,
            "title": "Use the Official Prepaid Desk Inside Arrivals",
            "description": "State your neighborhood and get your fixed-price ticket before walking outside to the official taxi line.",
            "landmarkOrStop": "RAK Arrivals Taxi Counter"
          },
          {
            "stepNumber": 2,
            "title": "Confirm the Drop-off Point",
            "description": "Show the driver card for Mellah (Place des Ferblantiers / Bab Mellah). 2–6 min flat walk to inner Mellah riads.",
            "landmarkOrStop": "Place des Ferblantiers / Bab Mellah"
          }
        ],
        "advices": [
          {
            "id": "rak-mellah-tout-warning",
            "type": "scam-alert",
            "title": "Skip Unofficial Touts Outside",
            "message": "Outside drivers frequently quote 270+ MAD for a ride that costs 100–145 MAD at the official desk."
          }
        ]
      },
      {
        "id": "rak-mellah-private-transfer",
        "mode": "private-transfer",
        "label": "Pre-Booked Private Airport Transfer",
        "recommended": false,
        "tag": "With Luggage",
        "price": {
          "currency": "MAD",
          "min": 160,
          "max": 220,
          "unit": "per-car",
          "meterExpected": false,
          "priceNote": "Fixed price day or night including flight tracking and driver waiting inside Arrivals with a name sign.",
          "nightSurchargePercent": 0,
          "nightMin": 160,
          "nightMax": 220
        },
        "durationMinutes": {
          "min": 16,
          "max": 28
        },
        "distanceKm": 5.9,
        "comfort": 5,
        "availability": "book-ahead",
        "maxPassengers": 6,
        "luggageFit": "large-suitcases",
        "recommendedForGroups": true,
        "info": "Stress-free fixed-rate sedan or minivan pickup inside Arrivals—ideal for late-night landings, families, or 4+ travelers with large suitcases.",
        "pickupPoint": "RAK Arrivals Hall (name sign meet-and-greet)",
        "dropoffPoint": "Place des Ferblantiers / Bab Mellah",
        "bookingLabel": "Book private transfer"
      },
      {
        "id": "rak-mellah-bus19",
        "mode": "shuttle",
        "label": "Airport Shuttle Bus Line 19",
        "tag": "Cheapest",
        "price": {
          "currency": "MAD",
          "fixed": 30,
          "unit": "per-person",
          "priceNote": "30 MAD cash on Line 19 to Koutoubia / Jemaa el-Fna, then a 10–14 min walk southeast to Place des Ferblantiers / Mellah.",
          "nightSurchargeNote": "No reliable late-night service after ~23:30.",
          "nightSurchargePercent": 0
        },
        "durationMinutes": {
          "min": 26,
          "max": 48
        },
        "distanceKm": 6.9,
        "comfort": 3,
        "availability": "frequent",
        "maxPassengers": 40,
        "luggageFit": "cabin",
        "recommendedForGroups": false,
        "operatorsOrApps": [
          "Line 19 Airport Shuttle (Cash only)"
        ],
        "pickupPoint": "Marked Line 19 Bus Stop (walk straight past the RAK taxi rank)",
        "dropoffPoint": "Place des Ferblantiers / Bab Mellah"
      }
    ],
    "taxiFareCheck": {
      "dayFairMinMad": 100,
      "dayFairMaxMad": 145,
      "nightFairMinMad": 150,
      "nightFairMaxMad": 220,
      "overchargeDayMad": 195,
      "overchargeNightMad": 270,
      "officialFixedMad": 123,
      "note": "Use the official taxi desk inside Arrivals Hall. Drivers outside the terminal often try to charge double."
    },
    "driverCard": {
      "destinationFrench": "Le Mellah (Place des Ferblantiers)",
      "destinationArabic": "الملاح (ساحة القزادرية / باب الملاح)",
      "destinationPhonetic": "El-Mellah",
      "nearestGateFrench": "Bab Mellah / Place des Ferblantiers",
      "nearestGateArabic": "باب الملاح / ساحة القزادرية",
      "meterPhraseFrench": "Tarif officiel guichet aéroport s’il vous plaît",
      "meterPhraseArabic": "بالتعريفة الرسمية ديال المطار عافاك"
    },
    "privateTransferRecommendedWhen": "Late-night arrivals (after 20:00), 4+ passengers, families, or large suitcases.",
    "categoryNotes": {
      "stays": "Taxis drive right up to Place des Ferblantiers, making Mellah easier with rolling suitcases than central souks.",
      "eats": "Kosher cafés and rooftop spots sit right around Place des Ferblantiers.",
      "things-to-do": "Steps from Bahia Palace, El Badi Palace, and the Spice Market.",
      "shops": "Spice stalls and jewelry shops open directly off Place des Ferblantiers."
    }
  },
  {
    "id": "marrakech:menara-airport->kasbah",
    "cityId": "marrakech",
    "fromNeighborhood": "Menara Airport (RAK)",
    "toNeighborhood": "Kasbah",
    "bidirectional": true,
    "isHubRoute": true,
    "hubType": "airport",
    "estimatedDistanceKm": 5.4,
    "summary": "About 5.4 km between Marrakech Menara Airport (RAK) and Kasbah (14–25 min by car). Official fixed-desk airport taxis run 100–140 MAD by day (+50% after 20:00), and pre-booked private transfers start around 160–220 MAD.",
    "options": [
      {
        "id": "rak-kasbah-official-taxi",
        "mode": "petit-taxi",
        "label": "Official Airport Taxi (Regulated Desk)",
        "recommended": true,
        "tag": "Best Overall",
        "price": {
          "currency": "MAD",
          "min": 100,
          "max": 140,
          "unit": "per-ride",
          "meterExpected": false,
          "priceNote": "Pay at the official fixed-rate desk inside Arrivals (100–140 MAD day). Ignore touts outside quoting 200–400 MAD.",
          "nightSurchargeNote": "+50% surcharge after 20:00 (150–210 MAD).",
          "nightSurchargePercent": 50,
          "nightMin": 150,
          "nightMax": 210,
          "fairPriceThresholdMad": 190
        },
        "durationMinutes": {
          "min": 14,
          "max": 25
        },
        "distanceKm": 5.4,
        "comfort": 4,
        "availability": "always",
        "maxPassengers": 3,
        "luggageFit": "cabin",
        "recommendedForGroups": false,
        "info": "Direct official airport taxi to Kasbah. 2–6 min flat walk into Kasbah riads.",
        "pickupPoint": "Official Airport Taxi Desk (Arrivals Hall, RAK)",
        "dropoffPoint": "Bab Agnaou / Bab er-Rob / Place Moulay Yazid",
        "guideSteps": [
          {
            "stepNumber": 1,
            "title": "Use the Official Prepaid Desk Inside Arrivals",
            "description": "State your neighborhood and get your fixed-price ticket before walking outside to the official taxi line.",
            "landmarkOrStop": "RAK Arrivals Taxi Counter"
          },
          {
            "stepNumber": 2,
            "title": "Confirm the Drop-off Point",
            "description": "Show the driver card for Kasbah (Bab Agnaou / Bab er-Rob / Place Moulay Yazid). 2–6 min flat walk into Kasbah riads.",
            "landmarkOrStop": "Bab Agnaou / Bab er-Rob / Place Moulay Yazid"
          }
        ],
        "advices": [
          {
            "id": "rak-kasbah-tout-warning",
            "type": "scam-alert",
            "title": "Skip Unofficial Touts Outside",
            "message": "Outside drivers frequently quote 260+ MAD for a ride that costs 100–140 MAD at the official desk."
          }
        ]
      },
      {
        "id": "rak-kasbah-private-transfer",
        "mode": "private-transfer",
        "label": "Pre-Booked Private Airport Transfer",
        "recommended": false,
        "tag": "With Luggage",
        "price": {
          "currency": "MAD",
          "min": 160,
          "max": 220,
          "unit": "per-car",
          "meterExpected": false,
          "priceNote": "Fixed price day or night including flight tracking and driver waiting inside Arrivals with a name sign.",
          "nightSurchargePercent": 0,
          "nightMin": 160,
          "nightMax": 220
        },
        "durationMinutes": {
          "min": 14,
          "max": 25
        },
        "distanceKm": 5.4,
        "comfort": 5,
        "availability": "book-ahead",
        "maxPassengers": 6,
        "luggageFit": "large-suitcases",
        "recommendedForGroups": true,
        "info": "Stress-free fixed-rate sedan or minivan pickup inside Arrivals—ideal for late-night landings, families, or 4+ travelers with large suitcases.",
        "pickupPoint": "RAK Arrivals Hall (name sign meet-and-greet)",
        "dropoffPoint": "Bab Agnaou / Bab er-Rob / Place Moulay Yazid",
        "bookingLabel": "Book private transfer"
      },
      {
        "id": "rak-kasbah-bus19",
        "mode": "shuttle",
        "label": "Airport Shuttle Bus Line 19",
        "tag": "Cheapest",
        "price": {
          "currency": "MAD",
          "fixed": 30,
          "unit": "per-person",
          "priceNote": "30 MAD cash on Line 19 to Koutoubia / Jemaa el-Fna, then a 10–14 min walk south to Bab Agnaou.",
          "nightSurchargeNote": "No reliable late-night service after ~23:30.",
          "nightSurchargePercent": 0
        },
        "durationMinutes": {
          "min": 24,
          "max": 45
        },
        "distanceKm": 6.4,
        "comfort": 3,
        "availability": "frequent",
        "maxPassengers": 40,
        "luggageFit": "cabin",
        "recommendedForGroups": false,
        "operatorsOrApps": [
          "Line 19 Airport Shuttle (Cash only)"
        ],
        "pickupPoint": "Marked Line 19 Bus Stop (walk straight past the RAK taxi rank)",
        "dropoffPoint": "Bab Agnaou / Bab er-Rob / Place Moulay Yazid"
      }
    ],
    "taxiFareCheck": {
      "dayFairMinMad": 100,
      "dayFairMaxMad": 140,
      "nightFairMinMad": 150,
      "nightFairMaxMad": 210,
      "overchargeDayMad": 190,
      "overchargeNightMad": 260,
      "officialFixedMad": 120,
      "note": "Use the official taxi desk inside Arrivals Hall. Drivers outside the terminal often try to charge double."
    },
    "driverCard": {
      "destinationFrench": "La Kasbah (Bab Agnaou)",
      "destinationArabic": "القصبة (باب أكناو)",
      "destinationPhonetic": "El-Kasbah",
      "nearestGateFrench": "Bab Agnaou / Place Moulay Yazid",
      "nearestGateArabic": "باب أكناو / مولاي يزيد",
      "meterPhraseFrench": "Tarif officiel guichet aéroport s’il vous plaît",
      "meterPhraseArabic": "بالتعريفة الرسمية ديال المطار عافاك"
    },
    "privateTransferRecommendedWhen": "Late-night arrivals (after 20:00), 4+ passengers, families, or large suitcases.",
    "categoryNotes": {
      "stays": "Very convenient airport arrival—taxis drop directly at Bab Agnaou or Place Moulay Yazid.",
      "eats": "Popular rooftop dining along Rue de la Kasbah is 2–4 min from Bab Agnaou.",
      "things-to-do": "Direct access to Saadian Tombs and Royal Palace perimeter.",
      "shops": "Local bakeries and leather/craft boutiques line Rue de la Kasbah."
    }
  },
  {
    "id": "marrakech:menara-airport->bab-doukkala",
    "cityId": "marrakech",
    "fromNeighborhood": "Menara Airport (RAK)",
    "toNeighborhood": "Bab Doukkala",
    "bidirectional": true,
    "isHubRoute": true,
    "hubType": "airport",
    "estimatedDistanceKm": 6.2,
    "summary": "About 6.2 km between Marrakech Menara Airport (RAK) and Bab Doukkala (18–30 min by car). Official fixed-desk airport taxis run 100–145 MAD by day (+50% after 20:00), and pre-booked private transfers start around 160–220 MAD.",
    "options": [
      {
        "id": "rak-bab-doukkala-official-taxi",
        "mode": "petit-taxi",
        "label": "Official Airport Taxi (Regulated Desk)",
        "recommended": true,
        "tag": "Best Overall",
        "price": {
          "currency": "MAD",
          "min": 100,
          "max": 145,
          "unit": "per-ride",
          "meterExpected": false,
          "priceNote": "Pay at the official fixed-rate desk inside Arrivals (100–145 MAD day). Ignore touts outside quoting 200–400 MAD.",
          "nightSurchargeNote": "+50% surcharge after 20:00 (150–220 MAD).",
          "nightSurchargePercent": 50,
          "nightMin": 150,
          "nightMax": 220,
          "fairPriceThresholdMad": 195
        },
        "durationMinutes": {
          "min": 18,
          "max": 30
        },
        "distanceKm": 6.2,
        "comfort": 4,
        "availability": "always",
        "maxPassengers": 3,
        "luggageFit": "cabin",
        "recommendedForGroups": false,
        "info": "Direct official airport taxi to Bab Doukkala. 2–7 min walk into northwest Medina alleys.",
        "pickupPoint": "Official Airport Taxi Desk (Arrivals Hall, RAK)",
        "dropoffPoint": "Place Bab Doukkala / Rue Bab Doukkala",
        "guideSteps": [
          {
            "stepNumber": 1,
            "title": "Use the Official Prepaid Desk Inside Arrivals",
            "description": "State your neighborhood and get your fixed-price ticket before walking outside to the official taxi line.",
            "landmarkOrStop": "RAK Arrivals Taxi Counter"
          },
          {
            "stepNumber": 2,
            "title": "Confirm the Drop-off Point",
            "description": "Show the driver card for Bab Doukkala (Place Bab Doukkala / Rue Bab Doukkala). 2–7 min walk into northwest Medina alleys.",
            "landmarkOrStop": "Place Bab Doukkala / Rue Bab Doukkala"
          }
        ],
        "advices": [
          {
            "id": "rak-bab-doukkala-tout-warning",
            "type": "scam-alert",
            "title": "Skip Unofficial Touts Outside",
            "message": "Outside drivers frequently quote 270+ MAD for a ride that costs 100–145 MAD at the official desk."
          }
        ]
      },
      {
        "id": "rak-bab-doukkala-private-transfer",
        "mode": "private-transfer",
        "label": "Pre-Booked Private Airport Transfer",
        "recommended": false,
        "tag": "With Luggage",
        "price": {
          "currency": "MAD",
          "min": 160,
          "max": 220,
          "unit": "per-car",
          "meterExpected": false,
          "priceNote": "Fixed price day or night including flight tracking and driver waiting inside Arrivals with a name sign.",
          "nightSurchargePercent": 0,
          "nightMin": 160,
          "nightMax": 220
        },
        "durationMinutes": {
          "min": 18,
          "max": 30
        },
        "distanceKm": 6.2,
        "comfort": 5,
        "availability": "book-ahead",
        "maxPassengers": 6,
        "luggageFit": "large-suitcases",
        "recommendedForGroups": true,
        "info": "Stress-free fixed-rate sedan or minivan pickup inside Arrivals—ideal for late-night landings, families, or 4+ travelers with large suitcases.",
        "pickupPoint": "RAK Arrivals Hall (name sign meet-and-greet)",
        "dropoffPoint": "Place Bab Doukkala / Rue Bab Doukkala",
        "bookingLabel": "Book private transfer"
      },
      {
        "id": "rak-bab-doukkala-bus19",
        "mode": "shuttle",
        "label": "Airport Shuttle Bus Line 19",
        "tag": "Cheapest",
        "price": {
          "currency": "MAD",
          "fixed": 30,
          "unit": "per-person",
          "priceNote": "30 MAD one-way / 50 MAD return on Line 19 Airport Shuttle directly to Bab Doukkala gate (right near the intercity bus station).",
          "nightSurchargeNote": "No reliable late-night service after ~23:30.",
          "nightSurchargePercent": 0
        },
        "durationMinutes": {
          "min": 28,
          "max": 50
        },
        "distanceKm": 7.2,
        "comfort": 3,
        "availability": "frequent",
        "maxPassengers": 40,
        "luggageFit": "cabin",
        "recommendedForGroups": false,
        "operatorsOrApps": [
          "Line 19 Airport Shuttle (Cash only)"
        ],
        "pickupPoint": "Marked Line 19 Bus Stop (walk straight past the RAK taxi rank)",
        "dropoffPoint": "Place Bab Doukkala / Rue Bab Doukkala"
      }
    ],
    "taxiFareCheck": {
      "dayFairMinMad": 100,
      "dayFairMaxMad": 145,
      "nightFairMinMad": 150,
      "nightFairMaxMad": 220,
      "overchargeDayMad": 195,
      "overchargeNightMad": 270,
      "officialFixedMad": 123,
      "note": "Use the official taxi desk inside Arrivals Hall. Drivers outside the terminal often try to charge double."
    },
    "driverCard": {
      "destinationFrench": "Place Bab Doukkala",
      "destinationArabic": "ساحة باب دكالة",
      "destinationPhonetic": "Bab Doukkala",
      "nearestGateFrench": "Place Bab Doukkala",
      "nearestGateArabic": "ساحة باب دكالة",
      "meterPhraseFrench": "Tarif officiel guichet aéroport s’il vous plaît",
      "meterPhraseArabic": "بالتعريفة الرسمية ديال المطار عافاك"
    },
    "privateTransferRecommendedWhen": "Late-night arrivals (after 20:00), 4+ passengers, families, or large suitcases.",
    "categoryNotes": {
      "stays": "Best Medina gateway for Line 19 bus riders and onward CTM/coach connections.",
      "eats": "Casual Moroccan cafés line Rue Bab Doukkala just inside the gate.",
      "things-to-do": "Easy launch point for northwest Medina heritage walks.",
      "shops": "Busy local market and spice stalls stretch east from Place Bab Doukkala."
    }
  },
  {
    "id": "marrakech:menara-airport->riad-laarous",
    "cityId": "marrakech",
    "fromNeighborhood": "Menara Airport (RAK)",
    "toNeighborhood": "Riad Laarous",
    "bidirectional": true,
    "isHubRoute": true,
    "hubType": "airport",
    "estimatedDistanceKm": 6.8,
    "summary": "About 6.8 km between Marrakech Menara Airport (RAK) and Riad Laarous (20–34 min by car). Official fixed-desk airport taxis run 110–155 MAD by day (+50% after 20:00), and pre-booked private transfers start around 170–235 MAD.",
    "options": [
      {
        "id": "rak-riad-laarous-official-taxi",
        "mode": "petit-taxi",
        "label": "Official Airport Taxi (Regulated Desk)",
        "recommended": true,
        "tag": "Best Overall",
        "price": {
          "currency": "MAD",
          "min": 110,
          "max": 155,
          "unit": "per-ride",
          "meterExpected": false,
          "priceNote": "Pay at the official fixed-rate desk inside Arrivals (110–155 MAD day). Ignore touts outside quoting 200–400 MAD.",
          "nightSurchargeNote": "+50% surcharge after 20:00 (165–235 MAD).",
          "nightSurchargePercent": 50,
          "nightMin": 165,
          "nightMax": 235,
          "fairPriceThresholdMad": 210
        },
        "durationMinutes": {
          "min": 20,
          "max": 34
        },
        "distanceKm": 6.8,
        "comfort": 4,
        "availability": "always",
        "maxPassengers": 3,
        "luggageFit": "cabin",
        "recommendedForGroups": false,
        "info": "Direct official airport taxi to Riad Laarous. 2–5 min walk into residential derbs.",
        "pickupPoint": "Official Airport Taxi Desk (Arrivals Hall, RAK)",
        "dropoffPoint": "Place Riad Laarous / Rue Riad Laarous",
        "guideSteps": [
          {
            "stepNumber": 1,
            "title": "Use the Official Prepaid Desk Inside Arrivals",
            "description": "State your neighborhood and get your fixed-price ticket before walking outside to the official taxi line.",
            "landmarkOrStop": "RAK Arrivals Taxi Counter"
          },
          {
            "stepNumber": 2,
            "title": "Confirm the Drop-off Point",
            "description": "Show the driver card for Riad Laarous (Place Riad Laarous / Rue Riad Laarous). 2–5 min walk into residential derbs.",
            "landmarkOrStop": "Place Riad Laarous / Rue Riad Laarous"
          }
        ],
        "advices": [
          {
            "id": "rak-riad-laarous-tout-warning",
            "type": "scam-alert",
            "title": "Skip Unofficial Touts Outside",
            "message": "Outside drivers frequently quote 290+ MAD for a ride that costs 110–155 MAD at the official desk."
          }
        ]
      },
      {
        "id": "rak-riad-laarous-private-transfer",
        "mode": "private-transfer",
        "label": "Pre-Booked Private Airport Transfer",
        "recommended": false,
        "tag": "With Luggage",
        "price": {
          "currency": "MAD",
          "min": 170,
          "max": 235,
          "unit": "per-car",
          "meterExpected": false,
          "priceNote": "Fixed price day or night including flight tracking and driver waiting inside Arrivals with a name sign.",
          "nightSurchargePercent": 0,
          "nightMin": 170,
          "nightMax": 235
        },
        "durationMinutes": {
          "min": 20,
          "max": 34
        },
        "distanceKm": 6.8,
        "comfort": 5,
        "availability": "book-ahead",
        "maxPassengers": 6,
        "luggageFit": "large-suitcases",
        "recommendedForGroups": true,
        "info": "Stress-free fixed-rate sedan or minivan pickup inside Arrivals—ideal for late-night landings, families, or 4+ travelers with large suitcases.",
        "pickupPoint": "RAK Arrivals Hall (name sign meet-and-greet)",
        "dropoffPoint": "Place Riad Laarous / Rue Riad Laarous",
        "bookingLabel": "Book private transfer"
      },
      {
        "id": "rak-riad-laarous-bus19",
        "mode": "shuttle",
        "label": "Airport Shuttle Bus Line 19",
        "tag": "Cheapest",
        "price": {
          "currency": "MAD",
          "fixed": 30,
          "unit": "per-person",
          "priceNote": "30 MAD cash on Line 19 to Bab Doukkala, then a 10–14 min walk east along Rue Bab Doukkala / Rue El Gza to Place Riad Laarous.",
          "nightSurchargeNote": "No reliable late-night service after ~23:30.",
          "nightSurchargePercent": 0
        },
        "durationMinutes": {
          "min": 30,
          "max": 54
        },
        "distanceKm": 7.8,
        "comfort": 3,
        "availability": "frequent",
        "maxPassengers": 40,
        "luggageFit": "cabin",
        "recommendedForGroups": false,
        "operatorsOrApps": [
          "Line 19 Airport Shuttle (Cash only)"
        ],
        "pickupPoint": "Marked Line 19 Bus Stop (walk straight past the RAK taxi rank)",
        "dropoffPoint": "Place Riad Laarous / Rue Riad Laarous"
      }
    ],
    "taxiFareCheck": {
      "dayFairMinMad": 110,
      "dayFairMaxMad": 155,
      "nightFairMinMad": 165,
      "nightFairMaxMad": 235,
      "overchargeDayMad": 210,
      "overchargeNightMad": 290,
      "officialFixedMad": 133,
      "note": "Use the official taxi desk inside Arrivals Hall. Drivers outside the terminal often try to charge double."
    },
    "driverCard": {
      "destinationFrench": "Place Riad Laarous",
      "destinationArabic": "ساحة رياض العروس",
      "destinationPhonetic": "Riad Laarous",
      "nearestGateFrench": "Place Riad Laarous",
      "nearestGateArabic": "ساحة رياض العروس",
      "meterPhraseFrench": "Tarif officiel guichet aéroport s’il vous plaît",
      "meterPhraseArabic": "بالتعريفة الرسمية ديال المطار عافاك"
    },
    "privateTransferRecommendedWhen": "Late-night arrivals (after 20:00), 4+ passengers, families, or large suitcases.",
    "categoryNotes": {
      "stays": "Rare partial Medina access—taxis often pull right up to Place Riad Laarous.",
      "eats": "Traditional neighborhood eateries and riad dining nearby.",
      "things-to-do": "Walkable south to Ben Youssef Madrasa and Le Jardin Secret.",
      "shops": "Artisan workshops and local food stalls line the square."
    }
  },
  {
    "id": "marrakech:menara-airport->kaat-benahid",
    "cityId": "marrakech",
    "fromNeighborhood": "Menara Airport (RAK)",
    "toNeighborhood": "Kaat Benahid",
    "bidirectional": true,
    "isHubRoute": true,
    "hubType": "airport",
    "estimatedDistanceKm": 7.4,
    "summary": "About 7.4 km between Marrakech Menara Airport (RAK) and Kaat Benahid (22–38 min by car). Official fixed-desk airport taxis run 120–165 MAD by day (+50% after 20:00), and pre-booked private transfers start around 180–250 MAD.",
    "options": [
      {
        "id": "rak-kaat-benahid-official-taxi",
        "mode": "petit-taxi",
        "label": "Official Airport Taxi (Regulated Desk)",
        "recommended": true,
        "tag": "Best Overall",
        "price": {
          "currency": "MAD",
          "min": 120,
          "max": 165,
          "unit": "per-ride",
          "meterExpected": false,
          "priceNote": "Pay at the official fixed-rate desk inside Arrivals (120–165 MAD day). Ignore touts outside quoting 200–400 MAD.",
          "nightSurchargeNote": "+50% surcharge after 20:00 (180–250 MAD).",
          "nightSurchargePercent": 50,
          "nightMin": 180,
          "nightMax": 250,
          "fairPriceThresholdMad": 225
        },
        "durationMinutes": {
          "min": 22,
          "max": 38
        },
        "distanceKm": 7.4,
        "comfort": 4,
        "availability": "always",
        "maxPassengers": 3,
        "luggageFit": "cabin",
        "recommendedForGroups": false,
        "info": "Direct official airport taxi to Kaat Benahid. 6–10 min walk into car-free core.",
        "pickupPoint": "Official Airport Taxi Desk (Arrivals Hall, RAK)",
        "dropoffPoint": "Rue Dar El Bacha, Riad Laarous, or Bab Taghzout",
        "guideSteps": [
          {
            "stepNumber": 1,
            "title": "Use the Official Prepaid Desk Inside Arrivals",
            "description": "State your neighborhood and get your fixed-price ticket before walking outside to the official taxi line.",
            "landmarkOrStop": "RAK Arrivals Taxi Counter"
          },
          {
            "stepNumber": 2,
            "title": "Confirm the Drop-off Point",
            "description": "Show the driver card for Kaat Benahid (Rue Dar El Bacha, Riad Laarous, or Bab Taghzout). 6–10 min walk into car-free core.",
            "landmarkOrStop": "Rue Dar El Bacha, Riad Laarous, or Bab Taghzout"
          }
        ],
        "advices": [
          {
            "id": "rak-kaat-benahid-tout-warning",
            "type": "scam-alert",
            "title": "Skip Unofficial Touts Outside",
            "message": "Outside drivers frequently quote 310+ MAD for a ride that costs 120–165 MAD at the official desk."
          }
        ]
      },
      {
        "id": "rak-kaat-benahid-private-transfer",
        "mode": "private-transfer",
        "label": "Pre-Booked Private Airport Transfer",
        "recommended": false,
        "tag": "With Luggage",
        "price": {
          "currency": "MAD",
          "min": 180,
          "max": 250,
          "unit": "per-car",
          "meterExpected": false,
          "priceNote": "Fixed price day or night including flight tracking and driver waiting inside Arrivals with a name sign.",
          "nightSurchargePercent": 0,
          "nightMin": 180,
          "nightMax": 250
        },
        "durationMinutes": {
          "min": 22,
          "max": 38
        },
        "distanceKm": 7.4,
        "comfort": 5,
        "availability": "book-ahead",
        "maxPassengers": 6,
        "luggageFit": "large-suitcases",
        "recommendedForGroups": true,
        "info": "Stress-free fixed-rate sedan or minivan pickup inside Arrivals—ideal for late-night landings, families, or 4+ travelers with large suitcases.",
        "pickupPoint": "RAK Arrivals Hall (name sign meet-and-greet)",
        "dropoffPoint": "Rue Dar El Bacha, Riad Laarous, or Bab Taghzout",
        "bookingLabel": "Book private transfer"
      },
      {
        "id": "rak-kaat-benahid-bus19",
        "mode": "shuttle",
        "label": "Airport Shuttle Bus Line 19",
        "tag": "Cheapest",
        "price": {
          "currency": "MAD",
          "fixed": 30,
          "unit": "per-person",
          "priceNote": "30 MAD cash on Line 19 to Bab Doukkala or Jemaa el-Fna, then a 12–16 min walk (best with backpacks only).",
          "nightSurchargeNote": "No reliable late-night service after ~23:30.",
          "nightSurchargePercent": 0
        },
        "durationMinutes": {
          "min": 32,
          "max": 58
        },
        "distanceKm": 8.4,
        "comfort": 3,
        "availability": "frequent",
        "maxPassengers": 40,
        "luggageFit": "cabin",
        "recommendedForGroups": false,
        "operatorsOrApps": [
          "Line 19 Airport Shuttle (Cash only)"
        ],
        "pickupPoint": "Marked Line 19 Bus Stop (walk straight past the RAK taxi rank)",
        "dropoffPoint": "Rue Dar El Bacha, Riad Laarous, or Bab Taghzout"
      }
    ],
    "taxiFareCheck": {
      "dayFairMinMad": 120,
      "dayFairMaxMad": 165,
      "nightFairMinMad": 180,
      "nightFairMaxMad": 250,
      "overchargeDayMad": 225,
      "overchargeNightMad": 310,
      "officialFixedMad": 143,
      "note": "Use the official taxi desk inside Arrivals Hall. Drivers outside the terminal often try to charge double."
    },
    "driverCard": {
      "destinationFrench": "Kaat Benahid (arrêt Dar El Bacha / Bab Taghzout)",
      "destinationArabic": "قاعة بناهيض (دار الباشا / باب تغزوت)",
      "destinationPhonetic": "Kaat Benahid",
      "nearestGateFrench": "Dar El Bacha / Bab Taghzout",
      "nearestGateArabic": "دار الباشا / باب تغزوت",
      "meterPhraseFrench": "Tarif officiel guichet aéroport s’il vous plaît",
      "meterPhraseArabic": "بالتعريفة الرسمية ديال المطار عافاك"
    },
    "privateTransferRecommendedWhen": "Late-night arrivals (after 20:00), 4+ passengers, families, or large suitcases.",
    "categoryNotes": {
      "stays": "Core alleys around Ben Youssef are car-free—pre-arrange a riad porter meeting at Dar El Bacha or Bab Taghzout.",
      "eats": "Classic Medina cafés cluster near Ben Youssef and Dar El Bacha.",
      "things-to-do": "Minutes from Ben Youssef Madrasa and Marrakech Museum.",
      "shops": "Close to northern artisan leather and brass souks."
    }
  },
  {
    "id": "marrakech:menara-airport->gueliz",
    "cityId": "marrakech",
    "fromNeighborhood": "Menara Airport (RAK)",
    "toNeighborhood": "Guéliz",
    "bidirectional": true,
    "isHubRoute": true,
    "hubType": "airport",
    "estimatedDistanceKm": 5.5,
    "summary": "About 5.5 km between Marrakech Menara Airport (RAK) and Guéliz (14–24 min by car). Official fixed-desk airport taxis run 100–130 MAD by day (+50% after 20:00), and pre-booked private transfers start around 150–210 MAD.",
    "options": [
      {
        "id": "rak-gueliz-official-taxi",
        "mode": "petit-taxi",
        "label": "Official Airport Taxi (Regulated Desk)",
        "recommended": true,
        "tag": "Best Overall",
        "price": {
          "currency": "MAD",
          "min": 100,
          "max": 130,
          "unit": "per-ride",
          "meterExpected": false,
          "priceNote": "Pay at the official fixed-rate desk inside Arrivals (100–130 MAD day). Ignore touts outside quoting 200–400 MAD.",
          "nightSurchargeNote": "+50% surcharge after 20:00 (150–195 MAD).",
          "nightSurchargePercent": 50,
          "nightMin": 150,
          "nightMax": 195,
          "fairPriceThresholdMad": 180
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
        "info": "Direct official airport taxi to Guéliz. Direct car access to door.",
        "pickupPoint": "Official Airport Taxi Desk (Arrivals Hall, RAK)",
        "dropoffPoint": "Place 16 Novembre / Carré Eden / Av. Mohammed V",
        "guideSteps": [
          {
            "stepNumber": 1,
            "title": "Use the Official Prepaid Desk Inside Arrivals",
            "description": "State your neighborhood and get your fixed-price ticket before walking outside to the official taxi line.",
            "landmarkOrStop": "RAK Arrivals Taxi Counter"
          },
          {
            "stepNumber": 2,
            "title": "Confirm the Drop-off Point",
            "description": "Show the driver card for Guéliz (Place 16 Novembre / Carré Eden / Av. Mohammed V). Direct car access to door.",
            "landmarkOrStop": "Place 16 Novembre / Carré Eden / Av. Mohammed V"
          }
        ],
        "advices": [
          {
            "id": "rak-gueliz-tout-warning",
            "type": "scam-alert",
            "title": "Skip Unofficial Touts Outside",
            "message": "Outside drivers frequently quote 250+ MAD for a ride that costs 100–130 MAD at the official desk."
          }
        ]
      },
      {
        "id": "rak-gueliz-private-transfer",
        "mode": "private-transfer",
        "label": "Pre-Booked Private Airport Transfer",
        "recommended": false,
        "tag": "With Luggage",
        "price": {
          "currency": "MAD",
          "min": 150,
          "max": 210,
          "unit": "per-car",
          "meterExpected": false,
          "priceNote": "Fixed price day or night including flight tracking and driver waiting inside Arrivals with a name sign.",
          "nightSurchargePercent": 0,
          "nightMin": 150,
          "nightMax": 210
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
        "info": "Stress-free fixed-rate sedan or minivan pickup inside Arrivals—ideal for late-night landings, families, or 4+ travelers with large suitcases.",
        "pickupPoint": "RAK Arrivals Hall (name sign meet-and-greet)",
        "dropoffPoint": "Place 16 Novembre / Carré Eden / Av. Mohammed V",
        "bookingLabel": "Book private transfer"
      },
      {
        "id": "rak-gueliz-bus19",
        "mode": "shuttle",
        "label": "Airport Shuttle Bus Line 19",
        "tag": "Cheapest",
        "price": {
          "currency": "MAD",
          "fixed": 30,
          "unit": "per-person",
          "priceNote": "30 MAD one-way / 50 MAD return on Line 19 Airport Shuttle directly to Place 16 Novembre / Carré Eden / Poste Centrale.",
          "nightSurchargeNote": "No reliable late-night service after ~23:30.",
          "nightSurchargePercent": 0
        },
        "durationMinutes": {
          "min": 24,
          "max": 44
        },
        "distanceKm": 6.5,
        "comfort": 3,
        "availability": "frequent",
        "maxPassengers": 40,
        "luggageFit": "cabin",
        "recommendedForGroups": false,
        "operatorsOrApps": [
          "Line 19 Airport Shuttle (Cash only)"
        ],
        "pickupPoint": "Marked Line 19 Bus Stop (walk straight past the RAK taxi rank)",
        "dropoffPoint": "Place 16 Novembre / Carré Eden / Av. Mohammed V"
      }
    ],
    "taxiFareCheck": {
      "dayFairMinMad": 100,
      "dayFairMaxMad": 130,
      "nightFairMinMad": 150,
      "nightFairMaxMad": 195,
      "overchargeDayMad": 180,
      "overchargeNightMad": 250,
      "officialFixedMad": 115,
      "note": "Use the official taxi desk inside Arrivals Hall. Drivers outside the terminal often try to charge double."
    },
    "driverCard": {
      "destinationFrench": "Guéliz (Avenue Mohammed V)",
      "destinationArabic": "كليز (شارع محمد الخامس)",
      "destinationPhonetic": "Gueliz",
      "nearestGateFrench": "Place 16 Novembre / Carré Eden",
      "nearestGateArabic": "ساحة 16 نونبر / كاري إيدن",
      "meterPhraseFrench": "Tarif officiel guichet aéroport s’il vous plaît",
      "meterPhraseArabic": "بالتعريفة الرسمية ديال المطار عافاك"
    },
    "privateTransferRecommendedWhen": "Late-night arrivals (after 20:00), 4+ passengers, families, or large suitcases.",
    "categoryNotes": {
      "stays": "Smooth door-to-door car & Line 19 drop-offs along wide modern boulevards.",
      "eats": "Direct access to Avenue Mohammed V cafés, bakeries, and modern bistros.",
      "things-to-do": "Central hub for contemporary galleries and Ville Nouvelle walks.",
      "shops": "Walk directly into Carré Eden and boutique concept stores."
    }
  },
  {
    "id": "marrakech:menara-airport->hivernage",
    "cityId": "marrakech",
    "fromNeighborhood": "Menara Airport (RAK)",
    "toNeighborhood": "Hivernage",
    "bidirectional": true,
    "isHubRoute": true,
    "hubType": "airport",
    "estimatedDistanceKm": 4.5,
    "summary": "About 4.5 km between Marrakech Menara Airport (RAK) and Hivernage (10–18 min by car). Official fixed-desk airport taxis run 90–125 MAD by day (+50% after 20:00), and pre-booked private transfers start around 150–210 MAD.",
    "options": [
      {
        "id": "rak-hivernage-official-taxi",
        "mode": "petit-taxi",
        "label": "Official Airport Taxi (Regulated Desk)",
        "recommended": true,
        "tag": "Best Overall",
        "price": {
          "currency": "MAD",
          "min": 90,
          "max": 125,
          "unit": "per-ride",
          "meterExpected": false,
          "priceNote": "Pay at the official fixed-rate desk inside Arrivals (90–125 MAD day). Ignore touts outside quoting 200–400 MAD.",
          "nightSurchargeNote": "+50% surcharge after 20:00 (135–190 MAD).",
          "nightSurchargePercent": 50,
          "nightMin": 135,
          "nightMax": 190,
          "fairPriceThresholdMad": 175
        },
        "durationMinutes": {
          "min": 10,
          "max": 18
        },
        "distanceKm": 4.5,
        "comfort": 4,
        "availability": "always",
        "maxPassengers": 3,
        "luggageFit": "cabin",
        "recommendedForGroups": false,
        "info": "Direct official airport taxi to Hivernage. Direct car access to door.",
        "pickupPoint": "Official Airport Taxi Desk (Arrivals Hall, RAK)",
        "dropoffPoint": "Avenue Echouhada / Menara Mall / Hotel Entrance",
        "guideSteps": [
          {
            "stepNumber": 1,
            "title": "Use the Official Prepaid Desk Inside Arrivals",
            "description": "State your neighborhood and get your fixed-price ticket before walking outside to the official taxi line.",
            "landmarkOrStop": "RAK Arrivals Taxi Counter"
          },
          {
            "stepNumber": 2,
            "title": "Confirm the Drop-off Point",
            "description": "Show the driver card for Hivernage (Avenue Echouhada / Menara Mall / Hotel Entrance). Direct car access to door.",
            "landmarkOrStop": "Avenue Echouhada / Menara Mall / Hotel Entrance"
          }
        ],
        "advices": [
          {
            "id": "rak-hivernage-tout-warning",
            "type": "scam-alert",
            "title": "Skip Unofficial Touts Outside",
            "message": "Outside drivers frequently quote 240+ MAD for a ride that costs 90–125 MAD at the official desk."
          }
        ]
      },
      {
        "id": "rak-hivernage-private-transfer",
        "mode": "private-transfer",
        "label": "Pre-Booked Private Airport Transfer",
        "recommended": false,
        "tag": "With Luggage",
        "price": {
          "currency": "MAD",
          "min": 150,
          "max": 210,
          "unit": "per-car",
          "meterExpected": false,
          "priceNote": "Fixed price day or night including flight tracking and driver waiting inside Arrivals with a name sign.",
          "nightSurchargePercent": 0,
          "nightMin": 150,
          "nightMax": 210
        },
        "durationMinutes": {
          "min": 10,
          "max": 18
        },
        "distanceKm": 4.5,
        "comfort": 5,
        "availability": "book-ahead",
        "maxPassengers": 6,
        "luggageFit": "large-suitcases",
        "recommendedForGroups": true,
        "info": "Stress-free fixed-rate sedan or minivan pickup inside Arrivals—ideal for late-night landings, families, or 4+ travelers with large suitcases.",
        "pickupPoint": "RAK Arrivals Hall (name sign meet-and-greet)",
        "dropoffPoint": "Avenue Echouhada / Menara Mall / Hotel Entrance",
        "bookingLabel": "Book private transfer"
      },
      {
        "id": "rak-hivernage-bus19",
        "mode": "shuttle",
        "label": "Airport Shuttle Bus Line 19",
        "tag": "Cheapest",
        "price": {
          "currency": "MAD",
          "fixed": 30,
          "unit": "per-person",
          "priceNote": "30 MAD cash on Line 19 Airport Shuttle stopping directly at Menara Mall and Hivernage hotels along Av. Mohammed VI.",
          "nightSurchargeNote": "No reliable late-night service after ~23:30.",
          "nightSurchargePercent": 0
        },
        "durationMinutes": {
          "min": 20,
          "max": 38
        },
        "distanceKm": 5.5,
        "comfort": 3,
        "availability": "frequent",
        "maxPassengers": 40,
        "luggageFit": "cabin",
        "recommendedForGroups": false,
        "operatorsOrApps": [
          "Line 19 Airport Shuttle (Cash only)"
        ],
        "pickupPoint": "Marked Line 19 Bus Stop (walk straight past the RAK taxi rank)",
        "dropoffPoint": "Avenue Echouhada / Menara Mall / Hotel Entrance"
      }
    ],
    "taxiFareCheck": {
      "dayFairMinMad": 90,
      "dayFairMaxMad": 125,
      "nightFairMinMad": 135,
      "nightFairMaxMad": 190,
      "overchargeDayMad": 175,
      "overchargeNightMad": 240,
      "officialFixedMad": 108,
      "note": "Use the official taxi desk inside Arrivals Hall. Drivers outside the terminal often try to charge double."
    },
    "driverCard": {
      "destinationFrench": "L’Hivernage (Avenue Echouhada)",
      "destinationArabic": "الحي الشتوي / إيفرناج",
      "destinationPhonetic": "L’Hivernage",
      "nearestGateFrench": "Avenue Echouhada / Menara Mall",
      "nearestGateArabic": "شارع الشهداء / المنارة مول",
      "meterPhraseFrench": "Tarif officiel guichet aéroport s’il vous plaît",
      "meterPhraseArabic": "بالتعريفة الرسمية ديال المطار عافاك"
    },
    "privateTransferRecommendedWhen": "Late-night arrivals (after 20:00), 4+ passengers, families, or large suitcases.",
    "categoryNotes": {
      "stays": "Closest major hotel district to both Menara Airport and the ONCF Train Station.",
      "eats": "Upscale lounges, terraces, and hotel dining are right at door-to-door taxi drop-offs.",
      "things-to-do": "Minutes from Menara Mall and Palais des Congrès.",
      "shops": "Menara Mall offers indoor shopping and supermarkets right along the Line 19 route."
    }
  },
  {
    "id": "marrakech:menara-airport->majorelle",
    "cityId": "marrakech",
    "fromNeighborhood": "Menara Airport (RAK)",
    "toNeighborhood": "Majorelle",
    "bidirectional": true,
    "isHubRoute": true,
    "hubType": "airport",
    "estimatedDistanceKm": 7,
    "summary": "About 7.0 km between Marrakech Menara Airport (RAK) and Majorelle (18–30 min by car). Official fixed-desk airport taxis run 110–150 MAD by day (+50% after 20:00), and pre-booked private transfers start around 170–230 MAD.",
    "options": [
      {
        "id": "rak-majorelle-official-taxi",
        "mode": "petit-taxi",
        "label": "Official Airport Taxi (Regulated Desk)",
        "recommended": true,
        "tag": "Best Overall",
        "price": {
          "currency": "MAD",
          "min": 110,
          "max": 150,
          "unit": "per-ride",
          "meterExpected": false,
          "priceNote": "Pay at the official fixed-rate desk inside Arrivals (110–150 MAD day). Ignore touts outside quoting 200–400 MAD.",
          "nightSurchargeNote": "+50% surcharge after 20:00 (165–225 MAD).",
          "nightSurchargePercent": 50,
          "nightMin": 165,
          "nightMax": 225,
          "fairPriceThresholdMad": 210
        },
        "durationMinutes": {
          "min": 18,
          "max": 30
        },
        "distanceKm": 7,
        "comfort": 4,
        "availability": "always",
        "maxPassengers": 3,
        "luggageFit": "cabin",
        "recommendedForGroups": false,
        "info": "Direct official airport taxi to Majorelle. Direct boulevard access.",
        "pickupPoint": "Official Airport Taxi Desk (Arrivals Hall, RAK)",
        "dropoffPoint": "Rue Yves Saint Laurent (Jardin Majorelle)",
        "guideSteps": [
          {
            "stepNumber": 1,
            "title": "Use the Official Prepaid Desk Inside Arrivals",
            "description": "State your neighborhood and get your fixed-price ticket before walking outside to the official taxi line.",
            "landmarkOrStop": "RAK Arrivals Taxi Counter"
          },
          {
            "stepNumber": 2,
            "title": "Confirm the Drop-off Point",
            "description": "Show the driver card for Majorelle (Rue Yves Saint Laurent (Jardin Majorelle)). Direct boulevard access.",
            "landmarkOrStop": "Rue Yves Saint Laurent (Jardin Majorelle)"
          }
        ],
        "advices": [
          {
            "id": "rak-majorelle-tout-warning",
            "type": "scam-alert",
            "title": "Skip Unofficial Touts Outside",
            "message": "Outside drivers frequently quote 280+ MAD for a ride that costs 110–150 MAD at the official desk."
          }
        ]
      },
      {
        "id": "rak-majorelle-private-transfer",
        "mode": "private-transfer",
        "label": "Pre-Booked Private Airport Transfer",
        "recommended": false,
        "tag": "With Luggage",
        "price": {
          "currency": "MAD",
          "min": 170,
          "max": 230,
          "unit": "per-car",
          "meterExpected": false,
          "priceNote": "Fixed price day or night including flight tracking and driver waiting inside Arrivals with a name sign.",
          "nightSurchargePercent": 0,
          "nightMin": 170,
          "nightMax": 230
        },
        "durationMinutes": {
          "min": 18,
          "max": 30
        },
        "distanceKm": 7,
        "comfort": 5,
        "availability": "book-ahead",
        "maxPassengers": 6,
        "luggageFit": "large-suitcases",
        "recommendedForGroups": true,
        "info": "Stress-free fixed-rate sedan or minivan pickup inside Arrivals—ideal for late-night landings, families, or 4+ travelers with large suitcases.",
        "pickupPoint": "RAK Arrivals Hall (name sign meet-and-greet)",
        "dropoffPoint": "Rue Yves Saint Laurent (Jardin Majorelle)",
        "bookingLabel": "Book private transfer"
      },
      {
        "id": "rak-majorelle-bus19",
        "mode": "shuttle",
        "label": "Airport Shuttle Bus Line 19",
        "tag": "Cheapest",
        "price": {
          "currency": "MAD",
          "fixed": 30,
          "unit": "per-person",
          "priceNote": "30 MAD cash on Line 19 to Guéliz (Place 16 Novembre), then a 15–18 min walk north or 10–15 MAD petit taxi to Jardin Majorelle.",
          "nightSurchargeNote": "No reliable late-night service after ~23:30.",
          "nightSurchargePercent": 0
        },
        "durationMinutes": {
          "min": 28,
          "max": 50
        },
        "distanceKm": 8,
        "comfort": 3,
        "availability": "frequent",
        "maxPassengers": 40,
        "luggageFit": "cabin",
        "recommendedForGroups": false,
        "operatorsOrApps": [
          "Line 19 Airport Shuttle (Cash only)"
        ],
        "pickupPoint": "Marked Line 19 Bus Stop (walk straight past the RAK taxi rank)",
        "dropoffPoint": "Rue Yves Saint Laurent (Jardin Majorelle)"
      }
    ],
    "taxiFareCheck": {
      "dayFairMinMad": 110,
      "dayFairMaxMad": 150,
      "nightFairMinMad": 165,
      "nightFairMaxMad": 225,
      "overchargeDayMad": 210,
      "overchargeNightMad": 280,
      "officialFixedMad": 130,
      "note": "Use the official taxi desk inside Arrivals Hall. Drivers outside the terminal often try to charge double."
    },
    "driverCard": {
      "destinationFrench": "Jardin Majorelle (Rue Yves Saint Laurent)",
      "destinationArabic": "حديقة ماجوريل (شارع إيف سان لوران)",
      "destinationPhonetic": "Majorelle",
      "nearestGateFrench": "Rue Yves Saint Laurent",
      "nearestGateArabic": "شارع إيف سان لوران",
      "meterPhraseFrench": "Tarif officiel guichet aéroport s’il vous plaît",
      "meterPhraseArabic": "بالتعريفة الرسمية ديال المطار عافاك"
    },
    "privateTransferRecommendedWhen": "Late-night arrivals (after 20:00), 4+ passengers, families, or large suitcases.",
    "categoryNotes": {
      "stays": "Quiet boutique hotels and apartments with full door-to-door car access.",
      "eats": "Cafés along Rue Yves Saint Laurent are directly reachable by taxi.",
      "things-to-do": "Ideal straight hop from the train station to Jardin Majorelle & YSL Museum.",
      "shops": "33 Rue Majorelle and surrounding concept stores sit right at the drop-off."
    }
  },
  {
    "id": "marrakech:menara-airport->palmeraie",
    "cityId": "marrakech",
    "fromNeighborhood": "Menara Airport (RAK)",
    "toNeighborhood": "Palmeraie",
    "bidirectional": true,
    "isHubRoute": true,
    "hubType": "airport",
    "estimatedDistanceKm": 13.5,
    "summary": "About 13.5 km between Marrakech Menara Airport (RAK) and Palmeraie (25–42 min by car). Official fixed-desk airport taxis run 160–240 MAD by day (+50% after 20:00), and pre-booked private transfers start around 220–320 MAD.",
    "options": [
      {
        "id": "rak-palmeraie-official-taxi",
        "mode": "petit-taxi",
        "label": "Official Airport Taxi (Regulated Desk)",
        "recommended": false,
        "tag": "Direct Taxi",
        "price": {
          "currency": "MAD",
          "min": 160,
          "max": 240,
          "unit": "per-ride",
          "meterExpected": false,
          "priceNote": "Pay at the official fixed-rate desk inside Arrivals (160–240 MAD day). Ignore touts outside quoting 200–400 MAD.",
          "nightSurchargeNote": "+50% surcharge after 20:00 (240–350 MAD).",
          "nightSurchargePercent": 50,
          "nightMin": 240,
          "nightMax": 350,
          "fairPriceThresholdMad": 290
        },
        "durationMinutes": {
          "min": 25,
          "max": 42
        },
        "distanceKm": 13.5,
        "comfort": 4,
        "availability": "always",
        "maxPassengers": 3,
        "luggageFit": "cabin",
        "recommendedForGroups": false,
        "info": "Direct official airport taxi to Palmeraie. Direct gate access (vast resort grounds).",
        "pickupPoint": "Official Airport Taxi Desk (Arrivals Hall, RAK)",
        "dropoffPoint": "Resort Gate / Circuit de la Palmeraie",
        "guideSteps": [
          {
            "stepNumber": 1,
            "title": "Use the Official Prepaid Desk Inside Arrivals",
            "description": "State your neighborhood and get your fixed-price ticket before walking outside to the official taxi line.",
            "landmarkOrStop": "RAK Arrivals Taxi Counter"
          },
          {
            "stepNumber": 2,
            "title": "Confirm the Drop-off Point",
            "description": "Show the driver card for Palmeraie (Resort Gate / Circuit de la Palmeraie). Direct gate access (vast resort grounds).",
            "landmarkOrStop": "Resort Gate / Circuit de la Palmeraie"
          }
        ],
        "advices": [
          {
            "id": "rak-palmeraie-tout-warning",
            "type": "scam-alert",
            "title": "Skip Unofficial Touts Outside",
            "message": "Outside drivers frequently quote 420+ MAD for a ride that costs 160–240 MAD at the official desk."
          }
        ]
      },
      {
        "id": "rak-palmeraie-private-transfer",
        "mode": "private-transfer",
        "label": "Pre-Booked Private Airport Transfer",
        "recommended": true,
        "tag": "Best for Resorts",
        "price": {
          "currency": "MAD",
          "min": 220,
          "max": 320,
          "unit": "per-car",
          "meterExpected": false,
          "priceNote": "Fixed price day or night including flight tracking and driver waiting inside Arrivals with a name sign.",
          "nightSurchargePercent": 0,
          "nightMin": 220,
          "nightMax": 320
        },
        "durationMinutes": {
          "min": 25,
          "max": 42
        },
        "distanceKm": 13.5,
        "comfort": 5,
        "availability": "book-ahead",
        "maxPassengers": 6,
        "luggageFit": "large-suitcases",
        "recommendedForGroups": true,
        "info": "Stress-free fixed-rate sedan or minivan pickup inside Arrivals—ideal for late-night landings, families, or 4+ travelers with large suitcases.",
        "pickupPoint": "RAK Arrivals Hall (name sign meet-and-greet)",
        "dropoffPoint": "Resort Gate / Circuit de la Palmeraie",
        "bookingLabel": "Book private transfer"
      }
    ],
    "taxiFareCheck": {
      "dayFairMinMad": 160,
      "dayFairMaxMad": 240,
      "nightFairMinMad": 240,
      "nightFairMaxMad": 350,
      "overchargeDayMad": 290,
      "overchargeNightMad": 420,
      "officialFixedMad": 200,
      "note": "Use the official taxi desk inside Arrivals Hall. Drivers outside the terminal often try to charge double."
    },
    "driverCard": {
      "destinationFrench": "La Palmeraie (Circuit de la Palmeraie)",
      "destinationArabic": "النخيل (لا بالميري)",
      "destinationPhonetic": "La Palmeraie",
      "nearestGateFrench": "Circuit de la Palmeraie",
      "nearestGateArabic": "مدار النخيل",
      "meterPhraseFrench": "Tarif officiel guichet aéroport s’il vous plaît",
      "meterPhraseArabic": "بالتعريفة الرسمية ديال المطار عافاك"
    },
    "privateTransferRecommendedWhen": "Late-night arrivals (after 20:00), 4+ passengers, families, or large suitcases.",
    "categoryNotes": {
      "stays": "Pre-book a private transfer or hotel shuttle—Palmeraie sits outside standard petit taxi range.",
      "eats": "Resort restaurants require car/taxi pickup pre-arranged in advance.",
      "things-to-do": "Camel & quad camps in Palmeraie are easiest reached via direct driver.",
      "shops": "Limited walk-up shopping; plan trips into Guéliz or the Medina."
    }
  },
  {
    "id": "marrakech:menara-airport->semlalia",
    "cityId": "marrakech",
    "fromNeighborhood": "Menara Airport (RAK)",
    "toNeighborhood": "Semlalia",
    "bidirectional": true,
    "isHubRoute": true,
    "hubType": "airport",
    "estimatedDistanceKm": 6.8,
    "summary": "About 6.8 km between Marrakech Menara Airport (RAK) and Semlalia (18–28 min by car). Official fixed-desk airport taxis run 110–150 MAD by day (+50% after 20:00), and pre-booked private transfers start around 170–230 MAD.",
    "options": [
      {
        "id": "rak-semlalia-official-taxi",
        "mode": "petit-taxi",
        "label": "Official Airport Taxi (Regulated Desk)",
        "recommended": true,
        "tag": "Best Overall",
        "price": {
          "currency": "MAD",
          "min": 110,
          "max": 150,
          "unit": "per-ride",
          "meterExpected": false,
          "priceNote": "Pay at the official fixed-rate desk inside Arrivals (110–150 MAD day). Ignore touts outside quoting 200–400 MAD.",
          "nightSurchargeNote": "+50% surcharge after 20:00 (165–225 MAD).",
          "nightSurchargePercent": 50,
          "nightMin": 165,
          "nightMax": 225,
          "fairPriceThresholdMad": 205
        },
        "durationMinutes": {
          "min": 18,
          "max": 28
        },
        "distanceKm": 6.8,
        "comfort": 4,
        "availability": "always",
        "maxPassengers": 3,
        "luggageFit": "cabin",
        "recommendedForGroups": false,
        "info": "Direct official airport taxi to Semlalia. Direct boulevard access.",
        "pickupPoint": "Official Airport Taxi Desk (Arrivals Hall, RAK)",
        "dropoffPoint": "Av. Abdelkrim El Khattabi / Faculté des Sciences",
        "guideSteps": [
          {
            "stepNumber": 1,
            "title": "Use the Official Prepaid Desk Inside Arrivals",
            "description": "State your neighborhood and get your fixed-price ticket before walking outside to the official taxi line.",
            "landmarkOrStop": "RAK Arrivals Taxi Counter"
          },
          {
            "stepNumber": 2,
            "title": "Confirm the Drop-off Point",
            "description": "Show the driver card for Semlalia (Av. Abdelkrim El Khattabi / Faculté des Sciences). Direct boulevard access.",
            "landmarkOrStop": "Av. Abdelkrim El Khattabi / Faculté des Sciences"
          }
        ],
        "advices": [
          {
            "id": "rak-semlalia-tout-warning",
            "type": "scam-alert",
            "title": "Skip Unofficial Touts Outside",
            "message": "Outside drivers frequently quote 275+ MAD for a ride that costs 110–150 MAD at the official desk."
          }
        ]
      },
      {
        "id": "rak-semlalia-private-transfer",
        "mode": "private-transfer",
        "label": "Pre-Booked Private Airport Transfer",
        "recommended": false,
        "tag": "With Luggage",
        "price": {
          "currency": "MAD",
          "min": 170,
          "max": 230,
          "unit": "per-car",
          "meterExpected": false,
          "priceNote": "Fixed price day or night including flight tracking and driver waiting inside Arrivals with a name sign.",
          "nightSurchargePercent": 0,
          "nightMin": 170,
          "nightMax": 230
        },
        "durationMinutes": {
          "min": 18,
          "max": 28
        },
        "distanceKm": 6.8,
        "comfort": 5,
        "availability": "book-ahead",
        "maxPassengers": 6,
        "luggageFit": "large-suitcases",
        "recommendedForGroups": true,
        "info": "Stress-free fixed-rate sedan or minivan pickup inside Arrivals—ideal for late-night landings, families, or 4+ travelers with large suitcases.",
        "pickupPoint": "RAK Arrivals Hall (name sign meet-and-greet)",
        "dropoffPoint": "Av. Abdelkrim El Khattabi / Faculté des Sciences",
        "bookingLabel": "Book private transfer"
      },
      {
        "id": "rak-semlalia-bus19",
        "mode": "shuttle",
        "label": "Airport Shuttle Bus Line 19",
        "tag": "Cheapest",
        "price": {
          "currency": "MAD",
          "fixed": 30,
          "unit": "per-person",
          "priceNote": "30 MAD cash on Line 19 to Guéliz (Place 16 Novembre), then a 12–15 min walk or short petit taxi (10–15 MAD) northwest.",
          "nightSurchargeNote": "No reliable late-night service after ~23:30.",
          "nightSurchargePercent": 0
        },
        "durationMinutes": {
          "min": 28,
          "max": 48
        },
        "distanceKm": 7.8,
        "comfort": 3,
        "availability": "frequent",
        "maxPassengers": 40,
        "luggageFit": "cabin",
        "recommendedForGroups": false,
        "operatorsOrApps": [
          "Line 19 Airport Shuttle (Cash only)"
        ],
        "pickupPoint": "Marked Line 19 Bus Stop (walk straight past the RAK taxi rank)",
        "dropoffPoint": "Av. Abdelkrim El Khattabi / Faculté des Sciences"
      }
    ],
    "taxiFareCheck": {
      "dayFairMinMad": 110,
      "dayFairMaxMad": 150,
      "nightFairMinMad": 165,
      "nightFairMaxMad": 225,
      "overchargeDayMad": 205,
      "overchargeNightMad": 275,
      "officialFixedMad": 130,
      "note": "Use the official taxi desk inside Arrivals Hall. Drivers outside the terminal often try to charge double."
    },
    "driverCard": {
      "destinationFrench": "Quartier Semlalia (Faculté des Sciences)",
      "destinationArabic": "حي السملالية (كلية العلوم)",
      "destinationPhonetic": "Semlalia",
      "nearestGateFrench": "Av. Abdelkrim El Khattabi",
      "nearestGateArabic": "شارع عبد الكريم الخطابي",
      "meterPhraseFrench": "Tarif officiel guichet aéroport s’il vous plaît",
      "meterPhraseArabic": "بالتعريفة الرسمية ديال المطار عافاك"
    },
    "privateTransferRecommendedWhen": "Late-night arrivals (after 20:00), 4+ passengers, families, or large suitcases.",
    "categoryNotes": {
      "stays": "Modern apartments and mid-range hotels with easy taxi curb access.",
      "eats": "Student-friendly cafés and local grills along Avenue Abdelkrim El Khattabi.",
      "things-to-do": "Residential and university district rather than historic sights.",
      "shops": "Everyday shops, pharmacies, and supermarkets along the main boulevard."
    }
  },
  {
    "id": "marrakech:menara-airport->victor-hugo",
    "cityId": "marrakech",
    "fromNeighborhood": "Menara Airport (RAK)",
    "toNeighborhood": "Victor Hugo",
    "bidirectional": true,
    "isHubRoute": true,
    "hubType": "airport",
    "estimatedDistanceKm": 7.4,
    "summary": "About 7.4 km between Marrakech Menara Airport (RAK) and Victor Hugo (18–30 min by car). Official fixed-desk airport taxis run 115–160 MAD by day (+50% after 20:00), and pre-booked private transfers start around 175–240 MAD.",
    "options": [
      {
        "id": "rak-victor-hugo-official-taxi",
        "mode": "petit-taxi",
        "label": "Official Airport Taxi (Regulated Desk)",
        "recommended": true,
        "tag": "Best Overall",
        "price": {
          "currency": "MAD",
          "min": 115,
          "max": 160,
          "unit": "per-ride",
          "meterExpected": false,
          "priceNote": "Pay at the official fixed-rate desk inside Arrivals (115–160 MAD day). Ignore touts outside quoting 200–400 MAD.",
          "nightSurchargeNote": "+50% surcharge after 20:00 (175–240 MAD).",
          "nightSurchargePercent": 50,
          "nightMin": 175,
          "nightMax": 240,
          "fairPriceThresholdMad": 215
        },
        "durationMinutes": {
          "min": 18,
          "max": 30
        },
        "distanceKm": 7.4,
        "comfort": 4,
        "availability": "always",
        "maxPassengers": 3,
        "luggageFit": "cabin",
        "recommendedForGroups": false,
        "info": "Direct official airport taxi to Victor Hugo. Direct car access.",
        "pickupPoint": "Official Airport Taxi Desk (Arrivals Hall, RAK)",
        "dropoffPoint": "Lycée Victor Hugo / Route de Targa",
        "guideSteps": [
          {
            "stepNumber": 1,
            "title": "Use the Official Prepaid Desk Inside Arrivals",
            "description": "State your neighborhood and get your fixed-price ticket before walking outside to the official taxi line.",
            "landmarkOrStop": "RAK Arrivals Taxi Counter"
          },
          {
            "stepNumber": 2,
            "title": "Confirm the Drop-off Point",
            "description": "Show the driver card for Victor Hugo (Lycée Victor Hugo / Route de Targa). Direct car access.",
            "landmarkOrStop": "Lycée Victor Hugo / Route de Targa"
          }
        ],
        "advices": [
          {
            "id": "rak-victor-hugo-tout-warning",
            "type": "scam-alert",
            "title": "Skip Unofficial Touts Outside",
            "message": "Outside drivers frequently quote 290+ MAD for a ride that costs 115–160 MAD at the official desk."
          }
        ]
      },
      {
        "id": "rak-victor-hugo-private-transfer",
        "mode": "private-transfer",
        "label": "Pre-Booked Private Airport Transfer",
        "recommended": false,
        "tag": "With Luggage",
        "price": {
          "currency": "MAD",
          "min": 175,
          "max": 240,
          "unit": "per-car",
          "meterExpected": false,
          "priceNote": "Fixed price day or night including flight tracking and driver waiting inside Arrivals with a name sign.",
          "nightSurchargePercent": 0,
          "nightMin": 175,
          "nightMax": 240
        },
        "durationMinutes": {
          "min": 18,
          "max": 30
        },
        "distanceKm": 7.4,
        "comfort": 5,
        "availability": "book-ahead",
        "maxPassengers": 6,
        "luggageFit": "large-suitcases",
        "recommendedForGroups": true,
        "info": "Stress-free fixed-rate sedan or minivan pickup inside Arrivals—ideal for late-night landings, families, or 4+ travelers with large suitcases.",
        "pickupPoint": "RAK Arrivals Hall (name sign meet-and-greet)",
        "dropoffPoint": "Lycée Victor Hugo / Route de Targa",
        "bookingLabel": "Book private transfer"
      },
      {
        "id": "rak-victor-hugo-bus19",
        "mode": "shuttle",
        "label": "Airport Shuttle Bus Line 19",
        "tag": "Cheapest",
        "price": {
          "currency": "MAD",
          "fixed": 30,
          "unit": "per-person",
          "priceNote": "30 MAD cash on Line 19 to Gare ONCF or Guéliz, then a 10–15 MAD petit taxi west along Route de Targa.",
          "nightSurchargeNote": "No reliable late-night service after ~23:30.",
          "nightSurchargePercent": 0
        },
        "durationMinutes": {
          "min": 28,
          "max": 50
        },
        "distanceKm": 8.4,
        "comfort": 3,
        "availability": "frequent",
        "maxPassengers": 40,
        "luggageFit": "cabin",
        "recommendedForGroups": false,
        "operatorsOrApps": [
          "Line 19 Airport Shuttle (Cash only)"
        ],
        "pickupPoint": "Marked Line 19 Bus Stop (walk straight past the RAK taxi rank)",
        "dropoffPoint": "Lycée Victor Hugo / Route de Targa"
      }
    ],
    "taxiFareCheck": {
      "dayFairMinMad": 115,
      "dayFairMaxMad": 160,
      "nightFairMinMad": 175,
      "nightFairMaxMad": 240,
      "overchargeDayMad": 215,
      "overchargeNightMad": 290,
      "officialFixedMad": 138,
      "note": "Use the official taxi desk inside Arrivals Hall. Drivers outside the terminal often try to charge double."
    },
    "driverCard": {
      "destinationFrench": "Lycée Victor Hugo (Route de Targa)",
      "destinationArabic": "ثانوية فيكتور هيغو (طريق تاركة)",
      "destinationPhonetic": "Victor Hugo",
      "nearestGateFrench": "Lycée Victor Hugo / Petit Marché",
      "nearestGateArabic": "فيكتور هيغو / طريق تاركة",
      "meterPhraseFrench": "Tarif officiel guichet aéroport s’il vous plaît",
      "meterPhraseArabic": "بالتعريفة الرسمية ديال المطار عافاك"
    },
    "privateTransferRecommendedWhen": "Late-night arrivals (after 20:00), 4+ passengers, families, or large suitcases.",
    "categoryNotes": {
      "stays": "Quiet residential villas and apartments with direct car access.",
      "eats": "Relaxed French-Moroccan bakeries and cafés around Petit Marché.",
      "things-to-do": "Calm neighborhood base just west of central Guéliz.",
      "shops": "Neighborhood boutiques and daily markets."
    }
  },
  {
    "id": "marrakech:menara-airport->targa",
    "cityId": "marrakech",
    "fromNeighborhood": "Menara Airport (RAK)",
    "toNeighborhood": "Targa",
    "bidirectional": true,
    "isHubRoute": true,
    "hubType": "airport",
    "estimatedDistanceKm": 10.5,
    "summary": "About 10.5 km between Marrakech Menara Airport (RAK) and Targa (22–36 min by car). Official fixed-desk airport taxis run 145–210 MAD by day (+50% after 20:00), and pre-booked private transfers start around 200–290 MAD.",
    "options": [
      {
        "id": "rak-targa-official-taxi",
        "mode": "petit-taxi",
        "label": "Official Airport Taxi (Regulated Desk)",
        "recommended": true,
        "tag": "Best Overall",
        "price": {
          "currency": "MAD",
          "min": 145,
          "max": 210,
          "unit": "per-ride",
          "meterExpected": false,
          "priceNote": "Pay at the official fixed-rate desk inside Arrivals (145–210 MAD day). Ignore touts outside quoting 200–400 MAD.",
          "nightSurchargeNote": "+50% surcharge after 20:00 (215–315 MAD).",
          "nightSurchargePercent": 50,
          "nightMin": 215,
          "nightMax": 315,
          "fairPriceThresholdMad": 270
        },
        "durationMinutes": {
          "min": 22,
          "max": 36
        },
        "distanceKm": 10.5,
        "comfort": 4,
        "availability": "always",
        "maxPassengers": 3,
        "luggageFit": "cabin",
        "recommendedForGroups": false,
        "info": "Direct official airport taxi to Targa. Direct car access.",
        "pickupPoint": "Official Airport Taxi Desk (Arrivals Hall, RAK)",
        "dropoffPoint": "Carrefour Targa / Route de Targa Villa Gate",
        "guideSteps": [
          {
            "stepNumber": 1,
            "title": "Use the Official Prepaid Desk Inside Arrivals",
            "description": "State your neighborhood and get your fixed-price ticket before walking outside to the official taxi line.",
            "landmarkOrStop": "RAK Arrivals Taxi Counter"
          },
          {
            "stepNumber": 2,
            "title": "Confirm the Drop-off Point",
            "description": "Show the driver card for Targa (Carrefour Targa / Route de Targa Villa Gate). Direct car access.",
            "landmarkOrStop": "Carrefour Targa / Route de Targa Villa Gate"
          }
        ],
        "advices": [
          {
            "id": "rak-targa-tout-warning",
            "type": "scam-alert",
            "title": "Skip Unofficial Touts Outside",
            "message": "Outside drivers frequently quote 380+ MAD for a ride that costs 145–210 MAD at the official desk."
          }
        ]
      },
      {
        "id": "rak-targa-private-transfer",
        "mode": "private-transfer",
        "label": "Pre-Booked Private Airport Transfer",
        "recommended": false,
        "tag": "With Luggage",
        "price": {
          "currency": "MAD",
          "min": 200,
          "max": 290,
          "unit": "per-car",
          "meterExpected": false,
          "priceNote": "Fixed price day or night including flight tracking and driver waiting inside Arrivals with a name sign.",
          "nightSurchargePercent": 0,
          "nightMin": 200,
          "nightMax": 290
        },
        "durationMinutes": {
          "min": 22,
          "max": 36
        },
        "distanceKm": 10.5,
        "comfort": 5,
        "availability": "book-ahead",
        "maxPassengers": 6,
        "luggageFit": "large-suitcases",
        "recommendedForGroups": true,
        "info": "Stress-free fixed-rate sedan or minivan pickup inside Arrivals—ideal for late-night landings, families, or 4+ travelers with large suitcases.",
        "pickupPoint": "RAK Arrivals Hall (name sign meet-and-greet)",
        "dropoffPoint": "Carrefour Targa / Route de Targa Villa Gate",
        "bookingLabel": "Book private transfer"
      }
    ],
    "taxiFareCheck": {
      "dayFairMinMad": 145,
      "dayFairMaxMad": 210,
      "nightFairMinMad": 215,
      "nightFairMaxMad": 315,
      "overchargeDayMad": 270,
      "overchargeNightMad": 380,
      "officialFixedMad": 178,
      "note": "Use the official taxi desk inside Arrivals Hall. Drivers outside the terminal often try to charge double."
    },
    "driverCard": {
      "destinationFrench": "Quartier Targa (Route de Targa)",
      "destinationArabic": "حي تاركة (طريق تاركة)",
      "destinationPhonetic": "Targa",
      "nearestGateFrench": "Carrefour Targa",
      "nearestGateArabic": "مدار تاركة",
      "meterPhraseFrench": "Tarif officiel guichet aéroport s’il vous plaît",
      "meterPhraseArabic": "بالتعريفة الرسمية ديال المطار عافاك"
    },
    "privateTransferRecommendedWhen": "Late-night arrivals (after 20:00), 4+ passengers, families, or large suitcases.",
    "categoryNotes": {
      "stays": "Sprawling villa district—pin your exact residence entrance for ride apps and drivers.",
      "eats": "Suburban cafés and family restaurants along Route de Targa.",
      "things-to-do": "Mostly residential; allow 20–30 min to reach the Medina.",
      "shops": "Carrefour Targa and local strip markets serve daily needs."
    }
  },
  {
    "id": "marrakech:menara-airport->sidi-youssef-ben-ali",
    "cityId": "marrakech",
    "fromNeighborhood": "Menara Airport (RAK)",
    "toNeighborhood": "Sidi Youssef Ben Ali",
    "bidirectional": true,
    "isHubRoute": true,
    "hubType": "airport",
    "estimatedDistanceKm": 7.9,
    "summary": "About 7.9 km between Marrakech Menara Airport (RAK) and Sidi Youssef Ben Ali (20–34 min by car). Official fixed-desk airport taxis run 125–175 MAD by day (+50% after 20:00), and pre-booked private transfers start around 185–260 MAD.",
    "options": [
      {
        "id": "rak-sidi-youssef-ben-ali-official-taxi",
        "mode": "petit-taxi",
        "label": "Official Airport Taxi (Regulated Desk)",
        "recommended": true,
        "tag": "Best Overall",
        "price": {
          "currency": "MAD",
          "min": 125,
          "max": 175,
          "unit": "per-ride",
          "meterExpected": false,
          "priceNote": "Pay at the official fixed-rate desk inside Arrivals (125–175 MAD day). Ignore touts outside quoting 200–400 MAD.",
          "nightSurchargeNote": "+50% surcharge after 20:00 (185–260 MAD).",
          "nightSurchargePercent": 50,
          "nightMin": 185,
          "nightMax": 260,
          "fairPriceThresholdMad": 235
        },
        "durationMinutes": {
          "min": 20,
          "max": 34
        },
        "distanceKm": 7.9,
        "comfort": 4,
        "availability": "always",
        "maxPassengers": 3,
        "luggageFit": "cabin",
        "recommendedForGroups": false,
        "info": "Direct official airport taxi to Sidi Youssef Ben Ali. Direct main-road car access.",
        "pickupPoint": "Official Airport Taxi Desk (Arrivals Hall, RAK)",
        "dropoffPoint": "Bab Aghmat / Avenue Al Moussalla (SYBA)",
        "guideSteps": [
          {
            "stepNumber": 1,
            "title": "Use the Official Prepaid Desk Inside Arrivals",
            "description": "State your neighborhood and get your fixed-price ticket before walking outside to the official taxi line.",
            "landmarkOrStop": "RAK Arrivals Taxi Counter"
          },
          {
            "stepNumber": 2,
            "title": "Confirm the Drop-off Point",
            "description": "Show the driver card for Sidi Youssef Ben Ali (Bab Aghmat / Avenue Al Moussalla (SYBA)). Direct main-road car access.",
            "landmarkOrStop": "Bab Aghmat / Avenue Al Moussalla (SYBA)"
          }
        ],
        "advices": [
          {
            "id": "rak-sidi-youssef-ben-ali-tout-warning",
            "type": "scam-alert",
            "title": "Skip Unofficial Touts Outside",
            "message": "Outside drivers frequently quote 320+ MAD for a ride that costs 125–175 MAD at the official desk."
          }
        ]
      },
      {
        "id": "rak-sidi-youssef-ben-ali-private-transfer",
        "mode": "private-transfer",
        "label": "Pre-Booked Private Airport Transfer",
        "recommended": false,
        "tag": "With Luggage",
        "price": {
          "currency": "MAD",
          "min": 185,
          "max": 260,
          "unit": "per-car",
          "meterExpected": false,
          "priceNote": "Fixed price day or night including flight tracking and driver waiting inside Arrivals with a name sign.",
          "nightSurchargePercent": 0,
          "nightMin": 185,
          "nightMax": 260
        },
        "durationMinutes": {
          "min": 20,
          "max": 34
        },
        "distanceKm": 7.9,
        "comfort": 5,
        "availability": "book-ahead",
        "maxPassengers": 6,
        "luggageFit": "large-suitcases",
        "recommendedForGroups": true,
        "info": "Stress-free fixed-rate sedan or minivan pickup inside Arrivals—ideal for late-night landings, families, or 4+ travelers with large suitcases.",
        "pickupPoint": "RAK Arrivals Hall (name sign meet-and-greet)",
        "dropoffPoint": "Bab Aghmat / Avenue Al Moussalla (SYBA)",
        "bookingLabel": "Book private transfer"
      },
      {
        "id": "rak-sidi-youssef-ben-ali-bus19",
        "mode": "shuttle",
        "label": "Airport Shuttle Bus Line 19",
        "tag": "Cheapest",
        "price": {
          "currency": "MAD",
          "fixed": 30,
          "unit": "per-person",
          "priceNote": "30 MAD cash on Line 19 to Koutoubia / Jemaa el-Fna, then a short taxi or city bus east past Bab Aghmat.",
          "nightSurchargeNote": "No reliable late-night service after ~23:30.",
          "nightSurchargePercent": 0
        },
        "durationMinutes": {
          "min": 30,
          "max": 54
        },
        "distanceKm": 8.9,
        "comfort": 3,
        "availability": "frequent",
        "maxPassengers": 40,
        "luggageFit": "cabin",
        "recommendedForGroups": false,
        "operatorsOrApps": [
          "Line 19 Airport Shuttle (Cash only)"
        ],
        "pickupPoint": "Marked Line 19 Bus Stop (walk straight past the RAK taxi rank)",
        "dropoffPoint": "Bab Aghmat / Avenue Al Moussalla (SYBA)"
      }
    ],
    "taxiFareCheck": {
      "dayFairMinMad": 125,
      "dayFairMaxMad": 175,
      "nightFairMinMad": 185,
      "nightFairMaxMad": 260,
      "overchargeDayMad": 235,
      "overchargeNightMad": 320,
      "officialFixedMad": 150,
      "note": "Use the official taxi desk inside Arrivals Hall. Drivers outside the terminal often try to charge double."
    },
    "driverCard": {
      "destinationFrench": "Sidi Youssef Ben Ali (SYBA)",
      "destinationArabic": "سيدي يوسف بن علي",
      "destinationPhonetic": "Sidi Youssef Ben Ali",
      "nearestGateFrench": "Bab Aghmat / Av. Al Moussalla",
      "nearestGateArabic": "باب أغمات / شارع المصلى",
      "meterPhraseFrench": "Tarif officiel guichet aéroport s’il vous plaît",
      "meterPhraseArabic": "بالتعريفة الرسمية ديال المطار عافاك"
    },
    "privateTransferRecommendedWhen": "Late-night arrivals (after 20:00), 4+ passengers, families, or large suitcases.",
    "categoryNotes": {
      "stays": "Budget local apartments and guesthouses just outside the southeast ramparts.",
      "eats": "Very affordable local snacks and neighborhood cafés.",
      "things-to-do": "Non-touristy local quarter bordering Bab Aghmat.",
      "shops": "Busy local SYBA market and everyday shops."
    }
  },
  {
    "id": "marrakech:menara-airport->bab-aylen",
    "cityId": "marrakech",
    "fromNeighborhood": "Menara Airport (RAK)",
    "toNeighborhood": "Bab Aylen",
    "bidirectional": true,
    "isHubRoute": true,
    "hubType": "airport",
    "estimatedDistanceKm": 7.8,
    "summary": "About 7.8 km between Marrakech Menara Airport (RAK) and Bab Aylen (20–35 min by car). Official fixed-desk airport taxis run 125–175 MAD by day (+50% after 20:00), and pre-booked private transfers start around 185–260 MAD.",
    "options": [
      {
        "id": "rak-bab-aylen-official-taxi",
        "mode": "petit-taxi",
        "label": "Official Airport Taxi (Regulated Desk)",
        "recommended": true,
        "tag": "Best Overall",
        "price": {
          "currency": "MAD",
          "min": 125,
          "max": 175,
          "unit": "per-ride",
          "meterExpected": false,
          "priceNote": "Pay at the official fixed-rate desk inside Arrivals (125–175 MAD day). Ignore touts outside quoting 200–400 MAD.",
          "nightSurchargeNote": "+50% surcharge after 20:00 (185–260 MAD).",
          "nightSurchargePercent": 50,
          "nightMin": 185,
          "nightMax": 260,
          "fairPriceThresholdMad": 235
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
        "info": "Direct official airport taxi to Bab Aylen. 2–6 min walk into eastern Medina riads.",
        "pickupPoint": "Official Airport Taxi Desk (Arrivals Hall, RAK)",
        "dropoffPoint": "Bab Aylan Gate / Triq Bab Aylan",
        "guideSteps": [
          {
            "stepNumber": 1,
            "title": "Use the Official Prepaid Desk Inside Arrivals",
            "description": "State your neighborhood and get your fixed-price ticket before walking outside to the official taxi line.",
            "landmarkOrStop": "RAK Arrivals Taxi Counter"
          },
          {
            "stepNumber": 2,
            "title": "Confirm the Drop-off Point",
            "description": "Show the driver card for Bab Aylen (Bab Aylan Gate / Triq Bab Aylan). 2–6 min walk into eastern Medina riads.",
            "landmarkOrStop": "Bab Aylan Gate / Triq Bab Aylan"
          }
        ],
        "advices": [
          {
            "id": "rak-bab-aylen-tout-warning",
            "type": "scam-alert",
            "title": "Skip Unofficial Touts Outside",
            "message": "Outside drivers frequently quote 320+ MAD for a ride that costs 125–175 MAD at the official desk."
          }
        ]
      },
      {
        "id": "rak-bab-aylen-private-transfer",
        "mode": "private-transfer",
        "label": "Pre-Booked Private Airport Transfer",
        "recommended": false,
        "tag": "With Luggage",
        "price": {
          "currency": "MAD",
          "min": 185,
          "max": 260,
          "unit": "per-car",
          "meterExpected": false,
          "priceNote": "Fixed price day or night including flight tracking and driver waiting inside Arrivals with a name sign.",
          "nightSurchargePercent": 0,
          "nightMin": 185,
          "nightMax": 260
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
        "info": "Stress-free fixed-rate sedan or minivan pickup inside Arrivals—ideal for late-night landings, families, or 4+ travelers with large suitcases.",
        "pickupPoint": "RAK Arrivals Hall (name sign meet-and-greet)",
        "dropoffPoint": "Bab Aylan Gate / Triq Bab Aylan",
        "bookingLabel": "Book private transfer"
      },
      {
        "id": "rak-bab-aylen-bus19",
        "mode": "shuttle",
        "label": "Airport Shuttle Bus Line 19",
        "tag": "Cheapest",
        "price": {
          "currency": "MAD",
          "fixed": 30,
          "unit": "per-person",
          "priceNote": "30 MAD cash on Line 19 to Koutoubia / Jemaa el-Fna, then a 15–20 MAD petit taxi around the ramparts to Bab Aylan Gate.",
          "nightSurchargeNote": "No reliable late-night service after ~23:30.",
          "nightSurchargePercent": 0
        },
        "durationMinutes": {
          "min": 30,
          "max": 55
        },
        "distanceKm": 8.8,
        "comfort": 3,
        "availability": "frequent",
        "maxPassengers": 40,
        "luggageFit": "cabin",
        "recommendedForGroups": false,
        "operatorsOrApps": [
          "Line 19 Airport Shuttle (Cash only)"
        ],
        "pickupPoint": "Marked Line 19 Bus Stop (walk straight past the RAK taxi rank)",
        "dropoffPoint": "Bab Aylan Gate / Triq Bab Aylan"
      }
    ],
    "taxiFareCheck": {
      "dayFairMinMad": 125,
      "dayFairMaxMad": 175,
      "nightFairMinMad": 185,
      "nightFairMaxMad": 260,
      "overchargeDayMad": 235,
      "overchargeNightMad": 320,
      "officialFixedMad": 150,
      "note": "Use the official taxi desk inside Arrivals Hall. Drivers outside the terminal often try to charge double."
    },
    "driverCard": {
      "destinationFrench": "Bab Aylan (porte est de la Médina)",
      "destinationArabic": "باب أيلان",
      "destinationPhonetic": "Bab Aylan",
      "nearestGateFrench": "Porte Bab Aylan / Triq Bab Aylan",
      "nearestGateArabic": "باب أيلان / طريق باب أيلان",
      "meterPhraseFrench": "Tarif officiel guichet aéroport s’il vous plaît",
      "meterPhraseArabic": "بالتعريفة الرسمية ديال المطار عافاك"
    },
    "privateTransferRecommendedWhen": "Late-night arrivals (after 20:00), 4+ passengers, families, or large suitcases.",
    "categoryNotes": {
      "stays": "Direct rampart drop-off at Bab Aylan Gate—confirm riad porter if staying deep in eastern derbs.",
      "eats": "Simple local restaurants near the eastern ramparts.",
      "things-to-do": "Close to Marrakech’s historic tanneries (Bab Debbagh).",
      "shops": "Local workshops and neighborhood grocers."
    }
  },
  {
    "id": "marrakech:menara-airport->daoudiate",
    "cityId": "marrakech",
    "fromNeighborhood": "Menara Airport (RAK)",
    "toNeighborhood": "Daoudiate",
    "bidirectional": true,
    "isHubRoute": true,
    "hubType": "airport",
    "estimatedDistanceKm": 8.6,
    "summary": "About 8.6 km between Marrakech Menara Airport (RAK) and Daoudiate (20–34 min by car). Official fixed-desk airport taxis run 130–180 MAD by day (+50% after 20:00), and pre-booked private transfers start around 185–255 MAD.",
    "options": [
      {
        "id": "rak-daoudiate-official-taxi",
        "mode": "petit-taxi",
        "label": "Official Airport Taxi (Regulated Desk)",
        "recommended": true,
        "tag": "Best Overall",
        "price": {
          "currency": "MAD",
          "min": 130,
          "max": 180,
          "unit": "per-ride",
          "meterExpected": false,
          "priceNote": "Pay at the official fixed-rate desk inside Arrivals (130–180 MAD day). Ignore touts outside quoting 200–400 MAD.",
          "nightSurchargeNote": "+50% surcharge after 20:00 (195–270 MAD).",
          "nightSurchargePercent": 50,
          "nightMin": 195,
          "nightMax": 270,
          "fairPriceThresholdMad": 240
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
        "info": "Direct official airport taxi to Daoudiate. Direct car access.",
        "pickupPoint": "Official Airport Taxi Desk (Arrivals Hall, RAK)",
        "dropoffPoint": "Av. Allal El Fassi / Takadoum / Daoudiate",
        "guideSteps": [
          {
            "stepNumber": 1,
            "title": "Use the Official Prepaid Desk Inside Arrivals",
            "description": "State your neighborhood and get your fixed-price ticket before walking outside to the official taxi line.",
            "landmarkOrStop": "RAK Arrivals Taxi Counter"
          },
          {
            "stepNumber": 2,
            "title": "Confirm the Drop-off Point",
            "description": "Show the driver card for Daoudiate (Av. Allal El Fassi / Takadoum / Daoudiate). Direct car access.",
            "landmarkOrStop": "Av. Allal El Fassi / Takadoum / Daoudiate"
          }
        ],
        "advices": [
          {
            "id": "rak-daoudiate-tout-warning",
            "type": "scam-alert",
            "title": "Skip Unofficial Touts Outside",
            "message": "Outside drivers frequently quote 330+ MAD for a ride that costs 130–180 MAD at the official desk."
          }
        ]
      },
      {
        "id": "rak-daoudiate-private-transfer",
        "mode": "private-transfer",
        "label": "Pre-Booked Private Airport Transfer",
        "recommended": false,
        "tag": "With Luggage",
        "price": {
          "currency": "MAD",
          "min": 185,
          "max": 255,
          "unit": "per-car",
          "meterExpected": false,
          "priceNote": "Fixed price day or night including flight tracking and driver waiting inside Arrivals with a name sign.",
          "nightSurchargePercent": 0,
          "nightMin": 185,
          "nightMax": 255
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
        "info": "Stress-free fixed-rate sedan or minivan pickup inside Arrivals—ideal for late-night landings, families, or 4+ travelers with large suitcases.",
        "pickupPoint": "RAK Arrivals Hall (name sign meet-and-greet)",
        "dropoffPoint": "Av. Allal El Fassi / Takadoum / Daoudiate",
        "bookingLabel": "Book private transfer"
      },
      {
        "id": "rak-daoudiate-bus19",
        "mode": "shuttle",
        "label": "Airport Shuttle Bus Line 19",
        "tag": "Cheapest",
        "price": {
          "currency": "MAD",
          "fixed": 30,
          "unit": "per-person",
          "priceNote": "30 MAD cash on Line 19 to Guéliz (Place 16 Novembre), then a 15–22 MAD petit taxi northeast along Av. Allal El Fassi.",
          "nightSurchargeNote": "No reliable late-night service after ~23:30.",
          "nightSurchargePercent": 0
        },
        "durationMinutes": {
          "min": 30,
          "max": 54
        },
        "distanceKm": 9.6,
        "comfort": 3,
        "availability": "frequent",
        "maxPassengers": 40,
        "luggageFit": "cabin",
        "recommendedForGroups": false,
        "operatorsOrApps": [
          "Line 19 Airport Shuttle (Cash only)"
        ],
        "pickupPoint": "Marked Line 19 Bus Stop (walk straight past the RAK taxi rank)",
        "dropoffPoint": "Av. Allal El Fassi / Takadoum / Daoudiate"
      }
    ],
    "taxiFareCheck": {
      "dayFairMinMad": 130,
      "dayFairMaxMad": 180,
      "nightFairMinMad": 195,
      "nightFairMaxMad": 270,
      "overchargeDayMad": 240,
      "overchargeNightMad": 330,
      "officialFixedMad": 155,
      "note": "Use the official taxi desk inside Arrivals Hall. Drivers outside the terminal often try to charge double."
    },
    "driverCard": {
      "destinationFrench": "Daoudiate (Avenue Allal El Fassi)",
      "destinationArabic": "الداوديات (شارع علال الفاسي)",
      "destinationPhonetic": "Daoudiate",
      "nearestGateFrench": "Av. Allal El Fassi / Takadoum",
      "nearestGateArabic": "شارع علال الفاسي",
      "meterPhraseFrench": "Tarif officiel guichet aéroport s’il vous plaît",
      "meterPhraseArabic": "بالتعريفة الرسمية ديال المطار عافاك"
    },
    "privateTransferRecommendedWhen": "Late-night arrivals (after 20:00), 4+ passengers, families, or large suitcases.",
    "categoryNotes": {
      "stays": "Wide boulevards allow easy direct drop-off at residential apartments.",
      "eats": "Lively local cafés and affordable Moroccan grills.",
      "things-to-do": "Local neighborhood north of Guéliz and the northern ramparts.",
      "shops": "Local markets and Av. Allal El Fassi commercial strip."
    }
  },
  {
    "id": "marrakech:menara-airport->mabrouka",
    "cityId": "marrakech",
    "fromNeighborhood": "Menara Airport (RAK)",
    "toNeighborhood": "Mabrouka",
    "bidirectional": true,
    "isHubRoute": true,
    "hubType": "airport",
    "estimatedDistanceKm": 9.8,
    "summary": "About 9.8 km between Marrakech Menara Airport (RAK) and Mabrouka (22–36 min by car). Official fixed-desk airport taxis run 140–195 MAD by day (+50% after 20:00), and pre-booked private transfers start around 195–270 MAD.",
    "options": [
      {
        "id": "rak-mabrouka-official-taxi",
        "mode": "petit-taxi",
        "label": "Official Airport Taxi (Regulated Desk)",
        "recommended": true,
        "tag": "Best Overall",
        "price": {
          "currency": "MAD",
          "min": 140,
          "max": 195,
          "unit": "per-ride",
          "meterExpected": false,
          "priceNote": "Pay at the official fixed-rate desk inside Arrivals (140–195 MAD day). Ignore touts outside quoting 200–400 MAD.",
          "nightSurchargeNote": "+50% surcharge after 20:00 (210–290 MAD).",
          "nightSurchargePercent": 50,
          "nightMin": 210,
          "nightMax": 290,
          "fairPriceThresholdMad": 260
        },
        "durationMinutes": {
          "min": 22,
          "max": 36
        },
        "distanceKm": 9.8,
        "comfort": 4,
        "availability": "always",
        "maxPassengers": 3,
        "luggageFit": "cabin",
        "recommendedForGroups": false,
        "info": "Direct official airport taxi to Mabrouka. Direct boulevard access.",
        "pickupPoint": "Official Airport Taxi Desk (Arrivals Hall, RAK)",
        "dropoffPoint": "Route de Safi / Hay Mabrouka",
        "guideSteps": [
          {
            "stepNumber": 1,
            "title": "Use the Official Prepaid Desk Inside Arrivals",
            "description": "State your neighborhood and get your fixed-price ticket before walking outside to the official taxi line.",
            "landmarkOrStop": "RAK Arrivals Taxi Counter"
          },
          {
            "stepNumber": 2,
            "title": "Confirm the Drop-off Point",
            "description": "Show the driver card for Mabrouka (Route de Safi / Hay Mabrouka). Direct boulevard access.",
            "landmarkOrStop": "Route de Safi / Hay Mabrouka"
          }
        ],
        "advices": [
          {
            "id": "rak-mabrouka-tout-warning",
            "type": "scam-alert",
            "title": "Skip Unofficial Touts Outside",
            "message": "Outside drivers frequently quote 355+ MAD for a ride that costs 140–195 MAD at the official desk."
          }
        ]
      },
      {
        "id": "rak-mabrouka-private-transfer",
        "mode": "private-transfer",
        "label": "Pre-Booked Private Airport Transfer",
        "recommended": false,
        "tag": "With Luggage",
        "price": {
          "currency": "MAD",
          "min": 195,
          "max": 270,
          "unit": "per-car",
          "meterExpected": false,
          "priceNote": "Fixed price day or night including flight tracking and driver waiting inside Arrivals with a name sign.",
          "nightSurchargePercent": 0,
          "nightMin": 195,
          "nightMax": 270
        },
        "durationMinutes": {
          "min": 22,
          "max": 36
        },
        "distanceKm": 9.8,
        "comfort": 5,
        "availability": "book-ahead",
        "maxPassengers": 6,
        "luggageFit": "large-suitcases",
        "recommendedForGroups": true,
        "info": "Stress-free fixed-rate sedan or minivan pickup inside Arrivals—ideal for late-night landings, families, or 4+ travelers with large suitcases.",
        "pickupPoint": "RAK Arrivals Hall (name sign meet-and-greet)",
        "dropoffPoint": "Route de Safi / Hay Mabrouka",
        "bookingLabel": "Book private transfer"
      }
    ],
    "taxiFareCheck": {
      "dayFairMinMad": 140,
      "dayFairMaxMad": 195,
      "nightFairMinMad": 210,
      "nightFairMaxMad": 290,
      "overchargeDayMad": 260,
      "overchargeNightMad": 355,
      "officialFixedMad": 168,
      "note": "Use the official taxi desk inside Arrivals Hall. Drivers outside the terminal often try to charge double."
    },
    "driverCard": {
      "destinationFrench": "Hay Mabrouka (Route de Safi)",
      "destinationArabic": "حي مبروكة (طريق آسفي)",
      "destinationPhonetic": "Hay Mabrouka",
      "nearestGateFrench": "Route de Safi / Sidi Ghanem",
      "nearestGateArabic": "طريق آسفي",
      "meterPhraseFrench": "Tarif officiel guichet aéroport s’il vous plaît",
      "meterPhraseArabic": "بالتعريفة الرسمية ديال المطار عافاك"
    },
    "privateTransferRecommendedWhen": "Late-night arrivals (after 20:00), 4+ passengers, families, or large suitcases.",
    "categoryNotes": {
      "stays": "Do NOT confuse Hay Mabrouka (Route de Safi) with Riad Mabrouka inside the Medina.",
      "eats": "Casual neighborhood eateries near Sidi Ghanem.",
      "things-to-do": "Close to the Sidi Ghanem design & artisan showroom district.",
      "shops": "Great base for visiting Sidi Ghanem decor workshops."
    }
  },
  {
    "id": "marrakech:menara-airport->massira-1-3",
    "cityId": "marrakech",
    "fromNeighborhood": "Menara Airport (RAK)",
    "toNeighborhood": "Massira (1-3)",
    "bidirectional": true,
    "isHubRoute": true,
    "hubType": "airport",
    "estimatedDistanceKm": 6.4,
    "summary": "About 6.4 km between Marrakech Menara Airport (RAK) and Massira (1-3) (14–24 min by car). Official fixed-desk airport taxis run 100–145 MAD by day (+50% after 20:00), and pre-booked private transfers start around 165–225 MAD.",
    "options": [
      {
        "id": "rak-massira-1-3-official-taxi",
        "mode": "petit-taxi",
        "label": "Official Airport Taxi (Regulated Desk)",
        "recommended": true,
        "tag": "Best Overall",
        "price": {
          "currency": "MAD",
          "min": 100,
          "max": 145,
          "unit": "per-ride",
          "meterExpected": false,
          "priceNote": "Pay at the official fixed-rate desk inside Arrivals (100–145 MAD day). Ignore touts outside quoting 200–400 MAD.",
          "nightSurchargeNote": "+50% surcharge after 20:00 (150–215 MAD).",
          "nightSurchargePercent": 50,
          "nightMin": 150,
          "nightMax": 215,
          "fairPriceThresholdMad": 195
        },
        "durationMinutes": {
          "min": 14,
          "max": 24
        },
        "distanceKm": 6.4,
        "comfort": 4,
        "availability": "always",
        "maxPassengers": 3,
        "luggageFit": "cabin",
        "recommendedForGroups": false,
        "info": "Direct official airport taxi to Massira (1-3). Direct boulevard access.",
        "pickupPoint": "Official Airport Taxi Desk (Arrivals Hall, RAK)",
        "dropoffPoint": "Massira 1 / Massira 3 / Doha Roundabout",
        "guideSteps": [
          {
            "stepNumber": 1,
            "title": "Use the Official Prepaid Desk Inside Arrivals",
            "description": "State your neighborhood and get your fixed-price ticket before walking outside to the official taxi line.",
            "landmarkOrStop": "RAK Arrivals Taxi Counter"
          },
          {
            "stepNumber": 2,
            "title": "Confirm the Drop-off Point",
            "description": "Show the driver card for Massira (1-3) (Massira 1 / Massira 3 / Doha Roundabout). Direct boulevard access.",
            "landmarkOrStop": "Massira 1 / Massira 3 / Doha Roundabout"
          }
        ],
        "advices": [
          {
            "id": "rak-massira-1-3-tout-warning",
            "type": "scam-alert",
            "title": "Skip Unofficial Touts Outside",
            "message": "Outside drivers frequently quote 265+ MAD for a ride that costs 100–145 MAD at the official desk."
          }
        ]
      },
      {
        "id": "rak-massira-1-3-private-transfer",
        "mode": "private-transfer",
        "label": "Pre-Booked Private Airport Transfer",
        "recommended": false,
        "tag": "With Luggage",
        "price": {
          "currency": "MAD",
          "min": 165,
          "max": 225,
          "unit": "per-car",
          "meterExpected": false,
          "priceNote": "Fixed price day or night including flight tracking and driver waiting inside Arrivals with a name sign.",
          "nightSurchargePercent": 0,
          "nightMin": 165,
          "nightMax": 225
        },
        "durationMinutes": {
          "min": 14,
          "max": 24
        },
        "distanceKm": 6.4,
        "comfort": 5,
        "availability": "book-ahead",
        "maxPassengers": 6,
        "luggageFit": "large-suitcases",
        "recommendedForGroups": true,
        "info": "Stress-free fixed-rate sedan or minivan pickup inside Arrivals—ideal for late-night landings, families, or 4+ travelers with large suitcases.",
        "pickupPoint": "RAK Arrivals Hall (name sign meet-and-greet)",
        "dropoffPoint": "Massira 1 / Massira 3 / Doha Roundabout",
        "bookingLabel": "Book private transfer"
      }
    ],
    "taxiFareCheck": {
      "dayFairMinMad": 100,
      "dayFairMaxMad": 145,
      "nightFairMinMad": 150,
      "nightFairMaxMad": 215,
      "overchargeDayMad": 195,
      "overchargeNightMad": 265,
      "officialFixedMad": 123,
      "note": "Use the official taxi desk inside Arrivals Hall. Drivers outside the terminal often try to charge double."
    },
    "driverCard": {
      "destinationFrench": "Hay Massira (1–3)",
      "destinationArabic": "حي المسيرة",
      "destinationPhonetic": "El-Massira",
      "nearestGateFrench": "Massira 1 / Doha Roundabout",
      "nearestGateArabic": "المسيرة 1 / مدارة الضحى",
      "meterPhraseFrench": "Tarif officiel guichet aéroport s’il vous plaît",
      "meterPhraseArabic": "بالتعريفة الرسمية ديال المطار عافاك"
    },
    "privateTransferRecommendedWhen": "Late-night arrivals (after 20:00), 4+ passengers, families, or large suitcases.",
    "categoryNotes": {
      "stays": "Name your exact sector (Massira 1, 2, or 3) so the driver takes the fastest boulevard.",
      "eats": "Popular local evening food market around Massira 1 square.",
      "things-to-do": "Massira 3 connects toward the Al Azzouzia intercity bus hub.",
      "shops": "Close to Marjane Route d’Essaouira and local markets."
    }
  },
  {
    "id": "marrakech:menara-airport->hay-hassani",
    "cityId": "marrakech",
    "fromNeighborhood": "Menara Airport (RAK)",
    "toNeighborhood": "Hay Hassani",
    "bidirectional": true,
    "isHubRoute": true,
    "hubType": "airport",
    "estimatedDistanceKm": 5.9,
    "summary": "About 5.9 km between Marrakech Menara Airport (RAK) and Hay Hassani (14–24 min by car). Official fixed-desk airport taxis run 100–140 MAD by day (+50% after 20:00), and pre-booked private transfers start around 160–220 MAD.",
    "options": [
      {
        "id": "rak-hay-hassani-official-taxi",
        "mode": "petit-taxi",
        "label": "Official Airport Taxi (Regulated Desk)",
        "recommended": true,
        "tag": "Best Overall",
        "price": {
          "currency": "MAD",
          "min": 100,
          "max": 140,
          "unit": "per-ride",
          "meterExpected": false,
          "priceNote": "Pay at the official fixed-rate desk inside Arrivals (100–140 MAD day). Ignore touts outside quoting 200–400 MAD.",
          "nightSurchargeNote": "+50% surcharge after 20:00 (150–210 MAD).",
          "nightSurchargePercent": 50,
          "nightMin": 150,
          "nightMax": 210,
          "fairPriceThresholdMad": 190
        },
        "durationMinutes": {
          "min": 14,
          "max": 24
        },
        "distanceKm": 5.9,
        "comfort": 4,
        "availability": "always",
        "maxPassengers": 3,
        "luggageFit": "cabin",
        "recommendedForGroups": false,
        "info": "Direct official airport taxi to Hay Hassani. Direct boulevard access.",
        "pickupPoint": "Official Airport Taxi Desk (Arrivals Hall, RAK)",
        "dropoffPoint": "Pharmacie Hay Hassani / Avenue d’Essaouira",
        "guideSteps": [
          {
            "stepNumber": 1,
            "title": "Use the Official Prepaid Desk Inside Arrivals",
            "description": "State your neighborhood and get your fixed-price ticket before walking outside to the official taxi line.",
            "landmarkOrStop": "RAK Arrivals Taxi Counter"
          },
          {
            "stepNumber": 2,
            "title": "Confirm the Drop-off Point",
            "description": "Show the driver card for Hay Hassani (Pharmacie Hay Hassani / Avenue d’Essaouira). Direct boulevard access.",
            "landmarkOrStop": "Pharmacie Hay Hassani / Avenue d’Essaouira"
          }
        ],
        "advices": [
          {
            "id": "rak-hay-hassani-tout-warning",
            "type": "scam-alert",
            "title": "Skip Unofficial Touts Outside",
            "message": "Outside drivers frequently quote 260+ MAD for a ride that costs 100–140 MAD at the official desk."
          }
        ]
      },
      {
        "id": "rak-hay-hassani-private-transfer",
        "mode": "private-transfer",
        "label": "Pre-Booked Private Airport Transfer",
        "recommended": false,
        "tag": "With Luggage",
        "price": {
          "currency": "MAD",
          "min": 160,
          "max": 220,
          "unit": "per-car",
          "meterExpected": false,
          "priceNote": "Fixed price day or night including flight tracking and driver waiting inside Arrivals with a name sign.",
          "nightSurchargePercent": 0,
          "nightMin": 160,
          "nightMax": 220
        },
        "durationMinutes": {
          "min": 14,
          "max": 24
        },
        "distanceKm": 5.9,
        "comfort": 5,
        "availability": "book-ahead",
        "maxPassengers": 6,
        "luggageFit": "large-suitcases",
        "recommendedForGroups": true,
        "info": "Stress-free fixed-rate sedan or minivan pickup inside Arrivals—ideal for late-night landings, families, or 4+ travelers with large suitcases.",
        "pickupPoint": "RAK Arrivals Hall (name sign meet-and-greet)",
        "dropoffPoint": "Pharmacie Hay Hassani / Avenue d’Essaouira",
        "bookingLabel": "Book private transfer"
      }
    ],
    "taxiFareCheck": {
      "dayFairMinMad": 100,
      "dayFairMaxMad": 140,
      "nightFairMinMad": 150,
      "nightFairMaxMad": 210,
      "overchargeDayMad": 190,
      "overchargeNightMad": 260,
      "officialFixedMad": 120,
      "note": "Use the official taxi desk inside Arrivals Hall. Drivers outside the terminal often try to charge double."
    },
    "driverCard": {
      "destinationFrench": "Hay Hassani (Marrakech)",
      "destinationArabic": "الحي الحسني (مراكش)",
      "destinationPhonetic": "Hay Hassani",
      "nearestGateFrench": "Pharmacie Hay Hassani",
      "nearestGateArabic": "صيدلية الحي الحسني",
      "meterPhraseFrench": "Tarif officiel guichet aéroport s’il vous plaît",
      "meterPhraseArabic": "بالتعريفة الرسمية ديال المطار عافاك"
    },
    "privateTransferRecommendedWhen": "Late-night arrivals (after 20:00), 4+ passengers, families, or large suitcases.",
    "categoryNotes": {
      "stays": "Residential district west of the station with smooth door-to-door car access.",
      "eats": "Affordable Moroccan bakeries and neighborhood cafés.",
      "things-to-do": "Residential quarter around the Hay Hassani Cultural Complex.",
      "shops": "Local daily produce markets and small neighborhood stores."
    }
  },
  {
    "id": "marrakech:menara-airport->mhamid",
    "cityId": "marrakech",
    "fromNeighborhood": "Menara Airport (RAK)",
    "toNeighborhood": "M’hamid",
    "bidirectional": true,
    "isHubRoute": true,
    "hubType": "airport",
    "estimatedDistanceKm": 3.2,
    "summary": "About 3.2 km between Marrakech Menara Airport (RAK) and M’hamid (8–15 min by car). Official fixed-desk airport taxis run 80–115 MAD by day (+50% after 20:00), and pre-booked private transfers start around 140–195 MAD.",
    "options": [
      {
        "id": "rak-mhamid-official-taxi",
        "mode": "petit-taxi",
        "label": "Official Airport Taxi (Regulated Desk)",
        "recommended": true,
        "tag": "Best Overall",
        "price": {
          "currency": "MAD",
          "min": 80,
          "max": 115,
          "unit": "per-ride",
          "meterExpected": false,
          "priceNote": "Pay at the official fixed-rate desk inside Arrivals (80–115 MAD day). Ignore touts outside quoting 200–400 MAD.",
          "nightSurchargeNote": "+50% surcharge after 20:00 (120–175 MAD).",
          "nightSurchargePercent": 50,
          "nightMin": 120,
          "nightMax": 175,
          "fairPriceThresholdMad": 160
        },
        "durationMinutes": {
          "min": 8,
          "max": 15
        },
        "distanceKm": 3.2,
        "comfort": 4,
        "availability": "always",
        "maxPassengers": 3,
        "luggageFit": "cabin",
        "recommendedForGroups": false,
        "info": "Direct official airport taxi to M’hamid. Direct wide-road access.",
        "pickupPoint": "Official Airport Taxi Desk (Arrivals Hall, RAK)",
        "dropoffPoint": "Qouas / M’hamid 3 / Berradi 2",
        "guideSteps": [
          {
            "stepNumber": 1,
            "title": "Use the Official Prepaid Desk Inside Arrivals",
            "description": "State your neighborhood and get your fixed-price ticket before walking outside to the official taxi line.",
            "landmarkOrStop": "RAK Arrivals Taxi Counter"
          },
          {
            "stepNumber": 2,
            "title": "Confirm the Drop-off Point",
            "description": "Show the driver card for M’hamid (Qouas / M’hamid 3 / Berradi 2). Direct wide-road access.",
            "landmarkOrStop": "Qouas / M’hamid 3 / Berradi 2"
          }
        ],
        "advices": [
          {
            "id": "rak-mhamid-tout-warning",
            "type": "scam-alert",
            "title": "Skip Unofficial Touts Outside",
            "message": "Outside drivers frequently quote 220+ MAD for a ride that costs 80–115 MAD at the official desk."
          }
        ]
      },
      {
        "id": "rak-mhamid-private-transfer",
        "mode": "private-transfer",
        "label": "Pre-Booked Private Airport Transfer",
        "recommended": false,
        "tag": "With Luggage",
        "price": {
          "currency": "MAD",
          "min": 140,
          "max": 195,
          "unit": "per-car",
          "meterExpected": false,
          "priceNote": "Fixed price day or night including flight tracking and driver waiting inside Arrivals with a name sign.",
          "nightSurchargePercent": 0,
          "nightMin": 140,
          "nightMax": 195
        },
        "durationMinutes": {
          "min": 8,
          "max": 15
        },
        "distanceKm": 3.2,
        "comfort": 5,
        "availability": "book-ahead",
        "maxPassengers": 6,
        "luggageFit": "large-suitcases",
        "recommendedForGroups": true,
        "info": "Stress-free fixed-rate sedan or minivan pickup inside Arrivals—ideal for late-night landings, families, or 4+ travelers with large suitcases.",
        "pickupPoint": "RAK Arrivals Hall (name sign meet-and-greet)",
        "dropoffPoint": "Qouas / M’hamid 3 / Berradi 2",
        "bookingLabel": "Book private transfer"
      },
      {
        "id": "rak-mhamid-bus11",
        "mode": "city-bus",
        "label": "City Bus Line 11 (Main Road)",
        "tag": "Cheapest",
        "price": {
          "currency": "MAD",
          "min": 4,
          "max": 5,
          "unit": "per-person",
          "priceNote": "Line 19 does NOT serve M’hamid. Walk out to the main airport road for city Bus Line 11 (4–5 MAD cash) heading southwest into M’hamid."
        },
        "durationMinutes": {
          "min": 15,
          "max": 28
        },
        "distanceKm": 3.7,
        "comfort": 2,
        "availability": "daytime-only",
        "maxPassengers": 40,
        "luggageFit": "hand-bag",
        "recommendedForGroups": false,
        "operatorsOrApps": [
          "Marrakech Hafila / City Bus"
        ],
        "pickupPoint": "Main Airport Avenue outside terminal gate",
        "dropoffPoint": "Qouas / M’hamid 3 / Berradi 2"
      }
    ],
    "taxiFareCheck": {
      "dayFairMinMad": 80,
      "dayFairMaxMad": 115,
      "nightFairMinMad": 120,
      "nightFairMaxMad": 175,
      "overchargeDayMad": 160,
      "overchargeNightMad": 220,
      "officialFixedMad": 98,
      "note": "Use the official taxi desk inside Arrivals Hall. Drivers outside the terminal often try to charge double."
    },
    "driverCard": {
      "destinationFrench": "Quartier M’hamid",
      "destinationArabic": "حي المحاميد",
      "destinationPhonetic": "El-Mhamid",
      "nearestGateFrench": "Qouas / M’hamid 3 / M’hamid 9",
      "nearestGateArabic": "القواس / المحاميد 3",
      "meterPhraseFrench": "Tarif officiel guichet aéroport s’il vous plaît",
      "meterPhraseArabic": "بالتعريفة الرسمية ديال المطار عافاك"
    },
    "privateTransferRecommendedWhen": "Late-night arrivals (after 20:00), 4+ passengers, families, or large suitcases.",
    "categoryNotes": {
      "stays": "Very close to Menara Airport—specify M’hamid sector (Qouas, 3, or 9 / Berradi 2).",
      "eats": "Lively everyday cafés and grill shops along main M’hamid avenues.",
      "things-to-do": "Urban residential district (do not confuse with desert village M’hamid El Ghizlane).",
      "shops": "Busy local markets and discount stores along the avenue."
    }
  },
  {
    "id": "marrakech:menara-airport->socoma",
    "cityId": "marrakech",
    "fromNeighborhood": "Menara Airport (RAK)",
    "toNeighborhood": "Socoma",
    "bidirectional": true,
    "isHubRoute": true,
    "hubType": "airport",
    "estimatedDistanceKm": 7.2,
    "summary": "About 7.2 km between Marrakech Menara Airport (RAK) and Socoma (16–26 min by car). Official fixed-desk airport taxis run 110–155 MAD by day (+50% after 20:00), and pre-booked private transfers start around 170–235 MAD.",
    "options": [
      {
        "id": "rak-socoma-official-taxi",
        "mode": "petit-taxi",
        "label": "Official Airport Taxi (Regulated Desk)",
        "recommended": true,
        "tag": "Best Overall",
        "price": {
          "currency": "MAD",
          "min": 110,
          "max": 155,
          "unit": "per-ride",
          "meterExpected": false,
          "priceNote": "Pay at the official fixed-rate desk inside Arrivals (110–155 MAD day). Ignore touts outside quoting 200–400 MAD.",
          "nightSurchargeNote": "+50% surcharge after 20:00 (165–230 MAD).",
          "nightSurchargePercent": 50,
          "nightMin": 165,
          "nightMax": 230,
          "fairPriceThresholdMad": 210
        },
        "durationMinutes": {
          "min": 16,
          "max": 26
        },
        "distanceKm": 7.2,
        "comfort": 4,
        "availability": "always",
        "maxPassengers": 3,
        "luggageFit": "cabin",
        "recommendedForGroups": false,
        "info": "Direct official airport taxi to Socoma. Direct boulevard access.",
        "pickupPoint": "Official Airport Taxi Desk (Arrivals Hall, RAK)",
        "dropoffPoint": "Mosquée Socoma / Socoma Terminus",
        "guideSteps": [
          {
            "stepNumber": 1,
            "title": "Use the Official Prepaid Desk Inside Arrivals",
            "description": "State your neighborhood and get your fixed-price ticket before walking outside to the official taxi line.",
            "landmarkOrStop": "RAK Arrivals Taxi Counter"
          },
          {
            "stepNumber": 2,
            "title": "Confirm the Drop-off Point",
            "description": "Show the driver card for Socoma (Mosquée Socoma / Socoma Terminus). Direct boulevard access.",
            "landmarkOrStop": "Mosquée Socoma / Socoma Terminus"
          }
        ],
        "advices": [
          {
            "id": "rak-socoma-tout-warning",
            "type": "scam-alert",
            "title": "Skip Unofficial Touts Outside",
            "message": "Outside drivers frequently quote 285+ MAD for a ride that costs 110–155 MAD at the official desk."
          }
        ]
      },
      {
        "id": "rak-socoma-private-transfer",
        "mode": "private-transfer",
        "label": "Pre-Booked Private Airport Transfer",
        "recommended": false,
        "tag": "With Luggage",
        "price": {
          "currency": "MAD",
          "min": 170,
          "max": 235,
          "unit": "per-car",
          "meterExpected": false,
          "priceNote": "Fixed price day or night including flight tracking and driver waiting inside Arrivals with a name sign.",
          "nightSurchargePercent": 0,
          "nightMin": 170,
          "nightMax": 235
        },
        "durationMinutes": {
          "min": 16,
          "max": 26
        },
        "distanceKm": 7.2,
        "comfort": 5,
        "availability": "book-ahead",
        "maxPassengers": 6,
        "luggageFit": "large-suitcases",
        "recommendedForGroups": true,
        "info": "Stress-free fixed-rate sedan or minivan pickup inside Arrivals—ideal for late-night landings, families, or 4+ travelers with large suitcases.",
        "pickupPoint": "RAK Arrivals Hall (name sign meet-and-greet)",
        "dropoffPoint": "Mosquée Socoma / Socoma Terminus",
        "bookingLabel": "Book private transfer"
      }
    ],
    "taxiFareCheck": {
      "dayFairMinMad": 110,
      "dayFairMaxMad": 155,
      "nightFairMinMad": 165,
      "nightFairMaxMad": 230,
      "overchargeDayMad": 210,
      "overchargeNightMad": 285,
      "officialFixedMad": 133,
      "note": "Use the official taxi desk inside Arrivals Hall. Drivers outside the terminal often try to charge double."
    },
    "driverCard": {
      "destinationFrench": "Quartier Socoma",
      "destinationArabic": "حي صوكوما",
      "destinationPhonetic": "Socoma",
      "nearestGateFrench": "Mosquée Socoma",
      "nearestGateArabic": "مسجد صوكوما",
      "meterPhraseFrench": "Tarif officiel guichet aéroport s’il vous plaît",
      "meterPhraseArabic": "بالتعريفة الرسمية ديال المطار عافاك"
    },
    "privateTransferRecommendedWhen": "Late-night arrivals (after 20:00), 4+ passengers, families, or large suitcases.",
    "categoryNotes": {
      "stays": "Modern western apartments with direct taxi access—pin your exact residence.",
      "eats": "Quiet local cafés and neighborhood bakeries.",
      "things-to-do": "Residential outer district on Marrakech’s western edge.",
      "shops": "Local markets serve day-to-day essentials."
    }
  },
  {
    "id": "marrakech:menara-airport->iziki",
    "cityId": "marrakech",
    "fromNeighborhood": "Menara Airport (RAK)",
    "toNeighborhood": "Iziki",
    "bidirectional": true,
    "isHubRoute": true,
    "hubType": "airport",
    "estimatedDistanceKm": 6.8,
    "summary": "About 6.8 km between Marrakech Menara Airport (RAK) and Iziki (15–25 min by car). Official fixed-desk airport taxis run 105–150 MAD by day (+50% after 20:00), and pre-booked private transfers start around 165–230 MAD.",
    "options": [
      {
        "id": "rak-iziki-official-taxi",
        "mode": "petit-taxi",
        "label": "Official Airport Taxi (Regulated Desk)",
        "recommended": true,
        "tag": "Best Overall",
        "price": {
          "currency": "MAD",
          "min": 105,
          "max": 150,
          "unit": "per-ride",
          "meterExpected": false,
          "priceNote": "Pay at the official fixed-rate desk inside Arrivals (105–150 MAD day). Ignore touts outside quoting 200–400 MAD.",
          "nightSurchargeNote": "+50% surcharge after 20:00 (160–225 MAD).",
          "nightSurchargePercent": 50,
          "nightMin": 160,
          "nightMax": 225,
          "fairPriceThresholdMad": 205
        },
        "durationMinutes": {
          "min": 15,
          "max": 25
        },
        "distanceKm": 6.8,
        "comfort": 4,
        "availability": "always",
        "maxPassengers": 3,
        "luggageFit": "cabin",
        "recommendedForGroups": false,
        "info": "Direct official airport taxi to Iziki. Direct boulevard access.",
        "pickupPoint": "Official Airport Taxi Desk (Arrivals Hall, RAK)",
        "dropoffPoint": "Iziki 1 / Ferran Trab",
        "guideSteps": [
          {
            "stepNumber": 1,
            "title": "Use the Official Prepaid Desk Inside Arrivals",
            "description": "State your neighborhood and get your fixed-price ticket before walking outside to the official taxi line.",
            "landmarkOrStop": "RAK Arrivals Taxi Counter"
          },
          {
            "stepNumber": 2,
            "title": "Confirm the Drop-off Point",
            "description": "Show the driver card for Iziki (Iziki 1 / Ferran Trab). Direct boulevard access.",
            "landmarkOrStop": "Iziki 1 / Ferran Trab"
          }
        ],
        "advices": [
          {
            "id": "rak-iziki-tout-warning",
            "type": "scam-alert",
            "title": "Skip Unofficial Touts Outside",
            "message": "Outside drivers frequently quote 275+ MAD for a ride that costs 105–150 MAD at the official desk."
          }
        ]
      },
      {
        "id": "rak-iziki-private-transfer",
        "mode": "private-transfer",
        "label": "Pre-Booked Private Airport Transfer",
        "recommended": false,
        "tag": "With Luggage",
        "price": {
          "currency": "MAD",
          "min": 165,
          "max": 230,
          "unit": "per-car",
          "meterExpected": false,
          "priceNote": "Fixed price day or night including flight tracking and driver waiting inside Arrivals with a name sign.",
          "nightSurchargePercent": 0,
          "nightMin": 165,
          "nightMax": 230
        },
        "durationMinutes": {
          "min": 15,
          "max": 25
        },
        "distanceKm": 6.8,
        "comfort": 5,
        "availability": "book-ahead",
        "maxPassengers": 6,
        "luggageFit": "large-suitcases",
        "recommendedForGroups": true,
        "info": "Stress-free fixed-rate sedan or minivan pickup inside Arrivals—ideal for late-night landings, families, or 4+ travelers with large suitcases.",
        "pickupPoint": "RAK Arrivals Hall (name sign meet-and-greet)",
        "dropoffPoint": "Iziki 1 / Ferran Trab",
        "bookingLabel": "Book private transfer"
      }
    ],
    "taxiFareCheck": {
      "dayFairMinMad": 105,
      "dayFairMaxMad": 150,
      "nightFairMinMad": 160,
      "nightFairMaxMad": 225,
      "overchargeDayMad": 205,
      "overchargeNightMad": 275,
      "officialFixedMad": 128,
      "note": "Use the official taxi desk inside Arrivals Hall. Drivers outside the terminal often try to charge double."
    },
    "driverCard": {
      "destinationFrench": "Quartier Iziki",
      "destinationArabic": "حي إيزيكي",
      "destinationPhonetic": "Iziki",
      "nearestGateFrench": "Iziki 1 / Ferran Trab",
      "nearestGateArabic": "إيزيكي 1",
      "meterPhraseFrench": "Tarif officiel guichet aéroport s’il vous plaît",
      "meterPhraseArabic": "بالتعريفة الرسمية ديال المطار عافاك"
    },
    "privateTransferRecommendedWhen": "Late-night arrivals (after 20:00), 4+ passengers, families, or large suitcases.",
    "categoryNotes": {
      "stays": "Direct car access to residential flats west of Menara.",
      "eats": "Neighborhood snack bars and casual Moroccan cafés.",
      "things-to-do": "Quiet residential area away from tourist crowds.",
      "shops": "Local daily markets and convenience stores."
    }
  },
  {
    "id": "marrakech:menara-airport->azli",
    "cityId": "marrakech",
    "fromNeighborhood": "Menara Airport (RAK)",
    "toNeighborhood": "Azli",
    "bidirectional": true,
    "isHubRoute": true,
    "hubType": "airport",
    "estimatedDistanceKm": 6.3,
    "summary": "About 6.3 km between Marrakech Menara Airport (RAK) and Azli (14–24 min by car). Official fixed-desk airport taxis run 100–145 MAD by day (+50% after 20:00), and pre-booked private transfers start around 165–225 MAD.",
    "options": [
      {
        "id": "rak-azli-official-taxi",
        "mode": "petit-taxi",
        "label": "Official Airport Taxi (Regulated Desk)",
        "recommended": true,
        "tag": "Best Overall",
        "price": {
          "currency": "MAD",
          "min": 100,
          "max": 145,
          "unit": "per-ride",
          "meterExpected": false,
          "priceNote": "Pay at the official fixed-rate desk inside Arrivals (100–145 MAD day). Ignore touts outside quoting 200–400 MAD.",
          "nightSurchargeNote": "+50% surcharge after 20:00 (150–215 MAD).",
          "nightSurchargePercent": 50,
          "nightMin": 150,
          "nightMax": 215,
          "fairPriceThresholdMad": 195
        },
        "durationMinutes": {
          "min": 14,
          "max": 24
        },
        "distanceKm": 6.3,
        "comfort": 4,
        "availability": "always",
        "maxPassengers": 3,
        "luggageFit": "cabin",
        "recommendedForGroups": false,
        "info": "Direct official airport taxi to Azli. Direct boulevard access.",
        "pickupPoint": "Official Airport Taxi Desk (Arrivals Hall, RAK)",
        "dropoffPoint": "Souk Azli / Azli Sud",
        "guideSteps": [
          {
            "stepNumber": 1,
            "title": "Use the Official Prepaid Desk Inside Arrivals",
            "description": "State your neighborhood and get your fixed-price ticket before walking outside to the official taxi line.",
            "landmarkOrStop": "RAK Arrivals Taxi Counter"
          },
          {
            "stepNumber": 2,
            "title": "Confirm the Drop-off Point",
            "description": "Show the driver card for Azli (Souk Azli / Azli Sud). Direct boulevard access.",
            "landmarkOrStop": "Souk Azli / Azli Sud"
          }
        ],
        "advices": [
          {
            "id": "rak-azli-tout-warning",
            "type": "scam-alert",
            "title": "Skip Unofficial Touts Outside",
            "message": "Outside drivers frequently quote 265+ MAD for a ride that costs 100–145 MAD at the official desk."
          }
        ]
      },
      {
        "id": "rak-azli-private-transfer",
        "mode": "private-transfer",
        "label": "Pre-Booked Private Airport Transfer",
        "recommended": false,
        "tag": "With Luggage",
        "price": {
          "currency": "MAD",
          "min": 165,
          "max": 225,
          "unit": "per-car",
          "meterExpected": false,
          "priceNote": "Fixed price day or night including flight tracking and driver waiting inside Arrivals with a name sign.",
          "nightSurchargePercent": 0,
          "nightMin": 165,
          "nightMax": 225
        },
        "durationMinutes": {
          "min": 14,
          "max": 24
        },
        "distanceKm": 6.3,
        "comfort": 5,
        "availability": "book-ahead",
        "maxPassengers": 6,
        "luggageFit": "large-suitcases",
        "recommendedForGroups": true,
        "info": "Stress-free fixed-rate sedan or minivan pickup inside Arrivals—ideal for late-night landings, families, or 4+ travelers with large suitcases.",
        "pickupPoint": "RAK Arrivals Hall (name sign meet-and-greet)",
        "dropoffPoint": "Souk Azli / Azli Sud",
        "bookingLabel": "Book private transfer"
      }
    ],
    "taxiFareCheck": {
      "dayFairMinMad": 100,
      "dayFairMaxMad": 145,
      "nightFairMinMad": 150,
      "nightFairMaxMad": 215,
      "overchargeDayMad": 195,
      "overchargeNightMad": 265,
      "officialFixedMad": 123,
      "note": "Use the official taxi desk inside Arrivals Hall. Drivers outside the terminal often try to charge double."
    },
    "driverCard": {
      "destinationFrench": "Quartier Azli",
      "destinationArabic": "حي أزلي",
      "destinationPhonetic": "Azli",
      "nearestGateFrench": "Souk Azli / Azli Sud",
      "nearestGateArabic": "سوق أزلي",
      "meterPhraseFrench": "Tarif officiel guichet aéroport s’il vous plaît",
      "meterPhraseArabic": "بالتعريفة الرسمية ديال المطار عافاك"
    },
    "privateTransferRecommendedWhen": "Late-night arrivals (after 20:00), 4+ passengers, families, or large suitcases.",
    "categoryNotes": {
      "stays": "Spacious local apartments with direct taxi curb drop-off.",
      "eats": "Budget local street snacks and cafés near Souk Azli.",
      "things-to-do": "Everyday residential district southwest of Massira.",
      "shops": "Souk Azli offers inexpensive local produce and household goods."
    }
  },
  {
    "id": "marrakech:train-station->jemaa-el-fna",
    "cityId": "marrakech",
    "fromNeighborhood": "Marrakech Train Station (Gare ONCF)",
    "toNeighborhood": "Jemaa el-Fna",
    "bidirectional": true,
    "isHubRoute": true,
    "hubType": "train-station",
    "estimatedDistanceKm": 3.1,
    "summary": "About 3.1 km between Marrakech Train Station (Gare ONCF / Supratours) and Jemaa el-Fna. A metered petit taxi costs 20–32 MAD by day (30–48 MAD after 20:00). Always insist on the meter.",
    "options": [
      {
        "id": "gare-jemaa-el-fna-petit-taxi",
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
          "priceNote": "Metered daytime fare is 20–32 MAD. Station queue drivers often ask 50+ MAD flat—walk 2 min onto Avenue Hassan II to hail a moving cab using the meter.",
          "nightSurchargeNote": "+50% legal surcharge after 20:00 (30–48 MAD metered).",
          "nightSurchargePercent": 50,
          "nightMin": 30,
          "nightMax": 48,
          "fairPriceThresholdMad": 50
        },
        "durationMinutes": {
          "min": 10,
          "max": 18
        },
        "distanceKm": 3.1,
        "comfort": 3,
        "availability": "always",
        "maxPassengers": 3,
        "luggageFit": "cabin",
        "recommendedForGroups": false,
        "info": "Direct taxi ride between Gare ONCF de Marrakech and Jemaa el-Fna. 2–6 min walk into the square & alleys.",
        "pickupPoint": "Avenue Hassan II (2 min walk outside Gare ONCF main exit)",
        "dropoffPoint": "Arset El Bilk / Place Foucauld (beside Koutoubia)",
        "advices": [
          {
            "id": "gare-jemaa-el-fna-queue-warning",
            "type": "scam-alert",
            "title": "Avoid the Inflated Station Queue",
            "message": "Station rank drivers often refuse the meter and demand 50–75 MAD. Walk a short block onto Avenue Hassan II and ask for \"Chaal el-compteur aafak.\""
          }
        ]
      },
      {
        "id": "gare-jemaa-el-fna-ride-app",
        "mode": "ride-app",
        "label": "Uber / Roby / InDrive",
        "tag": "No Haggling",
        "price": {
          "currency": "MAD",
          "min": 30,
          "max": 52,
          "unit": "per-ride",
          "meterExpected": false,
          "priceNote": "Walk 3–5 min away from the station taxi queue before pinning pickup to avoid friction with waiting drivers.",
          "nightSurchargePercent": 25,
          "nightMin": 38,
          "nightMax": 65
        },
        "durationMinutes": {
          "min": 12,
          "max": 22
        },
        "distanceKm": 3.1,
        "comfort": 4,
        "availability": "frequent",
        "maxPassengers": 4,
        "luggageFit": "cabin",
        "recommendedForGroups": false,
        "operatorsOrApps": [
          "Uber",
          "Roby",
          "InDrive"
        ],
        "pickupPoint": "Side boulevard off Av. Hassan II (away from taxi rank)",
        "dropoffPoint": "Arset El Bilk / Place Foucauld (beside Koutoubia)"
      },
      {
        "id": "gare-jemaa-el-fna-private-transfer",
        "mode": "private-transfer",
        "label": "Pre-Booked Private Station Transfer",
        "tag": "Groups / Big Bags",
        "price": {
          "currency": "MAD",
          "min": 120,
          "max": 170,
          "unit": "per-car",
          "meterExpected": false,
          "priceNote": "Fixed price per car or minivan with driver waiting outside Gare ONCF / Supratours terminal.",
          "nightSurchargePercent": 0,
          "nightMin": 120,
          "nightMax": 170
        },
        "durationMinutes": {
          "min": 10,
          "max": 18
        },
        "distanceKm": 3.1,
        "comfort": 5,
        "availability": "book-ahead",
        "maxPassengers": 6,
        "luggageFit": "large-suitcases",
        "recommendedForGroups": true,
        "pickupPoint": "Gare ONCF de Marrakech forecourt",
        "dropoffPoint": "Arset El Bilk / Place Foucauld (beside Koutoubia)",
        "bookingLabel": "Book private transfer"
      },
      {
        "id": "gare-jemaa-el-fna-bus",
        "mode": "city-bus",
        "label": "Marrakech City Bus (Cash Only)",
        "tag": "Cheapest",
        "price": {
          "currency": "MAD",
          "fixed": 5,
          "unit": "per-person",
          "priceNote": "5 MAD cash on city buses (Lines 1, 8, 12, 16) along Av. Hassan II to Arset El Bilk / Koutoubia, or 30 MAD on Line 19 Airport Shuttle."
        },
        "durationMinutes": {
          "min": 18,
          "max": 36
        },
        "distanceKm": 3.6,
        "comfort": 2,
        "availability": "daytime-only",
        "maxPassengers": 40,
        "luggageFit": "hand-bag",
        "recommendedForGroups": false,
        "pickupPoint": "Bus stop on Avenue Hassan II beside Gare ONCF",
        "dropoffPoint": "Arset El Bilk / Place Foucauld (beside Koutoubia)"
      }
    ],
    "taxiFareCheck": {
      "dayFairMinMad": 20,
      "dayFairMaxMad": 32,
      "nightFairMinMad": 30,
      "nightFairMaxMad": 48,
      "overchargeDayMad": 50,
      "overchargeNightMad": 75,
      "note": "Walk 2 min out onto Avenue Hassan II if station queue drivers refuse to turn on the meter."
    },
    "driverCard": {
      "destinationFrench": "Place Jemaa el-Fna (côté Koutoubia)",
      "destinationArabic": "ساحة جامع الفنا (جهة الكتبية)",
      "destinationPhonetic": "Sahat Jamaa el-Fna",
      "nearestGateFrench": "Arset El Bilk / Mosquée Koutoubia",
      "nearestGateArabic": "عرصة البيلك / جامع الكتبية",
      "meterPhraseFrench": "Avec le compteur s’il vous plaît",
      "meterPhraseArabic": "شعل الكونتور عافاك أخويا"
    },
    "privateTransferRecommendedWhen": "4+ travelers, heavy suitcases, or late-night ONCF train arrivals.",
    "categoryNotes": {
      "stays": "Taxis and Line 19 stop at Koutoubia / Arset El Bilk—confirm your riad meets you there if carrying big bags.",
      "eats": "Evening arrivals can reach Jemaa el-Fna food stalls straight from the Koutoubia perimeter stop.",
      "things-to-do": "Fastest direct link into Marrakech’s main square and Koutoubia Mosque.",
      "shops": "Central souk entrances start directly off the northern side of the square."
    }
  },
  {
    "id": "marrakech:train-station->mouassine",
    "cityId": "marrakech",
    "fromNeighborhood": "Marrakech Train Station (Gare ONCF)",
    "toNeighborhood": "Mouassine",
    "bidirectional": true,
    "isHubRoute": true,
    "hubType": "train-station",
    "estimatedDistanceKm": 2.9,
    "summary": "About 2.9 km between Marrakech Train Station (Gare ONCF / Supratours) and Mouassine. A metered petit taxi costs 20–32 MAD by day (30–48 MAD after 20:00). Always insist on the meter.",
    "options": [
      {
        "id": "gare-mouassine-petit-taxi",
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
          "priceNote": "Metered daytime fare is 20–32 MAD. Station queue drivers often ask 50+ MAD flat—walk 2 min onto Avenue Hassan II to hail a moving cab using the meter.",
          "nightSurchargeNote": "+50% legal surcharge after 20:00 (30–48 MAD metered).",
          "nightSurchargePercent": 50,
          "nightMin": 30,
          "nightMax": 48,
          "fairPriceThresholdMad": 50
        },
        "durationMinutes": {
          "min": 10,
          "max": 18
        },
        "distanceKm": 2.9,
        "comfort": 3,
        "availability": "always",
        "maxPassengers": 3,
        "luggageFit": "cabin",
        "recommendedForGroups": false,
        "info": "Direct taxi ride between Gare ONCF de Marrakech and Mouassine. 5–10 min walk into pedestrian-only alleys.",
        "pickupPoint": "Avenue Hassan II (2 min walk outside Gare ONCF main exit)",
        "dropoffPoint": "Rue Dar El Bacha or Place Riad Laarous",
        "advices": [
          {
            "id": "gare-mouassine-queue-warning",
            "type": "scam-alert",
            "title": "Avoid the Inflated Station Queue",
            "message": "Station rank drivers often refuse the meter and demand 50–75 MAD. Walk a short block onto Avenue Hassan II and ask for \"Chaal el-compteur aafak.\""
          }
        ]
      },
      {
        "id": "gare-mouassine-ride-app",
        "mode": "ride-app",
        "label": "Uber / Roby / InDrive",
        "tag": "No Haggling",
        "price": {
          "currency": "MAD",
          "min": 30,
          "max": 52,
          "unit": "per-ride",
          "meterExpected": false,
          "priceNote": "Walk 3–5 min away from the station taxi queue before pinning pickup to avoid friction with waiting drivers.",
          "nightSurchargePercent": 25,
          "nightMin": 38,
          "nightMax": 65
        },
        "durationMinutes": {
          "min": 12,
          "max": 22
        },
        "distanceKm": 2.9,
        "comfort": 4,
        "availability": "frequent",
        "maxPassengers": 4,
        "luggageFit": "cabin",
        "recommendedForGroups": false,
        "operatorsOrApps": [
          "Uber",
          "Roby",
          "InDrive"
        ],
        "pickupPoint": "Side boulevard off Av. Hassan II (away from taxi rank)",
        "dropoffPoint": "Rue Dar El Bacha or Place Riad Laarous"
      },
      {
        "id": "gare-mouassine-private-transfer",
        "mode": "private-transfer",
        "label": "Pre-Booked Private Station Transfer",
        "tag": "Groups / Big Bags",
        "price": {
          "currency": "MAD",
          "min": 120,
          "max": 170,
          "unit": "per-car",
          "meterExpected": false,
          "priceNote": "Fixed price per car or minivan with driver waiting outside Gare ONCF / Supratours terminal.",
          "nightSurchargePercent": 0,
          "nightMin": 120,
          "nightMax": 170
        },
        "durationMinutes": {
          "min": 10,
          "max": 18
        },
        "distanceKm": 2.9,
        "comfort": 5,
        "availability": "book-ahead",
        "maxPassengers": 6,
        "luggageFit": "large-suitcases",
        "recommendedForGroups": true,
        "pickupPoint": "Gare ONCF de Marrakech forecourt",
        "dropoffPoint": "Rue Dar El Bacha or Place Riad Laarous",
        "bookingLabel": "Book private transfer"
      },
      {
        "id": "gare-mouassine-bus",
        "mode": "city-bus",
        "label": "Marrakech City Bus (Cash Only)",
        "tag": "Cheapest",
        "price": {
          "currency": "MAD",
          "fixed": 5,
          "unit": "per-person",
          "priceNote": "5 MAD cash on city buses via Av. Hassan II to Bab Doukkala or Koutoubia, then 7–12 min on foot into Mouassine."
        },
        "durationMinutes": {
          "min": 18,
          "max": 36
        },
        "distanceKm": 3.4,
        "comfort": 2,
        "availability": "daytime-only",
        "maxPassengers": 40,
        "luggageFit": "hand-bag",
        "recommendedForGroups": false,
        "pickupPoint": "Bus stop on Avenue Hassan II beside Gare ONCF",
        "dropoffPoint": "Rue Dar El Bacha or Place Riad Laarous"
      }
    ],
    "taxiFareCheck": {
      "dayFairMinMad": 20,
      "dayFairMaxMad": 32,
      "nightFairMinMad": 30,
      "nightFairMaxMad": 48,
      "overchargeDayMad": 50,
      "overchargeNightMad": 75,
      "note": "Walk 2 min out onto Avenue Hassan II if station queue drivers refuse to turn on the meter."
    },
    "driverCard": {
      "destinationFrench": "Quartier Mouassine (arrêt Dar El Bacha)",
      "destinationArabic": "حي المواسين (جهة دار الباشا)",
      "destinationPhonetic": "El-Mouassine",
      "nearestGateFrench": "Rue Dar El Bacha / Koutoubia",
      "nearestGateArabic": "دار الباشا / الكتبية",
      "meterPhraseFrench": "Avec le compteur s’il vous plaît",
      "meterPhraseArabic": "شعل الكونتور عافاك أخويا"
    },
    "privateTransferRecommendedWhen": "4+ travelers, heavy suitcases, or late-night ONCF train arrivals.",
    "categoryNotes": {
      "stays": "Mouassine is strictly car-free—ask your riad for a luggage porter meeting at Dar El Bacha or Koutoubia.",
      "eats": "Popular rooftop restaurants sit 5–8 min walk inside from Dar El Bacha.",
      "things-to-do": "Short walk to Mouassine Fountain, Le Jardin Secret, and central souks.",
      "shops": "Boutique alleys around Mouassine are easiest reached on foot from Dar El Bacha."
    }
  },
  {
    "id": "marrakech:train-station->mellah",
    "cityId": "marrakech",
    "fromNeighborhood": "Marrakech Train Station (Gare ONCF)",
    "toNeighborhood": "Mellah",
    "bidirectional": true,
    "isHubRoute": true,
    "hubType": "train-station",
    "estimatedDistanceKm": 4.1,
    "summary": "About 4.1 km between Marrakech Train Station (Gare ONCF / Supratours) and Mellah. A metered petit taxi costs 22–35 MAD by day (33–52 MAD after 20:00). Always insist on the meter.",
    "options": [
      {
        "id": "gare-mellah-petit-taxi",
        "mode": "petit-taxi",
        "label": "Beige Petit Taxi (Metered)",
        "recommended": true,
        "tag": "Best Overall",
        "price": {
          "currency": "MAD",
          "min": 22,
          "max": 35,
          "unit": "per-ride",
          "meterExpected": true,
          "priceNote": "Metered daytime fare is 22–35 MAD. Station queue drivers often ask 55+ MAD flat—walk 2 min onto Avenue Hassan II to hail a moving cab using the meter.",
          "nightSurchargeNote": "+50% legal surcharge after 20:00 (33–52 MAD metered).",
          "nightSurchargePercent": 50,
          "nightMin": 33,
          "nightMax": 52,
          "fairPriceThresholdMad": 55
        },
        "durationMinutes": {
          "min": 12,
          "max": 22
        },
        "distanceKm": 4.1,
        "comfort": 3,
        "availability": "always",
        "maxPassengers": 3,
        "luggageFit": "cabin",
        "recommendedForGroups": false,
        "info": "Direct taxi ride between Gare ONCF de Marrakech and Mellah. 2–6 min flat walk to inner Mellah riads.",
        "pickupPoint": "Avenue Hassan II (2 min walk outside Gare ONCF main exit)",
        "dropoffPoint": "Place des Ferblantiers or Bab Mellah",
        "advices": [
          {
            "id": "gare-mellah-queue-warning",
            "type": "scam-alert",
            "title": "Avoid the Inflated Station Queue",
            "message": "Station rank drivers often refuse the meter and demand 55–80 MAD. Walk a short block onto Avenue Hassan II and ask for \"Chaal el-compteur aafak.\""
          }
        ]
      },
      {
        "id": "gare-mellah-ride-app",
        "mode": "ride-app",
        "label": "Uber / Roby / InDrive",
        "tag": "No Haggling",
        "price": {
          "currency": "MAD",
          "min": 32,
          "max": 55,
          "unit": "per-ride",
          "meterExpected": false,
          "priceNote": "Walk 3–5 min away from the station taxi queue before pinning pickup to avoid friction with waiting drivers.",
          "nightSurchargePercent": 25,
          "nightMin": 40,
          "nightMax": 69
        },
        "durationMinutes": {
          "min": 14,
          "max": 26
        },
        "distanceKm": 4.1,
        "comfort": 4,
        "availability": "frequent",
        "maxPassengers": 4,
        "luggageFit": "cabin",
        "recommendedForGroups": false,
        "operatorsOrApps": [
          "Uber",
          "Roby",
          "InDrive"
        ],
        "pickupPoint": "Side boulevard off Av. Hassan II (away from taxi rank)",
        "dropoffPoint": "Place des Ferblantiers or Bab Mellah"
      },
      {
        "id": "gare-mellah-private-transfer",
        "mode": "private-transfer",
        "label": "Pre-Booked Private Station Transfer",
        "tag": "Groups / Big Bags",
        "price": {
          "currency": "MAD",
          "min": 130,
          "max": 180,
          "unit": "per-car",
          "meterExpected": false,
          "priceNote": "Fixed price per car or minivan with driver waiting outside Gare ONCF / Supratours terminal.",
          "nightSurchargePercent": 0,
          "nightMin": 130,
          "nightMax": 180
        },
        "durationMinutes": {
          "min": 12,
          "max": 22
        },
        "distanceKm": 4.1,
        "comfort": 5,
        "availability": "book-ahead",
        "maxPassengers": 6,
        "luggageFit": "large-suitcases",
        "recommendedForGroups": true,
        "pickupPoint": "Gare ONCF de Marrakech forecourt",
        "dropoffPoint": "Place des Ferblantiers or Bab Mellah",
        "bookingLabel": "Book private transfer"
      },
      {
        "id": "gare-mellah-bus",
        "mode": "city-bus",
        "label": "Marrakech City Bus (Cash Only)",
        "tag": "Cheapest",
        "price": {
          "currency": "MAD",
          "fixed": 5,
          "unit": "per-person",
          "priceNote": "5 MAD cash on city buses toward Koutoubia / Bab Mellah (change or walk 10–12 min from Arset El Bilk)."
        },
        "durationMinutes": {
          "min": 20,
          "max": 40
        },
        "distanceKm": 4.6,
        "comfort": 2,
        "availability": "daytime-only",
        "maxPassengers": 40,
        "luggageFit": "hand-bag",
        "recommendedForGroups": false,
        "pickupPoint": "Bus stop on Avenue Hassan II beside Gare ONCF",
        "dropoffPoint": "Place des Ferblantiers or Bab Mellah"
      }
    ],
    "taxiFareCheck": {
      "dayFairMinMad": 22,
      "dayFairMaxMad": 35,
      "nightFairMinMad": 33,
      "nightFairMaxMad": 52,
      "overchargeDayMad": 55,
      "overchargeNightMad": 80,
      "note": "Walk 2 min out onto Avenue Hassan II if station queue drivers refuse to turn on the meter."
    },
    "driverCard": {
      "destinationFrench": "Le Mellah (Place des Ferblantiers)",
      "destinationArabic": "الملاح (ساحة القزادرية / باب الملاح)",
      "destinationPhonetic": "El-Mellah",
      "nearestGateFrench": "Bab Mellah / Place des Ferblantiers",
      "nearestGateArabic": "باب الملاح / ساحة القزادرية",
      "meterPhraseFrench": "Avec le compteur s’il vous plaît",
      "meterPhraseArabic": "شعل الكونتور عافاك أخويا"
    },
    "privateTransferRecommendedWhen": "4+ travelers, heavy suitcases, or late-night ONCF train arrivals.",
    "categoryNotes": {
      "stays": "Taxis drive right up to Place des Ferblantiers, making Mellah easier with rolling suitcases than central souks.",
      "eats": "Kosher cafés and rooftop spots sit right around Place des Ferblantiers.",
      "things-to-do": "Steps from Bahia Palace, El Badi Palace, and the Spice Market.",
      "shops": "Spice stalls and jewelry shops open directly off Place des Ferblantiers."
    }
  },
  {
    "id": "marrakech:train-station->kasbah",
    "cityId": "marrakech",
    "fromNeighborhood": "Marrakech Train Station (Gare ONCF)",
    "toNeighborhood": "Kasbah",
    "bidirectional": true,
    "isHubRoute": true,
    "hubType": "train-station",
    "estimatedDistanceKm": 4,
    "summary": "About 4.0 km between Marrakech Train Station (Gare ONCF / Supratours) and Kasbah. A metered petit taxi costs 22–35 MAD by day (33–52 MAD after 20:00). Always insist on the meter.",
    "options": [
      {
        "id": "gare-kasbah-petit-taxi",
        "mode": "petit-taxi",
        "label": "Beige Petit Taxi (Metered)",
        "recommended": true,
        "tag": "Best Overall",
        "price": {
          "currency": "MAD",
          "min": 22,
          "max": 35,
          "unit": "per-ride",
          "meterExpected": true,
          "priceNote": "Metered daytime fare is 22–35 MAD. Station queue drivers often ask 55+ MAD flat—walk 2 min onto Avenue Hassan II to hail a moving cab using the meter.",
          "nightSurchargeNote": "+50% legal surcharge after 20:00 (33–52 MAD metered).",
          "nightSurchargePercent": 50,
          "nightMin": 33,
          "nightMax": 52,
          "fairPriceThresholdMad": 55
        },
        "durationMinutes": {
          "min": 12,
          "max": 22
        },
        "distanceKm": 4,
        "comfort": 3,
        "availability": "always",
        "maxPassengers": 3,
        "luggageFit": "cabin",
        "recommendedForGroups": false,
        "info": "Direct taxi ride between Gare ONCF de Marrakech and Kasbah. 2–6 min flat walk into Kasbah riads.",
        "pickupPoint": "Avenue Hassan II (2 min walk outside Gare ONCF main exit)",
        "dropoffPoint": "Bab Agnaou / Place Moulay Yazid",
        "advices": [
          {
            "id": "gare-kasbah-queue-warning",
            "type": "scam-alert",
            "title": "Avoid the Inflated Station Queue",
            "message": "Station rank drivers often refuse the meter and demand 55–80 MAD. Walk a short block onto Avenue Hassan II and ask for \"Chaal el-compteur aafak.\""
          }
        ]
      },
      {
        "id": "gare-kasbah-ride-app",
        "mode": "ride-app",
        "label": "Uber / Roby / InDrive",
        "tag": "No Haggling",
        "price": {
          "currency": "MAD",
          "min": 32,
          "max": 55,
          "unit": "per-ride",
          "meterExpected": false,
          "priceNote": "Walk 3–5 min away from the station taxi queue before pinning pickup to avoid friction with waiting drivers.",
          "nightSurchargePercent": 25,
          "nightMin": 40,
          "nightMax": 69
        },
        "durationMinutes": {
          "min": 14,
          "max": 26
        },
        "distanceKm": 4,
        "comfort": 4,
        "availability": "frequent",
        "maxPassengers": 4,
        "luggageFit": "cabin",
        "recommendedForGroups": false,
        "operatorsOrApps": [
          "Uber",
          "Roby",
          "InDrive"
        ],
        "pickupPoint": "Side boulevard off Av. Hassan II (away from taxi rank)",
        "dropoffPoint": "Bab Agnaou / Place Moulay Yazid"
      },
      {
        "id": "gare-kasbah-private-transfer",
        "mode": "private-transfer",
        "label": "Pre-Booked Private Station Transfer",
        "tag": "Groups / Big Bags",
        "price": {
          "currency": "MAD",
          "min": 130,
          "max": 180,
          "unit": "per-car",
          "meterExpected": false,
          "priceNote": "Fixed price per car or minivan with driver waiting outside Gare ONCF / Supratours terminal.",
          "nightSurchargePercent": 0,
          "nightMin": 130,
          "nightMax": 180
        },
        "durationMinutes": {
          "min": 12,
          "max": 22
        },
        "distanceKm": 4,
        "comfort": 5,
        "availability": "book-ahead",
        "maxPassengers": 6,
        "luggageFit": "large-suitcases",
        "recommendedForGroups": true,
        "pickupPoint": "Gare ONCF de Marrakech forecourt",
        "dropoffPoint": "Bab Agnaou / Place Moulay Yazid",
        "bookingLabel": "Book private transfer"
      },
      {
        "id": "gare-kasbah-bus",
        "mode": "city-bus",
        "label": "Marrakech City Bus (Cash Only)",
        "tag": "Cheapest",
        "price": {
          "currency": "MAD",
          "fixed": 5,
          "unit": "per-person",
          "priceNote": "5 MAD cash on city buses to Koutoubia / Bab er-Rob (short flat walk past Bab Agnaou)."
        },
        "durationMinutes": {
          "min": 20,
          "max": 40
        },
        "distanceKm": 4.5,
        "comfort": 2,
        "availability": "daytime-only",
        "maxPassengers": 40,
        "luggageFit": "hand-bag",
        "recommendedForGroups": false,
        "pickupPoint": "Bus stop on Avenue Hassan II beside Gare ONCF",
        "dropoffPoint": "Bab Agnaou / Place Moulay Yazid"
      }
    ],
    "taxiFareCheck": {
      "dayFairMinMad": 22,
      "dayFairMaxMad": 35,
      "nightFairMinMad": 33,
      "nightFairMaxMad": 52,
      "overchargeDayMad": 55,
      "overchargeNightMad": 80,
      "note": "Walk 2 min out onto Avenue Hassan II if station queue drivers refuse to turn on the meter."
    },
    "driverCard": {
      "destinationFrench": "La Kasbah (Bab Agnaou)",
      "destinationArabic": "القصبة (باب أكناو)",
      "destinationPhonetic": "El-Kasbah",
      "nearestGateFrench": "Bab Agnaou / Place Moulay Yazid",
      "nearestGateArabic": "باب أكناو / مولاي يزيد",
      "meterPhraseFrench": "Avec le compteur s’il vous plaît",
      "meterPhraseArabic": "شعل الكونتور عافاك أخويا"
    },
    "privateTransferRecommendedWhen": "4+ travelers, heavy suitcases, or late-night ONCF train arrivals.",
    "categoryNotes": {
      "stays": "Very convenient airport arrival—taxis drop directly at Bab Agnaou or Place Moulay Yazid.",
      "eats": "Popular rooftop dining along Rue de la Kasbah is 2–4 min from Bab Agnaou.",
      "things-to-do": "Direct access to Saadian Tombs and Royal Palace perimeter.",
      "shops": "Local bakeries and leather/craft boutiques line Rue de la Kasbah."
    }
  },
  {
    "id": "marrakech:train-station->bab-doukkala",
    "cityId": "marrakech",
    "fromNeighborhood": "Marrakech Train Station (Gare ONCF)",
    "toNeighborhood": "Bab Doukkala",
    "bidirectional": true,
    "isHubRoute": true,
    "hubType": "train-station",
    "estimatedDistanceKm": 2.3,
    "summary": "About 2.3 km between Marrakech Train Station (Gare ONCF / Supratours) and Bab Doukkala. A metered petit taxi costs 15–25 MAD by day (23–38 MAD after 20:00). Always insist on the meter.",
    "options": [
      {
        "id": "gare-bab-doukkala-petit-taxi",
        "mode": "petit-taxi",
        "label": "Beige Petit Taxi (Metered)",
        "recommended": true,
        "tag": "Best Overall",
        "price": {
          "currency": "MAD",
          "min": 15,
          "max": 25,
          "unit": "per-ride",
          "meterExpected": true,
          "priceNote": "Metered daytime fare is 15–25 MAD. Station queue drivers often ask 45+ MAD flat—walk 2 min onto Avenue Hassan II to hail a moving cab using the meter.",
          "nightSurchargeNote": "+50% legal surcharge after 20:00 (23–38 MAD metered).",
          "nightSurchargePercent": 50,
          "nightMin": 23,
          "nightMax": 38,
          "fairPriceThresholdMad": 45
        },
        "durationMinutes": {
          "min": 8,
          "max": 15
        },
        "distanceKm": 2.3,
        "comfort": 3,
        "availability": "always",
        "maxPassengers": 3,
        "luggageFit": "cabin",
        "recommendedForGroups": false,
        "info": "Direct taxi ride between Gare ONCF de Marrakech and Bab Doukkala. 2–7 min walk into northwest Medina alleys.",
        "pickupPoint": "Avenue Hassan II (2 min walk outside Gare ONCF main exit)",
        "dropoffPoint": "Place Bab Doukkala",
        "advices": [
          {
            "id": "gare-bab-doukkala-queue-warning",
            "type": "scam-alert",
            "title": "Avoid the Inflated Station Queue",
            "message": "Station rank drivers often refuse the meter and demand 45–65 MAD. Walk a short block onto Avenue Hassan II and ask for \"Chaal el-compteur aafak.\""
          }
        ]
      },
      {
        "id": "gare-bab-doukkala-ride-app",
        "mode": "ride-app",
        "label": "Uber / Roby / InDrive",
        "tag": "No Haggling",
        "price": {
          "currency": "MAD",
          "min": 25,
          "max": 45,
          "unit": "per-ride",
          "meterExpected": false,
          "priceNote": "Walk 3–5 min away from the station taxi queue before pinning pickup to avoid friction with waiting drivers.",
          "nightSurchargePercent": 25,
          "nightMin": 31,
          "nightMax": 56
        },
        "durationMinutes": {
          "min": 10,
          "max": 19
        },
        "distanceKm": 2.3,
        "comfort": 4,
        "availability": "frequent",
        "maxPassengers": 4,
        "luggageFit": "cabin",
        "recommendedForGroups": false,
        "operatorsOrApps": [
          "Uber",
          "Roby",
          "InDrive"
        ],
        "pickupPoint": "Side boulevard off Av. Hassan II (away from taxi rank)",
        "dropoffPoint": "Place Bab Doukkala"
      },
      {
        "id": "gare-bab-doukkala-private-transfer",
        "mode": "private-transfer",
        "label": "Pre-Booked Private Station Transfer",
        "tag": "Groups / Big Bags",
        "price": {
          "currency": "MAD",
          "min": 110,
          "max": 160,
          "unit": "per-car",
          "meterExpected": false,
          "priceNote": "Fixed price per car or minivan with driver waiting outside Gare ONCF / Supratours terminal.",
          "nightSurchargePercent": 0,
          "nightMin": 110,
          "nightMax": 160
        },
        "durationMinutes": {
          "min": 8,
          "max": 15
        },
        "distanceKm": 2.3,
        "comfort": 5,
        "availability": "book-ahead",
        "maxPassengers": 6,
        "luggageFit": "large-suitcases",
        "recommendedForGroups": true,
        "pickupPoint": "Gare ONCF de Marrakech forecourt",
        "dropoffPoint": "Place Bab Doukkala",
        "bookingLabel": "Book private transfer"
      },
      {
        "id": "gare-bab-doukkala-bus",
        "mode": "city-bus",
        "label": "Marrakech City Bus (Cash Only)",
        "tag": "Cheapest",
        "price": {
          "currency": "MAD",
          "fixed": 5,
          "unit": "per-person",
          "priceNote": "5 MAD cash on city buses (Lines 1, 8, 16) straight down Av. Hassan II to Bab Doukkala, or 30 MAD on Line 19."
        },
        "durationMinutes": {
          "min": 16,
          "max": 33
        },
        "distanceKm": 2.8,
        "comfort": 2,
        "availability": "daytime-only",
        "maxPassengers": 40,
        "luggageFit": "hand-bag",
        "recommendedForGroups": false,
        "pickupPoint": "Bus stop on Avenue Hassan II beside Gare ONCF",
        "dropoffPoint": "Place Bab Doukkala"
      }
    ],
    "taxiFareCheck": {
      "dayFairMinMad": 15,
      "dayFairMaxMad": 25,
      "nightFairMinMad": 23,
      "nightFairMaxMad": 38,
      "overchargeDayMad": 45,
      "overchargeNightMad": 65,
      "note": "Walk 2 min out onto Avenue Hassan II if station queue drivers refuse to turn on the meter."
    },
    "driverCard": {
      "destinationFrench": "Place Bab Doukkala",
      "destinationArabic": "ساحة باب دكالة",
      "destinationPhonetic": "Bab Doukkala",
      "nearestGateFrench": "Place Bab Doukkala",
      "nearestGateArabic": "ساحة باب دكالة",
      "meterPhraseFrench": "Avec le compteur s’il vous plaît",
      "meterPhraseArabic": "شعل الكونتور عافاك أخويا"
    },
    "privateTransferRecommendedWhen": "4+ travelers, heavy suitcases, or late-night ONCF train arrivals.",
    "categoryNotes": {
      "stays": "Best Medina gateway for Line 19 bus riders and onward CTM/coach connections.",
      "eats": "Casual Moroccan cafés line Rue Bab Doukkala just inside the gate.",
      "things-to-do": "Easy launch point for northwest Medina heritage walks.",
      "shops": "Busy local market and spice stalls stretch east from Place Bab Doukkala."
    }
  },
  {
    "id": "marrakech:train-station->riad-laarous",
    "cityId": "marrakech",
    "fromNeighborhood": "Marrakech Train Station (Gare ONCF)",
    "toNeighborhood": "Riad Laarous",
    "bidirectional": true,
    "isHubRoute": true,
    "hubType": "train-station",
    "estimatedDistanceKm": 2.8,
    "summary": "About 2.8 km between Marrakech Train Station (Gare ONCF / Supratours) and Riad Laarous. A metered petit taxi costs 20–32 MAD by day (30–48 MAD after 20:00). Always insist on the meter.",
    "options": [
      {
        "id": "gare-riad-laarous-petit-taxi",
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
          "priceNote": "Metered daytime fare is 20–32 MAD. Station queue drivers often ask 50+ MAD flat—walk 2 min onto Avenue Hassan II to hail a moving cab using the meter.",
          "nightSurchargeNote": "+50% legal surcharge after 20:00 (30–48 MAD metered).",
          "nightSurchargePercent": 50,
          "nightMin": 30,
          "nightMax": 48,
          "fairPriceThresholdMad": 50
        },
        "durationMinutes": {
          "min": 10,
          "max": 18
        },
        "distanceKm": 2.8,
        "comfort": 3,
        "availability": "always",
        "maxPassengers": 3,
        "luggageFit": "cabin",
        "recommendedForGroups": false,
        "info": "Direct taxi ride between Gare ONCF de Marrakech and Riad Laarous. 2–5 min walk into residential derbs.",
        "pickupPoint": "Avenue Hassan II (2 min walk outside Gare ONCF main exit)",
        "dropoffPoint": "Place Riad Laarous",
        "advices": [
          {
            "id": "gare-riad-laarous-queue-warning",
            "type": "scam-alert",
            "title": "Avoid the Inflated Station Queue",
            "message": "Station rank drivers often refuse the meter and demand 50–75 MAD. Walk a short block onto Avenue Hassan II and ask for \"Chaal el-compteur aafak.\""
          }
        ]
      },
      {
        "id": "gare-riad-laarous-ride-app",
        "mode": "ride-app",
        "label": "Uber / Roby / InDrive",
        "tag": "No Haggling",
        "price": {
          "currency": "MAD",
          "min": 30,
          "max": 52,
          "unit": "per-ride",
          "meterExpected": false,
          "priceNote": "Walk 3–5 min away from the station taxi queue before pinning pickup to avoid friction with waiting drivers.",
          "nightSurchargePercent": 25,
          "nightMin": 38,
          "nightMax": 65
        },
        "durationMinutes": {
          "min": 12,
          "max": 22
        },
        "distanceKm": 2.8,
        "comfort": 4,
        "availability": "frequent",
        "maxPassengers": 4,
        "luggageFit": "cabin",
        "recommendedForGroups": false,
        "operatorsOrApps": [
          "Uber",
          "Roby",
          "InDrive"
        ],
        "pickupPoint": "Side boulevard off Av. Hassan II (away from taxi rank)",
        "dropoffPoint": "Place Riad Laarous"
      },
      {
        "id": "gare-riad-laarous-private-transfer",
        "mode": "private-transfer",
        "label": "Pre-Booked Private Station Transfer",
        "tag": "Groups / Big Bags",
        "price": {
          "currency": "MAD",
          "min": 120,
          "max": 170,
          "unit": "per-car",
          "meterExpected": false,
          "priceNote": "Fixed price per car or minivan with driver waiting outside Gare ONCF / Supratours terminal.",
          "nightSurchargePercent": 0,
          "nightMin": 120,
          "nightMax": 170
        },
        "durationMinutes": {
          "min": 10,
          "max": 18
        },
        "distanceKm": 2.8,
        "comfort": 5,
        "availability": "book-ahead",
        "maxPassengers": 6,
        "luggageFit": "large-suitcases",
        "recommendedForGroups": true,
        "pickupPoint": "Gare ONCF de Marrakech forecourt",
        "dropoffPoint": "Place Riad Laarous",
        "bookingLabel": "Book private transfer"
      },
      {
        "id": "gare-riad-laarous-bus",
        "mode": "city-bus",
        "label": "Marrakech City Bus (Cash Only)",
        "tag": "Cheapest",
        "price": {
          "currency": "MAD",
          "fixed": 5,
          "unit": "per-person",
          "priceNote": "5 MAD cash on city buses to Bab Doukkala, then 10–14 min walk to Place Riad Laarous."
        },
        "durationMinutes": {
          "min": 18,
          "max": 36
        },
        "distanceKm": 3.3,
        "comfort": 2,
        "availability": "daytime-only",
        "maxPassengers": 40,
        "luggageFit": "hand-bag",
        "recommendedForGroups": false,
        "pickupPoint": "Bus stop on Avenue Hassan II beside Gare ONCF",
        "dropoffPoint": "Place Riad Laarous"
      }
    ],
    "taxiFareCheck": {
      "dayFairMinMad": 20,
      "dayFairMaxMad": 32,
      "nightFairMinMad": 30,
      "nightFairMaxMad": 48,
      "overchargeDayMad": 50,
      "overchargeNightMad": 75,
      "note": "Walk 2 min out onto Avenue Hassan II if station queue drivers refuse to turn on the meter."
    },
    "driverCard": {
      "destinationFrench": "Place Riad Laarous",
      "destinationArabic": "ساحة رياض العروس",
      "destinationPhonetic": "Riad Laarous",
      "nearestGateFrench": "Place Riad Laarous",
      "nearestGateArabic": "ساحة رياض العروس",
      "meterPhraseFrench": "Avec le compteur s’il vous plaît",
      "meterPhraseArabic": "شعل الكونتور عافاك أخويا"
    },
    "privateTransferRecommendedWhen": "4+ travelers, heavy suitcases, or late-night ONCF train arrivals.",
    "categoryNotes": {
      "stays": "Rare partial Medina access—taxis often pull right up to Place Riad Laarous.",
      "eats": "Traditional neighborhood eateries and riad dining nearby.",
      "things-to-do": "Walkable south to Ben Youssef Madrasa and Le Jardin Secret.",
      "shops": "Artisan workshops and local food stalls line the square."
    }
  },
  {
    "id": "marrakech:train-station->kaat-benahid",
    "cityId": "marrakech",
    "fromNeighborhood": "Marrakech Train Station (Gare ONCF)",
    "toNeighborhood": "Kaat Benahid",
    "bidirectional": true,
    "isHubRoute": true,
    "hubType": "train-station",
    "estimatedDistanceKm": 3.4,
    "summary": "About 3.4 km between Marrakech Train Station (Gare ONCF / Supratours) and Kaat Benahid. A metered petit taxi costs 22–35 MAD by day (33–52 MAD after 20:00). Always insist on the meter.",
    "options": [
      {
        "id": "gare-kaat-benahid-petit-taxi",
        "mode": "petit-taxi",
        "label": "Beige Petit Taxi (Metered)",
        "recommended": true,
        "tag": "Best Overall",
        "price": {
          "currency": "MAD",
          "min": 22,
          "max": 35,
          "unit": "per-ride",
          "meterExpected": true,
          "priceNote": "Metered daytime fare is 22–35 MAD. Station queue drivers often ask 55+ MAD flat—walk 2 min onto Avenue Hassan II to hail a moving cab using the meter.",
          "nightSurchargeNote": "+50% legal surcharge after 20:00 (33–52 MAD metered).",
          "nightSurchargePercent": 50,
          "nightMin": 33,
          "nightMax": 52,
          "fairPriceThresholdMad": 55
        },
        "durationMinutes": {
          "min": 12,
          "max": 22
        },
        "distanceKm": 3.4,
        "comfort": 3,
        "availability": "always",
        "maxPassengers": 3,
        "luggageFit": "cabin",
        "recommendedForGroups": false,
        "info": "Direct taxi ride between Gare ONCF de Marrakech and Kaat Benahid. 6–10 min walk into car-free core.",
        "pickupPoint": "Avenue Hassan II (2 min walk outside Gare ONCF main exit)",
        "dropoffPoint": "Rue Dar El Bacha or Bab Taghzout",
        "advices": [
          {
            "id": "gare-kaat-benahid-queue-warning",
            "type": "scam-alert",
            "title": "Avoid the Inflated Station Queue",
            "message": "Station rank drivers often refuse the meter and demand 55–80 MAD. Walk a short block onto Avenue Hassan II and ask for \"Chaal el-compteur aafak.\""
          }
        ]
      },
      {
        "id": "gare-kaat-benahid-ride-app",
        "mode": "ride-app",
        "label": "Uber / Roby / InDrive",
        "tag": "No Haggling",
        "price": {
          "currency": "MAD",
          "min": 32,
          "max": 55,
          "unit": "per-ride",
          "meterExpected": false,
          "priceNote": "Walk 3–5 min away from the station taxi queue before pinning pickup to avoid friction with waiting drivers.",
          "nightSurchargePercent": 25,
          "nightMin": 40,
          "nightMax": 69
        },
        "durationMinutes": {
          "min": 14,
          "max": 26
        },
        "distanceKm": 3.4,
        "comfort": 4,
        "availability": "frequent",
        "maxPassengers": 4,
        "luggageFit": "cabin",
        "recommendedForGroups": false,
        "operatorsOrApps": [
          "Uber",
          "Roby",
          "InDrive"
        ],
        "pickupPoint": "Side boulevard off Av. Hassan II (away from taxi rank)",
        "dropoffPoint": "Rue Dar El Bacha or Bab Taghzout"
      },
      {
        "id": "gare-kaat-benahid-private-transfer",
        "mode": "private-transfer",
        "label": "Pre-Booked Private Station Transfer",
        "tag": "Groups / Big Bags",
        "price": {
          "currency": "MAD",
          "min": 130,
          "max": 180,
          "unit": "per-car",
          "meterExpected": false,
          "priceNote": "Fixed price per car or minivan with driver waiting outside Gare ONCF / Supratours terminal.",
          "nightSurchargePercent": 0,
          "nightMin": 130,
          "nightMax": 180
        },
        "durationMinutes": {
          "min": 12,
          "max": 22
        },
        "distanceKm": 3.4,
        "comfort": 5,
        "availability": "book-ahead",
        "maxPassengers": 6,
        "luggageFit": "large-suitcases",
        "recommendedForGroups": true,
        "pickupPoint": "Gare ONCF de Marrakech forecourt",
        "dropoffPoint": "Rue Dar El Bacha or Bab Taghzout",
        "bookingLabel": "Book private transfer"
      },
      {
        "id": "gare-kaat-benahid-bus",
        "mode": "city-bus",
        "label": "Marrakech City Bus (Cash Only)",
        "tag": "Cheapest",
        "price": {
          "currency": "MAD",
          "fixed": 5,
          "unit": "per-person",
          "priceNote": "5 MAD cash to Bab Doukkala or Riad Laarous area, then a 10–15 min walk inside the northern Medina."
        },
        "durationMinutes": {
          "min": 20,
          "max": 40
        },
        "distanceKm": 3.9,
        "comfort": 2,
        "availability": "daytime-only",
        "maxPassengers": 40,
        "luggageFit": "hand-bag",
        "recommendedForGroups": false,
        "pickupPoint": "Bus stop on Avenue Hassan II beside Gare ONCF",
        "dropoffPoint": "Rue Dar El Bacha or Bab Taghzout"
      }
    ],
    "taxiFareCheck": {
      "dayFairMinMad": 22,
      "dayFairMaxMad": 35,
      "nightFairMinMad": 33,
      "nightFairMaxMad": 52,
      "overchargeDayMad": 55,
      "overchargeNightMad": 80,
      "note": "Walk 2 min out onto Avenue Hassan II if station queue drivers refuse to turn on the meter."
    },
    "driverCard": {
      "destinationFrench": "Kaat Benahid (arrêt Dar El Bacha / Bab Taghzout)",
      "destinationArabic": "قاعة بناهيض (دار الباشا / باب تغزوت)",
      "destinationPhonetic": "Kaat Benahid",
      "nearestGateFrench": "Dar El Bacha / Bab Taghzout",
      "nearestGateArabic": "دار الباشا / باب تغزوت",
      "meterPhraseFrench": "Avec le compteur s’il vous plaît",
      "meterPhraseArabic": "شعل الكونتور عافاك أخويا"
    },
    "privateTransferRecommendedWhen": "4+ travelers, heavy suitcases, or late-night ONCF train arrivals.",
    "categoryNotes": {
      "stays": "Core alleys around Ben Youssef are car-free—pre-arrange a riad porter meeting at Dar El Bacha or Bab Taghzout.",
      "eats": "Classic Medina cafés cluster near Ben Youssef and Dar El Bacha.",
      "things-to-do": "Minutes from Ben Youssef Madrasa and Marrakech Museum.",
      "shops": "Close to northern artisan leather and brass souks."
    }
  },
  {
    "id": "marrakech:train-station->gueliz",
    "cityId": "marrakech",
    "fromNeighborhood": "Marrakech Train Station (Gare ONCF)",
    "toNeighborhood": "Guéliz",
    "bidirectional": true,
    "isHubRoute": true,
    "hubType": "train-station",
    "estimatedDistanceKm": 1.4,
    "summary": "About 1.4 km between Marrakech Train Station (Gare ONCF / Supratours) and Guéliz. A metered petit taxi costs 10–20 MAD by day (15–30 MAD after 20:00). Always insist on the meter.",
    "options": [
      {
        "id": "gare-gueliz-petit-taxi",
        "mode": "petit-taxi",
        "label": "Beige Petit Taxi (Metered)",
        "recommended": true,
        "tag": "Best Overall",
        "price": {
          "currency": "MAD",
          "min": 10,
          "max": 20,
          "unit": "per-ride",
          "meterExpected": true,
          "priceNote": "Metered daytime fare is 10–20 MAD. Station queue drivers often ask 35+ MAD flat—walk 2 min onto Avenue Hassan II to hail a moving cab using the meter.",
          "nightSurchargeNote": "+50% legal surcharge after 20:00 (15–30 MAD metered).",
          "nightSurchargePercent": 50,
          "nightMin": 15,
          "nightMax": 30,
          "fairPriceThresholdMad": 35
        },
        "durationMinutes": {
          "min": 5,
          "max": 10
        },
        "distanceKm": 1.4,
        "comfort": 3,
        "availability": "always",
        "maxPassengers": 3,
        "luggageFit": "cabin",
        "recommendedForGroups": false,
        "info": "Direct taxi ride between Gare ONCF de Marrakech and Guéliz. Direct car access to door.",
        "pickupPoint": "Avenue Hassan II (2 min walk outside Gare ONCF main exit)",
        "dropoffPoint": "Direct door-to-door hotel drop-off",
        "advices": [
          {
            "id": "gare-gueliz-queue-warning",
            "type": "scam-alert",
            "title": "Avoid the Inflated Station Queue",
            "message": "Station rank drivers often refuse the meter and demand 35–50 MAD. Walk a short block onto Avenue Hassan II and ask for \"Chaal el-compteur aafak.\""
          }
        ]
      },
      {
        "id": "gare-gueliz-ride-app",
        "mode": "ride-app",
        "label": "Uber / Roby / InDrive",
        "tag": "No Haggling",
        "price": {
          "currency": "MAD",
          "min": 20,
          "max": 40,
          "unit": "per-ride",
          "meterExpected": false,
          "priceNote": "Walk 3–5 min away from the station taxi queue before pinning pickup to avoid friction with waiting drivers.",
          "nightSurchargePercent": 25,
          "nightMin": 25,
          "nightMax": 50
        },
        "durationMinutes": {
          "min": 7,
          "max": 14
        },
        "distanceKm": 1.4,
        "comfort": 4,
        "availability": "frequent",
        "maxPassengers": 4,
        "luggageFit": "cabin",
        "recommendedForGroups": false,
        "operatorsOrApps": [
          "Uber",
          "Roby",
          "InDrive"
        ],
        "pickupPoint": "Side boulevard off Av. Hassan II (away from taxi rank)",
        "dropoffPoint": "Direct door-to-door hotel drop-off"
      },
      {
        "id": "gare-gueliz-private-transfer",
        "mode": "private-transfer",
        "label": "Pre-Booked Private Station Transfer",
        "tag": "Groups / Big Bags",
        "price": {
          "currency": "MAD",
          "min": 90,
          "max": 140,
          "unit": "per-car",
          "meterExpected": false,
          "priceNote": "Fixed price per car or minivan with driver waiting outside Gare ONCF / Supratours terminal.",
          "nightSurchargePercent": 0,
          "nightMin": 90,
          "nightMax": 140
        },
        "durationMinutes": {
          "min": 5,
          "max": 10
        },
        "distanceKm": 1.4,
        "comfort": 5,
        "availability": "book-ahead",
        "maxPassengers": 6,
        "luggageFit": "large-suitcases",
        "recommendedForGroups": true,
        "pickupPoint": "Gare ONCF de Marrakech forecourt",
        "dropoffPoint": "Direct door-to-door hotel drop-off",
        "bookingLabel": "Book private transfer"
      },
      {
        "id": "gare-gueliz-bus",
        "mode": "city-bus",
        "label": "Walk or City Bus (Av. Hassan II)",
        "tag": "Cheapest",
        "price": {
          "currency": "MAD",
          "fixed": 5,
          "unit": "per-person",
          "priceNote": "Easy 12–18 min flat walk up Avenue Hassan II / Av. Mohammed V, or 4–5 MAD city bus (Lines 1, 8, 16) from outside the station."
        },
        "durationMinutes": {
          "min": 13,
          "max": 28
        },
        "distanceKm": 1.9,
        "comfort": 2,
        "availability": "daytime-only",
        "maxPassengers": 40,
        "luggageFit": "hand-bag",
        "recommendedForGroups": false,
        "pickupPoint": "Bus stop on Avenue Hassan II beside Gare ONCF",
        "dropoffPoint": "Direct door-to-door hotel drop-off"
      }
    ],
    "taxiFareCheck": {
      "dayFairMinMad": 10,
      "dayFairMaxMad": 20,
      "nightFairMinMad": 15,
      "nightFairMaxMad": 30,
      "overchargeDayMad": 35,
      "overchargeNightMad": 50,
      "note": "Walk 2 min out onto Avenue Hassan II if station queue drivers refuse to turn on the meter."
    },
    "driverCard": {
      "destinationFrench": "Guéliz (Avenue Mohammed V)",
      "destinationArabic": "كليز (شارع محمد الخامس)",
      "destinationPhonetic": "Gueliz",
      "nearestGateFrench": "Place 16 Novembre / Carré Eden",
      "nearestGateArabic": "ساحة 16 نونبر / كاري إيدن",
      "meterPhraseFrench": "Avec le compteur s’il vous plaît",
      "meterPhraseArabic": "شعل الكونتور عافاك أخويا"
    },
    "privateTransferRecommendedWhen": "4+ travelers, heavy suitcases, or late-night ONCF train arrivals.",
    "categoryNotes": {
      "stays": "Smooth door-to-door car & Line 19 drop-offs along wide modern boulevards.",
      "eats": "Direct access to Avenue Mohammed V cafés, bakeries, and modern bistros.",
      "things-to-do": "Central hub for contemporary galleries and Ville Nouvelle walks.",
      "shops": "Walk directly into Carré Eden and boutique concept stores."
    }
  },
  {
    "id": "marrakech:train-station->hivernage",
    "cityId": "marrakech",
    "fromNeighborhood": "Marrakech Train Station (Gare ONCF)",
    "toNeighborhood": "Hivernage",
    "bidirectional": true,
    "isHubRoute": true,
    "hubType": "train-station",
    "estimatedDistanceKm": 1.5,
    "summary": "About 1.5 km between Marrakech Train Station (Gare ONCF / Supratours) and Hivernage. A metered petit taxi costs 12–24 MAD by day (18–36 MAD after 20:00). Always insist on the meter.",
    "options": [
      {
        "id": "gare-hivernage-petit-taxi",
        "mode": "petit-taxi",
        "label": "Beige Petit Taxi (Metered)",
        "recommended": true,
        "tag": "Best Overall",
        "price": {
          "currency": "MAD",
          "min": 12,
          "max": 24,
          "unit": "per-ride",
          "meterExpected": true,
          "priceNote": "Metered daytime fare is 12–24 MAD. Station queue drivers often ask 40+ MAD flat—walk 2 min onto Avenue Hassan II to hail a moving cab using the meter.",
          "nightSurchargeNote": "+50% legal surcharge after 20:00 (18–36 MAD metered).",
          "nightSurchargePercent": 50,
          "nightMin": 18,
          "nightMax": 36,
          "fairPriceThresholdMad": 40
        },
        "durationMinutes": {
          "min": 5,
          "max": 12
        },
        "distanceKm": 1.5,
        "comfort": 3,
        "availability": "always",
        "maxPassengers": 3,
        "luggageFit": "cabin",
        "recommendedForGroups": false,
        "info": "Direct taxi ride between Gare ONCF de Marrakech and Hivernage. Direct car access to door.",
        "pickupPoint": "Avenue Hassan II (2 min walk outside Gare ONCF main exit)",
        "dropoffPoint": "Direct hotel entrance drop-off",
        "advices": [
          {
            "id": "gare-hivernage-queue-warning",
            "type": "scam-alert",
            "title": "Avoid the Inflated Station Queue",
            "message": "Station rank drivers often refuse the meter and demand 40–55 MAD. Walk a short block onto Avenue Hassan II and ask for \"Chaal el-compteur aafak.\""
          }
        ]
      },
      {
        "id": "gare-hivernage-ride-app",
        "mode": "ride-app",
        "label": "Uber / Roby / InDrive",
        "tag": "No Haggling",
        "price": {
          "currency": "MAD",
          "min": 22,
          "max": 44,
          "unit": "per-ride",
          "meterExpected": false,
          "priceNote": "Walk 3–5 min away from the station taxi queue before pinning pickup to avoid friction with waiting drivers.",
          "nightSurchargePercent": 25,
          "nightMin": 28,
          "nightMax": 55
        },
        "durationMinutes": {
          "min": 7,
          "max": 16
        },
        "distanceKm": 1.5,
        "comfort": 4,
        "availability": "frequent",
        "maxPassengers": 4,
        "luggageFit": "cabin",
        "recommendedForGroups": false,
        "operatorsOrApps": [
          "Uber",
          "Roby",
          "InDrive"
        ],
        "pickupPoint": "Side boulevard off Av. Hassan II (away from taxi rank)",
        "dropoffPoint": "Direct hotel entrance drop-off"
      },
      {
        "id": "gare-hivernage-private-transfer",
        "mode": "private-transfer",
        "label": "Pre-Booked Private Station Transfer",
        "tag": "Groups / Big Bags",
        "price": {
          "currency": "MAD",
          "min": 100,
          "max": 150,
          "unit": "per-car",
          "meterExpected": false,
          "priceNote": "Fixed price per car or minivan with driver waiting outside Gare ONCF / Supratours terminal.",
          "nightSurchargePercent": 0,
          "nightMin": 100,
          "nightMax": 150
        },
        "durationMinutes": {
          "min": 5,
          "max": 12
        },
        "distanceKm": 1.5,
        "comfort": 5,
        "availability": "book-ahead",
        "maxPassengers": 6,
        "luggageFit": "large-suitcases",
        "recommendedForGroups": true,
        "pickupPoint": "Gare ONCF de Marrakech forecourt",
        "dropoffPoint": "Direct hotel entrance drop-off",
        "bookingLabel": "Book private transfer"
      },
      {
        "id": "gare-hivernage-bus",
        "mode": "city-bus",
        "label": "Walk or City Bus (Av. Hassan II)",
        "tag": "Cheapest",
        "price": {
          "currency": "MAD",
          "fixed": 5,
          "unit": "per-person",
          "priceNote": "10–18 min walk south from Gare ONCF along Blvd Mohammed VI to Hivernage hotels, or 5 MAD city bus."
        },
        "durationMinutes": {
          "min": 13,
          "max": 30
        },
        "distanceKm": 2,
        "comfort": 2,
        "availability": "daytime-only",
        "maxPassengers": 40,
        "luggageFit": "hand-bag",
        "recommendedForGroups": false,
        "pickupPoint": "Bus stop on Avenue Hassan II beside Gare ONCF",
        "dropoffPoint": "Direct hotel entrance drop-off"
      }
    ],
    "taxiFareCheck": {
      "dayFairMinMad": 12,
      "dayFairMaxMad": 24,
      "nightFairMinMad": 18,
      "nightFairMaxMad": 36,
      "overchargeDayMad": 40,
      "overchargeNightMad": 55,
      "note": "Walk 2 min out onto Avenue Hassan II if station queue drivers refuse to turn on the meter."
    },
    "driverCard": {
      "destinationFrench": "L’Hivernage (Avenue Echouhada)",
      "destinationArabic": "الحي الشتوي / إيفرناج",
      "destinationPhonetic": "L’Hivernage",
      "nearestGateFrench": "Avenue Echouhada / Menara Mall",
      "nearestGateArabic": "شارع الشهداء / المنارة مول",
      "meterPhraseFrench": "Avec le compteur s’il vous plaît",
      "meterPhraseArabic": "شعل الكونتور عافاك أخويا"
    },
    "privateTransferRecommendedWhen": "4+ travelers, heavy suitcases, or late-night ONCF train arrivals.",
    "categoryNotes": {
      "stays": "Closest major hotel district to both Menara Airport and the ONCF Train Station.",
      "eats": "Upscale lounges, terraces, and hotel dining are right at door-to-door taxi drop-offs.",
      "things-to-do": "Minutes from Menara Mall and Palais des Congrès.",
      "shops": "Menara Mall offers indoor shopping and supermarkets right along the Line 19 route."
    }
  },
  {
    "id": "marrakech:train-station->majorelle",
    "cityId": "marrakech",
    "fromNeighborhood": "Marrakech Train Station (Gare ONCF)",
    "toNeighborhood": "Majorelle",
    "bidirectional": true,
    "isHubRoute": true,
    "hubType": "train-station",
    "estimatedDistanceKm": 2.8,
    "summary": "About 2.8 km between Marrakech Train Station (Gare ONCF / Supratours) and Majorelle. A metered petit taxi costs 16–28 MAD by day (24–42 MAD after 20:00). Always insist on the meter.",
    "options": [
      {
        "id": "gare-majorelle-petit-taxi",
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
          "priceNote": "Metered daytime fare is 16–28 MAD. Station queue drivers often ask 45+ MAD flat—walk 2 min onto Avenue Hassan II to hail a moving cab using the meter.",
          "nightSurchargeNote": "+50% legal surcharge after 20:00 (24–42 MAD metered).",
          "nightSurchargePercent": 50,
          "nightMin": 24,
          "nightMax": 42,
          "fairPriceThresholdMad": 45
        },
        "durationMinutes": {
          "min": 10,
          "max": 17
        },
        "distanceKm": 2.8,
        "comfort": 3,
        "availability": "always",
        "maxPassengers": 3,
        "luggageFit": "cabin",
        "recommendedForGroups": false,
        "info": "Direct taxi ride between Gare ONCF de Marrakech and Majorelle. Direct boulevard access.",
        "pickupPoint": "Avenue Hassan II (2 min walk outside Gare ONCF main exit)",
        "dropoffPoint": "Rue Yves Saint Laurent",
        "advices": [
          {
            "id": "gare-majorelle-queue-warning",
            "type": "scam-alert",
            "title": "Avoid the Inflated Station Queue",
            "message": "Station rank drivers often refuse the meter and demand 45–65 MAD. Walk a short block onto Avenue Hassan II and ask for \"Chaal el-compteur aafak.\""
          }
        ]
      },
      {
        "id": "gare-majorelle-ride-app",
        "mode": "ride-app",
        "label": "Uber / Roby / InDrive",
        "tag": "No Haggling",
        "price": {
          "currency": "MAD",
          "min": 26,
          "max": 48,
          "unit": "per-ride",
          "meterExpected": false,
          "priceNote": "Walk 3–5 min away from the station taxi queue before pinning pickup to avoid friction with waiting drivers.",
          "nightSurchargePercent": 25,
          "nightMin": 33,
          "nightMax": 60
        },
        "durationMinutes": {
          "min": 12,
          "max": 21
        },
        "distanceKm": 2.8,
        "comfort": 4,
        "availability": "frequent",
        "maxPassengers": 4,
        "luggageFit": "cabin",
        "recommendedForGroups": false,
        "operatorsOrApps": [
          "Uber",
          "Roby",
          "InDrive"
        ],
        "pickupPoint": "Side boulevard off Av. Hassan II (away from taxi rank)",
        "dropoffPoint": "Rue Yves Saint Laurent"
      },
      {
        "id": "gare-majorelle-private-transfer",
        "mode": "private-transfer",
        "label": "Pre-Booked Private Station Transfer",
        "tag": "Groups / Big Bags",
        "price": {
          "currency": "MAD",
          "min": 110,
          "max": 160,
          "unit": "per-car",
          "meterExpected": false,
          "priceNote": "Fixed price per car or minivan with driver waiting outside Gare ONCF / Supratours terminal.",
          "nightSurchargePercent": 0,
          "nightMin": 110,
          "nightMax": 160
        },
        "durationMinutes": {
          "min": 10,
          "max": 17
        },
        "distanceKm": 2.8,
        "comfort": 5,
        "availability": "book-ahead",
        "maxPassengers": 6,
        "luggageFit": "large-suitcases",
        "recommendedForGroups": true,
        "pickupPoint": "Gare ONCF de Marrakech forecourt",
        "dropoffPoint": "Rue Yves Saint Laurent",
        "bookingLabel": "Book private transfer"
      },
      {
        "id": "gare-majorelle-bus",
        "mode": "city-bus",
        "label": "Marrakech City Bus (Cash Only)",
        "tag": "Cheapest",
        "price": {
          "currency": "MAD",
          "fixed": 5,
          "unit": "per-person",
          "priceNote": "5 MAD cash on city buses via Av. Mohammed V to Place 16 Novembre / Grande Poste, then 10–15 min walk north."
        },
        "durationMinutes": {
          "min": 18,
          "max": 35
        },
        "distanceKm": 3.3,
        "comfort": 2,
        "availability": "daytime-only",
        "maxPassengers": 40,
        "luggageFit": "hand-bag",
        "recommendedForGroups": false,
        "pickupPoint": "Bus stop on Avenue Hassan II beside Gare ONCF",
        "dropoffPoint": "Rue Yves Saint Laurent"
      }
    ],
    "taxiFareCheck": {
      "dayFairMinMad": 16,
      "dayFairMaxMad": 28,
      "nightFairMinMad": 24,
      "nightFairMaxMad": 42,
      "overchargeDayMad": 45,
      "overchargeNightMad": 65,
      "note": "Walk 2 min out onto Avenue Hassan II if station queue drivers refuse to turn on the meter."
    },
    "driverCard": {
      "destinationFrench": "Jardin Majorelle (Rue Yves Saint Laurent)",
      "destinationArabic": "حديقة ماجوريل (شارع إيف سان لوران)",
      "destinationPhonetic": "Majorelle",
      "nearestGateFrench": "Rue Yves Saint Laurent",
      "nearestGateArabic": "شارع إيف سان لوران",
      "meterPhraseFrench": "Avec le compteur s’il vous plaît",
      "meterPhraseArabic": "شعل الكونتور عافاك أخويا"
    },
    "privateTransferRecommendedWhen": "4+ travelers, heavy suitcases, or late-night ONCF train arrivals.",
    "categoryNotes": {
      "stays": "Quiet boutique hotels and apartments with full door-to-door car access.",
      "eats": "Cafés along Rue Yves Saint Laurent are directly reachable by taxi.",
      "things-to-do": "Ideal straight hop from the train station to Jardin Majorelle & YSL Museum.",
      "shops": "33 Rue Majorelle and surrounding concept stores sit right at the drop-off."
    }
  },
  {
    "id": "marrakech:train-station->palmeraie",
    "cityId": "marrakech",
    "fromNeighborhood": "Marrakech Train Station (Gare ONCF)",
    "toNeighborhood": "Palmeraie",
    "bidirectional": true,
    "isHubRoute": true,
    "hubType": "train-station",
    "estimatedDistanceKm": 9.8,
    "summary": "About 9.8 km between Marrakech Train Station (Gare ONCF / Supratours) and Palmeraie. A metered petit taxi costs 40–75 MAD by day (60–110 MAD after 20:00). Always insist on the meter.",
    "options": [
      {
        "id": "gare-palmeraie-petit-taxi",
        "mode": "petit-taxi",
        "label": "Beige Petit Taxi (Metered)",
        "recommended": true,
        "tag": "Best Overall",
        "price": {
          "currency": "MAD",
          "min": 40,
          "max": 75,
          "unit": "per-ride",
          "meterExpected": true,
          "priceNote": "Metered daytime fare is 40–75 MAD. Station queue drivers often ask 110+ MAD flat—walk 2 min onto Avenue Hassan II to hail a moving cab using the meter.",
          "nightSurchargeNote": "+50% legal surcharge after 20:00 (60–110 MAD metered).",
          "nightSurchargePercent": 50,
          "nightMin": 60,
          "nightMax": 110,
          "fairPriceThresholdMad": 110
        },
        "durationMinutes": {
          "min": 20,
          "max": 32
        },
        "distanceKm": 9.8,
        "comfort": 3,
        "availability": "always",
        "maxPassengers": 3,
        "luggageFit": "cabin",
        "recommendedForGroups": false,
        "info": "Direct taxi ride between Gare ONCF de Marrakech and Palmeraie. Direct gate access (vast resort grounds).",
        "pickupPoint": "Avenue Hassan II (2 min walk outside Gare ONCF main exit)",
        "dropoffPoint": "Resort entrance / Circuit de la Palmeraie",
        "advices": [
          {
            "id": "gare-palmeraie-queue-warning",
            "type": "scam-alert",
            "title": "Avoid the Inflated Station Queue",
            "message": "Station rank drivers often refuse the meter and demand 110–155 MAD. Walk a short block onto Avenue Hassan II and ask for \"Chaal el-compteur aafak.\""
          }
        ]
      },
      {
        "id": "gare-palmeraie-ride-app",
        "mode": "ride-app",
        "label": "Uber / Roby / InDrive",
        "tag": "No Haggling",
        "price": {
          "currency": "MAD",
          "min": 50,
          "max": 95,
          "unit": "per-ride",
          "meterExpected": false,
          "priceNote": "Walk 3–5 min away from the station taxi queue before pinning pickup to avoid friction with waiting drivers.",
          "nightSurchargePercent": 25,
          "nightMin": 63,
          "nightMax": 119
        },
        "durationMinutes": {
          "min": 22,
          "max": 36
        },
        "distanceKm": 9.8,
        "comfort": 4,
        "availability": "frequent",
        "maxPassengers": 4,
        "luggageFit": "cabin",
        "recommendedForGroups": false,
        "operatorsOrApps": [
          "Uber",
          "Roby",
          "InDrive"
        ],
        "pickupPoint": "Side boulevard off Av. Hassan II (away from taxi rank)",
        "dropoffPoint": "Resort entrance / Circuit de la Palmeraie"
      },
      {
        "id": "gare-palmeraie-private-transfer",
        "mode": "private-transfer",
        "label": "Pre-Booked Private Station Transfer",
        "tag": "Groups / Big Bags",
        "price": {
          "currency": "MAD",
          "min": 180,
          "max": 260,
          "unit": "per-car",
          "meterExpected": false,
          "priceNote": "Fixed price per car or minivan with driver waiting outside Gare ONCF / Supratours terminal.",
          "nightSurchargePercent": 0,
          "nightMin": 180,
          "nightMax": 260
        },
        "durationMinutes": {
          "min": 20,
          "max": 32
        },
        "distanceKm": 9.8,
        "comfort": 5,
        "availability": "book-ahead",
        "maxPassengers": 6,
        "luggageFit": "large-suitcases",
        "recommendedForGroups": true,
        "pickupPoint": "Gare ONCF de Marrakech forecourt",
        "dropoffPoint": "Resort entrance / Circuit de la Palmeraie",
        "bookingLabel": "Book private transfer"
      }
    ],
    "taxiFareCheck": {
      "dayFairMinMad": 40,
      "dayFairMaxMad": 75,
      "nightFairMinMad": 60,
      "nightFairMaxMad": 110,
      "overchargeDayMad": 110,
      "overchargeNightMad": 155,
      "note": "Walk 2 min out onto Avenue Hassan II if station queue drivers refuse to turn on the meter."
    },
    "driverCard": {
      "destinationFrench": "La Palmeraie (Circuit de la Palmeraie)",
      "destinationArabic": "النخيل (لا بالميري)",
      "destinationPhonetic": "La Palmeraie",
      "nearestGateFrench": "Circuit de la Palmeraie",
      "nearestGateArabic": "مدار النخيل",
      "meterPhraseFrench": "Avec le compteur s’il vous plaît",
      "meterPhraseArabic": "شعل الكونتور عافاك أخويا"
    },
    "privateTransferRecommendedWhen": "4+ travelers, heavy suitcases, or late-night ONCF train arrivals.",
    "categoryNotes": {
      "stays": "Pre-book a private transfer or hotel shuttle—Palmeraie sits outside standard petit taxi range.",
      "eats": "Resort restaurants require car/taxi pickup pre-arranged in advance.",
      "things-to-do": "Camel & quad camps in Palmeraie are easiest reached via direct driver.",
      "shops": "Limited walk-up shopping; plan trips into Guéliz or the Medina."
    }
  },
  {
    "id": "marrakech:train-station->semlalia",
    "cityId": "marrakech",
    "fromNeighborhood": "Marrakech Train Station (Gare ONCF)",
    "toNeighborhood": "Semlalia",
    "bidirectional": true,
    "isHubRoute": true,
    "hubType": "train-station",
    "estimatedDistanceKm": 2.3,
    "summary": "About 2.3 km between Marrakech Train Station (Gare ONCF / Supratours) and Semlalia. A metered petit taxi costs 14–24 MAD by day (21–36 MAD after 20:00). Always insist on the meter.",
    "options": [
      {
        "id": "gare-semlalia-petit-taxi",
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
          "priceNote": "Metered daytime fare is 14–24 MAD. Station queue drivers often ask 42+ MAD flat—walk 2 min onto Avenue Hassan II to hail a moving cab using the meter.",
          "nightSurchargeNote": "+50% legal surcharge after 20:00 (21–36 MAD metered).",
          "nightSurchargePercent": 50,
          "nightMin": 21,
          "nightMax": 36,
          "fairPriceThresholdMad": 42
        },
        "durationMinutes": {
          "min": 8,
          "max": 14
        },
        "distanceKm": 2.3,
        "comfort": 3,
        "availability": "always",
        "maxPassengers": 3,
        "luggageFit": "cabin",
        "recommendedForGroups": false,
        "info": "Direct taxi ride between Gare ONCF de Marrakech and Semlalia. Direct boulevard access.",
        "pickupPoint": "Avenue Hassan II (2 min walk outside Gare ONCF main exit)",
        "dropoffPoint": "Direct door-to-door access",
        "advices": [
          {
            "id": "gare-semlalia-queue-warning",
            "type": "scam-alert",
            "title": "Avoid the Inflated Station Queue",
            "message": "Station rank drivers often refuse the meter and demand 42–60 MAD. Walk a short block onto Avenue Hassan II and ask for \"Chaal el-compteur aafak.\""
          }
        ]
      },
      {
        "id": "gare-semlalia-ride-app",
        "mode": "ride-app",
        "label": "Uber / Roby / InDrive",
        "tag": "No Haggling",
        "price": {
          "currency": "MAD",
          "min": 24,
          "max": 44,
          "unit": "per-ride",
          "meterExpected": false,
          "priceNote": "Walk 3–5 min away from the station taxi queue before pinning pickup to avoid friction with waiting drivers.",
          "nightSurchargePercent": 25,
          "nightMin": 30,
          "nightMax": 55
        },
        "durationMinutes": {
          "min": 10,
          "max": 18
        },
        "distanceKm": 2.3,
        "comfort": 4,
        "availability": "frequent",
        "maxPassengers": 4,
        "luggageFit": "cabin",
        "recommendedForGroups": false,
        "operatorsOrApps": [
          "Uber",
          "Roby",
          "InDrive"
        ],
        "pickupPoint": "Side boulevard off Av. Hassan II (away from taxi rank)",
        "dropoffPoint": "Direct door-to-door access"
      },
      {
        "id": "gare-semlalia-private-transfer",
        "mode": "private-transfer",
        "label": "Pre-Booked Private Station Transfer",
        "tag": "Groups / Big Bags",
        "price": {
          "currency": "MAD",
          "min": 100,
          "max": 150,
          "unit": "per-car",
          "meterExpected": false,
          "priceNote": "Fixed price per car or minivan with driver waiting outside Gare ONCF / Supratours terminal.",
          "nightSurchargePercent": 0,
          "nightMin": 100,
          "nightMax": 150
        },
        "durationMinutes": {
          "min": 8,
          "max": 14
        },
        "distanceKm": 2.3,
        "comfort": 5,
        "availability": "book-ahead",
        "maxPassengers": 6,
        "luggageFit": "large-suitcases",
        "recommendedForGroups": true,
        "pickupPoint": "Gare ONCF de Marrakech forecourt",
        "dropoffPoint": "Direct door-to-door access",
        "bookingLabel": "Book private transfer"
      },
      {
        "id": "gare-semlalia-bus",
        "mode": "city-bus",
        "label": "Marrakech City Bus (Cash Only)",
        "tag": "Cheapest",
        "price": {
          "currency": "MAD",
          "fixed": 5,
          "unit": "per-person",
          "priceNote": "5 MAD cash on city buses heading north on Av. Mohammed V / Abdelkrim El Khattabi."
        },
        "durationMinutes": {
          "min": 16,
          "max": 32
        },
        "distanceKm": 2.8,
        "comfort": 2,
        "availability": "daytime-only",
        "maxPassengers": 40,
        "luggageFit": "hand-bag",
        "recommendedForGroups": false,
        "pickupPoint": "Bus stop on Avenue Hassan II beside Gare ONCF",
        "dropoffPoint": "Direct door-to-door access"
      }
    ],
    "taxiFareCheck": {
      "dayFairMinMad": 14,
      "dayFairMaxMad": 24,
      "nightFairMinMad": 21,
      "nightFairMaxMad": 36,
      "overchargeDayMad": 42,
      "overchargeNightMad": 60,
      "note": "Walk 2 min out onto Avenue Hassan II if station queue drivers refuse to turn on the meter."
    },
    "driverCard": {
      "destinationFrench": "Quartier Semlalia (Faculté des Sciences)",
      "destinationArabic": "حي السملالية (كلية العلوم)",
      "destinationPhonetic": "Semlalia",
      "nearestGateFrench": "Av. Abdelkrim El Khattabi",
      "nearestGateArabic": "شارع عبد الكريم الخطابي",
      "meterPhraseFrench": "Avec le compteur s’il vous plaît",
      "meterPhraseArabic": "شعل الكونتور عافاك أخويا"
    },
    "privateTransferRecommendedWhen": "4+ travelers, heavy suitcases, or late-night ONCF train arrivals.",
    "categoryNotes": {
      "stays": "Modern apartments and mid-range hotels with easy taxi curb access.",
      "eats": "Student-friendly cafés and local grills along Avenue Abdelkrim El Khattabi.",
      "things-to-do": "Residential and university district rather than historic sights.",
      "shops": "Everyday shops, pharmacies, and supermarkets along the main boulevard."
    }
  },
  {
    "id": "marrakech:train-station->victor-hugo",
    "cityId": "marrakech",
    "fromNeighborhood": "Marrakech Train Station (Gare ONCF)",
    "toNeighborhood": "Victor Hugo",
    "bidirectional": true,
    "isHubRoute": true,
    "hubType": "train-station",
    "estimatedDistanceKm": 2.9,
    "summary": "About 2.9 km between Marrakech Train Station (Gare ONCF / Supratours) and Victor Hugo. A metered petit taxi costs 16–28 MAD by day (24–42 MAD after 20:00). Always insist on the meter.",
    "options": [
      {
        "id": "gare-victor-hugo-petit-taxi",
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
          "priceNote": "Metered daytime fare is 16–28 MAD. Station queue drivers often ask 45+ MAD flat—walk 2 min onto Avenue Hassan II to hail a moving cab using the meter.",
          "nightSurchargeNote": "+50% legal surcharge after 20:00 (24–42 MAD metered).",
          "nightSurchargePercent": 50,
          "nightMin": 24,
          "nightMax": 42,
          "fairPriceThresholdMad": 45
        },
        "durationMinutes": {
          "min": 9,
          "max": 16
        },
        "distanceKm": 2.9,
        "comfort": 3,
        "availability": "always",
        "maxPassengers": 3,
        "luggageFit": "cabin",
        "recommendedForGroups": false,
        "info": "Direct taxi ride between Gare ONCF de Marrakech and Victor Hugo. Direct car access.",
        "pickupPoint": "Avenue Hassan II (2 min walk outside Gare ONCF main exit)",
        "dropoffPoint": "Direct villa/apartment street access",
        "advices": [
          {
            "id": "gare-victor-hugo-queue-warning",
            "type": "scam-alert",
            "title": "Avoid the Inflated Station Queue",
            "message": "Station rank drivers often refuse the meter and demand 45–68 MAD. Walk a short block onto Avenue Hassan II and ask for \"Chaal el-compteur aafak.\""
          }
        ]
      },
      {
        "id": "gare-victor-hugo-ride-app",
        "mode": "ride-app",
        "label": "Uber / Roby / InDrive",
        "tag": "No Haggling",
        "price": {
          "currency": "MAD",
          "min": 26,
          "max": 48,
          "unit": "per-ride",
          "meterExpected": false,
          "priceNote": "Walk 3–5 min away from the station taxi queue before pinning pickup to avoid friction with waiting drivers.",
          "nightSurchargePercent": 25,
          "nightMin": 33,
          "nightMax": 60
        },
        "durationMinutes": {
          "min": 11,
          "max": 20
        },
        "distanceKm": 2.9,
        "comfort": 4,
        "availability": "frequent",
        "maxPassengers": 4,
        "luggageFit": "cabin",
        "recommendedForGroups": false,
        "operatorsOrApps": [
          "Uber",
          "Roby",
          "InDrive"
        ],
        "pickupPoint": "Side boulevard off Av. Hassan II (away from taxi rank)",
        "dropoffPoint": "Direct villa/apartment street access"
      },
      {
        "id": "gare-victor-hugo-private-transfer",
        "mode": "private-transfer",
        "label": "Pre-Booked Private Station Transfer",
        "tag": "Groups / Big Bags",
        "price": {
          "currency": "MAD",
          "min": 110,
          "max": 160,
          "unit": "per-car",
          "meterExpected": false,
          "priceNote": "Fixed price per car or minivan with driver waiting outside Gare ONCF / Supratours terminal.",
          "nightSurchargePercent": 0,
          "nightMin": 110,
          "nightMax": 160
        },
        "durationMinutes": {
          "min": 9,
          "max": 16
        },
        "distanceKm": 2.9,
        "comfort": 5,
        "availability": "book-ahead",
        "maxPassengers": 6,
        "luggageFit": "large-suitcases",
        "recommendedForGroups": true,
        "pickupPoint": "Gare ONCF de Marrakech forecourt",
        "dropoffPoint": "Direct villa/apartment street access",
        "bookingLabel": "Book private transfer"
      },
      {
        "id": "gare-victor-hugo-bus",
        "mode": "city-bus",
        "label": "Marrakech City Bus (Cash Only)",
        "tag": "Cheapest",
        "price": {
          "currency": "MAD",
          "fixed": 5,
          "unit": "per-person",
          "priceNote": "5 MAD cash on city buses along Route de Targa from near Guéliz / Av. Hassan II."
        },
        "durationMinutes": {
          "min": 17,
          "max": 34
        },
        "distanceKm": 3.4,
        "comfort": 2,
        "availability": "daytime-only",
        "maxPassengers": 40,
        "luggageFit": "hand-bag",
        "recommendedForGroups": false,
        "pickupPoint": "Bus stop on Avenue Hassan II beside Gare ONCF",
        "dropoffPoint": "Direct villa/apartment street access"
      }
    ],
    "taxiFareCheck": {
      "dayFairMinMad": 16,
      "dayFairMaxMad": 28,
      "nightFairMinMad": 24,
      "nightFairMaxMad": 42,
      "overchargeDayMad": 45,
      "overchargeNightMad": 68,
      "note": "Walk 2 min out onto Avenue Hassan II if station queue drivers refuse to turn on the meter."
    },
    "driverCard": {
      "destinationFrench": "Lycée Victor Hugo (Route de Targa)",
      "destinationArabic": "ثانوية فيكتور هيغو (طريق تاركة)",
      "destinationPhonetic": "Victor Hugo",
      "nearestGateFrench": "Lycée Victor Hugo / Petit Marché",
      "nearestGateArabic": "فيكتور هيغو / طريق تاركة",
      "meterPhraseFrench": "Avec le compteur s’il vous plaît",
      "meterPhraseArabic": "شعل الكونتور عافاك أخويا"
    },
    "privateTransferRecommendedWhen": "4+ travelers, heavy suitcases, or late-night ONCF train arrivals.",
    "categoryNotes": {
      "stays": "Quiet residential villas and apartments with direct car access.",
      "eats": "Relaxed French-Moroccan bakeries and cafés around Petit Marché.",
      "things-to-do": "Calm neighborhood base just west of central Guéliz.",
      "shops": "Neighborhood boutiques and daily markets."
    }
  },
  {
    "id": "marrakech:train-station->targa",
    "cityId": "marrakech",
    "fromNeighborhood": "Marrakech Train Station (Gare ONCF)",
    "toNeighborhood": "Targa",
    "bidirectional": true,
    "isHubRoute": true,
    "hubType": "train-station",
    "estimatedDistanceKm": 5.9,
    "summary": "About 5.9 km between Marrakech Train Station (Gare ONCF / Supratours) and Targa. A metered petit taxi costs 28–50 MAD by day (42–75 MAD after 20:00). Always insist on the meter.",
    "options": [
      {
        "id": "gare-targa-petit-taxi",
        "mode": "petit-taxi",
        "label": "Beige Petit Taxi (Metered)",
        "recommended": true,
        "tag": "Best Overall",
        "price": {
          "currency": "MAD",
          "min": 28,
          "max": 50,
          "unit": "per-ride",
          "meterExpected": true,
          "priceNote": "Metered daytime fare is 28–50 MAD. Station queue drivers often ask 75+ MAD flat—walk 2 min onto Avenue Hassan II to hail a moving cab using the meter.",
          "nightSurchargeNote": "+50% legal surcharge after 20:00 (42–75 MAD metered).",
          "nightSurchargePercent": 50,
          "nightMin": 42,
          "nightMax": 75,
          "fairPriceThresholdMad": 75
        },
        "durationMinutes": {
          "min": 14,
          "max": 24
        },
        "distanceKm": 5.9,
        "comfort": 3,
        "availability": "always",
        "maxPassengers": 3,
        "luggageFit": "cabin",
        "recommendedForGroups": false,
        "info": "Direct taxi ride between Gare ONCF de Marrakech and Targa. Direct car access.",
        "pickupPoint": "Avenue Hassan II (2 min walk outside Gare ONCF main exit)",
        "dropoffPoint": "Direct villa / residence gate",
        "advices": [
          {
            "id": "gare-targa-queue-warning",
            "type": "scam-alert",
            "title": "Avoid the Inflated Station Queue",
            "message": "Station rank drivers often refuse the meter and demand 75–110 MAD. Walk a short block onto Avenue Hassan II and ask for \"Chaal el-compteur aafak.\""
          }
        ]
      },
      {
        "id": "gare-targa-ride-app",
        "mode": "ride-app",
        "label": "Uber / Roby / InDrive",
        "tag": "No Haggling",
        "price": {
          "currency": "MAD",
          "min": 38,
          "max": 70,
          "unit": "per-ride",
          "meterExpected": false,
          "priceNote": "Walk 3–5 min away from the station taxi queue before pinning pickup to avoid friction with waiting drivers.",
          "nightSurchargePercent": 25,
          "nightMin": 48,
          "nightMax": 88
        },
        "durationMinutes": {
          "min": 16,
          "max": 28
        },
        "distanceKm": 5.9,
        "comfort": 4,
        "availability": "frequent",
        "maxPassengers": 4,
        "luggageFit": "cabin",
        "recommendedForGroups": false,
        "operatorsOrApps": [
          "Uber",
          "Roby",
          "InDrive"
        ],
        "pickupPoint": "Side boulevard off Av. Hassan II (away from taxi rank)",
        "dropoffPoint": "Direct villa / residence gate"
      },
      {
        "id": "gare-targa-private-transfer",
        "mode": "private-transfer",
        "label": "Pre-Booked Private Station Transfer",
        "tag": "Groups / Big Bags",
        "price": {
          "currency": "MAD",
          "min": 150,
          "max": 220,
          "unit": "per-car",
          "meterExpected": false,
          "priceNote": "Fixed price per car or minivan with driver waiting outside Gare ONCF / Supratours terminal.",
          "nightSurchargePercent": 0,
          "nightMin": 150,
          "nightMax": 220
        },
        "durationMinutes": {
          "min": 14,
          "max": 24
        },
        "distanceKm": 5.9,
        "comfort": 5,
        "availability": "book-ahead",
        "maxPassengers": 6,
        "luggageFit": "large-suitcases",
        "recommendedForGroups": true,
        "pickupPoint": "Gare ONCF de Marrakech forecourt",
        "dropoffPoint": "Direct villa / residence gate",
        "bookingLabel": "Book private transfer"
      },
      {
        "id": "gare-targa-bus",
        "mode": "city-bus",
        "label": "Marrakech City Bus (Cash Only)",
        "tag": "Cheapest",
        "price": {
          "currency": "MAD",
          "fixed": 5,
          "unit": "per-person",
          "priceNote": "5 MAD cash on city buses heading west on Route de Targa (best without heavy luggage)."
        },
        "durationMinutes": {
          "min": 22,
          "max": 42
        },
        "distanceKm": 6.4,
        "comfort": 2,
        "availability": "daytime-only",
        "maxPassengers": 40,
        "luggageFit": "hand-bag",
        "recommendedForGroups": false,
        "pickupPoint": "Bus stop on Avenue Hassan II beside Gare ONCF",
        "dropoffPoint": "Direct villa / residence gate"
      }
    ],
    "taxiFareCheck": {
      "dayFairMinMad": 28,
      "dayFairMaxMad": 50,
      "nightFairMinMad": 42,
      "nightFairMaxMad": 75,
      "overchargeDayMad": 75,
      "overchargeNightMad": 110,
      "note": "Walk 2 min out onto Avenue Hassan II if station queue drivers refuse to turn on the meter."
    },
    "driverCard": {
      "destinationFrench": "Quartier Targa (Route de Targa)",
      "destinationArabic": "حي تاركة (طريق تاركة)",
      "destinationPhonetic": "Targa",
      "nearestGateFrench": "Carrefour Targa",
      "nearestGateArabic": "مدار تاركة",
      "meterPhraseFrench": "Avec le compteur s’il vous plaît",
      "meterPhraseArabic": "شعل الكونتور عافاك أخويا"
    },
    "privateTransferRecommendedWhen": "4+ travelers, heavy suitcases, or late-night ONCF train arrivals.",
    "categoryNotes": {
      "stays": "Sprawling villa district—pin your exact residence entrance for ride apps and drivers.",
      "eats": "Suburban cafés and family restaurants along Route de Targa.",
      "things-to-do": "Mostly residential; allow 20–30 min to reach the Medina.",
      "shops": "Carrefour Targa and local strip markets serve daily needs."
    }
  },
  {
    "id": "marrakech:train-station->sidi-youssef-ben-ali",
    "cityId": "marrakech",
    "fromNeighborhood": "Marrakech Train Station (Gare ONCF)",
    "toNeighborhood": "Sidi Youssef Ben Ali",
    "bidirectional": true,
    "isHubRoute": true,
    "hubType": "train-station",
    "estimatedDistanceKm": 5.8,
    "summary": "About 5.8 km between Marrakech Train Station (Gare ONCF / Supratours) and Sidi Youssef Ben Ali. A metered petit taxi costs 28–45 MAD by day (42–68 MAD after 20:00). Always insist on the meter.",
    "options": [
      {
        "id": "gare-sidi-youssef-ben-ali-petit-taxi",
        "mode": "petit-taxi",
        "label": "Beige Petit Taxi (Metered)",
        "recommended": true,
        "tag": "Best Overall",
        "price": {
          "currency": "MAD",
          "min": 28,
          "max": 45,
          "unit": "per-ride",
          "meterExpected": true,
          "priceNote": "Metered daytime fare is 28–45 MAD. Station queue drivers often ask 70+ MAD flat—walk 2 min onto Avenue Hassan II to hail a moving cab using the meter.",
          "nightSurchargeNote": "+50% legal surcharge after 20:00 (42–68 MAD metered).",
          "nightSurchargePercent": 50,
          "nightMin": 42,
          "nightMax": 68,
          "fairPriceThresholdMad": 70
        },
        "durationMinutes": {
          "min": 16,
          "max": 28
        },
        "distanceKm": 5.8,
        "comfort": 3,
        "availability": "always",
        "maxPassengers": 3,
        "luggageFit": "cabin",
        "recommendedForGroups": false,
        "info": "Direct taxi ride between Gare ONCF de Marrakech and Sidi Youssef Ben Ali. Direct main-road car access.",
        "pickupPoint": "Avenue Hassan II (2 min walk outside Gare ONCF main exit)",
        "dropoffPoint": "Avenue Al Moussalla / SYBA Market",
        "advices": [
          {
            "id": "gare-sidi-youssef-ben-ali-queue-warning",
            "type": "scam-alert",
            "title": "Avoid the Inflated Station Queue",
            "message": "Station rank drivers often refuse the meter and demand 70–100 MAD. Walk a short block onto Avenue Hassan II and ask for \"Chaal el-compteur aafak.\""
          }
        ]
      },
      {
        "id": "gare-sidi-youssef-ben-ali-ride-app",
        "mode": "ride-app",
        "label": "Uber / Roby / InDrive",
        "tag": "No Haggling",
        "price": {
          "currency": "MAD",
          "min": 38,
          "max": 65,
          "unit": "per-ride",
          "meterExpected": false,
          "priceNote": "Walk 3–5 min away from the station taxi queue before pinning pickup to avoid friction with waiting drivers.",
          "nightSurchargePercent": 25,
          "nightMin": 48,
          "nightMax": 81
        },
        "durationMinutes": {
          "min": 18,
          "max": 32
        },
        "distanceKm": 5.8,
        "comfort": 4,
        "availability": "frequent",
        "maxPassengers": 4,
        "luggageFit": "cabin",
        "recommendedForGroups": false,
        "operatorsOrApps": [
          "Uber",
          "Roby",
          "InDrive"
        ],
        "pickupPoint": "Side boulevard off Av. Hassan II (away from taxi rank)",
        "dropoffPoint": "Avenue Al Moussalla / SYBA Market"
      },
      {
        "id": "gare-sidi-youssef-ben-ali-private-transfer",
        "mode": "private-transfer",
        "label": "Pre-Booked Private Station Transfer",
        "tag": "Groups / Big Bags",
        "price": {
          "currency": "MAD",
          "min": 150,
          "max": 210,
          "unit": "per-car",
          "meterExpected": false,
          "priceNote": "Fixed price per car or minivan with driver waiting outside Gare ONCF / Supratours terminal.",
          "nightSurchargePercent": 0,
          "nightMin": 150,
          "nightMax": 210
        },
        "durationMinutes": {
          "min": 16,
          "max": 28
        },
        "distanceKm": 5.8,
        "comfort": 5,
        "availability": "book-ahead",
        "maxPassengers": 6,
        "luggageFit": "large-suitcases",
        "recommendedForGroups": true,
        "pickupPoint": "Gare ONCF de Marrakech forecourt",
        "dropoffPoint": "Avenue Al Moussalla / SYBA Market",
        "bookingLabel": "Book private transfer"
      },
      {
        "id": "gare-sidi-youssef-ben-ali-bus",
        "mode": "city-bus",
        "label": "Marrakech City Bus (Cash Only)",
        "tag": "Cheapest",
        "price": {
          "currency": "MAD",
          "fixed": 5,
          "unit": "per-person",
          "priceNote": "5 MAD cash on city buses connecting via Bab Doukkala / Koutoubia toward SYBA."
        },
        "durationMinutes": {
          "min": 24,
          "max": 46
        },
        "distanceKm": 6.3,
        "comfort": 2,
        "availability": "daytime-only",
        "maxPassengers": 40,
        "luggageFit": "hand-bag",
        "recommendedForGroups": false,
        "pickupPoint": "Bus stop on Avenue Hassan II beside Gare ONCF",
        "dropoffPoint": "Avenue Al Moussalla / SYBA Market"
      }
    ],
    "taxiFareCheck": {
      "dayFairMinMad": 28,
      "dayFairMaxMad": 45,
      "nightFairMinMad": 42,
      "nightFairMaxMad": 68,
      "overchargeDayMad": 70,
      "overchargeNightMad": 100,
      "note": "Walk 2 min out onto Avenue Hassan II if station queue drivers refuse to turn on the meter."
    },
    "driverCard": {
      "destinationFrench": "Sidi Youssef Ben Ali (SYBA)",
      "destinationArabic": "سيدي يوسف بن علي",
      "destinationPhonetic": "Sidi Youssef Ben Ali",
      "nearestGateFrench": "Bab Aghmat / Av. Al Moussalla",
      "nearestGateArabic": "باب أغمات / شارع المصلى",
      "meterPhraseFrench": "Avec le compteur s’il vous plaît",
      "meterPhraseArabic": "شعل الكونتور عافاك أخويا"
    },
    "privateTransferRecommendedWhen": "4+ travelers, heavy suitcases, or late-night ONCF train arrivals.",
    "categoryNotes": {
      "stays": "Budget local apartments and guesthouses just outside the southeast ramparts.",
      "eats": "Very affordable local snacks and neighborhood cafés.",
      "things-to-do": "Non-touristy local quarter bordering Bab Aghmat.",
      "shops": "Busy local SYBA market and everyday shops."
    }
  },
  {
    "id": "marrakech:train-station->bab-aylen",
    "cityId": "marrakech",
    "fromNeighborhood": "Marrakech Train Station (Gare ONCF)",
    "toNeighborhood": "Bab Aylen",
    "bidirectional": true,
    "isHubRoute": true,
    "hubType": "train-station",
    "estimatedDistanceKm": 4.8,
    "summary": "About 4.8 km between Marrakech Train Station (Gare ONCF / Supratours) and Bab Aylen. A metered petit taxi costs 25–40 MAD by day (38–60 MAD after 20:00). Always insist on the meter.",
    "options": [
      {
        "id": "gare-bab-aylen-petit-taxi",
        "mode": "petit-taxi",
        "label": "Beige Petit Taxi (Metered)",
        "recommended": true,
        "tag": "Best Overall",
        "price": {
          "currency": "MAD",
          "min": 25,
          "max": 40,
          "unit": "per-ride",
          "meterExpected": true,
          "priceNote": "Metered daytime fare is 25–40 MAD. Station queue drivers often ask 65+ MAD flat—walk 2 min onto Avenue Hassan II to hail a moving cab using the meter.",
          "nightSurchargeNote": "+50% legal surcharge after 20:00 (38–60 MAD metered).",
          "nightSurchargePercent": 50,
          "nightMin": 38,
          "nightMax": 60,
          "fairPriceThresholdMad": 65
        },
        "durationMinutes": {
          "min": 15,
          "max": 25
        },
        "distanceKm": 4.8,
        "comfort": 3,
        "availability": "always",
        "maxPassengers": 3,
        "luggageFit": "cabin",
        "recommendedForGroups": false,
        "info": "Direct taxi ride between Gare ONCF de Marrakech and Bab Aylen. 2–6 min walk into eastern Medina riads.",
        "pickupPoint": "Avenue Hassan II (2 min walk outside Gare ONCF main exit)",
        "dropoffPoint": "Bab Aylan Gate",
        "advices": [
          {
            "id": "gare-bab-aylen-queue-warning",
            "type": "scam-alert",
            "title": "Avoid the Inflated Station Queue",
            "message": "Station rank drivers often refuse the meter and demand 65–90 MAD. Walk a short block onto Avenue Hassan II and ask for \"Chaal el-compteur aafak.\""
          }
        ]
      },
      {
        "id": "gare-bab-aylen-ride-app",
        "mode": "ride-app",
        "label": "Uber / Roby / InDrive",
        "tag": "No Haggling",
        "price": {
          "currency": "MAD",
          "min": 35,
          "max": 60,
          "unit": "per-ride",
          "meterExpected": false,
          "priceNote": "Walk 3–5 min away from the station taxi queue before pinning pickup to avoid friction with waiting drivers.",
          "nightSurchargePercent": 25,
          "nightMin": 44,
          "nightMax": 75
        },
        "durationMinutes": {
          "min": 17,
          "max": 29
        },
        "distanceKm": 4.8,
        "comfort": 4,
        "availability": "frequent",
        "maxPassengers": 4,
        "luggageFit": "cabin",
        "recommendedForGroups": false,
        "operatorsOrApps": [
          "Uber",
          "Roby",
          "InDrive"
        ],
        "pickupPoint": "Side boulevard off Av. Hassan II (away from taxi rank)",
        "dropoffPoint": "Bab Aylan Gate"
      },
      {
        "id": "gare-bab-aylen-private-transfer",
        "mode": "private-transfer",
        "label": "Pre-Booked Private Station Transfer",
        "tag": "Groups / Big Bags",
        "price": {
          "currency": "MAD",
          "min": 140,
          "max": 195,
          "unit": "per-car",
          "meterExpected": false,
          "priceNote": "Fixed price per car or minivan with driver waiting outside Gare ONCF / Supratours terminal.",
          "nightSurchargePercent": 0,
          "nightMin": 140,
          "nightMax": 195
        },
        "durationMinutes": {
          "min": 15,
          "max": 25
        },
        "distanceKm": 4.8,
        "comfort": 5,
        "availability": "book-ahead",
        "maxPassengers": 6,
        "luggageFit": "large-suitcases",
        "recommendedForGroups": true,
        "pickupPoint": "Gare ONCF de Marrakech forecourt",
        "dropoffPoint": "Bab Aylan Gate",
        "bookingLabel": "Book private transfer"
      },
      {
        "id": "gare-bab-aylen-bus",
        "mode": "city-bus",
        "label": "Marrakech City Bus (Cash Only)",
        "tag": "Cheapest",
        "price": {
          "currency": "MAD",
          "fixed": 5,
          "unit": "per-person",
          "priceNote": "5 MAD cash on city buses toward Koutoubia / Bab Debbagh, then a short walk or taxi to Bab Aylan."
        },
        "durationMinutes": {
          "min": 23,
          "max": 43
        },
        "distanceKm": 5.3,
        "comfort": 2,
        "availability": "daytime-only",
        "maxPassengers": 40,
        "luggageFit": "hand-bag",
        "recommendedForGroups": false,
        "pickupPoint": "Bus stop on Avenue Hassan II beside Gare ONCF",
        "dropoffPoint": "Bab Aylan Gate"
      }
    ],
    "taxiFareCheck": {
      "dayFairMinMad": 25,
      "dayFairMaxMad": 40,
      "nightFairMinMad": 38,
      "nightFairMaxMad": 60,
      "overchargeDayMad": 65,
      "overchargeNightMad": 90,
      "note": "Walk 2 min out onto Avenue Hassan II if station queue drivers refuse to turn on the meter."
    },
    "driverCard": {
      "destinationFrench": "Bab Aylan (porte est de la Médina)",
      "destinationArabic": "باب أيلان",
      "destinationPhonetic": "Bab Aylan",
      "nearestGateFrench": "Porte Bab Aylan / Triq Bab Aylan",
      "nearestGateArabic": "باب أيلان / طريق باب أيلان",
      "meterPhraseFrench": "Avec le compteur s’il vous plaît",
      "meterPhraseArabic": "شعل الكونتور عافاك أخويا"
    },
    "privateTransferRecommendedWhen": "4+ travelers, heavy suitcases, or late-night ONCF train arrivals.",
    "categoryNotes": {
      "stays": "Direct rampart drop-off at Bab Aylan Gate—confirm riad porter if staying deep in eastern derbs.",
      "eats": "Simple local restaurants near the eastern ramparts.",
      "things-to-do": "Close to Marrakech’s historic tanneries (Bab Debbagh).",
      "shops": "Local workshops and neighborhood grocers."
    }
  },
  {
    "id": "marrakech:train-station->daoudiate",
    "cityId": "marrakech",
    "fromNeighborhood": "Marrakech Train Station (Gare ONCF)",
    "toNeighborhood": "Daoudiate",
    "bidirectional": true,
    "isHubRoute": true,
    "hubType": "train-station",
    "estimatedDistanceKm": 3.9,
    "summary": "About 3.9 km between Marrakech Train Station (Gare ONCF / Supratours) and Daoudiate. A metered petit taxi costs 20–32 MAD by day (30–48 MAD after 20:00). Always insist on the meter.",
    "options": [
      {
        "id": "gare-daoudiate-petit-taxi",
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
          "priceNote": "Metered daytime fare is 20–32 MAD. Station queue drivers often ask 52+ MAD flat—walk 2 min onto Avenue Hassan II to hail a moving cab using the meter.",
          "nightSurchargeNote": "+50% legal surcharge after 20:00 (30–48 MAD metered).",
          "nightSurchargePercent": 50,
          "nightMin": 30,
          "nightMax": 48,
          "fairPriceThresholdMad": 52
        },
        "durationMinutes": {
          "min": 12,
          "max": 20
        },
        "distanceKm": 3.9,
        "comfort": 3,
        "availability": "always",
        "maxPassengers": 3,
        "luggageFit": "cabin",
        "recommendedForGroups": false,
        "info": "Direct taxi ride between Gare ONCF de Marrakech and Daoudiate. Direct car access.",
        "pickupPoint": "Avenue Hassan II (2 min walk outside Gare ONCF main exit)",
        "dropoffPoint": "Direct boulevard access",
        "advices": [
          {
            "id": "gare-daoudiate-queue-warning",
            "type": "scam-alert",
            "title": "Avoid the Inflated Station Queue",
            "message": "Station rank drivers often refuse the meter and demand 52–75 MAD. Walk a short block onto Avenue Hassan II and ask for \"Chaal el-compteur aafak.\""
          }
        ]
      },
      {
        "id": "gare-daoudiate-ride-app",
        "mode": "ride-app",
        "label": "Uber / Roby / InDrive",
        "tag": "No Haggling",
        "price": {
          "currency": "MAD",
          "min": 30,
          "max": 52,
          "unit": "per-ride",
          "meterExpected": false,
          "priceNote": "Walk 3–5 min away from the station taxi queue before pinning pickup to avoid friction with waiting drivers.",
          "nightSurchargePercent": 25,
          "nightMin": 38,
          "nightMax": 65
        },
        "durationMinutes": {
          "min": 14,
          "max": 24
        },
        "distanceKm": 3.9,
        "comfort": 4,
        "availability": "frequent",
        "maxPassengers": 4,
        "luggageFit": "cabin",
        "recommendedForGroups": false,
        "operatorsOrApps": [
          "Uber",
          "Roby",
          "InDrive"
        ],
        "pickupPoint": "Side boulevard off Av. Hassan II (away from taxi rank)",
        "dropoffPoint": "Direct boulevard access"
      },
      {
        "id": "gare-daoudiate-private-transfer",
        "mode": "private-transfer",
        "label": "Pre-Booked Private Station Transfer",
        "tag": "Groups / Big Bags",
        "price": {
          "currency": "MAD",
          "min": 130,
          "max": 180,
          "unit": "per-car",
          "meterExpected": false,
          "priceNote": "Fixed price per car or minivan with driver waiting outside Gare ONCF / Supratours terminal.",
          "nightSurchargePercent": 0,
          "nightMin": 130,
          "nightMax": 180
        },
        "durationMinutes": {
          "min": 12,
          "max": 20
        },
        "distanceKm": 3.9,
        "comfort": 5,
        "availability": "book-ahead",
        "maxPassengers": 6,
        "luggageFit": "large-suitcases",
        "recommendedForGroups": true,
        "pickupPoint": "Gare ONCF de Marrakech forecourt",
        "dropoffPoint": "Direct boulevard access",
        "bookingLabel": "Book private transfer"
      },
      {
        "id": "gare-daoudiate-bus",
        "mode": "city-bus",
        "label": "Marrakech City Bus (Cash Only)",
        "tag": "Cheapest",
        "price": {
          "currency": "MAD",
          "fixed": 5,
          "unit": "per-person",
          "priceNote": "5 MAD cash on city buses heading northeast along Av. Allal El Fassi."
        },
        "durationMinutes": {
          "min": 20,
          "max": 38
        },
        "distanceKm": 4.4,
        "comfort": 2,
        "availability": "daytime-only",
        "maxPassengers": 40,
        "luggageFit": "hand-bag",
        "recommendedForGroups": false,
        "pickupPoint": "Bus stop on Avenue Hassan II beside Gare ONCF",
        "dropoffPoint": "Direct boulevard access"
      }
    ],
    "taxiFareCheck": {
      "dayFairMinMad": 20,
      "dayFairMaxMad": 32,
      "nightFairMinMad": 30,
      "nightFairMaxMad": 48,
      "overchargeDayMad": 52,
      "overchargeNightMad": 75,
      "note": "Walk 2 min out onto Avenue Hassan II if station queue drivers refuse to turn on the meter."
    },
    "driverCard": {
      "destinationFrench": "Daoudiate (Avenue Allal El Fassi)",
      "destinationArabic": "الداوديات (شارع علال الفاسي)",
      "destinationPhonetic": "Daoudiate",
      "nearestGateFrench": "Av. Allal El Fassi / Takadoum",
      "nearestGateArabic": "شارع علال الفاسي",
      "meterPhraseFrench": "Avec le compteur s’il vous plaît",
      "meterPhraseArabic": "شعل الكونتور عافاك أخويا"
    },
    "privateTransferRecommendedWhen": "4+ travelers, heavy suitcases, or late-night ONCF train arrivals.",
    "categoryNotes": {
      "stays": "Wide boulevards allow easy direct drop-off at residential apartments.",
      "eats": "Lively local cafés and affordable Moroccan grills.",
      "things-to-do": "Local neighborhood north of Guéliz and the northern ramparts.",
      "shops": "Local markets and Av. Allal El Fassi commercial strip."
    }
  },
  {
    "id": "marrakech:train-station->mabrouka",
    "cityId": "marrakech",
    "fromNeighborhood": "Marrakech Train Station (Gare ONCF)",
    "toNeighborhood": "Mabrouka",
    "bidirectional": true,
    "isHubRoute": true,
    "hubType": "train-station",
    "estimatedDistanceKm": 4.5,
    "summary": "About 4.5 km between Marrakech Train Station (Gare ONCF / Supratours) and Mabrouka. A metered petit taxi costs 24–38 MAD by day (36–57 MAD after 20:00). Always insist on the meter.",
    "options": [
      {
        "id": "gare-mabrouka-petit-taxi",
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
          "priceNote": "Metered daytime fare is 24–38 MAD. Station queue drivers often ask 60+ MAD flat—walk 2 min onto Avenue Hassan II to hail a moving cab using the meter.",
          "nightSurchargeNote": "+50% legal surcharge after 20:00 (36–57 MAD metered).",
          "nightSurchargePercent": 50,
          "nightMin": 36,
          "nightMax": 57,
          "fairPriceThresholdMad": 60
        },
        "durationMinutes": {
          "min": 12,
          "max": 22
        },
        "distanceKm": 4.5,
        "comfort": 3,
        "availability": "always",
        "maxPassengers": 3,
        "luggageFit": "cabin",
        "recommendedForGroups": false,
        "info": "Direct taxi ride between Gare ONCF de Marrakech and Mabrouka. Direct boulevard access.",
        "pickupPoint": "Avenue Hassan II (2 min walk outside Gare ONCF main exit)",
        "dropoffPoint": "Route de Safi / Hay Mabrouka",
        "advices": [
          {
            "id": "gare-mabrouka-queue-warning",
            "type": "scam-alert",
            "title": "Avoid the Inflated Station Queue",
            "message": "Station rank drivers often refuse the meter and demand 60–88 MAD. Walk a short block onto Avenue Hassan II and ask for \"Chaal el-compteur aafak.\""
          }
        ]
      },
      {
        "id": "gare-mabrouka-ride-app",
        "mode": "ride-app",
        "label": "Uber / Roby / InDrive",
        "tag": "No Haggling",
        "price": {
          "currency": "MAD",
          "min": 34,
          "max": 58,
          "unit": "per-ride",
          "meterExpected": false,
          "priceNote": "Walk 3–5 min away from the station taxi queue before pinning pickup to avoid friction with waiting drivers.",
          "nightSurchargePercent": 25,
          "nightMin": 43,
          "nightMax": 73
        },
        "durationMinutes": {
          "min": 14,
          "max": 26
        },
        "distanceKm": 4.5,
        "comfort": 4,
        "availability": "frequent",
        "maxPassengers": 4,
        "luggageFit": "cabin",
        "recommendedForGroups": false,
        "operatorsOrApps": [
          "Uber",
          "Roby",
          "InDrive"
        ],
        "pickupPoint": "Side boulevard off Av. Hassan II (away from taxi rank)",
        "dropoffPoint": "Route de Safi / Hay Mabrouka"
      },
      {
        "id": "gare-mabrouka-private-transfer",
        "mode": "private-transfer",
        "label": "Pre-Booked Private Station Transfer",
        "tag": "Groups / Big Bags",
        "price": {
          "currency": "MAD",
          "min": 140,
          "max": 200,
          "unit": "per-car",
          "meterExpected": false,
          "priceNote": "Fixed price per car or minivan with driver waiting outside Gare ONCF / Supratours terminal.",
          "nightSurchargePercent": 0,
          "nightMin": 140,
          "nightMax": 200
        },
        "durationMinutes": {
          "min": 12,
          "max": 22
        },
        "distanceKm": 4.5,
        "comfort": 5,
        "availability": "book-ahead",
        "maxPassengers": 6,
        "luggageFit": "large-suitcases",
        "recommendedForGroups": true,
        "pickupPoint": "Gare ONCF de Marrakech forecourt",
        "dropoffPoint": "Route de Safi / Hay Mabrouka",
        "bookingLabel": "Book private transfer"
      },
      {
        "id": "gare-mabrouka-bus",
        "mode": "city-bus",
        "label": "Marrakech City Bus (Cash Only)",
        "tag": "Cheapest",
        "price": {
          "currency": "MAD",
          "fixed": 5,
          "unit": "per-person",
          "priceNote": "5 MAD cash on city buses heading northwest toward Sidi Ghanem / Route de Safi."
        },
        "durationMinutes": {
          "min": 20,
          "max": 40
        },
        "distanceKm": 5,
        "comfort": 2,
        "availability": "daytime-only",
        "maxPassengers": 40,
        "luggageFit": "hand-bag",
        "recommendedForGroups": false,
        "pickupPoint": "Bus stop on Avenue Hassan II beside Gare ONCF",
        "dropoffPoint": "Route de Safi / Hay Mabrouka"
      }
    ],
    "taxiFareCheck": {
      "dayFairMinMad": 24,
      "dayFairMaxMad": 38,
      "nightFairMinMad": 36,
      "nightFairMaxMad": 57,
      "overchargeDayMad": 60,
      "overchargeNightMad": 88,
      "note": "Walk 2 min out onto Avenue Hassan II if station queue drivers refuse to turn on the meter."
    },
    "driverCard": {
      "destinationFrench": "Hay Mabrouka (Route de Safi)",
      "destinationArabic": "حي مبروكة (طريق آسفي)",
      "destinationPhonetic": "Hay Mabrouka",
      "nearestGateFrench": "Route de Safi / Sidi Ghanem",
      "nearestGateArabic": "طريق آسفي",
      "meterPhraseFrench": "Avec le compteur s’il vous plaît",
      "meterPhraseArabic": "شعل الكونتور عافاك أخويا"
    },
    "privateTransferRecommendedWhen": "4+ travelers, heavy suitcases, or late-night ONCF train arrivals.",
    "categoryNotes": {
      "stays": "Do NOT confuse Hay Mabrouka (Route de Safi) with Riad Mabrouka inside the Medina.",
      "eats": "Casual neighborhood eateries near Sidi Ghanem.",
      "things-to-do": "Close to the Sidi Ghanem design & artisan showroom district.",
      "shops": "Great base for visiting Sidi Ghanem decor workshops."
    }
  },
  {
    "id": "marrakech:train-station->massira-1-3",
    "cityId": "marrakech",
    "fromNeighborhood": "Marrakech Train Station (Gare ONCF)",
    "toNeighborhood": "Massira (1-3)",
    "bidirectional": true,
    "isHubRoute": true,
    "hubType": "train-station",
    "estimatedDistanceKm": 4.6,
    "summary": "About 4.6 km between Marrakech Train Station (Gare ONCF / Supratours) and Massira (1-3). A metered petit taxi costs 22–35 MAD by day (33–52 MAD after 20:00). Always insist on the meter.",
    "options": [
      {
        "id": "gare-massira-1-3-petit-taxi",
        "mode": "petit-taxi",
        "label": "Beige Petit Taxi (Metered)",
        "recommended": true,
        "tag": "Best Overall",
        "price": {
          "currency": "MAD",
          "min": 22,
          "max": 35,
          "unit": "per-ride",
          "meterExpected": true,
          "priceNote": "Metered daytime fare is 22–35 MAD. Station queue drivers often ask 55+ MAD flat—walk 2 min onto Avenue Hassan II to hail a moving cab using the meter.",
          "nightSurchargeNote": "+50% legal surcharge after 20:00 (33–52 MAD metered).",
          "nightSurchargePercent": 50,
          "nightMin": 33,
          "nightMax": 52,
          "fairPriceThresholdMad": 55
        },
        "durationMinutes": {
          "min": 12,
          "max": 20
        },
        "distanceKm": 4.6,
        "comfort": 3,
        "availability": "always",
        "maxPassengers": 3,
        "luggageFit": "cabin",
        "recommendedForGroups": false,
        "info": "Direct taxi ride between Gare ONCF de Marrakech and Massira (1-3). Direct boulevard access.",
        "pickupPoint": "Avenue Hassan II (2 min walk outside Gare ONCF main exit)",
        "dropoffPoint": "Massira 1 / Massira 3",
        "advices": [
          {
            "id": "gare-massira-1-3-queue-warning",
            "type": "scam-alert",
            "title": "Avoid the Inflated Station Queue",
            "message": "Station rank drivers often refuse the meter and demand 55–80 MAD. Walk a short block onto Avenue Hassan II and ask for \"Chaal el-compteur aafak.\""
          }
        ]
      },
      {
        "id": "gare-massira-1-3-ride-app",
        "mode": "ride-app",
        "label": "Uber / Roby / InDrive",
        "tag": "No Haggling",
        "price": {
          "currency": "MAD",
          "min": 32,
          "max": 55,
          "unit": "per-ride",
          "meterExpected": false,
          "priceNote": "Walk 3–5 min away from the station taxi queue before pinning pickup to avoid friction with waiting drivers.",
          "nightSurchargePercent": 25,
          "nightMin": 40,
          "nightMax": 69
        },
        "durationMinutes": {
          "min": 14,
          "max": 24
        },
        "distanceKm": 4.6,
        "comfort": 4,
        "availability": "frequent",
        "maxPassengers": 4,
        "luggageFit": "cabin",
        "recommendedForGroups": false,
        "operatorsOrApps": [
          "Uber",
          "Roby",
          "InDrive"
        ],
        "pickupPoint": "Side boulevard off Av. Hassan II (away from taxi rank)",
        "dropoffPoint": "Massira 1 / Massira 3"
      },
      {
        "id": "gare-massira-1-3-private-transfer",
        "mode": "private-transfer",
        "label": "Pre-Booked Private Station Transfer",
        "tag": "Groups / Big Bags",
        "price": {
          "currency": "MAD",
          "min": 130,
          "max": 185,
          "unit": "per-car",
          "meterExpected": false,
          "priceNote": "Fixed price per car or minivan with driver waiting outside Gare ONCF / Supratours terminal.",
          "nightSurchargePercent": 0,
          "nightMin": 130,
          "nightMax": 185
        },
        "durationMinutes": {
          "min": 12,
          "max": 20
        },
        "distanceKm": 4.6,
        "comfort": 5,
        "availability": "book-ahead",
        "maxPassengers": 6,
        "luggageFit": "large-suitcases",
        "recommendedForGroups": true,
        "pickupPoint": "Gare ONCF de Marrakech forecourt",
        "dropoffPoint": "Massira 1 / Massira 3",
        "bookingLabel": "Book private transfer"
      },
      {
        "id": "gare-massira-1-3-bus",
        "mode": "city-bus",
        "label": "Marrakech City Bus (Cash Only)",
        "tag": "Cheapest",
        "price": {
          "currency": "MAD",
          "fixed": 5,
          "unit": "per-person",
          "priceNote": "5 MAD cash on city buses heading west along Route d’Essaouira (Lines 5, 10, 14, 66)."
        },
        "durationMinutes": {
          "min": 20,
          "max": 38
        },
        "distanceKm": 5.1,
        "comfort": 2,
        "availability": "daytime-only",
        "maxPassengers": 40,
        "luggageFit": "hand-bag",
        "recommendedForGroups": false,
        "pickupPoint": "Bus stop on Avenue Hassan II beside Gare ONCF",
        "dropoffPoint": "Massira 1 / Massira 3"
      }
    ],
    "taxiFareCheck": {
      "dayFairMinMad": 22,
      "dayFairMaxMad": 35,
      "nightFairMinMad": 33,
      "nightFairMaxMad": 52,
      "overchargeDayMad": 55,
      "overchargeNightMad": 80,
      "note": "Walk 2 min out onto Avenue Hassan II if station queue drivers refuse to turn on the meter."
    },
    "driverCard": {
      "destinationFrench": "Hay Massira (1–3)",
      "destinationArabic": "حي المسيرة",
      "destinationPhonetic": "El-Massira",
      "nearestGateFrench": "Massira 1 / Doha Roundabout",
      "nearestGateArabic": "المسيرة 1 / مدارة الضحى",
      "meterPhraseFrench": "Avec le compteur s’il vous plaît",
      "meterPhraseArabic": "شعل الكونتور عافاك أخويا"
    },
    "privateTransferRecommendedWhen": "4+ travelers, heavy suitcases, or late-night ONCF train arrivals.",
    "categoryNotes": {
      "stays": "Name your exact sector (Massira 1, 2, or 3) so the driver takes the fastest boulevard.",
      "eats": "Popular local evening food market around Massira 1 square.",
      "things-to-do": "Massira 3 connects toward the Al Azzouzia intercity bus hub.",
      "shops": "Close to Marjane Route d’Essaouira and local markets."
    }
  },
  {
    "id": "marrakech:train-station->hay-hassani",
    "cityId": "marrakech",
    "fromNeighborhood": "Marrakech Train Station (Gare ONCF)",
    "toNeighborhood": "Hay Hassani",
    "bidirectional": true,
    "isHubRoute": true,
    "hubType": "train-station",
    "estimatedDistanceKm": 3.9,
    "summary": "About 3.9 km between Marrakech Train Station (Gare ONCF / Supratours) and Hay Hassani. A metered petit taxi costs 18–30 MAD by day (27–45 MAD after 20:00). Always insist on the meter.",
    "options": [
      {
        "id": "gare-hay-hassani-petit-taxi",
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
          "priceNote": "Metered daytime fare is 18–30 MAD. Station queue drivers often ask 48+ MAD flat—walk 2 min onto Avenue Hassan II to hail a moving cab using the meter.",
          "nightSurchargeNote": "+50% legal surcharge after 20:00 (27–45 MAD metered).",
          "nightSurchargePercent": 50,
          "nightMin": 27,
          "nightMax": 45,
          "fairPriceThresholdMad": 48
        },
        "durationMinutes": {
          "min": 10,
          "max": 18
        },
        "distanceKm": 3.9,
        "comfort": 3,
        "availability": "always",
        "maxPassengers": 3,
        "luggageFit": "cabin",
        "recommendedForGroups": false,
        "info": "Direct taxi ride between Gare ONCF de Marrakech and Hay Hassani. Direct boulevard access.",
        "pickupPoint": "Avenue Hassan II (2 min walk outside Gare ONCF main exit)",
        "dropoffPoint": "Pharmacie Hay Hassani / Complexe Culturel",
        "advices": [
          {
            "id": "gare-hay-hassani-queue-warning",
            "type": "scam-alert",
            "title": "Avoid the Inflated Station Queue",
            "message": "Station rank drivers often refuse the meter and demand 48–70 MAD. Walk a short block onto Avenue Hassan II and ask for \"Chaal el-compteur aafak.\""
          }
        ]
      },
      {
        "id": "gare-hay-hassani-ride-app",
        "mode": "ride-app",
        "label": "Uber / Roby / InDrive",
        "tag": "No Haggling",
        "price": {
          "currency": "MAD",
          "min": 28,
          "max": 50,
          "unit": "per-ride",
          "meterExpected": false,
          "priceNote": "Walk 3–5 min away from the station taxi queue before pinning pickup to avoid friction with waiting drivers.",
          "nightSurchargePercent": 25,
          "nightMin": 35,
          "nightMax": 63
        },
        "durationMinutes": {
          "min": 12,
          "max": 22
        },
        "distanceKm": 3.9,
        "comfort": 4,
        "availability": "frequent",
        "maxPassengers": 4,
        "luggageFit": "cabin",
        "recommendedForGroups": false,
        "operatorsOrApps": [
          "Uber",
          "Roby",
          "InDrive"
        ],
        "pickupPoint": "Side boulevard off Av. Hassan II (away from taxi rank)",
        "dropoffPoint": "Pharmacie Hay Hassani / Complexe Culturel"
      },
      {
        "id": "gare-hay-hassani-private-transfer",
        "mode": "private-transfer",
        "label": "Pre-Booked Private Station Transfer",
        "tag": "Groups / Big Bags",
        "price": {
          "currency": "MAD",
          "min": 120,
          "max": 175,
          "unit": "per-car",
          "meterExpected": false,
          "priceNote": "Fixed price per car or minivan with driver waiting outside Gare ONCF / Supratours terminal.",
          "nightSurchargePercent": 0,
          "nightMin": 120,
          "nightMax": 175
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
        "pickupPoint": "Gare ONCF de Marrakech forecourt",
        "dropoffPoint": "Pharmacie Hay Hassani / Complexe Culturel",
        "bookingLabel": "Book private transfer"
      },
      {
        "id": "gare-hay-hassani-bus",
        "mode": "city-bus",
        "label": "Marrakech City Bus (Cash Only)",
        "tag": "Cheapest",
        "price": {
          "currency": "MAD",
          "fixed": 5,
          "unit": "per-person",
          "priceNote": "5 MAD cash on city buses west along Avenue d’Essaouira (Lines 6, 22, 27, 66)."
        },
        "durationMinutes": {
          "min": 18,
          "max": 36
        },
        "distanceKm": 4.4,
        "comfort": 2,
        "availability": "daytime-only",
        "maxPassengers": 40,
        "luggageFit": "hand-bag",
        "recommendedForGroups": false,
        "pickupPoint": "Bus stop on Avenue Hassan II beside Gare ONCF",
        "dropoffPoint": "Pharmacie Hay Hassani / Complexe Culturel"
      }
    ],
    "taxiFareCheck": {
      "dayFairMinMad": 18,
      "dayFairMaxMad": 30,
      "nightFairMinMad": 27,
      "nightFairMaxMad": 45,
      "overchargeDayMad": 48,
      "overchargeNightMad": 70,
      "note": "Walk 2 min out onto Avenue Hassan II if station queue drivers refuse to turn on the meter."
    },
    "driverCard": {
      "destinationFrench": "Hay Hassani (Marrakech)",
      "destinationArabic": "الحي الحسني (مراكش)",
      "destinationPhonetic": "Hay Hassani",
      "nearestGateFrench": "Pharmacie Hay Hassani",
      "nearestGateArabic": "صيدلية الحي الحسني",
      "meterPhraseFrench": "Avec le compteur s’il vous plaît",
      "meterPhraseArabic": "شعل الكونتور عافاك أخويا"
    },
    "privateTransferRecommendedWhen": "4+ travelers, heavy suitcases, or late-night ONCF train arrivals.",
    "categoryNotes": {
      "stays": "Residential district west of the station with smooth door-to-door car access.",
      "eats": "Affordable Moroccan bakeries and neighborhood cafés.",
      "things-to-do": "Residential quarter around the Hay Hassani Cultural Complex.",
      "shops": "Local daily produce markets and small neighborhood stores."
    }
  },
  {
    "id": "marrakech:train-station->mhamid",
    "cityId": "marrakech",
    "fromNeighborhood": "Marrakech Train Station (Gare ONCF)",
    "toNeighborhood": "M’hamid",
    "bidirectional": true,
    "isHubRoute": true,
    "hubType": "train-station",
    "estimatedDistanceKm": 5.5,
    "summary": "About 5.5 km between Marrakech Train Station (Gare ONCF / Supratours) and M’hamid. A metered petit taxi costs 25–42 MAD by day (38–63 MAD after 20:00). Always insist on the meter.",
    "options": [
      {
        "id": "gare-mhamid-petit-taxi",
        "mode": "petit-taxi",
        "label": "Beige Petit Taxi (Metered)",
        "recommended": true,
        "tag": "Best Overall",
        "price": {
          "currency": "MAD",
          "min": 25,
          "max": 42,
          "unit": "per-ride",
          "meterExpected": true,
          "priceNote": "Metered daytime fare is 25–42 MAD. Station queue drivers often ask 65+ MAD flat—walk 2 min onto Avenue Hassan II to hail a moving cab using the meter.",
          "nightSurchargeNote": "+50% legal surcharge after 20:00 (38–63 MAD metered).",
          "nightSurchargePercent": 50,
          "nightMin": 38,
          "nightMax": 63,
          "fairPriceThresholdMad": 65
        },
        "durationMinutes": {
          "min": 14,
          "max": 24
        },
        "distanceKm": 5.5,
        "comfort": 3,
        "availability": "always",
        "maxPassengers": 3,
        "luggageFit": "cabin",
        "recommendedForGroups": false,
        "info": "Direct taxi ride between Gare ONCF de Marrakech and M’hamid. Direct wide-road access.",
        "pickupPoint": "Avenue Hassan II (2 min walk outside Gare ONCF main exit)",
        "dropoffPoint": "Qouas / M’hamid 3 / M’hamid 9",
        "advices": [
          {
            "id": "gare-mhamid-queue-warning",
            "type": "scam-alert",
            "title": "Avoid the Inflated Station Queue",
            "message": "Station rank drivers often refuse the meter and demand 65–95 MAD. Walk a short block onto Avenue Hassan II and ask for \"Chaal el-compteur aafak.\""
          }
        ]
      },
      {
        "id": "gare-mhamid-ride-app",
        "mode": "ride-app",
        "label": "Uber / Roby / InDrive",
        "tag": "No Haggling",
        "price": {
          "currency": "MAD",
          "min": 35,
          "max": 62,
          "unit": "per-ride",
          "meterExpected": false,
          "priceNote": "Walk 3–5 min away from the station taxi queue before pinning pickup to avoid friction with waiting drivers.",
          "nightSurchargePercent": 25,
          "nightMin": 44,
          "nightMax": 78
        },
        "durationMinutes": {
          "min": 16,
          "max": 28
        },
        "distanceKm": 5.5,
        "comfort": 4,
        "availability": "frequent",
        "maxPassengers": 4,
        "luggageFit": "cabin",
        "recommendedForGroups": false,
        "operatorsOrApps": [
          "Uber",
          "Roby",
          "InDrive"
        ],
        "pickupPoint": "Side boulevard off Av. Hassan II (away from taxi rank)",
        "dropoffPoint": "Qouas / M’hamid 3 / M’hamid 9"
      },
      {
        "id": "gare-mhamid-private-transfer",
        "mode": "private-transfer",
        "label": "Pre-Booked Private Station Transfer",
        "tag": "Groups / Big Bags",
        "price": {
          "currency": "MAD",
          "min": 140,
          "max": 200,
          "unit": "per-car",
          "meterExpected": false,
          "priceNote": "Fixed price per car or minivan with driver waiting outside Gare ONCF / Supratours terminal.",
          "nightSurchargePercent": 0,
          "nightMin": 140,
          "nightMax": 200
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
        "pickupPoint": "Gare ONCF de Marrakech forecourt",
        "dropoffPoint": "Qouas / M’hamid 3 / M’hamid 9",
        "bookingLabel": "Book private transfer"
      },
      {
        "id": "gare-mhamid-bus",
        "mode": "city-bus",
        "label": "Marrakech City Bus (Cash Only)",
        "tag": "Cheapest",
        "price": {
          "currency": "MAD",
          "fixed": 5,
          "unit": "per-person",
          "priceNote": "5 MAD cash on city buses heading southwest past the airport toward M’hamid (Lines 11, 12)."
        },
        "durationMinutes": {
          "min": 22,
          "max": 42
        },
        "distanceKm": 6,
        "comfort": 2,
        "availability": "daytime-only",
        "maxPassengers": 40,
        "luggageFit": "hand-bag",
        "recommendedForGroups": false,
        "pickupPoint": "Bus stop on Avenue Hassan II beside Gare ONCF",
        "dropoffPoint": "Qouas / M’hamid 3 / M’hamid 9"
      }
    ],
    "taxiFareCheck": {
      "dayFairMinMad": 25,
      "dayFairMaxMad": 42,
      "nightFairMinMad": 38,
      "nightFairMaxMad": 63,
      "overchargeDayMad": 65,
      "overchargeNightMad": 95,
      "note": "Walk 2 min out onto Avenue Hassan II if station queue drivers refuse to turn on the meter."
    },
    "driverCard": {
      "destinationFrench": "Quartier M’hamid",
      "destinationArabic": "حي المحاميد",
      "destinationPhonetic": "El-Mhamid",
      "nearestGateFrench": "Qouas / M’hamid 3 / M’hamid 9",
      "nearestGateArabic": "القواس / المحاميد 3",
      "meterPhraseFrench": "Avec le compteur s’il vous plaît",
      "meterPhraseArabic": "شعل الكونتور عافاك أخويا"
    },
    "privateTransferRecommendedWhen": "4+ travelers, heavy suitcases, or late-night ONCF train arrivals.",
    "categoryNotes": {
      "stays": "Very close to Menara Airport—specify M’hamid sector (Qouas, 3, or 9 / Berradi 2).",
      "eats": "Lively everyday cafés and grill shops along main M’hamid avenues.",
      "things-to-do": "Urban residential district (do not confuse with desert village M’hamid El Ghizlane).",
      "shops": "Busy local markets and discount stores along the avenue."
    }
  },
  {
    "id": "marrakech:train-station->socoma",
    "cityId": "marrakech",
    "fromNeighborhood": "Marrakech Train Station (Gare ONCF)",
    "toNeighborhood": "Socoma",
    "bidirectional": true,
    "isHubRoute": true,
    "hubType": "train-station",
    "estimatedDistanceKm": 6.2,
    "summary": "About 6.2 km between Marrakech Train Station (Gare ONCF / Supratours) and Socoma. A metered petit taxi costs 28–46 MAD by day (42–69 MAD after 20:00). Always insist on the meter.",
    "options": [
      {
        "id": "gare-socoma-petit-taxi",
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
          "priceNote": "Metered daytime fare is 28–46 MAD. Station queue drivers often ask 70+ MAD flat—walk 2 min onto Avenue Hassan II to hail a moving cab using the meter.",
          "nightSurchargeNote": "+50% legal surcharge after 20:00 (42–69 MAD metered).",
          "nightSurchargePercent": 50,
          "nightMin": 42,
          "nightMax": 69,
          "fairPriceThresholdMad": 70
        },
        "durationMinutes": {
          "min": 15,
          "max": 26
        },
        "distanceKm": 6.2,
        "comfort": 3,
        "availability": "always",
        "maxPassengers": 3,
        "luggageFit": "cabin",
        "recommendedForGroups": false,
        "info": "Direct taxi ride between Gare ONCF de Marrakech and Socoma. Direct boulevard access.",
        "pickupPoint": "Avenue Hassan II (2 min walk outside Gare ONCF main exit)",
        "dropoffPoint": "Mosquée Socoma / Terminus",
        "advices": [
          {
            "id": "gare-socoma-queue-warning",
            "type": "scam-alert",
            "title": "Avoid the Inflated Station Queue",
            "message": "Station rank drivers often refuse the meter and demand 70–102 MAD. Walk a short block onto Avenue Hassan II and ask for \"Chaal el-compteur aafak.\""
          }
        ]
      },
      {
        "id": "gare-socoma-ride-app",
        "mode": "ride-app",
        "label": "Uber / Roby / InDrive",
        "tag": "No Haggling",
        "price": {
          "currency": "MAD",
          "min": 38,
          "max": 66,
          "unit": "per-ride",
          "meterExpected": false,
          "priceNote": "Walk 3–5 min away from the station taxi queue before pinning pickup to avoid friction with waiting drivers.",
          "nightSurchargePercent": 25,
          "nightMin": 48,
          "nightMax": 83
        },
        "durationMinutes": {
          "min": 17,
          "max": 30
        },
        "distanceKm": 6.2,
        "comfort": 4,
        "availability": "frequent",
        "maxPassengers": 4,
        "luggageFit": "cabin",
        "recommendedForGroups": false,
        "operatorsOrApps": [
          "Uber",
          "Roby",
          "InDrive"
        ],
        "pickupPoint": "Side boulevard off Av. Hassan II (away from taxi rank)",
        "dropoffPoint": "Mosquée Socoma / Terminus"
      },
      {
        "id": "gare-socoma-private-transfer",
        "mode": "private-transfer",
        "label": "Pre-Booked Private Station Transfer",
        "tag": "Groups / Big Bags",
        "price": {
          "currency": "MAD",
          "min": 150,
          "max": 210,
          "unit": "per-car",
          "meterExpected": false,
          "priceNote": "Fixed price per car or minivan with driver waiting outside Gare ONCF / Supratours terminal.",
          "nightSurchargePercent": 0,
          "nightMin": 150,
          "nightMax": 210
        },
        "durationMinutes": {
          "min": 15,
          "max": 26
        },
        "distanceKm": 6.2,
        "comfort": 5,
        "availability": "book-ahead",
        "maxPassengers": 6,
        "luggageFit": "large-suitcases",
        "recommendedForGroups": true,
        "pickupPoint": "Gare ONCF de Marrakech forecourt",
        "dropoffPoint": "Mosquée Socoma / Terminus",
        "bookingLabel": "Book private transfer"
      },
      {
        "id": "gare-socoma-bus",
        "mode": "city-bus",
        "label": "Marrakech City Bus (Cash Only)",
        "tag": "Cheapest",
        "price": {
          "currency": "MAD",
          "fixed": 5,
          "unit": "per-person",
          "priceNote": "5 MAD cash on city buses running west past Massira toward Socoma."
        },
        "durationMinutes": {
          "min": 23,
          "max": 44
        },
        "distanceKm": 6.7,
        "comfort": 2,
        "availability": "daytime-only",
        "maxPassengers": 40,
        "luggageFit": "hand-bag",
        "recommendedForGroups": false,
        "pickupPoint": "Bus stop on Avenue Hassan II beside Gare ONCF",
        "dropoffPoint": "Mosquée Socoma / Terminus"
      }
    ],
    "taxiFareCheck": {
      "dayFairMinMad": 28,
      "dayFairMaxMad": 46,
      "nightFairMinMad": 42,
      "nightFairMaxMad": 69,
      "overchargeDayMad": 70,
      "overchargeNightMad": 102,
      "note": "Walk 2 min out onto Avenue Hassan II if station queue drivers refuse to turn on the meter."
    },
    "driverCard": {
      "destinationFrench": "Quartier Socoma",
      "destinationArabic": "حي صوكوما",
      "destinationPhonetic": "Socoma",
      "nearestGateFrench": "Mosquée Socoma",
      "nearestGateArabic": "مسجد صوكوما",
      "meterPhraseFrench": "Avec le compteur s’il vous plaît",
      "meterPhraseArabic": "شعل الكونتور عافاك أخويا"
    },
    "privateTransferRecommendedWhen": "4+ travelers, heavy suitcases, or late-night ONCF train arrivals.",
    "categoryNotes": {
      "stays": "Modern western apartments with direct taxi access—pin your exact residence.",
      "eats": "Quiet local cafés and neighborhood bakeries.",
      "things-to-do": "Residential outer district on Marrakech’s western edge.",
      "shops": "Local markets serve day-to-day essentials."
    }
  },
  {
    "id": "marrakech:train-station->iziki",
    "cityId": "marrakech",
    "fromNeighborhood": "Marrakech Train Station (Gare ONCF)",
    "toNeighborhood": "Iziki",
    "bidirectional": true,
    "isHubRoute": true,
    "hubType": "train-station",
    "estimatedDistanceKm": 5.7,
    "summary": "About 5.7 km between Marrakech Train Station (Gare ONCF / Supratours) and Iziki. A metered petit taxi costs 26–42 MAD by day (39–63 MAD after 20:00). Always insist on the meter.",
    "options": [
      {
        "id": "gare-iziki-petit-taxi",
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
          "priceNote": "Metered daytime fare is 26–42 MAD. Station queue drivers often ask 65+ MAD flat—walk 2 min onto Avenue Hassan II to hail a moving cab using the meter.",
          "nightSurchargeNote": "+50% legal surcharge after 20:00 (39–63 MAD metered).",
          "nightSurchargePercent": 50,
          "nightMin": 39,
          "nightMax": 63,
          "fairPriceThresholdMad": 65
        },
        "durationMinutes": {
          "min": 14,
          "max": 24
        },
        "distanceKm": 5.7,
        "comfort": 3,
        "availability": "always",
        "maxPassengers": 3,
        "luggageFit": "cabin",
        "recommendedForGroups": false,
        "info": "Direct taxi ride between Gare ONCF de Marrakech and Iziki. Direct boulevard access.",
        "pickupPoint": "Avenue Hassan II (2 min walk outside Gare ONCF main exit)",
        "dropoffPoint": "Iziki 1 / Ferran Trab",
        "advices": [
          {
            "id": "gare-iziki-queue-warning",
            "type": "scam-alert",
            "title": "Avoid the Inflated Station Queue",
            "message": "Station rank drivers often refuse the meter and demand 65–95 MAD. Walk a short block onto Avenue Hassan II and ask for \"Chaal el-compteur aafak.\""
          }
        ]
      },
      {
        "id": "gare-iziki-ride-app",
        "mode": "ride-app",
        "label": "Uber / Roby / InDrive",
        "tag": "No Haggling",
        "price": {
          "currency": "MAD",
          "min": 36,
          "max": 62,
          "unit": "per-ride",
          "meterExpected": false,
          "priceNote": "Walk 3–5 min away from the station taxi queue before pinning pickup to avoid friction with waiting drivers.",
          "nightSurchargePercent": 25,
          "nightMin": 45,
          "nightMax": 78
        },
        "durationMinutes": {
          "min": 16,
          "max": 28
        },
        "distanceKm": 5.7,
        "comfort": 4,
        "availability": "frequent",
        "maxPassengers": 4,
        "luggageFit": "cabin",
        "recommendedForGroups": false,
        "operatorsOrApps": [
          "Uber",
          "Roby",
          "InDrive"
        ],
        "pickupPoint": "Side boulevard off Av. Hassan II (away from taxi rank)",
        "dropoffPoint": "Iziki 1 / Ferran Trab"
      },
      {
        "id": "gare-iziki-private-transfer",
        "mode": "private-transfer",
        "label": "Pre-Booked Private Station Transfer",
        "tag": "Groups / Big Bags",
        "price": {
          "currency": "MAD",
          "min": 145,
          "max": 205,
          "unit": "per-car",
          "meterExpected": false,
          "priceNote": "Fixed price per car or minivan with driver waiting outside Gare ONCF / Supratours terminal.",
          "nightSurchargePercent": 0,
          "nightMin": 145,
          "nightMax": 205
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
        "pickupPoint": "Gare ONCF de Marrakech forecourt",
        "dropoffPoint": "Iziki 1 / Ferran Trab",
        "bookingLabel": "Book private transfer"
      },
      {
        "id": "gare-iziki-bus",
        "mode": "city-bus",
        "label": "Marrakech City Bus (Cash Only)",
        "tag": "Cheapest",
        "price": {
          "currency": "MAD",
          "fixed": 5,
          "unit": "per-person",
          "priceNote": "5 MAD cash on city buses running west toward Iziki / Massira."
        },
        "durationMinutes": {
          "min": 22,
          "max": 42
        },
        "distanceKm": 6.2,
        "comfort": 2,
        "availability": "daytime-only",
        "maxPassengers": 40,
        "luggageFit": "hand-bag",
        "recommendedForGroups": false,
        "pickupPoint": "Bus stop on Avenue Hassan II beside Gare ONCF",
        "dropoffPoint": "Iziki 1 / Ferran Trab"
      }
    ],
    "taxiFareCheck": {
      "dayFairMinMad": 26,
      "dayFairMaxMad": 42,
      "nightFairMinMad": 39,
      "nightFairMaxMad": 63,
      "overchargeDayMad": 65,
      "overchargeNightMad": 95,
      "note": "Walk 2 min out onto Avenue Hassan II if station queue drivers refuse to turn on the meter."
    },
    "driverCard": {
      "destinationFrench": "Quartier Iziki",
      "destinationArabic": "حي إيزيكي",
      "destinationPhonetic": "Iziki",
      "nearestGateFrench": "Iziki 1 / Ferran Trab",
      "nearestGateArabic": "إيزيكي 1",
      "meterPhraseFrench": "Avec le compteur s’il vous plaît",
      "meterPhraseArabic": "شعل الكونتور عافاك أخويا"
    },
    "privateTransferRecommendedWhen": "4+ travelers, heavy suitcases, or late-night ONCF train arrivals.",
    "categoryNotes": {
      "stays": "Direct car access to residential flats west of Menara.",
      "eats": "Neighborhood snack bars and casual Moroccan cafés.",
      "things-to-do": "Quiet residential area away from tourist crowds.",
      "shops": "Local daily markets and convenience stores."
    }
  },
  {
    "id": "marrakech:train-station->azli",
    "cityId": "marrakech",
    "fromNeighborhood": "Marrakech Train Station (Gare ONCF)",
    "toNeighborhood": "Azli",
    "bidirectional": true,
    "isHubRoute": true,
    "hubType": "train-station",
    "estimatedDistanceKm": 5.2,
    "summary": "About 5.2 km between Marrakech Train Station (Gare ONCF / Supratours) and Azli. A metered petit taxi costs 24–38 MAD by day (36–57 MAD after 20:00). Always insist on the meter.",
    "options": [
      {
        "id": "gare-azli-petit-taxi",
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
          "priceNote": "Metered daytime fare is 24–38 MAD. Station queue drivers often ask 60+ MAD flat—walk 2 min onto Avenue Hassan II to hail a moving cab using the meter.",
          "nightSurchargeNote": "+50% legal surcharge after 20:00 (36–57 MAD metered).",
          "nightSurchargePercent": 50,
          "nightMin": 36,
          "nightMax": 57,
          "fairPriceThresholdMad": 60
        },
        "durationMinutes": {
          "min": 13,
          "max": 22
        },
        "distanceKm": 5.2,
        "comfort": 3,
        "availability": "always",
        "maxPassengers": 3,
        "luggageFit": "cabin",
        "recommendedForGroups": false,
        "info": "Direct taxi ride between Gare ONCF de Marrakech and Azli. Direct boulevard access.",
        "pickupPoint": "Avenue Hassan II (2 min walk outside Gare ONCF main exit)",
        "dropoffPoint": "Souk Azli / Azli Sud",
        "advices": [
          {
            "id": "gare-azli-queue-warning",
            "type": "scam-alert",
            "title": "Avoid the Inflated Station Queue",
            "message": "Station rank drivers often refuse the meter and demand 60–88 MAD. Walk a short block onto Avenue Hassan II and ask for \"Chaal el-compteur aafak.\""
          }
        ]
      },
      {
        "id": "gare-azli-ride-app",
        "mode": "ride-app",
        "label": "Uber / Roby / InDrive",
        "tag": "No Haggling",
        "price": {
          "currency": "MAD",
          "min": 34,
          "max": 58,
          "unit": "per-ride",
          "meterExpected": false,
          "priceNote": "Walk 3–5 min away from the station taxi queue before pinning pickup to avoid friction with waiting drivers.",
          "nightSurchargePercent": 25,
          "nightMin": 43,
          "nightMax": 73
        },
        "durationMinutes": {
          "min": 15,
          "max": 26
        },
        "distanceKm": 5.2,
        "comfort": 4,
        "availability": "frequent",
        "maxPassengers": 4,
        "luggageFit": "cabin",
        "recommendedForGroups": false,
        "operatorsOrApps": [
          "Uber",
          "Roby",
          "InDrive"
        ],
        "pickupPoint": "Side boulevard off Av. Hassan II (away from taxi rank)",
        "dropoffPoint": "Souk Azli / Azli Sud"
      },
      {
        "id": "gare-azli-private-transfer",
        "mode": "private-transfer",
        "label": "Pre-Booked Private Station Transfer",
        "tag": "Groups / Big Bags",
        "price": {
          "currency": "MAD",
          "min": 140,
          "max": 195,
          "unit": "per-car",
          "meterExpected": false,
          "priceNote": "Fixed price per car or minivan with driver waiting outside Gare ONCF / Supratours terminal.",
          "nightSurchargePercent": 0,
          "nightMin": 140,
          "nightMax": 195
        },
        "durationMinutes": {
          "min": 13,
          "max": 22
        },
        "distanceKm": 5.2,
        "comfort": 5,
        "availability": "book-ahead",
        "maxPassengers": 6,
        "luggageFit": "large-suitcases",
        "recommendedForGroups": true,
        "pickupPoint": "Gare ONCF de Marrakech forecourt",
        "dropoffPoint": "Souk Azli / Azli Sud",
        "bookingLabel": "Book private transfer"
      },
      {
        "id": "gare-azli-bus",
        "mode": "city-bus",
        "label": "Marrakech City Bus (Cash Only)",
        "tag": "Cheapest",
        "price": {
          "currency": "MAD",
          "fixed": 5,
          "unit": "per-person",
          "priceNote": "5 MAD cash on city buses running west via Route d’Essaouira / Azli."
        },
        "durationMinutes": {
          "min": 21,
          "max": 40
        },
        "distanceKm": 5.7,
        "comfort": 2,
        "availability": "daytime-only",
        "maxPassengers": 40,
        "luggageFit": "hand-bag",
        "recommendedForGroups": false,
        "pickupPoint": "Bus stop on Avenue Hassan II beside Gare ONCF",
        "dropoffPoint": "Souk Azli / Azli Sud"
      }
    ],
    "taxiFareCheck": {
      "dayFairMinMad": 24,
      "dayFairMaxMad": 38,
      "nightFairMinMad": 36,
      "nightFairMaxMad": 57,
      "overchargeDayMad": 60,
      "overchargeNightMad": 88,
      "note": "Walk 2 min out onto Avenue Hassan II if station queue drivers refuse to turn on the meter."
    },
    "driverCard": {
      "destinationFrench": "Quartier Azli",
      "destinationArabic": "حي أزلي",
      "destinationPhonetic": "Azli",
      "nearestGateFrench": "Souk Azli / Azli Sud",
      "nearestGateArabic": "سوق أزلي",
      "meterPhraseFrench": "Avec le compteur s’il vous plaît",
      "meterPhraseArabic": "شعل الكونتور عافاك أخويا"
    },
    "privateTransferRecommendedWhen": "4+ travelers, heavy suitcases, or late-night ONCF train arrivals.",
    "categoryNotes": {
      "stays": "Spacious local apartments with direct taxi curb drop-off.",
      "eats": "Budget local street snacks and cafés near Souk Azli.",
      "things-to-do": "Everyday residential district southwest of Massira.",
      "shops": "Souk Azli offers inexpensive local produce and household goods."
    }
  },
  {
    "id": "marrakech:menara-airport->train-station",
    "cityId": "marrakech",
    "fromNeighborhood": "Menara Airport (RAK)",
    "toNeighborhood": "Marrakech Train Station (Gare ONCF)",
    "bidirectional": true,
    "isHubRoute": true,
    "hubType": "airport",
    "estimatedDistanceKm": 4.8,
    "summary": "Direct 4.8 km link between Marrakech Menara Airport (RAK) and Gare ONCF / Supratours hub (10–20 min by car). Line 19 Airport Shuttle stops directly at the train station for 30 MAD cash; official airport taxis cost 90–120 MAD day (+50% night).",
    "options": [
      {
        "id": "rak-gare-bus19",
        "mode": "shuttle",
        "label": "Airport Shuttle Bus Line 19 (Direct)",
        "recommended": true,
        "tag": "Best Value",
        "price": {
          "currency": "MAD",
          "fixed": 30,
          "unit": "per-person",
          "priceNote": "30 MAD one-way / 50 MAD return cash directly between RAK Arrivals and Gare ONCF Train Station (every 20–30 min, ~06:00–23:30).",
          "nightSurchargeNote": "No reliable late-night bus after ~23:30.",
          "nightSurchargePercent": 0
        },
        "durationMinutes": {
          "min": 15,
          "max": 25
        },
        "distanceKm": 5.2,
        "comfort": 3,
        "availability": "frequent",
        "maxPassengers": 40,
        "luggageFit": "cabin",
        "recommendedForGroups": false,
        "operatorsOrApps": [
          "Line 19 Airport Shuttle (Cash only)"
        ],
        "pickupPoint": "Marked Line 19 stop past RAK taxi rank / outside Gare ONCF",
        "dropoffPoint": "Gare ONCF de Marrakech / RAK Arrivals Terminal"
      },
      {
        "id": "rak-gare-official-taxi",
        "mode": "petit-taxi",
        "label": "Official Airport / Metered Taxi",
        "tag": "Fastest",
        "price": {
          "currency": "MAD",
          "min": 90,
          "max": 120,
          "unit": "per-ride",
          "meterExpected": false,
          "priceNote": "From RAK, buy a fixed ticket at the Arrivals desk (90–120 MAD day). Heading FROM the train station TO the airport, hail a moving cab on Av. Hassan II and negotiate/use meter (~70–100 MAD day).",
          "nightSurchargeNote": "+50% after 20:00 (135–180 MAD).",
          "nightSurchargePercent": 50,
          "nightMin": 135,
          "nightMax": 180,
          "fairPriceThresholdMad": 160
        },
        "durationMinutes": {
          "min": 10,
          "max": 18
        },
        "distanceKm": 4.8,
        "comfort": 4,
        "availability": "always",
        "maxPassengers": 3,
        "luggageFit": "cabin",
        "recommendedForGroups": false,
        "pickupPoint": "RAK Official Taxi Desk / Av. Hassan II outside Gare ONCF",
        "dropoffPoint": "Gare ONCF Forecourt / RAK Departures"
      },
      {
        "id": "rak-gare-private-transfer",
        "mode": "private-transfer",
        "label": "Pre-Booked Private Hub Transfer",
        "tag": "Groups / Big Bags",
        "price": {
          "currency": "MAD",
          "min": 140,
          "max": 200,
          "unit": "per-car",
          "meterExpected": false,
          "priceNote": "Ideal for tight train-to-flight connections or groups carrying large luggage.",
          "nightSurchargePercent": 0,
          "nightMin": 140,
          "nightMax": 200
        },
        "durationMinutes": {
          "min": 10,
          "max": 18
        },
        "distanceKm": 4.8,
        "comfort": 5,
        "availability": "book-ahead",
        "maxPassengers": 6,
        "luggageFit": "large-suitcases",
        "recommendedForGroups": true,
        "pickupPoint": "RAK Arrivals Hall (name sign) or Gare ONCF forecourt",
        "dropoffPoint": "Gare ONCF / RAK Terminal Departures",
        "bookingLabel": "Book private transfer"
      }
    ],
    "taxiFareCheck": {
      "dayFairMinMad": 90,
      "dayFairMaxMad": 120,
      "nightFairMinMad": 135,
      "nightFairMaxMad": 180,
      "overchargeDayMad": 160,
      "overchargeNightMad": 220,
      "officialFixedMad": 100,
      "note": "From RAK to the station, Line 19 costs just 30 MAD and drops directly outside Gare ONCF."
    },
    "driverCard": {
      "destinationFrench": "Gare ONCF de Marrakech (Guéliz)",
      "destinationArabic": "محطة القطار مراكش (كليز)",
      "destinationPhonetic": "Mahattat el-Qitar Marrakech",
      "nearestGateFrench": "Avenue Hassan II / Supratours",
      "nearestGateArabic": "شارع الحسن الثاني / سوبراتور",
      "meterPhraseFrench": "Directement à la gare ONCF s’il vous plaît",
      "meterPhraseArabic": "لمحطة القطار عافاك أخويا"
    },
    "privateTransferRecommendedWhen": "Tight flight-to-train transfers, 4+ travelers, or heavy suitcases.",
    "categoryNotes": {
      "stays": "Ideal bridge for travelers connecting by ONCF train to Casablanca, Rabat, Fès, or Tangier.",
      "eats": "Several cafés sit directly opposite Gare ONCF on Avenue Hassan II.",
      "things-to-do": "Fast link between flights and Supratours coaches heading to Essaouira or Agadir.",
      "shops": "ATM and SIM kiosks are available inside both Menara Airport and Gare ONCF."
    }
  }
];
