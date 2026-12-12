Marrakech (cityId: marrakech) | 24 neighborhoods | 276 pairs ===
import type {
  CityTransportProfile,
  NeighborhoodZoneGroup,
  NeighborhoodRoute,
  CityToCityRoute,
} from '../schema';

export const RESEARCHED_CITY_PROFILE: Record<string, CityTransportProfile> = {
  marrakech: {
    cityId: 'marrakech',
    cityName: 'Marrakech',
    petitTaxi: {
      colorName: 'Beige / Ochre-Cream',
      colorHex: '#E5D3B3',
      hasMeter: true,
      meterStartMad: 2.5,
      minFareDayMad: 7,
      minFareNightMad: 10.5,
      nightSurchargePercent: 50,
      maxPassengers: 3,
      notes:
        'Officially metered within city limits (min 7 MAD day, ~10.50 MAD night from 20:00 to 06:00). On the ground, taxis parked near Jemaa el-Fna, Koutoubia, and Bab Doukkala routinely refuse the meter and quote tourists 30–60 MAD for short hops. Walk 100 m away from tourist ranks and hail a moving taxi saying "Compteur, afak" (Meter, please). Shared rides with locals heading the same direction are normal unless you negotiate a private flat fare.',
    },
    rideApps: {
      available: true,
      apps: ['inDrive', 'Uber', 'Roby', 'Careem'],
      statusNote:
        'inDrive is the most widely used app (passenger proposes a cash fare, typically 15–30 MAD for short Medina-edge rides), though drivers operate without commercial taxi licences and face hostility from official taxi ranks near Koutoubia and Jemaa el-Fna—always set pickup 1–2 blocks off main ranks. Uber relaunched in Marrakech in late Nov 2025 using licensed transport operators (upfront pricing, higher fares). Roby (roby.taxi) dispatches licensed beige taxis at official metered rates plus a ~15 MAD service fee. Careem coverage in Marrakech is patchy compared to Casablanca/Rabat—check live availability in-app.',
    },
    publicTransit: {
      hasTram: false,
      hasCityBus: true,
      ticketPriceMad: 5,
      notes:
        'No tramway. City buses transitioned from ALSA to Marrakech Hafila (operated by Supratours/ONCF) in Dec 2025. Standard urban routes cost 4–5 MAD paid in cash/coins on board; Airport Shuttle Line 19 costs 30 MAD and should not be used for short intra-city hops. Stops are not announced aloud—ask the driver or check live GPS before alighting.',
    },
    hubs: [
      {
        id: 'arset-el-bilk',
        name: 'Arset El Bilk / Place Foucauld (Koutoubia Bus & Taxi Hub)',
        type: 'grand-taxi-stand',
        neighborhood: 'Jemaa el-Fna',
        info: 'Main vehicle perimeter right beside Jemaa el-Fna and Koutoubia Mosque. Serves Marrakech Hafila city buses, Line 19 airport bus, calèche stands, and petit taxis.',
      },
      {
        id: 'bab-doukkala-hub',
        name: 'Place Bab Doukkala Transit Hub',
        type: 'grand-taxi-stand',
        neighborhood: 'Bab Doukkala',
        info: 'Important western Medina gate with city buses, petit taxis, and suburban grand taxis. Note: intercity coach departures permanently moved out of Bab Doukkala bus station to Al Azzouzia in July 2026.',
      },
      {
        id: 'al-azzouzia-bus',
        name: 'Gare Routière d’Al Azzouzia',
        type: 'bus-terminal',
        neighborhood: 'Al Azzouzia',
        info: 'New main Marrakech intercity bus terminal (12 km northwest of the Medina), replacing Bab Doukkala station as of July 2026.',
      },
      {
        id: 'marrakech-oncf',
        name: 'Marrakech ONCF Railway Station',
        type: 'train-station',
        neighborhood: 'Gueliz / Hivernage',
        info: 'Main national rail terminal ~3 km northwest of Jemaa el-Fna. CTM and Supratours intercity coach offices sit nearby.',
      },
      {
        id: 'rak-airport',
        name: 'Marrakech Menara Airport (RAK)',
        type: 'airport',
        neighborhood: 'Menara',
        info: 'Located ~6 km southwest of the Medina. Fixed official taxi rank rates (70–150 MAD day, +50% night) or 30 MAD Line 19 shuttle bus to Arset El Bilk / Bab Doukkala.',
      },
    ],
    generalGuides: [
      {
        stepNumber: 1,
        title: 'Identify Vehicle Access vs Pedestrian Alleys',
        description:
          'Most of the inner Medina (Mouassine, souks, inner Mellah) is car-free. Taxis and ride-apps drop you at perimeter gates or squares (Koutoubia/Arset El Bilk, Dar El Bacha, Place des Ferblantiers, Bab Agnaou, Bab Doukkala), leaving a 2–10 minute walk to riads and shops.',
      },
      {
        stepNumber: 2,
        title: 'Hail Moving Petit Taxis & Lock the Meter',
        description:
          'Bypass parked taxis at Jemaa el-Fna ranks where drivers quote tourist flat rates. Step onto a moving avenue (Avenue Mohammed V, Rue de la Koutoubia, Avenue El Mouahidine), flag an empty beige cab, and confirm "Compteur, afak" before closing the door.',
      },
      {
        stepNumber: 3,
        title: 'Carry Small Coins and 20 MAD Notes',
        description:
          'City buses (4–5 MAD) and short petit taxi rides (10–25 MAD) are cash-only. Drivers frequently claim they cannot break 100 or 200 MAD bills.',
      },
    ],
    generalAdvices: [
      {
        id: 'mk-advice-meter',
        type: 'scam-alert',
        title: 'Parked Rank Drivers vs Moving Taxis',
        message:
          'Drivers waiting at Jemaa el-Fna or Koutoubia frequently claim their meter is broken and ask 40–60 MAD for 1 km rides. Decline politely and flag a passing taxi in traffic, or book via Roby/inDrive.',
      },
      {
        id: 'mk-advice-mopeds',
        type: 'safety',
        title: 'Watch for Mopeds in Narrow Medina Lanes',
        message:
          'Motorcycles and mopeds weave quickly through pedestrian souks and alleys between Jemaa el-Fna, Mouassine, and Mellah. Keep to the right side ("Balak!" means watch out) and keep bags tucked securely in front.',
      },
      {
        id: 'mk-advice-faux-guides',
        type: 'scam-alert',
        title: '"Closed Road / Closed Monument" Touts',
        message:
          'Around Medina gates and palace approaches, unofficial touts often tell walking tourists that a street, mosque, or palace is closed to steer them into a cousin’s spice shop or tannery. Trust offline GPS maps (Google Maps / Maps.me) and ignore unsolicited reroutes.',
      },
      {
        id: 'mk-advice-luggage',
        type: 'luggage',
        title: 'Medina Handcart Porters (Carrossa)',
        message:
          'When arriving with rolling suitcases at taxi drop-off gates (Bab Doukkala, Dar El Bacha, Koutoubia, Place des Ferblantiers), wooden handcart porters charge 20–30 MAD depending on distance. Always agree on the price before bags are loaded, or ask your riad to send a staff porter.',
      },
      {
        id: 'mk-advice-night',
        type: 'night',
        title: 'Legal +50% Night Tariff After 20:00',
        message:
          'Petit taxi meters automatically switch to Tariff 2 (+50% surcharge) between 20:00 and 06:00. This is legal and expected—only un-metered 60–100 MAD night quotes for short Medina hops are inflated.',
      },
    ],
  },
};

export const RESEARCHED_NEIGHBORHOOD_ZONES: NeighborhoodZoneGroup[] = [
  {
    id: 'marrakech-medina-central-core',
    cityId: 'marrakech',
    zoneName: 'Central Medina & Souk Core',
    neighborhoods: ['Jemaa el-Fna', 'Mouassine'],
    carAccess: 'pedestrian-only',
    nearestDropOffGates: [
      'Arset El Bilk / Place Foucauld (Koutoubia)',
      'Rue Dar El Bacha',
      'Laksour (Rue de la Koutoubia)',
      'Riad Laarous',
    ],
    zoneNotes:
      'Jemaa el-Fna’s perimeter road (Koutoubia/Arset El Bilk) has full taxi/bus access, while Mouassine’s interior alleys and souks are strictly pedestrian-only (shared with mopeds and handcarts).',
  },
  {
    id: 'marrakech-medina-south-palaces',
    cityId: 'marrakech',
    zoneName: 'Southern Royal & Palace Quarters',
    neighborhoods: ['Mellah', 'Kasbah'],
    carAccess: 'partial',
    nearestDropOffGates: [
      'Place des Ferblantiers',
      'Bab Mellah (Av. Houmman el Fetouaki)',
      'Bab Agnaou',
      'Bab er-Rob',
      'Place Moulay Yazid (Rue de la Kasbah)',
    ],
    zoneNotes:
      'More car-accessible than the central souks: taxis drive along Rue de la Kasbah, Bab Agnaou, Bab Mellah, and up to Place des Ferblantiers, leaving only 2–6 minute flat walks into residential derbs.',
  },
  {
    id: 'marrakech-medina-west-gate',
    cityId: 'marrakech',
    zoneName: 'Western Medina Gate & Transit Perimeter',
    neighborhoods: ['Bab Doukkala'],
    carAccess: 'partial',
    nearestDropOffGates: [
      'Place Bab Doukkala',
      'Rue Bab Doukkala',
      'Bab Doukkala Mosque Square',
    ],
    zoneNotes:
      'Major vehicular gateway connecting the northwest Medina to Gueliz. Place Bab Doukkala and surrounding boulevards have full taxi/bus/car access, while inner residential alleys require a short walk.',
  },
];

export const RESEARCHED_NEIGHBORHOOD_ROUTES: NeighborhoodRoute[] = [
  // 1. Jemaa el-Fna <-> Mouassine
  {
    id: 'marrakech:jemaa-el-fna->mouassine',
    cityId: 'marrakech',
    fromNeighborhood: 'Jemaa el-Fna',
    toNeighborhood: 'Mouassine',
    bidirectional: true,
    estimatedDistanceKm: 0.6,
    summary:
      'Immediately adjacent Medina quarters (500–800 m). Walking takes 7–12 minutes through lively souk lanes and is faster than any vehicle. Because Mouassine’s core is pedestrian-only, taxis only make sense with heavy luggage—looping around the western edge to drop at Rue Dar El Bacha or Laksour.',
    options: [
      {
        id: 'mk-jef-mou-walk',
        mode: 'walk',
        label: 'Walk via Rue Mouassine / Laksour',
        recommended: true,
        tag: 'Best Overall',
        price: {
          currency: 'MAD',
          fixed: 0,
          unit: 'per-person',
          priceNote: 'Free. Fastest and most direct route between the square and Mouassine.',
        },
        durationMinutes: { min: 7, max: 12 },
        distanceKm: 0.6,
        comfort: 4,
        availability: 'always',
        info: 'Direct pedestrian stroll through either the bustling Souk Semmarine / Rue Mouassine or the slightly wider Rue Laksour corridor. Expect cobblestones, crowds at dusk, and passing scooters.',
        pickupPoint: 'North/northwest side of Jemaa el-Fna (near Café de France or Rue Laksour)',
        dropoffPoint: 'Mouassine Fountain, Le Jardin Secret, or Rue Dar El Bacha',
        guideSteps: [
          {
            stepNumber: 1,
            title: 'Exit Jemaa el-Fna Northward',
            description:
              'Head toward Café de France into Souk Semmarine, or take the quieter Rue Laksour along the square’s western edge toward Mouassine.',
            landmarkOrStop: 'Café de France / Souk Semmarine entrance',
          },
          {
            stepNumber: 2,
            title: 'Follow Signs to Mouassine & Le Jardin Secret',
            description:
              'Branch left off Souk Semmarine onto Rue Mouassine (look for signs to Mouassine Fountain and Le Jardin Secret).',
            landmarkOrStop: 'Mouassine Fountain / Mosque',
          },
          {
            stepNumber: 3,
            title: 'Continue to Rue Dar El Bacha (If Heading North)',
            description:
              'For northern Mouassine riads or Musée des Confluences, continue straight past Le Jardin Secret to Rue Dar El Bacha.',
            landmarkOrStop: 'Rue Dar El Bacha',
          },
        ],
        advices: [
          {
            id: 'mk-jef-mou-walk-scam',
            type: 'scam-alert',
            title: 'Ignore "Souk Closed / Tannery" Detours',
            message:
              'Young men near Souk Semmarine or Mouassine crossroads may claim a lane is closed for prayer or construction. Stay on your offline GPS track.',
          },
          {
            id: 'mk-jef-mou-walk-luggage',
            type: 'luggage',
            title: 'Rolling Suitcases in Busy Souks',
            message:
              'Between 10:00 and 22:00, Souk Semmarine is too packed for bulky suitcases. Use Rue Laksour instead, or take a taxi to Rue Dar El Bacha plus a handcart porter (20–30 MAD).',
          },
        ],
      },
      {
        id: 'mk-jef-mou-taxi',
        mode: 'petit-taxi',
        label: 'Beige Petit Taxi (Perimeter Drop at Dar El Bacha / Laksour)',
        tag: 'With Luggage',
        price: {
          currency: 'MAD',
          min: 10,
          max: 30,
          unit: 'per-ride',
          meterExpected: true,
          priceNote:
            'Official meter fare is ~7–12 MAD, but drivers around Jemaa el-Fna/Koutoubia typically demand 25–40 MAD flat from tourists. Hail moving traffic away from the rank or insist on the meter.',
          nightSurchargeNote: '+50% after 20:00 (real street price ~20–45 MAD).',
        },
        durationMinutes: { min: 5, max: 12 },
        distanceKm: 1.5,
        comfort: 3,
        availability: 'always',
        info: 'Cars cannot enter central Mouassine alleys; the taxi drives a short perimeter loop via Avenue El Mouahidine to Rue Dar El Bacha (northern edge of Mouassine) or Laksour (southern edge), leaving a 3–7 min walk.',
        pickupPoint: 'Rue de la Koutoubia / Arset El Bilk (south/west edge of Jemaa el-Fna)',
        dropoffPoint: 'Rue Dar El Bacha entrance or Laksour taxi edge',
        guideSteps: [
          {
            stepNumber: 1,
            title: 'Walk to Koutoubia Perimeter Road',
            description:
              'Exit Jemaa el-Fna toward the Koutoubia Mosque (Arset El Bilk) and walk 50–100 m past the parked taxi rank to flag a moving beige cab.',
            landmarkOrStop: 'Rue de la Koutoubia',
          },
          {
            stepNumber: 2,
            title: 'Request Dar El Bacha & Confirm Meter',
            description:
              'Ask for "Dar El Bacha" (for northern Mouassine) or "Laksour" (for southern Mouassine) and say "Compteur, afak".',
          },
          {
            stepNumber: 3,
            title: 'Final Pedestrian Stretch',
            description:
              'Walk 3–7 minutes into Mouassine’s alleys from Dar El Bacha, or hire a local carrossa handcart porter (20–30 MAD) for heavy bags.',
            landmarkOrStop: 'Rue Dar El Bacha',
          },
        ],
      },
      {
        id: 'mk-jef-mou-app',
        mode: 'ride-app',
        label: 'Ride-Hailing App (inDrive / Roby / Uber)',
        tag: 'No Haggling',
        price: {
          currency: 'MAD',
          min: 15,
          max: 40,
          unit: 'per-ride',
          meterExpected: false,
          priceNote:
            'inDrive typically 15–25 MAD (cash); Roby metered fare + ~15 MAD app fee; Uber licensed VTC typically 25–45 MAD.',
          nightSurchargeNote: 'App dynamic pricing applies late evenings.',
        },
        durationMinutes: { min: 6, max: 12 },
        distanceKm: 1.5,
        comfort: 4,
        availability: 'frequent',
        operatorsOrApps: ['inDrive', 'Roby', 'Uber'],
        info: 'Useful when carrying luggage to avoid haggling with rank drivers. Drops at Rue Dar El Bacha; cannot enter pedestrian Mouassine alleys.',
        pickupPoint: 'Avenue Mohammed V / Koutoubia side streets (away from official taxi rank)',
        dropoffPoint: 'Rue Dar El Bacha',
        advices: [
          {
            id: 'mk-jef-mou-app-conflict',
            type: 'warning',
            title: 'Avoid Ordering inDrive Directly at Taxi Ranks',
            message:
              'Official taxi drivers near Koutoubia/Arset El Bilk confront unlicensed inDrive drivers. Walk 1–2 minutes north up Avenue Mohammed V or near Cyber Park for pickup, or use Roby (which dispatches official taxis).',
          },
        ],
      },
    ],
    categoryNotes: {
      stays:
        'Almost all Mouassine riads sit inside pedestrian derbs. If arriving with suitcases, have your riad arrange a porter from Rue Dar El Bacha or Koutoubia (20–30 MAD) rather than dragging wheels over cobblestones.',
      eats:
        'Walking between Jemaa el-Fna food stalls and Mouassine rooftops/cafés takes under 10 minutes; main alleys stay lively and well-lit until 23:00.',
      'things-to-do':
        'Easily walked in one loop: Le Jardin Secret, Musée de Mouassine, and Dar El Bacha are all 7–12 minutes on foot from Jemaa el-Fna.',
      shops:
        'Mouassine’s design boutiques and Souk Semmarine connect seamlessly on foot—no vehicle needed.',
    },
  },

  // 2. Jemaa el-Fna <-> Mellah
  {
    id: 'marrakech:jemaa-el-fna->mellah',
    cityId: 'marrakech',
    fromNeighborhood: 'Jemaa el-Fna',
    toNeighborhood: 'Mellah',
    bidirectional: true,
    estimatedDistanceKm: 1.1,
    summary:
      'About 1–1.2 km south of Jemaa el-Fna. Most tourists walk 12–18 minutes straight down Rue Riad Zitoun el Jdid to Place des Ferblantiers and Bahia Palace. Petit taxis and ride-apps take 5–10 minutes via the outer Koutoubia/Houmman el Fetouaki avenue and drop right at Place des Ferblantiers or Bab Mellah.',
    options: [
      {
        id: 'mk-jef-mel-walk',
        mode: 'walk',
        label: 'Walk via Rue Riad Zitoun el Jdid',
        recommended: true,
        tag: 'Best Overall',
        price: {
          currency: 'MAD',
          fixed: 0,
          unit: 'per-person',
          priceNote: 'Free and largely straightforward along commercial Medina streets.',
        },
        durationMinutes: { min: 12, max: 18 },
        distanceKm: 1.1,
        comfort: 4,
        availability: 'always',
        info: 'Direct, lively route lined with small shops, cafés, and spice stalls leading straight from Jemaa el-Fna to Place des Ferblantiers, Bahia Palace, and the Mellah Spice Market.',
        pickupPoint: 'Southeast corner of Jemaa el-Fna (near Zeitoun Café / Banque Populaire)',
        dropoffPoint: 'Place des Ferblantiers / Bahia Palace / Bab Mellah',
        guideSteps: [
          {
            stepNumber: 1,
            title: 'Enter Riad Zitoun el Jdid',
            description:
              'From the southeast side of Jemaa el-Fna, take Rue Riad Zitoun el Jdid (or parallel Riad Zitoun el Kedim) heading south.',
            landmarkOrStop: 'Rue Riad Zitoun el Jdid',
          },
          {
            stepNumber: 2,
            title: 'Emerge at Place des Ferblantiers',
            description:
              'After ~10–12 minutes, the lane opens onto Place des Ferblantiers (tinsmiths’ square), with Bahia Palace just northeast and the Mellah entrance immediately south/east.',
            landmarkOrStop: 'Place des Ferblantiers',
          },
          {
            stepNumber: 3,
            title: 'Enter the Historic Jewish Quarter (Mellah)',
            description:
              'Pass through the archway south of Place des Ferblantiers toward Place du Mellah, the Spice Souk, Lazama Synagogue, and Miaara Cemetery.',
            landmarkOrStop: 'Bab Mellah / Place du Mellah',
          },
        ],
        advices: [
          {
            id: 'mk-jef-mel-touts',
            type: 'scam-alert',
            title: 'Beware Fake "Bahia Palace Closed" Claims',
            message:
              'Near Place des Ferblantiers, touts occasionally tell visitors Bahia Palace or the Synagogue is closed for lunch or a royal event to redirect you to shops. Both stay open on standard schedules.',
          },
        ],
      },
      {
        id: 'mk-jef-mel-taxi',
        mode: 'petit-taxi',
        label: 'Beige Petit Taxi (to Place des Ferblantiers / Bab Mellah)',
        tag: 'With Luggage',
        price: {
          currency: 'MAD',
          min: 10,
          max: 30,
          unit: 'per-ride',
          meterExpected: true,
          priceNote:
            'Metered fare is ~8–15 MAD; street quotes to tourists at Jemaa el-Fna ranks are often 25–40 MAD. Agree on the meter or counter with 20 MAD max by day.',
          nightSurchargeNote: '+50% after 20:00 (~20–45 MAD street reality).',
        },
        durationMinutes: { min: 5, max: 10 },
        distanceKm: 1.7,
        comfort: 4,
        availability: 'always',
        info: 'Fast bypass around the pedestrian alleys via Avenue Houmman el Fetouaki. Taxis drop directly at Place des Ferblantiers or Bab Mellah, just 2–5 minutes’ walk from Mellah riads and monuments.',
        pickupPoint: 'Rue de la Koutoubia / Arset El Bilk',
        dropoffPoint: 'Place des Ferblantiers or Bab Mellah (Av. Houmman el Fetouaki)',
        guideSteps: [
          {
            stepNumber: 1,
            title: 'Flag a Passing Petit Taxi at Koutoubia',
            description:
              'Hail a beige petit taxi heading south on Rue de la Koutoubia and ask for "Place des Ferblantiers" or "Palais Bahia / Mellah".',
            landmarkOrStop: 'Arset El Bilk / Koutoubia',
          },
          {
            stepNumber: 2,
            title: 'Confirm Meter or Price Before Rolling',
            description:
              'Ask "Compteur, afak". If refused, hail the next moving cab or agree on ~20 MAD daytime.',
          },
          {
            stepNumber: 3,
            title: 'Alight at Place des Ferblantiers or Bab Mellah',
            description:
              'Walk 2–5 minutes into the Mellah lanes, Bahia Palace entrance, or Spice Souk.',
            landmarkOrStop: 'Place des Ferblantiers',
          },
        ],
      },
      {
        id: 'mk-jef-mel-app',
        mode: 'ride-app',
        label: 'Ride-Hailing App (inDrive / Roby / Uber)',
        tag: 'Upfront Price',
        price: {
          currency: 'MAD',
          min: 15,
          max: 40,
          unit: 'per-ride',
          meterExpected: false,
          priceNote:
            'inDrive ~15–25 MAD cash; Roby ~22–30 MAD; Uber ~25–45 MAD.',
        },
        durationMinutes: { min: 6, max: 12 },
        distanceKm: 1.7,
        comfort: 4,
        availability: 'frequent',
        operatorsOrApps: ['inDrive', 'Roby', 'Uber'],
        info: 'Stress-free door-to-square option in midday heat or after dark with luggage.',
        pickupPoint: 'Avenue Mohammed V / near Koutoubia side streets',
        dropoffPoint: 'Place des Ferblantiers or Bab Mellah',
      },
      {
        id: 'mk-jef-mel-bus',
        mode: 'city-bus',
        label: 'Marrakech Hafila City Bus (to Bab Mellah)',
        tag: 'Cheapest Motor',
        price: {
          currency: 'MAD',
          min: 4,
          max: 5,
          unit: 'per-person',
          priceNote:
            '4–5 MAD paid in coins to the driver on standard urban lines (e.g. Lines 4, 10, 15). Do NOT board Line 19 airport bus for this short hop (flat 30 MAD).',
        },
        durationMinutes: { min: 10, max: 20 },
        distanceKm: 1.8,
        comfort: 2,
        availability: 'daytime-only',
        operatorsOrApps: ['Marrakech Hafila (Supratours)'],
        info: 'Wait times (10–20 min) mean walking is usually faster, though useful in heavy summer heat if a bus is already at the stop.',
        pickupPoint: 'Arset El Bilk bus hub (Place Foucauld)',
        dropoffPoint: 'Bab Mellah stop (Av. Houmman el Fetouaki)',
      },
      {
        id: 'mk-jef-mel-caleche',
        mode: 'caleche',
        label: 'Horse-Drawn Carriage (Calèche)',
        tag: 'Scenic Tour',
        price: {
          currency: 'MAD',
          min: 150,
          max: 250,
          unit: 'per-car',
          priceNote:
            'Unmetered, negotiated per carriage (up to 4–5 passengers). Short 30-min circuit/transfer settles at 150–250 MAD; drivers often open at 300–400 MAD.',
        },
        durationMinutes: { min: 15, max: 30 },
        distanceKm: 1.8,
        comfort: 3,
        availability: 'frequent',
        info: 'Traditional leisure ride skirting Koutoubia and the ramparts to Place des Ferblantiers/Mellah. Best treated as sightseeing rather than practical transit.',
        pickupPoint: 'Calèche rank beside Koutoubia / Arset El Bilk',
        dropoffPoint: 'Place des Ferblantiers / Bab Mellah',
        advices: [
          {
            id: 'mk-jef-mel-caleche-welfare',
            type: 'etiquette',
            title: 'Check Horse Condition & Agree Full Terms First',
            message:
              'Inspect that the horse appears well-fed, shaded, and free of sores before boarding, and confirm whether the price is for the entire carriage and includes your exact drop-off.',
          },
        ],
      },
    ],
    categoryNotes: {
      stays:
        'Mellah and Riad Zitoun riads are easiest to reach by taxi/Uber to Place des Ferblantiers or Bab Mellah, leaving a flat 2–5 min walk.',
      eats:
        'Place des Ferblantiers and Riad Zitoun terraces are an easy 12–15 min evening stroll from Jemaa el-Fna; take a taxi back late at night if streets quiet down after 22:30.',
      'things-to-do':
        'Walk south in the morning to combine Bahia Palace, El Badi Palace, Lazama Synagogue, and the Jewish Cemetery in a single compact loop.',
      shops:
        'The Mellah covered spice and fabric market is directly adjacent to Place des Ferblantiers—easy to carry small spice bags back on foot.',
    },
  },

  // 3. Jemaa el-Fna <-> Kasbah
  {
    id: 'marrakech:jemaa-el-fna->kasbah',
    cityId: 'marrakech',
    fromNeighborhood: 'Jemaa el-Fna',
    toNeighborhood: 'Kasbah',
    bidirectional: true,
    estimatedDistanceKm: 1.2,
    summary:
      'About 1.1–1.4 km south of Jemaa el-Fna via Koutoubia and Bab Agnaou. A straight, easy 12–18 minute walk past the ramparts. Unlike most of the Medina, Rue de la Kasbah is open to vehicles—making petit taxis and ride-apps super convenient right to Moulay Yazid Square or the Saadian Tombs.',
    options: [
      {
        id: 'mk-jef-kas-walk',
        mode: 'walk',
        label: 'Walk via Koutoubia & Bab Agnaou',
        recommended: true,
        tag: 'Best Overall',
        price: {
          currency: 'MAD',
          fixed: 0,
          unit: 'per-person',
          priceNote: 'Free, flat, and very easy to navigate without getting lost.',
        },
        durationMinutes: { min: 12, max: 18 },
        distanceKm: 1.2,
        comfort: 4,
        availability: 'always',
        info: 'Wide sidewalks past Koutoubia Mosque lead straight to the historic 12th-century Bab Agnaou gate and straight down Rue de la Kasbah.',
        pickupPoint: 'Southwest side of Jemaa el-Fna (toward Koutoubia Mosque)',
        dropoffPoint: 'Bab Agnaou, Rue de la Kasbah, Moulay Yazid Mosque, or Saadian Tombs',
        guideSteps: [
          {
            stepNumber: 1,
            title: 'Walk Past Koutoubia Mosque Southward',
            description:
              'Head west out of Jemaa el-Fna past Koutoubia Gardens, then turn south along Rue de la Koutoubia / Rue Bani Marine following the city ramparts.',
            landmarkOrStop: 'Koutoubia Mosque',
          },
          {
            stepNumber: 2,
            title: 'Enter Through Bab Agnaou',
            description:
              'Cross the main avenue at the carved stone Almohad archway of Bab Agnaou into the Kasbah district.',
            landmarkOrStop: 'Bab Agnaou',
          },
          {
            stepNumber: 3,
            title: 'Stroll Straight Down Rue de la Kasbah',
            description:
              'Rue de la Kasbah is a single straight artery leading directly to Moulay Yazid Mosque, Saadian Tombs, and El Badi Palace turnoffs.',
            landmarkOrStop: 'Place Moulay el Yazid / Saadian Tombs',
          },
        ],
        advices: [
          {
            id: 'mk-jef-kas-walk-touts',
            type: 'scam-alert',
            title: 'Bab Agnaou Faux Guides',
            message:
              'Men near Bab Agnaou frequently offer unsolicited directions to the Saadian Tombs or claim the entrance moved. Keep walking straight down Rue de la Kasbah—the tombs sit beside Moulay Yazid Mosque.',
          },
        ],
      },
      {
        id: 'mk-jef-kas-taxi',
        mode: 'petit-taxi',
        label: 'Beige Petit Taxi (Direct onto Rue de la Kasbah)',
        tag: 'Door-to-Street',
        price: {
          currency: 'MAD',
          min: 10,
          max: 35,
          unit: 'per-ride',
          meterExpected: true,
          priceNote:
            'Official meter fare is ~8–15 MAD. Drivers at Jemaa el-Fna/Koutoubia ranks often demand 30–50 MAD flat; hail a moving cab on Avenue Hommane El Fetouaki or insist on the meter.',
          nightSurchargeNote: '+50% after 20:00 (~20–50 MAD street reality).',
        },
        durationMinutes: { min: 5, max: 10 },
        distanceKm: 1.6,
        comfort: 4,
        availability: 'always',
        info: 'Because Rue de la Kasbah allows cars, taxis can drive right through Bab er-Rob / Bab Agnaou and drop you directly at Place Moulay Yazid, Saadian Tombs, or Kasbah riad doors.',
        pickupPoint: 'Rue de la Koutoubia / Arset El Bilk',
        dropoffPoint: 'Bab Agnaou, Place Moulay Yazid, or Rue de la Kasbah',
        guideSteps: [
          {
            stepNumber: 1,
            title: 'Hail a Moving Petit Taxi',
            description:
              'Step past the parked taxis at Arset El Bilk and wave down a passing beige taxi heading south.',
            landmarkOrStop: 'Rue de la Koutoubia',
          },
          {
            stepNumber: 2,
            title: 'Give Specific Kasbah Landmark',
            description:
              'Ask for "Tombeaux Saadiens", "Bab Agnaou", or "Moulay Yazid" and ask for the meter ("Compteur, afak").',
          },
          {
            stepNumber: 3,
            title: 'Direct Drop-off on Rue de la Kasbah',
            description:
              'Exit right near the monuments or at the mouth of your riad’s derb (usually 1–4 min flat walk).',
            landmarkOrStop: 'Place Moulay el Yazid',
          },
        ],
      },
      {
        id: 'mk-jef-kas-app',
        mode: 'ride-app',
        label: 'Ride-Hailing App (inDrive / Roby / Uber)',
        tag: 'No Haggling',
        price: {
          currency: 'MAD',
          min: 15,
          max: 40,
          unit: 'per-ride',
          meterExpected: false,
          priceNote:
            'inDrive ~15–25 MAD cash; Roby ~22–32 MAD; Uber ~25–45 MAD.',
        },
        durationMinutes: { min: 6, max: 12 },
        distanceKm: 1.6,
        comfort: 4,
        availability: 'frequent',
        operatorsOrApps: ['inDrive', 'Roby', 'Uber'],
        info: 'Great option with luggage or at night since drivers can access Bab Agnaou, Bab er-Rob, and Rue de la Kasbah directly.',
        pickupPoint: 'Avenue Mohammed V / side streets north of Koutoubia',
        dropoffPoint: 'Bab Agnaou / Place Moulay Yazid',
      },
      {
        id: 'mk-jef-kas-bus',
        mode: 'city-bus',
        label: 'Marrakech Hafila City Bus (to Bab er-Rob / Bab Agnaou)',
        tag: 'Cheapest Motor',
        price: {
          currency: 'MAD',
          min: 4,
          max: 5,
          unit: 'per-person',
          priceNote: '4–5 MAD in cash/coins paid on board (avoid Line 19 airport bus).',
        },
        durationMinutes: { min: 8, max: 18 },
        distanceKm: 1.6,
        comfort: 2,
        availability: 'daytime-only',
        operatorsOrApps: ['Marrakech Hafila (Supratours)'],
        info: 'Several south-bound routes stop at Bab er-Rob right outside the Kasbah wall, 3–5 minutes on foot from Saadian Tombs.',
        pickupPoint: 'Arset El Bilk (Place Foucauld)',
        dropoffPoint: 'Bab er-Rob / Bab Agnaou stop',
      },
      {
        id: 'mk-jef-kas-caleche',
        mode: 'caleche',
        label: 'Horse-Drawn Carriage (Calèche)',
        tag: 'Scenic Loop',
        price: {
          currency: 'MAD',
          min: 150,
          max: 250,
          unit: 'per-car',
          priceNote:
            'Negotiated per carriage (1–4 passengers); 150–250 MAD for a short 30-min ride along the ramparts to Bab Agnaou / Royal Mechouar.',
        },
        durationMinutes: { min: 15, max: 25 },
        distanceKm: 1.6,
        comfort: 3,
        availability: 'frequent',
        info: 'Atmospheric ride along the historic red-ochre ramparts between Koutoubia, Bab Agnaou, and the Royal Palace gates.',
        pickupPoint: 'Koutoubia / Arset El Bilk calèche stand',
        dropoffPoint: 'Bab Agnaou or Mechouar / Royal Palace gate',
      },
    ],
    categoryNotes: {
      stays:
        'Kasbah is one of the easiest Medina districts for arrivals with luggage—taxis drop right along Rue de la Kasbah or Bab Ksiba/Bab Agnaou.',
      eats:
        'Kasbah rooftop restaurants around Place Moulay Yazid are a 15-min lit walk from Jemaa el-Fna, or a quick 5-min taxi ride home after dinner.',
      'things-to-do':
        'Saadian Tombs, Moulay Yazid Mosque, Bab Agnaou, and El Badi Palace sit right along this corridor—walk down in the morning before tour buses arrive at 10:00.',
      shops:
        'Rue de la Kasbah has calmer, more local artisan and leather shops than the central souks, with fixed-price cooperatives nearby.',
    },
  },

  // 4. Jemaa el-Fna <-> Bab Doukkala
  {
    id: 'marrakech:jemaa-el-fna->bab-doukkala',
    cityId: 'marrakech',
    fromNeighborhood: 'Jemaa el-Fna',
    toNeighborhood: 'Bab Doukkala',
    bidirectional: true,
    estimatedDistanceKm: 1.6,
    summary:
      'About 1.6 km northwest of Jemaa el-Fna. A 18–25 minute walk through Mouassine and Dar El Bacha (or along the outer avenue), or a quick 5–10 minute ride by petit taxi, city bus, or ride-app along Avenue El Mouahidine directly to Place Bab Doukkala.',
    options: [
      {
        id: 'mk-jef-bd-taxi',
        mode: 'petit-taxi',
        label: 'Beige Petit Taxi (via Avenue El Mouahidine)',
        recommended: true,
        tag: 'Best Overall',
        price: {
          currency: 'MAD',
          min: 12,
          max: 35,
          unit: 'per-ride',
          meterExpected: true,
          priceNote:
            'Official meter is ~10–15 MAD, though rank drivers at Jemaa el-Fna and Bab Doukkala frequently quote 30–50 MAD flat to tourists. Flag a passing taxi in motion and ask for the meter.',
          nightSurchargeNote: '+50% after 20:00 (~20–50 MAD street reality).',
        },
        durationMinutes: { min: 5, max: 10 },
        distanceKm: 2.1,
        comfort: 4,
        availability: 'always',
        info: 'Direct, fast boulevard link connecting Koutoubia / Arset El Bilk directly to Place Bab Doukkala without navigating crowded souks—ideal with bags or in midday heat.',
        pickupPoint: 'Rue de la Koutoubia / Avenue El Mouahidine (or Place Bab Doukkala rank in reverse)',
        dropoffPoint: 'Place Bab Doukkala / Bab Doukkala Mosque Square',
        guideSteps: [
          {
            stepNumber: 1,
            title: 'Hail a Moving Cab Along Koutoubia / El Mouahidine',
            description:
              'Walk to the western edge of Jemaa el-Fna near Koutoubia, step past the parked rank, and flag a northbound beige petit taxi.',
            landmarkOrStop: 'Avenue El Mouahidine',
          },
          {
            stepNumber: 2,
            title: 'Request Bab Doukkala on the Meter',
            description:
              'Say "Bab Doukkala, compteur afak" before the car moves (or confirm ~20–25 MAD if negotiating).',
          },
          {
            stepNumber: 3,
            title: 'Exit at Place Bab Doukkala',
            description:
              'Get dropped at the main Place Bab Doukkala roundabout/parking area or Bab Doukkala Mosque square, then walk 2–8 minutes into local riads.',
            landmarkOrStop: 'Place Bab Doukkala',
          },
        ],
        advices: [
          {
            id: 'mk-jef-bd-station-change',
            type: 'tip',
            title: 'Intercity Bus Station Relocated (July 2026)',
            message:
              'Do not come to Bab Doukkala expecting long-distance intercity coaches: the old Bab Doukkala bus terminal closed in July 2026 and moved 12 km northwest to Gare Routière d’Al Azzouzia. Bab Doukkala still serves city buses, petit taxis, and suburban grand taxis.',
          },
        ],
      },
      {
        id: 'mk-jef-bd-walk',
        mode: 'walk',
        label: 'Walk through Medina (Dar El Bacha) or Outer Ramparts',
        tag: 'Scenic Walk',
        price: {
          currency: 'MAD',
          fixed: 0,
          unit: 'per-person',
          priceNote: 'Free.',
        },
        durationMinutes: { min: 18, max: 25 },
        distanceKm: 1.6,
        comfort: 3,
        availability: 'always',
        info: 'Two good walking choices: (1) interior Medina route via Rue Laksour -> Rue Dar El Bacha -> Rue Fatima Zohra (lively artisan alleys, watch for mopeds), or (2) wide paved sidewalks outside the walls past Koutoubia and Cyber Park along Avenue El Mouahidine.',
        pickupPoint: 'Northwest Jemaa el-Fna (Rue Laksour) or Koutoubia / Cyber Park',
        dropoffPoint: 'Bab Doukkala Mosque & Gate',
        guideSteps: [
          {
            stepNumber: 1,
            title: 'Choose Interior Souk Route or Exterior Sidewalk',
            description:
              'For atmosphere, follow Rue Laksour north to Rue Dar El Bacha and Rue Fatima Zohra. With bags or a stroller, take the wide paved sidewalk past Cyber Park along Avenue El Mouahidine.',
            landmarkOrStop: 'Cyber Park / Rue Dar El Bacha',
          },
          {
            stepNumber: 2,
            title: 'Continue Northwest to Bab Doukkala',
            description:
              'Follow Rue Fatima Zohra (inside) or Rue Bab Doukkala (outside) straight to the large Bab Doukkala Mosque and twin-towered gate.',
            landmarkOrStop: 'Bab Doukkala Mosque',
          },
        ],
        advices: [
          {
            id: 'mk-jef-bd-walk-luggage',
            type: 'luggage',
            title: 'Avoid Interior Souk Route With Suitcases',
            message:
              'Dragging wheeled luggage 20 minutes through Dar El Bacha and Fatima Zohra is exhausting due to tight lanes and scooters. Take a 5-min taxi or walk the smooth exterior Avenue El Mouahidine sidewalk instead.',
          },
        ],
      },
      {
        id: 'mk-jef-bd-bus',
        mode: 'city-bus',
        label: 'Marrakech Hafila City Bus (Lines 8, 10, 12, 14, 15, 16, 17, 66)',
        tag: 'Cheapest Motor',
        price: {
          currency: 'MAD',
          min: 4,
          max: 5,
          unit: 'per-person',
          priceNote:
            '4–5 MAD in cash/coins on standard city lines. Avoid Line 19 Airport Shuttle for this hop as it charges a flat 30 MAD ticket.',
        },
        durationMinutes: { min: 8, max: 15 },
        distanceKm: 2.0,
        comfort: 2,
        availability: 'frequent',
        operatorsOrApps: ['Marrakech Hafila (Supratours)'],
        info: 'Very frequent urban bus corridor connecting Arset El Bilk (Koutoubia) and Place Bab Doukkala along Avenue El Mouahidine.',
        pickupPoint: 'Arset El Bilk / Koutoubia bus stop',
        dropoffPoint: 'Bab Doukkala bus stop',
        guideSteps: [
          {
            stepNumber: 1,
            title: 'Board at Arset El Bilk Hub',
            description:
              'Look for standard Marrakech Hafila city buses (Lines 8, 10, 12, 14, 15, 16, 17, or 66)—skip bus 19 unless you want to pay the 30 MAD airport rate.',
            landmarkOrStop: 'Arset El Bilk / Place Foucauld',
          },
          {
            stepNumber: 2,
            title: 'Pay 4–5 MAD Cash & Track Stop on GPS',
            description:
              'Pay the driver in coins upon boarding and exit after ~5–8 minutes at the Bab Doukkala roundabout.',
            landmarkOrStop: 'Place Bab Doukkala',
          },
        ],
      },
      {
        id: 'mk-jef-bd-app',
        mode: 'ride-app',
        label: 'Ride-Hailing App (inDrive / Roby / Uber)',
        tag: 'Upfront Price',
        price: {
          currency: 'MAD',
          min: 15,
          max: 40,
          unit: 'per-ride',
          meterExpected: false,
          priceNote:
            'inDrive ~15–25 MAD cash; Roby ~22–32 MAD; Uber ~25–45 MAD.',
        },
        durationMinutes: { min: 6, max: 12 },
        distanceKm: 2.1,
        comfort: 4,
        availability: 'frequent',
        operatorsOrApps: ['inDrive', 'Roby', 'Uber'],
        info: 'Reliable option when carrying bags to Bab Doukkala riads or heading onward toward Gueliz/Majorelle.',
        pickupPoint: 'Avenue Mohammed V near Cyber Park (or outside Bab Doukkala gate)',
        dropoffPoint: 'Place Bab Doukkala',
      },
    ],
    categoryNotes: {
      stays:
        'Bab Doukkala is very popular for riads because taxis and buses drop right at Place Bab Doukkala or nearby guarded car parks, leaving only a short walk.',
      eats:
        'Bab Doukkala has great authentic, lower-priced local street food and cafés; walk back through Dar El Bacha by day or take a 5-min taxi along Avenue El Mouahidine after 22:00.',
      'things-to-do':
        'Passes right by Cyber Park, Ensemble Artisanal (fixed-price crafts), and Dar El Bacha Museum along the way.',
      shops:
        'Ensemble Artisanal on Avenue Mohammed V (en route between Jemaa el-Fna and Bab Doukkala) offers fixed-price Moroccan crafts with zero haggling.',
    },
  },
];

export const RESEARCHED_CITY_TO_CITY_ROUTES: CityToCityRoute[] = [];



import type {
  NeighborhoodZoneGroup,
  NeighborhoodRoute,
} from '../schema';

export const RESEARCHED_NEIGHBORHOOD_ZONES: NeighborhoodZoneGroup[] = [
  {
    id: 'marrakech-medina-north-central',
    cityId: 'marrakech',
    zoneName: 'Northern Medina & Heritage Quarters',
    neighborhoods: ['Riad Laarous', 'Kaat Benahid'],
    carAccess: 'partial',
    nearestDropOffGates: [
      'Place Riad Laarous / Rue Riad Laarous',
      'Rue Dar El Bacha',
      'Bab Taghzout',
      'Bab Debbagh / Ben Saleh',
    ],
    zoneNotes:
      'Riad Laarous has rare partial vehicle access along Rue El Gza and Rue Riad Laarous up to Place Riad Laarous (taxis often stop 80–200 m from riads). By contrast, Kaat Benahid’s core around Ben Youssef Madrasa is pedestrian-only and requires a 6–10 minute walk from Dar El Bacha, Riad Laarous, or Bab Taghzout.',
  },
  {
    id: 'marrakech-ville-nouvelle',
    cityId: 'marrakech',
    zoneName: 'Ville Nouvelle (Modern City & Garden Quarter)',
    neighborhoods: ['Guéliz', 'Hivernage', 'Majorelle'],
    carAccess: 'full',
    nearestDropOffGates: [
      'Place 16 Novembre (Guéliz)',
      'Carré Eden (Av. Mohammed V)',
      'Avenue Echouhada / Menara Mall (Hivernage)',
      'Rue Yves Saint Laurent (Jardin Majorelle)',
    ],
    zoneNotes:
      'Wide French-era boulevards with full door-to-door car, petit taxi, city bus, and ride-app access. No pedestrian-only restrictions or handcart porters needed.',
  },
];

export const RESEARCHED_NEIGHBORHOOD_ROUTES: NeighborhoodRoute[] = [
  // 5. Jemaa el-Fna <-> Riad Laarous
  {
    id: 'marrakech:jemaa-el-fna->riad-laarous',
    cityId: 'marrakech',
    fromNeighborhood: 'Jemaa el-Fna',
    toNeighborhood: 'Riad Laarous',
    bidirectional: true,
    estimatedDistanceKm: 1.1,
    summary:
      'About 1.0–1.2 km northwest of Jemaa el-Fna. A 12–18 minute walk via Mouassine and Dar El Bacha, or a very convenient 5–10 minute petit taxi ride around the western edge via Rue El Gza straight to Place Riad Laarous—making Riad Laarous one of the most taxi-accessible northern Medina neighborhoods.',
    options: [
      {
        id: 'mk-jef-rl-walk',
        mode: 'walk',
        label: 'Walk via Rue Mouassine & Rue Dar El Bacha',
        recommended: true,
        tag: 'Best Overall',
        price: {
          currency: 'MAD',
          fixed: 0,
          unit: 'per-person',
          priceNote: 'Free. Direct pedestrian path through lively northern Medina streets.',
        },
        durationMinutes: { min: 12, max: 18 },
        distanceKm: 1.1,
        comfort: 4,
        availability: 'always',
        info: 'Pleasant daytime and early-evening walk passing Le Jardin Secret and Dar El Bacha Museum before entering the quieter residential lanes of Riad Laarous.',
        pickupPoint: 'North/northwest exit of Jemaa el-Fna (Rue Mouassine or Rue Laksour)',
        dropoffPoint: 'Place Riad Laarous / Rue Riad Laarous',
        guideSteps: [
          {
            stepNumber: 1,
            title: 'Head North Past Mouassine',
            description:
              'Walk north from Jemaa el-Fna via Rue Laksour or Rue Mouassine past Le Jardin Secret until you reach the wide Rue Dar El Bacha intersection.',
            landmarkOrStop: 'Rue Dar El Bacha / Dar El Bacha Museum',
          },
          {
            stepNumber: 2,
            title: 'Continue North onto Rue Riad Laarous',
            description:
              'Cross Rue Dar El Bacha and continue straight north along Rue Riad Laarous into the residential quarter and Place Riad Laarous.',
            landmarkOrStop: 'Place Riad Laarous',
          },
        ],
        advices: [
          {
            id: 'mk-jef-rl-night-walk',
            type: 'night',
            title: 'Quiet Residential Side Alleys Late at Night',
            message:
              'Riad Laarous is much calmer than Jemaa el-Fna after 22:00. Stick to main arteries (Rue Dar El Bacha / Rue Riad Laarous) or take a petit taxi to Place Riad Laarous late at night.',
          },
        ],
      },
      {
        id: 'mk-jef-rl-taxi',
        mode: 'petit-taxi',
        label: 'Beige Petit Taxi (to Place Riad Laarous / Rue El Gza)',
        tag: 'With Luggage',
        price: {
          currency: 'MAD',
          min: 10,
          max: 35,
          unit: 'per-ride',
          meterExpected: true,
          priceNote:
            'Official meter fare is ~8–15 MAD. Rank drivers at Jemaa el-Fna/Koutoubia often quote 30–40 MAD flat; hail moving traffic on Avenue El Mouahidine and insist on "Compteur, afak".',
          nightSurchargeNote: '+50% after 20:00 (~20–45 MAD street reality).',
        },
        durationMinutes: { min: 5, max: 12 },
        distanceKm: 1.9,
        comfort: 4,
        availability: 'always',
        info: 'Unlike inner Mouassine or Kaat Benahid, petit taxis can drive via Avenue El Mouahidine and Rue El Gza right onto Rue Riad Laarous / Place Riad Laarous, often leaving just an 80–200 m walk to riads.',
        pickupPoint: 'Rue de la Koutoubia / Avenue El Mouahidine (or Place Riad Laarous in reverse)',
        dropoffPoint: 'Place Riad Laarous or Rue Dar El Bacha',
        guideSteps: [
          {
            stepNumber: 1,
            title: 'Hail a Moving Taxi Outside Jemaa el-Fna',
            description:
              'Walk past the Koutoubia taxi rank onto Avenue El Mouahidine and flag a northbound beige taxi.',
            landmarkOrStop: 'Avenue El Mouahidine',
          },
          {
            stepNumber: 2,
            title: 'Ask for "Place Riad Laarous" & Confirm Meter',
            description:
              'Tell the driver "Place Riad Laarous" (drivers enter via Bab Doukkala / Rue El Gza) and confirm the meter.',
            landmarkOrStop: 'Place Riad Laarous',
          },
        ],
        advices: [
          {
            id: 'mk-jef-rl-narrow-street',
            type: 'luggage',
            title: 'Tight Lane Access During Peak Hours',
            message:
              'Rue El Gza and Rue Riad Laarous are narrow two-way asphalt streets. If blocked by delivery carts, drivers drop you at Rue Dar El Bacha or Bab Doukkala edge (3–6 min walk).',
          },
        ],
      },
      {
        id: 'mk-jef-rl-app',
        mode: 'ride-app',
        label: 'Ride-Hailing App (inDrive / Roby / Uber)',
        tag: 'No Haggling',
        price: {
          currency: 'MAD',
          min: 15,
          max: 40,
          unit: 'per-ride',
          meterExpected: false,
          priceNote:
            'inDrive ~15–25 MAD cash; Roby ~22–32 MAD; Uber ~25–45 MAD.',
        },
        durationMinutes: { min: 6, max: 12 },
        distanceKm: 1.9,
        comfort: 4,
        availability: 'frequent',
        operatorsOrApps: ['inDrive', 'Roby', 'Uber'],
        info: 'Convenient when travelling with bags or returning late at night. Pin Place Riad Laarous or Rue Dar El Bacha.',
        pickupPoint: 'Avenue Mohammed V near Cyber Park (avoid Koutoubia taxi rank)',
        dropoffPoint: 'Place Riad Laarous',
      },
    ],
    categoryNotes: {
      stays:
        'Riad Laarous is prized by riad guests because taxis and tour pickups can usually reach Place Riad Laarous within 80–200 m of most front doors.',
      eats:
        'Great neighborhood bakeries and traditional snack spots by day; an easy 12–15 min walk back from Jemaa el-Fna or Dar El Bacha cafés.',
      'things-to-do':
        'Walkable hub linking Dar El Bacha Museum, Le Jardin Secret, and Ben Youssef Madrasa within 5–10 minutes.',
      shops:
        'Mostly local neighborhood groceries and artisanal workshops—head south 5 minutes into Dar El Bacha for curated boutiques and antiques.',
    },
  },

  // 6. Jemaa el-Fna <-> Kaat Benahid
  {
    id: 'marrakech:jemaa-el-fna->kaat-benahid',
    cityId: 'marrakech',
    fromNeighborhood: 'Jemaa el-Fna',
    toNeighborhood: 'Kaat Benahid',
    bidirectional: true,
    estimatedDistanceKm: 0.8,
    summary:
      'Located 700–900 m north of Jemaa el-Fna (home to Ben Youssef Madrasa and Marrakech Museum). Walking takes 10–14 minutes straight through the souks and is faster than any car. Kaat Benahid’s core is pedestrian-only—taxis must loop around the outer Medina to drop at Rue Dar El Bacha, Riad Laarous, or Bab Taghzout, leaving a 6–10 minute walk.',
    options: [
      {
        id: 'mk-jef-kb-walk',
        mode: 'walk',
        label: 'Walk North via Central Souks / Rahba Kedima',
        recommended: true,
        tag: 'Best Overall',
        price: {
          currency: 'MAD',
          fixed: 0,
          unit: 'per-person',
          priceNote: 'Free and faster than taking a vehicle around the Medina perimeter.',
        },
        durationMinutes: { min: 10, max: 14 },
        distanceKm: 0.8,
        comfort: 4,
        availability: 'always',
        info: 'Atmospheric direct walk right through Marrakech’s historic spice square (Rahba Kedima) and covered souks straight to Ben Youssef Madrasa and Rue Kaat Benahid.',
        pickupPoint: 'North side of Jemaa el-Fna (Rue des Banques / Souk Semmarine)',
        dropoffPoint: 'Ben Youssef Madrasa / Rue Kaat Benahid',
        guideSteps: [
          {
            stepNumber: 1,
            title: 'Walk North via Rahba Kedima or Souk Semmarine',
            description:
              'Exit Jemaa el-Fna northeast via Rue des Banques / Rahba Kedima (Spice Square) or north via Souk Semmarine following brown signs for "Medersa Ben Youssef".',
            landmarkOrStop: 'Place Rahba Kedima (Spice Square)',
          },
          {
            stepNumber: 2,
            title: 'Pass the Koubba & Marrakech Museum',
            description:
              'Continue north past Souk el Kebir to Place Ben Youssef (Almoravid Koubba and Marrakech Museum).',
            landmarkOrStop: 'Place Ben Youssef',
          },
          {
            stepNumber: 3,
            title: 'Turn onto Rue Kaat Benahid',
            description:
              'Ben Youssef Madrasa sits right at the southern edge of Kaat Benahid; residential riads and cooking schools branch off Rue Kaat Benahid.',
            landmarkOrStop: 'Ben Youssef Madrasa / Rue Kaat Benahid',
          },
        ],
        advices: [
          {
            id: 'mk-jef-kb-signs-scam',
            type: 'scam-alert',
            title: 'Ignore "Madrasa Closed / Tannery This Way" Touts',
            message:
              'Near Ben Youssef and Kaat Benahid crossroads, touts routinely tell tourists the Madrasa is closed or try to "help" with directions toward the Bab Debbagh tanneries. Follow offline GPS and keep walking.',
          },
        ],
      },
      {
        id: 'mk-jef-kb-taxi',
        mode: 'petit-taxi',
        label: 'Beige Petit Taxi (Perimeter Drop + 6–10 min Walk)',
        tag: 'With Luggage',
        price: {
          currency: 'MAD',
          min: 12,
          max: 35,
          unit: 'per-ride',
          meterExpected: true,
          priceNote:
            'Metered fare ~10–15 MAD; tourist quotes at Jemaa el-Fna ranks often 30–50 MAD. Because taxis must loop outside the Medina, driving + walking takes longer than walking without bags.',
          nightSurchargeNote: '+50% after 20:00 (~20–45 MAD street reality).',
        },
        durationMinutes: { min: 14, max: 25 },
        distanceKm: 2.5,
        comfort: 3,
        availability: 'always',
        info: 'Only worthwhile if carrying suitcases. Taxis cannot enter Kaat Benahid—they drop you at Rue Dar El Bacha, Place Riad Laarous, or Bab Taghzout depending on your riad’s derb (6–10 min walk inward).',
        pickupPoint: 'Rue de la Koutoubia / Arset El Bilk',
        dropoffPoint: 'Rue Dar El Bacha, Place Riad Laarous, or Bab Taghzout',
        guideSteps: [
          {
            stepNumber: 1,
            title: 'Confirm Your Riad’s Exact Drop-Off Gate',
            description:
              'Before boarding, check whether your Kaat Benahid destination is closer to Dar El Bacha (west), Riad Laarous (northwest), Bab Taghzout (north), or Ben Saleh (east).',
          },
          {
            stepNumber: 2,
            title: 'Take Taxi Around the Perimeter',
            description:
              'Flag a moving cab on Avenue El Mouahidine, confirm the meter, and ride around the northern or western Medina boundary.',
            landmarkOrStop: 'Rue Dar El Bacha / Bab Taghzout',
          },
          {
            stepNumber: 3,
            title: 'Walk Inward or Use a Riad Porter',
            description:
              'Walk 6–10 minutes into the pedestrian alleys, ideally met by your riad staff or a handcart porter (20–30 MAD agreed upfront).',
          },
        ],
      },
      {
        id: 'mk-jef-kb-app',
        mode: 'ride-app',
        label: 'Ride-Hailing App (to Nearest Perimeter Gate)',
        tag: 'With Luggage',
        price: {
          currency: 'MAD',
          min: 18,
          max: 45,
          unit: 'per-ride',
          meterExpected: false,
          priceNote:
            'inDrive ~18–28 MAD cash; Roby ~25–35 MAD; Uber ~30–48 MAD to Dar El Bacha or Bab Taghzout.',
        },
        durationMinutes: { min: 15, max: 25 },
        distanceKm: 2.5,
        comfort: 3,
        availability: 'frequent',
        operatorsOrApps: ['inDrive', 'Roby', 'Uber'],
        info: 'Drops at the vehicle boundary (Dar El Bacha or Bab Taghzout); cannot enter Kaat Benahid alleys.',
        pickupPoint: 'Avenue Mohammed V near Cyber Park',
        dropoffPoint: 'Rue Dar El Bacha or Bab Taghzout',
      },
    ],
    categoryNotes: {
      stays:
        'Kaat Benahid riads are deep in pedestrian alleys—always message your riad ahead to meet you at Dar El Bacha, Riad Laarous, or Bab Taghzout with a luggage porter.',
      eats:
        'Easy 10-min walk from Jemaa el-Fna for daytime lunches around Place Ben Youssef or Café des Épices; ask restaurant staff or offline maps to guide you out after dark when souk shutters close.',
      'things-to-do':
        'Ben Youssef Madrasa, Marrakech Museum, and Almoravid Koubba are all best reached on foot—arrive right at 09:00 opening to beat tour crowds.',
      shops:
        'Directly connected to Marrakech’s densest copper, leather, and spice souks on foot.',
    },
  },

  // 7. Jemaa el-Fna <-> Guéliz
  {
    id: 'marrakech:jemaa-el-fna->gueliz',
    cityId: 'marrakech',
    fromNeighborhood: 'Jemaa el-Fna',
    toNeighborhood: 'Guéliz',
    bidirectional: true,
    estimatedDistanceKm: 2.9,
    summary:
      'About 2.6–3.2 km northwest along straight Avenue Mohammed V linking the Medina to Marrakech’s modern downtown (Place 16 Novembre, Carré Eden, cafés, galleries). A 8–15 minute petit taxi or ride-app trip is the easiest option; Marrakech Hafila Bus 1 is a 4–5 MAD budget alternative, or you can walk the tree-lined boulevard in ~35 minutes.',
    options: [
      {
        id: 'mk-jef-gue-taxi',
        mode: 'petit-taxi',
        label: 'Beige Petit Taxi (Metered along Av. Mohammed V)',
        recommended: true,
        tag: 'Best Overall',
        price: {
          currency: 'MAD',
          min: 15,
          max: 25,
          unit: 'per-ride',
          meterExpected: true,
          priceNote:
            'Real metered day fare is 15–25 MAD. Warning: parked drivers at Jemaa el-Fna/Koutoubia regularly ask 50–80 MAD with a "broken meter". Walk 100 m up Avenue Mohammed V to flag a moving cab!',
          nightSurchargeNote: '+50% after 20:00 (~22–38 MAD metered; ~50–80 MAD quoted).',
        },
        durationMinutes: { min: 8, max: 15 },
        distanceKm: 2.9,
        comfort: 4,
        availability: 'always',
        info: 'Fastest point-to-point transport across modern avenues. Petit taxis carry max 3 passengers and drop right in front of Carré Eden, Place 16 Novembre, or Guéliz restaurants.',
        pickupPoint: 'Avenue Mohammed V (north of Koutoubia) or Place 16 Novembre / Carré Eden',
        dropoffPoint: 'Place 16 Novembre, Carré Eden, or Avenue Mohammed V (Guéliz)',
        guideSteps: [
          {
            stepNumber: 1,
            title: 'Walk Onto Avenue Mohammed V',
            description:
              'Skip the stationary taxis parked right at Jemaa el-Fna/Koutoubia. Walk ~100–150 m northwest onto Avenue Mohammed V toward Cyber Park.',
            landmarkOrStop: 'Avenue Mohammed V / Cyber Park',
          },
          {
            stepNumber: 2,
            title: 'Flag a Moving Beige Petit Taxi',
            description:
              'Wave down an available taxi heading toward Guéliz, ask for "Guéliz / Carré Eden", and say "Compteur, afak".',
          },
          {
            stepNumber: 3,
            title: 'Pay Cash in Small Notes',
            description:
              'Expect 15–25 MAD on the meter by day (22–38 MAD after 20:00). Have 10 or 20 MAD notes ready.',
            landmarkOrStop: 'Place 16 Novembre / Carré Eden',
          },
        ],
        advices: [
          {
            id: 'mk-jef-gue-rush',
            type: 'tip',
            title: 'Evening Traffic Slowdowns (18:00–20:30)',
            message:
              'Avenue Mohammed V and Place 16 Novembre get congested around sunset and dinner rush—allow 15–20 minutes during peak evening traffic.',
          },
        ],
      },
      {
        id: 'mk-jef-gue-app',
        mode: 'ride-app',
        label: 'Ride-Hailing App (inDrive / Uber / Roby)',
        tag: 'No Haggling',
        price: {
          currency: 'MAD',
          min: 18,
          max: 50,
          unit: 'per-ride',
          meterExpected: false,
          priceNote:
            'inDrive typically 18–30 MAD (cash); Roby ~25–35 MAD (metered taxi + booking fee); Uber (licensed VTC, relaunched Nov 2025) typically 30–50 MAD. Bolt has patchy coverage/cancellations in Marrakech.',
        },
        durationMinutes: { min: 10, max: 18 },
        distanceKm: 2.9,
        comfort: 4,
        availability: 'frequent',
        operatorsOrApps: ['inDrive', 'Uber', 'Roby'],
        info: 'Very reliable in Guéliz where drivers pick up right at cafés and malls without taxi-rank friction. On the Jemaa el-Fna side, set pickup on Avenue Mohammed V near Cyber Park.',
        pickupPoint: 'Avenue Mohammed V (near Cyber Park / Ensemble Artisanal) or Carré Eden in Guéliz',
        dropoffPoint: 'Guéliz central avenues or Koutoubia perimeter',
      },
      {
        id: 'mk-jef-gue-bus',
        mode: 'city-bus',
        label: 'Marrakech Hafila City Bus (Line 1, 8, 10, 12)',
        tag: 'Cheapest',
        price: {
          currency: 'MAD',
          min: 4,
          max: 5,
          unit: 'per-person',
          priceNote:
            '4–5 MAD paid in coins directly on board. Avoid Line 19 Airport Express unless you want to pay 30 MAD.',
        },
        durationMinutes: { min: 12, max: 22 },
        distanceKm: 3.0,
        comfort: 2,
        availability: 'frequent',
        operatorsOrApps: ['Marrakech Hafila (Supratours)'],
        info: 'Bus Line 1 runs straight up Avenue Mohammed V from Arset El Bilk (Jemaa el-Fna) past Ensemble Artisanal right to Carré Eden and Place 16 Novembre in Guéliz.',
        pickupPoint: 'Arset El Bilk bus hub (Place Foucauld) or Carré Eden stop',
        dropoffPoint: 'Carré Eden / Place 16 Novembre (or Arset El Bilk in reverse)',
        guideSteps: [
          {
            stepNumber: 1,
            title: 'Board Bus Line 1 at Arset El Bilk',
            description:
              'Wait at the Terminus Arset El Bilk bus stops beside Koutoubia for Line 1 (or Lines 8/10/12).',
            landmarkOrStop: 'Terminus Arset El Bilk',
          },
          {
            stepNumber: 2,
            title: 'Pay 4–5 MAD Cash & Watch for Carré Eden',
            description:
              'Stops are not announced—track your position on Google Maps and press the stop button at Carré Eden / Place 16 Novembre.',
            landmarkOrStop: 'Carré Eden Shopping Centre',
          },
        ],
      },
      {
        id: 'mk-jef-gue-walk',
        mode: 'walk',
        label: 'Walk Along Avenue Mohammed V',
        tag: 'Scenic Stroll',
        price: {
          currency: 'MAD',
          fixed: 0,
          unit: 'per-person',
          priceNote: 'Free.',
        },
        durationMinutes: { min: 32, max: 42 },
        distanceKm: 2.8,
        comfort: 3,
        availability: 'always',
        info: 'Flat, wide, paved sidewalks the entire length of Avenue Mohammed V passing Cyber Park, Bab Nkob gate, and modern palm-lined boulevards. Great in cool mornings or evenings; tiring in afternoon summer heat.',
        pickupPoint: 'Koutoubia / Jemaa el-Fna',
        dropoffPoint: 'Place 16 Novembre / Carré Eden (Guéliz)',
      },
      {
        id: 'mk-jef-gue-caleche',
        mode: 'caleche',
        label: 'Horse-Drawn Carriage (Calèche)',
        tag: 'Leisure Ride',
        price: {
          currency: 'MAD',
          min: 150,
          max: 250,
          unit: 'per-car',
          priceNote:
            'Negotiated upfront per carriage (up to 4–5 people) for the transfer/sightseeing loop.',
        },
        durationMinutes: { min: 20, max: 30 },
        distanceKm: 3.0,
        comfort: 3,
        availability: 'frequent',
        info: 'Traditional carriage ride straight up palm-lined Avenue Mohammed V into Guéliz.',
        pickupPoint: 'Koutoubia / Arset El Bilk calèche stand',
        dropoffPoint: 'Place 16 Novembre / Plaza (Guéliz)',
      },
    ],
    categoryNotes: {
      stays:
        'Guéliz hotels have full driveway access for taxis, Uber, and airport transfers—no porters needed.',
      eats:
        'Easy 10-min taxi or inDrive hop for Guéliz cafés, bistros, and licensed wine bars; book Uber/inDrive or insist on meter for the ride back after dinner.',
      'things-to-do':
        'Links Jemaa el-Fna with MACMA gallery, Théâtre Royal, and contemporary art spaces along Avenue Mohammed V.',
      shops:
        'Carré Eden Mall, Zara/international brands, Carrefour Market (alcohol section), and Guéliz concept stores sit directly along Avenue Mohammed V.',
    },
  },

  // 8. Jemaa el-Fna <-> Hivernage
  {
    id: 'marrakech:jemaa-el-fna->hivernage',
    cityId: 'marrakech',
    fromNeighborhood: 'Jemaa el-Fna',
    toNeighborhood: 'Hivernage',
    bidirectional: true,
    estimatedDistanceKm: 2.3,
    summary:
      'About 2.0–2.6 km west/southwest of Jemaa el-Fna, home to luxury hotels, Palais des Congrès, Menara Mall, and Marrakech’s main lounges/nightlife. A 6–12 minute petit taxi or ride-app trip is the practical standard—especially at night—while walking takes 22–32 minutes past Koutoubia and La Mamounia.',
    options: [
      {
        id: 'mk-jef-hiv-taxi',
        mode: 'petit-taxi',
        label: 'Beige Petit Taxi (to Av. Echouhada / Av. Mohammed VI)',
        recommended: true,
        tag: 'Best Overall',
        price: {
          currency: 'MAD',
          min: 12,
          max: 25,
          unit: 'per-ride',
          meterExpected: true,
          priceNote:
            'Metered daytime fare is 12–22 MAD. Watch out: taxis parked outside luxury Hivernage hotels and Jemaa el-Fna frequently demand 40–60 MAD flat—walk to the main avenue and flag moving traffic.',
          nightSurchargeNote: '+50% after 20:00 (~20–35 MAD metered; ~40–70 MAD quoted outside clubs).',
        },
        durationMinutes: { min: 6, max: 12 },
        distanceKm: 2.4,
        comfort: 4,
        availability: 'always',
        info: 'Fast, door-to-door link via Avenue Hommane El Fetouaki / Avenue Echouhada right to luxury hotel entrances, Menara Mall, and Avenue Mohammed VI.',
        pickupPoint: 'Rue de la Koutoubia / Av. Hommane El Fetouaki (or Av. Echouhada in Hivernage)',
        dropoffPoint: 'Hotel entrance, Palais des Congrès, or Menara Mall',
        guideSteps: [
          {
            stepNumber: 1,
            title: 'Avoid Stationary Hotel/Square Ranks',
            description:
              'Outside Hivernage 5-star hotels or Koutoubia, parked taxis almost always quote flat tourist prices. Step to the main boulevard and wave a passing beige cab.',
            landmarkOrStop: 'Avenue Echouhada / Avenue Hommane El Fetouaki',
          },
          {
            stepNumber: 2,
            title: 'Request Meter & Destination',
            description:
              'Name your hotel, "Menara Mall", or "Palais des Congrès" (or "Koutoubia / Jemaa el-Fna" going back) and ask "Compteur, afak".',
          },
        ],
        advices: [
          {
            id: 'mk-jef-hiv-club-taxis',
            type: 'night',
            title: 'Late-Night Quotes Outside Hivernage Venues',
            message:
              'Taxis waiting outside Hivernage lounges, casinos, and clubs after midnight routinely refuse meters and demand 50–100 MAD back to the Medina. Use Uber/inDrive or walk to Avenue Mohammed VI to flag a moving cab.',
          },
        ],
      },
      {
        id: 'mk-jef-hiv-app',
        mode: 'ride-app',
        label: 'Ride-Hailing App (inDrive / Uber / Roby)',
        tag: 'Best at Night',
        price: {
          currency: 'MAD',
          min: 18,
          max: 48,
          unit: 'per-ride',
          meterExpected: false,
          priceNote:
            'inDrive ~18–28 MAD cash; Roby ~25–35 MAD; Uber ~30–48 MAD (ideal late at night when street taxis overcharge).',
        },
        durationMinutes: { min: 7, max: 14 },
        distanceKm: 2.4,
        comfort: 4,
        availability: 'frequent',
        operatorsOrApps: ['inDrive', 'Uber', 'Roby'],
        info: 'Top choice for evening dinners and nightlife in Hivernage, giving fixed/agreed prices straight to hotel doors.',
        pickupPoint: 'Av. Mohammed V / Koutoubia side streets or Hivernage hotel driveways',
        dropoffPoint: 'Hivernage hotels / Palais des Congrès / Koutoubia perimeter',
      },
      {
        id: 'mk-jef-hiv-walk',
        mode: 'walk',
        label: 'Walk Past Koutoubia & La Mamounia',
        tag: 'Pleasant Stroll',
        price: {
          currency: 'MAD',
          fixed: 0,
          unit: 'per-person',
          priceNote: 'Free.',
        },
        durationMinutes: { min: 22, max: 32 },
        distanceKm: 2.2,
        comfort: 4,
        availability: 'always',
        info: 'Safe, leafy, upscale sidewalk walk passing Koutoubia Mosque, Parc Lalla Hasna, La Mamounia, and wide palm-lined Hivernage boulevards.',
        pickupPoint: 'Koutoubia Mosque / Jemaa el-Fna',
        dropoffPoint: 'Avenue Echouhada / Menara Mall / Palais des Congrès',
        guideSteps: [
          {
            stepNumber: 1,
            title: 'Walk West Past Koutoubia & Bab Jdid',
            description:
              'Head west past Koutoubia Gardens and La Mamounia Palace along Avenue Hommane El Fetouaki out through Bab Jdid.',
            landmarkOrStop: 'La Mamounia / Bab Jdid',
          },
          {
            stepNumber: 2,
            title: 'Follow Avenue Echouhada into Hivernage',
            description:
              'Continue west onto wide, leafy Avenue Echouhada toward Palais des Congrès, luxury resorts, and Menara Mall.',
            landmarkOrStop: 'Avenue Echouhada / Menara Mall',
          },
        ],
      },
      {
        id: 'mk-jef-hiv-bus',
        mode: 'city-bus',
        label: 'Marrakech Hafila City Bus (Lines 11, 18)',
        tag: 'Cheapest Motor',
        price: {
          currency: 'MAD',
          min: 4,
          max: 5,
          unit: 'per-person',
          priceNote:
            '4–5 MAD in coins on urban lines (Lines 11/18 pass Menara/Hivernage avenues). Line 19 Airport Shuttle also stops at Menara Mall/Av. Menara but charges 30 MAD.',
        },
        durationMinutes: { min: 10, max: 18 },
        distanceKm: 2.5,
        comfort: 2,
        availability: 'daytime-only',
        operatorsOrApps: ['Marrakech Hafila (Supratours)'],
        info: 'Budget daytime connection along Avenue de la Ménara and Avenue Echouhada.',
        pickupPoint: 'Arset El Bilk bus hub (Place Foucauld)',
        dropoffPoint: 'Hivernage / Menara Mall / Av. de la Ménara stop',
      },
      {
        id: 'mk-jef-hiv-caleche',
        mode: 'caleche',
        label: 'Horse-Drawn Carriage (Calèche)',
        tag: 'Romantic Loop',
        price: {
          currency: 'MAD',
          min: 150,
          max: 250,
          unit: 'per-car',
          priceNote: 'Negotiated per carriage (1–4 passengers) from Koutoubia rank.',
        },
        durationMinutes: { min: 15, max: 25 },
        distanceKm: 2.4,
        comfort: 3,
        availability: 'frequent',
        info: 'Classic evening ride passing the illuminated Koutoubia, Medina ramparts, and Hivernage’s palm-lined avenues.',
        pickupPoint: 'Koutoubia / Arset El Bilk calèche stand',
        dropoffPoint: 'La Mamounia / Hivernage hotel boulevards',
      },
    ],
    categoryNotes: {
      stays:
        'Hivernage resorts have wide drop-off drives and concierge taxis; always ask the concierge to summon a metered cab or book via Uber/inDrive rather than taking parked gate cabs without agreeing a price.',
      eats:
        'A 25-min sunset stroll over via Bab Jdid and La Mamounia is lovely for dinner; take an Uber, inDrive, or metered petit taxi back after midnight.',
      'things-to-do':
        'Convenient access to Menara Gardens (just west of Hivernage), Royal Tennis Club, and luxury hotel spas.',
      shops:
        'Menara Mall offers indoor air-conditioned shopping, supermarket, and family entertainment.',
    },
  },

  // 9. Jemaa el-Fna <-> Majorelle
  {
    id: 'marrakech:jemaa-el-fna->majorelle',
    cityId: 'marrakech',
    fromNeighborhood: 'Jemaa el-Fna',
    toNeighborhood: 'Majorelle',
    bidirectional: true,
    estimatedDistanceKm: 2.8,
    summary:
      'About 2.6–3.0 km north-northwest of Jemaa el-Fna (Jardin Majorelle & Yves Saint Laurent Museum). A 10–15 minute petit taxi or ride-app ride is strongly recommended—especially because Jardin Majorelle uses strict timed online tickets. Marrakech Hafila Buses 12 and 15 offer a 4–5 MAD budget link via Ben Tbib stop, while walking takes ~35 minutes.',
    options: [
      {
        id: 'mk-jef-maj-taxi',
        mode: 'petit-taxi',
        label: 'Beige Petit Taxi (to Rue Yves Saint Laurent)',
        recommended: true,
        tag: 'Best Overall',
        price: {
          currency: 'MAD',
          min: 15,
          max: 28,
          unit: 'per-ride',
          meterExpected: true,
          priceNote:
            'Real metered day fare is 15–25 MAD. Warning: both Jemaa el-Fna rank taxis and the taxis queuing outside Jardin Majorelle exit routinely demand 50–80 MAD flat. Walk 100 m onto Boulevard Yacoub El Mansour to flag a passing metered cab!',
          nightSurchargeNote: '+50% after 20:00 (garden closes at 17:30–18:00).',
        },
        durationMinutes: { min: 10, max: 16 },
        distanceKm: 2.9,
        comfort: 4,
        availability: 'always',
        info: 'Drops right on Rue Yves Saint Laurent beside Jardin Majorelle, Berber Museum, and YSL Museum.',
        pickupPoint: 'Avenue El Mouahidine / Avenue Mohammed V (north of Koutoubia)',
        dropoffPoint: 'Rue Yves Saint Laurent (Jardin Majorelle / YSL Museum)',
        guideSteps: [
          {
            stepNumber: 1,
            title: 'Flag a Moving Taxi Away from Tourist Ranks',
            description:
              'Going to the garden, hail a passing beige cab on Avenue El Mouahidine or Avenue Mohammed V. Coming back, walk 1–2 minutes west out of Rue Yves Saint Laurent onto Boulevard Yacoub El Mansour before hailing.',
            landmarkOrStop: 'Boulevard Yacoub El Mansour',
          },
          {
            stepNumber: 2,
            title: 'Confirm Meter ("Compteur")',
            description:
              'Ask for "Jardin Majorelle, compteur afak". Metered fare normally lands around 15–25 MAD.',
          },
        ],
        advices: [
          {
            id: 'mk-jef-maj-exit-scam',
            type: 'scam-alert',
            title: 'Overpriced Taxis Queuing Outside Jardin Majorelle',
            message:
              'Taxis waiting directly outside the Jardin Majorelle / YSL Museum exit almost always refuse the meter and quote 60–100 MAD back to Jemaa el-Fna. Walk 100 m to the main avenue or book inDrive/Uber.',
          },
        ],
      },
      {
        id: 'mk-jef-maj-app',
        mode: 'ride-app',
        label: 'Ride-Hailing App (inDrive / Roby / Uber)',
        tag: 'Easy Return',
        price: {
          currency: 'MAD',
          min: 18,
          max: 48,
          unit: 'per-ride',
          meterExpected: false,
          priceNote:
            'inDrive ~18–30 MAD cash; Roby ~25–35 MAD; Uber ~30–48 MAD.',
        },
        durationMinutes: { min: 10, max: 18 },
        distanceKm: 2.9,
        comfort: 4,
        availability: 'frequent',
        operatorsOrApps: ['inDrive', 'Roby', 'Uber'],
        info: 'Especially handy for your return trip from Jardin Majorelle so you skip haggling with drivers outside the museum.',
        pickupPoint: 'Avenue Mohammed V near Cyber Park (or Rue Yves Saint Laurent corner going back)',
        dropoffPoint: 'Jardin Majorelle / YSL Museum',
      },
      {
        id: 'mk-jef-maj-bus',
        mode: 'city-bus',
        label: 'Marrakech Hafila City Bus (Line 12 or 15 to Ben Tbib)',
        tag: 'Cheapest',
        price: {
          currency: 'MAD',
          min: 4,
          max: 5,
          unit: 'per-person',
          priceNote: '4–5 MAD paid in cash/coins directly to the driver.',
        },
        durationMinutes: { min: 15, max: 25 },
        distanceKm: 3.1,
        comfort: 2,
        availability: 'daytime-only',
        operatorsOrApps: ['Marrakech Hafila (Supratours)'],
        info: 'Budget local bus route stopping at Ben Tbib (~5 minutes on foot from Jardin Majorelle).',
        pickupPoint: 'Koutoubia / Arset El Bilk bus stop',
        dropoffPoint: 'Ben Tbib bus stop (5-min walk to Jardin Majorelle)',
        guideSteps: [
          {
            stepNumber: 1,
            title: 'Board Bus 12 or 15 at Koutoubia',
            description:
              'Walk a couple of minutes past Arset El Bilk to the Koutoubia bus stop and board Line 12 or Line 15.',
            landmarkOrStop: 'Koutoubia Bus Stop',
          },
          {
            stepNumber: 2,
            title: 'Exit at Ben Tbib Stop',
            description:
              'Pay 4–5 MAD cash and ask the driver to alert you for "Ben Tbib / Majorelle", then walk 5 minutes to Rue Yves Saint Laurent.',
            landmarkOrStop: 'Ben Tbib Stop',
          },
        ],
      },
      {
        id: 'mk-jef-maj-walk',
        mode: 'walk',
        label: 'Walk via Avenue El Mouahidine & Blvd Yacoub El Mansour',
        tag: 'Budget Walk',
        price: {
          currency: 'MAD',
          fixed: 0,
          unit: 'per-person',
          priceNote: 'Free.',
        },
        durationMinutes: { min: 32, max: 40 },
        distanceKm: 2.7,
        comfort: 3,
        availability: 'always',
        info: 'Flat walk past Cyber Park, Bab Doukkala walls, and residential Guéliz boulevards. Comfortable in morning hours; very exposed to sun in summer afternoons.',
        pickupPoint: 'Jemaa el-Fna / Koutoubia',
        dropoffPoint: 'Rue Yves Saint Laurent (Jardin Majorelle)',
      },
      {
        id: 'mk-jef-maj-caleche',
        mode: 'caleche',
        label: 'Horse-Drawn Carriage (Calèche)',
        tag: 'Scenic Tour',
        price: {
          currency: 'MAD',
          min: 180,
          max: 300,
          unit: 'per-car',
          priceNote:
            'Negotiated upfront per carriage (1–4 passengers); drivers often quote 300–400 MAD one-way or round-trip with wait time.',
        },
        durationMinutes: { min: 20, max: 30 },
        distanceKm: 3.0,
        comfort: 3,
        availability: 'frequent',
        info: 'Traditional open-air ride skirting the western Medina ramparts up to Jardin Majorelle.',
        pickupPoint: 'Koutoubia / Arset El Bilk calèche stand',
        dropoffPoint: 'Jardin Majorelle entrance',
      },
    ],
    advices: [
      {
        id: 'mk-jef-maj-tickets',
        type: 'warning',
        title: 'Online Timed Tickets Required (No Gate Sales)',
        message:
          'Jardin Majorelle tickets (~170 MAD garden-only; ~330 MAD combo with Berber & YSL museums) are sold ONLY online at tickets.jardinmajorelle.com with fixed timed entry slots. Allow 25–30 minutes transit buffer so you do not miss your entry window.',
      },
    ],
    categoryNotes: {
      stays:
        'Boutique hotels near Majorelle and northern Guéliz have easy street drop-offs for taxis, Uber, and transfers.',
      eats:
        'Nice cafés line Rue Yves Saint Laurent (including Café Majorelle and 33 Rue Majorelle café) before heading back south to the Medina.',
      'things-to-do':
        'Book the 08:00 opening slot online at tickets.jardinmajorelle.com and leave Jemaa el-Fna by 07:35 via metered taxi or inDrive. Note YSL Museum is closed Wednesdays.',
      shops:
        'Upscale Moroccan lifestyle concept stores (33 Rue Majorelle, YSL Museum boutique) sit directly opposite the garden gates.',
    },
  },
];


import type {
  NeighborhoodZoneGroup,
  NeighborhoodRoute,
} from '../schema';

export const RESEARCHED_NEIGHBORHOOD_ZONES: NeighborhoodZoneGroup[] = [
  {
    id: 'marrakech-north-west-residential',
    cityId: 'marrakech',
    zoneName: 'Northwest Residential & University Belt',
    neighborhoods: ['Semlalia', 'Victor Hugo', 'Targa'],
    carAccess: 'full',
    nearestDropOffGates: [
      'Faculté des Sciences Semlalia / Av. Abdelkrim El Khattabi',
      'Lycée Victor Hugo / Petit Marché (Route de Targa)',
      'Entrée Targa / Carrefour Targa',
    ],
    zoneNotes:
      'Modern boulevard and villa quarters northwest of Guéliz with full vehicle access. Semlalia and Victor Hugo sit inside normal petit taxi meter range (18–32 MAD day), whereas Targa stretches 7–10 km west along Route de Targa where outer resorts rely on agreed fares, ride-apps, or hotel shuttles.',
  },
  {
    id: 'marrakech-palmeraie-oasis',
    cityId: 'marrakech',
    zoneName: 'Palmeraie Oasis & Resort Belt',
    neighborhoods: ['Palmeraie'],
    carAccess: 'full',
    nearestDropOffGates: [
      'Circuit de la Palmeraie',
      'Route de Fès (N8) Resort Entrances',
      'Ouahat Sidi Brahim',
    ],
    zoneNotes:
      'Sprawling 13,000-hectare palm grove 10–15 km northeast of the Medina. Full car access to resorts and quad/camel camps, but sits on or beyond the municipal petit taxi perimeter—return pickups from deep inside the grove can be scarce without a hotel shuttle, pre-booked driver, or ride-app.',
  },
];

export const RESEARCHED_NEIGHBORHOOD_ROUTES: NeighborhoodRoute[] = [
  // 10. Jemaa el-Fna <-> Palmeraie
  {
    id: 'marrakech:jemaa-el-fna->palmeraie',
    cityId: 'marrakech',
    fromNeighborhood: 'Jemaa el-Fna',
    toNeighborhood: 'Palmeraie',
    bidirectional: true,
    estimatedDistanceKm: 11.5,
    summary:
      'Sprawling palm oasis and resort zone 10–14 km northeast of Jemaa el-Fna (18–30 min drive). Not walkable. Because it sits at or past the urban petit taxi boundary and return legs are often empty, drivers negotiate flat rates (50–100 MAD) or prefer grand taxis/private transfers (100–180 MAD). Ride-apps work well outbound, while hotel/activity shuttles are best for guaranteed round-trips.',
    options: [
      {
        id: 'mk-jef-pal-taxi',
        mode: 'petit-taxi',
        label: 'Beige Petit Taxi (Agreed Fare to Near Palmeraie)',
        recommended: true,
        tag: 'Best Overall',
        price: {
          currency: 'MAD',
          min: 50,
          max: 100,
          unit: 'per-ride',
          meterExpected: false,
          priceNote:
            'Official meter rarely used out to Palmeraie (and many drivers refuse outer resorts beyond city limits). Closer Circuit de la Palmeraie spots settle around 50–80 MAD day; deeper resorts cost 80–120 MAD.',
          nightSurchargeNote: '+50% after 20:00 (~80–150 MAD street reality).',
        },
        durationMinutes: { min: 18, max: 30 },
        distanceKm: 11.5,
        comfort: 4,
        availability: 'always',
        info: 'Fastest on-demand option for 1–3 passengers to closer Palmeraie resorts and quad/camel bases. Always agree on the exact resort/camp and total fare before departing.',
        pickupPoint: 'Avenue El Mouahidine / Koutoubia perimeter (or resort gate in reverse)',
        dropoffPoint: 'Circuit de la Palmeraie / Route de Fès resort or activity camp',
        guideSteps: [
          {
            stepNumber: 1,
            title: 'Show Exact GPS Pin Before Boarding',
            description:
              'The Palmeraie covers 13,000 hectares with dozens of scattered resorts and camps. Show the exact Google Maps pin to confirm the driver knows the road and accepts the distance.',
            landmarkOrStop: 'Koutoubia / Arset El Bilk perimeter',
          },
          {
            stepNumber: 2,
            title: 'Agree Total Price Upfront (50–100 MAD)',
            description:
              'Confirm the total car price in dirhams before loading bags—drivers rarely run the meter past Bab El Khemis because they usually drive back empty.',
          },
          {
            stepNumber: 3,
            title: 'Plan Your Return Pickup',
            description:
              'Do not expect passing petit taxis on rural Palmeraie lanes. Ask your resort reception to call a taxi, pre-arrange a return time with your driver, or use Uber/inDrive.',
            landmarkOrStop: 'Circuit de la Palmeraie',
          },
        ],
        advices: [
          {
            id: 'mk-jef-pal-refusal',
            type: 'warning',
            title: 'Outer Resort Refusals & Empty Returns',
            message:
              'Petit taxis are legally restricted to city limits; drivers frequently refuse deep Palmeraie resorts beyond 12 km or ask for round-trip compensation. For far-out resorts or 4+ travelers, take a grand taxi or pre-booked transfer.',
          },
        ],
      },
      {
        id: 'mk-jef-pal-app',
        mode: 'ride-app',
        label: 'Ride-Hailing App (inDrive / Uber / Roby)',
        tag: 'No Haggling',
        price: {
          currency: 'MAD',
          min: 50,
          max: 130,
          unit: 'per-ride',
          meterExpected: false,
          priceNote:
            'inDrive typically 45–80 MAD cash (higher bid needed at dusk/night for empty return); Roby ~60–95 MAD; Uber (licensed VTC) typically 75–130 MAD.',
        },
        durationMinutes: { min: 20, max: 32 },
        distanceKm: 12.0,
        comfort: 4,
        availability: 'frequent',
        operatorsOrApps: ['inDrive', 'Uber', 'Roby'],
        info: 'Very reliable for getting TO the Palmeraie with transparent pricing, though wait times for a return pickup from quiet desert-edge camps can be 15–30 minutes.',
        pickupPoint: 'Avenue Mohammed V near Cyber Park (avoid Jemaa el-Fna rank)',
        dropoffPoint: 'Circuit de la Palmeraie resort / camp gate',
      },
      {
        id: 'mk-jef-pal-shuttle',
        mode: 'shuttle',
        label: 'Resort or Activity Tour Shuttle',
        tag: 'Best Round-Trip',
        price: {
          currency: 'MAD',
          min: 0,
          max: 100,
          unit: 'per-person',
          priceNote:
            'Many Palmeraie resorts run complimentary or ~50 MAD scheduled guest shuttles to Koutoubia/Jemaa el-Fna; quad, buggy, and camel bookings almost always include free hotel/Medina-gate pickup & drop-off.',
        },
        durationMinutes: { min: 20, max: 35 },
        distanceKm: 12.0,
        comfort: 4,
        availability: 'scheduled',
        info: 'Eliminates return-pickup stress completely if staying at a Palmeraie resort or visiting for quad/camel excursions.',
        pickupPoint: 'Koutoubia / Arset El Bilk or closest Medina gate',
        dropoffPoint: 'Palmeraie resort reception or activity base',
      },
      {
        id: 'mk-jef-pal-grand',
        mode: 'grand-taxi',
        label: 'Private Grand Taxi / Pre-Booked Transfer',
        tag: 'Groups 4–6 / Luggage',
        price: {
          currency: 'MAD',
          min: 100,
          max: 180,
          unit: 'per-car',
          priceNote:
            'Agreed flat rate per vehicle (up to 6 passengers in a grand taxi or 4–7 in a private van). Fair daytime price is 100–150 MAD; late night 140–200 MAD.',
        },
        durationMinutes: { min: 18, max: 30 },
        distanceKm: 12.0,
        comfort: 4,
        availability: 'always',
        info: 'Best option for families, golf bags, or 4–6 travelers heading to outer Palmeraie villas and resorts.',
        pickupPoint: 'Bab Doukkala / Koutoubia perimeter or hotel reception',
        dropoffPoint: 'Any Palmeraie villa, golf club, or resort',
      },
      {
        id: 'mk-jef-pal-bus',
        mode: 'city-bus',
        label: 'Marrakech Hafila City Bus (Line 18 / Line 2 / Line 7 Edge)',
        tag: 'Cheapest',
        price: {
          currency: 'MAD',
          min: 4,
          max: 5,
          unit: 'per-person',
          priceNote:
            '4–5 MAD cash on board. Note: Marrakech’s old red Hop-On Hop-Off Palmeraie tourist bus is no longer operating as of 2026.',
        },
        durationMinutes: { min: 35, max: 55 },
        distanceKm: 11.0,
        comfort: 2,
        availability: 'daytime-only',
        operatorsOrApps: ['Marrakech Hafila (Supratours)'],
        info: 'Reaches only the western/southern edges (e.g. Line 18 from Bab Doukkala to Palmeraie edge, or Lines 2/7 to Bab El Khemis / Ain Itti), leaving a 15–35 minute walk along dusty roads to most resorts or activity camps.',
        pickupPoint: 'Bab Doukkala (Line 18) or Arset El Bilk (Lines 2/7)',
        dropoffPoint: 'Palmeraie perimeter stop / Ain Itti',
      },
      {
        id: 'mk-jef-pal-caleche',
        mode: 'caleche',
        label: 'Horse-Drawn Carriage (Calèche)',
        tag: 'Scenic Excursion',
        price: {
          currency: 'MAD',
          min: 250,
          max: 450,
          unit: 'per-car',
          priceNote:
            'Negotiated per carriage (up to 4 passengers) for a 35–50 min one-way ride or 1.5–2 hour palm-grove circuit.',
        },
        durationMinutes: { min: 35, max: 50 },
        distanceKm: 10.5,
        comfort: 3,
        availability: 'daytime-only',
        info: 'Slow, traditional sightseeing carriage ride along the Palmeraie dirt tracks rather than fast transit.',
        pickupPoint: 'Koutoubia / Arset El Bilk calèche stand',
        dropoffPoint: 'Circuit de la Palmeraie',
      },
    ],
    advices: [
      {
        id: 'mk-jef-pal-camel-scam',
        type: 'scam-alert',
        title: 'Unbooked Roadside Camel & Quad Touts',
        message:
          'Avoid jumping into random taxis offering "cheap 50 MAD camel rides" in Palmeraie—these often escalate into 200+ MAD photo/tip disputes. Book reputable operators directly with hotel/Medina transfers included.',
      },
    ],
    categoryNotes: {
      stays:
        'Use your resort’s scheduled shuttle into town by day and pre-book a private driver, Uber, or hotel-called taxi for late returns.',
      eats:
        'Palmeraie resort restaurants and Palais Namaskar/Nikki Beach venues require a dedicated taxi or Uber round-trip; confirm return pickup with the host desk.',
      'things-to-do':
        'Quad biking, buggies, camel rides, and Palmeraie golf courses almost always include free Medina/Koutoubia pickup if booked directly.',
      shops:
        'Very few retail shops in Palmeraie—head back to Guéliz or Jemaa el-Fna for shopping.',
    },
  },

  // 11. Jemaa el-Fna <-> Semlalia
  {
    id: 'marrakech:jemaa-el-fna->semlalia',
    cityId: 'marrakech',
    fromNeighborhood: 'Jemaa el-Fna',
    toNeighborhood: 'Semlalia',
    bidirectional: true,
    estimatedDistanceKm: 4.1,
    summary:
      'University and quiet residential/hotel district 3.8–4.5 km north-northwest of Jemaa el-Fna (just beyond Guéliz along Avenue Prince Moulay Abdellah / Route de Casablanca). A 10–16 minute metered petit taxi (18–30 MAD) or ride-app is fastest; Marrakech Hafila Buses 1 and 15 run directly from Arset El Bilk for 4–5 MAD.',
    options: [
      {
        id: 'mk-jef-sem-taxi',
        mode: 'petit-taxi',
        label: 'Beige Petit Taxi (Metered via Guéliz)',
        recommended: true,
        tag: 'Best Overall',
        price: {
          currency: 'MAD',
          min: 18,
          max: 30,
          unit: 'per-ride',
          meterExpected: true,
          priceNote:
            'Official meter day fare is 18–28 MAD. Parked drivers at Jemaa el-Fna ranks often quote 50–70 MAD flat—walk 100 m up Avenue Mohammed V to flag a moving cab with "Compteur, afak".',
          nightSurchargeNote: '+50% after 20:00 (~27–45 MAD metered).',
        },
        durationMinutes: { min: 10, max: 16 },
        distanceKm: 4.1,
        comfort: 4,
        availability: 'always',
        info: 'Direct drive up Avenue Mohammed V and Avenue Abdelkrim El Khattabi straight to Semlalia hotels, cafés, or Cadi Ayyad University (Faculté des Sciences).',
        pickupPoint: 'Avenue Mohammed V (north of Koutoubia) or Semlalia avenues',
        dropoffPoint: 'Faculté des Sciences Semlalia, Semlalia Market, or hotel door',
        guideSteps: [
          {
            stepNumber: 1,
            title: 'Flag a Moving Taxi on Avenue Mohammed V',
            description:
              'Bypass the Jemaa el-Fna rank and wave down a northbound beige petit taxi near Cyber Park.',
            landmarkOrStop: 'Avenue Mohammed V / Cyber Park',
          },
          {
            stepNumber: 2,
            title: 'Give "Semlalia" or "Faculté Semlalia" + Meter',
            description:
              'Every driver knows "Semlalia" or "Faculté des Sciences". Confirm the meter is switched on before rolling.',
            landmarkOrStop: 'Place Semlalia / Café Amine',
          },
        ],
      },
      {
        id: 'mk-jef-sem-app',
        mode: 'ride-app',
        label: 'Ride-Hailing App (inDrive / Roby / Uber)',
        tag: 'No Haggling',
        price: {
          currency: 'MAD',
          min: 20,
          max: 55,
          unit: 'per-ride',
          meterExpected: false,
          priceNote:
            'inDrive typically 20–32 MAD cash; Roby ~28–38 MAD; Uber (licensed VTC) typically 35–55 MAD.',
        },
        durationMinutes: { min: 10, max: 18 },
        distanceKm: 4.1,
        comfort: 4,
        availability: 'frequent',
        operatorsOrApps: ['inDrive', 'Roby', 'Uber'],
        info: 'Easy door-to-door pickup along Semlalia’s wide residential streets and business hotels.',
        pickupPoint: 'Avenue Mohammed V near Cyber Park (or Semlalia hotel door)',
        dropoffPoint: 'Semlalia hotel / street address',
      },
      {
        id: 'mk-jef-sem-bus',
        mode: 'city-bus',
        label: 'Marrakech Hafila City Bus (Line 1 or Line 15)',
        tag: 'Cheapest',
        price: {
          currency: 'MAD',
          min: 4,
          max: 5,
          unit: 'per-person',
          priceNote: '4–5 MAD paid in cash/coins directly on board.',
        },
        durationMinutes: { min: 18, max: 26 },
        distanceKm: 4.3,
        comfort: 2,
        availability: 'frequent',
        operatorsOrApps: ['Marrakech Hafila (Supratours)'],
        info: 'Two direct urban lines link Jemaa el-Fna (Arset El Bilk) straight into Semlalia: Line 1 via Guéliz (stops at Café Amine / Faculté de Semlalia) and Line 15 via Bab Doukkala & Majorelle (stops at Place Semlalia / Rouidate).',
        pickupPoint: 'Terminus Arset El Bilk (Place Foucauld)',
        dropoffPoint: 'Café Amine / Faculté de Semlalia (Line 1) or Place Semlalia (Line 15)',
        guideSteps: [
          {
            stepNumber: 1,
            title: 'Board Line 1 or Line 15 at Arset El Bilk',
            description:
              'Catch Line 1 (via Avenue Mohammed V / Carré Eden) or Line 15 (via Bab Doukkala / Majorelle) at the Koutoubia bus terminal.',
            landmarkOrStop: 'Terminus Arset El Bilk',
          },
          {
            stepNumber: 2,
            title: 'Exit at Café Amine or Place Semlalia',
            description:
              'Pay 4–5 MAD cash and follow live GPS to exit at Faculté de Semlalia / Café Amine (Line 1) or Place Semlalia (Line 15).',
            landmarkOrStop: 'Faculté de Semlalia / Place Semlalia',
          },
        ],
      },
    ],
    categoryNotes: {
      stays:
        'Semlalia apartments and international hotels along Route de Casablanca have easy vehicle pull-ins and quick 10–15 min access to both the Medina and Majorelle.',
      eats:
        'Home to student-friendly local cafés and quiet bakeries; hop back south via metered taxi or Line 1/15 bus for evening dining in Guéliz or Jemaa el-Fna.',
      'things-to-do':
        'Mostly residential/academic—combine easily with nearby Jardin Majorelle (5 min taxi away).',
      shops:
        'Local Semlalia Market and neighborhood boutiques; major shopping sits 5 min south at Carré Eden in Guéliz.',
    },
  },

  // 12. Jemaa el-Fna <-> Victor Hugo
  {
    id: 'marrakech:jemaa-el-fna->victor-hugo',
    cityId: 'marrakech',
    fromNeighborhood: 'Jemaa el-Fna',
    toNeighborhood: 'Victor Hugo',
    bidirectional: true,
    estimatedDistanceKm: 4.3,
    summary:
      'Quiet upscale residential and apartment quarter 4.0–4.5 km northwest of Jemaa el-Fna around Lycée Victor Hugo and Avenue Route de Targa (just west of Guéliz). A 10–16 minute metered petit taxi (20–32 MAD) or ride-app is quickest; Marrakech Hafila Bus 16 runs directly between Arset El Bilk and Lycée Victor Hugo for 4–5 MAD.',
    options: [
      {
        id: 'mk-jef-vh-taxi',
        mode: 'petit-taxi',
        label: 'Beige Petit Taxi (Metered via Guéliz)',
        recommended: true,
        tag: 'Best Overall',
        price: {
          currency: 'MAD',
          min: 20,
          max: 32,
          unit: 'per-ride',
          meterExpected: true,
          priceNote:
            'Official meter day fare is 20–30 MAD. Drivers parked at Jemaa el-Fna rank typically ask 50–70 MAD flat—walk onto Avenue Mohammed V to hail a moving cab on the meter.',
          nightSurchargeNote: '+50% after 20:00 (~30–48 MAD metered).',
        },
        durationMinutes: { min: 10, max: 16 },
        distanceKm: 4.3,
        comfort: 4,
        availability: 'always',
        info: 'Straight drive via Avenue Mohammed V and Route de Targa right to Lycée Victor Hugo, Petit Marché, or residential apartment gates.',
        pickupPoint: 'Avenue Mohammed V (north of Koutoubia) or Route de Targa / Lycée Victor Hugo',
        dropoffPoint: 'Lycée Victor Hugo / Petit Marché / apartment gate',
        guideSteps: [
          {
            stepNumber: 1,
            title: 'Hail a Moving Taxi on Avenue Mohammed V',
            description:
              'Walk past the parked taxis at Koutoubia onto Avenue Mohammed V and flag a passing beige taxi.',
            landmarkOrStop: 'Avenue Mohammed V',
          },
          {
            stepNumber: 2,
            title: 'Say "Lycée Victor Hugo" & Request Meter',
            description:
              'Every Marrakech taxi driver knows "Lycée Victor Hugo" on Route de Targa. Confirm "Compteur, afak" before starting.',
            landmarkOrStop: 'Lycée Victor Hugo',
          },
        ],
      },
      {
        id: 'mk-jef-vh-app',
        mode: 'ride-app',
        label: 'Ride-Hailing App (inDrive / Roby / Uber)',
        tag: 'No Haggling',
        price: {
          currency: 'MAD',
          min: 22,
          max: 55,
          unit: 'per-ride',
          meterExpected: false,
          priceNote:
            'inDrive typically 22–35 MAD cash; Roby ~28–40 MAD; Uber ~35–55 MAD.',
        },
        durationMinutes: { min: 11, max: 18 },
        distanceKm: 4.3,
        comfort: 4,
        availability: 'frequent',
        operatorsOrApps: ['inDrive', 'Roby', 'Uber'],
        info: 'Reliable doorstep pickup/drop-off for Airbnb apartments and residences around Victor Hugo where fewer cruising cabs pass at night.',
        pickupPoint: 'Avenue Mohammed V near Cyber Park (or Victor Hugo residence)',
        dropoffPoint: 'Victor Hugo residence / Koutoubia perimeter',
      },
      {
        id: 'mk-jef-vh-bus',
        mode: 'city-bus',
        label: 'Marrakech Hafila City Bus (Line 16 Direct)',
        tag: 'Cheapest',
        price: {
          currency: 'MAD',
          min: 4,
          max: 5,
          unit: 'per-person',
          priceNote: '4–5 MAD paid in cash/coins on board.',
        },
        durationMinutes: { min: 16, max: 24 },
        distanceKm: 4.4,
        comfort: 2,
        availability: 'frequent',
        operatorsOrApps: ['Marrakech Hafila (Supratours)'],
        info: 'Bus 16 runs every ~15 minutes (06:48–22:03) straight from Arset El Bilk (Jemaa el-Fna) via Bab Doukkala, Carré Eden, Place Abdelmoumen, and Petit Marché directly to Lycée Victor Hugo stop.',
        pickupPoint: 'Arset El Bilk / Jemaa el-Fna bus terminal',
        dropoffPoint: 'Lycée Victor Hugo stop (or Petit Marché)',
        guideSteps: [
          {
            stepNumber: 1,
            title: 'Board Bus Line 16 at Arset El Bilk',
            description:
              'Catch Bus 16 (direction Azzouzia) at Arset El Bilk next to Koutoubia and pay 4–5 MAD in coins.',
            landmarkOrStop: 'Arset El Bilk',
          },
          {
            stepNumber: 2,
            title: 'Exit at Petit Marché or Lycée Victor Hugo',
            description:
              'Ride ~15–20 minutes past Carré Eden and Place Abdelmoumen and get off at Petit Marché or Lycée Victor Hugo.',
            landmarkOrStop: 'Lycée Victor Hugo',
          },
        ],
      },
    ],
    categoryNotes: {
      stays:
        'Popular for modern family apartments and quiet long-stay rentals; easy drop-off right at building gates and 10–15 min to the ONCF train station.',
      eats:
        'Several relaxed neighborhood cafés and boulangeries around Petit Marché and Route de Targa; take a 10-min taxi/inDrive to Guéliz or Jemaa el-Fna for dinner.',
      'things-to-do':
        'Quiet residential neighborhood; use Victor Hugo as a calm base to taxi into the Medina or Menara Gardens.',
      shops:
        'Local supermarkets, pharmacies, and Petit Marché daily food market; larger malls (Carré Eden) sit 5 min east.',
    },
  },

  // 13. Jemaa el-Fna <-> Targa
  {
    id: 'marrakech:jemaa-el-fna->targa',
    cityId: 'marrakech',
    fromNeighborhood: 'Jemaa el-Fna',
    toNeighborhood: 'Targa',
    bidirectional: true,
    estimatedDistanceKm: 8.2,
    summary:
      'Leafy villa suburb and resort corridor 7–10 km west-northwest of Jemaa el-Fna along Route de Targa (18–28 min drive). Metered petit taxis (35–55 MAD) and ride-apps work well to inner/Carrefour Targa, while outer resorts (8–10 km) often rely on agreed fares, Uber/inDrive, or hotel shuttles. Marrakech Hafila Bus 16 links Arset El Bilk directly to Entrée Targa and Warda Targa for 4–5 MAD.',
    options: [
      {
        id: 'mk-jef-tar-taxi',
        mode: 'petit-taxi',
        label: 'Beige Petit Taxi (Metered or Agreed to Outer Targa)',
        recommended: true,
        tag: 'Best Overall',
        price: {
          currency: 'MAD',
          min: 35,
          max: 75,
          unit: 'per-ride',
          meterExpected: true,
          priceNote:
            'Metered fare to Entrée Targa / Carrefour Targa (~7 km) runs 35–50 MAD by day; outer resorts further out along Route de Targa (~9–10 km) run 55–80 MAD (drivers frequently negotiate a flat 60–90 MAD due to the distance).',
          nightSurchargeNote: '+50% after 20:00 (~55–110 MAD street reality).',
        },
        durationMinutes: { min: 18, max: 28 },
        distanceKm: 8.2,
        comfort: 4,
        availability: 'always',
        info: 'Fastest point-to-point ride along Avenue Mohammed V and Route de Targa. On the return from quiet villa lanes inside Targa, cruising taxis are sparse—walk to Route de Targa main road or use an app.',
        pickupPoint: 'Avenue Mohammed V (north of Koutoubia) or Route de Targa main road',
        dropoffPoint: 'Entrée Targa, Carrefour Targa, or outer Targa resort gate',
        guideSteps: [
          {
            stepNumber: 1,
            title: 'Hail a Moving Taxi on Avenue Mohammed V',
            description:
              'Avoid parked Jemaa el-Fna rank drivers who may quote 100+ MAD. Wave down a passing cab on Avenue Mohammed V and share your exact Targa landmark (e.g. "Carrefour Targa" or resort name).',
            landmarkOrStop: 'Avenue Mohammed V',
          },
          {
            stepNumber: 2,
            title: 'Confirm Meter or Fixed Total for Outer Targa',
            description:
              'Ask for the meter ("Compteur, afak") to inner Targa (~35–50 MAD); for outer resorts past Carrefour Targa, agree on a fair 60–80 MAD daytime total upfront.',
            landmarkOrStop: 'Carrefour Targa / Route de Targa',
          },
        ],
        advices: [
          {
            id: 'mk-jef-tar-quiet-return',
            type: 'tip',
            title: 'Fewer Cruising Taxis on Side Villa Streets',
            message:
              'Inside Targa’s residential villa blocks, empty taxis rarely pass by. Walk out to Route de Targa avenue or order inDrive/Uber for your return trip to the Medina.',
          },
        ],
      },
      {
        id: 'mk-jef-tar-app',
        mode: 'ride-app',
        label: 'Ride-Hailing App (inDrive / Uber / Roby)',
        tag: 'Best Return Pickup',
        price: {
          currency: 'MAD',
          min: 35,
          max: 85,
          unit: 'per-ride',
          meterExpected: false,
          priceNote:
            'inDrive typically 35–60 MAD cash; Roby ~45–68 MAD; Uber (licensed VTC) typically 55–85 MAD.',
        },
        durationMinutes: { min: 18, max: 28 },
        distanceKm: 8.5,
        comfort: 4,
        availability: 'frequent',
        operatorsOrApps: ['inDrive', 'Uber', 'Roby'],
        info: 'Very useful for outer Targa residences and resorts where street-hailing a metered taxi back to Jemaa el-Fna is inconvenient.',
        pickupPoint: 'Avenue Mohammed V near Cyber Park (or Targa villa/resort gate)',
        dropoffPoint: 'Targa residence/resort or Koutoubia perimeter',
      },
      {
        id: 'mk-jef-tar-shuttle',
        mode: 'shuttle',
        label: 'Resort Hotel Shuttle (For Outer Targa Resorts)',
        tag: 'Resort Guests',
        price: {
          currency: 'MAD',
          min: 0,
          max: 50,
          unit: 'per-person',
          priceNote:
            'Many family aqua-park resorts in outer Targa run complimentary scheduled guest shuttles to Koutoubia / Jemaa el-Fna (~25–30 min). Confirm timetable at reception.',
        },
        durationMinutes: { min: 25, max: 35 },
        distanceKm: 9.5,
        comfort: 4,
        availability: 'scheduled',
        info: 'Convenient zero-hassle round-trip if staying at larger resorts like Atlas Targa.',
        pickupPoint: 'Koutoubia / Arset El Bilk shuttle stop (or resort lobby)',
        dropoffPoint: 'Outer Targa resort lobby',
      },
      {
        id: 'mk-jef-tar-bus',
        mode: 'city-bus',
        label: 'Marrakech Hafila City Bus (Line 16 to Entrée Targa / Warda Targa)',
        tag: 'Cheapest',
        price: {
          currency: 'MAD',
          min: 4,
          max: 5,
          unit: 'per-person',
          priceNote: '4–5 MAD paid in cash/coins on board.',
        },
        durationMinutes: { min: 25, max: 38 },
        distanceKm: 8.0,
        comfort: 2,
        availability: 'frequent',
        operatorsOrApps: ['Marrakech Hafila (Supratours)'],
        info: 'Bus 16 runs from Arset El Bilk (Jemaa el-Fna) through Guéliz and Victor Hugo straight down Route de Targa, stopping at Entrée Targa, Clinique Errahma, and Warda Targa before continuing toward Sidi Ghanem and Azzouzia.',
        pickupPoint: 'Terminus Arset El Bilk (Place Foucauld)',
        dropoffPoint: 'Entrée Targa or Warda Targa stop',
        guideSteps: [
          {
            stepNumber: 1,
            title: 'Board Bus 16 at Arset El Bilk',
            description:
              'Catch Line 16 (direction Azzouzia) at Arset El Bilk beside Koutoubia and pay 4–5 MAD cash.',
            landmarkOrStop: 'Terminus Arset El Bilk',
          },
          {
            stepNumber: 2,
            title: 'Track Stop on GPS & Exit Along Route de Targa',
            description:
              'Stay aboard past Carré Eden and Lycée Victor Hugo (~25–30 min total) and alight at Entrée Targa or Warda Targa.',
            landmarkOrStop: 'Entrée Targa / Warda Targa',
          },
        ],
      },
    ],
    categoryNotes: {
      stays:
        'Targa is ideal for spacious villa rentals and family resort hotels—check if your resort offers a scheduled Jemaa el-Fna shuttle to save 100+ MAD/day in taxis.',
      eats:
        'A handful of calm suburban cafés and pizzerias near Carrefour Targa; take a 20-min ride-app or taxi into Guéliz or the Medina for wider dining.',
      'things-to-do':
        'Mostly residential/resort living—also a quick jumping-off point toward Sidi Ghanem’s design district (5–10 min north).',
      shops:
        'Carrefour Targa supermarket serves daily needs; artisan and boutique shopping is back in Sidi Ghanem, Guéliz, or the Medina.',
    },
  },
];

import type {
  NeighborhoodZoneGroup,
  NeighborhoodRoute,
} from '../schema';

export const RESEARCHED_NEIGHBORHOOD_ZONES: NeighborhoodZoneGroup[] = [
  {
    id: 'marrakech-medina-east-south-edge',
    cityId: 'marrakech',
    zoneName: 'Eastern Medina Gate & Southeast Quarter',
    neighborhoods: ['Bab Aylen', 'Sidi Youssef Ben Ali'],
    carAccess: 'partial',
    nearestDropOffGates: [
      'Bab Aylan Gate / Triq Bab Aylan (inner end near Ben Saleh)',
      'Bab Aghmat',
      'Avenue Al Moussalla / SYBA Market',
    ],
    zoneNotes:
      'Bab Aylen sits along the eastern Medina rampart with direct vehicle drop-off at Bab Aylan Gate and the inner drivable end of Triq Bab Aylan (2–6 min walk to eastern riads). Immediately outside Bab Aghmat across Oued Issil lies Sidi Youssef Ben Ali (SYBA), a dense local arrondissement with full main-road vehicle access.',
  },
  {
    id: 'marrakech-north-route-casa-safi',
    cityId: 'marrakech',
    zoneName: 'Northern Boulevards (Route de Casablanca & Route de Safi)',
    neighborhoods: ['Daoudiate', 'Mabrouka'],
    carAccess: 'full',
    nearestDropOffGates: [
      'Takadoum / Municipal Swimming Pool / Av. Allal El Fassi (Daoudiate)',
      'Route de Safi / Attijari Sidi Ghanem (Hay Mabrouka)',
    ],
    zoneNotes:
      'Modern northern residential districts inside the Guéliz arrondissement with wide boulevards and full taxi/bus/ride-app access. Note that Hay Mabrouka lies 5–6 km northwest along Route de Safi near Sidi Ghanem—do not confuse it with Riad Mabrouka inside the Medina.',
  },
];

export const RESEARCHED_NEIGHBORHOOD_ROUTES: NeighborhoodRoute[] = [
  // 14. Jemaa el-Fna <-> Sidi Youssef Ben Ali
  {
    id: 'marrakech:jemaa-el-fna->sidi-youssef-ben-ali',
    cityId: 'marrakech',
    fromNeighborhood: 'Jemaa el-Fna',
    toNeighborhood: 'Sidi Youssef Ben Ali',
    bidirectional: true,
    estimatedDistanceKm: 4.0,
    summary:
      'Local residential arrondissement 3.5–4.5 km southeast of Jemaa el-Fna just beyond Bab Aghmat and Oued Issil. Not recommended to walk (especially at night). A 10–16 minute metered petit taxi (18–30 MAD) or ride-app is best; Marrakech Hafila buses (Lines 6, 7, 9, 20) and shared grand taxis provide 4–8 MAD local connections.',
    options: [
      {
        id: 'mk-jef-syba-taxi',
        mode: 'petit-taxi',
        label: 'Beige Petit Taxi (Metered via Bab Aghmat)',
        recommended: true,
        tag: 'Best Overall',
        price: {
          currency: 'MAD',
          min: 18,
          max: 30,
          unit: 'per-ride',
          meterExpected: true,
          priceNote:
            'Official meter day fare is 18–28 MAD. Parked Jemaa el-Fna rank drivers frequently quote 45–60 MAD flat—walk onto Rue de la Koutoubia / Bab Agnaou avenue to hail a moving cab on the meter.',
          nightSurchargeNote: '+50% after 20:00 (~27–45 MAD metered).',
        },
        durationMinutes: { min: 10, max: 16 },
        distanceKm: 4.0,
        comfort: 4,
        availability: 'always',
        info: 'Direct ride south past Bahia/Bab Aghmat across Oued Issil into Sidi Youssef Ben Ali (SYBA).',
        pickupPoint: 'Rue de la Koutoubia / Bab er-Rob (or main avenues in SYBA)',
        dropoffPoint: 'SYBA Market, Lamsallah, or exact street address',
        guideSteps: [
          {
            stepNumber: 1,
            title: 'Hail a Moving Taxi South of Jemaa el-Fna',
            description:
              'Step past the Koutoubia taxi rank toward Bab er-Rob / Avenue Houmman El Fetouaki and flag a passing beige cab.',
            landmarkOrStop: 'Avenue Houmman El Fetouaki',
          },
          {
            stepNumber: 2,
            title: 'Give SYBA Landmark & Confirm Meter',
            description:
              'Say "Sidi Youssef Ben Ali" plus your stop (e.g. "Souk / Marché", "Lamsallah", or "Al Moussalla") and ask "Compteur, afak".',
            landmarkOrStop: 'Bab Aghmat / SYBA',
          },
        ],
        advices: [
          {
            id: 'mk-jef-syba-night-safety',
            type: 'safety',
            title: 'Use Official Taxis or Apps After Dark',
            message:
              'Sidi Youssef Ben Ali is a densely populated local working-class district outside the tourist zone. Avoid wandering unfamiliar side alleys at night; take a metered petit taxi or ride-app directly to your drop-off.',
          },
        ],
      },
      {
        id: 'mk-jef-syba-app',
        mode: 'ride-app',
        label: 'Ride-Hailing App (inDrive / Roby / Uber)',
        tag: 'No Haggling',
        price: {
          currency: 'MAD',
          min: 20,
          max: 50,
          unit: 'per-ride',
          meterExpected: false,
          priceNote:
            'inDrive typically 20–30 MAD cash; Roby ~26–36 MAD; Uber ~32–50 MAD.',
        },
        durationMinutes: { min: 11, max: 18 },
        distanceKm: 4.0,
        comfort: 4,
        availability: 'frequent',
        operatorsOrApps: ['inDrive', 'Roby', 'Uber'],
        info: 'Useful for upfront pricing and for getting a reliable pickup back toward the Medina in the evening.',
        pickupPoint: 'Avenue Mohammed V / Bab er-Rob side streets (or SYBA main avenue)',
        dropoffPoint: 'SYBA street address / Koutoubia perimeter',
      },
      {
        id: 'mk-jef-syba-grand',
        mode: 'grand-taxi',
        label: 'Shared Grand Taxi (via Bab Aghmat / SYBA Stand)',
        tag: 'Local Shared',
        price: {
          currency: 'MAD',
          min: 5,
          max: 8,
          unit: 'per-seat',
          priceNote:
            '~5–8 MAD per seat shared with locals (departs when full with 6 passengers), or ~50–70 MAD to buy out the whole car privately.',
        },
        durationMinutes: { min: 10, max: 18 },
        distanceKm: 4.0,
        comfort: 2,
        availability: 'frequent',
        info: 'Frequent local shared white/cream grand taxis linking SYBA main avenues with Bab Aghmat / Medina edge and Al Azzouzia.',
        pickupPoint: 'Bab Aghmat / SYBA grand taxi stand',
        dropoffPoint: 'SYBA main roundabout / Bab Aghmat gate',
      },
      {
        id: 'mk-jef-syba-bus',
        mode: 'city-bus',
        label: 'Marrakech Hafila City Bus (Lines 6, 7, 9, 20)',
        tag: 'Cheapest',
        price: {
          currency: 'MAD',
          min: 4,
          max: 5,
          unit: 'per-person',
          priceNote:
            '4–5 MAD paid in cash/coins directly on board. Note: Line 7A also connects SYBA directly to the new Al Azzouzia intercity bus station.',
        },
        durationMinutes: { min: 20, max: 35 },
        distanceKm: 4.3,
        comfort: 2,
        availability: 'daytime-only',
        operatorsOrApps: ['Marrakech Hafila (Supratours)'],
        info: 'Lines 6 and 20 start from Bab Ghmat (just outside the southeastern Medina, ~12–15 min walk or short ride from Jemaa el-Fna) into SYBA; Line 6 also continues across town to Bab Doukkala. Line 7 and 9 serve SYBA Field / Oasis Market.',
        pickupPoint: 'Bab Ghmat bus stop (or Bab Doukkala for Line 6)',
        dropoffPoint: 'Sidi Youssef Ben Ali Market / Terrain SYBA / Lamsallah',
      },
    ],
    categoryNotes: {
      stays:
        'Budget apartments and local guesthouses in SYBA offer low rates but sit outside the tourist core—use metered petit taxis or Uber/inDrive for evening commutes.',
      eats:
        'Authentic, inexpensive neighborhood grills, tajines, and cafés geared toward locals rather than tourists.',
      'things-to-do':
        'No major tourist monuments inside SYBA itself; Bab Aghmat’s historic gate and cemetery sit right on the boundary.',
      shops:
        'Bustling local produce and household markets (Oasis Model Market / Souk Rbiaa)—much lower local prices than Medina souks.',
    },
  },

  // 15. Jemaa el-Fna <-> Bab Aylen
  {
    id: 'marrakech:jemaa-el-fna->bab-aylen',
    cityId: 'marrakech',
    fromNeighborhood: 'Jemaa el-Fna',
    toNeighborhood: 'Bab Aylen',
    bidirectional: true,
    estimatedDistanceKm: 1.5,
    summary:
      'Quiet eastern Medina gate and riad quarter ~1.3–1.7 km east of Jemaa el-Fna. A 18–25 minute daytime walk through the Medina via Place Ben Saleh, or an easy 8–14 minute petit taxi / ride-app trip around the ramparts directly to Bab Aylan Gate or the drivable inner end of Triq Bab Aylan.',
    options: [
      {
        id: 'mk-jef-ba-taxi',
        mode: 'petit-taxi',
        label: 'Beige Petit Taxi (to Bab Aylan Gate / Triq Bab Aylan)',
        recommended: true,
        tag: 'Best Overall',
        price: {
          currency: 'MAD',
          min: 12,
          max: 28,
          unit: 'per-ride',
          meterExpected: true,
          priceNote:
            'Official meter day fare is ~10–18 MAD. Rank drivers at Jemaa el-Fna/Koutoubia often demand 30–45 MAD flat—walk onto Avenue Hommane El Fetouaki to flag a moving cab.',
          nightSurchargeNote: '+50% after 20:00 (~20–42 MAD street reality).',
        },
        durationMinutes: { min: 8, max: 14 },
        distanceKm: 2.8,
        comfort: 4,
        availability: 'always',
        info: 'Taxis loop south around the ramparts via Bab Agnaou and Bab Aghmat to drop either right outside Bab Aylan Gate or drive up Triq Bab Aylan to its inner turnaround near Ben Saleh (2–6 min walk to eastern riads).',
        pickupPoint: 'Rue de la Koutoubia / Av. Hommane El Fetouaki (or Bab Aylan Gate)',
        dropoffPoint: 'Bab Aylan Gate parking or Triq Bab Aylan inner end',
        guideSteps: [
          {
            stepNumber: 1,
            title: 'Confirm Your Riad’s Exact Eastern Gate',
            description:
              'Ask your riad whether to stop outside Bab Aylan Gate or drive up Triq Bab Aylan toward Ben Saleh—many riads send a staff member to meet you.',
            landmarkOrStop: 'Bab Aylan Gate',
          },
          {
            stepNumber: 2,
            title: 'Flag a Moving Taxi & Request "Bab Aylan"',
            description:
              'Hail a passing beige cab on Avenue Hommane El Fetouaki, ask for "Bab Aylan", and confirm "Compteur, afak".',
          },
          {
            stepNumber: 3,
            title: 'Short Walk or Porter to Your Riad',
            description:
              'Walk 2–6 minutes into the eastern derbs, or hire a handcart porter (20–30 MAD agreed upfront) if carrying heavy suitcases.',
            landmarkOrStop: 'Triq Bab Aylan / Place Ben Saleh',
          },
        ],
      },
      {
        id: 'mk-jef-ba-walk',
        mode: 'walk',
        label: 'Walk East via Place Ben Saleh & Triq Bab Aylan',
        tag: 'Daytime Stroll',
        price: {
          currency: 'MAD',
          fixed: 0,
          unit: 'per-person',
          priceNote: 'Free.',
        },
        durationMinutes: { min: 18, max: 25 },
        distanceKm: 1.5,
        comfort: 3,
        availability: 'always',
        info: 'Direct cross-Medina walk east from Jemaa el-Fna through local residential and artisan lanes around Place Ben Saleh to Bab Aylan. Great by day with offline maps; can feel dimly lit and maze-like after 21:30.',
        pickupPoint: 'East side of Jemaa el-Fna (Rue Sidi Bouleouqate / Riad Zitoun)',
        dropoffPoint: 'Place Ben Saleh / Bab Aylan Gate',
        advices: [
          {
            id: 'mk-jef-ba-night',
            type: 'night',
            title: 'Take a Taxi Back to Bab Aylan Late at Night',
            message:
              'The eastern Medina lanes between Ben Saleh and Bab Aylan empty out quickly after 21:30. Take a petit taxi or ride-app to Bab Aylan Gate or Triq Bab Aylan at night rather than navigating quiet backstreets on foot.',
          },
        ],
      },
      {
        id: 'mk-jef-ba-app',
        mode: 'ride-app',
        label: 'Ride-Hailing App (inDrive / Roby / Uber)',
        tag: 'No Haggling',
        price: {
          currency: 'MAD',
          min: 15,
          max: 42,
          unit: 'per-ride',
          meterExpected: false,
          priceNote:
            'inDrive ~15–25 MAD cash; Roby ~22–32 MAD; Uber ~28–45 MAD.',
        },
        durationMinutes: { min: 9, max: 15 },
        distanceKm: 2.8,
        comfort: 4,
        availability: 'frequent',
        operatorsOrApps: ['inDrive', 'Roby', 'Uber'],
        info: 'Drops cleanly at Bab Aylan Gate or Triq Bab Aylan car turnaround—very handy at night or with luggage.',
        pickupPoint: 'Avenue Mohammed V near Cyber Park (or Bab Aylan Gate)',
        dropoffPoint: 'Bab Aylan Gate / Triq Bab Aylan',
      },
      {
        id: 'mk-jef-ba-bus',
        mode: 'city-bus',
        label: 'Marrakech Hafila City Bus (Line 2 Direct / Line 32)',
        tag: 'Cheapest Motor',
        price: {
          currency: 'MAD',
          min: 4,
          max: 5,
          unit: 'per-person',
          priceNote: '4–5 MAD paid in cash/coins on board.',
        },
        durationMinutes: { min: 14, max: 24 },
        distanceKm: 3.0,
        comfort: 2,
        availability: 'daytime-only',
        operatorsOrApps: ['Marrakech Hafila (Supratours)'],
        info: 'Line 2 (Jemaa el-Fna / Arset El Bilk <-> Ain Itti) passes Bab Aylan outside the eastern ramparts; Line 32 connects Bab Aylan to Bab Doukkala.',
        pickupPoint: 'Arset El Bilk (Place Foucauld) or Bab Aylan outer rampart stop',
        dropoffPoint: 'Bab Aylan stop (outside the gate)',
      },
    ],
    categoryNotes: {
      stays:
        'Bab Aylan riads offer peaceful, great-value Medina stays away from tourist crowds, with surprisingly close vehicle drop-off at Triq Bab Aylan or Bab Aylan Gate.',
      eats:
        'Mostly traditional neighborhood bakeries and local tagine spots around Ben Saleh—walk or taxi to Jemaa el-Fna or Mellah for wider evening dining.',
      'things-to-do':
        'Close to Bab Debbagh tanneries (~10 min walk north) and Bahia Palace (~10–12 min walk southwest); Bab Aylan Gate itself is uncrowded for photos.',
      shops:
        'Authentic local grocery stalls and woodworking/ironwork workshops rather than tourist souvenir shops.',
    },
  },

  // 16. Jemaa el-Fna <-> Daoudiate
  {
    id: 'marrakech:jemaa-el-fna->daoudiate',
    cityId: 'marrakech',
    fromNeighborhood: 'Jemaa el-Fna',
    toNeighborhood: 'Daoudiate',
    bidirectional: true,
    estimatedDistanceKm: 4.4,
    summary:
      'Established northern residential and student quarter 4.0–5.0 km north of Jemaa el-Fna (around Municipal Swimming Pool, Takadoum, Wilaya, and Unités 1–5). A 12–18 minute metered petit taxi (20–32 MAD) or ride-app is fastest; Marrakech Hafila Bus 4 (day) and Line 3N (night/early) provide direct 4–5 MAD service from Arset El Bilk.',
    options: [
      {
        id: 'mk-jef-dao-taxi',
        mode: 'petit-taxi',
        label: 'Beige Petit Taxi (Metered via Bab Doukkala / Av. Allal El Fassi)',
        recommended: true,
        tag: 'Best Overall',
        price: {
          currency: 'MAD',
          min: 20,
          max: 32,
          unit: 'per-ride',
          meterExpected: true,
          priceNote:
            'Official meter day fare is 20–30 MAD. Jemaa el-Fna rank drivers regularly quote 50–70 MAD flat—walk onto Avenue Mohammed V to flag a moving cab on the meter.',
          nightSurchargeNote: '+50% after 20:00 (~30–48 MAD metered).',
        },
        durationMinutes: { min: 12, max: 18 },
        distanceKm: 4.4,
        comfort: 4,
        availability: 'always',
        info: 'Direct ride north past Bab Doukkala and Avenue Allal El Fassi straight to Daoudiate Unités, Takadoum, Wilaya, or Route de Casablanca edge.',
        pickupPoint: 'Avenue Mohammed V (north of Koutoubia) or Avenue Allal El Fassi in Daoudiate',
        dropoffPoint: 'Daoudiate (Piscine Municipale, Takadoum, Wilaya, or exact block)',
        guideSteps: [
          {
            stepNumber: 1,
            title: 'Hail a Moving Taxi on Avenue Mohammed V',
            description:
              'Step past the Koutoubia rank onto Avenue Mohammed V near Cyber Park and wave down a northbound beige cab.',
            landmarkOrStop: 'Avenue Mohammed V',
          },
          {
            stepNumber: 2,
            title: 'Name Specific Daoudiate Landmark & Request Meter',
            description:
              'Daoudiate is large (Unités 1–5). Tell the driver "Daoudiate" plus a landmark like "Piscine Municipale", "Takadoum", or "Wilaya" and say "Compteur, afak".',
            landmarkOrStop: 'Piscine Municipale / Takadoum',
          },
        ],
      },
      {
        id: 'mk-jef-dao-app',
        mode: 'ride-app',
        label: 'Ride-Hailing App (inDrive / Roby / Uber)',
        tag: 'No Haggling',
        price: {
          currency: 'MAD',
          min: 22,
          max: 55,
          unit: 'per-ride',
          meterExpected: false,
          priceNote:
            'inDrive typically 22–35 MAD cash; Roby ~28–40 MAD; Uber ~35–55 MAD.',
        },
        durationMinutes: { min: 12, max: 20 },
        distanceKm: 4.4,
        comfort: 4,
        availability: 'frequent',
        operatorsOrApps: ['inDrive', 'Roby', 'Uber'],
        info: 'Great for pinning exact apartment blocks inside Daoudiate’s Unités 1–5 without describing street turns.',
        pickupPoint: 'Avenue Mohammed V near Cyber Park (or Daoudiate apartment gate)',
        dropoffPoint: 'Daoudiate address / Koutoubia perimeter',
      },
      {
        id: 'mk-jef-dao-bus',
        mode: 'city-bus',
        label: 'Marrakech Hafila City Bus (Line 4, Line 2, or Night Line 3N)',
        tag: 'Cheapest',
        price: {
          currency: 'MAD',
          min: 4,
          max: 5,
          unit: 'per-person',
          priceNote: '4–5 MAD paid in cash/coins on board.',
        },
        durationMinutes: { min: 20, max: 30 },
        distanceKm: 4.6,
        comfort: 2,
        availability: 'frequent',
        operatorsOrApps: ['Marrakech Hafila (Supratours)'],
        info: 'Line 4 connects Arset El Bilk (Jemaa el-Fna) directly to Takadoum / Municipal Swimming Pool in Daoudiate; Line 2 runs via Guéliz & Daoudiate; Line 3N covers Jemaa el-Fna <-> Daoudiate <-> Dar Saada late-night/early-morning.',
        pickupPoint: 'Terminus Arset El Bilk (Place Foucauld)',
        dropoffPoint: 'Takadoum, Municipal Swimming Pool, or Al Wahda 4 (Daoudiate)',
        guideSteps: [
          {
            stepNumber: 1,
            title: 'Board Line 4 (or 3N late) at Arset El Bilk',
            description:
              'Wait at Arset El Bilk bus hub beside Koutoubia for Bus 4 (daytime) or Bus 3N (night/early hours) and pay 4–5 MAD cash.',
            landmarkOrStop: 'Terminus Arset El Bilk',
          },
          {
            stepNumber: 2,
            title: 'Alight at Municipal Swimming Pool or Takadoum',
            description:
              'Track live GPS and press the stop button at Municipal Swimming Pool or Takadoum inside Daoudiate.',
            landmarkOrStop: 'Takadoum / Municipal Swimming Pool',
          },
        ],
      },
    ],
    categoryNotes: {
      stays:
        'Long-stay apartments and budget hotels along Avenue Allal El Fassi / Route de Casablanca have full curb access and quick bus/taxi links.',
      eats:
        'Packed with popular Moroccan cafés, juice bars, and budget local restaurants along Avenue Allal El Fassi.',
      'things-to-do':
        'Mostly residential/civic (Wilaya, university faculties, local cafés); 5–10 min taxi to Majorelle or Palmeraie edge.',
      shops:
        'Neighborhood shops, Marjane Route de Casablanca just north, and local markets.',
    },
  },

  // 17. Jemaa el-Fna <-> Mabrouka
  {
    id: 'marrakech:jemaa-el-fna->mabrouka',
    cityId: 'marrakech',
    fromNeighborhood: 'Jemaa el-Fna',
    toNeighborhood: 'Mabrouka',
    bidirectional: true,
    estimatedDistanceKm: 5.5,
    summary:
      'Hay Mabrouka (Quartier Mabrouka) is a modern apartment district 5.2–6.0 km northwest of Jemaa el-Fna along Route de Safi near Sidi Ghanem and Izdihar (not to be confused with Riad Mabrouka near Jemaa el-Fna). A 15–22 minute metered petit taxi (25–40 MAD) or ride-app is best; Marrakech Hafila Bus 15 runs directly from Arset El Bilk to nearby Attijari Sidi Ghanem for 4–5 MAD.',
    options: [
      {
        id: 'mk-jef-mab-taxi',
        mode: 'petit-taxi',
        label: 'Beige Petit Taxi (Metered via Route de Safi)',
        recommended: true,
        tag: 'Best Overall',
        price: {
          currency: 'MAD',
          min: 25,
          max: 40,
          unit: 'per-ride',
          meterExpected: true,
          priceNote:
            'Official meter day fare is 25–38 MAD. Drivers parked at Jemaa el-Fna rank regularly quote 60–80 MAD flat—walk onto Avenue Mohammed V to hail a moving cab on the meter.',
          nightSurchargeNote: '+50% after 20:00 (~38–60 MAD metered).',
        },
        durationMinutes: { min: 15, max: 22 },
        distanceKm: 5.5,
        comfort: 4,
        availability: 'always',
        info: 'Direct ride northwest past Bab Doukkala, Majorelle, and Semlalia along Avenue Moulay Abdallah (Route de Safi) straight into Hay Mabrouka residences.',
        pickupPoint: 'Avenue Mohammed V (north of Koutoubia) or Route de Safi in Hay Mabrouka',
        dropoffPoint: 'Hay Mabrouka (Route de Safi / Résidence Najd / Jnane Ali)',
        guideSteps: [
          {
            stepNumber: 1,
            title: 'Clarify "Hay Mabrouka, Route de Safi"',
            description:
              'Say "Hay Mabrouka, Route de Safi / Sidi Ghanem" so the driver does not confuse it with Riad Mabrouka in the Medina.',
            landmarkOrStop: 'Avenue Mohammed V',
          },
          {
            stepNumber: 2,
            title: 'Confirm Meter & Ride Northwest',
            description:
              'Flag a moving cab on Avenue Mohammed V, confirm "Compteur, afak", and ride ~15–20 min past Majorelle and McDonald’s Route de Safi.',
            landmarkOrStop: 'Route de Safi / Hay Mabrouka',
          },
        ],
        advices: [
          {
            id: 'mk-jef-mab-name-warning',
            type: 'warning',
            title: 'Do Not Confuse Hay Mabrouka With Riad Mabrouka',
            message:
              'Hay Mabrouka is a modern residential neighborhood ~5.5 km northwest on Route de Safi near Sidi Ghanem, whereas Riad Mabrouka sits steps from Jemaa el-Fna. Always specify "Hay Mabrouka, Route de Safi" when booking rides.',
          },
        ],
      },
      {
        id: 'mk-jef-mab-app',
        mode: 'ride-app',
        label: 'Ride-Hailing App (inDrive / Uber / Roby)',
        tag: 'Best Return Pickup',
        price: {
          currency: 'MAD',
          min: 28,
          max: 65,
          unit: 'per-ride',
          meterExpected: false,
          priceNote:
            'inDrive typically 25–42 MAD cash; Roby ~35–48 MAD; Uber ~42–65 MAD.',
        },
        durationMinutes: { min: 15, max: 22 },
        distanceKm: 5.5,
        comfort: 4,
        availability: 'frequent',
        operatorsOrApps: ['inDrive', 'Uber', 'Roby'],
        info: 'Ideal for exact residence pickups inside Hay Mabrouka (such as Résidence Najd, Rayhana, or Jnane Ali) where empty petit taxis rarely cruise off the main Route de Safi.',
        pickupPoint: 'Avenue Mohammed V near Cyber Park (or Hay Mabrouka residence)',
        dropoffPoint: 'Hay Mabrouka residence / Koutoubia perimeter',
      },
      {
        id: 'mk-jef-mab-bus',
        mode: 'city-bus',
        label: 'Marrakech Hafila City Bus (Line 15 to Attijari Sidi Ghanem)',
        tag: 'Cheapest',
        price: {
          currency: 'MAD',
          min: 4,
          max: 5,
          unit: 'per-person',
          priceNote: '4–5 MAD paid in cash/coins on board.',
        },
        durationMinutes: { min: 25, max: 35 },
        distanceKm: 5.7,
        comfort: 2,
        availability: 'daytime-only',
        operatorsOrApps: ['Marrakech Hafila (Supratours)'],
        info: 'Bus 15 runs from Arset El Bilk (Jemaa el-Fna) via Koutoubia, Bab Doukkala, Majorelle, and Semlalia to Attijari Sidi Ghanem / Izdihar stops (~5–7 min walk from Hay Mabrouka). Line 16 also passes Entrée Targa (~10–12 min walk south).',
        pickupPoint: 'Arset El Bilk (Place Foucauld)',
        dropoffPoint: 'Attijari Sidi Ghanem stop (5-min walk to Hay Mabrouka)',
        guideSteps: [
          {
            stepNumber: 1,
            title: 'Board Bus 15 (Direction Sidi Ghanem)',
            description:
              'Catch Line 15 at Arset El Bilk / Koutoubia and pay 4–5 MAD in coins (runs ~07:00–21:00 every 15–40 min).',
            landmarkOrStop: 'Arset El Bilk',
          },
          {
            stepNumber: 2,
            title: 'Exit at Attijari Sidi Ghanem',
            description:
              'Ride past Semlalia and McDonald’s Route de Safi, alight at Attijari Sidi Ghanem, and walk ~5 minutes into Hay Mabrouka.',
            landmarkOrStop: 'Attijari Sidi Ghanem stop',
          },
        ],
      },
    ],
    categoryNotes: {
      stays:
        'Hay Mabrouka has many modern vacation apartments with pools and parking; use inDrive/Uber or walk out to Route de Safi for a metered cab into town.',
      eats:
        'Local neighborhood cafés, rotisseries, and fast-food spots along Route de Safi; head 10–15 min south to Guéliz or the Medina for tourist dining.',
      'things-to-do':
        'Very close (5 min taxi) to Sidi Ghanem’s design ateliers and 10 min from Jardin Majorelle.',
      shops:
        'Local minimarkets and pharmacies inside Hay Mabrouka, plus Sidi Ghanem concept showrooms (ceramics, lighting, rugs) directly adjacent.',
    },
  },
];

import type {
  NeighborhoodZoneGroup,
  NeighborhoodRoute,
} from '../schema';

export const RESEARCHED_NEIGHBORHOOD_ZONES: NeighborhoodZoneGroup[] = [
  {
    id: 'marrakech-menara-west-suburbs',
    cityId: 'marrakech',
    zoneName: 'Western Menara Residential Districts (Massira, Azli, Iziki, Socoma)',
    neighborhoods: ['Massira (1-3)', 'Hay Hassani', 'Azli', 'Iziki', 'Socoma'],
    carAccess: 'full',
    nearestDropOffGates: [
      'Massira 1 / Massira 3 / Doha Roundabout',
      'Pharmacie Hay Hassani / Avenue d’Essaouira',
      'Souk Azli / Azli Sud',
      'Iziki 1 / Ferran Trab',
      'Mosquée Socoma / Socoma Terminus',
    ],
    zoneNotes:
      'Large modern residential belt 5.5–9.5 km west of Jemaa el-Fna inside the Menara arrondissement. Wide boulevards allow full door-to-door car, taxi, and Marrakech Hafila bus access (Lines 5, 10, 14, 66). Note: avoid confusing Marrakech’s Hay Hassani (next to Massira 1) with Casablanca’s Hay Hassani.',
  },
  {
    id: 'marrakech-mhamid-airport-corridor',
    cityId: 'marrakech',
    zoneName: 'Southwest Airport & M’hamid Corridor',
    neighborhoods: ['M’hamid'],
    carAccess: 'full',
    nearestDropOffGates: [
      'Qouas / Ancien M’hamid',
      'M’hamid 3 / Maatallah',
      'Berradi 2 / Mosquée M’hamid 9',
    ],
    zoneNotes:
      'Expansive residential quarter stretching 6.5–10 km southwest of Jemaa el-Fna past Menara Airport. Full vehicle access and very frequent 4–5 MAD city buses (Lines 11, 12, 33). Do not confuse this urban Marrakech neighborhood with the distant desert village M’hamid El Ghizlane (448 km south).',
  },
];

export const RESEARCHED_NEIGHBORHOOD_ROUTES: NeighborhoodRoute[] = [
  // 18. Jemaa el-Fna <-> Massira (1-3)
  {
    id: 'marrakech:jemaa-el-fna->massira-1-3',
    cityId: 'marrakech',
    fromNeighborhood: 'Jemaa el-Fna',
    toNeighborhood: 'Massira (1-3)',
    bidirectional: true,
    estimatedDistanceKm: 7.2,
    summary:
      'Busy residential quarters (Massira 1, 2, and 3) 6.5–8.0 km west of Jemaa el-Fna. A 18–26 minute metered petit taxi (35–50 MAD day) or ride-app is fastest and drops right at apartment blocks. Marrakech Hafila Buses 10 (to Massira 1 & 3) and 5 (to Massira 1 C & 2) run directly from Arset El Bilk for 4–5 MAD.',
    options: [
      {
        id: 'mk-jef-mas-taxi',
        mode: 'petit-taxi',
        label: 'Beige Petit Taxi (Metered to Massira 1, 2, or 3)',
        recommended: true,
        tag: 'Best Overall',
        price: {
          currency: 'MAD',
          min: 35,
          max: 50,
          unit: 'per-ride',
          meterExpected: true,
          priceNote:
            'Real metered daytime fare is 35–50 MAD (~7 km). Parked drivers at Jemaa el-Fna/Koutoubia ranks often demand 70–100 MAD flat—walk onto Avenue Mohammed V to hail a passing cab on the meter.',
          nightSurchargeNote: '+50% after 20:00 (~52–75 MAD metered).',
        },
        durationMinutes: { min: 18, max: 26 },
        distanceKm: 7.2,
        comfort: 4,
        availability: 'always',
        info: 'Direct drive west past the ONCF train station and Avenue Hassan II / Route d’Essaouira straight into Massira 1, 2, or 3.',
        pickupPoint: 'Avenue Mohammed V (north of Koutoubia) or Massira main boulevards',
        dropoffPoint: 'Massira 1, Massira 2, or Massira 3 block',
        guideSteps: [
          {
            stepNumber: 1,
            title: 'Hail a Moving Taxi on Avenue Mohammed V',
            description:
              'Walk ~100 m past the Koutoubia rank onto Avenue Mohammed V and wave down a passing beige petit taxi.',
            landmarkOrStop: 'Avenue Mohammed V',
          },
          {
            stepNumber: 2,
            title: 'Specify Massira 1, 2, or 3 + Meter',
            description:
              'Massira spans three large sectors—tell the driver "Massira 1", "Massira 2", or "Massira 3" plus a nearby landmark (e.g. "Tafilalet", "Doha", or "Lycée Moulay Rachid") and say "Compteur, afak".',
          },
        ],
      },
      {
        id: 'mk-jef-mas-app',
        mode: 'ride-app',
        label: 'Ride-Hailing App (inDrive / Roby / Uber)',
        tag: 'No Haggling',
        price: {
          currency: 'MAD',
          min: 35,
          max: 80,
          unit: 'per-ride',
          meterExpected: false,
          priceNote:
            'inDrive typically 35–55 MAD cash; Roby ~42–60 MAD; Uber (licensed VTC) typically 55–80 MAD.',
        },
        durationMinutes: { min: 18, max: 28 },
        distanceKm: 7.2,
        comfort: 4,
        availability: 'frequent',
        operatorsOrApps: ['inDrive', 'Roby', 'Uber'],
        info: 'Avoids meter disputes and lets you pin exact residential buildings across Massira 1–3.',
        pickupPoint: 'Avenue Mohammed V near Cyber Park (or Massira residence door)',
        dropoffPoint: 'Massira 1–3 apartment / Koutoubia perimeter',
      },
      {
        id: 'mk-jef-mas-bus',
        mode: 'city-bus',
        label: 'Marrakech Hafila City Bus (Line 10 or Line 5)',
        tag: 'Cheapest',
        price: {
          currency: 'MAD',
          min: 4,
          max: 5,
          unit: 'per-person',
          priceNote: '4–5 MAD paid in cash/coins directly on board.',
        },
        durationMinutes: { min: 25, max: 38 },
        distanceKm: 7.5,
        comfort: 2,
        availability: 'frequent',
        operatorsOrApps: ['Marrakech Hafila (Supratours)'],
        info: 'Line 10 runs every 15–20 min (06:30–21:00) directly from Arset El Bilk via Bab Doukkala and ONCF Station to Massira 1 and Massira 3. Line 5 serves Massira Pool, Massira 1 C, and Massira 2.',
        pickupPoint: 'Terminus Arset El Bilk (Place Foucauld)',
        dropoffPoint: 'Massira 1, Massira 2, or Massira 3 bus stops',
        guideSteps: [
          {
            stepNumber: 1,
            title: 'Board Line 10 (Massira 1 & 3) or Line 5 (Massira 2)',
            description:
              'Wait at Arset El Bilk bus hub beside Koutoubia and pay 4–5 MAD cash on boarding.',
            landmarkOrStop: 'Terminus Arset El Bilk',
          },
          {
            stepNumber: 2,
            title: 'Follow GPS & Alight at Your Massira Sector',
            description:
              'Track progress past the ONCF station and Ibn Toumert, then press the stop button at Massira 1, 2, or 3.',
            landmarkOrStop: 'Massira 1 / Massira 3',
          },
        ],
      },
    ],
    categoryNotes: {
      stays:
        'Popular for affordable, spacious family Airbnb apartments with air-conditioning and supermarkets nearby; easy drop-off right outside residential blocks.',
      eats:
        'Lively local snack joints, cafés, rotisseries, and patisseries along Massira boulevards at local prices.',
      'things-to-do':
        'Local residential neighborhood without tourist sights; 15–20 min back to Menara Gardens or Jemaa el-Fna.',
      shops:
        'Local neighborhood markets, bakeries, and Marjane Massira / nearby Carrefour options.',
    },
  },

  // 19. Jemaa el-Fna <-> Hay Hassani
  {
    id: 'marrakech:jemaa-el-fna->hay-hassani',
    cityId: 'marrakech',
    fromNeighborhood: 'Jemaa el-Fna',
    toNeighborhood: 'Hay Hassani',
    bidirectional: true,
    estimatedDistanceKm: 7.0,
    summary:
      'Residential quarter 6.5–7.5 km west of Jemaa el-Fna sitting right beside Massira 1 and Iziki along Avenue d’Essaouira. A 16–24 minute metered petit taxi (32–48 MAD) or ride-app is quickest; Marrakech Hafila Bus 5 links Arset El Bilk directly to Pharmacie Hay Hassani for 4–5 MAD.',
    options: [
      {
        id: 'mk-jef-hh-taxi',
        mode: 'petit-taxi',
        label: 'Beige Petit Taxi (Metered via Av. d’Essaouira)',
        recommended: true,
        tag: 'Best Overall',
        price: {
          currency: 'MAD',
          min: 32,
          max: 48,
          unit: 'per-ride',
          meterExpected: true,
          priceNote:
            'Official meter day fare is ~32–45 MAD. Jemaa el-Fna rank drivers often quote 65–90 MAD flat—walk onto Avenue Mohammed V to flag a moving cab on the meter.',
          nightSurchargeNote: '+50% after 20:00 (~48–70 MAD metered).',
        },
        durationMinutes: { min: 16, max: 24 },
        distanceKm: 7.0,
        comfort: 4,
        availability: 'always',
        info: 'Direct ride west past the ONCF station and Iziki straight into Hay Hassani.',
        pickupPoint: 'Avenue Mohammed V (north of Koutoubia) or Avenue d’Essaouira in Hay Hassani',
        dropoffPoint: 'Hay Hassani / Pharmacie Hay Hassani / Lycée Salah Eddine',
        guideSteps: [
          {
            stepNumber: 1,
            title: 'Hail a Moving Taxi on Avenue Mohammed V',
            description:
              'Bypass parked Jemaa el-Fna taxis and flag a passing beige cab along Avenue Mohammed V.',
            landmarkOrStop: 'Avenue Mohammed V',
          },
          {
            stepNumber: 2,
            title: 'Clarify "Hay Hassani, Route d’Essaouira" + Meter',
            description:
              'Ask for "Hay Hassani, Massira / Lycée Salah Eddine" and confirm "Compteur, afak".',
            landmarkOrStop: 'Pharmacie Hay Hassani',
          },
        ],
      },
      {
        id: 'mk-jef-hh-app',
        mode: 'ride-app',
        label: 'Ride-Hailing App (inDrive / Roby / Uber)',
        tag: 'No Haggling',
        price: {
          currency: 'MAD',
          min: 32,
          max: 75,
          unit: 'per-ride',
          meterExpected: false,
          priceNote:
            'inDrive typically 32–50 MAD cash; Roby ~40–58 MAD; Uber ~50–75 MAD.',
        },
        durationMinutes: { min: 16, max: 25 },
        distanceKm: 7.0,
        comfort: 4,
        availability: 'frequent',
        operatorsOrApps: ['inDrive', 'Roby', 'Uber'],
        info: 'Smooth upfront pricing directly to residential blocks in Hay Hassani.',
        pickupPoint: 'Avenue Mohammed V near Cyber Park (or Hay Hassani residence)',
        dropoffPoint: 'Hay Hassani street / Koutoubia perimeter',
      },
      {
        id: 'mk-jef-hh-bus',
        mode: 'city-bus',
        label: 'Marrakech Hafila City Bus (Line 5 Direct)',
        tag: 'Cheapest',
        price: {
          currency: 'MAD',
          min: 4,
          max: 5,
          unit: 'per-person',
          priceNote: '4–5 MAD paid in cash/coins on board.',
        },
        durationMinutes: { min: 25, max: 36 },
        distanceKm: 7.3,
        comfort: 2,
        availability: 'frequent',
        operatorsOrApps: ['Marrakech Hafila (Supratours)'],
        info: 'Bus 5 runs directly between Arset El Bilk (Jemaa el-Fna) and Doha via Bab Doukkala, ONCF Station, Azli Market, Iziki, Avenue d’Essaouira, Lycée Salah Eddine, and Pharmacie Hay Hassani.',
        pickupPoint: 'Terminus Arset El Bilk (Place Foucauld)',
        dropoffPoint: 'Pharmacie Hay Hassani or Lycée Salah Eddine stop',
      },
    ],
    categoryNotes: {
      stays:
        'Quiet, budget-friendly local apartments ~15–20 min west of the Medina; easy curb pickup for taxis and ride-apps.',
      eats:
        'Everyday Moroccan cafés, grills, and bakeries along Avenue d’Essaouira and neighboring Massira.',
      'things-to-do':
        'Residential district—head east to Menara Gardens or Jemaa el-Fna for sightseeing.',
      shops:
        'Local groceries, pharmacies, and nearby Souk Azli / Massira markets.',
    },
  },

  // 20. Jemaa el-Fna <-> M’hamid
  {
    id: 'marrakech:jemaa-el-fna->mhamid',
    cityId: 'marrakech',
    fromNeighborhood: 'Jemaa el-Fna',
    toNeighborhood: 'M’hamid',
    bidirectional: true,
    estimatedDistanceKm: 8.0,
    summary:
      'Expansive southwestern suburb stretching 6.5–10 km from Jemaa el-Fna past Menara Airport (Ancien M’hamid, M’hamid 3, Maatallah, Berradi 2, M’hamid 9). A 18–28 minute metered petit taxi (35–60 MAD) or ride-app is fastest, while Marrakech Hafila Buses 11, 12, and 33 offer frequent 4–5 MAD transit along the airport corridor.',
    options: [
      {
        id: 'mk-jef-mha-taxi',
        mode: 'petit-taxi',
        label: 'Beige Petit Taxi (Metered via Airport Road / Av. Guemassa)',
        recommended: true,
        tag: 'Best Overall',
        price: {
          currency: 'MAD',
          min: 35,
          max: 60,
          unit: 'per-ride',
          meterExpected: true,
          priceNote:
            'Official meter day fare is ~35–45 MAD to inner M’hamid (Qouas / Ancien M’hamid) and ~45–65 MAD to outer M’hamid 9 / Berradi 2. Rank drivers at Jemaa el-Fna often quote 80–120 MAD flat—hail a moving cab on Rue de la Koutoubia / Av. Mohammed V.',
          nightSurchargeNote: '+50% after 20:00 (~55–90 MAD metered).',
        },
        durationMinutes: { min: 18, max: 28 },
        distanceKm: 8.0,
        comfort: 4,
        availability: 'always',
        info: 'Direct ride southwest past Menara Mall, Menara Gardens, and Menara Airport straight into M’hamid.',
        pickupPoint: 'Rue de la Koutoubia / Avenue Mohammed V (or M’hamid main avenues)',
        dropoffPoint: 'Ancien M’hamid, Qouas, M’hamid 3, or M’hamid 9',
        guideSteps: [
          {
            stepNumber: 1,
            title: 'Specify Exact M’hamid Sector (1–9 / Berradi)',
            description:
              'M’hamid spans several kilometers past the airport—tell the driver whether you need "Ancien M’hamid / Qouas", "M’hamid 3", "Maatallah", or "M’hamid 9 / Berradi" and ask for the meter.',
            landmarkOrStop: 'Boulevard Guemassa / Airport Road',
          },
          {
            stepNumber: 2,
            title: 'Watch Meter vs Flat Quotes',
            description:
              'If a driver hesitates to go all the way to outer M’hamid 9 on the meter at night, book via inDrive or Uber instead.',
          },
        ],
        advices: [
          {
            id: 'mk-jef-mha-sahara-warning',
            type: 'tip',
            title: 'Do Not Confuse Urban M’hamid With M’hamid El Ghizlane',
            message:
              'This route covers Marrakech’s southwestern M’hamid neighborhood (15–25 min past the airport), not the Sahara desert town M’hamid El Ghizlane (8+ hours south near Zagora).',
          },
        ],
      },
      {
        id: 'mk-jef-mha-app',
        mode: 'ride-app',
        label: 'Ride-Hailing App (inDrive / Roby / Uber)',
        tag: 'Best for M’hamid 7–9',
        price: {
          currency: 'MAD',
          min: 38,
          max: 90,
          unit: 'per-ride',
          meterExpected: false,
          priceNote:
            'inDrive typically 38–65 MAD cash; Roby ~48–75 MAD; Uber ~60–90 MAD depending on whether you drop at inner Qouas or outer M’hamid 9.',
        },
        durationMinutes: { min: 18, max: 30 },
        distanceKm: 8.5,
        comfort: 4,
        availability: 'frequent',
        operatorsOrApps: ['inDrive', 'Roby', 'Uber'],
        info: 'Particularly helpful when heading to outer M’hamid 7–9 residences where street taxis may ask round-trip surcharges.',
        pickupPoint: 'Avenue Mohammed V near Cyber Park (or M’hamid residence)',
        dropoffPoint: 'M’hamid street address / Koutoubia perimeter',
      },
      {
        id: 'mk-jef-mha-bus',
        mode: 'city-bus',
        label: 'Marrakech Hafila City Bus (Line 11, Line 12, or Line 33)',
        tag: 'Cheapest',
        price: {
          currency: 'MAD',
          min: 4,
          max: 5,
          unit: 'per-person',
          priceNote:
            '4–5 MAD paid in cash/coins on board. Note: Bus 11 & 12 stop at the Koutoubia "Mhamid 9" bus pole—do not board Line 19 airport bus unless willing to pay 30 MAD.',
        },
        durationMinutes: { min: 24, max: 40 },
        distanceKm: 8.5,
        comfort: 2,
        availability: 'frequent',
        operatorsOrApps: ['Marrakech Hafila (Supratours)'],
        info: 'Very frequent service: Line 11 (06:00–22:15, every 5–20 min) & Line 12 (05:45–22:02, every 12–15 min) run from Koutoubia past Sofitel, Menara Mall, Menara Gardens, and the Airport straight through Qouas, M’hamid 3, Annahda, Maatallah, Berradi 2, and M’hamid 9. Line 33 runs from Sidi Mimoun (near Koutoubia) to Ancien M’hamid.',
        pickupPoint: 'Koutoubia "Mhamid 9" stop (Av. Mohammed V) or Sidi Mimoun (Line 33)',
        dropoffPoint: 'Qouas, M’hamid 3, Maatallah, Berradi 2, or M’hamid 9',
        guideSteps: [
          {
            stepNumber: 1,
            title: 'Walk to the Koutoubia Bus Stop',
            description:
              'Wait at the bus pole beside Koutoubia Minaret on Avenue Mohammed V (labeled Mhamid 9) and board Line 11 or Line 12 (4–5 MAD cash).',
            landmarkOrStop: 'Koutoubia Bus Stop',
          },
          {
            stepNumber: 2,
            title: 'Ride Past the Airport & Exit in M’hamid',
            description:
              'Stay on past Menara Gardens and Menara Airport (~20–35 min total) and alight at Qouas, M’hamid 3, Maatallah, or M’hamid 9.',
            landmarkOrStop: 'Qouas / M’hamid 3 / M’hamid 9',
          },
        ],
      },
    ],
    categoryNotes: {
      stays:
        'Budget apartments and guesthouses near the airport—ideal for early morning flights (5–10 min to RAK terminal), though 20–30 min from the Medina.',
      eats:
        'Busy local grill streets, tagines, and cafés along Boulevard Guemassa and M’hamid 3–9.',
      'things-to-do':
        'Passes right by Menara Gardens and Menara Mall along the way; quiet residential life inside M’hamid.',
      shops:
        'Local markets (Marché Douar Hahha) and neighborhood shops; Menara Mall is 10 min back toward town.',
    },
  },

  // 21. Jemaa el-Fna <-> Socoma
  {
    id: 'marrakech:jemaa-el-fna->socoma',
    cityId: 'marrakech',
    fromNeighborhood: 'Jemaa el-Fna',
    toNeighborhood: 'Socoma',
    bidirectional: true,
    estimatedDistanceKm: 8.8,
    summary:
      'Western residential neighborhood (Socoma 1 & 2 / Askjour) ~8.5–9.2 km west of Jemaa el-Fna beyond Iziki and Azli. A 20–30 minute metered petit taxi (40–60 MAD) or ride-app is best; Marrakech Hafila Bus 66 runs directly from Arset El Bilk to Socoma Mosque and Socoma Terminus for 4–5 MAD.',
    options: [
      {
        id: 'mk-jef-soc-taxi',
        mode: 'petit-taxi',
        label: 'Beige Petit Taxi (Metered via Azli & Iziki)',
        recommended: true,
        tag: 'Best Overall',
        price: {
          currency: 'MAD',
          min: 40,
          max: 60,
          unit: 'per-ride',
          meterExpected: true,
          priceNote:
            'Official meter day fare is ~40–58 MAD (~9 km). Jemaa el-Fna rank drivers often quote 80–120 MAD flat—walk onto Avenue Mohammed V to flag a moving cab on the meter.',
          nightSurchargeNote: '+50% after 20:00 (~60–90 MAD metered).',
        },
        durationMinutes: { min: 20, max: 30 },
        distanceKm: 8.8,
        comfort: 4,
        availability: 'always',
        info: 'Direct drive west past ONCF Station, Azli, and Iziki into Socoma 1/2.',
        pickupPoint: 'Avenue Mohammed V (north of Koutoubia) or Socoma main avenue',
        dropoffPoint: 'Socoma Mosque, Socoma 1/2, or Askjour block',
      },
      {
        id: 'mk-jef-soc-app',
        mode: 'ride-app',
        label: 'Ride-Hailing App (inDrive / Roby / Uber)',
        tag: 'Best Return Pickup',
        price: {
          currency: 'MAD',
          min: 42,
          max: 90,
          unit: 'per-ride',
          meterExpected: false,
          priceNote:
            'inDrive typically 40–65 MAD cash; Roby ~52–75 MAD; Uber ~65–90 MAD.',
        },
        durationMinutes: { min: 20, max: 30 },
        distanceKm: 8.8,
        comfort: 4,
        availability: 'frequent',
        operatorsOrApps: ['inDrive', 'Roby', 'Uber'],
        info: 'Saves walking out to the main road when returning from deeper Socoma residential blocks.',
        pickupPoint: 'Avenue Mohammed V near Cyber Park (or Socoma street address)',
        dropoffPoint: 'Socoma street address / Koutoubia perimeter',
      },
      {
        id: 'mk-jef-soc-bus',
        mode: 'city-bus',
        label: 'Marrakech Hafila City Bus (Line 66 Direct)',
        tag: 'Cheapest',
        price: {
          currency: 'MAD',
          min: 4,
          max: 5,
          unit: 'per-person',
          priceNote: '4–5 MAD paid in cash/coins on board.',
        },
        durationMinutes: { min: 28, max: 40 },
        distanceKm: 9.0,
        comfort: 2,
        availability: 'frequent',
        operatorsOrApps: ['Marrakech Hafila (Supratours)'],
        info: 'Line 66 runs directly from Arset El Bilk (Jemaa el-Fna) via Koutoubia, Bab Doukkala, ONCF Station, Azli Market, and Iziki 1 straight to Mosquée Socoma and Socoma Terminus.',
        pickupPoint: 'Terminus Arset El Bilk (Place Foucauld)',
        dropoffPoint: 'Socoma Mosque or Socoma Terminus',
        guideSteps: [
          {
            stepNumber: 1,
            title: 'Board Bus 66 at Arset El Bilk',
            description:
              'Catch Line 66 (direction Socoma) at Arset El Bilk bus hub beside Koutoubia and pay 4–5 MAD cash.',
            landmarkOrStop: 'Terminus Arset El Bilk',
          },
          {
            stepNumber: 2,
            title: 'Ride to Socoma Mosque or Terminus',
            description:
              'Stay aboard past Azli Market and Iziki 1 (~30 min total) and exit at Mosquée Socoma or the final Socoma stop.',
            landmarkOrStop: 'Mosquée Socoma',
          },
        ],
      },
    ],
    categoryNotes: {
      stays:
        'Quiet, affordable residential apartments 20–30 min west of the Medina with wide parking streets.',
      eats:
        'Local cafés, street sandwiches, and neighborhood tagine spots; head east to Guéliz or the Medina for tourist dining.',
      'things-to-do':
        'Purely residential suburb—allow 25–30 min transit to central attractions.',
      shops:
        'Neighborhood grocers and nearby Souk Azli.',
    },
  },

  // 22. Jemaa el-Fna <-> Iziki
  {
    id: 'marrakech:jemaa-el-fna->iziki',
    cityId: 'marrakech',
    fromNeighborhood: 'Jemaa el-Fna',
    toNeighborhood: 'Iziki',
    bidirectional: true,
    estimatedDistanceKm: 7.5,
    summary:
      'Western residential quarter (Iziki 1–3) ~7.0–8.0 km west of Jemaa el-Fna sitting between Azli, Massira, and Socoma. A 18–25 minute metered petit taxi (35–50 MAD) or ride-app is fastest; Marrakech Hafila Buses 5, 14, and 66 all link Arset El Bilk directly to Iziki for 4–5 MAD.',
    options: [
      {
        id: 'mk-jef-izi-taxi',
        mode: 'petit-taxi',
        label: 'Beige Petit Taxi (Metered via Azli / Av. d’Essaouira)',
        recommended: true,
        tag: 'Best Overall',
        price: {
          currency: 'MAD',
          min: 35,
          max: 50,
          unit: 'per-ride',
          meterExpected: true,
          priceNote:
            'Official meter day fare is ~35–48 MAD. Drivers parked at Jemaa el-Fna ranks regularly quote 70–100 MAD flat—walk onto Avenue Mohammed V to hail a moving cab on the meter.',
          nightSurchargeNote: '+50% after 20:00 (~52–75 MAD metered).',
        },
        durationMinutes: { min: 18, max: 25 },
        distanceKm: 7.5,
        comfort: 4,
        availability: 'always',
        info: 'Direct drive west past the ONCF station and Azli right into Iziki 1, 2, or 3.',
        pickupPoint: 'Avenue Mohammed V (north of Koutoubia) or Iziki main avenues',
        dropoffPoint: 'Iziki 1, Iziki 2, or Hay Iziki III address',
      },
      {
        id: 'mk-jef-izi-app',
        mode: 'ride-app',
        label: 'Ride-Hailing App (inDrive / Roby / Uber)',
        tag: 'No Haggling',
        price: {
          currency: 'MAD',
          min: 35,
          max: 80,
          unit: 'per-ride',
          meterExpected: false,
          priceNote:
            'inDrive typically 35–55 MAD cash; Roby ~42–60 MAD; Uber ~55–80 MAD.',
        },
        durationMinutes: { min: 18, max: 26 },
        distanceKm: 7.5,
        comfort: 4,
        availability: 'frequent',
        operatorsOrApps: ['inDrive', 'Roby', 'Uber'],
        info: 'Convenient upfront fare directly to residential buildings across Iziki.',
        pickupPoint: 'Avenue Mohammed V near Cyber Park (or Iziki street address)',
        dropoffPoint: 'Iziki address / Koutoubia perimeter',
      },
      {
        id: 'mk-jef-izi-bus',
        mode: 'city-bus',
        label: 'Marrakech Hafila City Bus (Lines 5, 14, or 66)',
        tag: 'Cheapest',
        price: {
          currency: 'MAD',
          min: 4,
          max: 5,
          unit: 'per-person',
          priceNote: '4–5 MAD paid in cash/coins on board.',
        },
        durationMinutes: { min: 24, max: 35 },
        distanceKm: 7.6,
        comfort: 2,
        availability: 'frequent',
        operatorsOrApps: ['Marrakech Hafila (Supratours)'],
        info: 'Three frequent direct lines connect Arset El Bilk (Jemaa el-Fna) to Iziki: Line 5 stops at Iziki & Avenue d’Essaouira; Lines 14 and 66 stop at Iziki 1 & Ferran Trab.',
        pickupPoint: 'Terminus Arset El Bilk (Place Foucauld)',
        dropoffPoint: 'Iziki or Iziki 1 / Ferran Trab stop',
      },
    ],
    categoryNotes: {
      stays:
        'Budget apartment rentals 15–20 min from the airport and 20–25 min from the Medina.',
      eats:
        'Local Moroccan cafés and fast-food eateries along Iziki main avenues.',
      'things-to-do':
        'Local residential neighborhood without tourist attractions.',
      shops:
        'Neighborhood shops and nearby Souk Azli.',
    },
  },

  // 23. Jemaa el-Fna <-> Azli
  {
    id: 'marrakech:jemaa-el-fna->azli',
    cityId: 'marrakech',
    fromNeighborhood: 'Jemaa el-Fna',
    toNeighborhood: 'Azli',
    bidirectional: true,
    estimatedDistanceKm: 6.2,
    summary:
      'Well-connected western district (Hay Azli, Souk Azli, Azli Sud) ~5.5–7.0 km west of Jemaa el-Fna bordering Menara Airport and Iziki. A 15–22 minute metered petit taxi (28–45 MAD) or ride-app is fastest; Marrakech Hafila Buses 14 (to South Azli), 5, and 66 (to Azli Market) run directly from Arset El Bilk for 4–5 MAD.',
    options: [
      {
        id: 'mk-jef-azl-taxi',
        mode: 'petit-taxi',
        label: 'Beige Petit Taxi (Metered to Souk Azli / Azli Sud)',
        recommended: true,
        tag: 'Best Overall',
        price: {
          currency: 'MAD',
          min: 28,
          max: 45,
          unit: 'per-ride',
          meterExpected: true,
          priceNote:
            'Official meter day fare is 28–42 MAD. Jemaa el-Fna rank drivers often quote 60–90 MAD flat—walk onto Avenue Mohammed V to hail a moving cab on the meter.',
          nightSurchargeNote: '+50% after 20:00 (~42–65 MAD metered).',
        },
        durationMinutes: { min: 15, max: 22 },
        distanceKm: 6.2,
        comfort: 4,
        availability: 'always',
        info: 'Direct ride west past Menara Gardens / Aïn Mezouar straight into Hay Azli or Azli Sud.',
        pickupPoint: 'Avenue Mohammed V (north of Koutoubia) or Souk Azli / Blvd Al Mohammedia',
        dropoffPoint: 'Souk Azli, Hay Azli, or Azli Sud apartment',
        guideSteps: [
          {
            stepNumber: 1,
            title: 'Flag a Moving Taxi on Avenue Mohammed V',
            description:
              'Bypass parked Jemaa el-Fna taxis and wave down a passing cab along Avenue Mohammed V.',
            landmarkOrStop: 'Avenue Mohammed V',
          },
          {
            stepNumber: 2,
            title: 'Specify "Hay Azli" or "Azli Sud" + Meter',
            description:
              'Tell the driver "Souk Azli" or "Azli Sud" and say "Compteur, afak" before departing.',
            landmarkOrStop: 'Souk Azli / Azli Sud',
          },
        ],
      },
      {
        id: 'mk-jef-azl-app',
        mode: 'ride-app',
        label: 'Ride-Hailing App (inDrive / Roby / Uber)',
        tag: 'No Haggling',
        price: {
          currency: 'MAD',
          min: 30,
          max: 72,
          unit: 'per-ride',
          meterExpected: false,
          priceNote:
            'inDrive typically 30–48 MAD cash; Roby ~38–55 MAD; Uber ~48–72 MAD.',
        },
        durationMinutes: { min: 15, max: 24 },
        distanceKm: 6.2,
        comfort: 4,
        availability: 'frequent',
        operatorsOrApps: ['inDrive', 'Roby', 'Uber'],
        info: 'Convenient door-to-door ride, especially useful in Azli Sud apartments near the airport perimeter.',
        pickupPoint: 'Avenue Mohammed V near Cyber Park (or Azli apartment block)',
        dropoffPoint: 'Azli street address / Koutoubia perimeter',
      },
      {
        id: 'mk-jef-azl-bus',
        mode: 'city-bus',
        label: 'Marrakech Hafila City Bus (Line 14, Line 5, or Line 66)',
        tag: 'Cheapest',
        price: {
          currency: 'MAD',
          min: 4,
          max: 5,
          unit: 'per-person',
          priceNote: '4–5 MAD paid in cash/coins directly on board.',
        },
        durationMinutes: { min: 20, max: 30 },
        distanceKm: 6.4,
        comfort: 2,
        availability: 'frequent',
        operatorsOrApps: ['Marrakech Hafila (Supratours)'],
        info: 'Line 14 runs directly between Arset El Bilk (Jemaa el-Fna) and South Azli (Azli Sud) via ONCF Station and Aïn Mezouar; Lines 5 and 66 stop right at Azli Market (Souk Azli).',
        pickupPoint: 'Terminus Arset El Bilk (Place Foucauld)',
        dropoffPoint: 'Azli Market (Lines 5/66) or South Azli / Azli Sud (Line 14)',
        guideSteps: [
          {
            stepNumber: 1,
            title: 'Board Line 14 (Azli Sud) or Lines 5/66 (Souk Azli)',
            description:
              'Catch your preferred line at Arset El Bilk bus terminal beside Koutoubia and pay 4–5 MAD cash.',
            landmarkOrStop: 'Terminus Arset El Bilk',
          },
          {
            stepNumber: 2,
            title: 'Track GPS & Exit in Azli',
            description:
              'Ride ~20–25 min past the ONCF station and Aïn Mezouar, then alight at Souk Azli or South Azli.',
            landmarkOrStop: 'Souk Azli / Azli Sud',
          },
        ],
      },
    ],
    categoryNotes: {
      stays:
        'Budget apartments in Azli Sud sit just ~1.5–2 km north of Menara Airport—handy for airport access while staying ~15–20 min from the Medina.',
      eats:
        'Bustling neighborhood eateries, cafés, and rotisseries around Souk Azli and Avenue Al Mohammedia.',
      'things-to-do':
        'Menara Gardens lies ~10 min east by taxi; otherwise purely residential.',
      shops:
        'Souk Azli is a busy local produce and everyday goods market.',
    },
  },
];


Mouassine :

import type { NeighborhoodRoute } from '../schema';

export const RESEARCHED_NEIGHBORHOOD_ROUTES: NeighborhoodRoute[] = [
  // 24. Mouassine <-> Mellah
  {
    id: 'marrakech:mouassine->mellah',
    cityId: 'marrakech',
    fromNeighborhood: 'Mouassine',
    toNeighborhood: 'Mellah',
    bidirectional: true,
    estimatedDistanceKm: 1.6,
    summary:
      'About 1.5–1.7 km north-to-south across the Medina. Walking takes 18–24 minutes straight through Souk Semmarine, Jemaa el-Fna, and Rue Riad Zitoun el Jdid—usually faster than walking out to a taxi rank. With heavy bags or in summer heat, walk 3–6 minutes to Rue Dar El Bacha or Koutoubia and take a taxi/ride-app around the walls to Place des Ferblantiers or Bab Mellah.',
    options: [
      {
        id: 'mk-mou-mel-walk',
        mode: 'walk',
        label: 'Walk via Jemaa el-Fna & Rue Riad Zitoun el Jdid',
        recommended: true,
        tag: 'Best Overall',
        price: {
          currency: 'MAD',
          fixed: 0,
          unit: 'per-person',
          priceNote: 'Free and more direct than looping around the outer walls by car.',
        },
        durationMinutes: { min: 18, max: 24 },
        distanceKm: 1.6,
        comfort: 4,
        availability: 'always',
        info: 'Vibrant north-to-south Medina traverse linking Mouassine Fountain, Souk Semmarine, Jemaa el-Fna, Place des Ferblantiers, Bahia Palace, and the Mellah.',
        pickupPoint: 'Mouassine Fountain / Le Jardin Secret',
        dropoffPoint: 'Place des Ferblantiers / Bahia Palace / Bab Mellah',
        guideSteps: [
          {
            stepNumber: 1,
            title: 'Walk South to Jemaa el-Fna',
            description:
              'Head south down Rue Mouassine into Souk Semmarine (or via quieter Rue Laksour) until you emerge onto Jemaa el-Fna.',
            landmarkOrStop: 'Jemaa el-Fna',
          },
          {
            stepNumber: 2,
            title: 'Cross Southeast into Rue Riad Zitoun el Jdid',
            description:
              'Cut diagonally across Jemaa el-Fna to its southeast corner and follow Rue Riad Zitoun el Jdid straight south to Place des Ferblantiers and the Mellah entrance.',
            landmarkOrStop: 'Place des Ferblantiers / Bab Mellah',
          },
        ],
        advices: [
          {
            id: 'mk-mou-mel-touts',
            type: 'scam-alert',
            title: 'Ignore "Street Closed / Palace Closed" Reroutes',
            message:
              'Around Souk Semmarine and Place des Ferblantiers, touts may claim a lane or Bahia Palace is closed. Stick to offline GPS maps.',
          },
        ],
      },
      {
        id: 'mk-mou-mel-taxi',
        mode: 'petit-taxi',
        label: 'Walk to Perimeter + Beige Petit Taxi (to Place des Ferblantiers)',
        tag: 'With Luggage',
        price: {
          currency: 'MAD',
          min: 15,
          max: 35,
          unit: 'per-ride',
          meterExpected: true,
          priceNote:
            'Official meter fare is ~12–18 MAD, though parked drivers at Dar El Bacha or Koutoubia often demand 30–50 MAD flat. Walk 100 m past ranks to flag moving traffic on the meter.',
          nightSurchargeNote: '+50% after 20:00 (~22–50 MAD street reality).',
        },
        durationMinutes: { min: 12, max: 18 },
        distanceKm: 2.8,
        comfort: 4,
        availability: 'always',
        info: 'Includes a 3–6 min walk from inner Mouassine to Rue Dar El Bacha or Koutoubia, followed by a 7–12 min perimeter drive to Place des Ferblantiers or Bab Mellah.',
        pickupPoint: 'Rue Dar El Bacha or Rue de la Koutoubia (3–6 min walk from Mouassine)',
        dropoffPoint: 'Place des Ferblantiers or Bab Mellah',
      },
      {
        id: 'mk-mou-mel-app',
        mode: 'ride-app',
        label: 'Ride-Hailing App (inDrive / Roby / Uber)',
        tag: 'No Haggling',
        price: {
          currency: 'MAD',
          min: 18,
          max: 45,
          unit: 'per-ride',
          meterExpected: false,
          priceNote:
            'inDrive ~18–28 MAD cash; Roby ~25–35 MAD; Uber ~30–45 MAD.',
        },
        durationMinutes: { min: 12, max: 20 },
        distanceKm: 2.8,
        comfort: 4,
        availability: 'frequent',
        operatorsOrApps: ['inDrive', 'Roby', 'Uber'],
        info: 'Pin pickup at Rue Dar El Bacha / Riad Laarous edge (avoid Koutoubia taxi rank) and drop at Place des Ferblantiers or Bab Mellah.',
        pickupPoint: 'Rue Dar El Bacha entrance or Avenue Mohammed V (near Cyber Park)',
        dropoffPoint: 'Place des Ferblantiers / Bab Mellah',
      },
    ],
    categoryNotes: {
      stays:
        'When transferring between a Mouassine riad and a Mellah riad with rolling bags, take a taxi from Dar El Bacha to Place des Ferblantiers plus a handcart porter (20–30 MAD) on the Mouassine end.',
      eats:
        'An easy 20-min sunset walk connects Mouassine rooftops with Place des Ferblantiers terraces; take a taxi back to Dar El Bacha late at night.',
      'things-to-do':
        'Walk south in the morning to link Le Jardin Secret in Mouassine with Bahia Palace, El Badi Palace, and Lazama Synagogue in the Mellah.',
      shops:
        'Covers both Souk Semmarine textiles/leather and the Mellah spice and fabric markets in one continuous walk.',
    },
  },

  // 25. Mouassine <-> Kasbah
  {
    id: 'marrakech:mouassine->kasbah',
    cityId: 'marrakech',
    fromNeighborhood: 'Mouassine',
    toNeighborhood: 'Kasbah',
    bidirectional: true,
    estimatedDistanceKm: 1.7,
    summary:
      'About 1.6–1.8 km north-to-south. Walking takes 18–25 minutes via Rue Laksour, Koutoubia Mosque, and Bab Agnaou onto Rue de la Kasbah. If carrying bags or travelling after dark, walk 3–6 minutes to Rue Dar El Bacha or Koutoubia and ride directly into drivable Rue de la Kasbah.',
    options: [
      {
        id: 'mk-mou-kas-walk',
        mode: 'walk',
        label: 'Walk via Rue Laksour, Koutoubia & Bab Agnaou',
        recommended: true,
        tag: 'Best Overall',
        price: {
          currency: 'MAD',
          fixed: 0,
          unit: 'per-person',
          priceNote: 'Free.',
        },
        durationMinutes: { min: 18, max: 25 },
        distanceKm: 1.7,
        comfort: 4,
        availability: 'always',
        info: 'Taking Rue Laksour (just west of Souk Semmarine) avoids the densest souk crowds and leads straight past Koutoubia Gardens and Bab Agnaou onto Rue de la Kasbah.',
        pickupPoint: 'Mouassine Fountain / Rue Laksour',
        dropoffPoint: 'Bab Agnaou, Place Moulay Yazid, or Saadian Tombs',
        guideSteps: [
          {
            stepNumber: 1,
            title: 'Head South via Rue Laksour to Koutoubia',
            description:
              'Walk south from Mouassine via Rue Laksour to emerge beside Koutoubia Mosque and Jemaa el-Fna’s western edge.',
            landmarkOrStop: 'Koutoubia Mosque',
          },
          {
            stepNumber: 2,
            title: 'Continue Past Ramparts Through Bab Agnaou',
            description:
              'Follow the paved walkway south past Koutoubia Gardens through Bab Agnaou onto straight Rue de la Kasbah.',
            landmarkOrStop: 'Bab Agnaou / Place Moulay Yazid',
          },
        ],
      },
      {
        id: 'mk-mou-kas-taxi',
        mode: 'petit-taxi',
        label: 'Walk to Perimeter + Beige Petit Taxi (to Rue de la Kasbah)',
        tag: 'With Luggage',
        price: {
          currency: 'MAD',
          min: 15,
          max: 35,
          unit: 'per-ride',
          meterExpected: true,
          priceNote:
            'Official meter fare is ~12–18 MAD; rank drivers at Dar El Bacha or Koutoubia often quote 30–50 MAD flat unless you flag moving traffic on the meter.',
          nightSurchargeNote: '+50% after 20:00 (~22–50 MAD street reality).',
        },
        durationMinutes: { min: 12, max: 18 },
        distanceKm: 2.6,
        comfort: 4,
        availability: 'always',
        info: 'Because Rue de la Kasbah is open to vehicles, taxis drop right near Saadian Tombs or Place Moulay Yazid after picking you up at Dar El Bacha or Koutoubia.',
        pickupPoint: 'Rue Dar El Bacha or Rue de la Koutoubia',
        dropoffPoint: 'Bab Agnaou / Place Moulay Yazid / Rue de la Kasbah',
      },
      {
        id: 'mk-mou-kas-app',
        mode: 'ride-app',
        label: 'Ride-Hailing App (inDrive / Roby / Uber)',
        tag: 'No Haggling',
        price: {
          currency: 'MAD',
          min: 18,
          max: 45,
          unit: 'per-ride',
          meterExpected: false,
          priceNote:
            'inDrive ~18–28 MAD cash; Roby ~25–35 MAD; Uber ~30–45 MAD.',
        },
        durationMinutes: { min: 12, max: 20 },
        distanceKm: 2.6,
        comfort: 4,
        availability: 'frequent',
        operatorsOrApps: ['inDrive', 'Roby', 'Uber'],
        info: 'Clean upfront fare from Rue Dar El Bacha (or Avenue Mohammed V near Cyber Park) straight to Place Moulay Yazid.',
        pickupPoint: 'Rue Dar El Bacha entrance / Av. Mohammed V (near Cyber Park)',
        dropoffPoint: 'Bab Agnaou / Place Moulay Yazid',
      },
    ],
    categoryNotes: {
      stays:
        'Moving between Mouassine and Kasbah riads is smooth by taxi between Dar El Bacha and Rue de la Kasbah, using a porter (20–30 MAD) for Mouassine’s final alley stretch.',
      eats:
        'Easy 20-min walk from Mouassine cafes to Kasbah rooftop restaurants; take a metered taxi back to Dar El Bacha late at night.',
      'things-to-do':
        'Pairs Le Jardin Secret and Mouassine Museum with Saadian Tombs and Royal Palace walls in one half-day walking route.',
      shops:
        'Compare curated design boutiques in Mouassine with quieter leather and rug cooperatives along Rue de la Kasbah.',
    },
  },

  // 26. Mouassine <-> Bab Doukkala
  {
    id: 'marrakech:mouassine->bab-doukkala',
    cityId: 'marrakech',
    fromNeighborhood: 'Mouassine',
    toNeighborhood: 'Bab Doukkala',
    bidirectional: true,
    estimatedDistanceKm: 1.0,
    summary:
      'Only ~900–1,100 m apart in the northwest Medina. Walking straight through Rue Dar El Bacha and Rue Fatima Zohra takes 11–16 minutes and is effortless without suitcases. With rolling bags or late at night, walk 3–5 minutes to Rue Dar El Bacha and take a 5-minute petit taxi or ride-app directly to Place Bab Doukkala.',
    options: [
      {
        id: 'mk-mou-bd-walk',
        mode: 'walk',
        label: 'Walk via Rue Dar El Bacha & Rue Fatima Zohra',
        recommended: true,
        tag: 'Best Overall',
        price: {
          currency: 'MAD',
          fixed: 0,
          unit: 'per-person',
          priceNote: 'Free and direct along well-known Medina arteries.',
        },
        durationMinutes: { min: 11, max: 16 },
        distanceKm: 1.0,
        comfort: 4,
        availability: 'always',
        info: 'Lively, atmospheric walk past Le Jardin Secret, Dar El Bacha Palace/Museum, antique boutiques, and Bab Doukkala Mosque.',
        pickupPoint: 'Mouassine Fountain / Le Jardin Secret',
        dropoffPoint: 'Bab Doukkala Mosque & Place Bab Doukkala',
        guideSteps: [
          {
            stepNumber: 1,
            title: 'Walk North to Rue Dar El Bacha',
            description:
              'Head north past Le Jardin Secret to the corner of Rue Dar El Bacha and turn left (west) past Dar El Bacha Museum.',
            landmarkOrStop: 'Dar El Bacha Museum',
          },
          {
            stepNumber: 2,
            title: 'Follow Rue Fatima Zohra to Bab Doukkala',
            description:
              'Continue straight west/northwest along Rue Fatima Zohra (the main covered/open lane) directly to Bab Doukkala Mosque and gate.',
            landmarkOrStop: 'Place Bab Doukkala',
          },
        ],
        advices: [
          {
            id: 'mk-mou-bd-mopeds',
            type: 'safety',
            title: 'Busy Scooters Along Rue Fatima Zohra',
            message:
              'Rue Fatima Zohra is a key commuter lane for mopeds heading to Bab Doukkala. Keep to the side and watch rolling suitcases.',
          },
        ],
      },
      {
        id: 'mk-mou-bd-taxi',
        mode: 'petit-taxi',
        label: 'Walk to Dar El Bacha + Beige Petit Taxi (to Place Bab Doukkala)',
        tag: 'With Luggage',
        price: {
          currency: 'MAD',
          min: 10,
          max: 30,
          unit: 'per-ride',
          meterExpected: true,
          priceNote:
            'Official meter fare is 7–12 MAD, though drivers waiting at Dar El Bacha or Bab Doukkala often quote 25–40 MAD flat to tourists. Flag passing traffic and ask for the meter.',
          nightSurchargeNote: '+50% after 20:00 (~18–40 MAD street reality).',
        },
        durationMinutes: { min: 7, max: 12 },
        distanceKm: 1.2,
        comfort: 4,
        availability: 'always',
        info: 'Short 3–5 min walk from Mouassine to Rue Dar El Bacha, followed by a 4–6 min drive straight out to Place Bab Doukkala.',
        pickupPoint: 'Rue Dar El Bacha (or Place Bab Doukkala in reverse)',
        dropoffPoint: 'Place Bab Doukkala',
        advices: [
          {
            id: 'mk-mou-bd-bus-move',
            type: 'tip',
            title: 'Intercity Coaches Relocated from Bab Doukkala (July 2026)',
            message:
              'Bab Doukkala remains a busy Medina gate for petit taxis, suburban grand taxis, and city buses, but long-distance intercity coaches permanently moved to Gare Routière d’Al Azzouzia (12 km northwest) in July 2026.',
          },
        ],
      },
      {
        id: 'mk-mou-bd-app',
        mode: 'ride-app',
        label: 'Ride-Hailing App (inDrive / Roby / Uber)',
        tag: 'No Haggling',
        price: {
          currency: 'MAD',
          min: 15,
          max: 38,
          unit: 'per-ride',
          meterExpected: false,
          priceNote:
            'inDrive ~15–22 MAD cash; Roby ~22–30 MAD; Uber ~25–38 MAD.',
        },
        durationMinutes: { min: 8, max: 14 },
        distanceKm: 1.2,
        comfort: 4,
        availability: 'frequent',
        operatorsOrApps: ['inDrive', 'Roby', 'Uber'],
        info: 'Handy with luggage when arriving at or departing from Bab Doukkala car parks.',
        pickupPoint: 'Rue Dar El Bacha entrance or Place Bab Doukkala',
        dropoffPoint: 'Place Bab Doukkala or Rue Dar El Bacha',
      },
    ],
    categoryNotes: {
      stays:
        'Many guests arriving at Bab Doukkala car parks walk 12–15 min to Mouassine riads or hire a handcart porter (20–30 MAD) straight through Dar El Bacha.',
      eats:
        'Packed with great stops en route—from Bacha Coffee inside Dar El Bacha Museum to affordable local eateries near Bab Doukkala.',
      'things-to-do':
        'Dar El Bacha Museum (Musée des Confluences) sits directly halfway between the two neighborhoods.',
      shops:
        'Rue Dar El Bacha hosts some of Marrakech’s finest antique, carpet, and caftan boutiques.',
    },
  },

  // 27. Mouassine <-> Riad Laarous
  {
    id: 'marrakech:mouassine->riad-laarous',
    cityId: 'marrakech',
    fromNeighborhood: 'Mouassine',
    toNeighborhood: 'Riad Laarous',
    bidirectional: true,
    estimatedDistanceKm: 0.55,
    summary:
      'Immediately adjacent quarters separated only by Rue Dar El Bacha (~450–650 m). Walking takes 6–10 minutes and is the only practical way between them—driving requires looping outside via Bab Doukkala and Rue El Gza, taking longer than walking.',
    options: [
      {
        id: 'mk-mou-rl-walk',
        mode: 'walk',
        label: 'Walk Straight Across Rue Dar El Bacha',
        recommended: true,
        tag: 'Best Overall',
        price: {
          currency: 'MAD',
          fixed: 0,
          unit: 'per-person',
          priceNote: 'Free and faster than any vehicle detour.',
        },
        durationMinutes: { min: 6, max: 10 },
        distanceKm: 0.55,
        comfort: 4,
        availability: 'always',
        info: 'Direct flat walk from Mouassine Fountain / Le Jardin Secret across Rue Dar El Bacha straight up Rue Riad Laarous.',
        pickupPoint: 'Mouassine Fountain / Le Jardin Secret',
        dropoffPoint: 'Place Riad Laarous / Rue Riad Laarous',
        guideSteps: [
          {
            stepNumber: 1,
            title: 'Walk North Past Le Jardin Secret',
            description:
              'From central Mouassine, walk north past Le Jardin Secret to the Rue Dar El Bacha intersection.',
            landmarkOrStop: 'Le Jardin Secret / Rue Dar El Bacha',
          },
          {
            stepNumber: 2,
            title: 'Cross Straight Into Rue Riad Laarous',
            description:
              'Cross Rue Dar El Bacha and continue straight north onto Rue Riad Laarous to Place Riad Laarous (3–5 min).',
            landmarkOrStop: 'Place Riad Laarous',
          },
        ],
        advices: [
          {
            id: 'mk-mou-rl-porter',
            type: 'luggage',
            title: 'Switching Riads With Heavy Suitcases',
            message:
              'If moving luggage between a Mouassine riad and a Riad Laarous riad, hire a carrossa handcart porter (20–30 MAD) rather than taking a perimeter taxi.',
          },
        ],
      },
      {
        id: 'mk-mou-rl-taxi',
        mode: 'petit-taxi',
        label: 'Beige Petit Taxi (Perimeter Loop Only With Heavy Bags)',
        tag: 'Luggage Loop',
        price: {
          currency: 'MAD',
          min: 10,
          max: 25,
          unit: 'per-ride',
          meterExpected: true,
          priceNote:
            'Official meter minimum is 7–10 MAD, though drivers may ask 20–30 MAD flat for the loop via Bab Doukkala / Rue El Gza.',
          nightSurchargeNote: '+50% after 20:00 (~15–35 MAD street reality).',
        },
        durationMinutes: { min: 8, max: 14 },
        distanceKm: 1.4,
        comfort: 3,
        availability: 'always',
        info: 'Only makes sense if you cannot walk 600 m with heavy bags: walks to Rue Dar El Bacha, loops around Bab Doukkala and Rue El Gza, and drops at Place Riad Laarous.',
        pickupPoint: 'Rue Dar El Bacha (or Place Riad Laarous in reverse)',
        dropoffPoint: 'Place Riad Laarous (or Rue Dar El Bacha)',
      },
    ],
    categoryNotes: {
      stays:
        'Guests staying in Mouassine often use Place Riad Laarous or Rue Dar El Bacha as their nearest airport taxi pickup/drop-off gate.',
      eats:
        'Seamless 6–8 min walk connecting Mouassine restaurants with casual cafés in Dar El Bacha and Riad Laarous.',
      'things-to-do':
        'Steps apart—combine Le Jardin Secret, Dar El Bacha Museum, and Mouassine Fountain in minutes.',
      shops:
        'Quick stroll to Dar El Bacha’s boutique corridor.',
    },
  },

  // 28. Mouassine <-> Kaat Benahid
  {
    id: 'marrakech:mouassine->kaat-benahid',
    cityId: 'marrakech',
    fromNeighborhood: 'Mouassine',
    toNeighborhood: 'Kaat Benahid',
    bidirectional: true,
    estimatedDistanceKm: 0.5,
    summary:
      'Adjoining pedestrian-only Medina quarters (~450–550 m apart). Walking takes just 5–9 minutes from Le Jardin Secret to Ben Youssef Madrasa. Both interiors are closed to cars—driving requires walking out to a perimeter gate on both ends and is pointless unless transferring heavy bags with a handcart porter.',
    options: [
      {
        id: 'mk-mou-kb-walk',
        mode: 'walk',
        label: 'Walk East via Souk el Kebir & Place Ben Youssef',
        recommended: true,
        tag: 'Best Overall',
        price: {
          currency: 'MAD',
          fixed: 0,
          unit: 'per-person',
          priceNote: 'Free—shortest and only practical way between these two pedestrian cores.',
        },
        durationMinutes: { min: 5, max: 9 },
        distanceKm: 0.5,
        comfort: 4,
        availability: 'always',
        info: 'Short 500 m walk straight across the northern souks from Mouassine to Ben Youssef Madrasa, Marrakech Museum, and Rue Kaat Benahid.',
        pickupPoint: 'Le Jardin Secret / Mouassine Fountain',
        dropoffPoint: 'Ben Youssef Madrasa / Rue Kaat Benahid',
        guideSteps: [
          {
            stepNumber: 1,
            title: 'Head East From Le Jardin Secret',
            description:
              'From Mouassine, walk east along Rue Mouassine / Derb el Ferrane toward Souk el Kebir following signs for "Medersa Ben Youssef".',
            landmarkOrStop: 'Le Jardin Secret',
          },
          {
            stepNumber: 2,
            title: 'Cross Place Ben Youssef into Kaat Benahid',
            description:
              'Pass Marrakech Museum and the Almoravid Koubba onto Place Ben Youssef and Rue Kaat Benahid.',
            landmarkOrStop: 'Ben Youssef Madrasa / Rue Kaat Benahid',
          },
        ],
        advices: [
          {
            id: 'mk-mou-kb-no-cars',
            type: 'tip',
            title: 'Both Quarters Are Pedestrian-Only',
            message:
              'Taxis cannot reach either central Mouassine or central Kaat Benahid. If transferring suitcases between riads here, hire a carrossa handcart porter (20–30 MAD) to wheel bags straight across the 500 m Medina path.',
          },
        ],
      },
    ],
    categoryNotes: {
      stays:
        'Switching between a Mouassine riad and a Kaat Benahid riad is a 5–9 min walk—ask your riad to send a luggage porter for 20–30 MAD.',
      eats:
        'Effortless 5–8 min daytime walk between cafés around Mouassine and rooftop spots overlooking Place Ben Youssef.',
      'things-to-do':
        'Ideal half-day heritage walk pairing Le Jardin Secret with Ben Youssef Madrasa and the Marrakech Museum.',
      shops:
        'Connects Mouassine’s design shops directly into the copper, leather, and lantern souks around Ben Youssef.',
    },
  },

  // 29. Mouassine <-> Guéliz
  {
    id: 'marrakech:mouassine->gueliz',
    cityId: 'marrakech',
    fromNeighborhood: 'Mouassine',
    toNeighborhood: 'Guéliz',
    bidirectional: true,
    estimatedDistanceKm: 2.8,
    summary:
      'About 2.6–3.0 km from central Mouassine to modern downtown Guéliz (Carré Eden / Place 16 Novembre). Walk 3–6 minutes out to Rue Dar El Bacha or Bab Doukkala, then take a 8–12 minute metered petit taxi (15–25 MAD) or ride-app straight up Avenue Mohammed V. City buses from Bab Doukkala cost 4–5 MAD.',
    options: [
      {
        id: 'mk-mou-gue-taxi',
        mode: 'petit-taxi',
        label: 'Walk to Dar El Bacha / Bab Doukkala + Beige Petit Taxi',
        recommended: true,
        tag: 'Best Overall',
        price: {
          currency: 'MAD',
          min: 15,
          max: 25,
          unit: 'per-ride',
          meterExpected: true,
          priceNote:
            'Real metered day fare is 15–25 MAD from Dar El Bacha or Bab Doukkala. Parked drivers at Dar El Bacha or Koutoubia ranks often demand 40–60 MAD flat—walk 50–100 m toward Bab Doukkala / Av. Mohammed V to hail moving traffic.',
          nightSurchargeNote: '+50% after 20:00 (~22–38 MAD metered).',
        },
        durationMinutes: { min: 12, max: 18 },
        distanceKm: 2.8,
        comfort: 4,
        availability: 'always',
        info: 'Includes a 3–6 min walk from inner Mouassine to Rue Dar El Bacha (or Bab Doukkala) followed by an 8–12 min cab ride into central Guéliz.',
        pickupPoint: 'Rue Dar El Bacha entrance or Bab Doukkala (3–7 min walk from Mouassine)',
        dropoffPoint: 'Carré Eden, Place 16 Novembre, or Avenue Mohammed V (Guéliz)',
        guideSteps: [
          {
            stepNumber: 1,
            title: 'Walk Out to Rue Dar El Bacha or Bab Doukkala',
            description:
              'Exit northern Mouassine to Rue Dar El Bacha (3–5 min) or continue onto Avenue Mohammed V / Bab Doukkala to avoid stationary rank drivers.',
            landmarkOrStop: 'Rue Dar El Bacha / Bab Doukkala',
          },
          {
            stepNumber: 2,
            title: 'Flag a Moving Taxi & Request Meter',
            description:
              'Ask for "Guéliz / Carré Eden" and confirm "Compteur, afak". Expect 15–25 MAD by day.',
            landmarkOrStop: 'Carré Eden / Place 16 Novembre',
          },
        ],
      },
      {
        id: 'mk-mou-gue-app',
        mode: 'ride-app',
        label: 'Ride-Hailing App (inDrive / Uber / Roby)',
        tag: 'No Haggling',
        price: {
          currency: 'MAD',
          min: 18,
          max: 50,
          unit: 'per-ride',
          meterExpected: false,
          priceNote:
            'inDrive typically 18–30 MAD cash; Roby ~25–35 MAD; Uber (licensed VTC) typically 30–50 MAD.',
        },
        durationMinutes: { min: 12, max: 20 },
        distanceKm: 2.8,
        comfort: 4,
        availability: 'frequent',
        operatorsOrApps: ['inDrive', 'Uber', 'Roby'],
        info: 'Pin pickup at Rue Dar El Bacha / Riad Laarous edge or Avenue Mohammed V near Cyber Park; returning from Guéliz cafés to Dar El Bacha is effortless.',
        pickupPoint: 'Rue Dar El Bacha entrance / Av. Mohammed V near Cyber Park',
        dropoffPoint: 'Carré Eden / Place 16 Novembre (Guéliz)',
      },
      {
        id: 'mk-mou-gue-bus',
        mode: 'city-bus',
        label: 'Walk to Bab Doukkala / Koutoubia + Marrakech Hafila Bus',
        tag: 'Cheapest Motor',
        price: {
          currency: 'MAD',
          min: 4,
          max: 5,
          unit: 'per-person',
          priceNote:
            '4–5 MAD cash on board (Lines 1, 8, 10, 12, 16; skip Line 19 airport bus which costs 30 MAD).',
        },
        durationMinutes: { min: 20, max: 30 },
        distanceKm: 2.9,
        comfort: 2,
        availability: 'frequent',
        operatorsOrApps: ['Marrakech Hafila (Supratours)'],
        info: 'Walk 7–10 min to Bab Doukkala (Lines 8, 10, 12, 16) or Koutoubia/Arset El Bilk (Line 1) for a cheap ride straight up Avenue Mohammed V to Carré Eden.',
        pickupPoint: 'Bab Doukkala bus stop or Arset El Bilk (Place Foucauld)',
        dropoffPoint: 'Carré Eden / Place 16 Novembre (Guéliz)',
      },
      {
        id: 'mk-mou-gue-walk',
        mode: 'walk',
        label: 'Walk via Dar El Bacha, Bab Doukkala & Av. Mohammed V',
        tag: 'Budget Walk',
        price: {
          currency: 'MAD',
          fixed: 0,
          unit: 'per-person',
          priceNote: 'Free.',
        },
        durationMinutes: { min: 32, max: 40 },
        distanceKm: 2.7,
        comfort: 3,
        availability: 'always',
        info: 'Flat walk from Mouassine out through Dar El Bacha and Bab Doukkala (or Cyber Park / Bab Nkob) up wide, tree-lined Avenue Mohammed V into Guéliz.',
        pickupPoint: 'Mouassine Fountain',
        dropoffPoint: 'Place 16 Novembre / Carré Eden',
      },
    ],
    categoryNotes: {
      stays:
        'Airport/train transfers or visitors heading from Mouassine riads to Guéliz hotels should meet taxis at Rue Dar El Bacha (or Riad Laarous) rather than Koutoubia.',
      eats:
        'Popular evening hop from Mouassine riads to Guéliz bistros and wine bars—take an Uber or inDrive back to Rue Dar El Bacha after dinner.',
      'things-to-do':
        'Links historic Mouassine with Guéliz’s contemporary galleries (MACMA) and Théâtre Royal.',
      shops:
        'Easy 10-min cab ride to Carrefour Market, Zara, and modern Moroccan concept stores around Carré Eden.',
    },
  },

  // 30. Mouassine <-> Hivernage
  {
    id: 'marrakech:mouassine->hivernage',
    cityId: 'marrakech',
    fromNeighborhood: 'Mouassine',
    toNeighborhood: 'Hivernage',
    bidirectional: true,
    estimatedDistanceKm: 2.5,
    summary:
      'About 2.3–2.7 km southwest to Marrakech’s luxury resort, Menara Mall, and nightlife district. Walk 4–7 minutes out of Mouassine to Rue Dar El Bacha or Koutoubia/Cyber Park, then take a 7–11 minute metered petit taxi (15–25 MAD) or ride-app—especially recommended at night.',
    options: [
      {
        id: 'mk-mou-hiv-taxi',
        mode: 'petit-taxi',
        label: 'Walk to Perimeter + Beige Petit Taxi (to Av. Echouhada)',
        recommended: true,
        tag: 'Best Overall',
        price: {
          currency: 'MAD',
          min: 15,
          max: 25,
          unit: 'per-ride',
          meterExpected: true,
          priceNote:
            'Official meter day fare is 12–25 MAD. Drivers parked outside Hivernage hotels/clubs and Dar El Bacha ranks often ask 40–70 MAD flat—walk onto a moving boulevard to hail a metered cab.',
          nightSurchargeNote: '+50% after 20:00 (~22–38 MAD metered; ~50–80 MAD quoted outside clubs).',
        },
        durationMinutes: { min: 12, max: 18 },
        distanceKm: 2.6,
        comfort: 4,
        availability: 'always',
        info: 'Walk 4–7 min south/west to Koutoubia/Cyber Park (or north to Dar El Bacha) and ride 7–10 min directly to Hivernage hotels, Palais des Congrès, or Menara Mall.',
        pickupPoint: 'Rue Dar El Bacha or Avenue Mohammed V (near Cyber Park)',
        dropoffPoint: 'Avenue Echouhada, Palais des Congrès, or Menara Mall',
      },
      {
        id: 'mk-mou-hiv-app',
        mode: 'ride-app',
        label: 'Ride-Hailing App (inDrive / Uber / Roby)',
        tag: 'Best at Night',
        price: {
          currency: 'MAD',
          min: 18,
          max: 48,
          unit: 'per-ride',
          meterExpected: false,
          priceNote:
            'inDrive typically 18–30 MAD cash; Roby ~25–35 MAD; Uber ~30–48 MAD.',
        },
        durationMinutes: { min: 12, max: 20 },
        distanceKm: 2.6,
        comfort: 4,
        availability: 'frequent',
        operatorsOrApps: ['inDrive', 'Uber', 'Roby'],
        info: 'Saves haggling outside Hivernage nightclubs and hotel gates late at night; drops right back at Rue Dar El Bacha or Cyber Park edge.',
        pickupPoint: 'Rue Dar El Bacha / Av. Mohammed V near Cyber Park (or Hivernage hotel drive)',
        dropoffPoint: 'Hivernage venue or Rue Dar El Bacha / Koutoubia perimeter',
      },
      {
        id: 'mk-mou-hiv-bus',
        mode: 'city-bus',
        label: 'Walk to Koutoubia / Bab Doukkala + Marrakech Hafila Bus',
        tag: 'Cheapest Motor',
        price: {
          currency: 'MAD',
          min: 4,
          max: 5,
          unit: 'per-person',
          priceNote: '4–5 MAD cash on Lines 11 or 18 (skip Line 19 airport bus at 30 MAD).',
        },
        durationMinutes: { min: 20, max: 30 },
        distanceKm: 2.7,
        comfort: 2,
        availability: 'daytime-only',
        operatorsOrApps: ['Marrakech Hafila (Supratours)'],
        info: 'Walk 6–8 min south to Arset El Bilk / Koutoubia stop and ride Line 11 or 18 to Hivernage / Menara Mall.',
        pickupPoint: 'Arset El Bilk (Place Foucauld)',
        dropoffPoint: 'Hivernage / Menara Mall stop',
      },
      {
        id: 'mk-mou-hiv-walk',
        mode: 'walk',
        label: 'Walk via Rue Laksour, Koutoubia & Bab Jdid',
        tag: 'Scenic Stroll',
        price: {
          currency: 'MAD',
          fixed: 0,
          unit: 'per-person',
          priceNote: 'Free.',
        },
        durationMinutes: { min: 25, max: 35 },
        distanceKm: 2.4,
        comfort: 4,
        availability: 'always',
        info: 'Pleasant walk south through Rue Laksour past Koutoubia Gardens, La Mamounia, and Bab Jdid onto leafy Avenue Echouhada.',
        pickupPoint: 'Mouassine Fountain',
        dropoffPoint: 'Avenue Echouhada / Menara Mall / Palais des Congrès',
      },
    ],
    categoryNotes: {
      stays:
        'If staying in a Mouassine riad and attending an event/conference in Hivernage, budget 15 min door-to-door via Dar El Bacha or Cyber Park taxi.',
      eats:
        'Very popular evening route for upscale dining and lounges in Hivernage—pre-order Uber or inDrive for the late-night return to Rue Dar El Bacha.',
      'things-to-do':
        'Connects Medina heritage sights with Menara Gardens and luxury hammams/spas in Hivernage.',
      shops:
        'Menara Mall offers indoor brands and supermarket access ~15 min from Mouassine.',
    },
  },

  // 31. Mouassine <-> Majorelle
  {
    id: 'marrakech:mouassine->majorelle',
    cityId: 'marrakech',
    fromNeighborhood: 'Mouassine',
    toNeighborhood: 'Majorelle',
    bidirectional: true,
    estimatedDistanceKm: 2.3,
    summary:
      'Only ~2.2–2.5 km northwest of Mouassine (closer than from Jemaa el-Fna). Walk 3–5 minutes to Rue Dar El Bacha and take a 6–10 minute metered petit taxi (12–22 MAD) or ride-app straight up to Jardin Majorelle & YSL Museum. Walking on foot takes 25–32 minutes past Bab Doukkala; buses 12 and 15 run via Bab Doukkala for 4–5 MAD.',
    options: [
      {
        id: 'mk-mou-maj-taxi',
        mode: 'petit-taxi',
        label: 'Walk to Dar El Bacha + Beige Petit Taxi (to Rue Yves Saint Laurent)',
        recommended: true,
        tag: 'Best Overall',
        price: {
          currency: 'MAD',
          min: 12,
          max: 25,
          unit: 'per-ride',
          meterExpected: true,
          priceNote:
            'Official meter fare from Dar El Bacha / Bab Doukkala is 12–20 MAD. Warning: drivers waiting right outside Jardin Majorelle exit routinely demand 50–80 MAD flat—walk 100 m west onto Boulevard Yacoub El Mansour to flag a moving metered cab.',
          nightSurchargeNote: '+50% after 20:00 (garden closes at 17:30–18:00).',
        },
        durationMinutes: { min: 10, max: 16 },
        distanceKm: 2.4,
        comfort: 4,
        availability: 'always',
        info: 'Fastest way to make strict timed entry slots at Jardin Majorelle: 3–5 min walk from Mouassine to Rue Dar El Bacha, then 6–10 min straight north past Bab Doukkala.',
        pickupPoint: 'Rue Dar El Bacha (or Blvd Yacoub El Mansour near Majorelle in reverse)',
        dropoffPoint: 'Rue Yves Saint Laurent (Jardin Majorelle / YSL Museum)',
        guideSteps: [
          {
            stepNumber: 1,
            title: 'Exit Mouassine to Rue Dar El Bacha',
            description:
              'Walk 3–5 minutes north past Le Jardin Secret to Rue Dar El Bacha and flag a moving cab heading west toward Bab Doukkala.',
            landmarkOrStop: 'Rue Dar El Bacha',
          },
          {
            stepNumber: 2,
            title: 'Request "Jardin Majorelle" on the Meter',
            description:
              'Ask for "Jardin Majorelle, compteur afak". On the return, walk out of Rue Yves Saint Laurent onto Boulevard Yacoub El Mansour to avoid overpriced exit rank taxis.',
            landmarkOrStop: 'Rue Yves Saint Laurent',
          },
        ],
      },
      {
        id: 'mk-mou-maj-app',
        mode: 'ride-app',
        label: 'Ride-Hailing App (inDrive / Roby / Uber)',
        tag: 'Easy Return',
        price: {
          currency: 'MAD',
          min: 16,
          max: 45,
          unit: 'per-ride',
          meterExpected: false,
          priceNote:
            'inDrive ~16–26 MAD cash; Roby ~22–32 MAD; Uber ~28–45 MAD.',
        },
        durationMinutes: { min: 10, max: 18 },
        distanceKm: 2.4,
        comfort: 4,
        availability: 'frequent',
        operatorsOrApps: ['inDrive', 'Roby', 'Uber'],
        info: 'Ideal on the return leg from Jardin Majorelle / YSL Museum to Rue Dar El Bacha when museum-gate taxis refuse meters.',
        pickupPoint: 'Rue Dar El Bacha entrance (or Rue Yves Saint Laurent corner going back)',
        dropoffPoint: 'Jardin Majorelle / YSL Museum (or Rue Dar El Bacha)',
      },
      {
        id: 'mk-mou-maj-walk',
        mode: 'walk',
        label: 'Walk via Dar El Bacha & Bab Doukkala',
        tag: 'Nice Morning Walk',
        price: {
          currency: 'MAD',
          fixed: 0,
          unit: 'per-person',
          priceNote: 'Free.',
        },
        durationMinutes: { min: 25, max: 32 },
        distanceKm: 2.3,
        comfort: 4,
        availability: 'always',
        info: 'Very manageable 25–30 min flat walk from northern Mouassine: out through Rue Dar El Bacha and Bab Doukkala, then straight north up Boulevard Yacoub El Mansour.',
        pickupPoint: 'Mouassine Fountain / Le Jardin Secret',
        dropoffPoint: 'Rue Yves Saint Laurent (Jardin Majorelle)',
      },
      {
        id: 'mk-mou-maj-bus',
        mode: 'city-bus',
        label: 'Walk to Bab Doukkala + Marrakech Hafila Bus (Line 12 or 15)',
        tag: 'Cheapest Motor',
        price: {
          currency: 'MAD',
          min: 4,
          max: 5,
          unit: 'per-person',
          priceNote: '4–5 MAD cash paid on board.',
        },
        durationMinutes: { min: 20, max: 30 },
        distanceKm: 2.5,
        comfort: 2,
        availability: 'daytime-only',
        operatorsOrApps: ['Marrakech Hafila (Supratours)'],
        info: 'Walk 8–10 min northwest to Bab Doukkala stop and catch Line 12 or 15 north to Ben Tbib stop (~5 min walk to Jardin Majorelle).',
        pickupPoint: 'Place Bab Doukkala bus stop',
        dropoffPoint: 'Ben Tbib stop (5-min walk to Jardin Majorelle)',
      },
    ],
    advices: [
      {
        id: 'mk-mou-maj-online-tix',
        type: 'warning',
        title: 'Online Timed Tickets Only (No Ticket Booth at Gate)',
        message:
          'Jardin Majorelle tickets (~170 MAD garden; ~330 MAD combo with Berber & YSL museums) must be pre-purchased online at tickets.jardinmajorelle.com for a specific entry hour. Leave Mouassine 25 min before your slot (YSL Museum is closed Wednesdays).',
      },
    ],
    categoryNotes: {
      stays:
        'Mouassine is one of the best Medina bases for visiting Majorelle—only ~10–15 min away via Dar El Bacha.',
      eats:
        'Start with breakfast in Dar El Bacha/Mouassine, visit Majorelle at 08:00, and grab coffee on Rue Yves Saint Laurent.',
      'things-to-do':
        'Easily combine Jardin Majorelle, Berber Museum, and YSL Museum in the morning, returning to Le Jardin Secret in Mouassine after lunch.',
      shops:
        'Boutiques along Rue Dar El Bacha and 33 Rue Majorelle complement each other neatly along this corridor.',
    },
  },
];

import type { NeighborhoodRoute } from '../schema';

export const RESEARCHED_NEIGHBORHOOD_ROUTES: NeighborhoodRoute[] = [
  // 32. Mouassine <-> Palmeraie
  {
    id: 'marrakech:mouassine->palmeraie',
    cityId: 'marrakech',
    fromNeighborhood: 'Mouassine',
    toNeighborhood: 'Palmeraie',
    bidirectional: true,
    estimatedDistanceKm: 11.0,
    summary:
      'About 10–14 km northeast from Mouassine’s perimeter to the Palmeraie oasis. Walk 3–6 minutes out of pedestrian Mouassine to Rue Dar El Bacha (or Bab Doukkala), then take an agreed-fare petit taxi (50–100 MAD), ride-app, grand taxi, or resort/activity shuttle (20–35 min total). Always pre-plan your return pickup from deep inside the palm grove.',
    options: [
      {
        id: 'mk-mou-pal-taxi',
        mode: 'petit-taxi',
        label: 'Walk to Dar El Bacha / Bab Doukkala + Beige Petit Taxi',
        recommended: true,
        tag: 'Best Overall',
        price: {
          currency: 'MAD',
          min: 50,
          max: 100,
          unit: 'per-ride',
          meterExpected: false,
          priceNote:
            'Meters are rarely used out to Palmeraie (and petit taxis often refuse outer resorts beyond city limits). Closer Circuit de la Palmeraie spots agree at 50–80 MAD day; deeper resorts run 80–120 MAD.',
          nightSurchargeNote: '+50% after 20:00 (~80–150 MAD street reality).',
        },
        durationMinutes: { min: 22, max: 35 },
        distanceKm: 11.2,
        comfort: 4,
        availability: 'always',
        info: 'Walk 3–5 min to Rue Dar El Bacha (or 8–10 min to Bab Doukkala) and agree on a flat price to your exact Palmeraie resort or camel/quad base.',
        pickupPoint: 'Rue Dar El Bacha or Place Bab Doukkala (or resort gate in reverse)',
        dropoffPoint: 'Circuit de la Palmeraie / Route de Fès resort gate',
        guideSteps: [
          {
            stepNumber: 1,
            title: 'Walk to Rue Dar El Bacha & Show GPS Pin',
            description:
              'Exit northern Mouassine to Rue Dar El Bacha and show the driver your exact Palmeraie resort or camp on Google Maps before getting in.',
            landmarkOrStop: 'Rue Dar El Bacha',
          },
          {
            stepNumber: 2,
            title: 'Lock Flat Total Fare Before Rolling',
            description:
              'Agree on 50–100 MAD depending on depth into the Palmeraie, and ask your resort or camp host to call your return taxi.',
            landmarkOrStop: 'Circuit de la Palmeraie',
          },
        ],
      },
      {
        id: 'mk-mou-pal-app',
        mode: 'ride-app',
        label: 'Ride-Hailing App (inDrive / Uber / Roby)',
        tag: 'No Haggling',
        price: {
          currency: 'MAD',
          min: 50,
          max: 130,
          unit: 'per-ride',
          meterExpected: false,
          priceNote:
            'inDrive typically 45–80 MAD cash; Roby ~60–95 MAD; Uber (licensed VTC) typically 75–130 MAD.',
        },
        durationMinutes: { min: 22, max: 35 },
        distanceKm: 11.5,
        comfort: 4,
        availability: 'frequent',
        operatorsOrApps: ['inDrive', 'Uber', 'Roby'],
        info: 'Easy outbound pickup from Rue Dar El Bacha or Avenue Mohammed V; allow extra wait time (15–30 min) for a return car from remote Palmeraie camps.',
        pickupPoint: 'Rue Dar El Bacha / Riad Laarous edge or Av. Mohammed V',
        dropoffPoint: 'Palmeraie resort / activity base',
      },
      {
        id: 'mk-mou-pal-shuttle',
        mode: 'shuttle',
        label: 'Resort or Activity Tour Shuttle (from Bab Doukkala / Dar El Bacha)',
        tag: 'Best Round-Trip',
        price: {
          currency: 'MAD',
          min: 0,
          max: 100,
          unit: 'per-person',
          priceNote:
            'Quad, buggy, and camel operators typically include free pickup from Dar El Bacha, Bab Doukkala, or Koutoubia; Palmeraie resorts offer free or ~50 MAD scheduled guest shuttles.',
        },
        durationMinutes: { min: 25, max: 40 },
        distanceKm: 11.5,
        comfort: 4,
        availability: 'scheduled',
        info: 'Hassle-free round-trip without worrying about return pickups from the palm grove.',
        pickupPoint: 'Rue Dar El Bacha, Bab Doukkala, or Koutoubia',
        dropoffPoint: 'Palmeraie resort or quad/camel camp',
      },
      {
        id: 'mk-mou-pal-grand',
        mode: 'grand-taxi',
        label: 'Private Grand Taxi / Van Transfer',
        tag: 'Groups 4–6 / Luggage',
        price: {
          currency: 'MAD',
          min: 100,
          max: 180,
          unit: 'per-car',
          priceNote:
            'Negotiated per car (up to 6 passengers) for deeper resorts or luggage/golf bags; 100–150 MAD day, 140–200 MAD night.',
        },
        durationMinutes: { min: 22, max: 35 },
        distanceKm: 11.5,
        comfort: 4,
        availability: 'always',
        info: 'Ideal for groups of 4–6 or travelers transferring with suitcases between a Mouassine riad and an outer Palmeraie resort.',
        pickupPoint: 'Place Bab Doukkala or Rue Dar El Bacha',
        dropoffPoint: 'Any Palmeraie resort or villa',
      },
      {
        id: 'mk-mou-pal-bus',
        mode: 'city-bus',
        label: 'Walk to Bab Doukkala + Marrakech Hafila Bus (Line 18)',
        tag: 'Cheapest',
        price: {
          currency: 'MAD',
          min: 4,
          max: 5,
          unit: 'per-person',
          priceNote:
            '4–5 MAD cash on board (Hop-On Hop-Off Palmeraie tourist bus is discontinued).',
        },
        durationMinutes: { min: 40, max: 60 },
        distanceKm: 11.0,
        comfort: 2,
        availability: 'daytime-only',
        operatorsOrApps: ['Marrakech Hafila (Supratours)'],
        info: 'Walk 8–10 min to Bab Doukkala and take Line 18 to the Palmeraie perimeter, leaving a 15–35 min walk along dusty roads to most resorts.',
        pickupPoint: 'Place Bab Doukkala bus stop',
        dropoffPoint: 'Palmeraie edge stop',
      },
    ],
    categoryNotes: {
      stays:
        'When transferring from a Mouassine riad to a Palmeraie resort with bags, book a pre-arranged driver or grand taxi from Dar El Bacha / Bab Doukkala plus a 20–30 MAD handcart porter inside Mouassine.',
      eats:
        'Confirm return transport with the restaurant host before heading to Palmeraie resort dinners.',
      'things-to-do':
        'Give your quad or camel operator "Rue Dar El Bacha" or "Bab Doukkala" as your closest Medina pickup point.',
      shops:
        'Shop in Mouassine before heading out; Palmeraie has minimal retail.',
    },
  },

  // 33. Mouassine <-> Semlalia
  {
    id: 'marrakech:mouassine->semlalia',
    cityId: 'marrakech',
    fromNeighborhood: 'Mouassine',
    toNeighborhood: 'Semlalia',
    bidirectional: true,
    estimatedDistanceKm: 3.6,
    summary:
      'About 3.4–4.0 km northwest from Mouassine to Semlalia (just behind Guéliz). Walk 3–5 minutes to Rue Dar El Bacha or Bab Doukkala and take a 10–14 minute metered petit taxi (15–28 MAD) or ride-app. Marrakech Hafila Bus 15 from Bab Doukkala reaches Place Semlalia for 4–5 MAD.',
    options: [
      {
        id: 'mk-mou-sem-taxi',
        mode: 'petit-taxi',
        label: 'Walk to Dar El Bacha / Bab Doukkala + Beige Petit Taxi',
        recommended: true,
        tag: 'Best Overall',
        price: {
          currency: 'MAD',
          min: 15,
          max: 28,
          unit: 'per-ride',
          meterExpected: true,
          priceNote:
            'Official meter day fare is 15–25 MAD. Stationary drivers at Dar El Bacha or Bab Doukkala ranks often ask 40–60 MAD flat—walk 50 m past the rank to flag moving traffic on the meter.',
          nightSurchargeNote: '+50% after 20:00 (~22–40 MAD metered).',
        },
        durationMinutes: { min: 13, max: 20 },
        distanceKm: 3.6,
        comfort: 4,
        availability: 'always',
        info: 'Fast ride northwest past Bab Doukkala and Majorelle/Guéliz straight to Faculté des Sciences Semlalia or Semlalia Market.',
        pickupPoint: 'Rue Dar El Bacha or Place Bab Doukkala',
        dropoffPoint: 'Faculté de Semlalia, Place Semlalia, or Semlalia hotel',
      },
      {
        id: 'mk-mou-sem-app',
        mode: 'ride-app',
        label: 'Ride-Hailing App (inDrive / Roby / Uber)',
        tag: 'No Haggling',
        price: {
          currency: 'MAD',
          min: 18,
          max: 50,
          unit: 'per-ride',
          meterExpected: false,
          priceNote:
            'inDrive ~18–30 MAD cash; Roby ~25–36 MAD; Uber ~32–50 MAD.',
        },
        durationMinutes: { min: 13, max: 22 },
        distanceKm: 3.6,
        comfort: 4,
        availability: 'frequent',
        operatorsOrApps: ['inDrive', 'Roby', 'Uber'],
        info: 'Pin pickup at Rue Dar El Bacha or Place Bab Doukkala for smooth door-to-door service.',
        pickupPoint: 'Rue Dar El Bacha / Place Bab Doukkala',
        dropoffPoint: 'Semlalia address / Rue Dar El Bacha',
      },
      {
        id: 'mk-mou-sem-bus',
        mode: 'city-bus',
        label: 'Walk to Bab Doukkala + Marrakech Hafila Bus (Line 15)',
        tag: 'Cheapest',
        price: {
          currency: 'MAD',
          min: 4,
          max: 5,
          unit: 'per-person',
          priceNote: '4–5 MAD paid in cash/coins on board.',
        },
        durationMinutes: { min: 22, max: 32 },
        distanceKm: 3.8,
        comfort: 2,
        availability: 'daytime-only',
        operatorsOrApps: ['Marrakech Hafila (Supratours)'],
        info: 'Walk 8–10 min northwest to Bab Doukkala and catch Bus 15 directly past Majorelle to Place Semlalia / Rouidate (or walk south to Koutoubia for Line 1 to Café Amine).',
        pickupPoint: 'Place Bab Doukkala bus stop',
        dropoffPoint: 'Place Semlalia / Rouidate stop',
      },
    ],
    categoryNotes: {
      stays:
        'Easy 15-min link via Dar El Bacha if meeting friends staying in Semlalia apartments or Route de Casablanca hotels.',
      eats:
        'Casual neighborhood bakeries and cafés around Semlalia; return to Dar El Bacha/Mouassine for atmospheric evening dining.',
      'things-to-do':
        'Easily combined with Jardin Majorelle along the same northwest corridor.',
      shops:
        'Semlalia local market and nearby Carré Eden Mall.',
    },
  },

  // 34. Mouassine <-> Victor Hugo
  {
    id: 'marrakech:mouassine->victor-hugo',
    cityId: 'marrakech',
    fromNeighborhood: 'Mouassine',
    toNeighborhood: 'Victor Hugo',
    bidirectional: true,
    estimatedDistanceKm: 3.8,
    summary:
      'About 3.6–4.0 km northwest from Mouassine to the Victor Hugo / Route de Targa quarter. Walk 3–5 minutes to Rue Dar El Bacha (or 8–10 minutes to Bab Doukkala), then take a 10–14 minute metered petit taxi (18–30 MAD) or ride-app. Marrakech Hafila Bus 16 from Bab Doukkala goes straight to Lycée Victor Hugo for 4–5 MAD.',
    options: [
      {
        id: 'mk-mou-vh-taxi',
        mode: 'petit-taxi',
        label: 'Walk to Dar El Bacha / Bab Doukkala + Beige Petit Taxi',
        recommended: true,
        tag: 'Best Overall',
        price: {
          currency: 'MAD',
          min: 18,
          max: 30,
          unit: 'per-ride',
          meterExpected: true,
          priceNote:
            'Official meter day fare is 18–28 MAD from Dar El Bacha / Bab Doukkala. Walk past parked rank drivers to flag moving traffic and confirm "Compteur, afak".',
          nightSurchargeNote: '+50% after 20:00 (~27–45 MAD metered).',
        },
        durationMinutes: { min: 13, max: 20 },
        distanceKm: 3.8,
        comfort: 4,
        availability: 'always',
        info: 'Straight ride past Bab Doukkala, Guéliz, and Place Abdelmoumen onto Route de Targa directly to Lycée Victor Hugo or Petit Marché.',
        pickupPoint: 'Rue Dar El Bacha or Place Bab Doukkala',
        dropoffPoint: 'Lycée Victor Hugo / Petit Marché / Route de Targa',
      },
      {
        id: 'mk-mou-vh-app',
        mode: 'ride-app',
        label: 'Ride-Hailing App (inDrive / Roby / Uber)',
        tag: 'No Haggling',
        price: {
          currency: 'MAD',
          min: 20,
          max: 52,
          unit: 'per-ride',
          meterExpected: false,
          priceNote:
            'inDrive ~20–32 MAD cash; Roby ~26–38 MAD; Uber ~32–52 MAD.',
        },
        durationMinutes: { min: 14, max: 22 },
        distanceKm: 3.8,
        comfort: 4,
        availability: 'frequent',
        operatorsOrApps: ['inDrive', 'Roby', 'Uber'],
        info: 'Convenient door-to-perimeter ride, especially for late evening pickups from quiet Victor Hugo residences back to Rue Dar El Bacha.',
        pickupPoint: 'Rue Dar El Bacha / Place Bab Doukkala (or Victor Hugo gate)',
        dropoffPoint: 'Victor Hugo residence / Rue Dar El Bacha',
      },
      {
        id: 'mk-mou-vh-bus',
        mode: 'city-bus',
        label: 'Walk to Bab Doukkala + Marrakech Hafila Bus (Line 16)',
        tag: 'Cheapest',
        price: {
          currency: 'MAD',
          min: 4,
          max: 5,
          unit: 'per-person',
          priceNote: '4–5 MAD paid in cash/coins on board.',
        },
        durationMinutes: { min: 22, max: 32 },
        distanceKm: 4.0,
        comfort: 2,
        availability: 'frequent',
        operatorsOrApps: ['Marrakech Hafila (Supratours)'],
        info: 'Walk 8–10 min to Bab Doukkala stop and catch Bus 16 (every ~15 min) directly past Carré Eden and Petit Marché to Lycée Victor Hugo.',
        pickupPoint: 'Place Bab Doukkala bus stop',
        dropoffPoint: 'Lycée Victor Hugo / Petit Marché stop',
      },
    ],
    categoryNotes: {
      stays:
        'Connects calm residential Victor Hugo apartments with central Mouassine in ~15 min total.',
      eats:
        'Grab morning pastries around Petit Marché or dine in Mouassine rooftops ~15 min away.',
      'things-to-do':
        'Mostly residential around Victor Hugo—head to Mouassine and Dar El Bacha for museums and souks.',
      shops:
        'Neighborhood groceries and Petit Marché daily market; boutiques lie back in Mouassine and Guéliz.',
    },
  },

  // 35. Mouassine <-> Targa
  {
    id: 'marrakech:mouassine->targa',
    cityId: 'marrakech',
    fromNeighborhood: 'Mouassine',
    toNeighborhood: 'Targa',
    bidirectional: true,
    estimatedDistanceKm: 7.8,
    summary:
      'About 7–9.5 km northwest from Mouassine to the suburban villa and resort belt of Targa. Walk 3–5 minutes to Rue Dar El Bacha (or 8–10 minutes to Bab Doukkala), then take a metered petit taxi (32–50 MAD to Entrée/Carrefour Targa, 55–80 MAD to outer resorts) or ride-app. Marrakech Hafila Bus 16 from Bab Doukkala costs 4–5 MAD.',
    options: [
      {
        id: 'mk-mou-tar-taxi',
        mode: 'petit-taxi',
        label: 'Walk to Dar El Bacha / Bab Doukkala + Beige Petit Taxi',
        recommended: true,
        tag: 'Best Overall',
        price: {
          currency: 'MAD',
          min: 32,
          max: 75,
          unit: 'per-ride',
          meterExpected: true,
          priceNote:
            'Metered day fare to Entrée / Carrefour Targa (~7 km) is 32–50 MAD; outer Targa resorts (~9–10 km) run 55–80 MAD (drivers often agree a flat 60–85 MAD). Hail moving traffic rather than rank taxis.',
          nightSurchargeNote: '+50% after 20:00 (~50–105 MAD street reality).',
        },
        durationMinutes: { min: 20, max: 30 },
        distanceKm: 7.8,
        comfort: 4,
        availability: 'always',
        info: 'Direct northwest route via Bab Doukkala, Guéliz, and Route de Targa.',
        pickupPoint: 'Rue Dar El Bacha or Place Bab Doukkala',
        dropoffPoint: 'Entrée Targa, Carrefour Targa, or outer Targa resort',
      },
      {
        id: 'mk-mou-tar-app',
        mode: 'ride-app',
        label: 'Ride-Hailing App (inDrive / Uber / Roby)',
        tag: 'Best Return Pickup',
        price: {
          currency: 'MAD',
          min: 35,
          max: 85,
          unit: 'per-ride',
          meterExpected: false,
          priceNote:
            'inDrive ~35–58 MAD cash; Roby ~44–65 MAD; Uber ~55–85 MAD.',
        },
        durationMinutes: { min: 20, max: 30 },
        distanceKm: 8.0,
        comfort: 4,
        availability: 'frequent',
        operatorsOrApps: ['inDrive', 'Uber', 'Roby'],
        info: 'Recommended for pickups inside quiet Targa villa streets where cruising petit taxis are uncommon.',
        pickupPoint: 'Rue Dar El Bacha / Place Bab Doukkala (or Targa villa/resort gate)',
        dropoffPoint: 'Targa address / Rue Dar El Bacha',
      },
      {
        id: 'mk-mou-tar-shuttle',
        mode: 'shuttle',
        label: 'Resort Guest Shuttle (to Bab Doukkala / Koutoubia)',
        tag: 'Resort Guests',
        price: {
          currency: 'MAD',
          min: 0,
          max: 50,
          unit: 'per-person',
          priceNote:
            'Outer Targa aqua-park resorts often run complimentary or ~50 MAD scheduled shuttles to Koutoubia / Medina gates.',
        },
        durationMinutes: { min: 25, max: 38 },
        distanceKm: 9.0,
        comfort: 4,
        availability: 'scheduled',
        info: 'Drops at Koutoubia / Bab Doukkala edge, followed by an 8–10 min walk into Mouassine.',
        pickupPoint: 'Bab Doukkala / Koutoubia shuttle point (or resort lobby)',
        dropoffPoint: 'Outer Targa resort',
      },
      {
        id: 'mk-mou-tar-bus',
        mode: 'city-bus',
        label: 'Walk to Bab Doukkala + Marrakech Hafila Bus (Line 16)',
        tag: 'Cheapest',
        price: {
          currency: 'MAD',
          min: 4,
          max: 5,
          unit: 'per-person',
          priceNote: '4–5 MAD cash paid on board.',
        },
        durationMinutes: { min: 30, max: 45 },
        distanceKm: 7.8,
        comfort: 2,
        availability: 'frequent',
        operatorsOrApps: ['Marrakech Hafila (Supratours)'],
        info: 'Walk 8–10 min to Bab Doukkala stop and catch Bus 16 straight down Route de Targa to Entrée Targa and Warda Targa.',
        pickupPoint: 'Place Bab Doukkala bus stop',
        dropoffPoint: 'Entrée Targa / Warda Targa stop',
      },
    ],
    categoryNotes: {
      stays:
        'If staying in Targa resorts/villas and visiting Mouassine for the day, take your hotel shuttle or Uber to Rue Dar El Bacha.',
      eats:
        'Dine around Mouassine and Dar El Bacha, then order Uber/inDrive from Rue Dar El Bacha back to Targa.',
      'things-to-do':
        'Links suburban Targa with Mouassine’s central souks and gardens in ~25 min.',
      shops:
        'Carrefour Targa handles groceries; browse Mouassine and Dar El Bacha for Moroccan crafts.',
    },
  },

  // 36. Mouassine <-> Sidi Youssef Ben Ali
  {
    id: 'marrakech:mouassine->sidi-youssef-ben-ali',
    cityId: 'marrakech',
    fromNeighborhood: 'Mouassine',
    toNeighborhood: 'Sidi Youssef Ben Ali',
    bidirectional: true,
    estimatedDistanceKm: 4.4,
    summary:
      'About 4.2–4.8 km from central Mouassine to Sidi Youssef Ben Ali (SYBA) southeast of Bab Aghmat. Walk 3–6 minutes to Rue Dar El Bacha or Koutoubia/Av. Mohammed V and take a 12–16 minute metered petit taxi (18–32 MAD) or ride-app. From Bab Doukkala, Marrakech Hafila Bus 6 runs directly to SYBA Market for 4–5 MAD.',
    options: [
      {
        id: 'mk-mou-syba-taxi',
        mode: 'petit-taxi',
        label: 'Walk to Perimeter + Beige Petit Taxi (via Bab Aghmat)',
        recommended: true,
        tag: 'Best Overall',
        price: {
          currency: 'MAD',
          min: 18,
          max: 32,
          unit: 'per-ride',
          meterExpected: true,
          priceNote:
            'Official meter day fare is 18–30 MAD. Walk past parked Koutoubia/Dar El Bacha ranks to hail a moving cab on the meter rather than paying 45–65 MAD flat quotes.',
          nightSurchargeNote: '+50% after 20:00 (~27–48 MAD metered).',
        },
        durationMinutes: { min: 15, max: 22 },
        distanceKm: 4.5,
        comfort: 4,
        availability: 'always',
        info: 'Walk 4–7 min to Rue Dar El Bacha or Koutoubia/Cyber Park, then drive around the Medina perimeter via Bab Aghmat into SYBA.',
        pickupPoint: 'Rue Dar El Bacha or Avenue Mohammed V (near Cyber Park)',
        dropoffPoint: 'SYBA Market, Lamsallah, or street address',
        advices: [
          {
            id: 'mk-mou-syba-night',
            type: 'safety',
            title: 'Stick to Taxis or Ride-Apps After Dark',
            message:
              'Avoid walking across unfamiliar SYBA alleys at night; take a metered petit taxi or ride-app directly between main avenues and Rue Dar El Bacha.',
          },
        ],
      },
      {
        id: 'mk-mou-syba-app',
        mode: 'ride-app',
        label: 'Ride-Hailing App (inDrive / Roby / Uber)',
        tag: 'No Haggling',
        price: {
          currency: 'MAD',
          min: 20,
          max: 50,
          unit: 'per-ride',
          meterExpected: false,
          priceNote:
            'inDrive ~20–32 MAD cash; Roby ~26–38 MAD; Uber ~32–50 MAD.',
        },
        durationMinutes: { min: 15, max: 24 },
        distanceKm: 4.5,
        comfort: 4,
        availability: 'frequent',
        operatorsOrApps: ['inDrive', 'Roby', 'Uber'],
        info: 'Smooth upfront pricing between Rue Dar El Bacha / Cyber Park and SYBA main streets.',
        pickupPoint: 'Rue Dar El Bacha / Av. Mohammed V near Cyber Park',
        dropoffPoint: 'SYBA address / Rue Dar El Bacha',
      },
      {
        id: 'mk-mou-syba-bus',
        mode: 'city-bus',
        label: 'Walk to Bab Doukkala + Marrakech Hafila Bus (Line 6)',
        tag: 'Cheapest',
        price: {
          currency: 'MAD',
          min: 4,
          max: 5,
          unit: 'per-person',
          priceNote: '4–5 MAD paid in cash/coins on board.',
        },
        durationMinutes: { min: 30, max: 42 },
        distanceKm: 5.0,
        comfort: 2,
        availability: 'daytime-only',
        operatorsOrApps: ['Marrakech Hafila (Supratours)'],
        info: 'Walk 8–10 min to Bab Doukkala and board Line 6, which runs directly around the Medina to Bab Ghmat and SYBA Market (~25 min ride).',
        pickupPoint: 'Place Bab Doukkala bus stop',
        dropoffPoint: 'SYBA Market / Bab Ghmat',
      },
    ],
    categoryNotes: {
      stays:
        'Budget SYBA guests visiting Mouassine can take Line 6 bus to Bab Doukkala or a 15-min metered taxi to Rue Dar El Bacha.',
      eats:
        'Contrast local SYBA grill markets by day with Mouassine rooftops in the evening.',
      'things-to-do':
        'Head from SYBA into Mouassine for souks, museums, and Le Jardin Secret.',
      shops:
        'Local household goods in SYBA vs artisan boutiques in Mouassine.',
    },
  },

  // 37. Mouassine <-> Bab Aylen
  {
    id: 'marrakech:mouassine->bab-aylen',
    cityId: 'marrakech',
    fromNeighborhood: 'Mouassine',
    toNeighborhood: 'Bab Aylen',
    bidirectional: true,
    estimatedDistanceKm: 1.5,
    summary:
      'About 1.4–1.6 km west-to-east across the Medina. Walking takes 16–22 minutes straight through Place Ben Youssef and Place Ben Saleh to Triq Bab Aylan—faster than circling the outer walls by car during the day. At night or with luggage, walk 3–5 minutes to Rue Dar El Bacha and take a taxi around the northern ramparts to Bab Aylan Gate.',
    options: [
      {
        id: 'mk-mou-ba-walk',
        mode: 'walk',
        label: 'Walk East via Place Ben Youssef & Place Ben Saleh',
        recommended: true,
        tag: 'Best Overall (Day)',
        price: {
          currency: 'MAD',
          fixed: 0,
          unit: 'per-person',
          priceNote: 'Free and faster than driving the outer perimeter.',
        },
        durationMinutes: { min: 16, max: 22 },
        distanceKm: 1.5,
        comfort: 4,
        availability: 'always',
        info: 'Direct cross-Medina walk passing Le Jardin Secret, Place Ben Youssef, and Place Ben Saleh straight onto Triq Bab Aylan. Great by day with offline GPS; take a taxi late after 21:30 when eastern alleys quiet down.',
        pickupPoint: 'Mouassine Fountain / Le Jardin Secret',
        dropoffPoint: 'Place Ben Saleh / Bab Aylan Gate',
        guideSteps: [
          {
            stepNumber: 1,
            title: 'Walk East Past Ben Youssef to Place Ben Saleh',
            description:
              'Head east from Le Jardin Secret past Ben Youssef Madrasa and continue east to Place Ben Saleh.',
            landmarkOrStop: 'Place Ben Youssef / Place Ben Saleh',
          },
          {
            stepNumber: 2,
            title: 'Follow Triq Bab Aylan to the Gate',
            description:
              'Continue east straight down Triq Bab Aylan (the main wide eastern lane) to Bab Aylan Gate.',
            landmarkOrStop: 'Triq Bab Aylan / Bab Aylan Gate',
          },
        ],
        advices: [
          {
            id: 'mk-mou-ba-night-walk',
            type: 'night',
            title: 'Use a Taxi After 21:30',
            message:
              'Eastern lanes around Ben Saleh and Bab Aylan empty quickly at night. Take a short perimeter petit taxi between Rue Dar El Bacha and Bab Aylan Gate after dark.',
          },
        ],
      },
      {
        id: 'mk-mou-ba-taxi',
        mode: 'petit-taxi',
        label: 'Walk to Dar El Bacha + Beige Petit Taxi (to Bab Aylan Gate)',
        tag: 'With Luggage / Night',
        price: {
          currency: 'MAD',
          min: 12,
          max: 28,
          unit: 'per-ride',
          meterExpected: true,
          priceNote:
            'Official meter fare is ~10–18 MAD via Bab Taghzout and Bab Debbagh; parked rank drivers often ask 30–45 MAD flat. Flag moving traffic and ask for the meter.',
          nightSurchargeNote: '+50% after 20:00 (~18–40 MAD street reality).',
        },
        durationMinutes: { min: 11, max: 18 },
        distanceKm: 2.9,
        comfort: 4,
        availability: 'always',
        info: 'Loops outside the northern and eastern ramparts via Bab Taghzout and Bab Debbagh, dropping right at Bab Aylan Gate or the inner drivable end of Triq Bab Aylan.',
        pickupPoint: 'Rue Dar El Bacha or Place Riad Laarous',
        dropoffPoint: 'Bab Aylan Gate / Triq Bab Aylan',
      },
      {
        id: 'mk-mou-ba-app',
        mode: 'ride-app',
        label: 'Ride-Hailing App (inDrive / Roby / Uber)',
        tag: 'No Haggling',
        price: {
          currency: 'MAD',
          min: 15,
          max: 42,
          unit: 'per-ride',
          meterExpected: false,
          priceNote:
            'inDrive ~15–25 MAD cash; Roby ~22–32 MAD; Uber ~28–42 MAD.',
        },
        durationMinutes: { min: 12, max: 18 },
        distanceKm: 2.9,
        comfort: 4,
        availability: 'frequent',
        operatorsOrApps: ['inDrive', 'Roby', 'Uber'],
        info: 'Clean evening transfer between Rue Dar El Bacha and Bab Aylan Gate.',
        pickupPoint: 'Rue Dar El Bacha / Place Riad Laarous',
        dropoffPoint: 'Bab Aylan Gate / Triq Bab Aylan',
      },
      {
        id: 'mk-mou-ba-bus',
        mode: 'city-bus',
        label: 'Walk to Bab Doukkala + Marrakech Hafila Bus (Line 32)',
        tag: 'Cheapest Motor',
        price: {
          currency: 'MAD',
          min: 4,
          max: 5,
          unit: 'per-person',
          priceNote: '4–5 MAD paid in cash/coins on board.',
        },
        durationMinutes: { min: 22, max: 32 },
        distanceKm: 3.1,
        comfort: 2,
        availability: 'daytime-only',
        operatorsOrApps: ['Marrakech Hafila (Supratours)'],
        info: 'Walk 8–10 min to Bab Doukkala and take Line 32 around the northern/eastern walls directly to Bab Aylan.',
        pickupPoint: 'Place Bab Doukkala bus stop',
        dropoffPoint: 'Bab Aylan outer rampart stop',
      },
    ],
    categoryNotes: {
      stays:
        'Switching between a Bab Aylan riad and a Mouassine riad with suitcases is easiest by taxi from Bab Aylan Gate to Rue Dar El Bacha (plus 20–30 MAD porter in Mouassine).',
      eats:
        'Walk east to Bab Aylan by day for traditional local eats; use a taxi back after dinner in Mouassine.',
      'things-to-do':
        'Passes right by Ben Youssef Madrasa and Marrakech Museum, with Bab Debbagh tanneries just north of Bab Aylan.',
      shops:
        'Local artisan lanes and metal/wood workshops along the Ben Saleh–Bab Aylan corridor.',
    },
  },

  // 38. Mouassine <-> Daoudiate
  {
    id: 'marrakech:mouassine->daoudiate',
    cityId: 'marrakech',
    fromNeighborhood: 'Mouassine',
    toNeighborhood: 'Daoudiate',
    bidirectional: true,
    estimatedDistanceKm: 3.8,
    summary:
      'About 3.5–4.2 km north from Mouassine to Daoudiate along Avenue Allal El Fassi. Walk 3–5 minutes to Rue Dar El Bacha (or 5–7 minutes to Place Riad Laarous), then take a fast 9–14 minute metered petit taxi (16–28 MAD) or ride-app straight north past Bab Taghzout. Buses from Bab Doukkala cost 4–5 MAD.',
    options: [
      {
        id: 'mk-mou-dao-taxi',
        mode: 'petit-taxi',
        label: 'Walk to Dar El Bacha / Riad Laarous + Beige Petit Taxi',
        recommended: true,
        tag: 'Best Overall',
        price: {
          currency: 'MAD',
          min: 16,
          max: 28,
          unit: 'per-ride',
          meterExpected: true,
          priceNote:
            'Official meter day fare is 16–26 MAD from Rue Dar El Bacha / Riad Laarous. Avoid parked drivers asking 40–60 MAD flat—hail moving traffic and ask for the meter.',
          nightSurchargeNote: '+50% after 20:00 (~24–42 MAD metered).',
        },
        durationMinutes: { min: 12, max: 18 },
        distanceKm: 3.8,
        comfort: 4,
        availability: 'always',
        info: 'Quick northern link via Bab Taghzout and Avenue Allal El Fassi straight to Municipal Swimming Pool, Takadoum, Wilaya, or Daoudiate Unités 1–5.',
        pickupPoint: 'Rue Dar El Bacha or Place Riad Laarous',
        dropoffPoint: 'Daoudiate (Piscine Municipale, Takadoum, or Wilaya)',
      },
      {
        id: 'mk-mou-dao-app',
        mode: 'ride-app',
        label: 'Ride-Hailing App (inDrive / Roby / Uber)',
        tag: 'No Haggling',
        price: {
          currency: 'MAD',
          min: 18,
          max: 50,
          unit: 'per-ride',
          meterExpected: false,
          priceNote:
            'inDrive ~18–30 MAD cash; Roby ~25–36 MAD; Uber ~32–50 MAD.',
        },
        durationMinutes: { min: 12, max: 20 },
        distanceKm: 3.8,
        comfort: 4,
        availability: 'frequent',
        operatorsOrApps: ['inDrive', 'Roby', 'Uber'],
        info: 'Pin exact apartment blocks in Daoudiate’s Unités 1–5 and drop/pick up at Rue Dar El Bacha or Place Riad Laarous.',
        pickupPoint: 'Rue Dar El Bacha / Place Riad Laarous',
        dropoffPoint: 'Daoudiate address / Rue Dar El Bacha',
      },
      {
        id: 'mk-mou-dao-bus',
        mode: 'city-bus',
        label: 'Walk to Bab Doukkala / Koutoubia + Marrakech Hafila Bus',
        tag: 'Cheapest',
        price: {
          currency: 'MAD',
          min: 4,
          max: 5,
          unit: 'per-person',
          priceNote: '4–5 MAD paid in cash/coins on board.',
        },
        durationMinutes: { min: 22, max: 32 },
        distanceKm: 4.1,
        comfort: 2,
        availability: 'frequent',
        operatorsOrApps: ['Marrakech Hafila (Supratours)'],
        info: 'Walk 8–10 min to Bab Doukkala (Lines 7, 9, 11, 17, 18) or Arset El Bilk (Line 4 direct to Takadoum / Municipal Swimming Pool, and Line 3N at night).',
        pickupPoint: 'Place Bab Doukkala or Arset El Bilk bus stop',
        dropoffPoint: 'Takadoum / Municipal Swimming Pool / Al Wahda 4',
      },
    ],
    categoryNotes: {
      stays:
        'Guests in Daoudiate long-stay apartments can reach central Mouassine in ~15 min via metered cab to Rue Dar El Bacha.',
      eats:
        'Great contrast between Mouassine’s atmospheric riads/cafés and Daoudiate’s bustling local juice bars and snack avenues.',
      'things-to-do':
        'Quick northern transit linking residential Daoudiate with Mouassine’s souks and Le Jardin Secret.',
      shops:
        'Local markets in Daoudiate; Marjane Route de Casablanca sits just north.',
    },
  },
];

import type { NeighborhoodRoute } from '../schema';

export const RESEARCHED_NEIGHBORHOOD_ROUTES: NeighborhoodRoute[] = [
  // 39. Mouassine <-> Mabrouka
  {
    id: 'marrakech:mouassine->mabrouka',
    cityId: 'marrakech',
    fromNeighborhood: 'Mouassine',
    toNeighborhood: 'Mabrouka',
    bidirectional: true,
    estimatedDistanceKm: 5.1,
    summary:
      'Hay Mabrouka (Quartier Mabrouka) is a modern residential quarter ~5.0–5.5 km northwest of Mouassine along Route de Safi near Sidi Ghanem (not Riad Mabrouka in the Medina). Walk 3–5 minutes to Rue Dar El Bacha (or 8–10 minutes to Bab Doukkala), then take a 12–18 minute metered petit taxi (22–36 MAD) or ride-app. Bus 15 from Bab Doukkala stops near Attijari Sidi Ghanem for 4–5 MAD.',
    options: [
      {
        id: 'mk-mou-mab-taxi',
        mode: 'petit-taxi',
        label: 'Walk to Dar El Bacha / Bab Doukkala + Beige Petit Taxi',
        recommended: true,
        tag: 'Best Overall',
        price: {
          currency: 'MAD',
          min: 22,
          max: 36,
          unit: 'per-ride',
          meterExpected: true,
          priceNote:
            'Official meter day fare from Dar El Bacha / Bab Doukkala is 22–35 MAD. Rank drivers often ask 55–75 MAD flat—walk slightly past the rank to flag moving traffic and say "Compteur, afak".',
          nightSurchargeNote: '+50% after 20:00 (~33–54 MAD metered).',
        },
        durationMinutes: { min: 15, max: 24 },
        distanceKm: 5.1,
        comfort: 4,
        availability: 'always',
        info: 'Direct ride northwest via Bab Doukkala, Majorelle, and Semlalia along Avenue Moulay Abdallah (Route de Safi) into Hay Mabrouka.',
        pickupPoint: 'Rue Dar El Bacha or Place Bab Doukkala (or Route de Safi in Hay Mabrouka)',
        dropoffPoint: 'Hay Mabrouka (Route de Safi / Résidence Najd / Jnane Ali)',
        advices: [
          {
            id: 'mk-mou-mab-name',
            type: 'warning',
            title: 'Specify "Hay Mabrouka, Route de Safi"',
            message:
              'Make sure the driver knows you want Hay Mabrouka (5 km northwest near Sidi Ghanem) and not Riad Mabrouka inside the Medina.',
          },
        ],
      },
      {
        id: 'mk-mou-mab-app',
        mode: 'ride-app',
        label: 'Ride-Hailing App (inDrive / Uber / Roby)',
        tag: 'Best Return Pickup',
        price: {
          currency: 'MAD',
          min: 24,
          max: 62,
          unit: 'per-ride',
          meterExpected: false,
          priceNote:
            'inDrive typically 24–38 MAD cash; Roby ~32–45 MAD; Uber (licensed VTC) typically 40–62 MAD.',
        },
        durationMinutes: { min: 15, max: 24 },
        distanceKm: 5.1,
        comfort: 4,
        availability: 'frequent',
        operatorsOrApps: ['inDrive', 'Uber', 'Roby'],
        info: 'Easiest option for exact residence pickups inside Hay Mabrouka where cruising empty cabs are sparser off Route de Safi.',
        pickupPoint: 'Rue Dar El Bacha / Place Bab Doukkala (or Hay Mabrouka residence)',
        dropoffPoint: 'Hay Mabrouka residence / Rue Dar El Bacha',
      },
      {
        id: 'mk-mou-mab-bus',
        mode: 'city-bus',
        label: 'Walk to Bab Doukkala + Marrakech Hafila Bus (Line 15)',
        tag: 'Cheapest',
        price: {
          currency: 'MAD',
          min: 4,
          max: 5,
          unit: 'per-person',
          priceNote: '4–5 MAD paid in cash/coins on board.',
        },
        durationMinutes: { min: 28, max: 38 },
        distanceKm: 5.3,
        comfort: 2,
        availability: 'daytime-only',
        operatorsOrApps: ['Marrakech Hafila (Supratours)'],
        info: 'Walk 8–10 min northwest through Dar El Bacha and Fatima Zohra to Bab Doukkala stop, then ride Bus 15 past Majorelle & Semlalia to Attijari Sidi Ghanem (~5–7 min walk to Hay Mabrouka).',
        pickupPoint: 'Place Bab Doukkala bus stop',
        dropoffPoint: 'Attijari Sidi Ghanem stop (5-min walk to Hay Mabrouka)',
      },
    ],
    categoryNotes: {
      stays:
        'Guests in Hay Mabrouka apartments can reach Mouassine’s central souks in ~18 min door-to-door via metered taxi or inDrive to Rue Dar El Bacha.',
      eats:
        'Head from Hay Mabrouka to Mouassine/Dar El Bacha for courtyard lunches and evening rooftop dining.',
      'things-to-do':
        'Passes right by Jardin Majorelle and Sidi Ghanem design district along Route de Safi.',
      shops:
        'Combines Hay Mabrouka / Sidi Ghanem design showrooms with Mouassine’s traditional artisan souks.',
    },
  },

  // 40. Mouassine <-> Massira (1-3)
  {
    id: 'marrakech:mouassine->massira-1-3',
    cityId: 'marrakech',
    fromNeighborhood: 'Mouassine',
    toNeighborhood: 'Massira (1-3)',
    bidirectional: true,
    estimatedDistanceKm: 7.0,
    summary:
      'About 6.5–7.8 km west from Mouassine to Massira 1, 2, and 3. Walk 3–6 minutes to Rue Dar El Bacha (or 8–10 minutes to Bab Doukkala), then take an 18–26 minute metered petit taxi (32–48 MAD) or ride-app. Marrakech Hafila Buses 10 and 5 run directly from Bab Doukkala into Massira 1–3 for 4–5 MAD.',
    options: [
      {
        id: 'mk-mou-mas-taxi',
        mode: 'petit-taxi',
        label: 'Walk to Dar El Bacha / Bab Doukkala + Beige Petit Taxi',
        recommended: true,
        tag: 'Best Overall',
        price: {
          currency: 'MAD',
          min: 32,
          max: 48,
          unit: 'per-ride',
          meterExpected: true,
          priceNote:
            'Official meter day fare is 32–46 MAD. Parked drivers at Dar El Bacha or Bab Doukkala often quote 70–100 MAD flat—walk past the rank to flag moving traffic on the meter.',
          nightSurchargeNote: '+50% after 20:00 (~48–72 MAD metered).',
        },
        durationMinutes: { min: 20, max: 30 },
        distanceKm: 7.0,
        comfort: 4,
        availability: 'always',
        info: 'Direct ride west via Bab Doukkala, ONCF Station, and Avenue Hassan II straight into Massira 1, 2, or 3.',
        pickupPoint: 'Rue Dar El Bacha or Place Bab Doukkala (or Massira boulevards)',
        dropoffPoint: 'Massira 1, Massira 2, or Massira 3 block',
      },
      {
        id: 'mk-mou-mas-app',
        mode: 'ride-app',
        label: 'Ride-Hailing App (inDrive / Roby / Uber)',
        tag: 'No Haggling',
        price: {
          currency: 'MAD',
          min: 35,
          max: 80,
          unit: 'per-ride',
          meterExpected: false,
          priceNote:
            'inDrive typically 35–55 MAD cash; Roby ~42–60 MAD; Uber ~55–80 MAD.',
        },
        durationMinutes: { min: 20, max: 30 },
        distanceKm: 7.0,
        comfort: 4,
        availability: 'frequent',
        operatorsOrApps: ['inDrive', 'Roby', 'Uber'],
        info: 'Transparent pricing between Rue Dar El Bacha / Place Bab Doukkala and exact Massira 1–3 apartment pins.',
        pickupPoint: 'Rue Dar El Bacha / Place Bab Doukkala (or Massira apartment)',
        dropoffPoint: 'Massira 1–3 address / Rue Dar El Bacha',
      },
      {
        id: 'mk-mou-mas-bus',
        mode: 'city-bus',
        label: 'Walk to Bab Doukkala + Marrakech Hafila Bus (Line 10 or Line 5)',
        tag: 'Cheapest',
        price: {
          currency: 'MAD',
          min: 4,
          max: 5,
          unit: 'per-person',
          priceNote: '4–5 MAD paid in cash/coins on board.',
        },
        durationMinutes: { min: 30, max: 44 },
        distanceKm: 7.3,
        comfort: 2,
        availability: 'frequent',
        operatorsOrApps: ['Marrakech Hafila (Supratours)'],
        info: 'Walk 8–10 min to Bab Doukkala stop and board Line 10 (Massira 1 & Massira 3) or Line 5 (Massira Pool, Massira 1 C, Massira 2).',
        pickupPoint: 'Place Bab Doukkala bus stop',
        dropoffPoint: 'Massira 1, Massira 2, or Massira 3 stop',
      },
    ],
    categoryNotes: {
      stays:
        'Airbnb guests staying in Massira 1–3 can ride Bus 10 or 5 straight to Bab Doukkala and walk 10–12 min into Mouassine.',
      eats:
        'Sample Massira’s inexpensive local grills by day and Mouassine’s courtyard restaurants in the evening.',
      'things-to-do':
        'Links residential Massira directly with Mouassine’s central souks and Le Jardin Secret.',
      shops:
        'Marjane Massira / everyday groceries vs Mouassine artisan boutiques.',
    },
  },

  // 41. Mouassine <-> Hay Hassani
  {
    id: 'marrakech:mouassine->hay-hassani',
    cityId: 'marrakech',
    fromNeighborhood: 'Mouassine',
    toNeighborhood: 'Hay Hassani',
    bidirectional: true,
    estimatedDistanceKm: 6.8,
    summary:
      'About 6.5–7.2 km west from Mouassine to Marrakech’s Hay Hassani quarter (next to Massira 1 & Iziki on Avenue d’Essaouira). Walk 3–6 minutes to Rue Dar El Bacha or Bab Doukkala, then take an 18–25 minute metered petit taxi (30–46 MAD) or ride-app. Marrakech Hafila Bus 5 from Bab Doukkala reaches Pharmacie Hay Hassani for 4–5 MAD.',
    options: [
      {
        id: 'mk-mou-hh-taxi',
        mode: 'petit-taxi',
        label: 'Walk to Dar El Bacha / Bab Doukkala + Beige Petit Taxi',
        recommended: true,
        tag: 'Best Overall',
        price: {
          currency: 'MAD',
          min: 30,
          max: 46,
          unit: 'per-ride',
          meterExpected: true,
          priceNote:
            'Official meter day fare is 30–45 MAD. Walk past parked rank drivers to hail a moving cab and confirm "Compteur, afak".',
          nightSurchargeNote: '+50% after 20:00 (~45–68 MAD metered).',
        },
        durationMinutes: { min: 18, max: 28 },
        distanceKm: 6.8,
        comfort: 4,
        availability: 'always',
        info: 'Direct ride west past Bab Doukkala, ONCF Station, and Iziki onto Avenue d’Essaouira in Hay Hassani.',
        pickupPoint: 'Rue Dar El Bacha or Place Bab Doukkala',
        dropoffPoint: 'Pharmacie Hay Hassani / Avenue d’Essaouira',
      },
      {
        id: 'mk-mou-hh-app',
        mode: 'ride-app',
        label: 'Ride-Hailing App (inDrive / Roby / Uber)',
        tag: 'No Haggling',
        price: {
          currency: 'MAD',
          min: 32,
          max: 75,
          unit: 'per-ride',
          meterExpected: false,
          priceNote:
            'inDrive ~32–50 MAD cash; Roby ~40–58 MAD; Uber ~50–75 MAD.',
        },
        durationMinutes: { min: 18, max: 28 },
        distanceKm: 6.8,
        comfort: 4,
        availability: 'frequent',
        operatorsOrApps: ['inDrive', 'Roby', 'Uber'],
        info: 'Pin Rue Dar El Bacha or Place Bab Doukkala and ride door-to-door into Hay Hassani.',
        pickupPoint: 'Rue Dar El Bacha / Place Bab Doukkala (or Hay Hassani street)',
        dropoffPoint: 'Hay Hassani address / Rue Dar El Bacha',
      },
      {
        id: 'mk-mou-hh-bus',
        mode: 'city-bus',
        label: 'Walk to Bab Doukkala + Marrakech Hafila Bus (Line 5)',
        tag: 'Cheapest',
        price: {
          currency: 'MAD',
          min: 4,
          max: 5,
          unit: 'per-person',
          priceNote: '4–5 MAD paid in cash/coins on board.',
        },
        durationMinutes: { min: 30, max: 42 },
        distanceKm: 7.0,
        comfort: 2,
        availability: 'frequent',
        operatorsOrApps: ['Marrakech Hafila (Supratours)'],
        info: 'Walk 8–10 min to Bab Doukkala stop and catch Bus 5 directly past ONCF Station and Iziki to Pharmacie Hay Hassani / Lycée Salah Eddine.',
        pickupPoint: 'Place Bab Doukkala bus stop',
        dropoffPoint: 'Pharmacie Hay Hassani or Lycée Salah Eddine stop',
      },
    ],
    categoryNotes: {
      stays:
        'Budget Hay Hassani apartment guests have a straightforward one-bus ride (Line 5) to Bab Doukkala plus a 10-min walk into Mouassine.',
      eats:
        'Casual Moroccan cafés along Avenue d’Essaouira vs Mouassine’s central dining.',
      'things-to-do':
        'Quiet residential suburb—visit Mouassine and the Medina for sightseeing.',
      shops:
        'Local neighborhood groceries and nearby Souk Azli.',
    },
  },

  // 42. Mouassine <-> M’hamid
  {
    id: 'marrakech:mouassine->mhamid',
    cityId: 'marrakech',
    fromNeighborhood: 'Mouassine',
    toNeighborhood: 'M’hamid',
    bidirectional: true,
    estimatedDistanceKm: 8.2,
    summary:
      'About 7–10 km southwest from Mouassine past Menara Airport (Ancien M’hamid, Qouas, M’hamid 3–9). Walk 4–7 minutes out to Rue Dar El Bacha or Cyber Park / Avenue Mohammed V, then take a metered petit taxi (35–60 MAD) or ride-app. Buses 11 and 12 from Koutoubia / Bab Doukkala reach M’hamid for 4–5 MAD.',
    options: [
      {
        id: 'mk-mou-mha-taxi',
        mode: 'petit-taxi',
        label: 'Walk to Perimeter + Beige Petit Taxi (via Airport Road)',
        recommended: true,
        tag: 'Best Overall',
        price: {
          currency: 'MAD',
          min: 35,
          max: 60,
          unit: 'per-ride',
          meterExpected: true,
          priceNote:
            'Metered day fare is ~35–48 MAD to Qouas / Ancien M’hamid and ~45–65 MAD to outer M’hamid 9 / Berradi 2. Rank drivers often quote 80–120 MAD flat—walk onto Avenue Mohammed V to flag moving traffic on the meter.',
          nightSurchargeNote: '+50% after 20:00 (~55–90 MAD metered).',
        },
        durationMinutes: { min: 20, max: 32 },
        distanceKm: 8.2,
        comfort: 4,
        availability: 'always',
        info: 'Direct ride southwest past Menara Mall, Menara Gardens, and Menara Airport straight into M’hamid.',
        pickupPoint: 'Avenue Mohammed V (near Cyber Park) or Rue Dar El Bacha',
        dropoffPoint: 'Qouas, Ancien M’hamid, M’hamid 3, or M’hamid 9',
        advices: [
          {
            id: 'mk-mou-mha-clarify',
            type: 'tip',
            title: 'Specify Your M’hamid Sector (Qouas vs M’hamid 9)',
            message:
              'M’hamid stretches several kilometers past the airport—name your exact sector (e.g. "Qouas", "M’hamid 3", or "M’hamid 9 / Berradi 2").',
          },
        ],
      },
      {
        id: 'mk-mou-mha-app',
        mode: 'ride-app',
        label: 'Ride-Hailing App (inDrive / Roby / Uber)',
        tag: 'Best for Outer M’hamid',
        price: {
          currency: 'MAD',
          min: 38,
          max: 90,
          unit: 'per-ride',
          meterExpected: false,
          priceNote:
            'inDrive typically 38–65 MAD cash; Roby ~48–75 MAD; Uber ~60–90 MAD.',
        },
        durationMinutes: { min: 20, max: 32 },
        distanceKm: 8.5,
        comfort: 4,
        availability: 'frequent',
        operatorsOrApps: ['inDrive', 'Roby', 'Uber'],
        info: 'Avoids meter hesitations for outer M’hamid 7–9 trips, especially late at night.',
        pickupPoint: 'Avenue Mohammed V near Cyber Park / Rue Dar El Bacha',
        dropoffPoint: 'M’hamid sector address / Rue Dar El Bacha',
      },
      {
        id: 'mk-mou-mha-bus',
        mode: 'city-bus',
        label: 'Walk to Koutoubia / Bab Doukkala + Marrakech Hafila Bus (Lines 11 or 12)',
        tag: 'Cheapest',
        price: {
          currency: 'MAD',
          min: 4,
          max: 5,
          unit: 'per-person',
          priceNote:
            '4–5 MAD cash on board (skip Line 19 airport shuttle which costs 30 MAD).',
        },
        durationMinutes: { min: 30, max: 46 },
        distanceKm: 8.6,
        comfort: 2,
        availability: 'frequent',
        operatorsOrApps: ['Marrakech Hafila (Supratours)'],
        info: 'Walk 7–10 min to Koutoubia ("Mhamid 9" pole) or Bab Doukkala and board Line 12 (to M’hamid 9) or Line 11 (Koutoubia -> Airport -> Qouas -> M’hamid 3 -> Berradi 2).',
        pickupPoint: 'Koutoubia bus stop or Place Bab Doukkala',
        dropoffPoint: 'Qouas, M’hamid 3, Maatallah, or M’hamid 9',
      },
    ],
    categoryNotes: {
      stays:
        'Airport-side M’hamid apartments connect easily via Bus 11/12 or a 20-min ride-app to Cyber Park / Dar El Bacha.',
      eats:
        'Enjoy authentic local grill streets in M’hamid before heading into Mouassine for evening tea or dining.',
      'things-to-do':
        'Passes Menara Gardens and Menara Mall along the way.',
      shops:
        'Local M’hamid markets vs Mouassine’s central souks.',
    },
  },

  // 43. Mouassine <-> Socoma
  {
    id: 'marrakech:mouassine->socoma',
    cityId: 'marrakech',
    fromNeighborhood: 'Mouassine',
    toNeighborhood: 'Socoma',
    bidirectional: true,
    estimatedDistanceKm: 8.6,
    summary:
      'About 8.3–9.0 km west from Mouassine to Socoma (beyond Azli & Iziki). Walk 3–6 minutes to Rue Dar El Bacha or Bab Doukkala, then take a 20–30 minute metered petit taxi (38–58 MAD) or ride-app. Marrakech Hafila Bus 66 from Bab Doukkala goes straight to Mosquée Socoma for 4–5 MAD.',
    options: [
      {
        id: 'mk-mou-soc-taxi',
        mode: 'petit-taxi',
        label: 'Walk to Dar El Bacha / Bab Doukkala + Beige Petit Taxi',
        recommended: true,
        tag: 'Best Overall',
        price: {
          currency: 'MAD',
          min: 38,
          max: 58,
          unit: 'per-ride',
          meterExpected: true,
          priceNote:
            'Official meter day fare is ~38–56 MAD. Walk past stationary rank drivers (who often ask 80–120 MAD) to hail a moving cab on the meter.',
          nightSurchargeNote: '+50% after 20:00 (~57–85 MAD metered).',
        },
        durationMinutes: { min: 22, max: 32 },
        distanceKm: 8.6,
        comfort: 4,
        availability: 'always',
        info: 'Direct ride west past Bab Doukkala, ONCF Station, Azli, and Iziki into Socoma 1 & 2.',
        pickupPoint: 'Rue Dar El Bacha or Place Bab Doukkala',
        dropoffPoint: 'Socoma Mosque, Socoma 1/2, or Askjour',
      },
      {
        id: 'mk-mou-soc-app',
        mode: 'ride-app',
        label: 'Ride-Hailing App (inDrive / Roby / Uber)',
        tag: 'Best Return Pickup',
        price: {
          currency: 'MAD',
          min: 40,
          max: 90,
          unit: 'per-ride',
          meterExpected: false,
          priceNote:
            'inDrive ~40–62 MAD cash; Roby ~50–72 MAD; Uber ~65–90 MAD.',
        },
        durationMinutes: { min: 22, max: 32 },
        distanceKm: 8.6,
        comfort: 4,
        availability: 'frequent',
        operatorsOrApps: ['inDrive', 'Roby', 'Uber'],
        info: 'Ideal when returning from inner Socoma residential pockets where cruising empty taxis are less frequent.',
        pickupPoint: 'Rue Dar El Bacha / Place Bab Doukkala (or Socoma street)',
        dropoffPoint: 'Socoma address / Rue Dar El Bacha',
      },
      {
        id: 'mk-mou-soc-bus',
        mode: 'city-bus',
        label: 'Walk to Bab Doukkala + Marrakech Hafila Bus (Line 66)',
        tag: 'Cheapest',
        price: {
          currency: 'MAD',
          min: 4,
          max: 5,
          unit: 'per-person',
          priceNote: '4–5 MAD paid in cash/coins on board.',
        },
        durationMinutes: { min: 34, max: 46 },
        distanceKm: 8.8,
        comfort: 2,
        availability: 'frequent',
        operatorsOrApps: ['Marrakech Hafila (Supratours)'],
        info: 'Walk 8–10 min to Bab Doukkala stop and board Line 66 directly via ONCF Station, Azli Market, and Iziki 1 to Mosquée Socoma and Socoma Terminus.',
        pickupPoint: 'Place Bab Doukkala bus stop',
        dropoffPoint: 'Mosquée Socoma or Socoma Terminus',
      },
    ],
    categoryNotes: {
      stays:
        'Budget apartments in Socoma connect directly to Bab Doukkala on Bus 66 or via a 25-min ride-app to Rue Dar El Bacha.',
      eats:
        'Everyday local snacks in Socoma vs Mouassine’s central restaurants and rooftops.',
      'things-to-do':
        'Residential western edge—head into Mouassine for heritage sights.',
      shops:
        'Local grocers in Socoma vs central souks in Mouassine.',
    },
  },

  // 44. Mouassine <-> Iziki
  {
    id: 'marrakech:mouassine->iziki',
    cityId: 'marrakech',
    fromNeighborhood: 'Mouassine',
    toNeighborhood: 'Iziki',
    bidirectional: true,
    estimatedDistanceKm: 7.3,
    summary:
      'About 7.0–7.8 km west from Mouassine to Iziki (between Azli, Massira, and Socoma). Walk 3–6 minutes to Rue Dar El Bacha or Bab Doukkala, then take an 18–26 minute metered petit taxi (32–48 MAD) or ride-app. Buses 5, 14, and 66 from Bab Doukkala all stop in Iziki for 4–5 MAD.',
    options: [
      {
        id: 'mk-mou-izi-taxi',
        mode: 'petit-taxi',
        label: 'Walk to Dar El Bacha / Bab Doukkala + Beige Petit Taxi',
        recommended: true,
        tag: 'Best Overall',
        price: {
          currency: 'MAD',
          min: 32,
          max: 48,
          unit: 'per-ride',
          meterExpected: true,
          priceNote:
            'Official meter day fare is ~32–46 MAD. Walk past rank taxis to hail moving traffic and request "Compteur, afak".',
          nightSurchargeNote: '+50% after 20:00 (~48–72 MAD metered).',
        },
        durationMinutes: { min: 18, max: 28 },
        distanceKm: 7.3,
        comfort: 4,
        availability: 'always',
        info: 'Direct ride west past Bab Doukkala, ONCF Station, and Azli straight into Iziki 1–3.',
        pickupPoint: 'Rue Dar El Bacha or Place Bab Doukkala',
        dropoffPoint: 'Iziki 1, Iziki 2, or Hay Iziki III',
      },
      {
        id: 'mk-mou-izi-app',
        mode: 'ride-app',
        label: 'Ride-Hailing App (inDrive / Roby / Uber)',
        tag: 'No Haggling',
        price: {
          currency: 'MAD',
          min: 35,
          max: 80,
          unit: 'per-ride',
          meterExpected: false,
          priceNote:
            'inDrive ~35–55 MAD cash; Roby ~42–60 MAD; Uber ~55–80 MAD.',
        },
        durationMinutes: { min: 18, max: 28 },
        distanceKm: 7.3,
        comfort: 4,
        availability: 'frequent',
        operatorsOrApps: ['inDrive', 'Roby', 'Uber'],
        info: 'Pin Rue Dar El Bacha or Place Bab Doukkala for smooth upfront pricing into Iziki.',
        pickupPoint: 'Rue Dar El Bacha / Place Bab Doukkala (or Iziki block)',
        dropoffPoint: 'Iziki address / Rue Dar El Bacha',
      },
      {
        id: 'mk-mou-izi-bus',
        mode: 'city-bus',
        label: 'Walk to Bab Doukkala + Marrakech Hafila Bus (Lines 5, 14, or 66)',
        tag: 'Cheapest',
        price: {
          currency: 'MAD',
          min: 4,
          max: 5,
          unit: 'per-person',
          priceNote: '4–5 MAD paid in cash/coins on board.',
        },
        durationMinutes: { min: 30, max: 42 },
        distanceKm: 7.4,
        comfort: 2,
        availability: 'frequent',
        operatorsOrApps: ['Marrakech Hafila (Supratours)'],
        info: 'Walk 8–10 min to Bab Doukkala stop and catch Line 5 (to Iziki / Av. d’Essaouira), Line 14, or Line 66 (to Iziki 1 / Ferran Trab).',
        pickupPoint: 'Place Bab Doukkala bus stop',
        dropoffPoint: 'Iziki or Iziki 1 / Ferran Trab stop',
      },
    ],
    categoryNotes: {
      stays:
        'Iziki apartment guests have three direct bus lines (5, 14, 66) straight to Bab Doukkala plus a 10-min walk into Mouassine.',
      eats:
        'Local Moroccan cafés in Iziki vs central Medina dining in Mouassine.',
      'things-to-do':
        'Residential district—head into Mouassine for gardens, souks, and museums.',
      shops:
        'Nearby Souk Azli for daily goods; Mouassine for artisan crafts.',
    },
  },

  // 45. Mouassine <-> Azli
  {
    id: 'marrakech:mouassine->azli',
    cityId: 'marrakech',
    fromNeighborhood: 'Mouassine',
    toNeighborhood: 'Azli',
    bidirectional: true,
    estimatedDistanceKm: 6.0,
    summary:
      'About 5.5–6.5 km west-southwest from Mouassine to Hay Azli and Azli Sud. Walk 3–6 minutes to Rue Dar El Bacha or Bab Doukkala, then take a 15–22 minute metered petit taxi (28–44 MAD) or ride-app. Buses 14 (to South Azli), 5, and 66 (to Souk Azli) run directly from Bab Doukkala for 4–5 MAD.',
    options: [
      {
        id: 'mk-mou-azl-taxi',
        mode: 'petit-taxi',
        label: 'Walk to Dar El Bacha / Bab Doukkala + Beige Petit Taxi',
        recommended: true,
        tag: 'Best Overall',
        price: {
          currency: 'MAD',
          min: 28,
          max: 44,
          unit: 'per-ride',
          meterExpected: true,
          priceNote:
            'Official meter day fare is 28–42 MAD. Walk past rank drivers (who often ask 60–90 MAD flat) to flag moving traffic on the meter.',
          nightSurchargeNote: '+50% after 20:00 (~42–65 MAD metered).',
        },
        durationMinutes: { min: 16, max: 24 },
        distanceKm: 6.0,
        comfort: 4,
        availability: 'always',
        info: 'Direct ride west past Bab Doukkala, ONCF Station, and Aïn Mezouar straight to Souk Azli or Azli Sud.',
        pickupPoint: 'Rue Dar El Bacha or Place Bab Doukkala',
        dropoffPoint: 'Souk Azli, Hay Azli, or Azli Sud',
      },
      {
        id: 'mk-mou-azl-app',
        mode: 'ride-app',
        label: 'Ride-Hailing App (inDrive / Roby / Uber)',
        tag: 'No Haggling',
        price: {
          currency: 'MAD',
          min: 30,
          max: 72,
          unit: 'per-ride',
          meterExpected: false,
          priceNote:
            'inDrive ~30–48 MAD cash; Roby ~38–55 MAD; Uber ~48–72 MAD.',
        },
        durationMinutes: { min: 16, max: 24 },
        distanceKm: 6.0,
        comfort: 4,
        availability: 'frequent',
        operatorsOrApps: ['inDrive', 'Roby', 'Uber'],
        info: 'Convenient for Azli Sud apartments near the airport perimeter back to Rue Dar El Bacha.',
        pickupPoint: 'Rue Dar El Bacha / Place Bab Doukkala (or Azli apartment)',
        dropoffPoint: 'Azli address / Rue Dar El Bacha',
      },
      {
        id: 'mk-mou-azl-bus',
        mode: 'city-bus',
        label: 'Walk to Bab Doukkala + Marrakech Hafila Bus (Lines 14, 5, or 66)',
        tag: 'Cheapest',
        price: {
          currency: 'MAD',
          min: 4,
          max: 5,
          unit: 'per-person',
          priceNote: '4–5 MAD paid in cash/coins on board.',
        },
        durationMinutes: { min: 26, max: 36 },
        distanceKm: 6.2,
        comfort: 2,
        availability: 'frequent',
        operatorsOrApps: ['Marrakech Hafila (Supratours)'],
        info: 'Walk 8–10 min to Bab Doukkala stop and catch Line 14 directly to South Azli (Azli Sud) or Lines 5 / 66 to Azli Market (Souk Azli).',
        pickupPoint: 'Place Bab Doukkala bus stop',
        dropoffPoint: 'Azli Market (Lines 5/66) or South Azli / Azli Sud (Line 14)',
      },
    ],
    categoryNotes: {
      stays:
        'Azli Sud apartments sit close to the airport and connect smoothly to Bab Doukkala on Bus 14 or via a 16-min metered taxi to Rue Dar El Bacha.',
      eats:
        'Try bustling local eateries around Souk Azli by day and Mouassine’s restaurants by evening.',
      'things-to-do':
        'Menara Gardens lies along the corridor between Azli and Mouassine.',
      shops:
        'Souk Azli offers everyday local produce and goods at local prices.',
    },
  },
];




