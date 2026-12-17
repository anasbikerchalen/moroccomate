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

________________
import type {
  CityTransportProfile,
  NeighborhoodZoneGroup,
  NeighborhoodRoute,
  CityToCityRoute,
} from '../schema';

// A) Include if researching a City Profile
export const RESEARCHED_CITY_PROFILE: Record<string, CityTransportProfile> = {
  marrakech: {
    cityId: 'marrakech',
    cityName: 'Marrakech',
    petitTaxi: {
      colorName: 'Beige', //,
      colorHex: '#D8C29D',
      hasMeter: true, //,
      meterStartMad: 2, // Official start ~1.70–2.50 MAD,
      minFareDayMad: 7, //,
      minFareNightMad: 11, // +50% after 20:00,,
      nightSurchargePercent: 50, //,
      maxPassengers: 3, //,
      notes:
        'Officially required to run the taximeter (compteur) inside city limits; meter starts around 1.70–2.50 MAD with a 7–8 MAD daytime minimum. In practice, drivers parked near tourist gates and squares routinely claim the meter is broken and quote 40–100 MAD flat rates. Walk 100m away from ranks to flag a moving cab and say "Compteur, s\'il vous plaît" before closing the door.', //,,,
    },
    rideApps: {
      available: true, //,
      apps: ['InDrive', 'Uber', 'Roby', 'Careem', 'Heetch'], //,,
      statusNote:
        'Uber relaunched in Marrakech in November 2025 with licensed VTC partners (UberX/UberXL), while InDrive remains the most widely used peer-to-peer app (use its "Taxi" tier to reduce conflict) and Roby dispatches licensed cabs. Taxi-union friction and police checks still occur around the airport, train station, and major medina ranks—walk a block onto a main street before requesting pickup.', //,,,,
    },
    publicTransit: {
      hasTram: false,
      hasCityBus: true, //,
      ticketPriceMad: 5, //,
      notes:
        'Since December 2025, Marrakech city buses are operated by SGTUPM / Marrakech Hafila (Supratours/ONCF), replacing Alsa with bright orange air-conditioned buses (legacy signage still says Alsa). Standard city rides cost 5 MAD (4–6 MAD range) paid in cash to the driver; Airport Express Line 19 costs 30 MAD one-way. Night bus routes were discontinued after the operator handover.', //,,,,
    },
    hubs: [
      {
        id: 'rak-airport',
        name: 'Marrakech Menara Airport (RAK)',
        type: 'airport',
        neighborhood: 'Menara',
        info: '6–7 km from the Medina and Guéliz. Official prepaid taxi kiosk quotes fixed fares (typically 70–160 MAD day, 150–240 MAD night); Bus 19 runs every 20–30 min for 30 MAD.', //,,,
      },
      {
        id: 'marrakech-train-station',
        name: 'Marrakech ONCF Train Station & Supratours Terminal',
        type: 'train-station',
        neighborhood: 'Guéliz',
        info: 'Located on Avenue Hassan II in Guéliz/Hivernage border. Frequent taxis outside, though stationary drivers often ask flat tourist rates—walk to the main avenue for a metered cab.', //,,
      },
      {
        id: 'bab-doukkala-hub',
        name: 'Bab Doukkala Gate & Transit Hub',
        type: 'grand-taxi-stand',
        neighborhood: 'Bab Doukkala',
        info: 'Major city-bus junction, medina taxi drop-off gate, and grand taxi stand (note: long-distance regional buses relocated from Bab Doukkala to the new Al Azzouzia terminal in July 2026).', //,,,
      },
      {
        id: 'arset-el-bilk-hub',
        name: 'Arset El Bilk (Koutoubia / Jemaa el-Fna Bus Hub)',
        type: 'bus-terminal',
        neighborhood: 'Medina',
        info: 'Main urban bus terminal along the gardens opposite Koutoubia Mosque, a 2–5 min walk from Jemaa el-Fna.', //,
      },
    ],
    generalGuides: [
      {
        stepNumber: 1,
        title: 'Pin the Nearest Vehicle Gate, Not Your Riad Door',
        description:
          'Cars and taxis cannot drive into narrow medina derbs. Ask your riad for the exact car drop-off square or gate (e.g., Place des Ferblantiers, Bab Agnaou, Bab Doukkala, Place Riad Laarous, or Place Moukef) and save it offline.', //,,
        landmarkOrStop: 'Nearest Medina Gate or Square',
      },
      {
        stepNumber: 2,
        title: 'Hail Moving Petit Taxis and Check the Meter',
        description:
          'Walk 100m away from parked tourist taxi ranks, flag down a moving beige petit taxi, and ask for "compteur, s\'il vous plaît" before getting in. Check that the meter starts fresh (~2 MAD) and look for the small red night-rate dot after 20:00.', //,,
      },
      {
        stepNumber: 3,
        title: 'Carry Small MAD Coins and Notes',
        description:
          'City buses, petit taxis, and luggage porters operate almost exclusively in cash and rarely break 200 MAD bills. Keep 5 MAD coins and 10, 20, and 50 MAD notes ready.', //,,
      },
    ],
    generalAdvices: [
      {
        id: 'mk-advice-meter',
        type: 'scam-alert',
        title: '"Broken Meter" Flat Quotes',
        message:
          'If a stationary driver insists the meter is broken and quotes 50–100 MAD for a short intra-city hop, step away and hail a moving taxi. Even if you agree a flat fare in heavy traffic, 25–40 MAD covers almost any daytime cross-town trip.', //,,
      },
      {
        id: 'mk-advice-night-rate',
        type: 'night',
        title: 'Legal +50% Night Surcharge After 20:00',
        message:
          'Between 20:00 and 06:00 (21:00 in summer according to local decrees), petit taxis legally switch to Tarif 2 (+50% on the meter). A 20 MAD daytime fare becomes 30 MAD at night.', //,,
      },
      {
        id: 'mk-advice-scooters',
        type: 'safety',
        title: 'Watch for Scooters in Medina Alleys',
        message:
          'Motorbikes and scooters weave rapidly through pedestrian medina lanes (note: Jemaa el-Fna itself restricts vehicles and two-wheelers from 13:00 onward). Keep to the right wall and hold children close.', //,
      },
    ],
  },
};

// B) Include if researching Neighborhood Zones & Intra-City Routes
export const RESEARCHED_NEIGHBORHOOD_ZONES: NeighborhoodZoneGroup[] = [
  {
    id: 'marrakech-southern-medina',
    cityId: 'marrakech',
    zoneName: 'Southern Medina (Mellah & Kasbah)',
    neighborhoods: ['Mellah', 'Kasbah'],
    carAccess: 'partial', //,,
    nearestDropOffGates: [
      'Place des Ferblantiers',
      'Bahia Palace Roadside Stop',
      'Avenue Houmane El Fetouaki (Mellah Side)',
      'Bab Agnaou',
      'Place Moulay Yazid (Kasbah)',
    ], //,,
    zoneNotes:
      'Mellah and the Kasbah sit side-by-side in the southern Medina with wider perimeter roads than the central souks, making airport and Guéliz pickups easier via Place des Ferblantiers or Bab Agnaou while interior lanes remain pedestrian-only.', //,,
  },
  {
    id: 'marrakech-north-central-medina',
    cityId: 'marrakech',
    zoneName: 'North-Central Medina (Kaat Benahid & Riad Laarous)',
    neighborhoods: ['Kaat Benahid', 'Riad Laarous'],
    carAccess: 'pedestrian-only', //,,
    nearestDropOffGates: [
      'Place Moukef (Ben Youssef side)',
      'Place Riad Laarous Car Park',
      'Bab Debbagh',
      'Bab Doukkala',
      'Dar El Bacha',
    ], //,,,
    zoneNotes:
      'Kaat Benahid is an older interior quarter around Ben Youssef Madrasa where most riads require a 3–8 min walk from Place Moukef or Bab Debbagh. Riad Laarous borders it to the northwest, with narrow asphalt access up to Place Riad Laarous Car Park.', //,,,
  },
  {
    id: 'marrakech-bab-doukkala',
    cityId: 'marrakech',
    zoneName: 'Bab Doukkala Gate & Perimeter',
    neighborhoods: ['Bab Doukkala'],
    carAccess: 'partial', //,,
    nearestDropOffGates: [
      'Bab Doukkala Gate & Bus Hub',
      'Bab Doukkala Car Park',
      'Rue de Bab Doukkala',
    ], //,,
    zoneNotes:
      'Northwestern Medina gateway with direct car, petit taxi, grand taxi, and city-bus access right outside the walls and into the main square, plus short flat walks into residential derbs.', //,,
  },
  {
    id: 'marrakech-ville-nouvelle-gueliz',
    cityId: 'marrakech',
    zoneName: 'Guéliz (Ville Nouvelle)',
    neighborhoods: ['Guéliz'],
    carAccess: 'full', //,
    nearestDropOffGates: [
      'Place du 16 Novembre',
      'Carré Eden',
      'Avenue Mohammed V',
      'Marrakech ONCF Train Station',
    ], //,,
    zoneNotes:
      'Modern wide-boulevard district west of the Medina with full door-to-door car, taxi, ride-app, and city-bus access, paved sidewalks, and easy meter enforcement on moving cabs.', //,,
  },
];

export const RESEARCHED_NEIGHBORHOOD_ROUTES: NeighborhoodRoute[] = [
  // 46. Mellah <-> Kasbah
  {
    id: 'marrakech:mellah->kasbah',
    cityId: 'marrakech',
    fromNeighborhood: 'Mellah',
    toNeighborhood: 'Kasbah',
    bidirectional: true,
    summary:
      'Mellah and the Kasbah share a border in the southern Medina around El Badi Palace. Walking takes 8–12 minutes and is almost always faster than driving the one-way perimeter loop, though petit taxis help with heavy luggage or late-night riad transfers.', //,,
    estimatedDistanceKm: 0.8,
    options: [
      {
        id: 'mellah-kasbah-walk',
        mode: 'walk',
        label: 'Walk via Place des Ferblantiers & El Badi',
        recommended: true,
        tag: 'Best Overall',
        price: {
          currency: 'MAD',
          fixed: 0,
          unit: 'per-person',
          priceNote: 'Free; flat pedestrian squares and wide lanes.',
        },
        durationMinutes: { min: 8, max: 12 }, //,
        distanceKm: 0.8,
        comfort: 4,
        availability: 'always',
        info: 'Direct stroll linking Place des Ferblantiers, El Badi Palace walls, Rue de la Kasbah, Saadian Tombs, and Bab Agnaou.', //,,
        pickupPoint: 'Place des Ferblantiers or Bahia Palace gate (Mellah)',
        dropoffPoint: 'Place Moulay Yazid / Bab Agnaou / Rue de la Kasbah',
        guideSteps: [
          {
            stepNumber: 1,
            title: 'Exit Mellah at Place des Ferblantiers',
            description:
              'Head to the tinworkers\' square on the western edge of the Mellah near Bahia Palace.', //,
            landmarkOrStop: 'Place des Ferblantiers',
          },
          {
            stepNumber: 2,
            title: 'Follow the El Badi Palace Ramparts West',
            description:
              'Pass the entrance to El Badi Palace and follow the lane along the high earthen walls toward Place Moulay Yazid.', //,
            landmarkOrStop: 'El Badi Palace',
          },
          {
            stepNumber: 3,
            title: 'Arrive at the Kasbah Core or Bab Agnaou',
            description:
              'Emerge by the Moulay El Yazid Mosque and Saadian Tombs, with Bab Agnaou gate just steps ahead.', //,
            landmarkOrStop: 'Place Moulay Yazid / Bab Agnaou',
          },
        ],
        advices: [
          {
            id: 'mk-casbah-walk-guides',
            type: 'scam-alert',
            title: 'Ignore "Street Closed" Claims',
            message:
              'Friendly strangers near Place des Ferblantiers or Bab Agnaou often claim a palace or street is closed for prayer to redirect you to a leather shop or spice store. Keep walking to the official ticket gates.', //,
          },
        ],
      },
      {
        id: 'mellah-kasbah-petit-taxi',
        mode: 'petit-taxi',
        label: 'Beige Petit Taxi (Perimeter Loop)',
        tag: 'With Luggage',
        price: {
          currency: 'MAD',
          min: 10,
          max: 25,
          unit: 'per-ride',
          meterExpected: true,
          priceNote:
            'Official daytime meter is just the 7–10 MAD minimum fare, but drivers parked at Place des Ferblantiers or Bab Agnaou typically demand 20–30 MAD flat for tourists.', //,,
          nightSurchargeNote: '+50% legal surcharge after 20:00 (11–35 MAD).', //,
        },
        durationMinutes: { min: 4, max: 8 },
        distanceKm: 1.2,
        comfort: 3,
        availability: 'always',
        info: 'Only worthwhile if transferring between riads with heavy suitcases or late at night, as cars must loop around Avenue Houmane El Fetouaki.', //,
        pickupPoint: 'Place des Ferblantiers or Avenue Houmane El Fetouaki',
        dropoffPoint: 'Bab Agnaou or Place Moulay Yazid (Kasbah)',
      },
      {
        id: 'mellah-kasbah-ride-app',
        mode: 'ride-app',
        label: 'Uber / InDrive (Upfront Ride)',
        price: {
          currency: 'MAD',
          min: 20,
          max: 35,
          unit: 'per-ride',
          meterExpected: false,
          priceNote:
            'App minimums make short hops pricier than a metered petit taxi, though useful if taxis refuse the meter late at night.', //,,
        },
        durationMinutes: { min: 5, max: 9 },
        distanceKm: 1.2,
        comfort: 4,
        availability: 'frequent',
        operatorsOrApps: ['InDrive', 'Uber', 'Roby'], //,
        pickupPoint: 'Avenue Houmane El Fetouaki (outside Mellah rank)',
        dropoffPoint: 'Bab Agnaou',
      },
    ],
    advices: [
      {
        id: 'mellah-kasbah-luggage',
        type: 'luggage',
        title: 'Consider a Riad Porter Over a Car',
        message:
          'Because Place des Ferblantiers and Bab Agnaou are under 10 minutes apart on foot, ask your riad to send a handcart porter (20–40 MAD tip) rather than paying for a car loop.', //,
      },
    ],
    categoryNotes: {
      stays: 'Most Kasbah and Mellah riads sit within 2–5 minutes of Bab Agnaou or Place des Ferblantiers; confirm your exact drop-off point with your host.', //,
      eats: 'Kasbah (Rue de la Kasbah) has popular rooftop terraces and local grill spots; walking back to Mellah after dinner is quick and lively until ~22:30.',
      'things-to-do': 'Combine Bahia Palace, El Badi Palace, Lazama Synagogue, and the Saadian Tombs in one continuous 1.5 km walking loop.', //,,
      shops: 'Place des Ferblantiers (lanterns) and the Mellah covered spice market connect seamlessly toward Kasbah craft boutiques.', //,,
    },
  },

  // 47. Mellah <-> Bab Doukkala
  {
    id: 'marrakech:mellah->bab-doukkala',
    cityId: 'marrakech',
    fromNeighborhood: 'Mellah',
    toNeighborhood: 'Bab Doukkala',
    bidirectional: true,
    summary:
      'Crosses from the southeastern Medina to the northwestern Bab Doukkala gate (~2.3 km). A metered petit taxi around the western ramparts takes 8–14 minutes, while walking through the souks or past Koutoubia takes 28–35 minutes.', //,,
    estimatedDistanceKm: 2.3,
    options: [
      {
        id: 'mellah-babdoukkala-petit-taxi',
        mode: 'petit-taxi',
        label: 'Beige Petit Taxi (Via Koutoubia Perimeter)',
        recommended: true,
        tag: 'Best Overall',
        price: {
          currency: 'MAD',
          min: 15,
          max: 25,
          unit: 'per-ride',
          meterExpected: true,
          priceNote:
            'Metered daytime fare is ~14–22 MAD. Stationary cabs outside Bahia Palace, Place des Ferblantiers, or Bab Doukkala commonly ask 40–60 MAD flat—walk 100m onto the main road and hail a moving cab.', //,,
          nightSurchargeNote: '+50% legal surcharge after 20:00 (22–38 MAD metered).', //,
        },
        durationMinutes: { min: 8, max: 14 },
        distanceKm: 2.8,
        comfort: 3,
        availability: 'always',
        info: 'Fastest point-to-point option via Avenue Houmane El Fetouaki past Koutoubia Mosque and Bab Nkob to Bab Doukkala.', //,
        pickupPoint: 'Avenue Houmane El Fetouaki (Bahia / Mellah bus stop) or Place des Ferblantiers',
        dropoffPoint: 'Bab Doukkala Gate / Car Park',
        guideSteps: [
          {
            stepNumber: 1,
            title: 'Step Out to Avenue Houmane El Fetouaki',
            description:
              'Walk 1–2 minutes out from Place des Ferblantiers or Bahia Palace onto the main boulevard to hail a moving beige petit taxi.', //,
            landmarkOrStop: 'Avenue Houmane El Fetouaki / Bahia Palace',
          },
          {
            stepNumber: 2,
            title: 'Request the Meter and State "Bab Doukkala"',
            description:
              'Say "Bab Doukkala, compteur s\'il vous plaît" before closing the door; the driver loops west past Koutoubia Mosque and north along the ramparts.', //,
            landmarkOrStop: 'Koutoubia Mosque / Bab Nkob',
          },
        ],
        advices: [
          {
            id: 'mbd-taxi-hub',
            type: 'warning',
            title: 'Check Which Bab Doukkala Stop You Need',
            message:
              'Bab Doukkala covers both the exterior bus/taxi square and the interior Rue de Bab Doukkala. Tell the driver if you want the gate outside the walls or the inside parking area.', //,
          },
        ],
      },
      {
        id: 'mellah-babdoukkala-walk',
        mode: 'walk',
        label: 'Walk Through Medina Souks or Ramparts',
        tag: 'Cheapest',
        price: {
          currency: 'MAD',
          fixed: 0,
          unit: 'per-person',
        },
        durationMinutes: { min: 28, max: 36 },
        distanceKm: 2.2,
        comfort: 3,
        availability: 'always',
        info: 'Two main walking options: cut through Riad Zitoun, Jemaa el-Fna, and Mouassine/Dar El Bacha, or follow the wider shaded perimeter past Koutoubia Mosque.', //,
        pickupPoint: 'Mellah (Place des Ferblantiers / Bahia)',
        dropoffPoint: 'Bab Doukkala Quarter',
      },
      {
        id: 'mellah-babdoukkala-ride-app',
        mode: 'ride-app',
        label: 'InDrive / Uber / Roby',
        price: {
          currency: 'MAD',
          min: 22,
          max: 40,
          unit: 'per-ride',
          meterExpected: false,
          priceNote:
            'Upfront fare avoids meter arguments; Roby dispatches licensed cabs, while Uber and InDrive drivers avoid stopping directly inside the Bab Doukkala taxi rank.', //,,
        },
        durationMinutes: { min: 9, max: 16 },
        distanceKm: 2.8,
        comfort: 4,
        availability: 'frequent',
        operatorsOrApps: ['InDrive', 'Uber', 'Roby'], //,
        pickupPoint: 'Avenue Houmane El Fetouaki (100m from rank)',
        dropoffPoint: 'Bab Doukkala Mosque / Car Park edge',
      },
      {
        id: 'mellah-babdoukkala-bus',
        mode: 'city-bus',
        label: 'Marrakech Hafila City Bus (Via Koutoubia / Arset El Bilk)',
        price: {
          currency: 'MAD',
          fixed: 5,
          unit: 'per-person',
          priceNote:
            '5 MAD cash to driver on regular orange city buses (e.g., Line 1 from Arset El Bilk to Bab Doukkala). Do not board Airport Line 19 unless willing to pay its 30 MAD flat shuttle fare.', //,,
        },
        durationMinutes: { min: 20, max: 30 },
        distanceKm: 2.8,
        comfort: 2,
        availability: 'daytime-only',
        operatorsOrApps: ['SGTUPM / Marrakech Hafila (formerly Alsa)'], //,
        pickupPoint: 'Arset El Bilk (Koutoubia) or Bahia / Bab Mellah stops',
        dropoffPoint: 'Bab Doukkala Bus Station',
        advices: [
          {
            id: 'mbd-bus-relocation',
            type: 'tip',
            title: 'Intercity Coaches Moved from Bab Doukkala',
            message:
              'If you are heading to Bab Doukkala expecting regional intercity buses (Essaouira/Agadir), note they moved to Al Azzouzia in July 2026; Bab Doukkala still serves city buses and regional grand taxis.', //,
          },
        ],
      },
    ],
    categoryNotes: {
      stays: 'Great link if moving between riads; ask your Bab Doukkala riad whether to drop at Bab Doukkala Car Park or Rue de Bab Doukkala.', //,
      eats: 'Bab Doukkala has authentic neighborhood bakeries and local tagine spots away from tourist markups; take a petit taxi back after 22:00.', //,
      'things-to-do': 'Connects the southern palaces with the Dar El Bacha museum and northern Medina craft quarters.', //,
      shops: 'Walk the internal souk spine if browsing spices, leather, and babouches along the way.', //,
    },
  },

  // 48. Mellah <-> Riad Laarous
  {
    id: 'marrakech:mellah->riad-laarous',
    cityId: 'marrakech',
    fromNeighborhood: 'Mellah',
    toNeighborhood: 'Riad Laarous',
    bidirectional: true,
    summary:
      'Connects the southern Mellah quarter with residential Riad Laarous in the northwestern Medina (~2.1 km). Petit taxis loop around the walls to Place Riad Laarous Car Park in 10–15 minutes, followed by a 2–5 minute walk into the derbs.', //,,
    estimatedDistanceKm: 2.1,
    options: [
      {
        id: 'mellah-riadlaarous-petit-taxi',
        mode: 'petit-taxi',
        label: 'Beige Petit Taxi to Place Riad Laarous',
        recommended: true,
        tag: 'Best Overall',
        price: {
          currency: 'MAD',
          min: 15,
          max: 25,
          unit: 'per-ride',
          meterExpected: true,
          priceNote:
            'Metered daytime fare runs 15–22 MAD. Tourist quotes at Place des Ferblantiers often start at 40–50 MAD; some drivers prefer dropping at Bab Doukkala rather than squeezing into Rue El Gza.', //,,
          nightSurchargeNote: '+50% legal surcharge after 20:00 (22–38 MAD metered).', //,
        },
        durationMinutes: { min: 10, max: 16 },
        distanceKm: 2.7,
        comfort: 3,
        availability: 'always',
        info: 'Drives around the western perimeter via Koutoubia and Bab Doukkala into Rue El Gza to Place Riad Laarous Car Park, leaving a short final walk.', //,,
        pickupPoint: 'Place des Ferblantiers or Avenue Houmane El Fetouaki (Mellah)',
        dropoffPoint: 'Place Riad Laarous Car Park (or Bab Doukkala Gate)',
        guideSteps: [
          {
            stepNumber: 1,
            title: 'Hail a Moving Taxi on Avenue Houmane El Fetouaki',
            description:
              'Ask for "Place Riad Laarous, compteur s\'il vous plaît." If the driver refuses to enter the narrow Rue El Gza street, Bab Doukkala is an alternative drop-off 6–8 min away on foot.', //,
            landmarkOrStop: 'Avenue Houmane El Fetouaki',
          },
          {
            stepNumber: 2,
            title: 'Walk the Last 150–300m from Place Riad Laarous',
            description:
              'Most Riad Laarous guesthouses sit 2–5 min on foot off the car park square down pedestrian-only derbs.', //,
            landmarkOrStop: 'Place Riad Laarous Car Park',
          },
        ],
        advices: [
          {
            id: 'mrl-fake-guides',
            type: 'scam-alert',
            title: 'Unofficial "Guides" at Place Riad Laarous',
            message:
              'Youths waiting at Place Riad Laarous or Bab Doukkala often offer to walk you to your riad and then demand 50–100 MAD. Have your riad send a staff member or use an offline map.', //,,
          },
        ],
      },
      {
        id: 'mellah-riadlaarous-walk',
        mode: 'walk',
        label: 'Walk via Jemaa el-Fna & Dar El Bacha',
        tag: 'Cheapest',
        price: {
          currency: 'MAD',
          fixed: 0,
          unit: 'per-person',
        },
        durationMinutes: { min: 24, max: 32 },
        distanceKm: 2.0,
        comfort: 3,
        availability: 'always',
        info: 'Direct pedestrian route through Riad Zitoun el Jdid, Jemaa el-Fna, Rue Mouassine, and past Dar El Bacha into Riad Laarous.', //,
        pickupPoint: 'Mellah (Place des Ferblantiers)',
        dropoffPoint: 'Riad Laarous',
        advices: [
          {
            id: 'mrl-night-walk',
            type: 'night',
            title: 'Quiet Residential Alleys Late at Night',
            message:
              'Deep derbs in Riad Laarous get very quiet and dimly lit after 22:00. Take a taxi to Place Riad Laarous or Bab Doukkala late at night rather than walking across the whole Medina.', //,
          },
        ],
      },
      {
        id: 'mellah-riadlaarous-ride-app',
        mode: 'ride-app',
        label: 'Uber / InDrive to Place Riad Laarous',
        price: {
          currency: 'MAD',
          min: 22,
          max: 38,
          unit: 'per-ride',
          meterExpected: false,
          priceNote:
            'Pin Place Riad Laarous Car Park or Bab Doukkala; drivers will not navigate deep narrow alleys.', //,
        },
        durationMinutes: { min: 11, max: 18 },
        distanceKm: 2.7,
        comfort: 4,
        availability: 'frequent',
        operatorsOrApps: ['InDrive', 'Uber', 'Roby'], //,
        pickupPoint: 'Place des Ferblantiers / Bahia Palace roadside',
        dropoffPoint: 'Place Riad Laarous Car Park',
      },
    ],
    categoryNotes: {
      stays: 'Ideal if switching between a palace-area stay and a calmer residential riad; arrange a riad pickup at Place Riad Laarous Car Park for luggage.', //,,
      eats: 'Riad Laarous offers quiet courtyard dinners and local bakeries; take a cab back to Mellah after dinner.', //,
      'things-to-do': 'Pair the walk with Dar El Bacha (Musée des Confluences) and Le Jardin Secret en route.', //,,
      shops: 'Rue Dar El Bacha along the approach has upscale antiques, kaftans, and ceramics.', //
    },
  },

  // 49. Mellah <-> Kaat Benahid
  {
    id: 'marrakech:mellah->kaat-benahid',
    cityId: 'marrakech',
    fromNeighborhood: 'Mellah',
    toNeighborhood: 'Kaat Benahid',
    bidirectional: true,
    summary:
      'Kaat Benahid lies deep in the oldest heart of the northern Medina near Ben Youssef Madrasa (~1.7 km north of Mellah). Walking straight through the Medina takes 18–25 minutes and is usually faster than taking a taxi around the outer walls to Place Moukef.', //,,,
    estimatedDistanceKm: 1.7,
    options: [
      {
        id: 'mellah-kaatbenahid-walk',
        mode: 'walk',
        label: 'Walk via Riad Zitoun, Rahba Kedima & Ben Youssef',
        recommended: true,
        tag: 'Best Overall',
        price: {
          currency: 'MAD',
          fixed: 0,
          unit: 'per-person',
        },
        durationMinutes: { min: 18, max: 25 }, //,
        distanceKm: 1.7,
        comfort: 3,
        availability: 'always',
        info: 'Direct north-south spine inside the Medina passing Bahia Palace, Riad Zitoun el Jdid, Rahba Kedima (Spice Square), and Ben Youssef Madrasa.', //,,
        pickupPoint: 'Mellah (Place des Ferblantiers / Bahia Palace)',
        dropoffPoint: 'Kaat Benahid (Ben Youssef Madrasa / Marrakech Museum)',
        guideSteps: [
          {
            stepNumber: 1,
            title: 'Head North Past Bahia Palace',
            description:
              'Walk past the Bahia Palace entrance up Rue Riad Zitoun el Jdid toward the central souks.', //,
            landmarkOrStop: 'Bahia Palace / Riad Zitoun el Jdid',
          },
          {
            stepNumber: 2,
            title: 'Continue Past Rahba Kedima Into the Souks',
            description:
              'Cross toward Rahba Kedima (Spice Square) and follow signs for Medersa Ben Youssef and Musée de Marrakech.', //,
            landmarkOrStop: 'Rahba Kedima / Souks',
          },
          {
            stepNumber: 3,
            title: 'Enter Kaat Benahid',
            description:
              'Once at Place Ben Youssef, Kaat Benahid\'s historic riads and fondouks fan out immediately to the east and north.', //,,
            landmarkOrStop: 'Place Ben Youssef / Rue Kaat Benahid',
          },
        ],
        advices: [
          {
            id: 'mkb-offline-map',
            type: 'tip',
            title: 'Download Offline Maps Before Entering Kaat Benahid',
            message:
              'GPS bounces in narrow covered lanes around Ben Youssef and Kaat Benahid. Save your exact riad pin offline and ask shopkeepers—not random loiterers—if you need directions.', //,,
          },
        ],
      },
      {
        id: 'mellah-kaatbenahid-petit-taxi',
        mode: 'petit-taxi',
        label: 'Beige Petit Taxi to Place Moukef or Bab Debbagh',
        tag: 'With Luggage',
        price: {
          currency: 'MAD',
          min: 14,
          max: 24,
          unit: 'per-ride',
          meterExpected: true,
          priceNote:
            'Metered fare around the eastern ramparts is ~14–22 MAD by day (often quoted 35–50 MAD flat at ranks). You must walk the final 250–500m (3–8 min) from Place Moukef or Bab Debbagh.', //,,,
          nightSurchargeNote: '+50% legal surcharge after 20:00 (21–36 MAD metered).', //,
        },
        durationMinutes: { min: 12, max: 20 },
        distanceKm: 2.8,
        comfort: 3,
        availability: 'always',
        info: 'Vehicles loop outside the eastern walls via Bab Aghmat and Bab Aylan to Place El Moukef (Naji parking) or Bab Debbagh; a few lanes near Rue Kaat Benahid allow brief drops.', //,,
        pickupPoint: 'Place des Ferblantiers / Bahia Palace road',
        dropoffPoint: 'Place El Moukef (Ben Youssef side) or Bab Debbagh',
        advices: [
          {
            id: 'mkb-tannery-scam',
            type: 'scam-alert',
            title: 'Bab Debbagh Tannery Mint Scam',
            message:
              'If dropped at Bab Debbagh, touts will hand you a sprig of mint and insist on showing you the tanneries "for free" before demanding 100 MAD. Politely decline and walk straight toward Kaat Benahid.', //
          },
        ],
      },
      {
        id: 'mellah-kaatbenahid-ride-app',
        mode: 'ride-app',
        label: 'InDrive / Uber to Place Moukef',
        price: {
          currency: 'MAD',
          min: 20,
          max: 35,
          unit: 'per-ride',
          meterExpected: false,
          priceNote:
            'Set your destination pin to Place El Moukef (Naji Parking) or Bab Debbagh rather than an interior derb.', //,
        },
        durationMinutes: { min: 12, max: 20 },
        distanceKm: 2.8,
        comfort: 4,
        availability: 'frequent',
        operatorsOrApps: ['InDrive', 'Uber', 'Roby'], //,
        pickupPoint: 'Avenue Houmane El Fetouaki (Mellah)',
        dropoffPoint: 'Place El Moukef / Naji Parking',
      },
    ],
    categoryNotes: {
      stays: 'Kaat Benahid riads are deep in pedestrian alleys—arrange a staff member to meet you at Place Moukef with a luggage cart (20–40 MAD tip).', //,,
      eats: 'Historic courtyard restaurants and cooking schools (e.g., around Kaat Benahid and Ben Youssef) are easiest to reach on foot by day, or by taxi to Place Moukef at night.', //,
      'things-to-do': 'Direct connection between Mellah palaces and Ben Youssef Madrasa, Marrakech Museum, Almoravid Koubba, and Maison de la Photographie.', //,,
      shops: 'Passes directly through the spice, lantern, metalwork, and leather souks.', //,
    },
  },

  // 50. Mellah <-> Guéliz
  {
    id: 'marrakech:mellah->gueliz',
    cityId: 'marrakech',
    fromNeighborhood: 'Mellah',
    toNeighborhood: 'Guéliz',
    bidirectional: true,
    summary:
      'Links the historic southeastern Medina (Mellah) with Marrakech\'s modern Ville Nouvelle (Guéliz, ~3.7 km northwest). A metered petit taxi or ride-app takes 12–20 minutes, while orange city buses run for 5 MAD and the walk along Avenue Mohammed V takes ~45–50 minutes.', //,,
    estimatedDistanceKm: 3.7,
    options: [
      {
        id: 'mellah-gueliz-petit-taxi',
        mode: 'petit-taxi',
        label: 'Beige Petit Taxi (Metered)',
        recommended: true,
        tag: 'Best Overall',
        price: {
          currency: 'MAD',
          min: 18,
          max: 30,
          unit: 'per-ride',
          meterExpected: true,
          priceNote:
            'Fair daytime metered fare is 15–30 MAD (around 20–25 MAD to Place du 16 Novembre / Carré Eden). Parked cabs outside Bahia Palace, Place des Ferblantiers, or Carré Eden frequently quote 50–80 MAD—hail a moving cab 100m up the street.', //,,
          nightSurchargeNote: '+50% legal surcharge after 20:00 (27–45 MAD metered).', //,
        },
        durationMinutes: { min: 12, max: 20 }, //,
        distanceKm: 4.0,
        comfort: 3,
        availability: 'always',
        info: 'Fastest door-to-gate ride via Avenue Houmane El Fetouaki, Koutoubia, and straight up Avenue Mohammed V into Guéliz.', //,
        pickupPoint: 'Avenue Houmane El Fetouaki (Mellah / Bahia) or Place du 16 Novembre (Guéliz)',
        dropoffPoint: 'Place du 16 Novembre / Carré Eden (Guéliz) or Place des Ferblantiers (Mellah)',
        guideSteps: [
          {
            stepNumber: 1,
            title: 'Avoid Stationary Ranks at Bahia or Carré Eden',
            description:
              'Walk 100m away from parked tourist cabs onto Avenue Houmane El Fetouaki (in Mellah) or Avenue Mohammed V / Avenue Hassan II (in Guéliz).', //
            landmarkOrStop: 'Avenue Houmane El Fetouaki / Avenue Mohammed V',
          },
          {
            stepNumber: 2,
            title: 'Insist on the Compteur Before Closing the Door',
            description:
              'Say "Place du 16 Novembre / Carré Eden, compteur s\'il vous plaît" (or "Place des Ferblantiers / Palais Bahia" on the return). If refused, wave down the next cab.', //,,
          },
        ],
        advices: [
          {
            id: 'mg-rush-hour',
            type: 'tip',
            title: 'Allow Extra Time During 18:00–20:30 Traffic',
            message:
              'Avenue Mohammed V and the Koutoubia roundabouts bottleneck around sunset and dinner time; idle waiting ticks up the meter slightly (~0.50 MAD/min) and can stretch the ride to 25 minutes.', //,
          },
        ],
      },
      {
        id: 'mellah-gueliz-ride-app',
        mode: 'ride-app',
        label: 'Uber / InDrive / Roby',
        tag: 'No Haggling',
        price: {
          currency: 'MAD',
          min: 25,
          max: 45,
          unit: 'per-ride',
          meterExpected: false,
          priceNote:
            'Upfront pricing (UberX/UberXL accepts cards; InDrive and Roby cash). Prices can climb to 50–65 MAD during peak evening hours or if traffic detours occur.', //,,
        },
        durationMinutes: { min: 12, max: 22 },
        distanceKm: 4.0,
        comfort: 4,
        availability: 'frequent',
        operatorsOrApps: ['Uber', 'InDrive', 'Roby'], //,,
        pickupPoint: 'Place des Ferblantiers roadside (Mellah) or any Guéliz street',
        dropoffPoint: 'Carré Eden / Place du 16 Novembre / Mellah Edge',
      },
      {
        id: 'mellah-gueliz-bus',
        mode: 'city-bus',
        label: 'Marrakech Hafila City Bus (Via Koutoubia)',
        tag: 'Cheapest',
        price: {
          currency: 'MAD',
          fixed: 5,
          unit: 'per-person',
          priceNote:
            '5 MAD cash to driver on regular orange SGTUPM/Hafila lines (e.g., Line 1 / city lines between Arset El Bilk, Bab Doukkala, and Guéliz). Avoid Airport Line 19 for short hops as it charges a flat 30 MAD.', //,,
        },
        durationMinutes: { min: 22, max: 35 },
        distanceKm: 4.0,
        comfort: 2,
        availability: 'daytime-only',
        operatorsOrApps: ['SGTUPM / Marrakech Hafila (formerly Alsa)'], //,
        pickupPoint: 'Arset El Bilk (Koutoubia, 10 min walk from Mellah) or Avenue Mohammed V (Guéliz)',
        dropoffPoint: 'Place du 16 Novembre / Carré Eden or Koutoubia',
        advices: [
          {
            id: 'mg-bus-night',
            type: 'night',
            title: 'No Late-Night City Buses',
            message:
              'Late-night city bus lines were withdrawn after the December 2025 operator changeover—plan on a petit taxi or ride-app after 21:00.', //,
          },
        ],
      },
      {
        id: 'mellah-gueliz-walk',
        mode: 'walk',
        label: 'Walk via Koutoubia & Avenue Mohammed V',
        price: {
          currency: 'MAD',
          fixed: 0,
          unit: 'per-person',
        },
        durationMinutes: { min: 45, max: 55 }, //,
        distanceKm: 3.7,
        comfort: 3,
        availability: 'always',
        info: 'Straightforward paved walk past Koutoubia Gardens, Cyber Park, and up wide tree-lined Avenue Mohammed V.', //,
        pickupPoint: 'Mellah (Place des Ferblantiers)',
        dropoffPoint: 'Place du 16 Novembre (Guéliz)',
      },
      {
        id: 'mellah-gueliz-caleche',
        mode: 'caleche',
        label: 'Horse-Drawn Calèche (Scenic Ride)',
        price: {
          currency: 'MAD',
          min: 150,
          max: 250,
          unit: 'per-car',
          meterExpected: false,
          priceNote:
            'No official fixed tariff; operators typically quote 150–250 MAD per carriage (up to 4 passengers) for an hour-long ride or point-to-point scenic transfer. Agree total price and route before boarding.', //,,
        },
        durationMinutes: { min: 25, max: 40 },
        distanceKm: 4.0,
        comfort: 3,
        availability: 'frequent',
        pickupPoint: 'Square de Foucauld / Koutoubia / Place des Ferblantiers',
        dropoffPoint: 'Place du 16 Novembre / Avenue Mohammed V (Guéliz)',
        advices: [
          {
            id: 'mg-caleche-welfare',
            type: 'etiquette',
            title: 'Choose Cooler Hours and Inspect the Carriage',
            message:
              'Avoid midday summer heat for horse welfare, confirm the price is per carriage (not per person), and expect slow speeds in boulevard traffic.', //,
          },
        ],
      },
    ],
    categoryNotes: {
      stays: 'Best route if splitting a stay between a traditional Mellah riad and a modern Guéliz hotel with elevator access; book a petit taxi or Uber.', //,
      eats: 'Guéliz stays open late with licensed restaurants, rooftops, and cafés; use a metered taxi or Uber/InDrive returning to Place des Ferblantiers at night.', //,
      'things-to-do': 'Connects the Medina\'s royal palaces with Guéliz galleries, Théâtre Royal, and onward walks to Jardin Majorelle.', //,,
      shops: 'Transition from traditional Mellah spice/tin markets to Guéliz fixed-price concept stores, Carré Eden mall, and pharmacies.', //,
    },
  },
];

// C) Include if researching City-to-City Routes
export const RESEARCHED_CITY_TO_CITY_ROUTES: CityToCityRoute[] = [];






import type {
  CityTransportProfile,
  NeighborhoodZoneGroup,
  NeighborhoodRoute,
  CityToCityRoute,
} from '../schema';

// A) Include if researching a City Profile
export const RESEARCHED_CITY_PROFILE: Record<string, CityTransportProfile> = {};

// B) Include if researching Neighborhood Zones & Intra-City Routes
export const RESEARCHED_NEIGHBORHOOD_ZONES: NeighborhoodZoneGroup[] = [
  {
    id: 'marrakech-hivernage',
    cityId: 'marrakech',
    zoneName: 'Hivernage',
    neighborhoods: ['Hivernage'],
    carAccess: 'full', //
    nearestDropOffGates: [
      'Avenue Echouhada (La Mamounia / Bab Jdid)',
      'Palais des Congrès / Avenue Mohammed VI',
      'Menara Mall',
      'Théâtre Royal / ONCF Train Station Edge',
    ], //
    zoneNotes:
      'Upscale hotel, dining, and nightlife district west of the Medina walls with wide tree-lined boulevards and full reception-door car and taxi access.', //
  },
  {
    id: 'marrakech-majorelle-semlalia-victor-hugo',
    cityId: 'marrakech',
    zoneName: 'North-West Ville Nouvelle (Majorelle, Semlalia & Victor Hugo)',
    neighborhoods: ['Majorelle', 'Semlalia', 'Victor Hugo'],
    carAccess: 'full', //
    nearestDropOffGates: [
      'Jardin Majorelle / Rue Yves Saint Laurent',
      'Place Semlalia / Faculté des Sciences',
      'Lycée Victor Hugo / Institut Français',
      'Avenue Abdelkrim El Khattabi',
    ], //
    zoneNotes:
      'Adjacent modern districts north and northwest of central Guéliz with full vehicle access. Jardin Majorelle sits on Rue Yves Saint Laurent (heavy tourist taxi and police presence), while Semlalia and Victor Hugo are calmer residential and university/school quarters.', //
  },
  {
    id: 'marrakech-palmeraie',
    cityId: 'marrakech',
    zoneName: 'Palmeraie (Annakhil / North-East Oasis)',
    neighborhoods: ['Palmeraie'],
    carAccess: 'full', //
    nearestDropOffGates: [
      'Circuit de la Palmeraie (Main Resort Gates)',
      'Bab Atlas / PalmGolf Area',
      'Dar Debbagh / Aïn Itti Edge (City Bus Edge)',
    ], //
    zoneNotes:
      'Sprawling palm-grove resort and villa zone starting ~5 km northeast of the Medina and stretching 12–15 km out. Many villas sit down unmarked sandy lanes requiring exact GPS pins, and return ride-app or metered taxis are sparse compared to central Marrakech.', //
  },
  {
    id: 'marrakech-targa',
    cityId: 'marrakech',
    zoneName: 'Targa (Western Villa Suburb)',
    neighborhoods: ['Targa'],
    carAccess: 'full', //
    nearestDropOffGates: [
      'Carrefour Targa / Route de Targa',
      'Targa Entrance (Avenue de la 4ème DMM)',
      'Gated Villa Residences (Drop at Security Gate)',
    ], //
    zoneNotes:
      'Green residential villa and international-school suburb ~7–9 km west of the Medina along Route de Targa. Easy car access, though gated compounds require the residence name or gate pin and cruising petit taxis thin out inside quiet side streets.', //
  },
];

export const RESEARCHED_NEIGHBORHOOD_ROUTES: NeighborhoodRoute[] = [
  // 51. Mellah <-> Hivernage
  {
    id: 'marrakech:mellah->hivernage',
    cityId: 'marrakech',
    fromNeighborhood: 'Mellah',
    toNeighborhood: 'Hivernage',
    bidirectional: true,
    summary:
      'Short 2.5 km east-west trip skirting the southern Medina walls past Koutoubia and Bab Jdid into Marrakech\'s luxury hotel and nightlife quarter. A metered petit taxi takes 7–13 minutes (15–25 MAD day), while walking takes 28–35 minutes.', //
    estimatedDistanceKm: 2.5,
    options: [
      {
        id: 'mellah-hivernage-petit-taxi',
        mode: 'petit-taxi',
        label: 'Beige Petit Taxi (Via Avenue Houmane El Fetouaki)',
        recommended: true,
        tag: 'Best Overall',
        price: {
          currency: 'MAD',
          min: 15,
          max: 25,
          unit: 'per-ride',
          meterExpected: true,
          priceNote:
            'Metered daytime fare is ~15–22 MAD (around 25–40 MAD if you accept a typical tourist flat quote). Outside Hivernage nightclubs, casinos, and luxury hotels after midnight, drivers routinely refuse the meter and demand 50–100 MAD.', //
          nightSurchargeNote: '+50% legal surcharge after 20:00 (22–38 MAD metered).', //
        },
        durationMinutes: { min: 7, max: 13 }, //
        distanceKm: 2.6,
        comfort: 3,
        availability: 'always',
        info: 'Direct ride west along Avenue Houmane El Fetouaki past Koutoubia Mosque and Bab Jdid onto Avenue Echouhada or Avenue Mohammed VI.',
        pickupPoint: 'Avenue Houmane El Fetouaki (Mellah) or Avenue Mohammed VI (Hivernage)',
        dropoffPoint: 'Hotel / Restaurant Reception (Hivernage) or Place des Ferblantiers (Mellah)',
        guideSteps: [
          {
            stepNumber: 1,
            title: 'Hail a Moving Cab Away from Hotel or Palace Ranks',
            description:
              'In Mellah, walk onto Avenue Houmane El Fetouaki; in Hivernage, step 50–100m away from hotel or club doors onto Avenue Echouhada or Avenue Mohammed VI and ask for the compteur.', //
            landmarkOrStop: 'Avenue Houmane El Fetouaki / Avenue Mohammed VI',
          },
          {
            stepNumber: 2,
            title: 'Confirm Your Drop-Off Landmark',
            description:
              'Name the specific hotel or mall (e.g., La Mamounia, Palais des Congrès, Menara Mall) or Place des Ferblantiers / Bahia Palace on the return.', //
          },
        ],
        advices: [
          {
            id: 'mh-late-night-clubs',
            type: 'night',
            title: 'Late-Night Club Exit Markups',
            message:
              'Drivers parked outside Hivernage clubs and casinos between 00:00 and 04:00 rarely turn on the meter and quote 60–100 MAD back to the Medina. Walk onto Avenue Mohammed VI or use Uber/InDrive.', //
          },
        ],
      },
      {
        id: 'mellah-hivernage-ride-app',
        mode: 'ride-app',
        label: 'Uber / InDrive / Roby',
        tag: 'Late Night Option',
        price: {
          currency: 'MAD',
          min: 22,
          max: 40,
          unit: 'per-ride',
          meterExpected: false,
          priceNote:
            'Upfront pricing (Uber accepts cards; InDrive cash). Particularly useful late at night from Hivernage when street cabs refuse the meter; step away from taxi ranks when ordering InDrive.', //
        },
        durationMinutes: { min: 8, max: 14 },
        distanceKm: 2.6,
        comfort: 4,
        availability: 'frequent',
        operatorsOrApps: ['Uber', 'InDrive', 'Roby'], //
        pickupPoint: 'Avenue Houmane El Fetouaki (Mellah) or Hivernage side streets',
        dropoffPoint: 'Hivernage hotel/venue or Place des Ferblantiers',
      },
      {
        id: 'mellah-hivernage-walk',
        mode: 'walk',
        label: 'Walk Past Koutoubia & Bab Jdid',
        tag: 'Cheapest',
        price: {
          currency: 'MAD',
          fixed: 0,
          unit: 'per-person',
        },
        durationMinutes: { min: 28, max: 35 }, //
        distanceKm: 2.5,
        comfort: 4,
        availability: 'always',
        info: 'Flat, scenic paved walk along the ramparts past El Badi, Koutoubia Gardens, and La Mamounia into Hivernage.', //
        pickupPoint: 'Mellah (Place des Ferblantiers)',
        dropoffPoint: 'Avenue Echouhada / Menara Mall (Hivernage)',
      },
      {
        id: 'mellah-hivernage-bus',
        mode: 'city-bus',
        label: 'Marrakech Hafila City Bus (From Koutoubia / Arset El Bilk)',
        price: {
          currency: 'MAD',
          fixed: 5,
          unit: 'per-person',
          priceNote:
            '5 MAD cash to driver on regular orange city buses (Lines 11, 12, 18, 20 serve Menara Mall / Avenue Mohammed VI). Avoid Airport Express Line 19 unless willing to pay its 30 MAD flat rate.', //
        },
        durationMinutes: { min: 18, max: 28 },
        distanceKm: 2.6,
        comfort: 2,
        availability: 'daytime-only',
        operatorsOrApps: ['SGTUPM / Marrakech Hafila (formerly Alsa)'], //
        pickupPoint: 'Arset El Bilk (10 min walk from Mellah)',
        dropoffPoint: 'Menara Mall / Avenue Mohammed VI',
      },
    ],
    categoryNotes: {
      stays: 'Hivernage hotels offer full driveway drop-off right to reception; an easy 10-minute hop from Mellah riads.', //
      eats: 'Hivernage is Marrakech\'s hub for upscale dining, lounges, and nightlife; take a taxi or Uber back to Place des Ferblantiers after dark.', //
      'things-to-do': 'Close to Menara Gardens, Palais des Congrès, and Koutoubia Gardens along the way.', //
      shops: 'Menara Mall on Avenue Mohammed VI offers air-conditioned boutiques, Carrefour supermarket, and cafés.', //
    },
  },

  // 52. Mellah <-> Majorelle
  {
    id: 'marrakech:mellah->majorelle',
    cityId: 'marrakech',
    fromNeighborhood: 'Mellah',
    toNeighborhood: 'Majorelle',
    bidirectional: true,
    summary:
      'Connects Mellah in the southern Medina to Jardin Majorelle and the Yves Saint Laurent Museum just north of Guéliz (~4.2 km). Metered petit taxis take 12–20 minutes (20–30 MAD), while drivers parked right at Majorelle\'s gate are notorious for refusing meters and quoting 50–100 MAD.', //
    estimatedDistanceKm: 4.2,
    options: [
      {
        id: 'mellah-majorelle-petit-taxi',
        mode: 'petit-taxi',
        label: 'Beige Petit Taxi (Metered)',
        recommended: true,
        tag: 'Best Overall',
        price: {
          currency: 'MAD',
          min: 20,
          max: 32,
          unit: 'per-ride',
          meterExpected: true,
          priceNote:
            'Fair metered fare is 20–30 MAD by day. Drivers waiting directly outside Jardin Majorelle or Bahia Palace almost always refuse the meter and ask 50–80 MAD; walk 2–5 minutes west toward Boulevard Yaacoub El Mansour or Avenue Allal El Fassi to hail a moving cab.', //
          nightSurchargeNote: '+50% legal surcharge after 20:00 (30–48 MAD metered).', //
        },
        durationMinutes: { min: 12, max: 20 }, //
        distanceKm: 4.4,
        comfort: 3,
        availability: 'always',
        info: 'Fastest way to reach Jardin Majorelle\'s timed entry slot without draining energy walking across town before sightseeing.', //
        pickupPoint: 'Avenue Houmane El Fetouaki (Mellah) or Boulevard Yaacoub El Mansour (near Majorelle)',
        dropoffPoint: 'Rue Yves Saint Laurent (Jardin Majorelle) or Place des Ferblantiers',
        guideSteps: [
          {
            stepNumber: 1,
            title: 'Book Your Timed Majorelle Ticket Online First',
            description:
              'Jardin Majorelle tickets are sold online only with a timed QR code—do not travel there hoping to buy at the gate.', //
            landmarkOrStop: 'Jardin Majorelle Entrance (Rue Yves Saint Laurent)',
          },
          {
            stepNumber: 2,
            title: 'Walk Away From the Majorelle Gate Rank on the Return',
            description:
              'When leaving Majorelle, walk west toward Boulevard Yaacoub El Mansour or Avenue Allal El Fassi before hailing a moving cab or requesting a ride-app.', //
            landmarkOrStop: 'Boulevard Yaacoub El Mansour / Avenue Allal El Fassi',
          },
        ],
        advices: [
          {
            id: 'mm-police-taxis-gate',
            type: 'warning',
            title: 'Heavy Taxi & Police Presence at Majorelle Gate',
            message:
              'Avoid ordering InDrive right in front of the Jardin Majorelle entrance—Reddit travelers report frequent police checks and hostility from waiting petit taxis. Walk 5–10 minutes west first.', //
          },
        ],
      },
      {
        id: 'mellah-majorelle-ride-app',
        mode: 'ride-app',
        label: 'Uber / Roby / InDrive',
        tag: 'No Haggling',
        price: {
          currency: 'MAD',
          min: 28,
          max: 45,
          unit: 'per-ride',
          meterExpected: false,
          priceNote:
            'Uber (licensed VTC) and Roby (licensed taxis) work smoothly; for InDrive, walk a couple of blocks west away from the Majorelle tourist gate before booking.', //
        },
        durationMinutes: { min: 12, max: 22 },
        distanceKm: 4.4,
        comfort: 4,
        availability: 'frequent',
        operatorsOrApps: ['Uber', 'InDrive', 'Roby'], //
        pickupPoint: 'Avenue Houmane El Fetouaki (Mellah) or side street west of Majorelle',
        dropoffPoint: 'Rue Yves Saint Laurent (near Jardin Majorelle)',
      },
      {
        id: 'mellah-majorelle-bus',
        mode: 'city-bus',
        label: 'Marrakech Hafila City Bus (Lines 11, 12, 15, 18)',
        tag: 'Cheapest',
        price: {
          currency: 'MAD',
          fixed: 5,
          unit: 'per-person',
          priceNote: '5 MAD cash to driver; drops at Ben Tbib or Alfa 2000 stops (2–6 min walk to the garden).', //
        },
        durationMinutes: { min: 25, max: 38 },
        distanceKm: 4.5,
        comfort: 2,
        availability: 'daytime-only',
        operatorsOrApps: ['SGTUPM / Marrakech Hafila (formerly Alsa)'], //
        pickupPoint: 'Arset El Bilk / Jemaa el-Fna bus stops (10 min walk from Mellah)',
        dropoffPoint: 'Ben Tbib (2 min walk) or Alfa 2000 (6 min walk from Majorelle)', //
      },
      {
        id: 'mellah-majorelle-walk',
        mode: 'walk',
        label: 'Walk Through Medina or Via Bab Doukkala',
        price: {
          currency: 'MAD',
          fixed: 0,
          unit: 'per-person',
        },
        durationMinutes: { min: 45, max: 55 }, //
        distanceKm: 4.0,
        comfort: 2,
        availability: 'always',
        info: 'Long urban walk either through the northern Medina to Bab Doukkala and north up Avenue Yacoub El Marini, or via Avenue Mohammed V; tiring in summer heat.', //
        pickupPoint: 'Mellah (Place des Ferblantiers)',
        dropoffPoint: 'Jardin Majorelle',
      },
    ],
    categoryNotes: {
      stays: 'Small boutique hotels and apartments surround Majorelle with quiet residential street drop-offs.',
      eats: 'Rue Yves Saint Laurent and neighboring Guéliz blocks have popular brunch cafés and bistros for post-museum lunches.',
      'things-to-do': 'Major cultural route linking Bahia/El Badi Palaces with Jardin Majorelle, Pierre Bergé Berber Museum, and Musée Yves Saint Laurent (closed Wednesdays).', //
      shops: '33 Rue Majorelle and surrounding concept boutiques offer fixed-price Moroccan design, textiles, and ceramics right opposite the garden.',
    },
  },

  // 53. Mellah <-> Palmeraie
  {
    id: 'marrakech:mellah->palmeraie',
    cityId: 'marrakech',
    fromNeighborhood: 'Mellah',
    toNeighborhood: 'Palmeraie',
    bidirectional: true,
    summary:
      'Travels 8–14 km northeast from the southern Medina to the sprawling Palmeraie oasis resorts, villas, and quad-biking grounds. Unlike central city hops, many petit taxis refuse outer Palmeraie or demand flat rates, making negotiated grand taxis, Uber, or resort transfers (100–200 MAD) the real-world norm.', //
    estimatedDistanceKm: 10.5,
    options: [
      {
        id: 'mellah-palmeraie-grand-taxi',
        mode: 'grand-taxi',
        label: 'Private Grand Taxi (Negotiated) or Hotel Transfer',
        recommended: true,
        tag: 'Best Overall',
        price: {
          currency: 'MAD',
          min: 80,
          max: 180,
          unit: 'per-car',
          meterExpected: false,
          priceNote:
            'No meter; agree the fare before loading bags. Fair negotiated price is 80–120 MAD for inner Palmeraie and 120–180 MAD for outer resorts; however, taxis waiting outside Palmeraie hotels routinely demand 150–200 MAD back to the Medina.', //
          nightSurchargeNote: 'Expect 150–220 MAD late at night or for deep unmarked villas.', //
        },
        durationMinutes: { min: 20, max: 35 }, //
        distanceKm: 11.0,
        comfort: 4,
        availability: 'always',
        info: 'Grand taxis (up to 6 passengers) handle outer Palmeraie reliably and are essential for groups or resorts far beyond the city boundary.', //
        pickupPoint: 'Bab Doukkala / Bab Ghmat Grand Taxi Stands or Place des Ferblantiers',
        dropoffPoint: 'Palmeraie Resort Gate or Exact Villa GPS Pin', //
        guideSteps: [
          {
            stepNumber: 1,
            title: 'Send an Exact Pin—Never Just "Palmeraie"',
            description:
              'The Palmeraie covers tens of square kilometers. Specify the resort name (e.g., Iberostar, Club Med, PalmGolf) or share a WhatsApp/Maps pin for private villas down unpaved tracks.', //
            landmarkOrStop: 'Circuit de la Palmeraie',
          },
          {
            stepNumber: 2,
            title: 'Arrange Your Return Ride in Advance',
            description:
              'Cruising cabs do not pass down quiet Palmeraie villa lanes. Confirm whether your driver can pick you up at a set time or budget 150–200 MAD for a hotel-called taxi.', //
          },
        ],
      },
      {
        id: 'mellah-palmeraie-petit-taxi',
        mode: 'petit-taxi',
        label: 'Beige Petit Taxi (Inner Palmeraie / Negotiated)',
        price: {
          currency: 'MAD',
          min: 60,
          max: 150,
          unit: 'per-ride',
          meterExpected: false,
          priceNote:
            'Petit taxis are officially restricted to Marrakech\'s urban perimeter. Some drivers accept inner-Palmeraie trips for 60–100 MAD negotiated (or metered ~45–70 MAD), while many refuse deeper resorts altogether or quote 150+ MAD.', //
          nightSurchargeNote: 'Rarely willing to use meters out to Palmeraie after 20:00; negotiate 100–180 MAD.',
        },
        durationMinutes: { min: 18, max: 30 },
        distanceKm: 9.5,
        comfort: 3,
        availability: 'limited',
        info: 'Viable heading outbound to the closer western edge of Palmeraie (max 3 passengers), but unreliable for getting picked up inside deep resorts.', //
        pickupPoint: 'Avenue Houmane El Fetouaki (Mellah)',
        dropoffPoint: 'Inner Palmeraie / Bab Atlas Edge',
      },
      {
        id: 'mellah-palmeraie-ride-app',
        mode: 'ride-app',
        label: 'Uber (Licensed VTC Vans) or InDrive',
        tag: 'No Haggling',
        price: {
          currency: 'MAD',
          min: 75,
          max: 160,
          unit: 'per-ride',
          meterExpected: false,
          priceNote:
            'Reddit travelers report Uber works legally in Marrakech (often dispatching black tourist vans) and costs much less than resort transfers, though drivers can be scarce deep in Palmeraie. InDrive is cheaper outbound, but drivers often ask high offers to drive out empty or drop outside resort gates.', //
        },
        durationMinutes: { min: 20, max: 35 },
        distanceKm: 11.0,
        comfort: 4,
        availability: 'limited',
        operatorsOrApps: ['Uber', 'InDrive'], //
        pickupPoint: 'Avenue Houmane El Fetouaki (Mellah) or outside Palmeraie resort gates',
        dropoffPoint: 'Palmeraie Resort / Villa',
        advices: [
          {
            id: 'mp-app-scarcity',
            type: 'warning',
            title: 'Harder to Get Return Pickups from Deep Resorts',
            message:
              'Travelers staying in Palmeraie frequently report long waits or zero available Uber/InDrive cars for the trip back to town—always have your hotel\'s taxi rate as a backup.', //
          },
        ],
      },
      {
        id: 'mellah-palmeraie-bus',
        mode: 'city-bus',
        label: 'Marrakech Hafila City Bus (Edge of Palmeraie Only)',
        tag: 'Cheapest',
        price: {
          currency: 'MAD',
          fixed: 5,
          unit: 'per-person',
          priceNote: '5 MAD cash to driver; only serves outer main roads (e.g., Line 2 from Jemaa el-Fna to Aïn Itti, or Lines 7/9/32 to Dar Debbagh / Douar Fekhara).', //
        },
        durationMinutes: { min: 35, max: 55 },
        distanceKm: 9.0,
        comfort: 2,
        availability: 'daytime-only',
        operatorsOrApps: ['SGTUPM / Marrakech Hafila (formerly Alsa)'], //
        pickupPoint: 'Jemaa el-Fna / Arset El Bilk or Bab Doukkala',
        dropoffPoint: 'Dar Debbagh / Douar Fekhara / Aïn Itti (Palmeraie Edge)', //
      },
      {
        id: 'mellah-palmeraie-private-transfer',
        mode: 'private-transfer',
        label: 'Pre-Booked Private Sedan / Minivan',
        tag: 'For Villas & Groups',
        price: {
          currency: 'MAD',
          min: 180,
          max: 350,
          unit: 'per-car',
          meterExpected: false,
          priceNote:
            'Typical round-trip or point-to-point hotel/agency transfer ranges 180–380 MAD depending on vehicle size and distance.', //
        },
        durationMinutes: { min: 20, max: 35 },
        distanceKm: 11.5,
        comfort: 5,
        availability: 'book-ahead',
        pickupPoint: 'Place des Ferblantiers (Mellah) or Palmeraie Villa',
        dropoffPoint: 'Door-to-Door Reception / Villa Gate',
      },
    ],
    advices: [
      {
        id: 'mp-tour-surcharge',
        type: 'tip',
        title: 'Check Activity & Tour Pickup Fees',
        message:
          'If staying in Palmeraie, many Marrakech day tours add a ~150 MAD pickup surcharge (whereas quad-bike/camel excursions in the Palmeraie itself normally include free pickup). Also note the tourist Hop-On Hop-Off Oasis Loop bus status has been uncertain in 2026—verify locally before relying on it.', //
      },
    ],
    categoryNotes: {
      stays: 'Resorts and private villas in Palmeraie offer pools and quiet space, but expect 150–200 MAD per trip each time you visit the Medina unless you rent a car or use hotel shuttles.', //
      eats: 'Palmeraie restaurants are spread inside resorts; confirm return transport with your server before 22:00.',
      'things-to-do': 'Top zone for sunset camel rides, quad biking, and golf; most activity operators include hotel transport from Mellah.', //
      shops: 'Few standalone shops outside hotel boutiques—do souk shopping in Mellah/Medina before heading out.',
    },
  },

  // 54. Mellah <-> Semlalia
  {
    id: 'marrakech:mellah->semlalia',
    cityId: 'marrakech',
    fromNeighborhood: 'Mellah',
    toNeighborhood: 'Semlalia',
    bidirectional: true,
    summary:
      'Travels ~4.8 km northwest from the southern Medina past Guéliz to Semlalia, a quiet residential and university district around Faculté des Sciences Semlalia. A metered petit taxi takes 14–22 minutes (22–34 MAD day), while city buses 13 and 16 serve the quarter for 5 MAD.', //
    estimatedDistanceKm: 4.8,
    options: [
      {
        id: 'mellah-semlalia-petit-taxi',
        mode: 'petit-taxi',
        label: 'Beige Petit Taxi (Metered)',
        recommended: true,
        tag: 'Best Overall',
        price: {
          currency: 'MAD',
          min: 22,
          max: 35,
          unit: 'per-ride',
          meterExpected: true,
          priceNote:
            'Metered daytime fare is ~22–32 MAD. Moving cabs along Avenue Abdelkrim El Khattabi or Avenue Prince Moulay Abdellah in Semlalia use meters reliably; from Mellah, walk out to Avenue Houmane El Fetouaki to avoid rank flat-quotes.', //
          nightSurchargeNote: '+50% legal surcharge after 20:00 (33–52 MAD metered).', //
        },
        durationMinutes: { min: 14, max: 22 },
        distanceKm: 5.0,
        comfort: 3,
        availability: 'always',
        info: 'Drives through Guéliz along Avenue Mohammed V and Avenue Prince Moulay Abdellah or Boulevard Abdelkrim El Khattabi directly into Semlalia.', //
        pickupPoint: 'Avenue Houmane El Fetouaki (Mellah) or Place Semlalia / Faculté des Sciences',
        dropoffPoint: 'Place Semlalia / Residential Address or Place des Ferblantiers',
        guideSteps: [
          {
            stepNumber: 1,
            title: 'Give the Driver a Clear Landmark',
            description:
              'Ask for "Place Semlalia" or "Faculté des Sciences Semlalia, compteur s\'il vous plaît" so the driver takes the direct Guéliz axis.', //
            landmarkOrStop: 'Faculté des Sciences Semlalia / Place Semlalia',
          },
          {
            stepNumber: 2,
            title: 'On the Return, Hail on Main Avenues',
            description:
              'Walk out to Avenue Prince Moulay Abdellah or Avenue Abdelkrim El Khattabi where beige petit taxis cruise frequently toward Guéliz and the Medina.', //
          },
        ],
      },
      {
        id: 'mellah-semlalia-ride-app',
        mode: 'ride-app',
        label: 'Uber / InDrive / Roby',
        tag: 'No Haggling',
        price: {
          currency: 'MAD',
          min: 30,
          max: 48,
          unit: 'per-ride',
          meterExpected: false,
          priceNote: 'Smooth pickups inside quiet Semlalia residential streets with little taxi-rank friction.', //
        },
        durationMinutes: { min: 14, max: 24 },
        distanceKm: 5.0,
        comfort: 4,
        availability: 'frequent',
        operatorsOrApps: ['Uber', 'InDrive', 'Roby'], //
        pickupPoint: 'Avenue Houmane El Fetouaki (Mellah) or Semlalia street address',
        dropoffPoint: 'Semlalia Apartment / Place Semlalia',
      },
      {
        id: 'mellah-semlalia-bus',
        mode: 'city-bus',
        label: 'Marrakech Hafila City Bus (Line 13 / Line 16)',
        tag: 'Cheapest',
        price: {
          currency: 'MAD',
          fixed: 5,
          unit: 'per-person',
          priceNote: '5 MAD cash to driver (or 10 MAD if transferring lines via Guéliz/Bab Doukkala).', //
        },
        durationMinutes: { min: 30, max: 45 },
        distanceKm: 5.2,
        comfort: 2,
        availability: 'daytime-only',
        operatorsOrApps: ['SGTUPM / Marrakech Hafila (formerly Alsa)'], //
        pickupPoint: 'Arset El Bilk / Guéliz Grande Poste (Line 16) or Bab Doukkala',
        dropoffPoint: 'Place Semlalia / Faculté des Sciences Semlalia', //
      },
      {
        id: 'mellah-semlalia-walk',
        mode: 'walk',
        label: 'Walk via Guéliz & Jardin Majorelle Edge',
        price: {
          currency: 'MAD',
          fixed: 0,
          unit: 'per-person',
        },
        durationMinutes: { min: 55, max: 65 },
        distanceKm: 4.8,
        comfort: 2,
        availability: 'always',
        info: 'Long urban walk of ~1 hour along Koutoubia and Avenue Mohammed V; only pleasant in cool winter weather.',
        pickupPoint: 'Mellah (Place des Ferblantiers)',
        dropoffPoint: 'Place Semlalia',
      },
    ],
    categoryNotes: {
      stays: 'Semlalia has quiet, family-friendly apartments and mid-range residences with full street access and easy Uber/taxi arrivals.', //
      eats: 'Local cafés, snack spots, and neighborhood bakeries cater to university students and residents at local prices.',
      'things-to-do': 'Right beside Jardin Majorelle (10–15 min walk south) and near the Cadi Ayyad University campus.', //
      shops: 'Local neighborhood groceries, pharmacies, and quick access to Guéliz supermarkets and Carré Eden.',
    },
  },

  // 55. Mellah <-> Victor Hugo
  {
    id: 'marrakech:mellah->victor-hugo',
    cityId: 'marrakech',
    fromNeighborhood: 'Mellah',
    toNeighborhood: 'Victor Hugo',
    bidirectional: true,
    summary:
      'Links the southern Medina with the Victor Hugo quarter (centered around Lycée Victor Hugo, Institut Français, and the start of Route de Targa behind Guéliz, ~4.6 km). Takes 12–20 minutes by metered petit taxi (20–32 MAD) or 25–40 minutes by city buses 6, 16, or 23.', //
    estimatedDistanceKm: 4.6,
    options: [
      {
        id: 'mellah-victorhugo-petit-taxi',
        mode: 'petit-taxi',
        label: 'Beige Petit Taxi (Metered)',
        recommended: true,
        tag: 'Best Overall',
        price: {
          currency: 'MAD',
          min: 20,
          max: 32,
          unit: 'per-ride',
          meterExpected: true,
          priceNote:
            'Metered daytime fare runs 20–30 MAD. Tell the driver "Lycée Victor Hugo" or "Institut Français"; hailing a moving cab in Victor Hugo is straightforward with minimal haggling.', //
          nightSurchargeNote: '+50% legal surcharge after 20:00 (30–48 MAD metered).', //
        },
        durationMinutes: { min: 12, max: 20 },
        distanceKm: 4.8,
        comfort: 3,
        availability: 'always',
        info: 'Crosses Guéliz via Avenue Mohammed V or Avenue Hassan II onto Avenue de la 4ème DMM / Route de Targa.', //
        pickupPoint: 'Avenue Houmane El Fetouaki (Mellah) or Avenue de la 4ème DMM (Victor Hugo)',
        dropoffPoint: 'Lycée Victor Hugo / Institut Français / Place d\'Armes', //
        guideSteps: [
          {
            stepNumber: 1,
            title: 'Reference Lycée Victor Hugo or Institut Français',
            description:
              'Every Marrakech driver knows "Lycée Victor Hugo" and "Institut Français"—use these landmarks rather than just a side-street building name.', //
            landmarkOrStop: 'Lycée Victor Hugo / Institut Français',
          },
        ],
      },
      {
        id: 'mellah-victorhugo-ride-app',
        mode: 'ride-app',
        label: 'Uber / InDrive / Roby',
        tag: 'No Haggling',
        price: {
          currency: 'MAD',
          min: 28,
          max: 45,
          unit: 'per-ride',
          meterExpected: false,
          priceNote: 'Reliable door-to-door pickup in Victor Hugo residential complexes; watch for school-run traffic around 08:00, 12:00, and 16:00–17:30.', //
        },
        durationMinutes: { min: 13, max: 22 },
        distanceKm: 4.8,
        comfort: 4,
        availability: 'frequent',
        operatorsOrApps: ['Uber', 'InDrive', 'Roby'], //
        pickupPoint: 'Avenue Houmane El Fetouaki (Mellah) or Victor Hugo residence gate',
        dropoffPoint: 'Résidence / Lycée Victor Hugo or Place des Ferblantiers',
      },
      {
        id: 'mellah-victorhugo-bus',
        mode: 'city-bus',
        label: 'Marrakech Hafila City Bus (Lines 6, 16, 23)',
        tag: 'Cheapest',
        price: {
          currency: 'MAD',
          fixed: 5,
          unit: 'per-person',
          priceNote: '5 MAD cash to driver; Lines 6, 16, and 23 stop directly at Lycée Victor Hugo and Place d\'Armes.', //
        },
        durationMinutes: { min: 25, max: 40 },
        distanceKm: 4.9,
        comfort: 2,
        availability: 'daytime-only',
        operatorsOrApps: ['SGTUPM / Marrakech Hafila (formerly Alsa)'], //
        pickupPoint: 'Arset El Bilk / Koutoubia or Bab Doukkala / Grande Poste',
        dropoffPoint: 'Lycée Victor Hugo / Place d\'Armes', //
      },
      {
        id: 'mellah-victorhugo-walk',
        mode: 'walk',
        label: 'Walk via Avenue Mohammed V & Guéliz',
        price: {
          currency: 'MAD',
          fixed: 0,
          unit: 'per-person',
        },
        durationMinutes: { min: 50, max: 60 },
        distanceKm: 4.5,
        comfort: 2,
        availability: 'always',
        info: 'Flat paved walk via Koutoubia and straight through Guéliz; best avoided midday from May through September.',
        pickupPoint: 'Mellah (Place des Ferblantiers)',
        dropoffPoint: 'Quartier Victor Hugo',
      },
    ],
    categoryNotes: {
      stays: 'Popular Airbnb and gated apartment area (e.g., Résidence Victor Hugo) offering quieter nights and parking just outside central Guéliz.', //
      eats: 'French bakeries, cafés, and bistros around Victor Hugo and Institut Français, plus easy access to Guéliz restaurants.', //
      'things-to-do': 'Cultural events, cinema, and exhibitions at the Institut Français de Marrakech; Jardin Majorelle is ~10–15 min away on foot.', //
      shops: 'Local pharmacies, bookstores, and quick hop to Guéliz boutiques and Carrefour Market.', //
    },
  },

  // 56. Mellah <-> Targa
  {
    id: 'marrakech:mellah->targa',
    cityId: 'marrakech',
    fromNeighborhood: 'Mellah',
    toNeighborhood: 'Targa',
    bidirectional: true,
    summary:
      'Travels 7.5–9.5 km northwest from Mellah to Targa, a quiet suburban villa district along Route de Targa. Expect 18–28 minutes and 35–55 MAD on a metered petit taxi (or 45–75 MAD via Uber/InDrive, which is very helpful returning from inner villa lanes), while Buses 3, 10, 16, and 23 run for 5 MAD.', //
    estimatedDistanceKm: 8.2,
    options: [
      {
        id: 'mellah-targa-petit-taxi',
        mode: 'petit-taxi',
        label: 'Beige Petit Taxi (Metered)',
        recommended: true,
        tag: 'Best Overall',
        price: {
          currency: 'MAD',
          min: 35,
          max: 55,
          unit: 'per-ride',
          meterExpected: true,
          priceNote:
            'Metered daytime fare to Carrefour Targa / Route de Targa is ~35–50 MAD. Some Medina drivers ask 70–100 MAD flat—walk onto Avenue Houmane El Fetouaki to find a metered cab, or expect fewer cruising cabs when returning from deep residential Targa lanes.', //
          nightSurchargeNote: '+50% legal surcharge after 20:00 (52–82 MAD metered).', //
        },
        durationMinutes: { min: 18, max: 28 }, //
        distanceKm: 8.5,
        comfort: 3,
        availability: 'always',
        info: 'Runs past Koutoubia, Guéliz, and Lycée Victor Hugo along Avenue de la 4ème DMM / Route de Targa.', //
        pickupPoint: 'Avenue Houmane El Fetouaki (Mellah) or Route de Targa / Carrefour Targa',
        dropoffPoint: 'Carrefour Targa / Villa Gate or Place des Ferblantiers',
        guideSteps: [
          {
            stepNumber: 1,
            title: 'Give the Major Targa Landmark First',
            description:
              'Say "Route de Targa" or "Carrefour Targa, compteur s\'il vous plaît," then direct the driver to your specific residence gate (e.g., Domaine Targa, Prestilya, or Doha 44).', //
            landmarkOrStop: 'Carrefour Targa / Route de Targa',
          },
          {
            stepNumber: 2,
            title: 'Walk to Route de Targa or Use an App Returning',
            description:
              'Empty petit taxis are sparse inside Targa\'s quiet cul-de-sacs; walk out to the main Route de Targa or order Uber/InDrive from your villa gate.', //
          },
        ],
      },
      {
        id: 'mellah-targa-ride-app',
        mode: 'ride-app',
        label: 'Uber / InDrive / Roby',
        tag: 'Best Returning',
        price: {
          currency: 'MAD',
          min: 45,
          max: 75,
          unit: 'per-ride',
          meterExpected: false,
          priceNote:
            'Upfront pricing saves time when departing deep residential Targa villas where cruising cabs are rare; pin the exact residence gate name.', //
        },
        durationMinutes: { min: 18, max: 30 },
        distanceKm: 8.5,
        comfort: 4,
        availability: 'frequent',
        operatorsOrApps: ['Uber', 'InDrive', 'Roby'], //
        pickupPoint: 'Avenue Houmane El Fetouaki (Mellah) or Targa Residence Gate',
        dropoffPoint: 'Carrefour Targa / Villa Pin or Place des Ferblantiers',
      },
      {
        id: 'mellah-targa-bus',
        mode: 'city-bus',
        label: 'Marrakech Hafila City Bus (Lines 3, 10, 16, 23)',
        tag: 'Cheapest',
        price: {
          currency: 'MAD',
          fixed: 5,
          unit: 'per-person',
          priceNote:
            '5 MAD cash to driver. Line 3 (from Arset El Bilk / Jemaa el-Fna) and Line 10 (Arset El Bilk to Targa) run directly out to Route de Targa; Lines 16 and 23 serve Targa Entrance / Carrefour Targa.', //
        },
        durationMinutes: { min: 35, max: 55 }, //
        distanceKm: 8.5,
        comfort: 2,
        availability: 'daytime-only',
        operatorsOrApps: ['SGTUPM / Marrakech Hafila (formerly Alsa)'], //
        pickupPoint: 'Arset El Bilk (Koutoubia, 10 min walk from Mellah) or Route de Targa stops',
        dropoffPoint: 'Carrefour Targa / Entrée Doha 44 / Targa Entrance', //
      },
      {
        id: 'mellah-targa-grand-taxi',
        mode: 'grand-taxi',
        label: 'Grand Taxi (Bab Doukkala–Targa Corridor)',
        price: {
          currency: 'MAD',
          min: 70,
          max: 120,
          unit: 'per-car',
          meterExpected: false,
          priceNote:
            'If traveling as a group of 4–6 with luggage (exceeding the 3-person petit taxi limit), hire a full grand taxi for 70–120 MAD agreed upfront.', //
        },
        durationMinutes: { min: 18, max: 28 },
        distanceKm: 8.5,
        comfort: 3,
        availability: 'frequent',
        pickupPoint: 'Bab Doukkala Grand Taxi Stand or Place des Ferblantiers',
        dropoffPoint: 'Targa Villa / Carrefour Targa',
      },
    ],
    advices: [
      {
        id: 'mt-car-dependency',
        type: 'tip',
        title: 'Consider Rental Car or App Transport If Staying in Targa',
        message:
          'Walking between Mellah and Targa (~1.5 hours, 7.5–9 km) is impractical. Expat and travel guides note Targa is much easier with a rental car, Uber/InDrive, or pre-arranged rides, especially with children or after 21:00.', //
      },
    ],
    categoryNotes: {
      stays: 'Targa offers spacious villas, gated residences (e.g., Prestilya), and peaceful resorts—specify the exact complex gate for drivers.', //
      eats: 'Quiet cafés and family restaurants cluster near Carrefour Targa and Route de Targa; head back toward Guéliz or Mellah for wider evening dining.',
      'things-to-do': 'Residential suburb with easy motorway access (A3/A7 Targa interchange toward Agadir or Essaouira) rather than historic sights.', //
      shops: 'Carrefour Targa supermarket and neighborhood shops handle groceries and daily essentials.', //
    },
  },
];

// C) Include if researching City-to-City Routes
export const RESEARCHED_CITY_TO_CITY_ROUTES: CityToCityRoute[] = [];



import type {
  CityTransportProfile,
  NeighborhoodZoneGroup,
  NeighborhoodRoute,
  CityToCityRoute,
} from '../schema';

// A) Include if researching a City Profile
export const RESEARCHED_CITY_PROFILE: Record<string, CityTransportProfile> = {};

// B) Include if researching Neighborhood Zones & Intra-City Routes
export const RESEARCHED_NEIGHBORHOOD_ZONES: NeighborhoodZoneGroup[] = [
  {
    id: 'marrakech-syba',
    cityId: 'marrakech',
    zoneName: 'Sidi Youssef Ben Ali (SYBA & Al Maaden)',
    neighborhoods: ['Sidi Youssef Ben Ali'],
    carAccess: 'full', //,
    nearestDropOffGates: [
      'Bab Aghmat / Bab Ghmat Gate (Medina Border)',
      'Sidi Youssef Ben Ali Market',
      'Al Maaden / MACAAL Museum Gate',
    ], //,,
    zoneNotes:
      'Large working-class arrondissement outside the southeastern Medina walls across Bab Aghmat, extending south to Al Maaden and MACAAL (~5.5 km). Full vehicle access on main roads, though interior residential streets lack tourist amenities and 2026 paving works around Bab Ghmat can cause minor detours.', //,,,,
  },
  {
    id: 'marrakech-bab-aylen',
    cityId: 'marrakech',
    zoneName: 'Eastern Medina (Bab Aylen)',
    neighborhoods: ['Bab Aylen'],
    carAccess: 'partial', //,
    nearestDropOffGates: [
      'Bab Aylan Gate',
      'Triq Bab Aylan Inner End (Near Ben Salah)',
      'Bab Ahmar / Bab Ghmat',
    ], //,
    zoneNotes:
      'Quiet, authentic residential gate on the eastern ramparts just north of Mellah and Bab Ahmar. Taxis can reach Bab Aylan Gate and part of Triq Bab Aylan before riads require a 3–8 minute walk down narrow alleys.', //,,,,
  },
  {
    id: 'marrakech-daoudiate',
    cityId: 'marrakech',
    zoneName: 'Daoudiate (Northern Ville Nouvelle)',
    neighborhoods: ['Daoudiate'],
    carAccess: 'full', //
    nearestDropOffGates: [
      'Avenue Daoudiate (Al Wahda 4)',
      'Municipal Swimming Pool / Wilaya',
      'ENCG / Cité Universitaire',
    ], //,,,
    zoneNotes:
      'Lively middle-class residential and student district north of Guéliz and the Medina with wide avenues, frequent city buses, and reliable metered petit taxis.', //,,
  },
  {
    id: 'marrakech-mabrouka',
    cityId: 'marrakech',
    zoneName: 'Mabrouka (North-West Ville Nouvelle)',
    neighborhoods: ['Mabrouka'],
    carAccess: 'full', //,
    nearestDropOffGates: [
      'Quartier Mabrouka (Route de Safi Side)',
      'Attijari Sidi Ghanem Bus Stop',
      'Izdihar / Palooza Land Edge',
    ], //,,,
    zoneNotes:
      'Flat, calm modern apartment quarter off Route de Safi near Sidi Ghanem and Izdihar. Easy car and ride-app access, though exact residence names or GPS pins help drivers navigate look-alike apartment blocks.', //,,,
  },
  {
    id: 'marrakech-massira-1-3',
    cityId: 'marrakech',
    zoneName: 'Al Massira (Massira 1, 2 & 3)',
    neighborhoods: ['Massira (1-3)'],
    carAccess: 'full', //,
    nearestDropOffGates: [
      'Banque Populaire Massira 1 / Night Market',
      'Massira 2 (Rond-Point Doha)',
      'Massira 3 Terminus',
    ], //,,
    zoneNotes:
      'Expansive western residential district spanning Massira 1, 2, and 3 toward the Al Azzouzia intercity bus terminal. Very well connected by direct city buses (Lines 6 and 10) and petit taxis, with bustling evening markets in Massira 1.', //,,,
  },
];

export const RESEARCHED_NEIGHBORHOOD_ROUTES: NeighborhoodRoute[] = [
  // 57. Mellah <-> Sidi Youssef Ben Ali
  {
    id: 'marrakech:mellah->sidi-youssef-ben-ali',
    cityId: 'marrakech',
    fromNeighborhood: 'Mellah',
    toNeighborhood: 'Sidi Youssef Ben Ali',
    bidirectional: true,
    summary:
      'Crosses directly outside the southeastern Medina walls at Bab Aghmat into Sidi Youssef Ben Ali (SYBA), ~2 km to the local market area or ~5.5 km south to Al Maaden / MACAAL Museum. Metered petit taxis (10–35 MAD) and direct buses 6, 7, 9, and 20 (5 MAD) are fast and inexpensive.', //,,,,
    estimatedDistanceKm: 2.3,
    options: [
      {
        id: 'mellah-syba-petit-taxi',
        mode: 'petit-taxi',
        label: 'Beige Petit Taxi (Metered)',
        recommended: true,
        tag: 'Best Overall',
        price: {
          currency: 'MAD',
          min: 10,
          max: 35,
          unit: 'per-ride',
          meterExpected: true,
          priceNote:
            'Metered daytime fare is 10–18 MAD to inner SYBA (Market / Bab Aghmat side) and 22–35 MAD to southern Al Maaden / MACAAL Museum. Avoid stationary Mellah rank drivers asking 40+ MAD; hail a moving cab on Avenue Houmane El Fetouaki or Bab Aghmat.', //,,,
          nightSurchargeNote: '+50% legal surcharge after 20:00 (15–52 MAD metered).', //
        },
        durationMinutes: { min: 6, max: 16 },
        distanceKm: 2.4,
        comfort: 3,
        availability: 'always',
        info: 'Fastest link via Bab Ahmar and Bab Aghmat; allow up to 15 min when continuing south to MACAAL in Al Maaden.', //,,
        pickupPoint: 'Avenue Houmane El Fetouaki (Mellah) or Bab Aghmat / SYBA Market',
        dropoffPoint: 'SYBA Market / MACAAL Museum Gate / Bab Aghmat Drop-Off',
        guideSteps: [
          {
            stepNumber: 1,
            title: 'Specify Which Part of SYBA You Need',
            description:
              'Sidi Youssef Ben Ali spans from Bab Aghmat right outside the walls down to Al Maaden. Tell the driver "Bab Aghmat / Marché SYBA" or "Musée MACAAL Al Maaden" plus "compteur s\'il vous plaît."', //,,,
            landmarkOrStop: 'Bab Aghmat / SYBA Market / MACAAL',
          },
        ],
        advices: [
          {
            id: 'msyba-roadworks',
            type: 'warning',
            title: 'Minor Detours Around Bab Ghmat Paving Works',
            message:
              'Municipal street-paving projects around Bab Ghmat in 2026 can create brief lane detours near the gate—add a few minutes if transferring with luggage.', //,
          },
        ],
      },
      {
        id: 'mellah-syba-bus',
        mode: 'city-bus',
        label: 'Marrakech Hafila City Bus (Lines 6, 7, 9, 20)',
        tag: 'Cheapest',
        price: {
          currency: 'MAD',
          fixed: 5,
          unit: 'per-person',
          priceNote:
            '5 MAD cash to the driver; Lines 6, 7, 9, and 20 connect Bab Ghmat (outside Mellah) with Sidi Youssef Ben Ali Market.', //,
        },
        durationMinutes: { min: 10, max: 20 },
        distanceKm: 2.4,
        comfort: 2,
        availability: 'daytime-only',
        operatorsOrApps: ['SGTUPM / Marrakech Hafila (formerly Alsa)'], //
        pickupPoint: 'Bab Ghmat Stop (5–8 min walk east of Mellah)',
        dropoffPoint: 'Sidi Youssef Ben Ali Market', //
      },
      {
        id: 'mellah-syba-ride-app',
        mode: 'ride-app',
        label: 'Uber / InDrive / Roby',
        tag: 'Best for MACAAL Return',
        price: {
          currency: 'MAD',
          min: 20,
          max: 50,
          unit: 'per-ride',
          meterExpected: false,
          priceNote:
            '20–32 MAD to inner SYBA; 35–50 MAD to MACAAL / Al Maaden. Particularly helpful when leaving MACAAL where passing petit taxis are less frequent.', //,
        },
        durationMinutes: { min: 7, max: 18 },
        distanceKm: 2.5,
        comfort: 4,
        availability: 'frequent',
        operatorsOrApps: ['Uber', 'InDrive', 'Roby'],
        pickupPoint: 'Avenue Houmane El Fetouaki (Mellah) or MACAAL Gate',
        dropoffPoint: 'Bab Aghmat / SYBA / MACAAL Museum',
      },
      {
        id: 'mellah-syba-walk',
        mode: 'walk',
        label: 'Walk via Bab Ahmar & Bab Aghmat (Inner SYBA Only)',
        price: {
          currency: 'MAD',
          fixed: 0,
          unit: 'per-person',
        },
        durationMinutes: { min: 18, max: 26 },
        distanceKm: 1.9,
        comfort: 2,
        availability: 'daytime-only',
        info: 'Viable by day for the Bab Aghmat / northern SYBA border (about 1.7–2 km from Bahia Palace); too far for MACAAL (~1 hour walk).', //,,
        pickupPoint: 'Mellah (Bahia Palace / Bab Ahmar)',
        dropoffPoint: 'Bab Aghmat / Northern SYBA',
        advices: [
          {
            id: 'msyba-night-safety',
            type: 'safety',
            title: 'Avoid Wandering Inner SYBA After Dark',
            message:
              'Travelers and local guides note that SYBA has few tourist services and outer residential lanes can feel rough or poorly lit at night—use a taxi door-to-door after dusk.', //,,
          },
        ],
      },
    ],
    categoryNotes: {
      stays: 'Budget stays on the SYBA/Bab Aghmat edge sit outside the Medina walls and rely on taxis or buses for most sightseeing.', //,
      eats: 'Cheap local grills and street snacks near SYBA Market; for sit-down dining, head back inside Mellah/Kasbah or visit the MACAAL garden café by day.', //
      'things-to-do': 'MACAAL (Museum of African Contemporary Art Al Maaden) at SYBA\'s southern edge is a standout contemporary art highlight worth the short taxi ride.', //,
      shops: 'Local produce and household markets around SYBA rather than tourist crafts.', //,
    },
  },

  // 58. Mellah <-> Bab Aylen
  {
    id: 'marrakech:mellah->bab-aylen',
    cityId: 'marrakech',
    fromNeighborhood: 'Mellah',
    toNeighborhood: 'Bab Aylen',
    bidirectional: true,
    summary:
      'Short 1.4 km hop along the eastern Medina walls connecting Mellah/Bahia Palace with the residential Bab Aylan (Bab Aylen) gate. Walking takes 15–22 minutes, while petit taxis skirt the outer ramparts in 5–9 minutes (9–16 MAD metered).', //,,,
    estimatedDistanceKm: 1.4,
    options: [
      {
        id: 'mellah-babaylen-walk',
        mode: 'walk',
        label: 'Walk Inside Eastern Lanes or Along the Ramparts',
        recommended: true,
        tag: 'Best Overall',
        price: {
          currency: 'MAD',
          fixed: 0,
          unit: 'per-person',
        },
        durationMinutes: { min: 15, max: 22 },
        distanceKm: 1.4,
        comfort: 3,
        availability: 'always',
        info: 'Walk north via Rue Bahia and Sidi Boudchich / Ben Salah toward Triq Bab Aylan, or take the shaded outer avenue past Bab Ahmar and Bab Ghmat.', //,,
        pickupPoint: 'Mellah (Bahia Palace / Place des Ferblantiers)',
        dropoffPoint: 'Bab Aylan Gate / Triq Bab Aylan',
        guideSteps: [
          {
            stepNumber: 1,
            title: 'Choose Inside Lanes (Day) or Outer Ramparts (Dusk)',
            description:
              'By day, follow residential lanes north past Bahia Palace and Sidi Boudchich; after dusk, walking outside the walls via Bab Ahmar and Bab Ghmat is wider and better lit.', //,,
            landmarkOrStop: 'Bahia Palace / Bab Ahmar / Bab Aylan',
          },
        ],
        advices: [
          {
            id: 'mba-night-lighting',
            type: 'night',
            title: 'Dimly Lit Side Alleys After Dark',
            message:
              'The eastern Medina around Bab Aylan is quiet and residential with fewer late-night pedestrians; download offline maps and take a taxi to Bab Aylan Gate after 21:30.', //,,
          },
        ],
      },
      {
        id: 'mellah-babaylen-petit-taxi',
        mode: 'petit-taxi',
        label: 'Beige Petit Taxi (Outer Eastern Ramparts)',
        tag: 'With Luggage',
        price: {
          currency: 'MAD',
          min: 10,
          max: 20,
          unit: 'per-ride',
          meterExpected: true,
          priceNote:
            'Metered daytime fare is ~9–15 MAD (close to the minimum fare), though parked cabs at Place des Ferblantiers often quote 25–40 MAD flat. Drops at Bab Aylan Gate or the inner road end of Triq Bab Aylan.', //,
          nightSurchargeNote: '+50% legal surcharge after 20:00 (14–28 MAD metered).', //
        },
        durationMinutes: { min: 5, max: 9 },
        distanceKm: 1.7,
        comfort: 3,
        availability: 'always',
        info: 'Loops outside the red earthen walls past Bab Ahmar and Bab Ghmat straight to Bab Aylan.', //
        pickupPoint: 'Avenue Houmane El Fetouaki (Mellah) or Bab Aylan Gate',
        dropoffPoint: 'Bab Aylan Gate / Triq Bab Aylan Road End',
      },
      {
        id: 'mellah-babaylen-bus',
        mode: 'city-bus',
        label: 'Marrakech Hafila City Bus (Lines 2, 7, 9, 29, 32)',
        tag: 'Cheapest',
        price: {
          currency: 'MAD',
          fixed: 5,
          unit: 'per-person',
          priceNote: '5 MAD cash to driver; runs along the outer eastern rampart road between Bab Ghmat and Bab Aylan.', //,
        },
        durationMinutes: { min: 10, max: 18 },
        distanceKm: 1.7,
        comfort: 2,
        availability: 'daytime-only',
        operatorsOrApps: ['SGTUPM / Marrakech Hafila (formerly Alsa)'], //
        pickupPoint: 'Bab Ghmat Stop (south of Mellah) or Bab Aylan Stop',
        dropoffPoint: 'Bab Aylan Gate', //
      },
      {
        id: 'mellah-babaylen-ride-app',
        mode: 'ride-app',
        label: 'Uber / InDrive / Roby',
        price: {
          currency: 'MAD',
          min: 18,
          max: 32,
          unit: 'per-ride',
          meterExpected: false,
          priceNote: 'Pin "Bab Aylan" or "Triq Bab Aylan" so the driver stops at the drivable gate rather than dead-ending in narrow lanes.', //,
        },
        durationMinutes: { min: 6, max: 10 },
        distanceKm: 1.7,
        comfort: 4,
        availability: 'frequent',
        operatorsOrApps: ['Uber', 'InDrive', 'Roby'],
        pickupPoint: 'Avenue Houmane El Fetouaki (Mellah)',
        dropoffPoint: 'Bab Aylan Gate',
      },
    ],
    categoryNotes: {
      stays: 'Bab Aylan riads offer peaceful, non-touristy stays with easy taxi drop-offs at Bab Aylan Gate or the end of Triq Bab Aylan (3–8 min walk to most doors).', //,,,
      eats: 'Traditional neighborhood bread ovens and local eateries around Bab Aylan; walk or cab back to Mellah/Jemaa el-Fna for wider evening dining.', //,
      'things-to-do': 'Historic Qadi Ayyad Mausoleum sits right beside Bab Aylan along the Seven Saints pilgrimage route, with easy walks onward to Ben Youssef and the tanneries.', //,,,
      shops: 'Ordinary neighborhood groceries and artisan workshops rather than tourist souvenir bazaars.', //
    },
  },

  // 59. Mellah <-> Daoudiate
  {
    id: 'marrakech:mellah->daoudiate',
    cityId: 'marrakech',
    fromNeighborhood: 'Mellah',
    toNeighborhood: 'Daoudiate',
    bidirectional: true,
    summary:
      'Travels ~5.5 km north from Mellah across Guéliz or around the eastern ramparts to Daoudiate, a busy residential and university quarter. Metered petit taxis take 15–24 minutes (25–38 MAD day), while numerous city buses connect for 5 MAD.', //,,,
    estimatedDistanceKm: 5.5,
    options: [
      {
        id: 'mellah-daoudiate-petit-taxi',
        mode: 'petit-taxi',
        label: 'Beige Petit Taxi (Metered)',
        recommended: true,
        tag: 'Best Overall',
        price: {
          currency: 'MAD',
          min: 25,
          max: 38,
          unit: 'per-ride',
          meterExpected: true,
          priceNote:
            'Metered daytime fare runs 25–36 MAD. Cabs hailed on Avenue Daoudiate or Avenue Abdelkrim El Khattabi run the meter routinely; in Mellah, walk out to Avenue Houmane El Fetouaki before hailing.', //,
          nightSurchargeNote: '+50% legal surcharge after 20:00 (38–57 MAD metered).', //
        },
        durationMinutes: { min: 15, max: 24 },
        distanceKm: 5.8,
        comfort: 3,
        availability: 'always',
        info: 'Drives either through Guéliz and Avenue Abdelkrim El Khattabi or around Bab Debbagh and Bab El Khemis toward Wilaya / Avenue Daoudiate.', //,
        pickupPoint: 'Avenue Houmane El Fetouaki (Mellah) or Avenue Daoudiate',
        dropoffPoint: 'Wilaya / Municipal Pool / ENCG / Al Wahda 4 (Daoudiate)', //,,
        guideSteps: [
          {
            stepNumber: 1,
            title: 'Name the Unit or Major Landmark in Daoudiate',
            description:
              'Daoudiate is split into numbered units (Unités 1–5). Tell the driver "Daoudiate Wilaya," "Piscine Municipale," or "ENCG, compteur s\'il vous plaît."', //,,
            landmarkOrStop: 'Wilaya / Municipal Swimming Pool / ENCG',
          },
        ],
      },
      {
        id: 'mellah-daoudiate-ride-app',
        mode: 'ride-app',
        label: 'Uber / InDrive / Roby',
        tag: 'No Haggling',
        price: {
          currency: 'MAD',
          min: 32,
          max: 52,
          unit: 'per-ride',
          meterExpected: false,
          priceNote: 'Reliable door-to-door pickup along Daoudiate\'s wide residential streets and apartment blocks.', //,
        },
        durationMinutes: { min: 15, max: 25 },
        distanceKm: 5.8,
        comfort: 4,
        availability: 'frequent',
        operatorsOrApps: ['Uber', 'InDrive', 'Roby'],
        pickupPoint: 'Avenue Houmane El Fetouaki (Mellah) or Daoudiate unit entrance',
        dropoffPoint: 'Daoudiate Address or Place des Ferblantiers',
      },
      {
        id: 'mellah-daoudiate-bus',
        mode: 'city-bus',
        label: 'Marrakech Hafila City Bus (Lines 4, 7, 9, 11, 13, 18)',
        tag: 'Cheapest',
        price: {
          currency: 'MAD',
          fixed: 5,
          unit: 'per-person',
          priceNote:
            '5 MAD cash to driver. Frequent lines from Arset El Bilk / Jemaa el-Fna (e.g., Line 4) and Bab Doukkala (Lines 17, 26, 32, 36) serve Daoudiate; note late-night bus 3N was withdrawn after the Dec 2025 handover.', //,,,
        },
        durationMinutes: { min: 30, max: 48 },
        distanceKm: 6.0,
        comfort: 2,
        availability: 'daytime-only',
        operatorsOrApps: ['SGTUPM / Marrakech Hafila (formerly Alsa)'], //
        pickupPoint: 'Arset El Bilk (10 min walk from Mellah) or Bab Doukkala',
        dropoffPoint: 'Al Wahda 4 / Wilaya / ENCG / Municipal Swimming Pool', //,,
      },
      {
        id: 'mellah-daoudiate-walk',
        mode: 'walk',
        label: 'Urban Walk Through Medina & Bab El Khemis',
        price: {
          currency: 'MAD',
          fixed: 0,
          unit: 'per-person',
        },
        durationMinutes: { min: 60, max: 75 },
        distanceKm: 5.4,
        comfort: 2,
        availability: 'always',
        info: 'Long ~1 hour+ city trek north past Jemaa el-Fna, Ben Youssef, and Bab El Khemis; only practical for long-distance walkers in cool weather.',
        pickupPoint: 'Mellah (Place des Ferblantiers)',
        dropoffPoint: 'Daoudiate',
      },
    ],
    categoryNotes: {
      stays: 'Practical neighborhood for budget-friendly apartments and quiet local guesthouses with easy taxi/bus access to Guéliz and the Medina.', //
      eats: 'Busy student-friendly cafés, pizzerias, and Moroccan snack spots along Avenue Daoudiate and near ENCG at non-tourist prices.',
      'things-to-do': 'Close to the Bab El Khemis Thursday/Sunday flea market on the northern Medina edge and local gyms/parks.', //,
      shops: 'Supermarkets, bakeries, and everyday local retail rather than artisan souks.',
    },
  },

  // 60. Mellah <-> Mabrouka
  {
    id: 'marrakech:mellah->mabrouka',
    cityId: 'marrakech',
    fromNeighborhood: 'Mellah',
    toNeighborhood: 'Mabrouka',
    bidirectional: true,
    summary:
      'Connects Mellah in the southeastern Medina to Hay Mabrouka (~6.2 km northwest), a calm modern apartment district off Route de Safi near Sidi Ghanem and Izdihar. Metered petit taxis take 16–25 minutes (28–42 MAD day), and Uber/InDrive run 35–55 MAD.', //,,,,
    estimatedDistanceKm: 6.2,
    options: [
      {
        id: 'mellah-mabrouka-petit-taxi',
        mode: 'petit-taxi',
        label: 'Beige Petit Taxi (Metered)',
        recommended: true,
        tag: 'Best Overall',
        price: {
          currency: 'MAD',
          min: 28,
          max: 42,
          unit: 'per-ride',
          meterExpected: true,
          priceNote:
            'Metered daytime fare is ~28–40 MAD. Say "Hay Mabrouka, Route de Safi" (or "près de Sidi Ghanem"); avoid parked cabs at Place des Ferblantiers quoting 70–100 MAD flat.', //,,
          nightSurchargeNote: '+50% legal surcharge after 20:00 (42–63 MAD metered).', //
        },
        durationMinutes: { min: 16, max: 25 },
        distanceKm: 6.4,
        comfort: 3,
        availability: 'always',
        info: 'Runs northwest via Koutoubia, Guéliz, and Avenue Abdelkrim El Khattabi onto Route de Safi into Quartier Mabrouka.', //,
        pickupPoint: 'Avenue Houmane El Fetouaki (Mellah) or Route de Safi (Mabrouka)',
        dropoffPoint: 'Quartier Mabrouka / Résidence Ennajd / Route de Safi', //,
        guideSteps: [
          {
            stepNumber: 1,
            title: 'Reference Route de Safi or Sidi Ghanem',
            description:
              'If a driver looks unsure of your apartment block name, say "Hay Mabrouka, Route de Safi, près d\'Attijari Sidi Ghanem" and use Maps to point out the final turn.', //,,
            landmarkOrStop: 'Attijari Sidi Ghanem / Route de Safi',
          },
        ],
      },
      {
        id: 'mellah-mabrouka-ride-app',
        mode: 'ride-app',
        label: 'Uber / InDrive / Roby',
        tag: 'Best for Door-to-Door',
        price: {
          currency: 'MAD',
          min: 35,
          max: 55,
          unit: 'per-ride',
          meterExpected: false,
          priceNote:
            'Convenient for exact apartment pins inside Mabrouka\'s quiet residential streets where empty street cabs may take a 3–5 min walk to Route de Safi to hail.', //,
        },
        durationMinutes: { min: 16, max: 26 },
        distanceKm: 6.4,
        comfort: 4,
        availability: 'frequent',
        operatorsOrApps: ['Uber', 'InDrive', 'Roby'],
        pickupPoint: 'Avenue Houmane El Fetouaki (Mellah) or Mabrouka Residence Gate',
        dropoffPoint: 'Exact Mabrouka Residence Pin or Place des Ferblantiers',
      },
      {
        id: 'mellah-mabrouka-bus',
        mode: 'city-bus',
        label: 'Marrakech Hafila City Bus (Lines 15, 16, 18)',
        tag: 'Cheapest',
        price: {
          currency: 'MAD',
          fixed: 5,
          unit: 'per-person',
          priceNote:
            '5 MAD cash to driver. Line 15 (Jemaa el-Fna – Sidi Ghanem) and Line 16 (Jemaa el-Fna – Azzouzia) stop at Attijari Sidi Ghanem (~10–13 min walk to central Mabrouka); Line 18 skirts the Izdihar/Mabrouka edge.', //,,,,
        },
        durationMinutes: { min: 35, max: 50 },
        distanceKm: 6.5,
        comfort: 2,
        availability: 'daytime-only',
        operatorsOrApps: ['SGTUPM / Marrakech Hafila (formerly Alsa)'], //
        pickupPoint: 'Arset El Bilk / Jemaa el-Fna (10 min walk from Mellah)',
        dropoffPoint: 'Attijari Sidi Ghanem / Hay Mabrouka Edge', //,
      },
    ],
    categoryNotes: {
      stays: 'Safe, quiet long-stay apartment neighborhood with supermarkets, cafés, and pharmacies within a 2–5 min walk; easy Uber/taxi base ~10–15 min from Guéliz.', //,,,
      eats: 'Sidewalk cafés and local Moroccan/West African casual restaurants (e.g., around Mabrouka/Sidi Ghanem) with relaxed residential vibes.', //,
      'things-to-do': 'Close to Palooza Land family park (~2 km) and the Sidi Ghanem industrial design studios.', //,
      shops: 'Neighborhood mini-markets and easy access to Sidi Ghanem showrooms and Marjane Route de Casa.', //,,
    },
  },

  // 61. Mellah <-> Massira (1-3)
  {
    id: 'marrakech:mellah->massira-1-3',
    cityId: 'marrakech',
    fromNeighborhood: 'Mellah',
    toNeighborhood: 'Massira (1-3)',
    bidirectional: true,
    summary:
      'Links Mellah in the southeastern Medina with the large western residential district of Al Massira 1, 2, and 3 (~6.5–8.5 km west). Direct City Bus 6 from Bab Ghmat (and Bus 10 from Jemaa el-Fna) runs for 5 MAD, while metered petit taxis take 18–28 minutes (30–48 MAD day).', //,,,,
    estimatedDistanceKm: 7.4,
    options: [
      {
        id: 'mellah-massira-petit-taxi',
        mode: 'petit-taxi',
        label: 'Beige Petit Taxi (Metered)',
        recommended: true,
        tag: 'Best Overall',
        price: {
          currency: 'MAD',
          min: 30,
          max: 48,
          unit: 'per-ride',
          meterExpected: true,
          priceNote:
            'Metered daytime fare is ~30–40 MAD to Massira 1 and ~38–48 MAD to Massira 3. Specify "Massira 1," "Massira 2," or "Massira 3" so the driver takes the right avenue; refuse 80–100 MAD flat quotes at Mellah ranks.', //,,
          nightSurchargeNote: '+50% legal surcharge after 20:00 (45–72 MAD metered).', //
        },
        durationMinutes: { min: 18, max: 28 },
        distanceKm: 7.6,
        comfort: 3,
        availability: 'always',
        info: 'Travels west past Koutoubia, Menara Gardens, and Avenue Guemassa into Massira 1, 2, and 3.',
        pickupPoint: 'Avenue Houmane El Fetouaki (Mellah) or Massira 1/2/3 Main Boulevards',
        dropoffPoint: 'Banque Populaire Massira 1 / Rond-Point Doha (Massira 2) / Massira 3', //,
        guideSteps: [
          {
            stepNumber: 1,
            title: 'Clarify Massira 1, 2, or 3 Before Departure',
            description:
              'Massira spans several kilometers across three zones. For the famous evening market and street food, ask for "Massira 1, Place / Banque Populaire, compteur s\'il vous plaît."', //,,
            landmarkOrStop: 'Massira 1 / Massira 2 / Massira 3',
          },
        ],
      },
      {
        id: 'mellah-massira-bus',
        mode: 'city-bus',
        label: 'Marrakech Hafila City Bus (Direct Line 6 or Line 10)',
        tag: 'Cheapest',
        price: {
          currency: 'MAD',
          fixed: 5,
          unit: 'per-person',
          priceNote:
            '5 MAD cash to driver. Line 6 (Bab Ghmat – Massira 3) passes right outside the southeastern Medina near Mellah; Line 10 (Arset El Bilk / Jemaa el-Fna – Massira 3) and Line 5 (to Doha/Massira 2) also serve the corridor directly.', //,,,,
        },
        durationMinutes: { min: 30, max: 48 }, //
        distanceKm: 7.8,
        comfort: 2,
        availability: 'daytime-only',
        operatorsOrApps: ['SGTUPM / Marrakech Hafila (formerly Alsa)'], //
        pickupPoint: 'Bab Ghmat (Line 6) or Arset El Bilk / Jemaa el-Fna (Lines 5, 10)', //,
        dropoffPoint: 'Massira 1 (Banque Populaire) / Massira 2 / Massira 3', //,,
      },
      {
        id: 'mellah-massira-ride-app',
        mode: 'ride-app',
        label: 'Uber / InDrive / Roby',
        tag: 'Best Evening Return',
        price: {
          currency: 'MAD',
          min: 40,
          max: 65,
          unit: 'per-ride',
          meterExpected: false,
          priceNote:
            'Handy when returning from Massira 1\'s crowded evening market after bus hours or when carrying shopping bags.', //,
        },
        durationMinutes: { min: 18, max: 30 },
        distanceKm: 7.6,
        comfort: 4,
        availability: 'frequent',
        operatorsOrApps: ['Uber', 'InDrive', 'Roby'],
        pickupPoint: 'Avenue Houmane El Fetouaki (Mellah) or Massira 1–3 side street',
        dropoffPoint: 'Massira 1 Market / Massira 2–3 or Place des Ferblantiers',
      },
      {
        id: 'mellah-massira-grand-taxi',
        mode: 'grand-taxi',
        label: 'Grand Taxi (Bab Doukkala / Al Azzouzia Corridor)',
        price: {
          currency: 'MAD',
          min: 60,
          max: 100,
          unit: 'per-car',
          meterExpected: false,
          priceNote:
            'Full-car negotiated rate for groups of 4–6 or travelers continuing onward from Massira 3 to Marrakech\'s new Al Azzouzia intercity bus terminal.', //,
        },
        durationMinutes: { min: 18, max: 28 },
        distanceKm: 7.8,
        comfort: 3,
        availability: 'frequent',
        pickupPoint: 'Bab Doukkala / Place des Ferblantiers',
        dropoffPoint: 'Massira 1–3 / Al Azzouzia Edge',
      },
    ],
    advices: [
      {
        id: 'mmassira-evening-crowds',
        type: 'tip',
        title: 'Expect Heavy Evening Crowds at Massira 1 Market',
        message:
          'Reddit travelers highlight Massira 1\'s square for lively family street food and much cheaper souvenirs than the Medina—just expect crowds even denser than Jemaa el-Fna between 19:00 and 22:30.', //
      },
    ],
    categoryNotes: {
      stays: 'Budget local apartments across Massira 1–3; best suited for longer stays or travelers wanting a non-touristy Moroccan neighborhood.',
      eats: 'Vibrant, ultra-affordable evening street-food stalls, rotisseries, and local cafés around Massira 1 square.', //
      'things-to-do': 'No major monuments, though Massira 1\'s evening atmosphere offers an authentic slice of local Marrakech life; Al Azzouzia intercity bus station sits just beyond Massira 3.', //,
      shops: 'Bustling Massira 1 night market for clothing, household goods, and local-price souvenirs without tourist markups.', //
    },
  },
];

// C) Include if researching City-to-City Routes
export const RESEARCHED_CITY_TO_CITY_ROUTES: CityToCityRoute[] = [];


import type {
  CityTransportProfile,
  NeighborhoodZoneGroup,
  NeighborhoodRoute,
  CityToCityRoute,
} from '../schema';

// A) Include if researching a City Profile
export const RESEARCHED_CITY_PROFILE: Record<string, CityTransportProfile> = {};

// B) Include if researching Neighborhood Zones & Intra-City Routes
export const RESEARCHED_NEIGHBORHOOD_ZONES: NeighborhoodZoneGroup[] = [
  {
    id: 'marrakech-hay-hassani',
    cityId: 'marrakech',
    zoneName: 'Hay Hassani (Western Ville Nouvelle)',
    neighborhoods: ['Hay Hassani'],
    carAccess: 'full', //,
    nearestDropOffGates: [
      'Complexe Culturel Hay Hassani',
      'Piscine du Haouz / Avenue de Laâyoune',
      'Massira 1 / Route d\'Essaouira Border',
    ], //,,
    zoneNotes:
      'Residential quarter in western Marrakech (distinct from Casablanca\'s Hay Hassani) sitting between Guéliz, Massira 1, and Iziki. Full car and bus access, with minor 2026 street-upgrade detours on local residential roads.', //,,
  },
  {
    id: 'marrakech-mhamid',
    cityId: 'marrakech',
    zoneName: 'M\'hamid (Airport Corridor)',
    neighborhoods: ['M\'hamid'],
    carAccess: 'full', //
    nearestDropOffGates: [
      'Ancien M\'hamid (Avenue Guemassa)',
      'M\'hamid Central Market / Imam Mouslim',
      'M\'hamid 9 / Airport Clinic (Clinique Aéroport)',
    ], //,,
    zoneNotes:
      'Fast-growing residential district immediately southwest of Marrakech Menara Airport (RAK), stretching from Ancien M\'hamid out to M\'hamid 9. Full vehicle and bus access; avoid confusing this Marrakech neighborhood with the Saharan town of M\'Hamid El Ghizlane.', //,,
  },
  {
    id: 'marrakech-socoma',
    cityId: 'marrakech',
    zoneName: 'Socoma (Western Suburb)',
    neighborhoods: ['Socoma'],
    carAccess: 'full', //
    nearestDropOffGates: [
      'Mosquée Socoma / Hammam Al Fatah',
      'Socoma 1 Main Avenue',
      'Lotissement Socoma',
    ], //,,
    zoneNotes:
      'Quiet, family-oriented Moroccan residential quarter west of Azli and Massira, served directly from Jemaa el-Fna by City Bus 66 and easy metered petit taxis.', //,,
  },
  {
    id: 'marrakech-iziki',
    cityId: 'marrakech',
    zoneName: 'Iziki (Douar Iziki & Avenue d\'Essaouira)',
    neighborhoods: ['Iziki'],
    carAccess: 'full', //
    nearestDropOffGates: [
      'Rond-Point Iziki',
      'Avenue d\'Essaouira / Iziki BRT Stop',
      'Boulevard Laâyoune (Iziki 1–3)',
    ], //,,,
    zoneNotes:
      'Busy working-class residential and market neighborhood straddling Avenue d\'Essaouira and Boulevard Laâyoune between Massira and Azli. Served by high-frequency BRT 1 buses and multiple city lines.', //,,,
  },
  {
    id: 'marrakech-azli',
    cityId: 'marrakech',
    zoneName: 'Azli (Azli Nord & Azli Sud)',
    neighborhoods: ['Azli'],
    carAccess: 'full', //
    nearestDropOffGates: [
      'Avenue Laâyoune / Route d\'Essaouira (Azli)',
      'Mosquée Azli Sud (Bus 14 Terminus)',
      'Quartier Industriel Azli Sud',
    ], //,,,
    zoneNotes:
      'Sprawling flat neighborhood spanning Route d\'Essaouira (Azli) south to the industrial zone and airport flank (Azli Sud). Full street access, local prices, and direct Bus 14 service to the Medina.', //,,,
  },
];

export const RESEARCHED_NEIGHBORHOOD_ROUTES: NeighborhoodRoute[] = [
  // 62. Mellah <-> Hay Hassani
  {
    id: 'marrakech:mellah->hay-hassani',
    cityId: 'marrakech',
    fromNeighborhood: 'Mellah',
    toNeighborhood: 'Hay Hassani',
    bidirectional: true,
    summary:
      'Crosses ~6.0 km west from Mellah past Koutoubia and Menara toward Marrakech\'s Hay Hassani quarter near Massira 1 and Iziki. A metered petit taxi takes 14–22 minutes (26–40 MAD day), while city buses 6, 9, 10, 21, and 66 run for 5 MAD.', //,,,
    estimatedDistanceKm: 6.0,
    options: [
      {
        id: 'mellah-hayhassani-petit-taxi',
        mode: 'petit-taxi',
        label: 'Beige Petit Taxi (Metered)',
        recommended: true,
        tag: 'Best Overall',
        price: {
          currency: 'MAD',
          min: 26,
          max: 40,
          unit: 'per-ride',
          meterExpected: true,
          priceNote:
            'Metered daytime fare runs 26–38 MAD. Specify "Hay Hassani, Complexe Culturel" or "près de Massira 1" and hail a moving cab on Avenue Houmane El Fetouaki rather than accepting 60–80 MAD rank quotes.', //,
          nightSurchargeNote: '+50% legal surcharge after 20:00 (39–60 MAD metered).',
        },
        durationMinutes: { min: 14, max: 22 },
        distanceKm: 6.2,
        comfort: 3,
        availability: 'always',
        info: 'Direct ride west via Avenue Houmane El Fetouaki, Koutoubia, and Menara / Avenue de Laâyoune into Hay Hassani.', //
        pickupPoint: 'Avenue Houmane El Fetouaki (Mellah) or Complexe Culturel Hay Hassani',
        dropoffPoint: 'Complexe Culturel Hay Hassani / Piscine du Haouz or Place des Ferblantiers', //,
        guideSteps: [
          {
            stepNumber: 1,
            title: 'Give the Hay Hassani Landmark Clearly',
            description:
              'Ask for "Hay Hassani, Complexe Culturel" or "Piscine du Haouz, compteur s\'il vous plaît" so the driver follows the Route d\'Essaouira / Massira 1 corridor.', //,
            landmarkOrStop: 'Complexe Culturel Hay Hassani',
          },
        ],
        advices: [
          {
            id: 'mhh-roadworks',
            type: 'tip',
            title: 'Watch for Local Street Upgrades',
            message:
              'Street resurfacing works in Hay Hassani during 2026 can create brief neighborhood lane detours; pin the nearest main intersection if staying on a side street.', //
          },
        ],
      },
      {
        id: 'mellah-hayhassani-bus',
        mode: 'city-bus',
        label: 'Marrakech Hafila City Bus (Lines 6, 10, 21, 66)',
        tag: 'Cheapest',
        price: {
          currency: 'MAD',
          fixed: 5,
          unit: 'per-person',
          priceNote:
            '5 MAD cash to driver. Lines 6 (from Bab Ghmat), 10, and 66 (from Jemaa el-Fna / Arset El Bilk) serve the Hay Hassani / Massira corridor; Line 21 stops directly at Complexe Culturel Hay Hassani.', //,,
        },
        durationMinutes: { min: 30, max: 45 },
        distanceKm: 6.4,
        comfort: 2,
        availability: 'daytime-only',
        operatorsOrApps: ['SGTUPM / Marrakech Hafila (formerly Alsa)'],
        pickupPoint: 'Bab Ghmat (Line 6) or Arset El Bilk / Jemaa el-Fna (Lines 10, 66)', //,
        dropoffPoint: 'Hay Hassani / Complexe Culturel', //,
      },
      {
        id: 'mellah-hayhassani-ride-app',
        mode: 'ride-app',
        label: 'Uber / InDrive / Roby',
        tag: 'No Haggling',
        price: {
          currency: 'MAD',
          min: 32,
          max: 50,
          unit: 'per-ride',
          meterExpected: false,
          priceNote: 'Upfront pricing and reliable pickups along Hay Hassani\'s residential blocks and avenues.',
        },
        durationMinutes: { min: 15, max: 24 },
        distanceKm: 6.2,
        comfort: 4,
        availability: 'frequent',
        operatorsOrApps: ['Uber', 'InDrive', 'Roby'],
        pickupPoint: 'Avenue Houmane El Fetouaki (Mellah) or Hay Hassani Street Pin',
        dropoffPoint: 'Complexe Culturel Hay Hassani or Place des Ferblantiers',
      },
    ],
    categoryNotes: {
      stays: 'Quiet local apartments away from Medina crowds; easy taxi/bus base near Massira 1.',
      eats: 'Everyday neighborhood cafés, rotisseries, and Moroccan bakeries at local prices.',
      'things-to-do': 'Residential area centered around the Hay Hassani Cultural Complex and neighborhood sports facilities rather than tourist sights.', //,
      shops: 'Local produce stalls and supermarkets shared with neighboring Massira 1 and Iziki.', //,
    },
  },

  // 63. Mellah <-> M'hamid
  {
    id: 'marrakech:mellah->m-hamid',
    cityId: 'marrakech',
    fromNeighborhood: 'Mellah',
    toNeighborhood: 'M\'hamid',
    bidirectional: true,
    summary:
      'Connects Mellah in the southern Medina with M\'hamid (~6.2 km southwest beside Marrakech Menara Airport). Despite some Airbnb listings claiming a 15-minute walk, it is a 15–24 minute drive by petit taxi (26–42 MAD metered) or a direct 5 MAD ride on City Bus 20 from Bab Ghmat.', //,,,
    estimatedDistanceKm: 6.2,
    options: [
      {
        id: 'mellah-mhamid-petit-taxi',
        mode: 'petit-taxi',
        label: 'Beige Petit Taxi (Metered via Avenue Guemassa)',
        recommended: true,
        tag: 'Best Overall',
        price: {
          currency: 'MAD',
          min: 26,
          max: 42,
          unit: 'per-ride',
          meterExpected: true,
          priceNote:
            'Metered daytime fare is ~26–35 MAD to Ancien M\'hamid and ~34–42 MAD to M\'hamid 9 / Airport Clinic. Do not let drivers near the airport boundary charge the 70–150 MAD airport tariff—hail a moving cab on Avenue Guemassa and ask for the meter.', //,,
          nightSurchargeNote: '+50% legal surcharge after 20:00 (39–63 MAD metered).',
        },
        durationMinutes: { min: 15, max: 24 }, //
        distanceKm: 6.5,
        comfort: 3,
        availability: 'always',
        info: 'Drives southwest via Bab Jdid, Menara, and Avenue Guemassa past Marrakech Menara Airport into M\'hamid.', //,
        pickupPoint: 'Avenue Houmane El Fetouaki (Mellah) or Avenue Guemassa (M\'hamid)',
        dropoffPoint: 'Ancien M\'hamid / M\'hamid Central Market / M\'hamid 9', //,,
        guideSteps: [
          {
            stepNumber: 1,
            title: 'Specify Which Section of M\'hamid',
            description:
              'M\'hamid stretches across multiple numbered zones (Ancien M\'hamid, M\'hamid 1–9, Saada 3). Tell the driver "Ancien M\'hamid," "Marché M\'hamid," or "M\'hamid 9, compteur s\'il vous plaît."', //,,
            landmarkOrStop: 'Ancien M\'hamid / M\'hamid Central Market',
          },
        ],
        advices: [
          {
            id: 'mmh-airport-confusion',
            type: 'warning',
            title: 'Avoid Airport-Zone Flat Pricing',
            message:
              'Because M\'hamid borders Menara Airport, drivers waiting near airport roads often quote 70–150 MAD flat. Walk onto Avenue Guemassa or Old M\'hamid to flag a regular city cab on the meter.', //,,
          },
        ],
      },
      {
        id: 'mellah-mhamid-bus',
        mode: 'city-bus',
        label: 'Marrakech Hafila City Bus (Direct Line 20 or Lines 11, 12, 18)',
        tag: 'Cheapest',
        price: {
          currency: 'MAD',
          fixed: 5,
          unit: 'per-person',
          priceNote:
            '5 MAD cash to driver. Line 20 (Bab Ghmat – Maâtallah M\'hamid) departs right beside Mellah at Bab Ghmat; Lines 11, 12, 18, and 21 serve Ancien M\'hamid, M\'hamid Market, and M\'hamid 9. Airport Express Line 19 costs 30 MAD and stops at the nearby terminal.', //,,,,
        },
        durationMinutes: { min: 28, max: 45 }, //,
        distanceKm: 6.5,
        comfort: 2,
        availability: 'daytime-only',
        operatorsOrApps: ['SGTUPM / Marrakech Hafila (formerly Alsa)'],
        pickupPoint: 'Bab Ghmat (Line 20) or Arset El Bilk / Jemaa el-Fna (Lines 11, 12, 18)', //,
        dropoffPoint: 'Ancien M\'hamid 2 / Imam Mouslim / Maâtallah / M\'hamid 9', //,
      },
      {
        id: 'mellah-mhamid-ride-app',
        mode: 'ride-app',
        label: 'Uber / InDrive / Roby',
        tag: 'Early Flights',
        price: {
          currency: 'MAD',
          min: 35,
          max: 55,
          unit: 'per-ride',
          meterExpected: false,
          priceNote:
            'Recommended by M\'hamid hosts for early-morning airport hops and no-haggle Medina runs; avoid requesting InDrive right inside the airport arrival forecourt.', //
        },
        durationMinutes: { min: 15, max: 25 },
        distanceKm: 6.5,
        comfort: 4,
        availability: 'frequent',
        operatorsOrApps: ['Uber', 'InDrive', 'Roby', 'Careem'], //
        pickupPoint: 'Avenue Houmane El Fetouaki (Mellah) or M\'hamid Residence',
        dropoffPoint: 'M\'hamid Apartment / Airport Road or Place des Ferblantiers',
      },
    ],
    advices: [
      {
        id: 'mmh-desert-confusion',
        type: 'tip',
        title: 'Do Not Confuse With M\'Hamid El Ghizlane',
        message:
          'This route serves Marrakech\'s M\'hamid airport neighborhood (~6 km away)—not the Saharan desert village of M\'Hamid El Ghizlane near Erg Chigaga (~8–9 hours south).', //
      },
    ],
    categoryNotes: {
      stays: 'Very popular for modern, budget-friendly Airbnb apartments 3–10 minutes from Menara Airport for late landings or early flights; expect some ongoing construction in newer blocks.', //,
      eats: 'Redditors praise M\'hamid for authentic street food and local Moroccan restaurants at a fraction of Jemaa el-Fna tourist prices.', //,
      'things-to-do': 'Residential airport gateway rather than a sightseeing zone, with quick access to Menara Gardens and Agafay Desert departures.',
      shops: 'M\'hamid Central Market, local pharmacies, and modern convenience stores.', //,
    },
  },

  // 64. Mellah <-> Socoma
  {
    id: 'marrakech:mellah->socoma',
    cityId: 'marrakech',
    fromNeighborhood: 'Mellah',
    toNeighborhood: 'Socoma',
    bidirectional: true,
    summary:
      'Travels ~7.2 km west from Mellah to Socoma, a quiet, family-friendly residential neighborhood beyond Azli and Iziki. Direct City Bus 66 connects Jemaa el-Fna and Socoma for 5 MAD, while a metered petit taxi takes 16–25 minutes (30–46 MAD day).', //,,
    estimatedDistanceKm: 7.2,
    options: [
      {
        id: 'mellah-socoma-petit-taxi',
        mode: 'petit-taxi',
        label: 'Beige Petit Taxi (Metered)',
        recommended: true,
        tag: 'Best Overall',
        price: {
          currency: 'MAD',
          min: 30,
          max: 46,
          unit: 'per-ride',
          meterExpected: true,
          priceNote:
            'Metered daytime fare is ~30–45 MAD. Ask for "Socoma 1, Mosquée Socoma, compteur s\'il vous plaît"; walk out of Mellah ranks onto Avenue Houmane El Fetouaki to avoid inflated 70–90 MAD flat quotes.', //,,
          nightSurchargeNote: '+50% legal surcharge after 20:00 (45–69 MAD metered).',
        },
        durationMinutes: { min: 16, max: 25 }, //
        distanceKm: 7.5,
        comfort: 3,
        availability: 'always',
        info: 'Follows Avenue Houmane El Fetouaki past Menara and Avenue d\'Essaouira/Iziki into Socoma.', //
        pickupPoint: 'Avenue Houmane El Fetouaki (Mellah) or Mosquée Socoma',
        dropoffPoint: 'Socoma 1 / Mosquée Socoma / Lotissement Socoma', //,,
        guideSteps: [
          {
            stepNumber: 1,
            title: 'Use Mosquée Socoma as Your Anchor Point',
            description:
              'Socoma\'s side streets share lot numbers rather than famous street names; tell your driver "Mosquée Socoma" or "Hammam Al Fatah Socoma" and guide the last block with GPS.', //,
            landmarkOrStop: 'Mosquée Socoma',
          },
        ],
      },
      {
        id: 'mellah-socoma-bus',
        mode: 'city-bus',
        label: 'Marrakech Hafila City Bus (Direct Line 66)',
        tag: 'Cheapest',
        price: {
          currency: 'MAD',
          fixed: 5,
          unit: 'per-person',
          priceNote: '5 MAD cash to driver; Line 66 runs directly between Jemaa el-Fna (Arset El Bilk) and Socoma.', //,,
        },
        durationMinutes: { min: 35, max: 50 },
        distanceKm: 7.8,
        comfort: 2,
        availability: 'daytime-only',
        operatorsOrApps: ['SGTUPM / Marrakech Hafila (formerly Alsa)'],
        pickupPoint: 'Arset El Bilk / Jemaa el-Fna (10 min walk from Mellah) or Socoma Bus Terminus', //,
        dropoffPoint: 'Socoma / Arset El Bilk', //,
      },
      {
        id: 'mellah-socoma-ride-app',
        mode: 'ride-app',
        label: 'Uber / InDrive / Roby',
        tag: 'No Haggling',
        price: {
          currency: 'MAD',
          min: 38,
          max: 60,
          unit: 'per-ride',
          meterExpected: false,
          priceNote: 'Useful for door-to-door apartment pickups in Lotissement Socoma, especially after 20:00 when buses stop.', //,
        },
        durationMinutes: { min: 17, max: 26 },
        distanceKm: 7.5,
        comfort: 4,
        availability: 'frequent',
        operatorsOrApps: ['Uber', 'InDrive', 'Roby'],
        pickupPoint: 'Avenue Houmane El Fetouaki (Mellah) or Socoma Apartment',
        dropoffPoint: 'Socoma 1 / Lotissement Socoma or Place des Ferblantiers',
      },
    ],
    categoryNotes: {
      stays: 'Safe, quiet family apartments at low rates ~10–15 minutes from Menara Airport and 15–20 minutes from downtown.', //
      eats: 'Local neighborhood cafés, bakeries, and modest family eateries.', //,
      'things-to-do': 'Known locally for authentic public bathhouses such as Hammam Al Fatah beside Socoma Mosque rather than tourist monuments.', //,,
      shops: 'Everyday neighborhood groceries, pharmacies, and corner shops.', //
    },
  },

  // 65. Mellah <-> Iziki
  {
    id: 'marrakech:mellah->iziki',
    cityId: 'marrakech',
    fromNeighborhood: 'Mellah',
    toNeighborhood: 'Iziki',
    bidirectional: true,
    summary:
      'Travels ~6.5 km west from Mellah along the Avenue d\'Essaouira / Boulevard Laâyoune corridor to Iziki (Douar Iziki & Iziki 1–3). High-frequency BRT 1 buses and Lines 5, 14, and 66 connect Iziki for 5 MAD, while metered petit taxis take 15–24 minutes (28–44 MAD day).', //,,,
    estimatedDistanceKm: 6.5,
    options: [
      {
        id: 'mellah-iziki-petit-taxi',
        mode: 'petit-taxi',
        label: 'Beige Petit Taxi (Metered)',
        recommended: true,
        tag: 'Best Overall',
        price: {
          currency: 'MAD',
          min: 28,
          max: 44,
          unit: 'per-ride',
          meterExpected: true,
          priceNote:
            'Metered daytime fare is ~28–42 MAD. Tell the driver "Rond-Point Iziki, Avenue d\'Essaouira" or "Iziki Souika, Boulevard Laâyoune" and confirm the meter is on.', //,,
          nightSurchargeNote: '+50% legal surcharge after 20:00 (42–66 MAD metered).',
        },
        durationMinutes: { min: 15, max: 24 },
        distanceKm: 6.8,
        comfort: 3,
        availability: 'always',
        info: 'Runs west via Koutoubia and Menara onto Avenue d\'Essaouira and Boulevard Laâyoune.', //,
        pickupPoint: 'Avenue Houmane El Fetouaki (Mellah) or Rond-Point Iziki', //
        dropoffPoint: 'Rond-Point Iziki / Avenue de Laâyoune or Place des Ferblantiers', //,
        guideSteps: [
          {
            stepNumber: 1,
            title: 'Target Rond-Point Iziki or Boulevard Laâyoune',
            description:
              'Ask for "Rond-Point Iziki" on Avenue d\'Essaouira (for Douar Iziki and the BRT corridor) or "Iziki 3, Boulevard Laâyoune" for southern blocks.', //,,
            landmarkOrStop: 'Rond-Point Iziki',
          },
        ],
      },
      {
        id: 'mellah-iziki-bus',
        mode: 'city-bus',
        label: 'Marrakech Hafila City Bus / BRT 1 (Lines 5, 14, 21, 66 & BRT 1)',
        tag: 'Cheapest',
        price: {
          currency: 'MAD',
          fixed: 5,
          unit: 'per-person',
          priceNote:
            '5 MAD cash to driver. Lines 5, 14, and 66 run directly from Arset El Bilk / Jemaa el-Fna to Iziki / Avenue de Laâyoune; BRT 1 runs every 6–12 min (06:00–22:00) between Bab Doukkala, Guéliz, ONCF Station, and Iziki (note night bus 2N was phased out in late 2025).', //,,,
        },
        durationMinutes: { min: 28, max: 42 }, //,,
        distanceKm: 7.0,
        comfort: 3,
        availability: 'daytime-only',
        operatorsOrApps: ['SGTUPM / Marrakech Hafila (formerly Alsa)'],
        pickupPoint: 'Arset El Bilk / Jemaa el-Fna (Lines 5, 14, 66) or Bab Doukkala / Guéliz (BRT 1)', //,
        dropoffPoint: 'Iziki / Avenue de Laâyoune', //,
      },
      {
        id: 'mellah-iziki-ride-app',
        mode: 'ride-app',
        label: 'Uber / InDrive / Roby',
        tag: 'No Haggling',
        price: {
          currency: 'MAD',
          min: 35,
          max: 55,
          unit: 'per-ride',
          meterExpected: false,
          priceNote: 'Reliable pickup on Rond-Point Iziki or Boulevard Laâyoune without meter negotiation.', //,
        },
        durationMinutes: { min: 16, max: 25 },
        distanceKm: 6.8,
        comfort: 4,
        availability: 'frequent',
        operatorsOrApps: ['Uber', 'InDrive', 'Roby'],
        pickupPoint: 'Avenue Houmane El Fetouaki (Mellah) or Avenue d\'Essaouira / Iziki',
        dropoffPoint: 'Rond-Point Iziki / Iziki 1–3 or Place des Ferblantiers',
      },
    ],
    advices: [
      {
        id: 'miziki-market-pickpockets',
        type: 'safety',
        title: 'Guard Phones & Bags in Crowded Iziki Markets',
        message:
          'Local Redditors note Iziki\'s lively produce markets are great for bargain groceries, but keep phones zipped away and avoid walking alone down unfamiliar side alleys late at night.', //,
      },
    ],
    categoryNotes: {
      stays: 'Local working-class apartment blocks rather than tourist hotels; easiest access via BRT 1 or taxis on Avenue d\'Essaouira.', //,
      eats: 'Cheap neighborhood cafés and street snacks near Souika and Boulevard Laâyoune.', //
      'things-to-do': 'Everyday local market district rather than tourist monuments.', //
      shops: 'Famous among Massira and western Marrakech locals for discount fresh produce and household markets.', //
    },
  },

  // 66. Mellah <-> Azli
  {
    id: 'marrakech:mellah->azli',
    cityId: 'marrakech',
    fromNeighborhood: 'Mellah',
    toNeighborhood: 'Azli',
    bidirectional: true,
    summary:
      'Connects Mellah in the southern Medina with Azli (Azli Nord along Route d\'Essaouira and Azli Sud near the industrial zone, ~6.8 km west-southwest). Direct City Bus 14 runs from Jemaa el-Fna to South Azli for 5 MAD, while metered petit taxis take 16–25 minutes (30–46 MAD day).', //,,,
    estimatedDistanceKm: 6.8,
    options: [
      {
        id: 'mellah-azli-petit-taxi',
        mode: 'petit-taxi',
        label: 'Beige Petit Taxi (Metered)',
        recommended: true,
        tag: 'Best Overall',
        price: {
          currency: 'MAD',
          min: 30,
          max: 46,
          unit: 'per-ride',
          meterExpected: true,
          priceNote:
            'Metered daytime fare is ~30–44 MAD. Specify whether you want "Azli, Route d\'Essaouira / Avenue Laâyoune" or "Azli Sud, Mosquée Azli Sud" so the driver takes the right turn.', //,,
          nightSurchargeNote: '+50% legal surcharge after 20:00 (45–69 MAD metered).',
        },
        durationMinutes: { min: 16, max: 25 },
        distanceKm: 7.2,
        comfort: 3,
        availability: 'always',
        info: 'Travels west past Koutoubia and Menara via Avenue d\'Essaouira or Boulevard Laâyoune into Azli.', //,
        pickupPoint: 'Avenue Houmane El Fetouaki (Mellah) or Avenue Laâyoune (Azli)', //
        dropoffPoint: 'Azli (Route d\'Essaouira / Avenue Laâyoune) or Mosquée Azli Sud', //,
        guideSteps: [
          {
            stepNumber: 1,
            title: 'Distinguish Azli from Azli Sud',
            description:
              'Azli sits along Route d\'Essaouira and Avenue Laâyoune, while Azli Sud extends south toward the industrial zone and Selman/Route d\'Amizmiz side. State "Azli" or "Azli Sud, compteur s\'il vous plaît."', //,,,
            landmarkOrStop: 'Avenue Laâyoune / Mosquée Azli Sud',
          },
        ],
      },
      {
        id: 'mellah-azli-bus',
        mode: 'city-bus',
        label: 'Marrakech Hafila City Bus (Direct Line 14 or Lines 5, 22, 27, 66)',
        tag: 'Cheapest',
        price: {
          currency: 'MAD',
          fixed: 5,
          unit: 'per-person',
          priceNote:
            '5 MAD cash to driver. Line 14 (Jemaa el-Fna – Azli Sud) runs directly into South Azli; Lines 5, 22, 27, and 66 plus BRT 1 serve the Route d\'Essaouira / Iziki edge of northern Azli.', //,,,,
        },
        durationMinutes: { min: 30, max: 45 },
        distanceKm: 7.4,
        comfort: 2,
        availability: 'daytime-only',
        operatorsOrApps: ['SGTUPM / Marrakech Hafila (formerly Alsa)'],
        pickupPoint: 'Arset El Bilk / Jemaa el-Fna (10 min walk from Mellah)', //,
        dropoffPoint: 'Mosquée Azli Sud (Line 14) or Avenue d\'Essaouira (Lines 5, 22, 66)', //,
      },
      {
        id: 'mellah-azli-ride-app',
        mode: 'ride-app',
        label: 'Uber / InDrive / Roby',
        tag: 'No Haggling',
        price: {
          currency: 'MAD',
          min: 38,
          max: 58,
          unit: 'per-ride',
          meterExpected: false,
          priceNote: 'Convenient door-to-door pickup along Boulevard Laâyoune and Lotissement Azli residential streets.', //,
        },
        durationMinutes: { min: 16, max: 26 },
        distanceKm: 7.2,
        comfort: 4,
        availability: 'frequent',
        operatorsOrApps: ['Uber', 'InDrive', 'Roby'],
        pickupPoint: 'Avenue Houmane El Fetouaki (Mellah) or Avenue Laâyoune (Azli)',
        dropoffPoint: 'Azli / Azli Sud Address or Place des Ferblantiers',
      },
    ],
    categoryNotes: {
      stays: 'Flat, calm residential apartment rentals favored by budget travelers and longer-stay visitors wanting local daily life.', //
      eats: 'Sidewalk cafés and neighborhood Moroccan restaurants charging local prices (highlighted by Marrakech residents as a contrast to Medina markups).', //,
      'things-to-do': 'Residential district; South Azli also sits just 230–700m from luxury Route d\'Amizmiz resorts like Selman Marrakech.', //
      shops: 'Local bakeries, pharmacies, and corner markets along Avenue Laâyoune and Route d\'Essaouira.', //,
    },
  },
];

// C) Include if researching City-to-City Routes
export const RESEARCHED_CITY_TO_CITY_ROUTES: CityToCityRoute[] = [];

import type {
  CityTransportProfile,
  NeighborhoodZoneGroup,
  NeighborhoodRoute,
  CityToCityRoute,
} from '../schema';

// A) Include if researching a City Profile
export const RESEARCHED_CITY_PROFILE: Record<string, CityTransportProfile> = {};

// B) Include if researching Neighborhood Zones & Intra-City Routes
export const RESEARCHED_NEIGHBORHOOD_ZONES: NeighborhoodZoneGroup[] = [];

export const RESEARCHED_NEIGHBORHOOD_ROUTES: NeighborhoodRoute[] = [
  // 67. Kasbah <-> Bab Doukkala
  {
    id: 'marrakech:kasbah->bab-doukkala',
    cityId: 'marrakech',
    fromNeighborhood: 'Kasbah',
    toNeighborhood: 'Bab Doukkala',
    bidirectional: true,
    summary:
      'Connects the Royal Kasbah (Bab Agnaou / Place Moulay Yazid / Sidi Mimoun) in the southern Medina with the northwestern Bab Doukkala gate (~2.2 km). A metered petit taxi takes 7–13 minutes around the western ramparts (13–22 MAD day), while walking past Koutoubia or through the souks takes 25–33 minutes.', //,,,
    estimatedDistanceKm: 2.2,
    options: [
      {
        id: 'kasbah-babdoukkala-petit-taxi',
        mode: 'petit-taxi',
        label: 'Beige Petit Taxi (Via Sidi Mimoun & Koutoubia)',
        recommended: true,
        tag: 'Best Overall',
        price: {
          currency: 'MAD',
          min: 13,
          max: 22,
          unit: 'per-ride',
          meterExpected: true,
          priceNote:
            'Metered daytime fare is ~13–20 MAD. Stationary cabs waiting at Bab Agnaou, Place Moulay Yazid, or Bab Doukkala routinely refuse the meter and ask 40–60 MAD flat—walk 100m onto Rue Ibn Rachid / Sidi Mimoun or Avenue Houmane El Fetouaki to flag a moving cab.', //,,,
          nightSurchargeNote: '+50% legal surcharge after 20:00 (20–33 MAD metered).', //,
        },
        durationMinutes: { min: 7, max: 13 },
        distanceKm: 2.4,
        comfort: 3,
        availability: 'always',
        info: 'Drives north past Sidi Mimoun, Koutoubia Gardens, and Bab Nkob directly to Bab Doukkala Gate or Car Park.', //,,
        pickupPoint: 'Rue Ibn Rachid / Sidi Mimoun (Kasbah) or Bab Doukkala Gate', //,
        dropoffPoint: 'Bab Doukkala Gate / Car Park or Place Moulay Yazid / Bab Agnaou', //,
        guideSteps: [
          {
            stepNumber: 1,
            title: 'Walk Clear of the Bab Agnaou or Bab Doukkala Ranks',
            description:
              'Step 100m away from parked cabs onto Rue Ibn Rachid / Avenue Houmane El Fetouaki (Kasbah side) or Rue de Bab Doukkala before flagging a moving beige taxi.', //,
            landmarkOrStop: 'Sidi Mimoun / Avenue Houmane El Fetouaki',
          },
          {
            stepNumber: 2,
            title: 'Specify "Bab Doukkala, Compteur S\'il Vous Plaît"',
            description:
              'Confirm the meter is switched on (~1.70–2.50 MAD start) and tell the driver whether you want the exterior Bab Doukkala bus/taxi square or the interior parking.', //,,
            landmarkOrStop: 'Bab Doukkala Gate',
          },
        ],
        advices: [
          {
            id: 'kbd-rank-refusal',
            type: 'scam-alert',
            title: 'Flat-Fare Quotes at Both Gates',
            message:
              'Both Bab Agnaou and Bab Doukkala are heavy tourist drop-offs where parked drivers quote 40–60 MAD instead of running the meter. Moving cabs on the main boulevard rarely refuse.', //,,
          },
        ],
      },
      {
        id: 'kasbah-babdoukkala-walk',
        mode: 'walk',
        label: 'Walk Along Ramparts (Koutoubia) or Through Medina',
        tag: 'Cheapest',
        price: {
          currency: 'MAD',
          fixed: 0,
          unit: 'per-person',
        },
        durationMinutes: { min: 25, max: 33 }, //,
        distanceKm: 2.1,
        comfort: 3,
        availability: 'always',
        info: 'Walk either along the wide, tree-lined rampart avenues past Koutoubia and Bab Nkob, or diagonally inside the Medina via Jemaa el-Fna, Mouassine, and Dar El Bacha.', //,
        pickupPoint: 'Bab Agnaou / Place Moulay Yazid (Kasbah)',
        dropoffPoint: 'Bab Doukkala Quarter',
      },
      {
        id: 'kasbah-babdoukkala-ride-app',
        mode: 'ride-app',
        label: 'Uber / InDrive / Roby',
        tag: 'No Haggling',
        price: {
          currency: 'MAD',
          min: 20,
          max: 35,
          unit: 'per-ride',
          meterExpected: false,
          priceNote:
            'Upfront fare avoids meter disputes. Walk 100m away from the Bab Agnaou or Bab Doukkala taxi stands before booking InDrive to avoid driver/police friction.', //,,
        },
        durationMinutes: { min: 8, max: 14 },
        distanceKm: 2.4,
        comfort: 4,
        availability: 'frequent',
        operatorsOrApps: ['Uber', 'InDrive', 'Roby'], //,
        pickupPoint: 'Sidi Mimoun / Avenue Houmane El Fetouaki (100m from gate ranks)',
        dropoffPoint: 'Bab Doukkala Mosque / Car Park or Place Moulay Yazid',
      },
      {
        id: 'kasbah-babdoukkala-bus',
        mode: 'city-bus',
        label: 'Marrakech Hafila City Bus (From Koutoubia / Arset El Bilk)',
        price: {
          currency: 'MAD',
          fixed: 5,
          unit: 'per-person',
          priceNote:
            '5 MAD cash to driver on regular orange city buses (e.g., Line 1 Jemaa el-Fna–Bab Doukkala). Do not board Airport Express Line 19 for this short hop, as it charges a flat 30 MAD.', //,,
        },
        durationMinutes: { min: 18, max: 26 },
        distanceKm: 2.4,
        comfort: 2,
        availability: 'daytime-only',
        operatorsOrApps: ['SGTUPM / Marrakech Hafila (formerly Alsa)'], //,
        pickupPoint: 'Koutoubia / Arset El Bilk (8–11 min walk from Bab Agnaou)', //,
        dropoffPoint: 'Bab Doukkala Bus Hub', //,
      },
    ],
    categoryNotes: {
      stays: 'Useful cross-Medina transfer if moving between a southern Kasbah riad (drop at Bab Agnaou / Place Moulay Yazid) and a Bab Doukkala riad.', //,
      eats: 'Bab Doukkala has authentic neighborhood bakeries and local tagine spots; take a petit taxi back to Bab Agnaou after 22:00.', //,
      'things-to-do': 'Pairs the Saadian Tombs and Kasbah Mosque with Dar El Bacha museum and the western ramparts.', //,
      shops: 'Walk the interior souk route via Rue Mouassine for boutiques and traditional crafts along the way.',
    },
  },

  // 68. Kasbah <-> Riad Laarous
  {
    id: 'marrakech:kasbah->riad-laarous',
    cityId: 'marrakech',
    fromNeighborhood: 'Kasbah',
    toNeighborhood: 'Riad Laarous',
    bidirectional: true,
    summary:
      'Links the southern Royal Kasbah with residential Riad Laarous in the northwestern Medina (~1.9 km). Petit taxis loop around Koutoubia and Bab Doukkala into Place Riad Laarous Car Park in 8–14 minutes (14–22 MAD metered), or you can walk straight through Jemaa el-Fna and Mouassine in 22–28 minutes.', //,,
    estimatedDistanceKm: 1.9,
    options: [
      {
        id: 'kasbah-riadlaarous-petit-taxi',
        mode: 'petit-taxi',
        label: 'Beige Petit Taxi to Place Riad Laarous Car Park',
        recommended: true,
        tag: 'Best Overall',
        price: {
          currency: 'MAD',
          min: 14,
          max: 24,
          unit: 'per-ride',
          meterExpected: true,
          priceNote:
            'Metered daytime fare is 14–22 MAD (stationary cabs at Bab Agnaou often ask 35–50 MAD flat). Some drivers decline driving down narrow Rue El Gza at busy hours and drop at Bab Doukkala instead (6–8 min extra walk).', //,
          nightSurchargeNote: '+50% legal surcharge after 20:00 (21–36 MAD metered).', //,
        },
        durationMinutes: { min: 8, max: 14 },
        distanceKm: 2.5,
        comfort: 3,
        availability: 'always',
        info: 'Loops west past Sidi Mimoun, Koutoubia, and Bab Doukkala into Rue El Gza to Place Riad Laarous Car Park, leaving a 2–5 minute walk to riad doors.', //
        pickupPoint: 'Rue Ibn Rachid / Sidi Mimoun (Kasbah) or Place Riad Laarous Car Park', //
        dropoffPoint: 'Place Riad Laarous Car Park or Bab Agnaou / Place Moulay Yazid',
        guideSteps: [
          {
            stepNumber: 1,
            title: 'Confirm Place Riad Laarous Drop-Off',
            description:
              'Ask for "Place Riad Laarous, compteur s\'il vous plaît." If traffic in Rue El Gza is blocked, Bab Doukkala Gate is a quick backup drop-off 6–8 minutes on foot.', //
            landmarkOrStop: 'Place Riad Laarous Car Park',
          },
          {
            stepNumber: 2,
            title: 'Navigate the Final Pedestrian Derbs Offline',
            description:
              'Riad Laarous alleys branch off the car park square without car access; use an offline map or have riad staff meet you at the square.', //,,
          },
        ],
        advices: [
          {
            id: 'krl-faux-guides',
            type: 'scam-alert',
            title: 'Decline Unofficial "Direction Helpers" at the Car Park',
            message:
              'Men loitering at Place Riad Laarous and Bab Agnaou frequently claim a lane is closed or offer to walk you to your riad before demanding 50–100 MAD.', //,
          },
        ],
      },
      {
        id: 'kasbah-riadlaarous-walk',
        mode: 'walk',
        label: 'Walk via Jemaa el-Fna & Rue Mouassine',
        tag: 'Cheapest',
        price: {
          currency: 'MAD',
          fixed: 0,
          unit: 'per-person',
        },
        durationMinutes: { min: 22, max: 28 },
        distanceKm: 1.8,
        comfort: 3,
        availability: 'always',
        info: 'Straightforward daytime Medina stroll north past Jemaa el-Fna, Rue Mouassine, and Dar El Bacha into Rue Riad Laarous.', //,
        pickupPoint: 'Bab Agnaou / Place Moulay Yazid (Kasbah)',
        dropoffPoint: 'Riad Laarous',
      },
      {
        id: 'kasbah-riadlaarous-ride-app',
        mode: 'ride-app',
        label: 'Uber / InDrive / Roby',
        price: {
          currency: 'MAD',
          min: 20,
          max: 36,
          unit: 'per-ride',
          meterExpected: false,
          priceNote: 'Pin Place Riad Laarous Car Park or Bab Agnaou / Sidi Mimoun—drivers cannot enter interior residential derbs.', //,
        },
        durationMinutes: { min: 9, max: 16 },
        distanceKm: 2.5,
        comfort: 4,
        availability: 'frequent',
        operatorsOrApps: ['Uber', 'InDrive', 'Roby'], //,
        pickupPoint: 'Sidi Mimoun / Avenue Houmane El Fetouaki or Place Riad Laarous',
        dropoffPoint: 'Place Riad Laarous Car Park or Place Moulay Yazid',
      },
    ],
    categoryNotes: {
      stays: 'Both districts are riad-heavy; Kasbah offers easier car drops at Place Moulay Yazid/Bab Agnaou while Riad Laarous requires a short walk from Place Riad Laarous.', //,
      eats: 'Easy dinner pairing between Rue de la Kasbah rooftops and Riad Laarous/Dar El Bacha courtyard restaurants; use a taxi after 22:00.', //
      'things-to-do': 'Connects the Saadian Tombs and El Badi Palace with Le Jardin Secret and Dar El Bacha Museum.', //,
      shops: 'Passes through Mouassine and Dar El Bacha artisan boutiques and carpet galleries.',
    },
  },

  // 69. Kasbah <-> Kaat Benahid
  {
    id: 'marrakech:kasbah->kaat-benahid',
    cityId: 'marrakech',
    fromNeighborhood: 'Kasbah',
    toNeighborhood: 'Kaat Benahid',
    bidirectional: true,
    summary:
      'Crosses from the southern Kasbah to Kaat Benahid beside Ben Youssef Madrasa in the northern Medina (~1.8 km). Walking straight north through Jemaa el-Fna and the souks takes 22–28 minutes and is faster than driving the outer perimeter loop to Place Moukef or Bab Debbagh.', //,,,
    estimatedDistanceKm: 1.8,
    options: [
      {
        id: 'kasbah-kaatbenahid-walk',
        mode: 'walk',
        label: 'Walk North via Jemaa el-Fna & Main Souks',
        recommended: true,
        tag: 'Best Overall',
        price: {
          currency: 'MAD',
          fixed: 0,
          unit: 'per-person',
        },
        durationMinutes: { min: 22, max: 28 }, //
        distanceKm: 1.8,
        comfort: 3,
        availability: 'always',
        info: 'Direct pedestrian spine from Bab Agnaou north through Rue de la Kasbah, Jemaa el-Fna, Souk Semmarine, Rahba Kedima, and Ben Youssef Madrasa into Kaat Benahid.', //,,
        pickupPoint: 'Bab Agnaou / Saadian Tombs (Kasbah)',
        dropoffPoint: 'Ben Youssef Madrasa / Kaat Benahid',
        guideSteps: [
          {
            stepNumber: 1,
            title: 'Walk North from Bab Agnaou to Jemaa el-Fna (~10 min)',
            description:
              'Follow Rue de la Kasbah north past Place Foucauld straight onto Jemaa el-Fna.', //,
            landmarkOrStop: 'Jemaa el-Fna',
          },
          {
            stepNumber: 2,
            title: 'Follow the Main Souk Spine to Ben Youssef (~15 min)',
            description:
              'Enter Souk Semmarine on the north side of the square, bear right past Rahba Kedima (Spice Square), and follow signs to Medersa Ben Youssef and Kaat Benahid.', //,,
            landmarkOrStop: 'Souk Semmarine / Ben Youssef Madrasa',
          },
        ],
        advices: [
          {
            id: 'kkb-gps-drift',
            type: 'tip',
            title: 'Use Offline Maps & Landmark Orientation',
            message:
              'Narrow souk walls cause GPS bounce around Kaat Benahid. Navigate by main landmarks (Jemaa el-Fna, Rahba Kedima, Ben Youssef) and ask seated shopkeepers rather than street touts.', //,,
          },
        ],
      },
      {
        id: 'kasbah-kaatbenahid-petit-taxi',
        mode: 'petit-taxi',
        label: 'Beige Petit Taxi to Place El Moukef or Bab Debbagh',
        tag: 'With Luggage',
        price: {
          currency: 'MAD',
          min: 15,
          max: 25,
          unit: 'per-ride',
          meterExpected: true,
          priceNote:
            'Metered fare looping outside the walls is 15–24 MAD day (ranks often quote 35–55 MAD flat). Drivers stop at Place El Moukef (Ben Youssef side) or Bab Debbagh, leaving a 3–8 min walk (250–500m) through pedestrian lanes.', //,,
          nightSurchargeNote: '+50% legal surcharge after 20:00 (23–38 MAD metered).', //,
        },
        durationMinutes: { min: 12, max: 20 },
        distanceKm: 3.2,
        comfort: 3,
        availability: 'always',
        info: 'Recommended only when moving luggage between riads or late at night, looping east around Bab Aghmat and Bab Debbagh or west via Bab Doukkala.', //,
        pickupPoint: 'Rue Ibn Rachid / Bab Agnaou (Kasbah) or Place El Moukef',
        dropoffPoint: 'Place El Moukef (Ben Youssef Side) / Bab Debbagh or Place Moulay Yazid',
        advices: [
          {
            id: 'kkb-tannery-touts',
            type: 'scam-alert',
            title: 'Watch for Tannery Touts If Dropped at Bab Debbagh',
            message:
              'If taking a taxi to Bab Debbagh, decline anyone offering "free mint" or claiming your riad street is blocked to lure you to the tanneries.', //,
          },
        ],
      },
      {
        id: 'kasbah-kaatbenahid-ride-app',
        mode: 'ride-app',
        label: 'Uber / InDrive to Place El Moukef',
        price: {
          currency: 'MAD',
          min: 22,
          max: 38,
          unit: 'per-ride',
          meterExpected: false,
          priceNote: 'Set pin to Place El Moukef (Naji Parking) or Sidi Mimoun/Bab Agnaou—never inside pedestrian souk alleys.', //,
        },
        durationMinutes: { min: 12, max: 20 },
        distanceKm: 3.2,
        comfort: 4,
        availability: 'frequent',
        operatorsOrApps: ['Uber', 'InDrive', 'Roby'], //,
        pickupPoint: 'Sidi Mimoun / Avenue Houmane El Fetouaki',
        dropoffPoint: 'Place El Moukef (Ben Youssef Side)',
      },
    ],
    categoryNotes: {
      stays: 'If transferring suitcases between Kasbah and Kaat Benahid, ask your riad for a handcart porter at Place El Moukef (20–40 MAD tip) or Bab Agnaou.', //,
      eats: 'Walk during daylight; at night, take a taxi between Bab Agnaou and Place El Moukef to skip dark quieter souk alleys after shops close.', //,
      'things-to-do': 'Classic full-Medina cultural axis joining the Saadian Tombs and Kasbah Mosque with Ben Youssef Madrasa, Almoravid Koubba, and Marrakech Museum.', //,,
      shops: 'Traverses Marrakech\'s primary artisan souks (leather, carpets, lamps, spices).', //
    },
  },

  // 70. Kasbah <-> Guéliz
  {
    id: 'marrakech:kasbah->gueliz',
    cityId: 'marrakech',
    fromNeighborhood: 'Kasbah',
    toNeighborhood: 'Guéliz',
    bidirectional: true,
    summary:
      'Links the southern Royal Kasbah with Marrakech\'s modern Ville Nouvelle (Guéliz — Place du 16 Novembre, Carré Eden, ONCF Train Station, ~3.3 km northwest). A metered petit taxi takes 10–18 minutes (15–26 MAD day), city buses run from Koutoubia/Sidi Mimoun for 5 MAD, and the Avenue Mohammed V walk takes 35–45 minutes.', //,,,,
    estimatedDistanceKm: 3.3,
    options: [
      {
        id: 'kasbah-gueliz-petit-taxi',
        mode: 'petit-taxi',
        label: 'Beige Petit Taxi (Metered)',
        recommended: true,
        tag: 'Best Overall',
        price: {
          currency: 'MAD',
          min: 15,
          max: 26,
          unit: 'per-ride',
          meterExpected: true,
          priceNote:
            'Fair daytime metered fare is 15–25 MAD to Place du 16 Novembre / Carré Eden / ONCF Station. Parked cabs at Bab Agnaou or Carré Eden routinely quote 40–80 MAD (up to 100 MAD late night)—walk 100m to Rue Ibn Rachid / Sidi Mimoun or Avenue Mohammed V to hail a moving cab.', //,,,
          nightSurchargeNote: '+50% legal surcharge after 20:00 (22–39 MAD metered).', //,
        },
        durationMinutes: { min: 10, max: 18 },
        distanceKm: 3.5,
        comfort: 3,
        availability: 'always',
        info: 'Fast ride past Sidi Mimoun and Koutoubia straight up Avenue Mohammed V into central Guéliz.', //,
        pickupPoint: 'Rue Ibn Rachid / Sidi Mimoun (Kasbah) or Avenue Mohammed V (Guéliz)',
        dropoffPoint: 'Place du 16 Novembre / Carré Eden / ONCF Station or Bab Agnaou', //,
        guideSteps: [
          {
            stepNumber: 1,
            title: 'Step Out to Sidi Mimoun or Avenue Mohammed V',
            description:
              'Avoid stationary taxi queues right outside Bab Agnaou or Carré Eden; hail a moving cab and ask for "Place du 16 Novembre / Carré Eden, compteur s\'il vous plaît."', //,
            landmarkOrStop: 'Sidi Mimoun / Avenue Mohammed V',
          },
          {
            stepNumber: 2,
            title: 'Expect Slower Progress Around 17:30–20:00',
            description:
              'Evening traffic around Koutoubia and Place du 16 Novembre stretches the drive from ~10 min to 18–25 min.', //
          },
        ],
      },
      {
        id: 'kasbah-gueliz-ride-app',
        mode: 'ride-app',
        label: 'Uber / InDrive / Roby',
        tag: 'No Haggling',
        price: {
          currency: 'MAD',
          min: 24,
          max: 42,
          unit: 'per-ride',
          meterExpected: false,
          priceNote:
            'Upfront pricing eliminates haggling; in Kasbah, set your pickup at Sidi Mimoun or Avenue Houmane El Fetouaki 100m clear of Bab Agnaou rank.', //,,
        },
        durationMinutes: { min: 10, max: 18 },
        distanceKm: 3.5,
        comfort: 4,
        availability: 'frequent',
        operatorsOrApps: ['Uber', 'InDrive', 'Roby'], //,
        pickupPoint: 'Sidi Mimoun / Avenue Houmane El Fetouaki or any Guéliz street',
        dropoffPoint: 'Carré Eden / Place du 16 Novembre or Bab Agnaou / Place Moulay Yazid',
      },
      {
        id: 'kasbah-gueliz-bus',
        mode: 'city-bus',
        label: 'Marrakech Hafila City Bus (From Sidi Mimoun / Koutoubia)',
        tag: 'Cheapest',
        price: {
          currency: 'MAD',
          fixed: 5,
          unit: 'per-person',
          priceNote:
            '5 MAD cash to driver on regular orange SGTUPM/Hafila lines along Avenue Mohammed V (avoid Airport Line 19 unless willing to pay its 30 MAD airport rate).', //,,
        },
        durationMinutes: { min: 20, max: 32 },
        distanceKm: 3.5,
        comfort: 2,
        availability: 'daytime-only',
        operatorsOrApps: ['SGTUPM / Marrakech Hafila (formerly Alsa)'], //,
        pickupPoint: 'Sidi Mimoun or Arset El Bilk / Koutoubia (6–10 min walk from Bab Agnaou)', //
        dropoffPoint: 'Grande Poste / Place du 16 Novembre / Carré Eden (Guéliz)', //
      },
      {
        id: 'kasbah-gueliz-walk',
        mode: 'walk',
        label: 'Walk via Koutoubia & Avenue Mohammed V',
        price: {
          currency: 'MAD',
          fixed: 0,
          unit: 'per-person',
        },
        durationMinutes: { min: 35, max: 45 }, //,
        distanceKm: 3.3,
        comfort: 3,
        availability: 'always',
        info: 'Flat paved walk past Sidi Mimoun, Koutoubia Gardens, Cyber Park, and straight up tree-lined Avenue Mohammed V (about 23 min to the ONCF train station area or ~40 min to Place du 16 Novembre).', //,,
        pickupPoint: 'Bab Agnaou / Sidi Mimoun (Kasbah)',
        dropoffPoint: 'Place du 16 Novembre (Guéliz)',
      },
      {
        id: 'kasbah-gueliz-caleche',
        mode: 'caleche',
        label: 'Horse-Drawn Calèche (Scenic Ride)',
        price: {
          currency: 'MAD',
          min: 150,
          max: 250,
          unit: 'per-car',
          meterExpected: false,
          priceNote:
            'No official posted meter tariff; expect 150–250 MAD per carriage negotiated before boarding (avoid midday summer heat).', //,
        },
        durationMinutes: { min: 22, max: 35 },
        distanceKm: 3.6,
        comfort: 3,
        availability: 'frequent',
        pickupPoint: 'Square de Foucauld / Koutoubia / Bab Agnaou Ramparts', //
        dropoffPoint: 'Avenue Mohammed V / Place du 16 Novembre (Guéliz)',
      },
    ],
    categoryNotes: {
      stays: 'Great link if catching an ONCF train from Marrakech Station in Guéliz while staying in a Kasbah riad (allow 15–25 min by taxi plus walking out of your derb).', //,
      eats: 'Easy 12-minute taxi ride from Kasbah riads to Guéliz licensed restaurants, wine bars, and modern cafés.', //
      'things-to-do': 'Combines the Royal Kasbah monuments with Théâtre Royal, contemporary galleries, and onward walks to Jardin Majorelle.', //
      shops: 'Jump from Kasbah spice/leather shops to Guéliz fixed-price concept stores, Zara/Carré Eden, and pharmacies.', //
    },
  },

  // 71. Kasbah <-> Hivernage
  {
    id: 'marrakech:kasbah->hivernage',
    cityId: 'marrakech',
    fromNeighborhood: 'Kasbah',
    toNeighborhood: 'Hivernage',
    bidirectional: true,
    summary:
      'Immediately adjacent districts separated only by Sidi Mimoun, Koutoubia Gardens, and Bab Jdid (~1.9 km). A metered petit taxi takes 5–11 minutes (10–20 MAD day), while walking past La Mamounia takes 16–28 minutes.', //,,
    estimatedDistanceKm: 1.9,
    options: [
      {
        id: 'kasbah-hivernage-petit-taxi',
        mode: 'petit-taxi',
        label: 'Beige Petit Taxi (Metered)',
        recommended: true,
        tag: 'Best Overall',
        price: {
          currency: 'MAD',
          min: 10,
          max: 20,
          unit: 'per-ride',
          meterExpected: true,
          priceNote:
            'Metered daytime fare is ~10–18 MAD to La Mamounia / Avenue Echouhada or ~14–20 MAD to Menara Mall / Avenue Mohammed VI. Stationary cabs outside Hivernage hotels and nightclubs after midnight routinely refuse meters and demand 50–100 MAD.', //,
          nightSurchargeNote: '+50% legal surcharge after 20:00 (15–30 MAD metered).', //,
        },
        durationMinutes: { min: 5, max: 11 },
        distanceKm: 2.0,
        comfort: 3,
        availability: 'always',
        info: 'Short hop west past Sidi Mimoun and Bab Jdid onto Avenue Echouhada or Avenue Mohammed VI.', //
        pickupPoint: 'Sidi Mimoun / Rue Ibn Rachid (Kasbah) or Avenue Mohammed VI (Hivernage)',
        dropoffPoint: 'Hivernage Hotel / Menara Mall or Bab Agnaou / Place Moulay Yazid',
        guideSteps: [
          {
            stepNumber: 1,
            title: 'Walk Onto Avenue Mohammed VI When Leaving Late-Night Venues',
            description:
              'Avoid cabs queued outside Hivernage nightclubs and casinos; step onto the main avenue to flag a moving taxi with the meter or request Uber/Roby.', //
            landmarkOrStop: 'Avenue Mohammed VI / Avenue Echouhada',
          },
        ],
        advices: [
          {
            id: 'kh-conference-traffic',
            type: 'tip',
            title: 'Watch for Palais des Congrès Event Congestion',
            message:
              'Major conferences or galas at Palais des Congrès on Avenue Mohammed VI can temporarily back up Hivernage roundabouts in the evening.', //
          },
        ],
      },
      {
        id: 'kasbah-hivernage-walk',
        mode: 'walk',
        label: 'Walk via Sidi Mimoun & Bab Jdid',
        tag: 'Cheapest',
        price: {
          currency: 'MAD',
          fixed: 0,
          unit: 'per-person',
        },
        durationMinutes: { min: 16, max: 28 }, //,
        distanceKm: 1.8,
        comfort: 4,
        availability: 'always',
        info: 'Flat, pleasant walk past Sidi Mimoun and Koutoubia Gardens through Bab Jdid past La Mamounia (~15 min to eastern Hivernage, ~25–28 min to Menara Mall). Pleasant in daytime and early evening; take a taxi after midnight.', //,,
        pickupPoint: 'Bab Agnaou / Sidi Mimoun (Kasbah)',
        dropoffPoint: 'Avenue Echouhada / Avenue Mohammed VI (Hivernage)',
      },
      {
        id: 'kasbah-hivernage-ride-app',
        mode: 'ride-app',
        label: 'Uber / InDrive / Roby',
        tag: 'Late Night Option',
        price: {
          currency: 'MAD',
          min: 20,
          max: 35,
          unit: 'per-ride',
          meterExpected: false,
          priceNote: 'Often cheaper than stationary nightclub taxis after midnight; Uber and Roby pick up smoothly at Hivernage hotel/avenue curbs.', //
        },
        durationMinutes: { min: 6, max: 12 },
        distanceKm: 2.0,
        comfort: 4,
        availability: 'frequent',
        operatorsOrApps: ['Uber', 'InDrive', 'Roby'], //
        pickupPoint: 'Sidi Mimoun (Kasbah) or Hivernage side streets',
        dropoffPoint: 'Hivernage Venue or Bab Agnaou / Place Moulay Yazid',
      },
      {
        id: 'kasbah-hivernage-bus',
        mode: 'city-bus',
        label: 'Marrakech Hafila City Bus (From Sidi Mimoun / Koutoubia)',
        price: {
          currency: 'MAD',
          fixed: 5,
          unit: 'per-person',
          priceNote:
            '5 MAD cash to driver on regular orange city lines serving Avenue Mohammed VI / Menara Mall; avoid Airport Line 19 (30 MAD flat rate).', //,
        },
        durationMinutes: { min: 14, max: 22 },
        distanceKm: 2.1,
        comfort: 2,
        availability: 'daytime-only',
        operatorsOrApps: ['SGTUPM / Marrakech Hafila (formerly Alsa)'], //
        pickupPoint: 'Sidi Mimoun or Koutoubia / Arset El Bilk', //
        dropoffPoint: 'Avenue Mohammed VI / Menara Mall',
      },
    ],
    categoryNotes: {
      stays: 'Ideal pairing when moving from a Kasbah riad to an Hivernage resort hotel with pool and driveway access—under 10 minutes by car.', //
      eats: 'Closest luxury dining, rooftop bars, and nightlife district to the Kasbah; walk before dusk and ride a taxi/Uber back after dinner.', //
      'things-to-do': 'Connects the Royal Kasbah palaces and Saadian Tombs with La Mamounia gardens, Royal Tennis Club, and Menara Gardens.', //
      shops: 'Menara Mall on Avenue Mohammed VI provides modern retail and a Carrefour supermarket just a 6–8 min drive from Bab Agnaou.',
    },
  },
];

// C) Include if researching City-to-City Routes
export const RESEARCHED_CITY_TO_CITY_ROUTES: CityToCityRoute[] = [];


import type {
  CityTransportProfile,
  NeighborhoodZoneGroup,
  NeighborhoodRoute,
  CityToCityRoute,
} from '../schema';

// A) Include if researching a City Profile
export const RESEARCHED_CITY_PROFILE: Record<string, CityTransportProfile> = {};

// B) Include if researching Neighborhood Zones & Intra-City Routes
export const RESEARCHED_NEIGHBORHOOD_ZONES: NeighborhoodZoneGroup[] = [];

export const RESEARCHED_NEIGHBORHOOD_ROUTES: NeighborhoodRoute[] = [
  // 72. Kasbah <-> Majorelle
  {
    id: 'marrakech:kasbah->majorelle',
    cityId: 'marrakech',
    fromNeighborhood: 'Kasbah',
    toNeighborhood: 'Majorelle',
    bidirectional: true,
    summary:
      'Connects the southern Royal Kasbah (Bab Agnaou / Sidi Mimoun) with Jardin Majorelle and Musée Yves Saint Laurent north of Guéliz (~3.9 km). A metered petit taxi takes 10–18 minutes (18–30 MAD day), though drivers parked right at Bab Agnaou and the Majorelle gate routinely refuse meters and demand 50–100 MAD.', //,
    estimatedDistanceKm: 3.9,
    options: [
      {
        id: 'kasbah-majorelle-petit-taxi',
        mode: 'petit-taxi',
        label: 'Beige Petit Taxi (Metered)',
        recommended: true,
        tag: 'Best Overall',
        price: {
          currency: 'MAD',
          min: 18,
          max: 30,
          unit: 'per-ride',
          meterExpected: true,
          priceNote:
            'Fair daytime metered fare is 18–28 MAD. Stationary cabs outside Bab Agnaou and Jardin Majorelle almost always quote 50–80 MAD flat; walk 100m to Rue Ibn Rachid / Sidi Mimoun (Kasbah) or west onto Boulevard Yaacoub El Mansour (Majorelle) to flag a moving cab.', //,
          nightSurchargeNote: '+50% legal surcharge after 20:00 (27–45 MAD metered).',
        },
        durationMinutes: { min: 10, max: 18 },
        distanceKm: 4.1,
        comfort: 3,
        availability: 'always',
        info: 'Runs north past Sidi Mimoun, Koutoubia, and Guéliz straight onto Rue Yves Saint Laurent.',
        pickupPoint: 'Sidi Mimoun / Rue Ibn Rachid (Kasbah) or Boulevard Yaacoub El Mansour (near Majorelle)', //,
        dropoffPoint: 'Rue Yves Saint Laurent (Jardin Majorelle) or Bab Agnaou / Place Moulay Yazid',
        guideSteps: [
          {
            stepNumber: 1,
            title: 'Buy Your Majorelle QR Ticket Online First',
            description:
              'Jardin Majorelle uses timed online-only entry tickets; have your QR slot ready before leaving the Kasbah.',
            landmarkOrStop: 'Jardin Majorelle Gate (Rue Yves Saint Laurent)',
          },
          {
            stepNumber: 2,
            title: 'Walk West Away from the Majorelle Gate on Return',
            description:
              'When departing Majorelle, walk 5–10 minutes west toward Boulevard Yaacoub El Mansour or Avenue Allal El Fassi before hailing a moving cab or booking a ride-app.', //
            landmarkOrStop: 'Boulevard Yaacoub El Mansour',
          },
        ],
        advices: [
          {
            id: 'km-majorelle-gate-police',
            type: 'warning',
            title: 'Avoid Ordering InDrive Right at Majorelle\'s Entrance',
            message:
              'Recent Marrakech Reddit reports warn against requesting InDrive directly outside Jardin Majorelle due to heavy taxi-rank hostility and police checks—walk 5–10 minutes west first.', //
          },
        ],
      },
      {
        id: 'kasbah-majorelle-ride-app',
        mode: 'ride-app',
        label: 'Uber / Roby / InDrive',
        tag: 'No Haggling',
        price: {
          currency: 'MAD',
          min: 26,
          max: 44,
          unit: 'per-ride',
          meterExpected: false,
          priceNote:
            'Upfront pricing (Uber dispatches licensed VTCs and Roby sends licensed cabs). At Bab Agnaou and Majorelle, walk 100–300m away from the tourist taxi ranks before requesting InDrive.', //
        },
        durationMinutes: { min: 11, max: 20 },
        distanceKm: 4.1,
        comfort: 4,
        availability: 'frequent',
        operatorsOrApps: ['Uber', 'Roby', 'InDrive'], //
        pickupPoint: 'Sidi Mimoun / Avenue Houmane El Fetouaki or side streets west of Majorelle', //
        dropoffPoint: 'Rue Yves Saint Laurent or Place Moulay Yazid / Bab Agnaou',
      },
      {
        id: 'kasbah-majorelle-bus',
        mode: 'city-bus',
        label: 'Marrakech Hafila City Bus (Lines 11, 12, 15, 18)',
        tag: 'Cheapest',
        price: {
          currency: 'MAD',
          fixed: 5,
          unit: 'per-person',
          priceNote: '5 MAD cash to driver; board at Arset El Bilk / Koutoubia / Jemaa el-Fna (7–11 min walk from Bab Agnaou) and alight at Ben Tbib or Alfa 2000.', //
        },
        durationMinutes: { min: 24, max: 36 },
        distanceKm: 4.2,
        comfort: 2,
        availability: 'daytime-only',
        operatorsOrApps: ['SGTUPM / Marrakech Hafila (formerly Alsa)'],
        pickupPoint: 'Arset El Bilk / Jemaa el-Fna stops (7–11 min walk from Bab Agnaou)', //
        dropoffPoint: 'Ben Tbib / Alfa 2000 (2–6 min walk to Jardin Majorelle)',
      },
      {
        id: 'kasbah-majorelle-walk',
        mode: 'walk',
        label: 'Walk Through Medina or Via Avenue Mohammed V',
        price: {
          currency: 'MAD',
          fixed: 0,
          unit: 'per-person',
        },
        durationMinutes: { min: 42, max: 55 }, //
        distanceKm: 3.8,
        comfort: 2,
        availability: 'always',
        info: 'Travelers on Reddit highlight the ~45–55 min return walk back to Bab Agnaou as a scenic way to explore the Medina, though taking a taxi outbound saves energy for the gardens.', //
        pickupPoint: 'Bab Agnaou (Kasbah)',
        dropoffPoint: 'Jardin Majorelle',
      },
    ],
    categoryNotes: {
      stays: 'Useful cross-town move if switching from a quiet Kasbah riad to a boutique apartment near Majorelle/Guéliz.',
      eats: 'Rue Yves Saint Laurent has relaxed lunch cafés and bistros for after your morning garden visit.',
      'things-to-do': 'Pairs the Saadian Tombs and Royal Kasbah with Jardin Majorelle, Musée Pierre Bergé, and Musée Yves Saint Laurent.', //
      shops: '33 Rue Majorelle opposite the garden offers curated, fixed-price Moroccan design compared to Kasbah bazaars.',
    },
  },

  // 73. Kasbah <-> Palmeraie
  {
    id: 'marrakech:kasbah->palmeraie',
    cityId: 'marrakech',
    fromNeighborhood: 'Kasbah',
    toNeighborhood: 'Palmeraie',
    bidirectional: true,
    summary:
      'Travels 9–14 km northeast from the southern Kasbah to the Palmeraie oasis resorts, golf courses, and villas. Because outer Palmeraie sits beyond the urban petit-taxi meter zone, negotiated grand taxis, hotel transfers, or Uber VTCs (80–180 MAD) are the most reliable choices.', //,,
    estimatedDistanceKm: 10.8,
    options: [
      {
        id: 'kasbah-palmeraie-grand-taxi',
        mode: 'grand-taxi',
        label: 'Private Grand Taxi (Negotiated) or Hotel Transfer',
        recommended: true,
        tag: 'Best Overall',
        price: {
          currency: 'MAD',
          min: 80,
          max: 180,
          unit: 'per-car',
          meterExpected: false,
          priceNote:
            'No meter; agree the fare upfront. Fair negotiated rate is 80–120 MAD to inner Palmeraie and 120–180 MAD to outer resorts; taxis waiting outside Palmeraie hotels routinely quote 150–200 MAD back to Bab Agnaou.', //,
          nightSurchargeNote: 'Expect 150–220 MAD late at night or for remote villa tracks.',
        },
        durationMinutes: { min: 20, max: 35 },
        distanceKm: 11.5,
        comfort: 4,
        availability: 'always',
        info: 'Grand taxis (up to 6 seats) handle the outer Circuit de la Palmeraie and golf resorts without city-limit refusals.', //
        pickupPoint: 'Bab Agnaou / Sidi Mimoun (Kasbah) or Palmeraie Resort Gate',
        dropoffPoint: 'Named Resort Reception or Exact Villa GPS Pin', //
        guideSteps: [
          {
            stepNumber: 1,
            title: 'Share a Resort Name or Exact Maps Pin',
            description:
              'Palmeraie spans many kilometers of palm groves and unmarked villa lanes; give the exact resort (e.g., PalmGolf, Club Med, Iberostar) or open Google Maps for the driver.', //
            landmarkOrStop: 'Circuit de la Palmeraie',
          },
          {
            stepNumber: 2,
            title: 'Pre-Arrange Your Return Pickup',
            description:
              'Empty cabs rarely cruise quiet Palmeraie tracks—ask your driver for a timed return pickup or confirm your resort\'s fixed taxi rate before heading out.',
          },
        ],
      },
      {
        id: 'kasbah-palmeraie-ride-app',
        mode: 'ride-app',
        label: 'Uber (Licensed VTC) or InDrive',
        tag: 'No Haggling',
        price: {
          currency: 'MAD',
          min: 80,
          max: 165,
          unit: 'per-ride',
          meterExpected: false,
          priceNote:
            'Uber\'s licensed vans work cleanly outbound from Sidi Mimoun / Kasbah; however, availability returning from deep Palmeraie resorts can be sparse with long wait times.', //
        },
        durationMinutes: { min: 20, max: 35 },
        distanceKm: 11.5,
        comfort: 4,
        availability: 'limited',
        operatorsOrApps: ['Uber', 'InDrive'],
        pickupPoint: 'Sidi Mimoun / Avenue Houmane El Fetouaki (Kasbah) or resort entrance',
        dropoffPoint: 'Palmeraie Resort / Bab Agnaou',
      },
      {
        id: 'kasbah-palmeraie-petit-taxi',
        mode: 'petit-taxi',
        label: 'Beige Petit Taxi (Inner Palmeraie Edge / Negotiated)',
        price: {
          currency: 'MAD',
          min: 70,
          max: 150,
          unit: 'per-ride',
          meterExpected: false,
          priceNote:
            'Petit taxis are officially restricted to urban limits; drivers sometimes agree to inner Palmeraie / Route de Fès edge for 70–120 MAD negotiated, but often refuse deeper resorts.', //
        },
        durationMinutes: { min: 18, max: 30 },
        distanceKm: 9.8,
        comfort: 3,
        availability: 'limited',
        pickupPoint: 'Sidi Mimoun / Rue Ibn Rachid (Kasbah)',
        dropoffPoint: 'Inner Palmeraie / Route de Fès Edge', //
      },
      {
        id: 'kasbah-palmeraie-bus',
        mode: 'city-bus',
        label: 'Marrakech Hafila City Bus (Palmeraie Outer Edge Only)',
        tag: 'Cheapest',
        price: {
          currency: 'MAD',
          fixed: 5,
          unit: 'per-person',
          priceNote:
            '5 MAD cash to driver; only reaches outer main roads (e.g., Line 2 from Jemaa el-Fna/Sidi Mimoun corridor to Aïn Itti, or Lines 17 & 26 along Route de Fès / Dar Tounsi / Tamsna), not interior resorts.', //,,
        },
        durationMinutes: { min: 35, max: 55 },
        distanceKm: 9.5,
        comfort: 2,
        availability: 'daytime-only',
        operatorsOrApps: ['SGTUPM / Marrakech Hafila (formerly Alsa)'],
        pickupPoint: 'Jemaa el-Fna / Arset El Bilk or Bab Doukkala',
        dropoffPoint: 'Dar Tounsi / Atacadão / Aïn Itti (Palmeraie Edge)', //
      },
      {
        id: 'kasbah-palmeraie-private-transfer',
        mode: 'private-transfer',
        label: 'Pre-Booked Private Sedan / Minivan',
        tag: 'For Groups',
        price: {
          currency: 'MAD',
          min: 180,
          max: 350,
          unit: 'per-car',
          meterExpected: false,
          priceNote: 'Reliable door-to-door fixed pricing for families, golfers, or evening dining trips.', //
        },
        durationMinutes: { min: 20, max: 35 },
        distanceKm: 11.5,
        comfort: 5,
        availability: 'book-ahead',
        pickupPoint: 'Bab Agnaou / Place Moulay Yazid (Kasbah)',
        dropoffPoint: 'Palmeraie Villa or Resort Lobby', //
      },
    ],
    categoryNotes: {
      stays: 'Switching between a historic Kasbah riad and an all-inclusive Palmeraie resort—pre-book a transfer or grand taxi if carrying full suitcases.', //
      eats: 'Resort dining in Palmeraie requires dedicated return transport; confirm a hotel cab or pre-arranged driver before dinner.',
      'things-to-do': 'Camel rides, quad biking, and golf courses in Palmeraie usually include complimentary pickup from Bab Agnaou / Kasbah.', //
      shops: 'Do all artisan and spice shopping around the Kasbah/Medina before heading out to Palmeraie.',
    },
  },

  // 74. Kasbah <-> Semlalia
  {
    id: 'marrakech:kasbah->semlalia',
    cityId: 'marrakech',
    fromNeighborhood: 'Kasbah',
    toNeighborhood: 'Semlalia',
    bidirectional: true,
    summary:
      'Connects the southern Kasbah with Semlalia (~4.5 km northwest), a quiet residential and university neighborhood around Faculté des Sciences Semlalia. Metered petit taxis take 12–20 minutes (20–32 MAD day), while city buses 13, 15, and 16 connect from Jemaa el-Fna / Koutoubia for 5 MAD.', //,
    estimatedDistanceKm: 4.5,
    options: [
      {
        id: 'kasbah-semlalia-petit-taxi',
        mode: 'petit-taxi',
        label: 'Beige Petit Taxi (Metered)',
        recommended: true,
        tag: 'Best Overall',
        price: {
          currency: 'MAD',
          min: 20,
          max: 32,
          unit: 'per-ride',
          meterExpected: true,
          priceNote:
            'Fair metered daytime fare is 20–30 MAD. In Kasbah, hail a moving cab on Rue Ibn Rachid / Sidi Mimoun; in Semlalia, moving cabs along Avenue Prince Moulay Abdellah and Boulevard Abdelkrim El Khattabi use meters reliably.', //
          nightSurchargeNote: '+50% legal surcharge after 20:00 (30–48 MAD metered).',
        },
        durationMinutes: { min: 12, max: 20 },
        distanceKm: 4.7,
        comfort: 3,
        availability: 'always',
        info: 'Drives past Sidi Mimoun, Koutoubia, and Guéliz straight into Semlalia.',
        pickupPoint: 'Sidi Mimoun / Rue Ibn Rachid (Kasbah) or Place Semlalia',
        dropoffPoint: 'Faculté des Sciences Semlalia / Place Semlalia or Bab Agnaou',
        guideSteps: [
          {
            stepNumber: 1,
            title: 'Reference "Place Semlalia" or "Faculté des Sciences"',
            description:
              'Ask for "Place Semlalia" or "Faculté des Sciences Semlalia, compteur s\'il vous plaît" so the driver takes the fast Guéliz route.', //
            landmarkOrStop: 'Faculté des Sciences Semlalia',
          },
        ],
      },
      {
        id: 'kasbah-semlalia-ride-app',
        mode: 'ride-app',
        label: 'Uber / InDrive / Roby',
        tag: 'No Haggling',
        price: {
          currency: 'MAD',
          min: 28,
          max: 45,
          unit: 'per-ride',
          meterExpected: false,
          priceNote: 'Easy street-side pickup in Semlalia without needing to walk out to a main avenue.',
        },
        durationMinutes: { min: 13, max: 22 },
        distanceKm: 4.7,
        comfort: 4,
        availability: 'frequent',
        operatorsOrApps: ['Uber', 'InDrive', 'Roby'],
        pickupPoint: 'Sidi Mimoun / Avenue Houmane El Fetouaki or Semlalia address',
        dropoffPoint: 'Semlalia Apartment or Bab Agnaou / Place Moulay Yazid',
      },
      {
        id: 'kasbah-semlalia-bus',
        mode: 'city-bus',
        label: 'Marrakech Hafila City Bus (Lines 13, 15, 16)',
        tag: 'Cheapest',
        price: {
          currency: 'MAD',
          fixed: 5,
          unit: 'per-person',
          priceNote: '5 MAD cash to driver; walk 7–11 min from Bab Agnaou to Jemaa el-Fna / Arset El Bilk to catch Line 15 (~27 min ride) or Lines 13/16.', //,
        },
        durationMinutes: { min: 28, max: 42 }, //
        distanceKm: 4.9,
        comfort: 2,
        availability: 'daytime-only',
        operatorsOrApps: ['SGTUPM / Marrakech Hafila (formerly Alsa)'],
        pickupPoint: 'Jemaa el-Fna / Arset El Bilk (7–11 min walk from Bab Agnaou)', //
        dropoffPoint: 'Amine Café / Place Semlalia / Faculté des Sciences', //
      },
      {
        id: 'kasbah-semlalia-walk',
        mode: 'walk',
        label: 'Walk via Koutoubia & Guéliz',
        price: {
          currency: 'MAD',
          fixed: 0,
          unit: 'per-person',
        },
        durationMinutes: { min: 50, max: 60 },
        distanceKm: 4.4,
        comfort: 2,
        availability: 'always',
        info: 'Flat ~50–60 min walk up Avenue Mohammed V and across Guéliz; comfortable only in cool morning or winter hours.',
        pickupPoint: 'Bab Agnaou (Kasbah)',
        dropoffPoint: 'Place Semlalia',
      },
    ],
    categoryNotes: {
      stays: 'Semlalia offers modern, affordable apartments and quiet residences with easy parking and elevator access compared to historic Kasbah riads.', //
      eats: 'Budget student cafés, bakeries, and Moroccan snacks along Avenue Prince Moulay Abdellah.',
      'things-to-do': 'Just a 10–15 min walk north of Jardin Majorelle and Guéliz galleries.',
      shops: 'Local pharmacies, mini-markets, and quick access to Guéliz supermarkets.',
    },
  },

  // 75. Kasbah <-> Victor Hugo
  {
    id: 'marrakech:kasbah->victor-hugo',
    cityId: 'marrakech',
    fromNeighborhood: 'Kasbah',
    toNeighborhood: 'Victor Hugo',
    bidirectional: true,
    summary:
      'Links the southern Kasbah with the Victor Hugo quarter behind Guéliz (~4.2 km northwest, centered around Lycée Victor Hugo and Institut Français). Metered petit taxis take 11–19 minutes (18–30 MAD day), while city buses 6, 16, and 23 serve the school hub for 5 MAD.', //,
    estimatedDistanceKm: 4.2,
    options: [
      {
        id: 'kasbah-victorhugo-petit-taxi',
        mode: 'petit-taxi',
        label: 'Beige Petit Taxi (Metered)',
        recommended: true,
        tag: 'Best Overall',
        price: {
          currency: 'MAD',
          min: 18,
          max: 30,
          unit: 'per-ride',
          meterExpected: true,
          priceNote:
            'Metered daytime fare is 18–28 MAD. Ask for "Lycée Victor Hugo" or "Institut Français, compteur s\'il vous plaît"; avoid stationary rank quotes at Bab Agnaou.', //,
          nightSurchargeNote: '+50% legal surcharge after 20:00 (27–45 MAD metered).',
        },
        durationMinutes: { min: 11, max: 19 },
        distanceKm: 4.4,
        comfort: 3,
        availability: 'always',
        info: 'Direct ride via Sidi Mimoun, Koutoubia, and Guéliz onto Avenue de la 4ème DMM / Route de Targa.', //
        pickupPoint: 'Sidi Mimoun / Rue Ibn Rachid (Kasbah) or Avenue de la 4ème DMM (Victor Hugo)',
        dropoffPoint: 'Lycée Victor Hugo / Institut Français or Bab Agnaou', //
        guideSteps: [
          {
            stepNumber: 1,
            title: 'Use Lycée Victor Hugo or Institut Français as Landmark',
            description:
              'Every Marrakech cab driver knows "Lycée Victor Hugo" and "Institut Français"—name either one and check the meter.', //
            landmarkOrStop: 'Lycée Victor Hugo / Institut Français',
          },
        ],
      },
      {
        id: 'kasbah-victorhugo-ride-app',
        mode: 'ride-app',
        label: 'Uber / InDrive / Roby',
        tag: 'No Haggling',
        price: {
          currency: 'MAD',
          min: 26,
          max: 44,
          unit: 'per-ride',
          meterExpected: false,
          priceNote: 'Smooth pickups at gated apartment residences in Victor Hugo; expect minor traffic delays during school drop-off/pickup times (08:00, 12:00, 16:30).', //
        },
        durationMinutes: { min: 12, max: 20 },
        distanceKm: 4.4,
        comfort: 4,
        availability: 'frequent',
        operatorsOrApps: ['Uber', 'InDrive', 'Roby'],
        pickupPoint: 'Sidi Mimoun / Avenue Houmane El Fetouaki or Victor Hugo gate',
        dropoffPoint: 'Résidence Victor Hugo / Lycée Victor Hugo or Place Moulay Yazid',
      },
      {
        id: 'kasbah-victorhugo-bus',
        mode: 'city-bus',
        label: 'Marrakech Hafila City Bus (Lines 6, 16, 23)',
        tag: 'Cheapest',
        price: {
          currency: 'MAD',
          fixed: 5,
          unit: 'per-person',
          priceNote: '5 MAD cash to driver; Line 6 passes Sidi Mimoun, while Lines 16 and 23 connect from Arset El Bilk / Bab Doukkala to Lycée Victor Hugo / Place d\'Armes.', //,
        },
        durationMinutes: { min: 24, max: 38 },
        distanceKm: 4.6,
        comfort: 2,
        availability: 'daytime-only',
        operatorsOrApps: ['SGTUPM / Marrakech Hafila (formerly Alsa)'],
        pickupPoint: 'Sidi Mimoun (Line 6) or Arset El Bilk / Bab Doukkala (Lines 16, 23)', //
        dropoffPoint: 'Lycée Victor Hugo / Place d\'Armes',
      },
      {
        id: 'kasbah-victorhugo-walk',
        mode: 'walk',
        label: 'Walk via Koutoubia & Avenue Mohammed V',
        price: {
          currency: 'MAD',
          fixed: 0,
          unit: 'per-person',
        },
        durationMinutes: { min: 45, max: 55 },
        distanceKm: 4.1,
        comfort: 2,
        availability: 'always',
        info: 'Flat paved walk past Koutoubia and through Guéliz; best saved for cooler morning or sunset hours.',
        pickupPoint: 'Bab Agnaou (Kasbah)',
        dropoffPoint: 'Quartier Victor Hugo',
      },
    ],
    categoryNotes: {
      stays: 'Family-oriented secure residences (e.g., Résidence Victor Hugo) with pools and underground parking ~12 min drive from Bab Agnaou.', //
      eats: 'French cafés, boulangeries, and neighborhood bistros around Institut Français and Route de Targa.', //
      'things-to-do': 'Cultural screenings and exhibitions at Institut Français; ~10–15 min walk to Jardin Majorelle.', //
      shops: 'Pharmacies, bookstores, and nearby Guéliz boutiques.',
    },
  },

  // 76. Kasbah <-> Targa
  {
    id: 'marrakech:kasbah->targa',
    cityId: 'marrakech',
    fromNeighborhood: 'Kasbah',
    toNeighborhood: 'Targa',
    bidirectional: true,
    summary:
      'Travels ~7.8 km northwest from the southern Kasbah past Guéliz and Victor Hugo out to the leafy western villa suburb of Targa. Metered petit taxis take 16–26 minutes (32–52 MAD day), while Buses 3 and 10 pass Sidi Mimoun directly toward Targa for 5 MAD.', //,,
    estimatedDistanceKm: 7.8,
    options: [
      {
        id: 'kasbah-targa-petit-taxi',
        mode: 'petit-taxi',
        label: 'Beige Petit Taxi (Metered)',
        recommended: true,
        tag: 'Best Overall',
        price: {
          currency: 'MAD',
          min: 32,
          max: 52,
          unit: 'per-ride',
          meterExpected: true,
          priceNote:
            'Metered daytime fare runs 32–48 MAD to Carrefour Targa / Route de Targa. Ignore 70–100 MAD flat quotes at Bab Agnaou; on the return from quiet Targa villa lanes, walk out to Route de Targa or use Uber/InDrive.',
          nightSurchargeNote: '+50% legal surcharge after 20:00 (48–78 MAD metered).',
        },
        durationMinutes: { min: 16, max: 26 },
        distanceKm: 8.1,
        comfort: 3,
        availability: 'always',
        info: 'Follows Sidi Mimoun, Guéliz, and Avenue de la 4ème DMM straight out Route de Targa.',
        pickupPoint: 'Sidi Mimoun / Rue Ibn Rachid (Kasbah) or Route de Targa / Carrefour Targa',
        dropoffPoint: 'Carrefour Targa / Villa Gate or Bab Agnaou / Place Moulay Yazid',
        guideSteps: [
          {
            stepNumber: 1,
            title: 'Name Carrefour Targa or Your Residence Complex',
            description:
              'Say "Route de Targa / Carrefour Targa, compteur s\'il vous plaît" and then point out your gated villa compound on GPS.',
            landmarkOrStop: 'Carrefour Targa / Route de Targa',
          },
        ],
      },
      {
        id: 'kasbah-targa-ride-app',
        mode: 'ride-app',
        label: 'Uber / InDrive / Roby',
        tag: 'Best Returning',
        price: {
          currency: 'MAD',
          min: 42,
          max: 72,
          unit: 'per-ride',
          meterExpected: false,
          priceNote: 'Essential when leaving interior Targa villas where cruising petit taxis rarely pass.',
        },
        durationMinutes: { min: 17, max: 28 },
        distanceKm: 8.1,
        comfort: 4,
        availability: 'frequent',
        operatorsOrApps: ['Uber', 'InDrive', 'Roby'],
        pickupPoint: 'Sidi Mimoun / Avenue Houmane El Fetouaki or Targa villa gate',
        dropoffPoint: 'Targa Residence Gate or Bab Agnaou',
      },
      {
        id: 'kasbah-targa-bus',
        mode: 'city-bus',
        label: 'Marrakech Hafila City Bus (Direct Lines 3 & 10 via Sidi Mimoun)',
        tag: 'Cheapest',
        price: {
          currency: 'MAD',
          fixed: 5,
          unit: 'per-person',
          priceNote:
            '5 MAD cash to driver. Both Line 3 (Jemaa el-Fna – Dar Salam) and Line 10 (Jemaa el-Fna – Massira 3) stop right beside Kasbah at Sidi Mimoun; Lines 16 and 23 also serve Targa Entrance / Carrefour Targa.', //,
        },
        durationMinutes: { min: 32, max: 50 },
        distanceKm: 8.2,
        comfort: 2,
        availability: 'daytime-only',
        operatorsOrApps: ['SGTUPM / Marrakech Hafila (formerly Alsa)'],
        pickupPoint: 'Sidi Mimoun Stop (8 min walk from Bab Agnaou)', //
        dropoffPoint: 'Carrefour Targa / Targa Entrance',
      },
      {
        id: 'kasbah-targa-grand-taxi',
        mode: 'grand-taxi',
        label: 'Grand Taxi (For Groups of 4–6)',
        price: {
          currency: 'MAD',
          min: 65,
          max: 110,
          unit: 'per-car',
          meterExpected: false,
          priceNote: 'Negotiate upfront when traveling with 4–6 people or multiple suitcases exceeding petit-taxi limits.',
        },
        durationMinutes: { min: 16, max: 26 },
        distanceKm: 8.1,
        comfort: 3,
        availability: 'frequent',
        pickupPoint: 'Bab Doukkala / Sidi Mimoun Perimeter',
        dropoffPoint: 'Targa Villa / Carrefour Targa',
      },
    ],
    categoryNotes: {
      stays: 'Spacious family villas and gated compounds in Targa; specify the exact residence name for drivers and plan app rides for evenings.',
      eats: 'Casual cafés and family dining around Carrefour Targa; head back to Kasbah/Guéliz for wider restaurant choice.',
      'things-to-do': 'Quiet residential base with fast A3/A7 motorway access rather than sightseeing.',
      shops: 'Carrefour Targa supermarket handles groceries and essentials.',
    },
  },

  // 77. Kasbah <-> Sidi Youssef Ben Ali
  {
    id: 'marrakech:kasbah->sidi-youssef-ben-ali',
    cityId: 'marrakech',
    fromNeighborhood: 'Kasbah',
    toNeighborhood: 'Sidi Youssef Ben Ali',
    bidirectional: true,
    summary:
      'Runs east-southeast past Kasbah Sud (Tariq Makhzen), Mellah, and Bab Aghmat into Sidi Youssef Ben Ali (SYBA, ~2.6 km to the local market edge or ~5.2 km south to MACAAL Museum in Al Maaden). Metered petit taxis (12–34 MAD) and direct Bus 6/20 via Sidi Mimoun (5 MAD) are quick and cheap.', //,,,
    estimatedDistanceKm: 2.6,
    options: [
      {
        id: 'kasbah-syba-petit-taxi',
        mode: 'petit-taxi',
        label: 'Beige Petit Taxi (Metered)',
        recommended: true,
        tag: 'Best Overall',
        price: {
          currency: 'MAD',
          min: 12,
          max: 34,
          unit: 'per-ride',
          meterExpected: true,
          priceNote:
            'Metered daytime fare is 12–20 MAD to northern SYBA (Bab Aghmat / SYBA Market) and 22–34 MAD to Al Maaden / MACAAL Museum. Avoid rank flat-quotes at Bab Agnaou.', //,
          nightSurchargeNote: '+50% legal surcharge after 20:00 (18–50 MAD metered).',
        },
        durationMinutes: { min: 6, max: 16 },
        distanceKm: 2.8,
        comfort: 3,
        availability: 'always',
        info: 'Follows Tariq Makhzen (Kasbah Sud) past Bab Ksiba, Mellah, and Bab Aghmat into SYBA or south to Al Maaden.', //
        pickupPoint: 'Rue Ibn Rachid / Kasbah Sud (Tariq Makhzen) or SYBA Market / MACAAL', //
        dropoffPoint: 'Bab Aghmat / SYBA Market / MACAAL Museum Gate or Bab Agnaou', //
        guideSteps: [
          {
            stepNumber: 1,
            title: 'State Whether You Want Inner SYBA or MACAAL',
            description:
              'Tell the driver "Marché Sidi Youssef Ben Ali" (near Bab Aghmat) or "Musée MACAAL Al Maaden" and check that the meter is on.', //
            landmarkOrStop: 'Bab Aghmat / MACAAL Museum',
          },
        ],
        advices: [
          {
            id: 'ksyba-macaal-hours',
            type: 'tip',
            title: 'Check MACAAL Opening Days Before Riding Out',
            message:
              'MACAAL (Museum of African Contemporary Art Al Maaden) in southern SYBA opens Wednesday–Sunday 10:00–18:00 and closes Monday and Tuesday.', //
          },
        ],
      },
      {
        id: 'kasbah-syba-bus',
        mode: 'city-bus',
        label: 'Marrakech Hafila City Bus (Line 6 & Line 20 via Sidi Mimoun / Bab Ghmat)',
        tag: 'Cheapest',
        price: {
          currency: 'MAD',
          fixed: 5,
          unit: 'per-person',
          priceNote: '5 MAD cash to driver; Line 6 and Line 20 stop at Sidi Mimoun and run via Bab Ghmat into Sidi Youssef Ben Ali (Lines 7 and 9 also pass Bab Ghmat).', //,
        },
        durationMinutes: { min: 14, max: 24 },
        distanceKm: 2.8,
        comfort: 2,
        availability: 'daytime-only',
        operatorsOrApps: ['SGTUPM / Marrakech Hafila (formerly Alsa)'],
        pickupPoint: 'Sidi Mimoun Stop (8 min walk from Bab Agnaou) or Bab Ghmat', //
        dropoffPoint: 'Sidi Youssef Ben Ali Market',
      },
      {
        id: 'kasbah-syba-ride-app',
        mode: 'ride-app',
        label: 'Uber / InDrive / Roby',
        tag: 'Best for MACAAL Return',
        price: {
          currency: 'MAD',
          min: 20,
          max: 48,
          unit: 'per-ride',
          meterExpected: false,
          priceNote: '20–32 MAD to northern SYBA; 34–48 MAD to MACAAL / Al Maaden, where cruising cabs are less frequent on return.',
        },
        durationMinutes: { min: 7, max: 18 },
        distanceKm: 2.8,
        comfort: 4,
        availability: 'frequent',
        operatorsOrApps: ['Uber', 'InDrive', 'Roby'],
        pickupPoint: 'Sidi Mimoun / Kasbah Sud or MACAAL Museum Gate',
        dropoffPoint: 'SYBA / MACAAL or Bab Agnaou / Place Moulay Yazid',
      },
      {
        id: 'kasbah-syba-walk',
        mode: 'walk',
        label: 'Daytime Walk Past Mellah & Bab Aghmat (Northern SYBA Only)',
        price: {
          currency: 'MAD',
          fixed: 0,
          unit: 'per-person',
        },
        durationMinutes: { min: 22, max: 30 },
        distanceKm: 2.2,
        comfort: 2,
        availability: 'daytime-only',
        info: 'Flat walk east past Place des Ferblantiers, Bab Ahmar, and Bab Aghmat to northern SYBA; too far for Al Maaden/MACAAL and not advised on foot after dark.', //
        pickupPoint: 'Bab Agnaou / Place Moulay Yazid (Kasbah)',
        dropoffPoint: 'Bab Aghmat / Northern SYBA',
      },
    ],
    categoryNotes: {
      stays: 'Edge stays near Bab Aghmat / SYBA are strictly residential and best accessed by taxi rather than walking at night.', //
      eats: 'Everyday local Moroccan cafés and inexpensive street grills around SYBA Market, plus the garden café at MACAAL by day.', //
      'things-to-do': 'MACAAL contemporary African art museum in Al Maaden (southern SYBA) is a major cultural highlight paired easily with a Kasbah base.', //
      shops: 'Local produce markets and everyday shops in SYBA rather than tourist crafts.', //
    },
  },

  // 78. Kasbah <-> Bab Aylen
  {
    id: 'marrakech:kasbah->bab-aylen',
    cityId: 'marrakech',
    fromNeighborhood: 'Kasbah',
    toNeighborhood: 'Bab Aylen',
    bidirectional: true,
    summary:
      'Follows the southern and eastern Medina ramparts from the Royal Kasbah (Bab Agnaou / Bab Ksiba) past Mellah, Bab Ahmar, and Bab Ghmat to Bab Aylan (~2.0 km). Walking takes 20–28 minutes, while a metered petit taxi around the outer wall road takes 6–11 minutes (12–18 MAD day).', //,,
    estimatedDistanceKm: 2.0,
    options: [
      {
        id: 'kasbah-babaylen-petit-taxi',
        mode: 'petit-taxi',
        label: 'Beige Petit Taxi (Outer Rampart Loop)',
        recommended: true,
        tag: 'Best Overall',
        price: {
          currency: 'MAD',
          min: 12,
          max: 20,
          unit: 'per-ride',
          meterExpected: true,
          priceNote:
            'Metered daytime fare is ~12–18 MAD along the outer walls (parked cabs at Bab Agnaou often quote 30–40 MAD flat). Drops at Bab Aylan Gate or the inner road end of Triq Bab Aylan.', //,
          nightSurchargeNote: '+50% legal surcharge after 20:00 (18–30 MAD metered).',
        },
        durationMinutes: { min: 6, max: 11 },
        distanceKm: 2.3,
        comfort: 3,
        availability: 'always',
        info: 'Fast perimeter drive along Tariq Makhzen, Bab Ksiba, Mellah, Bab Ahmar, and Bab Ghmat straight to Bab Aylan Gate.', //,
        pickupPoint: 'Rue Ibn Rachid / Kasbah Sud (Tariq Makhzen) or Bab Aylan Gate', //
        dropoffPoint: 'Bab Aylan Gate / Triq Bab Aylan Road End or Bab Agnaou', //
        guideSteps: [
          {
            stepNumber: 1,
            title: 'Name "Bab Aylan" or "Triq Bab Aylan"',
            description:
              'If staying at a riad inside the eastern Medina, ask for "Triq Bab Aylan" (where the drivable lane ends near Ben Salah) so you shave 5 minutes off your walk.', //,
            landmarkOrStop: 'Bab Aylan Gate / Triq Bab Aylan',
          },
        ],
      },
      {
        id: 'kasbah-babaylen-walk',
        mode: 'walk',
        label: 'Walk via Mellah & Outer Ramparts (or Inside Lanes)',
        tag: 'Cheapest',
        price: {
          currency: 'MAD',
          fixed: 0,
          unit: 'per-person',
        },
        durationMinutes: { min: 20, max: 28 },
        distanceKm: 2.0,
        comfort: 3,
        availability: 'always',
        info: 'Walk east past El Badi Palace and Place des Ferblantiers, then either thread north past Bahia Palace and Sidi Boudchich or stay on the wide shaded rampart path past Bab Ahmar and Bab Ghmat.', //
        pickupPoint: 'Bab Agnaou / Place Moulay Yazid (Kasbah)',
        dropoffPoint: 'Bab Aylan Gate',
        advices: [
          {
            id: 'kba-night-lanes',
            type: 'night',
            title: 'Stick to Outer Rampart Roads or Taxis After Dusk',
            message:
              'Interior lanes between Sidi Boudchich and Triq Bab Aylan grow quiet and dimly lit after 21:30; take a taxi to Bab Aylan Gate at night.',
          },
        ],
      },
      {
        id: 'kasbah-babaylen-ride-app',
        mode: 'ride-app',
        label: 'Uber / InDrive / Roby',
        tag: 'No Haggling',
        price: {
          currency: 'MAD',
          min: 20,
          max: 34,
          unit: 'per-ride',
          meterExpected: false,
          priceNote: 'Pin Bab Aylan Gate, Triq Bab Aylan, or Place Moulay Yazid / Sidi Mimoun.', //
        },
        durationMinutes: { min: 7, max: 13 },
        distanceKm: 2.3,
        comfort: 4,
        availability: 'frequent',
        operatorsOrApps: ['Uber', 'InDrive', 'Roby'],
        pickupPoint: 'Sidi Mimoun / Kasbah Sud or Bab Aylan Gate',
        dropoffPoint: 'Bab Aylan Gate / Triq Bab Aylan or Bab Agnaou',
      },
      {
        id: 'kasbah-babaylen-bus',
        mode: 'city-bus',
        label: 'Marrakech Hafila City Bus (Via Bab Ghmat / Eastern Ramparts)',
        price: {
          currency: 'MAD',
          fixed: 5,
          unit: 'per-person',
          priceNote: '5 MAD cash to driver; Lines 2, 7, 9, and 32 run along the eastern walls from Bab Ghmat to Bab Aylan (connect from Kasbah via Line 6/20 from Sidi Mimoun or walk to Bab Ghmat).', //,
        },
        durationMinutes: { min: 16, max: 26 },
        distanceKm: 2.4,
        comfort: 2,
        availability: 'daytime-only',
        operatorsOrApps: ['SGTUPM / Marrakech Hafila (formerly Alsa)'],
        pickupPoint: 'Sidi Mimoun / Bab Ghmat',
        dropoffPoint: 'Bab Aylan Stop',
      },
    ],
    categoryNotes: {
      stays: 'Both Kasbah and Bab Aylan sit on quieter edges of the Medina; Bab Aylan riads drop at Bab Aylan Gate or the inner end of Triq Bab Aylan.', //,
      eats: 'Kasbah (Rue de la Kasbah) offers far more visitor-friendly rooftops and cafés than quiet residential Bab Aylan.',
      'things-to-do': 'Connects the Saadian Tombs and El Badi Palace with the historic Bab Aylan gate, Qadi Ayyad Mausoleum, and eastern tanneries (~20 min walk onward from Bab Aylan to Ben Youssef).', //,,
      shops: 'Kasbah local bazaars and Mellah spice markets sit midway along the route; Bab Aylan itself is mostly residential workshops.', //
    },
  },
];

// C) Include if researching City-to-City Routes
export const RESEARCHED_CITY_TO_CITY_ROUTES: CityToCityRoute[] = [];


import type {
  CityTransportProfile,
  NeighborhoodZoneGroup,
  NeighborhoodRoute,
  CityToCityRoute,
} from '../schema';

// A) Include if researching a City Profile
export const RESEARCHED_CITY_PROFILE: Record<string, CityTransportProfile> = {};

// B) Include if researching Neighborhood Zones & Intra-City Routes
export const RESEARCHED_NEIGHBORHOOD_ZONES: NeighborhoodZoneGroup[] = [];

export const RESEARCHED_NEIGHBORHOOD_ROUTES: NeighborhoodRoute[] = [
  // 79. Kasbah <-> Daoudiate
  {
    id: 'marrakech:kasbah->daoudiate',
    cityId: 'marrakech',
    fromNeighborhood: 'Kasbah',
    toNeighborhood: 'Daoudiate',
    bidirectional: true,
    summary:
      'Travels ~5.6 km north from the southern Kasbah past Koutoubia and Guéliz to the bustling residential and university district of Daoudiate. A metered petit taxi takes 14–23 minutes (24–38 MAD day), while city buses connect from Arset El Bilk / Koutoubia for 5 MAD.', //,,
    estimatedDistanceKm: 5.6,
    options: [
      {
        id: 'kasbah-daoudiate-petit-taxi',
        mode: 'petit-taxi',
        label: 'Beige Petit Taxi (Metered)',
        recommended: true,
        tag: 'Best Overall',
        price: {
          currency: 'MAD',
          min: 24,
          max: 38,
          unit: 'per-ride',
          meterExpected: true,
          priceNote:
            'Metered daytime fare is ~24–36 MAD. Walk 100m clear of Bab Agnaou onto Sidi Mimoun / Rue Ibn Rachid to hail a moving cab; in Daoudiate, cabs on Avenue Daoudiate use meters reliably.',
          nightSurchargeNote: '+50% legal surcharge after 20:00 (36–57 MAD metered).',
        },
        durationMinutes: { min: 14, max: 23 },
        distanceKm: 5.8,
        comfort: 3,
        availability: 'always',
        info: 'Direct ride north via Sidi Mimoun, Koutoubia, Guéliz, and Avenue Abdelkrim El Khattabi into Daoudiate.',
        pickupPoint: 'Sidi Mimoun / Rue Ibn Rachid (Kasbah) or Avenue Daoudiate',
        dropoffPoint: 'Wilaya / Municipal Pool / ENCG / Al Wahda 4 or Bab Agnaou',
        guideSteps: [
          {
            stepNumber: 1,
            title: 'Give the Exact Daoudiate Unit or Landmark',
            description:
              'Specify "Daoudiate Wilaya," "Piscine Municipale," or "ENCG, compteur s\'il vous plaît" so the driver enters the right unit.',
            landmarkOrStop: 'Wilaya / Municipal Pool / ENCG',
          },
        ],
      },
      {
        id: 'kasbah-daoudiate-ride-app',
        mode: 'ride-app',
        label: 'Uber / InDrive / Roby',
        tag: 'No Haggling',
        price: {
          currency: 'MAD',
          min: 32,
          max: 50,
          unit: 'per-ride',
          meterExpected: false,
          priceNote: 'Smooth door-to-door pickup along Daoudiate\'s wide boulevards without rank friction.',
        },
        durationMinutes: { min: 14, max: 24 },
        distanceKm: 5.8,
        comfort: 4,
        availability: 'frequent',
        operatorsOrApps: ['Uber', 'InDrive', 'Roby'],
        pickupPoint: 'Sidi Mimoun / Avenue Houmane El Fetouaki or Daoudiate unit street',
        dropoffPoint: 'Daoudiate Address or Place Moulay Yazid / Bab Agnaou',
      },
      {
        id: 'kasbah-daoudiate-bus',
        mode: 'city-bus',
        label: 'Marrakech Hafila City Bus (From Arset El Bilk / Koutoubia)',
        tag: 'Cheapest',
        price: {
          currency: 'MAD',
          fixed: 5,
          unit: 'per-person',
          priceNote:
            '5 MAD cash to driver. Walk 7–11 min from Bab Agnaou to Arset El Bilk / Koutoubia to board Lines 4, 11, or 18 toward Daoudiate / Route de Casa (or Line 17 from Sidi Mimoun toward Dar Tounssi and transfer).', //,,
        },
        durationMinutes: { min: 28, max: 45 },
        distanceKm: 6.0,
        comfort: 2,
        availability: 'daytime-only',
        operatorsOrApps: ['SGTUPM / Marrakech Hafila (formerly Alsa)'], //
        pickupPoint: 'Arset El Bilk / Koutoubia (7–11 min walk from Bab Agnaou)', //
        dropoffPoint: 'Al Wahda 4 / Wilaya / ENCG',
      },
    ],
    categoryNotes: {
      stays: 'Daoudiate apartments offer good local value with full street access ~15 min north of Bab Agnaou.',
      eats: 'Busy student cafés, grills, and bakeries along Avenue Daoudiate at local prices.',
      'things-to-do': 'Close to Bab El Khemis flea market (Thursdays/Sundays) on the northern Medina edge.',
      shops: 'Everyday supermarkets and neighborhood shops rather than tourist crafts.',
    },
  },

  // 80. Kasbah <-> Mabrouka
  {
    id: 'marrakech:kasbah->mabrouka',
    cityId: 'marrakech',
    fromNeighborhood: 'Kasbah',
    toNeighborhood: 'Mabrouka',
    bidirectional: true,
    summary:
      'Connects the southern Kasbah with Hay Mabrouka (~5.8 km northwest), a calm modern apartment district off Route de Safi near Sidi Ghanem and Izdihar. Metered petit taxis take 15–24 minutes (26–40 MAD day), while City Buses 15 and 16 run from Jemaa el-Fna / Koutoubia for 5 MAD.', //,
    estimatedDistanceKm: 5.8,
    options: [
      {
        id: 'kasbah-mabrouka-petit-taxi',
        mode: 'petit-taxi',
        label: 'Beige Petit Taxi (Metered)',
        recommended: true,
        tag: 'Best Overall',
        price: {
          currency: 'MAD',
          min: 26,
          max: 40,
          unit: 'per-ride',
          meterExpected: true,
          priceNote:
            'Metered daytime fare is ~26–38 MAD. Tell the driver "Hay Mabrouka, Route de Safi" (near Sidi Ghanem / Attijari); avoid stationary Bab Agnaou cabs quoting 60–90 MAD flat.',
          nightSurchargeNote: '+50% legal surcharge after 20:00 (39–60 MAD metered).',
        },
        durationMinutes: { min: 15, max: 24 },
        distanceKm: 6.1,
        comfort: 3,
        availability: 'always',
        info: 'Follows Sidi Mimoun, Koutoubia, Guéliz, and Route de Safi into Quartier Mabrouka.',
        pickupPoint: 'Sidi Mimoun / Rue Ibn Rachid (Kasbah) or Route de Safi (Mabrouka)',
        dropoffPoint: 'Quartier Mabrouka / Route de Safi or Bab Agnaou',
        guideSteps: [
          {
            stepNumber: 1,
            title: 'Reference Route de Safi & Sidi Ghanem',
            description:
              'Ask for "Hay Mabrouka, Route de Safi, près d\'Attijari Sidi Ghanem, compteur s\'il vous plaît" and use Maps for the final residential block.',
            landmarkOrStop: 'Attijari Sidi Ghanem / Route de Safi',
          },
        ],
      },
      {
        id: 'kasbah-mabrouka-ride-app',
        mode: 'ride-app',
        label: 'Uber / InDrive / Roby',
        tag: 'Best for Door-to-Door',
        price: {
          currency: 'MAD',
          min: 34,
          max: 52,
          unit: 'per-ride',
          meterExpected: false,
          priceNote: 'Great for direct apartment pins inside Mabrouka\'s quiet blocks where cruising taxis are sparse late at night.',
        },
        durationMinutes: { min: 15, max: 25 },
        distanceKm: 6.1,
        comfort: 4,
        availability: 'frequent',
        operatorsOrApps: ['Uber', 'InDrive', 'Roby'],
        pickupPoint: 'Sidi Mimoun / Avenue Houmane El Fetouaki or Mabrouka residence gate',
        dropoffPoint: 'Exact Mabrouka Residence Pin or Place Moulay Yazid',
      },
      {
        id: 'kasbah-mabrouka-bus',
        mode: 'city-bus',
        label: 'Marrakech Hafila City Bus (Lines 15, 16, or 12)',
        tag: 'Cheapest',
        price: {
          currency: 'MAD',
          fixed: 5,
          unit: 'per-person',
          priceNote:
            '5 MAD cash to driver. Walk 7–11 min from Bab Agnaou to Koutoubia / Jemaa el-Fna for Line 15 (Jemaa el-Fna – Attijari Sidi Ghanem) or Line 16 (Arset El Bilk – Azzouzia), then walk 10 min into Mabrouka; Line 12 also passes Sidi Mimoun toward Marjane.', //,,,
        },
        durationMinutes: { min: 32, max: 48 },
        distanceKm: 6.2,
        comfort: 2,
        availability: 'daytime-only',
        operatorsOrApps: ['SGTUPM / Marrakech Hafila (formerly Alsa)'], //
        pickupPoint: 'Koutoubia / Arset El Bilk (7–11 min walk from Bab Agnaou)', //
        dropoffPoint: 'Attijari Sidi Ghanem / Hay Mabrouka Edge', //
      },
    ],
    categoryNotes: {
      stays: 'Calm, flat modern apartment stays ~15–20 min northwest of Bab Agnaou with easy Uber/taxi arrivals.',
      eats: 'Neighborhood cafés and casual local eateries off Route de Safi.',
      'things-to-do': 'Close to Palooza Land family theme park and the artisan/design studios of Sidi Ghanem.',
      shops: 'Nearby Marjane hypermarket (Route de Casablanca) and Sidi Ghanem concept showrooms.',
    },
  },

  // 81. Kasbah <-> Massira (1-3)
  {
    id: 'marrakech:kasbah->massira-1-3',
    cityId: 'marrakech',
    fromNeighborhood: 'Kasbah',
    toNeighborhood: 'Massira (1-3)',
    bidirectional: true,
    summary:
      'Links the southern Kasbah with the large western district of Al Massira 1, 2, and 3 (~6.8 km west). Direct City Bus 6 stops right beside the Kasbah at Bab Ksiba, Bab Rob, and Sidi Mimoun for 5 MAD straight to Massira 3, while metered petit taxis take 16–26 minutes (28–45 MAD day).', //,,
    estimatedDistanceKm: 6.8,
    options: [
      {
        id: 'kasbah-massira-petit-taxi',
        mode: 'petit-taxi',
        label: 'Beige Petit Taxi (Metered)',
        recommended: true,
        tag: 'Best Overall',
        price: {
          currency: 'MAD',
          min: 28,
          max: 45,
          unit: 'per-ride',
          meterExpected: true,
          priceNote:
            'Metered daytime fare is ~28–38 MAD to Massira 1 and ~36–45 MAD to Massira 3. Specify "Massira 1," "Massira 2," or "Massira 3" upfront and refuse 70–100 MAD flat quotes at Bab Agnaou.',
          nightSurchargeNote: '+50% legal surcharge after 20:00 (42–68 MAD metered).',
        },
        durationMinutes: { min: 16, max: 26 },
        distanceKm: 7.1,
        comfort: 3,
        availability: 'always',
        info: 'Direct drive west past Sidi Mimoun, Bab Jdid, and Menara Gardens into Massira 1–3.',
        pickupPoint: 'Sidi Mimoun / Rue Ibn Rachid (Kasbah) or Massira 1–3 Boulevards',
        dropoffPoint: 'Banque Populaire Massira 1 / Massira 2 / Terminus Massira 3', //
        guideSteps: [
          {
            stepNumber: 1,
            title: 'Specify Massira 1, 2, or 3 Before Boarding',
            description:
              'For the lively evening food and shopping square, ask for "Massira 1, Banque Populaire, compteur s\'il vous plaît."', //
            landmarkOrStop: 'Massira 1 / Banque Populaire',
          },
        ],
      },
      {
        id: 'kasbah-massira-bus',
        mode: 'city-bus',
        label: 'Marrakech Hafila City Bus (Direct Line 6 from Kasbah / Sidi Mimoun)',
        tag: 'Cheapest',
        price: {
          currency: 'MAD',
          fixed: 5,
          unit: 'per-person',
          priceNote:
            '5 MAD cash to driver. Line 6 (Bab Ghmat – Massira 3) stops directly at Bab Ksiba, Bab Rob, and Sidi Mimoun along the Kasbah, then continues via Guéliz straight through Massira 1–3; Line 10 also departs Arset El Bilk / Koutoubia for Massira 3.', //,,
        },
        durationMinutes: { min: 30, max: 46 },
        distanceKm: 7.5,
        comfort: 2,
        availability: 'daytime-only',
        operatorsOrApps: ['SGTUPM / Marrakech Hafila (formerly Alsa)'], //
        pickupPoint: 'Bab Ksiba / Bab Rob / Sidi Mimoun (Kasbah)', //
        dropoffPoint: 'Banque Populaire / Collège Moulay Rachid / Terminus Massira 3', //
      },
      {
        id: 'kasbah-massira-ride-app',
        mode: 'ride-app',
        label: 'Uber / InDrive / Roby',
        tag: 'Best Evening Return',
        price: {
          currency: 'MAD',
          min: 38,
          max: 62,
          unit: 'per-ride',
          meterExpected: false,
          priceNote: 'Very useful returning to the Kasbah from Massira 1\'s crowded evening market after city buses finish.',
        },
        durationMinutes: { min: 17, max: 28 },
        distanceKm: 7.1,
        comfort: 4,
        availability: 'frequent',
        operatorsOrApps: ['Uber', 'InDrive', 'Roby'],
        pickupPoint: 'Sidi Mimoun / Avenue Houmane El Fetouaki or Massira 1–3',
        dropoffPoint: 'Massira 1 Market / Massira 2–3 or Bab Agnaou',
      },
      {
        id: 'kasbah-massira-grand-taxi',
        mode: 'grand-taxi',
        label: 'Grand Taxi (For Groups of 4–6 or Al Azzouzia Transfers)',
        price: {
          currency: 'MAD',
          min: 60,
          max: 95,
          unit: 'per-car',
          meterExpected: false,
          priceNote: 'Negotiate upfront for groups exceeding the 3-person petit taxi cap or continuing beyond Massira 3 to Al Azzouzia bus station.',
        },
        durationMinutes: { min: 16, max: 26 },
        distanceKm: 7.2,
        comfort: 3,
        availability: 'frequent',
        pickupPoint: 'Sidi Mimoun Perimeter / Bab Doukkala',
        dropoffPoint: 'Massira 1–3 / Al Azzouzia',
      },
    ],
    categoryNotes: {
      stays: 'Local apartment district far from tourist sights; practical only for long stays or visiting friends.',
      eats: 'Massira 1 square comes alive every evening with ultra-cheap local street food, brochettes, and family crowds.',
      'things-to-do': 'No historic monuments, though Massira 1\'s night market offers an authentic non-touristy evening experience; Al Azzouzia intercity bus hub sits just past Massira 3.',
      shops: 'Bustling Massira 1 night market with lower prices than Medina tourist stalls.',
    },
  },

  // 82. Kasbah <-> Hay Hassani
  {
    id: 'marrakech:kasbah->hay-hassani',
    cityId: 'marrakech',
    fromNeighborhood: 'Kasbah',
    toNeighborhood: 'Hay Hassani',
    bidirectional: true,
    summary:
      'Connects the southern Kasbah with Marrakech\'s western Hay Hassani neighborhood (~5.5 km west near Massira 1 and Iziki). Direct City Bus 6 runs right past Bab Ksiba / Sidi Mimoun to Hay Hassani for 5 MAD, while metered petit taxis take 13–21 minutes (24–38 MAD day).', //,,
    estimatedDistanceKm: 5.5,
    options: [
      {
        id: 'kasbah-hayhassani-petit-taxi',
        mode: 'petit-taxi',
        label: 'Beige Petit Taxi (Metered)',
        recommended: true,
        tag: 'Best Overall',
        price: {
          currency: 'MAD',
          min: 24,
          max: 38,
          unit: 'per-ride',
          meterExpected: true,
          priceNote:
            'Metered daytime fare is ~24–36 MAD. Ask for "Hay Hassani, Complexe Culturel" or "Piscine du Haouz, compteur s\'il vous plaît."',
          nightSurchargeNote: '+50% legal surcharge after 20:00 (36–57 MAD metered).',
        },
        durationMinutes: { min: 13, max: 21 },
        distanceKm: 5.8,
        comfort: 3,
        availability: 'always',
        info: 'Direct ride west via Sidi Mimoun, Bab Jdid, and Menara / Avenue de Laâyoune into Hay Hassani.',
        pickupPoint: 'Sidi Mimoun / Rue Ibn Rachid (Kasbah) or Complexe Culturel Hay Hassani',
        dropoffPoint: 'Complexe Culturel Hay Hassani / Piscine du Haouz or Bab Agnaou',
        guideSteps: [
          {
            stepNumber: 1,
            title: 'Name Complexe Culturel Hay Hassani',
            description:
              'Clarify "Hay Hassani, Complexe Culturel" or "près de Massira 1" so the driver follows the Route d\'Essaouira / Avenue de Laâyoune approach.',
            landmarkOrStop: 'Complexe Culturel Hay Hassani',
          },
        ],
      },
      {
        id: 'kasbah-hayhassani-bus',
        mode: 'city-bus',
        label: 'Marrakech Hafila City Bus (Direct Line 6 from Kasbah, or Lines 10 & 66)',
        tag: 'Cheapest',
        price: {
          currency: 'MAD',
          fixed: 5,
          unit: 'per-person',
          priceNote:
            '5 MAD cash to driver. Line 6 (Bab Ghmat – Massira 3) picks up right at Bab Ksiba / Bab Rob / Sidi Mimoun along the Kasbah and passes Quartier Haouz / Hay Hassani; Lines 10 and 66 also depart Arset El Bilk / Koutoubia.', //,,,
        },
        durationMinutes: { min: 26, max: 42 },
        distanceKm: 6.1,
        comfort: 2,
        availability: 'daytime-only',
        operatorsOrApps: ['SGTUPM / Marrakech Hafila (formerly Alsa)'], //
        pickupPoint: 'Bab Ksiba / Bab Rob / Sidi Mimoun (Line 6) or Arset El Bilk (Lines 10, 66)', //,
        dropoffPoint: 'Hay Hassani / Quartier Haouz / Complexe Culturel', //
      },
      {
        id: 'kasbah-hayhassani-ride-app',
        mode: 'ride-app',
        label: 'Uber / InDrive / Roby',
        tag: 'No Haggling',
        price: {
          currency: 'MAD',
          min: 30,
          max: 48,
          unit: 'per-ride',
          meterExpected: false,
          priceNote: 'Reliable door-to-door pickup along Hay Hassani residential streets.',
        },
        durationMinutes: { min: 14, max: 22 },
        distanceKm: 5.8,
        comfort: 4,
        availability: 'frequent',
        operatorsOrApps: ['Uber', 'InDrive', 'Roby'],
        pickupPoint: 'Sidi Mimoun / Avenue Houmane El Fetouaki or Hay Hassani pin',
        dropoffPoint: 'Complexe Culturel Hay Hassani or Bab Agnaou',
      },
    ],
    categoryNotes: {
      stays: 'Quiet residential apartments near Massira 1 and Iziki with easy bus and taxi connections.',
      eats: 'Local cafés, bakeries, and affordable rotisseries.',
      'things-to-do': 'Residential quarter centered on the Hay Hassani Cultural Complex rather than tourist attractions.',
      shops: 'Local produce stalls and everyday convenience stores.',
    },
  },

  // 83. Kasbah <-> M'hamid
  {
    id: 'marrakech:kasbah->m-hamid',
    cityId: 'marrakech',
    fromNeighborhood: 'Kasbah',
    toNeighborhood: 'M\'hamid',
    bidirectional: true,
    summary:
      'Connects the southern Kasbah with M\'hamid (~5.4 km southwest beside Menara Airport). Direct City Bus 20 stops right at Sidi Mimoun and Bab Rob on the Kasbah edge for 5 MAD straight to M\'hamid / Maâtallah, while metered petit taxis take 12–21 minutes (24–38 MAD day).', //,,
    estimatedDistanceKm: 5.4,
    options: [
      {
        id: 'kasbah-mhamid-petit-taxi',
        mode: 'petit-taxi',
        label: 'Beige Petit Taxi (Metered)',
        recommended: true,
        tag: 'Best Overall',
        price: {
          currency: 'MAD',
          min: 24,
          max: 38,
          unit: 'per-ride',
          meterExpected: true,
          priceNote:
            'Metered daytime fare is ~24–32 MAD to Ancien M\'hamid and ~32–40 MAD to M\'hamid 9. Watch out near the airport boundary: do not accept inflated 70–150 MAD airport flat quotes—hail a moving cab on Avenue Guemassa.',
          nightSurchargeNote: '+50% legal surcharge after 20:00 (36–57 MAD metered).',
        },
        durationMinutes: { min: 12, max: 21 },
        distanceKm: 5.8,
        comfort: 3,
        availability: 'always',
        info: 'Fast drive southwest via Sidi Mimoun, Bab Jdid, and Avenue Guemassa (Airport Road).',
        pickupPoint: 'Sidi Mimoun / Rue Ibn Rachid (Kasbah) or Avenue Guemassa (M\'hamid)',
        dropoffPoint: 'Ancien M\'hamid / M\'hamid Market / M\'hamid 9 or Bab Agnaou',
        guideSteps: [
          {
            stepNumber: 1,
            title: 'Specify the Exact M\'hamid Zone',
            description:
              'State "Ancien M\'hamid," "Marché M\'hamid," or "M\'hamid 9, compteur s\'il vous plaît" so the driver knows how far down Avenue Guemassa to go.',
            landmarkOrStop: 'Ancien M\'hamid / M\'hamid Central Market',
          },
        ],
        advices: [
          {
            id: 'kmh-airport-rate',
            type: 'warning',
            title: 'Avoid Airport Flat-Rate Overcharges',
            message:
              'Drivers sitting near Menara Airport sometimes treat M\'hamid pickups like airport transfers (70–150 MAD). Walk onto Avenue Guemassa / Old M\'hamid and insist on the meter.',
          },
        ],
      },
      {
        id: 'kasbah-mhamid-bus',
        mode: 'city-bus',
        label: 'Marrakech Hafila City Bus (Direct Line 20 from Sidi Mimoun / Bab Rob)',
        tag: 'Cheapest',
        price: {
          currency: 'MAD',
          fixed: 5,
          unit: 'per-person',
          priceNote:
            '5 MAD cash to driver. Line 20 (Bab Ghmat – Maâtallah M\'hamid) stops right at Bab Rob and Sidi Mimoun on the Kasbah edge; Line 12 also serves Sidi Mimoun toward M\'hamid 9, and Lines 11, 18, and 33 stop nearby.', //,,,
        },
        durationMinutes: { min: 24, max: 40 },
        distanceKm: 6.0,
        comfort: 2,
        availability: 'daytime-only',
        operatorsOrApps: ['SGTUPM / Marrakech Hafila (formerly Alsa)'], //
        pickupPoint: 'Bab Rob / Sidi Mimoun (Kasbah)', //
        dropoffPoint: 'Ancien M\'hamid / Maâtallah / Mosquée M\'hamid 9', //
      },
      {
        id: 'kasbah-mhamid-ride-app',
        mode: 'ride-app',
        label: 'Uber / InDrive / Roby',
        tag: 'Early Flights',
        price: {
          currency: 'MAD',
          min: 32,
          max: 52,
          unit: 'per-ride',
          meterExpected: false,
          priceNote:
            'Handy for early-morning airport flights or late returns when city buses aren\'t running; keep 100m clear of the airport arrival terminal if ordering InDrive.',
        },
        durationMinutes: { min: 13, max: 22 },
        distanceKm: 5.8,
        comfort: 4,
        availability: 'frequent',
        operatorsOrApps: ['Uber', 'InDrive', 'Roby', 'Careem'],
        pickupPoint: 'Sidi Mimoun / Avenue Houmane El Fetouaki or M\'hamid Residence',
        dropoffPoint: 'M\'hamid Apartment or Bab Agnaou / Place Moulay Yazid',
      },
    ],
    categoryNotes: {
      stays: 'Budget modern apartments 5 minutes from Menara Airport (~15 min drive to Bab Agnaou); do not confuse with Saharan M\'Hamid El Ghizlane.',
      eats: 'Great neighborhood street food and local Moroccan grills at a fraction of Medina prices.',
      'things-to-do': 'Residential airport gateway; easy taxi link to Menara Gardens and Agafay Desert pickups.',
      shops: 'M\'hamid Central Market and local convenience stores.',
    },
  },

  // 84. Kasbah <-> Socoma
  {
    id: 'marrakech:kasbah->socoma',
    cityId: 'marrakech',
    fromNeighborhood: 'Kasbah',
    toNeighborhood: 'Socoma',
    bidirectional: true,
    summary:
      'Travels ~6.8 km west from the southern Kasbah to the quiet residential neighborhood of Socoma. Metered petit taxis take 15–24 minutes (28–44 MAD day), while direct City Bus 66 runs every 15–20 minutes from Arset El Bilk (7–11 min walk from Bab Agnaou) to Socoma for 5 MAD.', //,,
    estimatedDistanceKm: 6.8,
    options: [
      {
        id: 'kasbah-socoma-petit-taxi',
        mode: 'petit-taxi',
        label: 'Beige Petit Taxi (Metered)',
        recommended: true,
        tag: 'Best Overall',
        price: {
          currency: 'MAD',
          min: 28,
          max: 44,
          unit: 'per-ride',
          meterExpected: true,
          priceNote:
            'Metered daytime fare runs 28–42 MAD. Ask for "Socoma 1, Mosquée Socoma, compteur s\'il vous plaît" and walk 100m away from Bab Agnaou rank before hailing.',
          nightSurchargeNote: '+50% legal surcharge after 20:00 (42–66 MAD metered).',
        },
        durationMinutes: { min: 15, max: 24 },
        distanceKm: 7.2,
        comfort: 3,
        availability: 'always',
        info: 'Direct ride west past Sidi Mimoun, Menara Gardens, and Avenue d\'Essaouira/Iziki into Socoma.',
        pickupPoint: 'Sidi Mimoun / Rue Ibn Rachid (Kasbah) or Mosquée Socoma',
        dropoffPoint: 'Socoma 1 / Mosquée Socoma or Bab Agnaou / Place Moulay Yazid',
        guideSteps: [
          {
            stepNumber: 1,
            title: 'Reference Mosquée Socoma or Hammam Al Fatah',
            description:
              'Socoma\'s interior blocks use lot numbers; name "Mosquée Socoma" first and guide the final turn on Maps.',
            landmarkOrStop: 'Mosquée Socoma',
          },
        ],
      },
      {
        id: 'kasbah-socoma-bus',
        mode: 'city-bus',
        label: 'Marrakech Hafila City Bus (Direct Line 66 from Arset El Bilk)',
        tag: 'Cheapest',
        price: {
          currency: 'MAD',
          fixed: 5,
          unit: 'per-person',
          priceNote: '5 MAD cash to driver; Line 66 runs roughly 06:12–22:00 (~30 min bus ride) between Arset El Bilk and Socoma.', //,
        },
        durationMinutes: { min: 32, max: 48 }, //
        distanceKm: 7.4,
        comfort: 2,
        availability: 'daytime-only',
        operatorsOrApps: ['SGTUPM / Marrakech Hafila (formerly Alsa)'], //
        pickupPoint: 'Arset El Bilk (7–11 min walk from Bab Agnaou) or Socoma Terminus', //,
        dropoffPoint: 'Socoma / Arset El Bilk', //
      },
      {
        id: 'kasbah-socoma-ride-app',
        mode: 'ride-app',
        label: 'Uber / InDrive / Roby',
        tag: 'No Haggling',
        price: {
          currency: 'MAD',
          min: 36,
          max: 58,
          unit: 'per-ride',
          meterExpected: false,
          priceNote: 'Convenient for evening returns from Lotissement Socoma after buses finish around 22:00.', //
        },
        durationMinutes: { min: 16, max: 25 },
        distanceKm: 7.2,
        comfort: 4,
        availability: 'frequent',
        operatorsOrApps: ['Uber', 'InDrive', 'Roby'],
        pickupPoint: 'Sidi Mimoun / Avenue Houmane El Fetouaki or Socoma residence',
        dropoffPoint: 'Socoma 1 / Lotissement Socoma or Bab Agnaou',
      },
    ],
    categoryNotes: {
      stays: 'Quiet, budget-friendly family apartments ~15–20 min west of the Royal Kasbah.',
      eats: 'Simple neighborhood cafés and Moroccan bakeries at local prices.',
      'things-to-do': 'Visited by locals and long-stay travelers for traditional neighborhood bathhouses such as Hammam Al Fatah next to Socoma Mosque.',
      shops: 'Everyday corner groceries and pharmacies.',
    },
  },

  // 85. Kasbah <-> Iziki
  {
    id: 'marrakech:kasbah->iziki',
    cityId: 'marrakech',
    fromNeighborhood: 'Kasbah',
    toNeighborhood: 'Iziki',
    bidirectional: true,
    summary:
      'Connects the southern Kasbah with the bustling western market and residential quarter of Iziki (~6.0 km west). A metered petit taxi takes 14–22 minutes (25–40 MAD day), while direct City Buses 5, 14, and 66 from Arset El Bilk (plus BRT 1 from Bab Doukkala) cost 5 MAD.', //,
    estimatedDistanceKm: 6.0,
    options: [
      {
        id: 'kasbah-iziki-petit-taxi',
        mode: 'petit-taxi',
        label: 'Beige Petit Taxi (Metered)',
        recommended: true,
        tag: 'Best Overall',
        price: {
          currency: 'MAD',
          min: 25,
          max: 40,
          unit: 'per-ride',
          meterExpected: true,
          priceNote:
            'Metered daytime fare runs 25–38 MAD. Tell the driver "Rond-Point Iziki, Avenue d\'Essaouira" or "Iziki Souika, Boulevard Laâyoune."',
          nightSurchargeNote: '+50% legal surcharge after 20:00 (38–60 MAD metered).',
        },
        durationMinutes: { min: 14, max: 22 },
        distanceKm: 6.4,
        comfort: 3,
        availability: 'always',
        info: 'Direct ride west via Sidi Mimoun, Bab Jdid, and Menara onto Avenue d\'Essaouira and Boulevard Laâyoune.',
        pickupPoint: 'Sidi Mimoun / Rue Ibn Rachid (Kasbah) or Rond-Point Iziki',
        dropoffPoint: 'Rond-Point Iziki / Avenue de Laâyoune or Bab Agnaou',
        guideSteps: [
          {
            stepNumber: 1,
            title: 'Aim for Rond-Point Iziki or Boulevard Laâyoune',
            description:
              'Ask for "Rond-Point Iziki" on Avenue d\'Essaouira for the market/BRT side or "Iziki 3, Boulevard Laâyoune" for southern blocks.',
            landmarkOrStop: 'Rond-Point Iziki',
          },
        ],
      },
      {
        id: 'kasbah-iziki-bus',
        mode: 'city-bus',
        label: 'Marrakech Hafila City Bus (Lines 5, 14, 66 from Arset El Bilk)',
        tag: 'Cheapest',
        price: {
          currency: 'MAD',
          fixed: 5,
          unit: 'per-person',
          priceNote:
            '5 MAD cash to driver; walk 7–11 min from Bab Agnaou to Arset El Bilk / Koutoubia for Lines 5, 14, or 66 stopping at Iziki / Avenue de Laâyoune (or connect to BRT 1 via Line 6 at Bab Doukkala).', //,,
        },
        durationMinutes: { min: 26, max: 40 },
        distanceKm: 6.6,
        comfort: 2,
        availability: 'daytime-only',
        operatorsOrApps: ['SGTUPM / Marrakech Hafila (formerly Alsa)'], //
        pickupPoint: 'Arset El Bilk / Koutoubia (7–11 min walk from Bab Agnaou)', //
        dropoffPoint: 'Iziki / Avenue de Laâyoune',
      },
      {
        id: 'kasbah-iziki-ride-app',
        mode: 'ride-app',
        label: 'Uber / InDrive / Roby',
        tag: 'No Haggling',
        price: {
          currency: 'MAD',
          min: 33,
          max: 52,
          unit: 'per-ride',
          meterExpected: false,
          priceNote: 'Convenient pickup from Rond-Point Iziki or Boulevard Laâyoune without haggling.',
        },
        durationMinutes: { min: 15, max: 24 },
        distanceKm: 6.4,
        comfort: 4,
        availability: 'frequent',
        operatorsOrApps: ['Uber', 'InDrive', 'Roby'],
        pickupPoint: 'Sidi Mimoun / Avenue Houmane El Fetouaki or Rond-Point Iziki',
        dropoffPoint: 'Rond-Point Iziki / Iziki 1–3 or Bab Agnaou',
      },
    ],
    advices: [
      {
        id: 'kiziki-market-safety',
        type: 'safety',
        title: 'Keep Valuables Secure in Crowded Iziki Markets',
        message:
          'Local residents recommend Iziki\'s open-air produce markets for low prices, but guard phones and wallets in dense crowds and avoid unfamiliar side alleys after dark.',
      },
    ],
    categoryNotes: {
      stays: 'Working-class residential apartments rather than tourist lodging.',
      eats: 'Cheap neighborhood snacks and cafés around Souika and Boulevard Laâyoune.',
      'things-to-do': 'Non-touristy local market district.',
      shops: 'Famous among western Marrakech locals for bargain fresh produce and everyday goods.',
    },
  },

  // 86. Kasbah <-> Azli
  {
    id: 'marrakech:kasbah->azli',
    cityId: 'marrakech',
    fromNeighborhood: 'Kasbah',
    toNeighborhood: 'Azli',
    bidirectional: true,
    summary:
      'Connects the southern Kasbah with Azli and Azli Sud (~6.2 km west-southwest along Boulevard Laâyoune and Route d\'Essaouira). Metered petit taxis take 14–23 minutes (26–42 MAD day), while direct City Bus 14 from Jemaa el-Fna / Koutoubia serves Azli Sud for 5 MAD.', //,
    estimatedDistanceKm: 6.2,
    options: [
      {
        id: 'kasbah-azli-petit-taxi',
        mode: 'petit-taxi',
        label: 'Beige Petit Taxi (Metered)',
        recommended: true,
        tag: 'Best Overall',
        price: {
          currency: 'MAD',
          min: 26,
          max: 42,
          unit: 'per-ride',
          meterExpected: true,
          priceNote:
            'Metered daytime fare runs 26–40 MAD. Clarify "Azli, Avenue Laâyoune" or "Azli Sud, Mosquée Azli Sud" before departure.',
          nightSurchargeNote: '+50% legal surcharge after 20:00 (39–63 MAD metered).',
        },
        durationMinutes: { min: 14, max: 23 },
        distanceKm: 6.6,
        comfort: 3,
        availability: 'always',
        info: 'Direct ride west via Sidi Mimoun, Bab Jdid, and Menara onto Avenue Laâyoune / Route d\'Essaouira.',
        pickupPoint: 'Sidi Mimoun / Rue Ibn Rachid (Kasbah) or Avenue Laâyoune (Azli)',
        dropoffPoint: 'Azli / Mosquée Azli Sud or Bab Agnaou / Place Moulay Yazid',
        guideSteps: [
          {
            stepNumber: 1,
            title: 'Clarify Azli vs. Azli Sud',
            description:
              'Azli sits along Route d\'Essaouira and Boulevard Laâyoune, while Azli Sud lies closer to the industrial zone and Route d\'Amizmiz resorts. Specify which one plus "compteur s\'il vous plaît."',
            landmarkOrStop: 'Avenue Laâyoune / Mosquée Azli Sud',
          },
        ],
      },
      {
        id: 'kasbah-azli-bus',
        mode: 'city-bus',
        label: 'Marrakech Hafila City Bus (Direct Line 14 or Lines 5 & 66)',
        tag: 'Cheapest',
        price: {
          currency: 'MAD',
          fixed: 5,
          unit: 'per-person',
          priceNote:
            '5 MAD cash to driver. Walk 7–11 min from Bab Agnaou to Arset El Bilk / Koutoubia for Line 14 (Jemaa el-Fna – Azli Sud) or Lines 5 and 66 along northern Azli / Route d\'Essaouira.', //,
        },
        durationMinutes: { min: 28, max: 44 },
        distanceKm: 6.8,
        comfort: 2,
        availability: 'daytime-only',
        operatorsOrApps: ['SGTUPM / Marrakech Hafila (formerly Alsa)'], //
        pickupPoint: 'Arset El Bilk / Koutoubia (7–11 min walk from Bab Agnaou)', //
        dropoffPoint: 'Mosquée Azli Sud (Line 14) or Avenue d\'Essaouira (Lines 5, 66)',
      },
      {
        id: 'kasbah-azli-ride-app',
        mode: 'ride-app',
        label: 'Uber / InDrive / Roby',
        tag: 'No Haggling',
        price: {
          currency: 'MAD',
          min: 35,
          max: 55,
          unit: 'per-ride',
          meterExpected: false,
          priceNote: 'Smooth pickup along Boulevard Laâyoune and Lotissement Azli streets without meter disputes.',
        },
        durationMinutes: { min: 15, max: 24 },
        distanceKm: 6.6,
        comfort: 4,
        availability: 'frequent',
        operatorsOrApps: ['Uber', 'InDrive', 'Roby'],
        pickupPoint: 'Sidi Mimoun / Avenue Houmane El Fetouaki or Azli street pin',
        dropoffPoint: 'Azli / Azli Sud or Bab Agnaou',
      },
    ],
    categoryNotes: {
      stays: 'Calm, flat local apartment rentals favored by longer-stay budget visitors.',
      eats: 'Neighborhood Moroccan cafés and restaurants charging local prices away from tourist zones.',
      'things-to-do': 'Residential area; South Azli sits minutes from Route d\'Amizmiz resorts such as Selman Marrakech.',
      shops: 'Local bakeries, pharmacies, and produce shops along Avenue Laâyoune.',
    },
  },
];

// C) Include if researching City-to-City Routes
export const RESEARCHED_CITY_TO_CITY_ROUTES: CityToCityRoute[] = [];


import type {
  CityTransportProfile,
  NeighborhoodZoneGroup,
  NeighborhoodRoute,
  CityToCityRoute,
} from '../schema';

// A) Include if researching a City Profile
export const RESEARCHED_CITY_PROFILE: Record<string, CityTransportProfile> = {};

// B) Include if researching Neighborhood Zones & Intra-City Routes
export const RESEARCHED_NEIGHBORHOOD_ZONES: NeighborhoodZoneGroup[] = [];

export const RESEARCHED_NEIGHBORHOOD_ROUTES: NeighborhoodRoute[] = [
  // 87. Bab Doukkala <-> Riad Laarous
  {
    id: 'marrakech:bab-doukkala->riad-laarous',
    cityId: 'marrakech',
    fromNeighborhood: 'Bab Doukkala',
    toNeighborhood: 'Riad Laarous',
    bidirectional: true,
    summary:
      'Adjacent northwestern Medina neighborhoods only ~700m apart. Walking down Rue de Bab Doukkala and Rue Riad Laarous takes 8–12 minutes and beats driving; take a petit taxi to Place Riad Laarous Car Park only with heavy suitcases.', //,,
    estimatedDistanceKm: 0.7,
    options: [
      {
        id: 'babdoukkala-riadlaarous-walk',
        mode: 'walk',
        label: 'Walk via Rue de Bab Doukkala & Rue Riad Laarous',
        recommended: true,
        tag: 'Best Overall',
        price: {
          currency: 'MAD',
          fixed: 0,
          unit: 'per-person',
        },
        durationMinutes: { min: 8, max: 12 }, //
        distanceKm: 0.7,
        comfort: 4,
        availability: 'always',
        info: 'Flat, lively neighborhood market street connecting Bab Doukkala Mosque straight into Rue Riad Laarous and Place Riad Laarous.', //,
        pickupPoint: 'Bab Doukkala Gate / Grande Mosquée',
        dropoffPoint: 'Place Riad Laarous Fountain / Riad Derbs', //
        guideSteps: [
          {
            stepNumber: 1,
            title: 'Enter Through Bab Doukkala Gate',
            description:
              'Pass the double-bent Bab Doukkala gate and walk east along busy Rue de Bab Doukkala.', //,
            landmarkOrStop: 'Bab Doukkala Gate',
          },
          {
            stepNumber: 2,
            title: 'Turn Left Toward Rue Riad Laarous',
            description:
              'Continue past local shops and turn onto Rue Riad Laarous toward Place Riad Laarous fountain opposite Collège Mohammed V.', //
            landmarkOrStop: 'Place Riad Laarous',
          },
        ],
      },
      {
        id: 'babdoukkala-riadlaarous-petit-taxi',
        mode: 'petit-taxi',
        label: 'Beige Petit Taxi to Place Riad Laarous Car Park',
        tag: 'With Luggage',
        price: {
          currency: 'MAD',
          min: 10,
          max: 25,
          unit: 'per-ride',
          meterExpected: true,
          priceNote:
            'Official daytime meter is just the 7–10 MAD minimum fare, though drivers parked at Bab Doukkala typically quote 20–35 MAD flat and may dislike squeezing down narrow Rue El Gza during peak hours.', //,,
          nightSurchargeNote: '+50% legal surcharge after 20:00 (12–35 MAD).', //
        },
        durationMinutes: { min: 4, max: 8 }, //
        distanceKm: 1.1,
        comfort: 3,
        availability: 'always',
        info: 'Useful only with heavy bags or late at night; drops at Place Riad Laarous Car Park (2–5 min walk to most riads).', //
        pickupPoint: 'Bab Doukkala Gate / Boulevard d\'Asfi',
        dropoffPoint: 'Place Riad Laarous Car Park',
      },
      {
        id: 'babdoukkala-riadlaarous-ride-app',
        mode: 'ride-app',
        label: 'Uber / Roby / InDrive',
        price: {
          currency: 'MAD',
          min: 18,
          max: 32,
          unit: 'per-ride',
          meterExpected: false,
          priceNote: 'App minimums make short hops pricier than walking; pin Place Riad Laarous Car Park rather than interior derbs.', //
        },
        durationMinutes: { min: 5, max: 9 },
        distanceKm: 1.1,
        comfort: 4,
        availability: 'frequent',
        operatorsOrApps: ['Uber', 'Roby', 'InDrive'], //
        pickupPoint: 'Outside Bab Doukkala walls (100m from taxi rank)',
        dropoffPoint: 'Place Riad Laarous Car Park',
      },
    ],
    advices: [
      {
        id: 'bdrl-intercity-move',
        type: 'tip',
        title: 'Intercity Coaches No Longer Depart Bab Doukkala',
        message:
          'Since late July 2026, all regional intercity buses and long-distance grand taxis relocated from Bab Doukkala to the new Al Azzouzia terminal—budget an extra taxi/urban grand taxi (~8 MAD/seat) if heading out of town.', //,
      },
    ],
    categoryNotes: {
      stays: 'If your riad sits in Riad Laarous and a taxi drops you at Bab Doukkala instead of Place Riad Laarous, the walk is still only ~8–12 minutes.', //
      eats: 'Local neighborhood tagines, bakeries, and traditional cafés line Rue de Bab Doukkala and Riad Laarous.', //
      'things-to-do': 'Passes along the historic Medina water-fountain trail past Bab Doukkala Mosque and Dar El Bacha.', //,
      shops: 'Everyday spice shops, silverwork, and local neighborhood stalls without Jemaa el-Fna pressure.', //
    },
  },

  // 88. Bab Doukkala <-> Kaat Benahid
  {
    id: 'marrakech:bab-doukkala->kaat-benahid',
    cityId: 'marrakech',
    fromNeighborhood: 'Bab Doukkala',
    toNeighborhood: 'Kaat Benahid',
    bidirectional: true,
    summary:
      'Crosses west-to-east through the historic northern Medina from Bab Doukkala past Dar El Bacha and Le Jardin Secret to Ben Youssef Madrasa / Kaat Benahid (~1.3 km). Walking takes 14–20 minutes and is faster than driving around the northern ramparts to Place El Moukef.', //,,
    estimatedDistanceKm: 1.3,
    options: [
      {
        id: 'babdoukkala-kaatbenahid-walk',
        mode: 'walk',
        label: 'Walk via Dar El Bacha & Ben Youssef',
        recommended: true,
        tag: 'Best Overall',
        price: {
          currency: 'MAD',
          fixed: 0,
          unit: 'per-person',
        },
        durationMinutes: { min: 14, max: 20 }, //
        distanceKm: 1.3,
        comfort: 3,
        availability: 'always',
        info: 'Direct scenic walk inside the Medina passing Dar El Bacha Museum, Le Jardin Secret / Mouassine, and Ben Youssef Madrasa.', //,,
        pickupPoint: 'Bab Doukkala Gate',
        dropoffPoint: 'Ben Youssef Madrasa / Kaat Benahid',
        guideSteps: [
          {
            stepNumber: 1,
            title: 'Head East Along Rue de Bab Doukkala to Dar El Bacha',
            description:
              'Walk past the Bab Doukkala Mosque toward the Dar El Bacha palace junction (~7 min).', //,
            landmarkOrStop: 'Dar El Bacha',
          },
          {
            stepNumber: 2,
            title: 'Continue Past Le Jardin Secret to Ben Youssef',
            description:
              'Bear east through Mouassine/Assouel lanes past Le Jardin Secret straight to Place Ben Youssef and Kaat Benahid.', //,
            landmarkOrStop: 'Place Ben Youssef / Kaat Benahid',
          },
        ],
        advices: [
          {
            id: 'bdkb-scooters-slippery',
            type: 'safety',
            title: 'Keep Right for Scooters & Wear Grippy Shoes',
            message:
              'Busy lanes toward Ben Youssef mix pedestrians with fast mopeds and washed wet stone paving—walk on the right and save your Kaat Benahid riad pin offline.', //,
          },
        ],
      },
      {
        id: 'babdoukkala-kaatbenahid-petit-taxi',
        mode: 'petit-taxi',
        label: 'Beige Petit Taxi to Place El Moukef (Ben Youssef Side)',
        tag: 'With Luggage',
        price: {
          currency: 'MAD',
          min: 12,
          max: 20,
          unit: 'per-ride',
          meterExpected: true,
          priceNote:
            'Metered daytime fare looping north around the ramparts via Bab El Khemis to Place El Moukef is 12–18 MAD (rank drivers often quote 30–40 MAD flat), leaving a 3–8 min walk into Kaat Benahid.', //,
          nightSurchargeNote: '+50% legal surcharge after 20:00 (18–30 MAD metered).', //
        },
        durationMinutes: { min: 8, max: 14 },
        distanceKm: 2.3,
        comfort: 3,
        availability: 'always',
        info: 'Loops outside the northern walls via Bab El Khemis to Place El Moukef (Naji Parking) or Bab Debbagh.', //
        pickupPoint: 'Bab Doukkala Perimeter Road (100m from rank)',
        dropoffPoint: 'Place El Moukef (Ben Youssef Side)', //
      },
      {
        id: 'babdoukkala-kaatbenahid-ride-app',
        mode: 'ride-app',
        label: 'Uber / InDrive / Roby to Place El Moukef',
        price: {
          currency: 'MAD',
          min: 20,
          max: 34,
          unit: 'per-ride',
          meterExpected: false,
          priceNote: 'Pin Place El Moukef (Naji Parking) rather than a pedestrian riad door inside Kaat Benahid.',
        },
        durationMinutes: { min: 9, max: 15 },
        distanceKm: 2.3,
        comfort: 4,
        availability: 'frequent',
        operatorsOrApps: ['Uber', 'InDrive', 'Roby'], //
        pickupPoint: 'Bab Doukkala Exterior Road',
        dropoffPoint: 'Place El Moukef',
      },
    ],
    categoryNotes: {
      stays: 'If moving luggage between Bab Doukkala and deep Kaat Benahid riads, arrange a riad porter to meet your cab at Place El Moukef.',
      eats: 'Walkable daytime link connecting Bab Doukkala cafés with Dar El Bacha and Ben Youssef courtyard restaurants.', //
      'things-to-do': 'One of Marrakech\'s richest half-day heritage walks: Dar El Bacha, Le Jardin Secret, Ben Youssef Madrasa, Almoravid Koubba, and Marrakech Museum.', //,,
      shops: 'Passes antique dealers on Rue Dar El Bacha and artisan souks near Ben Youssef.',
    },
  },

  // 89. Bab Doukkala <-> Guéliz
  {
    id: 'marrakech:bab-doukkala->gueliz',
    cityId: 'marrakech',
    fromNeighborhood: 'Bab Doukkala',
    toNeighborhood: 'Guéliz',
    bidirectional: true,
    summary:
      'Short 1.8 km trip directly northwest from Bab Doukkala Gate into Marrakech\'s modern Ville Nouvelle (Guéliz — Place du 16 Novembre, Carré Eden, ONCF Train Station). A metered petit taxi takes 5–10 minutes (10–18 MAD day), regular city buses cost 5 MAD, and walking takes 18–28 minutes.', //,,,
    estimatedDistanceKm: 1.8,
    options: [
      {
        id: 'babdoukkala-gueliz-petit-taxi',
        mode: 'petit-taxi',
        label: 'Beige Petit Taxi (Metered)',
        recommended: true,
        tag: 'Best Overall',
        price: {
          currency: 'MAD',
          min: 10,
          max: 18,
          unit: 'per-ride',
          meterExpected: true,
          priceNote:
            'Fair daytime metered fare is ~10–15 MAD to Place du 16 Novembre / Carré Eden and ~14–20 MAD to the ONCF Train Station. Stationary rank cabs at Bab Doukkala and Carré Eden frequently demand 30–50 MAD flat—walk 100m up the street and hail a moving cab.', //,,,,
          nightSurchargeNote: '+50% legal surcharge after 20:00 (15–27 MAD metered).', //
        },
        durationMinutes: { min: 5, max: 10 }, //
        distanceKm: 1.9,
        comfort: 3,
        availability: 'always',
        info: 'Quick hop straight up Avenue Hassan II / Rue de la Liberté into central Guéliz.',
        pickupPoint: 'Avenue Hassan II / Bab Nkob (100m outside Bab Doukkala rank) or Avenue Mohammed V (Guéliz)',
        dropoffPoint: 'Place du 16 Novembre / Carré Eden / ONCF Train Station or Bab Doukkala', //
        guideSteps: [
          {
            stepNumber: 1,
            title: 'Walk Past the Parked Taxi Queue at Bab Doukkala or Carré Eden',
            description:
              'Moving beige petit taxis on Rue de la Liberté or Avenue Mohammed V almost always turn on the compteur, saving 50–70% over rank quotes.', //,,
            landmarkOrStop: 'Rue de la Liberté / Place du 16 Novembre',
          },
        ],
      },
      {
        id: 'babdoukkala-gueliz-bus',
        mode: 'city-bus',
        label: 'Marrakech Hafila City Bus (BRT 1 & Lines 1, 11, 12, 18)',
        tag: 'Cheapest',
        price: {
          currency: 'MAD',
          fixed: 5,
          unit: 'per-person',
          priceNote:
            '5 MAD cash to driver on regular orange city buses and BRT 1 (runs every 6–12 min between Bab Doukkala, Guéliz, and ONCF Station). Avoid boarding Airport Express Line 19 for this hop—it charges 30 MAD.', //,,,,
        },
        durationMinutes: { min: 10, max: 18 },
        distanceKm: 2.0,
        comfort: 3,
        availability: 'daytime-only',
        operatorsOrApps: ['SGTUPM / Marrakech Hafila (formerly Alsa)'], //
        pickupPoint: 'Bab Doukkala Bus Hub or Place du 16 Novembre / ONCF Station', //,
        dropoffPoint: 'Carré Eden / Grande Poste / ONCF Train Station or Bab Doukkala', //,
        advices: [
          {
            id: 'bdg-avoid-l19',
            type: 'tip',
            title: 'Skip Line 19 for Short Guéliz Hops',
            message:
              'Airport Shuttle Line 19 stops at both Bab Doukkala and ONCF Station, but charges a flat 30 MAD airport rate—take BRT 1 or regular city lines (1, 11, 12, 18) for 5 MAD instead.', //,,
          },
        ],
      },
      {
        id: 'babdoukkala-gueliz-walk',
        mode: 'walk',
        label: 'Walk Up Rue de la Liberté / Avenue Hassan II',
        price: {
          currency: 'MAD',
          fixed: 0,
          unit: 'per-person',
        },
        durationMinutes: { min: 18, max: 28 }, //,
        distanceKm: 1.8,
        comfort: 4,
        availability: 'always',
        info: 'Easy, flat sidewalk walk (~18–22 min to Place du 16 Novembre / Carré Eden, ~29 min to ONCF Train Station).', //,
        pickupPoint: 'Bab Doukkala Gate',
        dropoffPoint: 'Place du 16 Novembre / Carré Eden / ONCF Station (Guéliz)', //
      },
      {
        id: 'babdoukkala-gueliz-ride-app',
        mode: 'ride-app',
        label: 'Uber / InDrive / Roby',
        tag: 'No Haggling',
        price: {
          currency: 'MAD',
          min: 18,
          max: 32,
          unit: 'per-ride',
          meterExpected: false,
          priceNote: 'Reliable door-to-door option with luggage to the ONCF Train Station or Supratours/CTM terminals.', //
        },
        durationMinutes: { min: 6, max: 11 },
        distanceKm: 1.9,
        comfort: 4,
        availability: 'frequent',
        operatorsOrApps: ['Uber', 'InDrive', 'Roby'], //
        pickupPoint: '100m outside Bab Doukkala rank or any Guéliz street',
        dropoffPoint: 'Guéliz Hotel / ONCF Train Station or Bab Doukkala',
      },
    ],
    categoryNotes: {
      stays: 'Easiest Medina gate for reaching Guéliz hotels or catching morning ONCF trains and CTM/Supratours intercity coaches.', //,
      eats: 'Quick hop from Bab Doukkala riads to Guéliz cafés, licensed restaurants, and modern patios.', //
      'things-to-do': 'Links the western Medina walls with Théâtre Royal, contemporary art galleries, and Majorelle walks.', //
      shops: 'Jump straight from Bab Doukkala rug/silver shops to Carré Eden mall, pharmacies, and supermarkets.', //,
    },
  },

  // 90. Bab Doukkala <-> Hivernage
  {
    id: 'marrakech:bab-doukkala->hivernage',
    cityId: 'marrakech',
    fromNeighborhood: 'Bab Doukkala',
    toNeighborhood: 'Hivernage',
    bidirectional: true,
    summary:
      'Runs ~2.3 km south along the western Medina ramparts past Bab Nkob into Hivernage\'s luxury hotel and nightlife district. A metered petit taxi takes 6–12 minutes (12–20 MAD day), while walking past the ramparts and gardens takes 24–32 minutes.', //,,
    estimatedDistanceKm: 2.3,
    options: [
      {
        id: 'babdoukkala-hivernage-petit-taxi',
        mode: 'petit-taxi',
        label: 'Beige Petit Taxi (Metered)',
        recommended: true,
        tag: 'Best Overall',
        price: {
          currency: 'MAD',
          min: 12,
          max: 22,
          unit: 'per-ride',
          meterExpected: true,
          priceNote:
            'Metered daytime fare is ~12–20 MAD. Watch out outside Hivernage nightclubs and luxury hotels after midnight where parked taxis demand 50–100 MAD flat; step onto Avenue Mohammed VI to flag a moving cab.', //
          nightSurchargeNote: '+50% legal surcharge after 20:00 (18–33 MAD metered).', //
        },
        durationMinutes: { min: 6, max: 12 },
        distanceKm: 2.5,
        comfort: 3,
        availability: 'always',
        info: 'Fast ride south via Bab Nkob and Avenue Echouhada or Avenue Mohammed VI straight to hotel receptions and Menara Mall.', //
        pickupPoint: 'Bab Doukkala Perimeter Road or Avenue Mohammed VI (Hivernage)',
        dropoffPoint: 'Hivernage Hotel / Menara Mall or Bab Doukkala Gate', //
        guideSteps: [
          {
            stepNumber: 1,
            title: 'Name Your Hivernage Hotel or Menara Mall',
            description:
              'Say "Menara Mall," "Palais des Congrès," or your hotel name plus "compteur s\'il vous plaît" when boarding.', //
            landmarkOrStop: 'Menara Mall / Avenue Mohammed VI',
          },
        ],
      },
      {
        id: 'babdoukkala-hivernage-ride-app',
        mode: 'ride-app',
        label: 'Uber / InDrive / Roby',
        tag: 'Late Night Option',
        price: {
          currency: 'MAD',
          min: 20,
          max: 35,
          unit: 'per-ride',
          meterExpected: false,
          priceNote: 'Often much cheaper than stationary Hivernage nightclub taxis after midnight; request pickup away from Bab Doukkala rank.',
        },
        durationMinutes: { min: 7, max: 13 },
        distanceKm: 2.5,
        comfort: 4,
        availability: 'frequent',
        operatorsOrApps: ['Uber', 'InDrive', 'Roby'], //
        pickupPoint: 'Outside Bab Doukkala rank or Hivernage side streets',
        dropoffPoint: 'Hivernage Hotel / Lounge or Bab Doukkala Gate',
      },
      {
        id: 'babdoukkala-hivernage-walk',
        mode: 'walk',
        label: 'Walk Along Ramparts & Gardens',
        tag: 'Cheapest',
        price: {
          currency: 'MAD',
          fixed: 0,
          unit: 'per-person',
        },
        durationMinutes: { min: 24, max: 32 }, //
        distanceKm: 2.3,
        comfort: 4,
        availability: 'always',
        info: 'Flat paved walk south along the ramparts past Bab Nkob, Cyber Park, and Koutoubia Gardens into Hivernage.', //
        pickupPoint: 'Bab Doukkala Gate',
        dropoffPoint: 'Avenue Echouhada / Avenue Mohammed VI (Hivernage)',
      },
      {
        id: 'babdoukkala-hivernage-bus',
        mode: 'city-bus',
        label: 'Marrakech Hafila City Bus (Lines 11, 12, 18)',
        price: {
          currency: 'MAD',
          fixed: 5,
          unit: 'per-person',
          priceNote:
            '5 MAD cash to driver on regular city lines serving Hivernage / Menara Mall; skip Airport Express Line 19 (30 MAD) unless heading to the airport.', //,,
        },
        durationMinutes: { min: 14, max: 24 },
        distanceKm: 2.5,
        comfort: 2,
        availability: 'daytime-only',
        operatorsOrApps: ['SGTUPM / Marrakech Hafila (formerly Alsa)'], //
        pickupPoint: 'Bab Doukkala Bus Hub',
        dropoffPoint: 'Menara Mall / Avenue Mohammed VI', //
      },
    ],
    categoryNotes: {
      stays: 'Ideal link when renting a car and staying at an Hivernage hotel with parking while visiting Bab Doukkala and the northern Medina.', //
      eats: 'Hivernage comes alive late for upscale dining, lounges, and clubs; use a metered taxi or Uber returning to Bab Doukkala after 22:30.', //
      'things-to-do': 'Connects the historic northwestern gate with Palais des Congrès, La Mamounia gardens, and Menara Gardens.', //
      shops: 'Menara Mall and its Carrefour supermarket are a 7-minute cab ride south.', //
    },
  },

  // 91. Bab Doukkala <-> Majorelle
  {
    id: 'marrakech:bab-doukkala->majorelle',
    cityId: 'marrakech',
    fromNeighborhood: 'Bab Doukkala',
    toNeighborhood: 'Majorelle',
    bidirectional: true,
    summary:
      'Jardin Majorelle sits just ~1.5 km northwest of Bab Doukkala Gate. Walking takes 16–22 minutes through lively local streets and avoids aggressive flat-fare taxi ranks at both Bab Doukkala and the Majorelle entrance, while a metered petit taxi takes 4–8 minutes (8–14 MAD).', //,,,
    estimatedDistanceKm: 1.5,
    options: [
      {
        id: 'babdoukkala-majorelle-walk',
        mode: 'walk',
        label: 'Walk North via Avenue Yacoub El Marini',
        recommended: true,
        tag: 'Best Overall',
        price: {
          currency: 'MAD',
          fixed: 0,
          unit: 'per-person',
        },
        durationMinutes: { min: 16, max: 22 }, //
        distanceKm: 1.5,
        comfort: 4,
        availability: 'always',
        info: 'Direct, flat 16–22 minute walk northwest from Bab Doukkala past neighborhood shops to Rue Yves Saint Laurent—pleasant in the morning and completely avoids taxi haggling.', //,,
        pickupPoint: 'Bab Doukkala Gate',
        dropoffPoint: 'Jardin Majorelle / Musée Yves Saint Laurent (Rue Yves Saint Laurent)', //
        guideSteps: [
          {
            stepNumber: 1,
            title: 'Head Northwest Out of Bab Doukkala',
            description:
              'Walk past the Bab Doukkala bus area along Avenue Yacoub El Marini / Boulevard Yaacoub El Mansour toward Guéliz.', //,
            landmarkOrStop: 'Avenue Yacoub El Marini',
          },
          {
            stepNumber: 2,
            title: 'Turn Right Onto Rue Yves Saint Laurent',
            description:
              'Follow signs to Jardin Majorelle and have your pre-booked online QR entry ticket ready.', //
            landmarkOrStop: 'Jardin Majorelle Gate',
          },
        ],
      },
      {
        id: 'babdoukkala-majorelle-petit-taxi',
        mode: 'petit-taxi',
        label: 'Beige Petit Taxi (Metered)',
        tag: 'Fastest',
        price: {
          currency: 'MAD',
          min: 10,
          max: 20,
          unit: 'per-ride',
          meterExpected: true,
          priceNote:
            'Official daytime meter is ~8–14 MAD, yet parked drivers outside Bab Doukkala and Jardin Majorelle routinely quote 30–60 MAD flat. Walk 100m away from either gate to hail a moving cab.', //,
          nightSurchargeNote: '+50% legal surcharge after 20:00 (12–28 MAD).', //
        },
        durationMinutes: { min: 4, max: 8 },
        distanceKm: 1.7,
        comfort: 3,
        availability: 'always',
        info: 'Quick 5-minute hop in midday summer heat or when rushing for a timed entry slot.',
        pickupPoint: '100m outside Bab Doukkala rank or Boulevard Yaacoub El Mansour',
        dropoffPoint: 'Rue Yves Saint Laurent or Bab Doukkala',
        advices: [
          {
            id: 'bdm-gate-indrive',
            type: 'warning',
            title: 'Avoid Requesting InDrive Directly at Majorelle Gate',
            message:
              'Walk 5–10 minutes west toward Boulevard Yaacoub El Mansour before ordering InDrive from Majorelle to avoid taxi-union confrontation and police checks.',
          },
        ],
      },
      {
        id: 'babdoukkala-majorelle-bus',
        mode: 'city-bus',
        label: 'Marrakech Hafila City Bus (Lines 11, 12, 18)',
        tag: 'Cheapest',
        price: {
          currency: 'MAD',
          fixed: 5,
          unit: 'per-person',
          priceNote: '5 MAD cash to driver; frequent buses from Bab Doukkala stop within a 2–6 min walk of Jardin Majorelle.', //,
        },
        durationMinutes: { min: 10, max: 16 },
        distanceKm: 1.7,
        comfort: 2,
        availability: 'daytime-only',
        operatorsOrApps: ['SGTUPM / Marrakech Hafila (formerly Alsa)'],
        pickupPoint: 'Bab Doukkala Bus Hub',
        dropoffPoint: 'Ben Tbib / Alfa 2000 (near Majorelle)',
      },
      {
        id: 'babdoukkala-majorelle-ride-app',
        mode: 'ride-app',
        label: 'Uber / Roby / InDrive',
        price: {
          currency: 'MAD',
          min: 18,
          max: 30,
          unit: 'per-ride',
          meterExpected: false,
          priceNote: 'App minimum makes it pricier than walking, though convenient in midday heat; walk 100m clear of gate ranks before requesting.',
        },
        durationMinutes: { min: 5, max: 9 },
        distanceKm: 1.7,
        comfort: 4,
        availability: 'frequent',
        operatorsOrApps: ['Uber', 'Roby', 'InDrive'], //
        pickupPoint: '100m outside Bab Doukkala or west of Majorelle',
        dropoffPoint: 'Rue Yves Saint Laurent or Bab Doukkala',
      },
    ],
    categoryNotes: {
      stays: 'Bab Doukkala riads are the closest Medina base to Jardin Majorelle—an easy morning walk before tour buses arrive.', //,
      eats: 'Combine morning coffee around Bab Doukkala with lunch cafés on Rue Yves Saint Laurent.', //
      'things-to-do': 'Book Jardin Majorelle (170 MAD) and Musée Yves Saint Laurent (140 MAD, closed Wednesdays) tickets online with a QR code before departing.', //
      shops: 'Curated boutiques on Rue Yves Saint Laurent offer fixed-price alternatives to Bab Doukkala markets.',
    },
  },

  // 92. Bab Doukkala <-> Palmeraie
  {
    id: 'marrakech:bab-doukkala->palmeraie',
    cityId: 'marrakech',
    fromNeighborhood: 'Bab Doukkala',
    toNeighborhood: 'Palmeraie',
    bidirectional: true,
    summary:
      'Runs 8–13 km northeast around the northern Medina walls via Bab El Khemis and Route de Fès out to the Palmeraie resorts and villas. Negotiated grand taxis or Uber VTCs (70–150 MAD) are the most reliable options, while regular city buses (5 MAD) reach only the outer Palmeraie edge.', //,,,
    estimatedDistanceKm: 8.5,
    options: [
      {
        id: 'babdoukkala-palmeraie-grand-taxi',
        mode: 'grand-taxi',
        label: 'Private Grand Taxi (Negotiated) or Resort Transfer',
        recommended: true,
        tag: 'Best Overall',
        price: {
          currency: 'MAD',
          min: 70,
          max: 150,
          unit: 'per-car',
          meterExpected: false,
          priceNote:
            'No meter; agree the total car price upfront. Expect 70–100 MAD to inner Palmeraie and 110–150 MAD to deeper resorts (hotels inside Palmeraie routinely quote 150–200 MAD back to Bab Doukkala).', //,
          nightSurchargeNote: 'Expect 140–200 MAD after 20:00 or for unpaved villa tracks.',
        },
        durationMinutes: { min: 15, max: 28 },
        distanceKm: 9.5,
        comfort: 4,
        availability: 'always',
        info: 'Reliable option for outer Palmeraie resorts and groups up to 6 passengers without urban petit-taxi refusals.', //
        pickupPoint: 'Bab Doukkala Perimeter or Palmeraie Resort Gate',
        dropoffPoint: 'Named Palmeraie Resort or Exact Villa GPS Pin', //
        guideSteps: [
          {
            stepNumber: 1,
            title: 'Show an Exact Resort Name or Map Pin',
            description:
              'Palmeraie spans many kilometers of palm-grove lanes; agree the full car fare and destination pin before loading bags.', //
            landmarkOrStop: 'Circuit de la Palmeraie',
          },
          {
            stepNumber: 2,
            title: 'Confirm Your Return Transport Plan',
            description:
              'Cruising cabs rarely pass inside Palmeraie villa zones—arrange a pickup time with your driver or confirm your hotel\'s cab rate.',
          },
        ],
      },
      {
        id: 'babdoukkala-palmeraie-ride-app',
        mode: 'ride-app',
        label: 'Uber (Licensed VTC) or InDrive',
        tag: 'No Haggling',
        price: {
          currency: 'MAD',
          min: 65,
          max: 140,
          unit: 'per-ride',
          meterExpected: false,
          priceNote:
            'Uber works well outbound from Bab Doukkala perimeter; returning from deep Palmeraie resorts, drivers are sparser so allow extra wait time.', //
        },
        durationMinutes: { min: 16, max: 30 },
        distanceKm: 9.5,
        comfort: 4,
        availability: 'limited',
        operatorsOrApps: ['Uber', 'InDrive'],
        pickupPoint: 'Bab Doukkala Perimeter (100m from rank) or Resort Gate',
        dropoffPoint: 'Palmeraie Resort / Villa or Bab Doukkala Gate',
      },
      {
        id: 'babdoukkala-palmeraie-petit-taxi',
        mode: 'petit-taxi',
        label: 'Beige Petit Taxi (Inner Palmeraie Edge / Negotiated)',
        price: {
          currency: 'MAD',
          min: 50,
          max: 100,
          unit: 'per-ride',
          meterExpected: false,
          priceNote:
            'Guides and fare calculators note 40–80 MAD (up to 100 MAD) negotiated to the closer edge of Palmeraie; drivers frequently decline outer resorts beyond city limits.', //,
        },
        durationMinutes: { min: 15, max: 25 },
        distanceKm: 8.0,
        comfort: 3,
        availability: 'limited',
        pickupPoint: 'Bab Doukkala Exterior Road',
        dropoffPoint: 'Inner Palmeraie / Route de Fès Edge',
      },
      {
        id: 'babdoukkala-palmeraie-bus',
        mode: 'city-bus',
        label: 'Marrakech Hafila City Bus (Palmeraie Edge Only)',
        tag: 'Cheapest',
        price: {
          currency: 'MAD',
          fixed: 5,
          unit: 'per-person',
          priceNote:
            '5 MAD cash to driver; Lines 26 and 32 from Bab Doukkala (and Line 17 via Koutoubia/Route de Fès) reach the outer Palmeraie edge (Dar Tounsi / Douar Fekhara / El Ouidane) in ~30–40 min, not deep resorts.', //,,,
        },
        durationMinutes: { min: 30, max: 45 }, //
        distanceKm: 9.0,
        comfort: 2,
        availability: 'daytime-only',
        operatorsOrApps: ['SGTUPM / Marrakech Hafila (formerly Alsa)'], //
        pickupPoint: 'Bab Doukkala Bus Hub', //
        dropoffPoint: 'Dar Tounsi / Douar Fekhara / Palmeraie Edge', //
      },
    ],
    categoryNotes: {
      stays: 'Useful transfer if moving from a Bab Doukkala riad to a Palmeraie resort pool; remember intercity buses left Bab Doukkala for Al Azzouzia in July 2026.', //
      eats: 'Palmeraie restaurants sit inside gated resorts—pre-arrange a return car before heading out for dinner.',
      'things-to-do': 'Quad-biking and camel-ride tours in Palmeraie normally include free pickup from Bab Doukkala.',
      shops: 'Pick up snacks or Medina crafts in Bab Doukkala before departing for Palmeraie.',
    },
  },

  // 93. Bab Doukkala <-> Semlalia
  {
    id: 'marrakech:bab-doukkala->semlalia',
    cityId: 'marrakech',
    fromNeighborhood: 'Bab Doukkala',
    toNeighborhood: 'Semlalia',
    bidirectional: true,
    summary:
      'Short ~2.8 km northwest hop from Bab Doukkala past Majorelle and Guéliz to the quiet residential and university district of Semlalia. A metered petit taxi takes 8–14 minutes (14–22 MAD day), while city buses run for 5 MAD.', //,
    estimatedDistanceKm: 2.8,
    options: [
      {
        id: 'babdoukkala-semlalia-petit-taxi',
        mode: 'petit-taxi',
        label: 'Beige Petit Taxi (Metered)',
        recommended: true,
        tag: 'Best Overall',
        price: {
          currency: 'MAD',
          min: 14,
          max: 22,
          unit: 'per-ride',
          meterExpected: true,
          priceNote:
            'Metered daytime fare is ~14–20 MAD. Hail a moving cab 100m outside Bab Doukkala rank; in Semlalia, moving cabs along Avenue Prince Moulay Abdellah use meters reliably.',
          nightSurchargeNote: '+50% legal surcharge after 20:00 (21–33 MAD metered).', //
        },
        durationMinutes: { min: 8, max: 14 },
        distanceKm: 3.0,
        comfort: 3,
        availability: 'always',
        info: 'Direct ride northwest via Avenue Yacoub El Marini or Guéliz straight to Faculté des Sciences Semlalia / Place Semlalia.', //
        pickupPoint: 'Bab Doukkala Exterior Road (100m from rank) or Place Semlalia',
        dropoffPoint: 'Faculté des Sciences Semlalia / Place Semlalia or Bab Doukkala Gate',
        guideSteps: [
          {
            stepNumber: 1,
            title: 'Name "Place Semlalia" or "Faculté des Sciences"',
            description:
              'Tell the driver "Place Semlalia" or "Faculté des Sciences, compteur s\'il vous plaît" for the most direct route past Majorelle.',
            landmarkOrStop: 'Faculté des Sciences Semlalia',
          },
        ],
      },
      {
        id: 'babdoukkala-semlalia-ride-app',
        mode: 'ride-app',
        label: 'Uber / InDrive / Roby',
        tag: 'No Haggling',
        price: {
          currency: 'MAD',
          min: 22,
          max: 36,
          unit: 'per-ride',
          meterExpected: false,
          priceNote: 'Smooth pickups along Semlalia\'s quiet residential streets; step 100m clear of Bab Doukkala rank when ordering.',
        },
        durationMinutes: { min: 8, max: 15 },
        distanceKm: 3.0,
        comfort: 4,
        availability: 'frequent',
        operatorsOrApps: ['Uber', 'InDrive', 'Roby'], //
        pickupPoint: '100m outside Bab Doukkala rank or Semlalia address',
        dropoffPoint: 'Semlalia Apartment / Place Semlalia or Bab Doukkala',
      },
      {
        id: 'babdoukkala-semlalia-bus',
        mode: 'city-bus',
        label: 'Marrakech Hafila City Bus (Lines 11, 12, 18)',
        tag: 'Cheapest',
        price: {
          currency: 'MAD',
          fixed: 5,
          unit: 'per-person',
          priceNote: '5 MAD cash to driver; frequent buses from Bab Doukkala pass along the Guéliz / Semlalia / Avenue Abdelkrim El Khattabi edge.', //
        },
        durationMinutes: { min: 15, max: 25 },
        distanceKm: 3.2,
        comfort: 2,
        availability: 'daytime-only',
        operatorsOrApps: ['SGTUPM / Marrakech Hafila (formerly Alsa)'], //
        pickupPoint: 'Bab Doukkala Bus Hub', //
        dropoffPoint: 'Semlalia / Avenue Abdelkrim El Khattabi Stops',
      },
      {
        id: 'babdoukkala-semlalia-walk',
        mode: 'walk',
        label: 'Walk via Avenue Yacoub El Marini & Majorelle',
        price: {
          currency: 'MAD',
          fixed: 0,
          unit: 'per-person',
        },
        durationMinutes: { min: 32, max: 40 },
        distanceKm: 2.8,
        comfort: 3,
        availability: 'always',
        info: 'Flat sidewalk walk north past Jardin Majorelle into Semlalia; comfortable in mornings and cooler months.', //
        pickupPoint: 'Bab Doukkala Gate',
        dropoffPoint: 'Place Semlalia',
      },
    ],
    categoryNotes: {
      stays: 'Practical pairing between historic Bab Doukkala riads and calm, modern Semlalia apartment rentals.',
      eats: 'Affordable student cafés and neighborhood bakeries in Semlalia just a 10-minute ride from Bab Doukkala.',
      'things-to-do': 'Passes right alongside Jardin Majorelle on the way north.', //
      shops: 'Local groceries and pharmacies in Semlalia, plus Bab Doukkala markets at the gate.', //
    },
  },
];

// C) Include if researching City-to-City Routes
export const RESEARCHED_CITY_TO_CITY_ROUTES: CityToCityRoute[] = [];
```restore

import type {
  CityTransportProfile,
  NeighborhoodZoneGroup,
  NeighborhoodRoute,
  CityToCityRoute,
} from '../schema';

// A) Include if researching a City Profile
export const RESEARCHED_CITY_PROFILE: Record<string, CityTransportProfile> = {};

// B) Include if researching Neighborhood Zones & Intra-City Routes
export const RESEARCHED_NEIGHBORHOOD_ZONES: NeighborhoodZoneGroup[] = [];

export const RESEARCHED_NEIGHBORHOOD_ROUTES: NeighborhoodRoute[] = [
  // 94. Bab Doukkala <-> Victor Hugo
  {
    id: 'marrakech:bab-doukkala->victor-hugo',
    cityId: 'marrakech',
    fromNeighborhood: 'Bab Doukkala',
    toNeighborhood: 'Victor Hugo',
    bidirectional: true,
    summary:
      'Short ~2.5 km northwest ride across Guéliz to the Victor Hugo quarter (Lycée Victor Hugo / Institut Français). A metered petit taxi takes 6–12 minutes (12–20 MAD day), while direct City Buses 16 and 23 from Bab Doukkala Cimetière run for 5 MAD.', //,,
    estimatedDistanceKm: 2.5,
    options: [
      {
        id: 'babdoukkala-victorhugo-petit-taxi',
        mode: 'petit-taxi',
        label: 'Beige Petit Taxi (Metered)',
        recommended: true,
        tag: 'Best Overall',
        price: {
          currency: 'MAD',
          min: 12,
          max: 20,
          unit: 'per-ride',
          meterExpected: true,
          priceNote:
            'Metered daytime fare is ~12–18 MAD. Walk 100m outside the Bab Doukkala taxi rank before hailing so the driver uses the compteur instead of asking 30–40 MAD flat.',
          nightSurchargeNote: '+50% legal surcharge after 20:00 (18–30 MAD metered).',
        },
        durationMinutes: { min: 6, max: 12 },
        distanceKm: 2.6,
        comfort: 3,
        availability: 'always',
        info: 'Direct ride northwest via Carré Eden and Place Abdelmoumen onto Avenue de la 4ème DMM / Route de Targa.', //
        pickupPoint: 'Bab Doukkala Perimeter Road (100m from rank) or Avenue de la 4ème DMM',
        dropoffPoint: 'Lycée Victor Hugo / Institut Français or Bab Doukkala Gate', //
        guideSteps: [
          {
            stepNumber: 1,
            title: 'Reference Lycée Victor Hugo or Institut Français',
            description:
              'Ask for "Lycée Victor Hugo" or "Institut Français, compteur s\'il vous plaît"—both landmarks sit at the heart of the quarter.', //
            landmarkOrStop: 'Lycée Victor Hugo / Place d\'Armes', //
          },
        ],
      },
      {
        id: 'babdoukkala-victorhugo-bus',
        mode: 'city-bus',
        label: 'Marrakech Hafila City Bus (Direct Lines 16 & 23)',
        tag: 'Cheapest',
        price: {
          currency: 'MAD',
          fixed: 5,
          unit: 'per-person',
          priceNote:
            '5 MAD cash to driver. Both Line 16 and Line 23 run directly from Bab Doukkala through Carré Eden and Place Abdelmoumen to Place d\'Armes and Lycée Victor Hugo.', //,,
        },
        durationMinutes: { min: 12, max: 20 },
        distanceKm: 2.7,
        comfort: 2,
        availability: 'daytime-only',
        operatorsOrApps: ['SGTUPM / Marrakech Hafila (formerly Alsa)'], //
        pickupPoint: 'Bab Doukkala / Bab Doukkala Cimetière', //,
        dropoffPoint: 'Place d\'Armes / Lycée Victor Hugo', //,
      },
      {
        id: 'babdoukkala-victorhugo-ride-app',
        mode: 'ride-app',
        label: 'Uber / InDrive / Roby',
        tag: 'No Haggling',
        price: {
          currency: 'MAD',
          min: 20,
          max: 34,
          unit: 'per-ride',
          meterExpected: false,
          priceNote: 'Smooth pickups along Victor Hugo residential blocks; avoid Bab Doukkala taxi rank perimeter when booking InDrive.',
        },
        durationMinutes: { min: 7, max: 13 },
        distanceKm: 2.6,
        comfort: 4,
        availability: 'frequent',
        operatorsOrApps: ['Uber', 'InDrive', 'Roby'],
        pickupPoint: '100m outside Bab Doukkala rank or Victor Hugo residence',
        dropoffPoint: 'Résidence Victor Hugo / Lycée Victor Hugo or Bab Doukkala',
      },
      {
        id: 'babdoukkala-victorhugo-walk',
        mode: 'walk',
        label: 'Walk Through Guéliz',
        price: {
          currency: 'MAD',
          fixed: 0,
          unit: 'per-person',
        },
        durationMinutes: { min: 28, max: 36 },
        distanceKm: 2.5,
        comfort: 3,
        availability: 'always',
        info: 'Flat sidewalk walk up Rue de la Liberté / Carré Eden and northwest along Avenue de la 4ème DMM.', //
        pickupPoint: 'Bab Doukkala Gate',
        dropoffPoint: 'Quartier Victor Hugo',
      },
    ],
    categoryNotes: {
      stays: 'Easy 10-minute hop connecting Bab Doukkala riads with modern apartments and residences around Victor Hugo.',
      eats: 'French bakeries, cafés, and neighborhood bistros near Institut Français just a quick bus or cab ride from Bab Doukkala.',
      'things-to-do': 'Direct bus/taxi link to Institut Français cinema and cultural events.',
      shops: 'Pharmacies, bookstores, and Guéliz supermarkets sit directly along the route.',
    },
  },

  // 95. Bab Doukkala <-> Targa
  {
    id: 'marrakech:bab-doukkala->targa',
    cityId: 'marrakech',
    fromNeighborhood: 'Bab Doukkala',
    toNeighborhood: 'Targa',
    bidirectional: true,
    summary:
      'Runs ~6.1 km northwest from Bab Doukkala through Guéliz and Victor Hugo out to the leafy western suburb of Targa. Metered petit taxis take 13–22 minutes (28–45 MAD day), while direct City Buses 3, 10, 16, and 23 from Bab Doukkala cost 5 MAD.', //,,,
    estimatedDistanceKm: 6.1,
    options: [
      {
        id: 'babdoukkala-targa-petit-taxi',
        mode: 'petit-taxi',
        label: 'Beige Petit Taxi (Metered)',
        recommended: true,
        tag: 'Best Overall',
        price: {
          currency: 'MAD',
          min: 28,
          max: 45,
          unit: 'per-ride',
          meterExpected: true,
          priceNote:
            'Metered daytime fare runs 28–42 MAD to Carrefour Targa / Domaine Targa. Returning from quiet villa side streets inside Targa, walk out to Route de Targa or use Uber/InDrive.', //
          nightSurchargeNote: '+50% legal surcharge after 20:00 (42–68 MAD metered).',
        },
        durationMinutes: { min: 13, max: 22 },
        distanceKm: 6.4,
        comfort: 3,
        availability: 'always',
        info: 'Direct northwest route past Guéliz and Lycée Victor Hugo straight down Route de Targa.', //
        pickupPoint: 'Bab Doukkala Exterior Road (100m from rank) or Route de Targa',
        dropoffPoint: 'Carrefour Targa / Domaine Targa or Bab Doukkala Gate', //
        guideSteps: [
          {
            stepNumber: 1,
            title: 'Give Carrefour Targa or Your Residence Complex',
            description:
              'Say "Route de Targa / Carrefour Targa, compteur s\'il vous plaît" and use Maps to point out your gated villa entrance.', //
            landmarkOrStop: 'Carrefour Targa / Route de Targa',
          },
        ],
      },
      {
        id: 'babdoukkala-targa-bus',
        mode: 'city-bus',
        label: 'Marrakech Hafila City Bus (Direct Lines 3, 10, 16, 23)',
        tag: 'Cheapest',
        price: {
          currency: 'MAD',
          fixed: 5,
          unit: 'per-person',
          priceNote:
            '5 MAD cash to driver. Line 23 (Bab Doukkala Cimetière – Souihla) stops directly along Route de Targa (Carrefour, CNSS, Domaine Targa, Riad Sirocco); Line 16 stops at Entrée Targa, and Lines 3 and 10 also serve Bab Doukkala.', //,,,
        },
        durationMinutes: { min: 24, max: 40 },
        distanceKm: 6.6,
        comfort: 2,
        availability: 'daytime-only',
        operatorsOrApps: ['SGTUPM / Marrakech Hafila (formerly Alsa)'], //
        pickupPoint: 'Bab Doukkala / Bab Doukkala Cimetière', //
        dropoffPoint: 'Carrefour Targa / Domaine Targa / Targa Entrance', //,
      },
      {
        id: 'babdoukkala-targa-ride-app',
        mode: 'ride-app',
        label: 'Uber / InDrive / Roby',
        tag: 'Best Returning',
        price: {
          currency: 'MAD',
          min: 38,
          max: 65,
          unit: 'per-ride',
          meterExpected: false,
          priceNote: 'Essential when returning to Bab Doukkala from quiet Targa villa cul-de-sacs where empty taxis rarely pass.',
        },
        durationMinutes: { min: 14, max: 24 },
        distanceKm: 6.4,
        comfort: 4,
        availability: 'frequent',
        operatorsOrApps: ['Uber', 'InDrive', 'Roby'],
        pickupPoint: '100m outside Bab Doukkala rank or Targa Villa Gate',
        dropoffPoint: 'Targa Residence Gate or Bab Doukkala',
      },
      {
        id: 'babdoukkala-targa-grand-taxi',
        mode: 'grand-taxi',
        label: 'Grand Taxi (For Groups of 4–6)',
        price: {
          currency: 'MAD',
          min: 55,
          max: 95,
          unit: 'per-car',
          meterExpected: false,
          priceNote: 'Full-car negotiated rate for larger families or groups with luggage exceeding petit-taxi capacity.',
        },
        durationMinutes: { min: 13, max: 22 },
        distanceKm: 6.4,
        comfort: 3,
        availability: 'frequent',
        pickupPoint: 'Bab Doukkala Perimeter',
        dropoffPoint: 'Targa Villa / Carrefour Targa',
      },
    ],
    categoryNotes: {
      stays: 'Straightforward link between Bab Doukkala Medina riads and spacious Targa villas or resorts.',
      eats: 'Casual cafés near Carrefour Targa; ride back into Guéliz or Bab Doukkala for wider evening dining.',
      'things-to-do': 'Targa sits beside the A3/A7 motorway interchange for day trips toward Essaouira or Agadir.', //
      shops: 'Carrefour Targa supermarket serves daily grocery needs along Line 23.', //
    },
  },

  // 96. Bab Doukkala <-> Sidi Youssef Ben Ali
  {
    id: 'marrakech:bab-doukkala->sidi-youssef-ben-ali',
    cityId: 'marrakech',
    fromNeighborhood: 'Bab Doukkala',
    toNeighborhood: 'Sidi Youssef Ben Ali',
    bidirectional: true,
    summary:
      'Crosses from Bab Doukkala in the northwest around the western and southern Medina walls to Sidi Youssef Ben Ali (SYBA, ~4.1 km to SYBA Market or ~7.0 km to MACAAL Museum in Al Maaden). Direct City Bus 6 links Bab Doukkala and Souk SYBA in ~26–28 minutes for 5 MAD, while metered petit taxis take 10–22 minutes.', //,,,
    estimatedDistanceKm: 4.1,
    options: [
      {
        id: 'babdoukkala-syba-petit-taxi',
        mode: 'petit-taxi',
        label: 'Beige Petit Taxi (Metered)',
        recommended: true,
        tag: 'Best Overall',
        price: {
          currency: 'MAD',
          min: 18,
          max: 44,
          unit: 'per-ride',
          meterExpected: true,
          priceNote:
            'Metered daytime fare is 18–28 MAD to northern SYBA (Bab Aghmat / Souk SYBA) and 28–44 MAD to MACAAL Museum in Al Maaden. Walk 100m away from Bab Doukkala rank before hailing.',
          nightSurchargeNote: '+50% legal surcharge after 20:00 (27–66 MAD metered).',
        },
        durationMinutes: { min: 10, max: 22 },
        distanceKm: 4.4,
        comfort: 3,
        availability: 'always',
        info: 'Loops south past Koutoubia, Sidi Mimoun, and Bab Rob to Bab Aghmat / SYBA or continues south to Al Maaden.', //
        pickupPoint: 'Bab Doukkala Exterior Road (100m from rank) or SYBA Market / MACAAL',
        dropoffPoint: 'Souk Sidi Youssef Ben Ali / MACAAL Museum or Bab Doukkala Gate', //
        guideSteps: [
          {
            stepNumber: 1,
            title: 'Distinguish Inner SYBA Market From MACAAL',
            description:
              'Tell the driver "Souk Sidi Youssef Ben Ali" or "Musée MACAAL Al Maaden, compteur s\'il vous plaît."', //
            landmarkOrStop: 'Souk SYBA / MACAAL Museum',
          },
        ],
      },
      {
        id: 'babdoukkala-syba-bus',
        mode: 'city-bus',
        label: 'Marrakech Hafila City Bus (Direct Line 6 or Line 9)',
        tag: 'Cheapest',
        price: {
          currency: 'MAD',
          fixed: 5,
          unit: 'per-person',
          priceNote:
            '5 MAD cash to driver. Line 6 (Bab Ghmat – Massira 3) runs directly between Bab Doukkala and Souk Sidi Youssef Ben Ali via Koutoubia and Sidi Mimoun in ~26–28 min; Line 9 also connects both neighborhoods.', //,,,
        },
        durationMinutes: { min: 25, max: 35 }, //,
        distanceKm: 4.8,
        comfort: 2,
        availability: 'daytime-only',
        operatorsOrApps: ['SGTUPM / Marrakech Hafila (formerly Alsa)'], //
        pickupPoint: 'Bab Doukkala Bus Stop', //
        dropoffPoint: 'Souk Sidi Youssef Ben Ali', //
      },
      {
        id: 'babdoukkala-syba-ride-app',
        mode: 'ride-app',
        label: 'Uber / InDrive / Roby',
        tag: 'Best for MACAAL Return',
        price: {
          currency: 'MAD',
          min: 26,
          max: 55,
          unit: 'per-ride',
          meterExpected: false,
          priceNote: '26–40 MAD to northern SYBA; 40–55 MAD to MACAAL / Al Maaden (especially handy returning from the museum).',
        },
        durationMinutes: { min: 11, max: 23 },
        distanceKm: 4.5,
        comfort: 4,
        availability: 'frequent',
        operatorsOrApps: ['Uber', 'InDrive', 'Roby'],
        pickupPoint: '100m outside Bab Doukkala rank or MACAAL Gate',
        dropoffPoint: 'SYBA / MACAAL Museum or Bab Doukkala',
      },
    ],
    categoryNotes: {
      stays: 'SYBA is a working-class residential district without tourist hotels; stay in Bab Doukkala and visit MACAAL by day.',
      eats: 'Cheap neighborhood grills in SYBA or the daytime garden café at MACAAL Museum.',
      'things-to-do': 'Direct taxi or Bus 6 + short hop link to MACAAL (Museum of African Contemporary Art Al Maaden, open Wed–Sun 10:00–18:00).',
      shops: 'Everyday neighborhood markets in SYBA.',
    },
  },

  // 97. Bab Doukkala <-> Bab Aylen
  {
    id: 'marrakech:bab-doukkala->bab-aylen',
    cityId: 'marrakech',
    fromNeighborhood: 'Bab Doukkala',
    toNeighborhood: 'Bab Aylen',
    bidirectional: true,
    summary:
      'Links the northwestern Medina gate (Bab Doukkala) with the quiet eastern gate (Bab Aylan / Bab Aylen, ~2.3 km across town). Direct City Bus 32 loops outside the northern walls for 5 MAD, metered petit taxis take 8–14 minutes (14–22 MAD day), and walking straight across the northern Medina takes 25–33 minutes.', //,,,
    estimatedDistanceKm: 2.3,
    options: [
      {
        id: 'babdoukkala-babaylen-petit-taxi',
        mode: 'petit-taxi',
        label: 'Beige Petit Taxi (Northern/Eastern Rampart Loop)',
        recommended: true,
        tag: 'Best Overall',
        price: {
          currency: 'MAD',
          min: 14,
          max: 22,
          unit: 'per-ride',
          meterExpected: true,
          priceNote:
            'Metered daytime fare looping past Bab El Khemis and Bab Debbagh is 14–22 MAD (avoid 35–45 MAD rank quotes at Bab Doukkala). Drops at Bab Aylan Gate or the inner road end of Triq Bab Aylan.', //
          nightSurchargeNote: '+50% legal surcharge after 20:00 (21–33 MAD metered).',
        },
        durationMinutes: { min: 8, max: 14 },
        distanceKm: 3.1,
        comfort: 3,
        availability: 'always',
        info: 'Drives around the northern walls past Bab El Khemis and Bab Debbagh straight to Bab Aylan Gate.',
        pickupPoint: 'Bab Doukkala Exterior Road (100m from rank) or Bab Aylan Gate', //
        dropoffPoint: 'Bab Aylan Gate / Triq Bab Aylan or Bab Doukkala Gate',
        guideSteps: [
          {
            stepNumber: 1,
            title: 'Request "Bab Aylan" or "Triq Bab Aylan"',
            description:
              'Ask for "Bab Aylan, compteur s\'il vous plaît" (or "Triq Bab Aylan" if heading to an eastern Medina riad near Ben Salah).',
            landmarkOrStop: 'Bab Aylan Gate',
          },
        ],
      },
      {
        id: 'babdoukkala-babaylen-bus',
        mode: 'city-bus',
        label: 'Marrakech Hafila City Bus (Direct Line 32 or Line 9)',
        tag: 'Cheapest',
        price: {
          currency: 'MAD',
          fixed: 5,
          unit: 'per-person',
          priceNote: '5 MAD cash to driver; Line 32 (Bab Doukkala – Dar Tounsi / Atacadao) and Line 9 pass both Bab Doukkala and Bab Aylan.', //,,
        },
        durationMinutes: { min: 15, max: 25 },
        distanceKm: 3.2,
        comfort: 2,
        availability: 'daytime-only',
        operatorsOrApps: ['SGTUPM / Marrakech Hafila (formerly Alsa)'], //
        pickupPoint: 'Bab Doukkala Bus Hub', //
        dropoffPoint: 'Bab Aylan Stop', //
      },
      {
        id: 'babdoukkala-babaylen-walk',
        mode: 'walk',
        label: 'Daytime Medina Walk via Dar El Bacha & Ben Youssef',
        price: {
          currency: 'MAD',
          fixed: 0,
          unit: 'per-person',
        },
        durationMinutes: { min: 25, max: 33 },
        distanceKm: 2.2,
        comfort: 3,
        availability: 'daytime-only',
        info: 'Direct east-west cultural walk through the northern Medina past Dar El Bacha, Ben Youssef Madrasa, and Ben Salah Mosque to Bab Aylan; take a cab after 21:30.', //
        pickupPoint: 'Bab Doukkala Gate',
        dropoffPoint: 'Bab Aylan Gate',
      },
      {
        id: 'babdoukkala-babaylen-ride-app',
        mode: 'ride-app',
        label: 'Uber / InDrive / Roby',
        tag: 'No Haggling',
        price: {
          currency: 'MAD',
          min: 22,
          max: 36,
          unit: 'per-ride',
          meterExpected: false,
          priceNote: 'Pin Bab Aylan Gate or Triq Bab Aylan; avoid ordering InDrive directly inside Bab Doukkala taxi rank.',
        },
        durationMinutes: { min: 9, max: 15 },
        distanceKm: 3.1,
        comfort: 4,
        availability: 'frequent',
        operatorsOrApps: ['Uber', 'InDrive', 'Roby'],
        pickupPoint: '100m outside Bab Doukkala rank or Bab Aylan Gate',
        dropoffPoint: 'Bab Aylan Gate or Bab Doukkala',
      },
    ],
    categoryNotes: {
      stays: 'Useful gate-to-gate riad connection; Bab Aylan is quieter and less touristy than Bab Doukkala.',
      eats: 'Bab Doukkala offers far more dinner options and cafés; take a quick taxi back to Bab Aylan at night.',
      'things-to-do': 'The daytime walking route links Bab Doukkala with Dar El Bacha, Ben Youssef, Qadi Ayyad Mausoleum, and the Bab Debbagh tanneries.', //
      shops: 'Crosses northern Medina souks and local residential crafts.',
    },
  },

  // 98. Bab Doukkala <-> Daoudiate
  {
    id: 'marrakech:bab-doukkala->daoudiate',
    cityId: 'marrakech',
    fromNeighborhood: 'Bab Doukkala',
    toNeighborhood: 'Daoudiate',
    bidirectional: true,
    summary:
      'Travels ~3.6 km northeast from Bab Doukkala past Majorelle/Guéliz or Bab El Khemis into the lively residential and student quarter of Daoudiate. A metered petit taxi takes 10–17 minutes (18–28 MAD day), while direct City Buses 4, 9, 17, 26, and 32 connect for 5 MAD.', //,,
    estimatedDistanceKm: 3.6,
    options: [
      {
        id: 'babdoukkala-daoudiate-petit-taxi',
        mode: 'petit-taxi',
        label: 'Beige Petit Taxi (Metered)',
        recommended: true,
        tag: 'Best Overall',
        price: {
          currency: 'MAD',
          min: 18,
          max: 28,
          unit: 'per-ride',
          meterExpected: true,
          priceNote:
            'Metered daytime fare is ~18–26 MAD. Walk 100m away from Bab Doukkala rank before hailing; drivers in Daoudiate run meters reliably.',
          nightSurchargeNote: '+50% legal surcharge after 20:00 (27–42 MAD metered).',
        },
        durationMinutes: { min: 10, max: 17 },
        distanceKm: 3.8,
        comfort: 3,
        availability: 'always',
        info: 'Drives northeast via Avenue Abdelkrim El Khattabi or Bab El Khemis onto Avenue Daoudiate.',
        pickupPoint: 'Bab Doukkala Exterior Road (100m from rank) or Avenue Daoudiate',
        dropoffPoint: 'Wilaya / Municipal Swimming Pool / Takadoum / ENCG or Bab Doukkala', //
        guideSteps: [
          {
            stepNumber: 1,
            title: 'Specify Your Daoudiate Landmark or Unit',
            description:
              'Tell the driver "Daoudiate Wilaya," "Piscine Municipale," or "Takadoum, compteur s\'il vous plaît."', //
            landmarkOrStop: 'Takadoum / Municipal Swimming Pool / Wilaya', //
          },
        ],
      },
      {
        id: 'babdoukkala-daoudiate-bus',
        mode: 'city-bus',
        label: 'Marrakech Hafila City Bus (Lines 4, 9, 17, 26, 32)',
        tag: 'Cheapest',
        price: {
          currency: 'MAD',
          fixed: 5,
          unit: 'per-person',
          priceNote:
            '5 MAD cash to driver; Lines 4, 9, 17, 26, and 32 connect Bab Doukkala with Daoudiate stops (Takadoum / Municipal Pool / Wilaya). Night line 3N was withdrawn in late 2025.', //,,
        },
        durationMinutes: { min: 16, max: 28 },
        distanceKm: 4.0,
        comfort: 2,
        availability: 'daytime-only',
        operatorsOrApps: ['SGTUPM / Marrakech Hafila (formerly Alsa)'], //
        pickupPoint: 'Bab Doukkala Bus Hub', //
        dropoffPoint: 'Takadoum / Municipal Swimming Pool / Wilaya', //
      },
      {
        id: 'babdoukkala-daoudiate-ride-app',
        mode: 'ride-app',
        label: 'Uber / InDrive / Roby',
        tag: 'No Haggling',
        price: {
          currency: 'MAD',
          min: 25,
          max: 42,
          unit: 'per-ride',
          meterExpected: false,
          priceNote: 'Smooth pickups inside Daoudiate residential blocks without meter negotiation.',
        },
        durationMinutes: { min: 10, max: 18 },
        distanceKm: 3.8,
        comfort: 4,
        availability: 'frequent',
        operatorsOrApps: ['Uber', 'InDrive', 'Roby'],
        pickupPoint: '100m outside Bab Doukkala rank or Daoudiate unit street',
        dropoffPoint: 'Daoudiate Address or Bab Doukkala',
      },
    ],
    categoryNotes: {
      stays: 'Practical link if staying in an affordable Daoudiate apartment and visiting the Medina via Bab Doukkala.',
      eats: 'Busy local cafés, bakeries, and student grills along Avenue Daoudiate.',
      'things-to-do': 'Passes near the Bab El Khemis flea market (Thursdays/Sundays) on the northern Medina edge.',
      shops: 'Neighborhood supermarkets and everyday retail rather than tourist markets.',
    },
  },

  // 99. Bab Doukkala <-> Mabrouka
  {
    id: 'marrakech:bab-doukkala->mabrouka',
    cityId: 'marrakech',
    fromNeighborhood: 'Bab Doukkala',
    toNeighborhood: 'Mabrouka',
    bidirectional: true,
    summary:
      'Travels ~4.1 km northwest from Bab Doukkala past Majorelle and Guéliz onto Route de Safi to Hay Mabrouka. A metered petit taxi takes 11–18 minutes (20–32 MAD day), while direct City Buses 15 and 16 from Bab Doukkala run to Sidi Ghanem / Mabrouka edge for 5 MAD.', //,,
    estimatedDistanceKm: 4.1,
    options: [
      {
        id: 'babdoukkala-mabrouka-petit-taxi',
        mode: 'petit-taxi',
        label: 'Beige Petit Taxi (Metered)',
        recommended: true,
        tag: 'Best Overall',
        price: {
          currency: 'MAD',
          min: 20,
          max: 32,
          unit: 'per-ride',
          meterExpected: true,
          priceNote:
            'Metered daytime fare is ~20–30 MAD. Say "Hay Mabrouka, Route de Safi" (near Sidi Ghanem) and hail a moving cab 100m outside Bab Doukkala rank.',
          nightSurchargeNote: '+50% legal surcharge after 20:00 (30–48 MAD metered).',
        },
        durationMinutes: { min: 11, max: 18 },
        distanceKm: 4.3,
        comfort: 3,
        availability: 'always',
        info: 'Direct ride northwest via Avenue Yacoub El Marini / Guéliz and Route de Safi into Quartier Mabrouka.',
        pickupPoint: 'Bab Doukkala Exterior Road (100m from rank) or Route de Safi',
        dropoffPoint: 'Quartier Mabrouka / Route de Safi or Bab Doukkala Gate',
        guideSteps: [
          {
            stepNumber: 1,
            title: 'Reference Route de Safi & Attijari Sidi Ghanem',
            description:
              'Tell the driver "Hay Mabrouka, Route de Safi, près d\'Attijari Sidi Ghanem, compteur s\'il vous plaît" and guide the final residential turn with Maps.',
            landmarkOrStop: 'Attijari Sidi Ghanem / Route de Safi',
          },
        ],
      },
      {
        id: 'babdoukkala-mabrouka-ride-app',
        mode: 'ride-app',
        label: 'Uber / InDrive / Roby',
        tag: 'Best for Door-to-Door',
        price: {
          currency: 'MAD',
          min: 26,
          max: 44,
          unit: 'per-ride',
          meterExpected: false,
          priceNote: 'Convenient for exact apartment pins in quiet Mabrouka side streets, especially at night.',
        },
        durationMinutes: { min: 11, max: 19 },
        distanceKm: 4.3,
        comfort: 4,
        availability: 'frequent',
        operatorsOrApps: ['Uber', 'InDrive', 'Roby'],
        pickupPoint: '100m outside Bab Doukkala rank or Mabrouka residence gate',
        dropoffPoint: 'Mabrouka Apartment Pin or Bab Doukkala',
      },
      {
        id: 'babdoukkala-mabrouka-bus',
        mode: 'city-bus',
        label: 'Marrakech Hafila City Bus (Direct Lines 15 & 16)',
        tag: 'Cheapest',
        price: {
          currency: 'MAD',
          fixed: 5,
          unit: 'per-person',
          priceNote:
            '5 MAD cash to driver; both Line 15 (Jemaa el-Fna – Sidi Ghanem) and Line 16 (Arset El Bilk – Azzouzia) pass Bab Doukkala and stop at Sidi Ghanem / Route de Safi (~10 min walk to central Mabrouka).', //,,
        },
        durationMinutes: { min: 22, max: 34 },
        distanceKm: 4.5,
        comfort: 2,
        availability: 'daytime-only',
        operatorsOrApps: ['SGTUPM / Marrakech Hafila (formerly Alsa)'], //
        pickupPoint: 'Bab Doukkala Bus Hub', //
        dropoffPoint: 'Sidi Ghanem / Route de Safi (10 min walk to Mabrouka)', //
      },
    ],
    categoryNotes: {
      stays: 'Easy ~15-minute hop between historic Bab Doukkala riads and calm modern apartments in Mabrouka.',
      eats: 'Neighborhood cafés and casual restaurants around Mabrouka and Route de Safi.',
      'things-to-do': 'Passes near Jardin Majorelle en route and sits minutes from Palooza Land and Sidi Ghanem design studios.',
      shops: 'Quick access to Sidi Ghanem artisan showrooms and local groceries.',
    },
  },

  // 100. Bab Doukkala <-> Massira (1-3)
  {
    id: 'marrakech:bab-doukkala->massira-1-3',
    cityId: 'marrakech',
    fromNeighborhood: 'Bab Doukkala',
    toNeighborhood: 'Massira (1-3)',
    bidirectional: true,
    summary:
      'Direct western corridor (~5.8 km) linking Bab Doukkala with Al Massira 1, 2, and 3. Frequent BRT 1 buses (every 6–12 min, 06:00–22:00) plus Lines 5, 6, 9, 10, and 13 run straight from Bab Doukkala for 5 MAD, while metered petit taxis take 13–22 minutes (24–40 MAD day).', //,,,,
    estimatedDistanceKm: 5.8,
    options: [
      {
        id: 'babdoukkala-massira-petit-taxi',
        mode: 'petit-taxi',
        label: 'Beige Petit Taxi (Metered)',
        recommended: true,
        tag: 'Best Overall',
        price: {
          currency: 'MAD',
          min: 24,
          max: 40,
          unit: 'per-ride',
          meterExpected: true,
          priceNote:
            'Metered daytime fare is ~24–32 MAD to Massira 1 and ~32–40 MAD to Massira 3. Specify "Massira 1," "Massira 2," or "Massira 3" upfront and hail 100m outside Bab Doukkala rank.', //
          nightSurchargeNote: '+50% legal surcharge after 20:00 (36–60 MAD metered).',
        },
        durationMinutes: { min: 13, max: 22 },
        distanceKm: 6.2,
        comfort: 3,
        availability: 'always',
        info: 'Fast ride west via Guéliz / ONCF Station / Avenue Guemassa into Massira 1, 2, or 3.',
        pickupPoint: 'Bab Doukkala Exterior Road (100m from rank) or Massira 1–3 Boulevards',
        dropoffPoint: 'Banque Populaire Massira 1 / Massira 2 / Terminus Massira 3', //,
        guideSteps: [
          {
            stepNumber: 1,
            title: 'State Massira 1, 2, or 3 Clearly',
            description:
              'For the lively evening street-food square and night market, ask for "Massira 1, Banque Populaire, compteur s\'il vous plaît."', //
            landmarkOrStop: 'Banque Populaire Massira 1 / Massira 3', //
          },
        ],
      },
      {
        id: 'babdoukkala-massira-bus',
        mode: 'city-bus',
        label: 'Marrakech BRT 1 & City Buses (Lines 5, 6, 9, 10, 13)',
        tag: 'Cheapest & Frequent',
        price: {
          currency: 'MAD',
          fixed: 5,
          unit: 'per-person',
          priceNote:
            '5 MAD cash to driver. BRT 1 departs Bab Doukkala every 6–12 min (06:00–22:00) via Guéliz and ONCF Station to Massira Marjane; Lines 5, 6, 9, 10, and 13 also link Bab Doukkala directly with Massira 1–3.', //,,,,
        },
        durationMinutes: { min: 22, max: 35 },
        distanceKm: 6.4,
        comfort: 3,
        availability: 'daytime-only',
        operatorsOrApps: ['SGTUPM / Marrakech Hafila / City Bus Motajadida (BRT 1)'], //,,
        pickupPoint: 'Bab Doukkala BRT / Bus Hub', //
        dropoffPoint: 'Massira - Marjane (BRT 1) or Banque Populaire Massira 1 / Massira 3', //,
      },
      {
        id: 'babdoukkala-massira-ride-app',
        mode: 'ride-app',
        label: 'Uber / InDrive / Roby',
        tag: 'Best Evening Return',
        price: {
          currency: 'MAD',
          min: 32,
          max: 55,
          unit: 'per-ride',
          meterExpected: false,
          priceNote: 'Handy when leaving Massira 1\'s crowded night market after BRT 1 stops at 22:00.', //
        },
        durationMinutes: { min: 14, max: 23 },
        distanceKm: 6.2,
        comfort: 4,
        availability: 'frequent',
        operatorsOrApps: ['Uber', 'InDrive', 'Roby'],
        pickupPoint: '100m outside Bab Doukkala rank or Massira 1–3 side street',
        dropoffPoint: 'Massira 1 Market / Massira 2–3 or Bab Doukkala',
      },
      {
        id: 'babdoukkala-massira-grand-taxi',
        mode: 'grand-taxi',
        label: 'Urban Grand Taxi (Bab Doukkala – Al Azzouzia Corridor)',
        price: {
          currency: 'MAD',
          min: 50,
          max: 85,
          unit: 'per-car',
          meterExpected: false,
          priceNote:
            'Full-car negotiated rate (50–85 MAD) for groups of 4–6, or ~8 MAD per seat on shared urban shuttles linking Bab Doukkala past Massira toward the Al Azzouzia intercity bus terminal.', //
        },
        durationMinutes: { min: 13, max: 22 },
        distanceKm: 6.4,
        comfort: 3,
        availability: 'frequent',
        pickupPoint: 'Bab Doukkala Perimeter',
        dropoffPoint: 'Massira 1–3 / Al Azzouzia Corridor', //
      },
    ],
    categoryNotes: {
      stays: 'Local apartment district; stay near Bab Doukkala for sightseeing and hop out on BRT 1 or Line 6.', //
      eats: 'Massira 1 square transforms nightly into a bustling, inexpensive Moroccan street-food and family hangout.',
      'things-to-do': 'Passes ONCF Train Station via BRT 1 and sits just short of the Al Azzouzia intercity coach station.', //,
      shops: 'Massira 1 night market and Marjane Route d\'Essaouira (BRT 1 terminus) offer local-price goods and groceries.', //
    },
  },
];

// C) Include if researching City-to-City Routes
export const RESEARCHED_CITY_TO_CITY_ROUTES: CityToCityRoute[] = [];



import type {
  CityTransportProfile,
  NeighborhoodZoneGroup,
  NeighborhoodRoute,
  CityToCityRoute,
} from '../schema';

// A) Include if researching a City Profile
export const RESEARCHED_CITY_PROFILE: Record<string, CityTransportProfile> = {};

// B) Include if researching Neighborhood Zones & Intra-City Routes
export const RESEARCHED_NEIGHBORHOOD_ZONES: NeighborhoodZoneGroup[] = [];

export const RESEARCHED_NEIGHBORHOOD_ROUTES: NeighborhoodRoute[] = [
  // 101. Bab Doukkala <-> Hay Hassani
  {
    id: 'marrakech:bab-doukkala->hay-hassani',
    cityId: 'marrakech',
    fromNeighborhood: 'Bab Doukkala',
    toNeighborhood: 'Hay Hassani',
    bidirectional: true,
    summary:
      'Direct western link (~4.5 km) from Bab Doukkala past Guéliz and the ONCF Train Station to Marrakech\'s Hay Hassani neighborhood. Multiple direct city buses (Lines 6, 22, 27, 43, plus 5, 10, 13) run between both areas for 5 MAD, while metered petit taxis take 10–18 minutes (20–32 MAD day).', //,,,,
    estimatedDistanceKm: 4.5,
    options: [
      {
        id: 'babdoukkala-hayhassani-petit-taxi',
        mode: 'petit-taxi',
        label: 'Beige Petit Taxi (Metered)',
        recommended: true,
        tag: 'Best Overall',
        price: {
          currency: 'MAD',
          min: 20,
          max: 32,
          unit: 'per-ride',
          meterExpected: true,
          priceNote:
            'Metered daytime fare runs 20–30 MAD. Walk 100m outside Bab Doukkala rank before hailing to avoid rank flat-fare quotes; specify "Hay Hassani, Pharmacie Hay Hassani" or "Complexe Culturel."', //,
          nightSurchargeNote: '+50% legal surcharge after 20:00 (30–48 MAD metered).',
        },
        durationMinutes: { min: 10, max: 18 },
        distanceKm: 4.7,
        comfort: 3,
        availability: 'always',
        info: 'Drives west past Grande Poste, ONCF Train Station, and Avenue d\'Essaouira into Hay Hassani.', //,
        pickupPoint: 'Bab Doukkala Exterior Road (100m from rank) or Pharmacie Hay Hassani', //
        dropoffPoint: 'Pharmacie Hay Hassani / Complexe Culturel or Bab Doukkala Gate', //,
        guideSteps: [
          {
            stepNumber: 1,
            title: 'Use Pharmacie Hay Hassani or Complexe Culturel as Landmark',
            description:
              'Ask for "Hay Hassani, Pharmacie Hay Hassani" or "Complexe Culturel Hay Hassani, compteur s\'il vous plaît" so the driver heads west toward Massira 1.', //,
            landmarkOrStop: 'Pharmacie Hay Hassani / Complexe Culturel', //,
          },
        ],
      },
      {
        id: 'babdoukkala-hayhassani-bus',
        mode: 'city-bus',
        label: 'Marrakech Hafila City Bus (Direct Lines 6, 22, 27, 43)',
        tag: 'Cheapest',
        price: {
          currency: 'MAD',
          fixed: 5,
          unit: 'per-person',
          priceNote:
            '5 MAD cash to driver; Lines 6, 22, 27, and 43 run directly from Bab Doukkala Cimetière past Grande Poste and Gare ONCF to Pharmacie Hay Hassani and Complexe Culturel.', //,,,,
        },
        durationMinutes: { min: 20, max: 34 },
        distanceKm: 5.0,
        comfort: 2,
        availability: 'daytime-only',
        operatorsOrApps: ['SGTUPM / Marrakech Hafila (formerly Alsa)'],
        pickupPoint: 'Bab Doukkala / Bab Doukkala Cimetière', //,
        dropoffPoint: 'Pharmacie Hay Hassani / Complexe Culturel', //,
      },
      {
        id: 'babdoukkala-hayhassani-ride-app',
        mode: 'ride-app',
        label: 'Uber / InDrive / Roby',
        tag: 'No Haggling',
        price: {
          currency: 'MAD',
          min: 28,
          max: 45,
          unit: 'per-ride',
          meterExpected: false,
          priceNote: 'Smooth pickups along Hay Hassani residential streets; step 100m clear of Bab Doukkala rank before requesting InDrive.',
        },
        durationMinutes: { min: 11, max: 19 },
        distanceKm: 4.7,
        comfort: 4,
        availability: 'frequent',
        operatorsOrApps: ['Uber', 'InDrive', 'Roby'],
        pickupPoint: '100m outside Bab Doukkala rank or Hay Hassani pin',
        dropoffPoint: 'Hay Hassani Address or Bab Doukkala',
      },
    ],
    categoryNotes: {
      stays: 'Easy 15-minute link from local Hay Hassani apartment stays straight to Bab Doukkala and the northern Medina.',
      eats: 'Everyday neighborhood bakeries, cafés, and rotisseries in Hay Hassani at non-tourist prices.',
      'things-to-do': 'Residential quarter around the Hay Hassani Cultural Complex; ride into Bab Doukkala for Medina sightseeing.', //
      shops: 'Local produce stalls and everyday shops shared with neighboring Massira 1.',
    },
  },

  // 102. Bab Doukkala <-> M'hamid
  {
    id: 'marrakech:bab-doukkala->m-hamid',
    cityId: 'marrakech',
    fromNeighborhood: 'Bab Doukkala',
    toNeighborhood: 'M\'hamid',
    bidirectional: true,
    summary:
      'Runs ~5.5 km southwest from Bab Doukkala past Hivernage, Menara Gardens, and Marrakech Menara Airport to M\'hamid. Direct City Buses 11, 12, and 18 take ~30 minutes for 5 MAD, while a metered petit taxi takes 12–21 minutes (24–38 MAD day).', //,,,,
    estimatedDistanceKm: 5.5,
    options: [
      {
        id: 'babdoukkala-mhamid-petit-taxi',
        mode: 'petit-taxi',
        label: 'Beige Petit Taxi (Metered)',
        recommended: true,
        tag: 'Best Overall',
        price: {
          currency: 'MAD',
          min: 24,
          max: 38,
          unit: 'per-ride',
          meterExpected: true,
          priceNote:
            'Metered daytime fare is ~24–32 MAD to Ancien M\'hamid and ~32–38 MAD to M\'hamid 9. Watch out near the airport boundary: do not accept 70–150 MAD airport flat quotes—hail a moving cab on Avenue Guemassa.', //
          nightSurchargeNote: '+50% legal surcharge after 20:00 (36–57 MAD metered).',
        },
        durationMinutes: { min: 12, max: 21 },
        distanceKm: 5.9,
        comfort: 3,
        availability: 'always',
        info: 'Travels south past Hôtel de Ville, Menara Mall, Menara Gardens, and Avenue Guemassa into M\'hamid.', //
        pickupPoint: 'Bab Doukkala Exterior Road (100m from rank) or Avenue Guemassa (M\'hamid)', //
        dropoffPoint: 'Ancien M\'hamid / M\'hamid Market / M\'hamid 9 or Bab Doukkala Gate', //,
        guideSteps: [
          {
            stepNumber: 1,
            title: 'State Your Exact Section of M\'hamid',
            description:
              'Tell the driver "Ancien M\'hamid," "Marché M\'hamid," or "M\'hamid 9, compteur s\'il vous plaît"—avoid confusing it with the Saharan village of M\'Hamid El Ghizlane.', //,
            landmarkOrStop: 'Ancien M\'hamid / Mosquée M\'hamid 9', //
          },
        ],
        advices: [
          {
            id: 'bdmh-airport-boundary',
            type: 'warning',
            title: 'Don\'t Pay Airport Fixed Fares From M\'hamid',
            message:
              'Taxis lingering near the Menara Airport perimeter often quote inflated airport rates (70–150 MAD). Walk onto Avenue Guemassa / Ancien M\'hamid and insist on the meter.', //
          },
        ],
      },
      {
        id: 'babdoukkala-mhamid-bus',
        mode: 'city-bus',
        label: 'Marrakech Hafila City Bus (Direct Lines 11, 12, 18)',
        tag: 'Cheapest',
        price: {
          currency: 'MAD',
          fixed: 5,
          unit: 'per-person',
          priceNote:
            '5 MAD cash to driver; Lines 11, 12, and 18 run directly from Bab Doukkala to Ancien M\'hamid and Mosquée M\'hamid 9 in ~30 min. Avoid Airport Line 19 (30 MAD) unless going to the terminal.', //,,,,
        },
        durationMinutes: { min: 28, max: 40 }, //,
        distanceKm: 6.2,
        comfort: 2,
        availability: 'daytime-only',
        operatorsOrApps: ['SGTUPM / Marrakech Hafila (formerly Alsa)'],
        pickupPoint: 'Bab Doukkala Bus Hub', //
        dropoffPoint: 'Ancien M\'hamid / Mosquée M\'hamid 9', //,
      },
      {
        id: 'babdoukkala-mhamid-ride-app',
        mode: 'ride-app',
        label: 'Uber / InDrive / Roby',
        tag: 'Early Flights',
        price: {
          currency: 'MAD',
          min: 32,
          max: 52,
          unit: 'per-ride',
          meterExpected: false,
          priceNote:
            'Convenient for early flights or late returns when buses aren\'t running; keep clear of Bab Doukkala taxi rank and the Menara Airport arrival forecourt when requesting InDrive.',
        },
        durationMinutes: { min: 13, max: 22 },
        distanceKm: 5.9,
        comfort: 4,
        availability: 'frequent',
        operatorsOrApps: ['Uber', 'InDrive', 'Roby'],
        pickupPoint: '100m outside Bab Doukkala rank or M\'hamid residence',
        dropoffPoint: 'M\'hamid Apartment or Bab Doukkala',
      },
    ],
    categoryNotes: {
      stays: 'Great budget link if staying in a modern M\'hamid apartment near Menara Airport and visiting the Medina via Bab Doukkala.', //
      eats: 'M\'hamid offers authentic street food and neighborhood restaurants at much lower prices than central Medina squares.',
      'things-to-do': 'Bus 12 passes Menara Mall and Menara Gardens directly along the way.', //
      shops: 'M\'hamid Central Market and local convenience stores.',
    },
  },

  // 103. Bab Doukkala <-> Socoma
  {
    id: 'marrakech:bab-doukkala->socoma',
    cityId: 'marrakech',
    fromNeighborhood: 'Bab Doukkala',
    toNeighborhood: 'Socoma',
    bidirectional: true,
    summary:
      'Travels ~5.6 km west from Bab Doukkala past Guéliz, ONCF Station, and Iziki to quiet residential Socoma. Direct City Bus 66 connects Bab Doukkala and Socoma in ~35 minutes for 5 MAD (alongside Lines 22, 27, 43), while metered petit taxis take 13–21 minutes (24–38 MAD day).', //,,,,
    estimatedDistanceKm: 5.6,
    options: [
      {
        id: 'babdoukkala-socoma-petit-taxi',
        mode: 'petit-taxi',
        label: 'Beige Petit Taxi (Metered)',
        recommended: true,
        tag: 'Best Overall',
        price: {
          currency: 'MAD',
          min: 24,
          max: 38,
          unit: 'per-ride',
          meterExpected: true,
          priceNote:
            'Metered daytime fare is ~24–36 MAD. Ask for "Socoma 1, Mosquée Socoma, compteur s\'il vous plaît" and walk 100m clear of Bab Doukkala rank before hailing.', //
          nightSurchargeNote: '+50% legal surcharge after 20:00 (36–57 MAD metered).',
        },
        durationMinutes: { min: 13, max: 21 },
        distanceKm: 5.8,
        comfort: 3,
        availability: 'always',
        info: 'Direct ride west via Grande Poste, ONCF Train Station, Souk Azli, and Iziki into Socoma.', //
        pickupPoint: 'Bab Doukkala Exterior Road (100m from rank) or Mosquée Socoma',
        dropoffPoint: 'Socoma 1 / Mosquée Socoma or Bab Doukkala Gate', //
        guideSteps: [
          {
            stepNumber: 1,
            title: 'Reference Mosquée Socoma or Hammam Al Fatah',
            description:
              'Socoma side streets use lot numbers; name "Mosquée Socoma" first and guide the final turn on Maps.',
            landmarkOrStop: 'Mosquée Socoma',
          },
        ],
      },
      {
        id: 'babdoukkala-socoma-bus',
        mode: 'city-bus',
        label: 'Marrakech Hafila City Bus (Direct Line 66, plus 22, 27, 43)',
        tag: 'Cheapest',
        price: {
          currency: 'MAD',
          fixed: 5,
          unit: 'per-person',
          priceNote:
            '5 MAD cash to driver; Line 66 runs directly between Bab Doukkala and Socoma Terminus (~35–37 min), while Lines 22, 27, and 43 stop at nearby Ferran Trab / Socoma edge.', //,,,,
        },
        durationMinutes: { min: 30, max: 42 }, //
        distanceKm: 6.2,
        comfort: 2,
        availability: 'daytime-only',
        operatorsOrApps: ['SGTUPM / Marrakech Hafila (formerly Alsa)'],
        pickupPoint: 'Bab Doukkala Bus Hub', //
        dropoffPoint: 'Socoma / Socoma 1', //,
      },
      {
        id: 'babdoukkala-socoma-ride-app',
        mode: 'ride-app',
        label: 'Uber / InDrive / Roby',
        tag: 'No Haggling',
        price: {
          currency: 'MAD',
          min: 34,
          max: 54,
          unit: 'per-ride',
          meterExpected: false,
          priceNote: 'Convenient evening option after buses finish around 22:00.',
        },
        durationMinutes: { min: 14, max: 22 },
        distanceKm: 5.8,
        comfort: 4,
        availability: 'frequent',
        operatorsOrApps: ['Uber', 'InDrive', 'Roby'],
        pickupPoint: '100m outside Bab Doukkala rank or Socoma apartment',
        dropoffPoint: 'Socoma 1 / Lotissement Socoma or Bab Doukkala',
      },
    ],
    categoryNotes: {
      stays: 'Calm, budget-friendly apartments in Socoma connected straight to Bab Doukkala on Bus 66.', //
      eats: 'Simple neighborhood cafés and Moroccan bakeries.',
      'things-to-do': 'Visited locally for traditional neighborhood bathhouses such as Hammam Al Fatah next to Socoma Mosque.',
      shops: 'Everyday neighborhood groceries and pharmacies.',
    },
  },

  // 104. Bab Doukkala <-> Iziki
  {
    id: 'marrakech:bab-doukkala->iziki',
    cityId: 'marrakech',
    fromNeighborhood: 'Bab Doukkala',
    toNeighborhood: 'Iziki',
    bidirectional: true,
    summary:
      'Connected directly by Marrakech\'s electric BRT 1 bus corridor (~4.8 km west from Bab Doukkala via Grande Poste and ONCF Train Station). BRT 1 runs every 6–12 minutes (06:00–22:00) for 5 MAD alongside Lines 5, 6, 22, 27, 43, and 66, while metered petit taxis take 11–19 minutes (22–35 MAD day).', //,,,,
    estimatedDistanceKm: 4.8,
    options: [
      {
        id: 'babdoukkala-iziki-petit-taxi',
        mode: 'petit-taxi',
        label: 'Beige Petit Taxi (Metered)',
        recommended: true,
        tag: 'Best Overall',
        price: {
          currency: 'MAD',
          min: 22,
          max: 35,
          unit: 'per-ride',
          meterExpected: true,
          priceNote:
            'Metered daytime fare runs 22–33 MAD. Ask for "Rond-Point Iziki, Avenue d\'Essaouira" and hail a moving cab 100m outside Bab Doukkala rank.', //
          nightSurchargeNote: '+50% legal surcharge after 20:00 (33–52 MAD metered).',
        },
        durationMinutes: { min: 11, max: 19 },
        distanceKm: 5.0,
        comfort: 3,
        availability: 'always',
        info: 'Direct ride west via Guéliz, ONCF Station, and Avenue d\'Essaouira.', //
        pickupPoint: 'Bab Doukkala Exterior Road (100m from rank) or Rond-Point Iziki',
        dropoffPoint: 'Rond-Point Iziki / Avenue de Laâyoune or Bab Doukkala Gate', //
        guideSteps: [
          {
            stepNumber: 1,
            title: 'Target Rond-Point Iziki or Boulevard Laâyoune',
            description:
              'Ask for "Iziki, Avenue d\'Essaouira" for the BRT corridor or "Boulevard Laâyoune" for southern blocks, and check the meter.', //
            landmarkOrStop: 'Iziki BRT Stop / Rond-Point Iziki', //
          },
        ],
      },
      {
        id: 'babdoukkala-iziki-bus',
        mode: 'city-bus',
        label: 'Marrakech BRT 1 & City Buses (Lines 5, 6, 22, 27, 43, 66)',
        tag: 'Cheapest & Frequent',
        price: {
          currency: 'MAD',
          fixed: 5,
          unit: 'per-person',
          priceNote:
            '5 MAD cash to driver. Electric BRT 1 runs directly between Bab Doukkala and Iziki every 6–12 min (06:00–22:00); Lines 5, 6, 22, 27, 43, and 66 also stop at Iziki (note night bus 2N was phased out in late 2025).', //,,,,
        },
        durationMinutes: { min: 16, max: 26 },
        distanceKm: 5.2,
        comfort: 3,
        availability: 'daytime-only',
        operatorsOrApps: ['City Bus Motajadida (BRT 1)', 'SGTUPM / Marrakech Hafila'], //,
        pickupPoint: 'Bab Doukkala BRT Terminus / Bus Hub', //
        dropoffPoint: 'Iziki / Avenue de Laâyoune / Opération Rajae', //
      },
      {
        id: 'babdoukkala-iziki-ride-app',
        mode: 'ride-app',
        label: 'Uber / InDrive / Roby',
        tag: 'No Haggling',
        price: {
          currency: 'MAD',
          min: 28,
          max: 46,
          unit: 'per-ride',
          meterExpected: false,
          priceNote: 'Convenient late-evening alternative after BRT 1 ends at 22:00.', //
        },
        durationMinutes: { min: 12, max: 20 },
        distanceKm: 5.0,
        comfort: 4,
        availability: 'frequent',
        operatorsOrApps: ['Uber', 'InDrive', 'Roby'],
        pickupPoint: '100m outside Bab Doukkala rank or Rond-Point Iziki',
        dropoffPoint: 'Iziki / Avenue de Laâyoune or Bab Doukkala',
      },
    ],
    advices: [
      {
        id: 'bdiz-market-safety',
        type: 'safety',
        title: 'Watch Pockets in Busy Iziki Produce Markets',
        message:
          'Iziki\'s open-air markets are great for bargain produce, but keep phones and cash zipped securely in crowds and skip dark side alleys late at night.',
      },
    ],
    categoryNotes: {
      stays: 'Working-class residential blocks; stay near Bab Doukkala and visit by day via BRT 1.',
      eats: 'Cheap local street snacks and cafés near Souika and Boulevard Laâyoune.',
      'things-to-do': 'Passes ONCF Train Station and Guéliz along the BRT 1 spine.', //
      shops: 'Bargain open-air fresh produce and household markets.',
    },
  },

  // 105. Bab Doukkala <-> Azli
  {
    id: 'marrakech:bab-doukkala->azli',
    cityId: 'marrakech',
    fromNeighborhood: 'Bab Doukkala',
    toNeighborhood: 'Azli',
    bidirectional: true,
    summary:
      'Travels ~5.0 km west-southwest from Bab Doukkala past Guéliz, ONCF Station, and Menara to Azli (Souk Azli / Avenue Laâyoune) and Azli Sud. Direct City Buses 6, 14, 27, and 66 connect both neighborhoods for 5 MAD, while metered petit taxis take 12–20 minutes (22–36 MAD day).', //,,,,
    estimatedDistanceKm: 5.0,
    options: [
      {
        id: 'babdoukkala-azli-petit-taxi',
        mode: 'petit-taxi',
        label: 'Beige Petit Taxi (Metered)',
        recommended: true,
        tag: 'Best Overall',
        price: {
          currency: 'MAD',
          min: 22,
          max: 36,
          unit: 'per-ride',
          meterExpected: true,
          priceNote:
            'Metered daytime fare runs 22–34 MAD. Specify "Souk Azli / Avenue Laâyoune" for north Azli or "Azli Sud, Mosquée Azli Sud" for south Azli, and hail 100m outside Bab Doukkala rank.', //,,
          nightSurchargeNote: '+50% legal surcharge after 20:00 (33–54 MAD metered).',
        },
        durationMinutes: { min: 12, max: 20 },
        distanceKm: 5.4,
        comfort: 3,
        availability: 'always',
        info: 'Direct ride via Grande Poste, ONCF Train Station, Menara, and Aïn Mezouar to Souk Azli and Avenue Laâyoune.', //
        pickupPoint: 'Bab Doukkala Exterior Road (100m from rank) or Souk Azli / Avenue Laâyoune', //
        dropoffPoint: 'Souk Azli / Mosquée Azli Sud or Bab Doukkala Gate', //,
        guideSteps: [
          {
            stepNumber: 1,
            title: 'Clarify Azli (Souk Azli) vs. Azli Sud',
            description:
              'Azli sits along Route d\'Essaouira and Boulevard Laâyoune, while Azli Sud extends south toward the industrial zone and Route d\'Amizmiz. Name the right section plus "compteur s\'il vous plaît."', //,
            landmarkOrStop: 'Souk Azli / Mosquée Azli Sud', //
          },
        ],
      },
      {
        id: 'babdoukkala-azli-bus',
        mode: 'city-bus',
        label: 'Marrakech Hafila City Bus (Lines 6, 14, 27, 66)',
        tag: 'Cheapest',
        price: {
          currency: 'MAD',
          fixed: 5,
          unit: 'per-person',
          priceNote:
            '5 MAD cash to driver; Lines 6, 27, and 66 stop right at Souk Azli from Bab Doukkala Cimetière, while Line 14 serves Azli Sud directly.', //,,,,
        },
        durationMinutes: { min: 18, max: 32 },
        distanceKm: 5.6,
        comfort: 2,
        availability: 'daytime-only',
        operatorsOrApps: ['SGTUPM / Marrakech Hafila (formerly Alsa)'],
        pickupPoint: 'Bab Doukkala / Bab Doukkala Cimetière', //,
        dropoffPoint: 'Souk Azli (Lines 6, 27, 66) or Mosquée Azli Sud (Line 14)', //,
      },
      {
        id: 'babdoukkala-azli-ride-app',
        mode: 'ride-app',
        label: 'Uber / InDrive / Roby',
        tag: 'No Haggling',
        price: {
          currency: 'MAD',
          min: 30,
          max: 48,
          unit: 'per-ride',
          meterExpected: false,
          priceNote: 'Smooth door-to-door pickup along Boulevard Laâyoune and Lotissement Azli streets.',
        },
        durationMinutes: { min: 12, max: 21 },
        distanceKm: 5.4,
        comfort: 4,
        availability: 'frequent',
        operatorsOrApps: ['Uber', 'InDrive', 'Roby'],
        pickupPoint: '100m outside Bab Doukkala rank or Avenue Laâyoune (Azli)',
        dropoffPoint: 'Azli / Azli Sud or Bab Doukkala',
      },
    ],
    categoryNotes: {
      stays: 'Calm, flat local apartment rentals connected straight to Bab Doukkala via Bus 6, 27, 66, and 14.', //
      eats: 'Sidewalk cafés and local Moroccan restaurants at everyday neighborhood prices.',
      'things-to-do': 'Residential quarter; South Azli sits minutes from Route d\'Amizmiz luxury resorts.',
      shops: 'Souk Azli, local bakeries, pharmacies, and corner groceries along Avenue Laâyoune.', //
    },
  },
];

// C) Include if researching City-to-City Routes
export const RESEARCHED_CITY_TO_CITY_ROUTES: CityToCityRoute[] = [];



import type {
  CityTransportProfile,
  NeighborhoodZoneGroup,
  NeighborhoodRoute,
  CityToCityRoute,
} from '../schema';

// A) Include if researching a City Profile
export const RESEARCHED_CITY_PROFILE: Record<string, CityTransportProfile> = {};

// B) Include if researching Neighborhood Zones & Intra-City Routes
export const RESEARCHED_NEIGHBORHOOD_ZONES: NeighborhoodZoneGroup[] = [];

export const RESEARCHED_NEIGHBORHOOD_ROUTES: NeighborhoodRoute[] = [
  // 106. Riad Laarous <-> Kaat Benahid
  {
    id: 'marrakech:riad-laarous->kaat-benahid',
    cityId: 'marrakech',
    fromNeighborhood: 'Riad Laarous',
    toNeighborhood: 'Kaat Benahid',
    bidirectional: true,
    summary:
      'Neighboring northern Medina quarters separated by Dar El Bacha and the Almoravid Koubba / Ben Youssef Madrasa (~750m). Walking takes just 7–12 minutes and is far faster than taking a taxi around the outer northern walls to Place El Moukef.', //,,,,
    estimatedDistanceKm: 0.75,
    options: [
      {
        id: 'riadlaarous-kaatbenahid-walk',
        mode: 'walk',
        label: 'Walk East via Rue Riad Laarous & Ben Youssef',
        recommended: true,
        tag: 'Best Overall',
        price: {
          currency: 'MAD',
          fixed: 0,
          unit: 'per-person',
        },
        durationMinutes: { min: 7, max: 12 }, //,
        distanceKm: 0.75,
        comfort: 4,
        availability: 'always',
        info: 'Direct stroll through historic northern Medina lanes passing Dar El Bacha edge, Le Jardin Secret (6 min), and Ben Youssef Madrasa (7–10 min).', //,,
        pickupPoint: 'Place Riad Laarous / Rue Riad Laarous', //
        dropoffPoint: 'Ben Youssef Madrasa / Kaat Benahid', //
        guideSteps: [
          {
            stepNumber: 1,
            title: 'Head Southeast Toward Le Jardin Secret / Ben Youssef',
            description:
              'From Place Riad Laarous, follow the lanes east past Dar El Bacha / Sidi Abdelaziz toward the Almoravid Koubba and Medersa Ben Youssef.', //,,
            landmarkOrStop: 'Almoravid Koubba / Ben Youssef Madrasa', //,
          },
          {
            stepNumber: 2,
            title: 'Continue Into Kaat Benahid',
            description:
              'Kaat Benahid\'s riads and historic fondouks cluster immediately east and north of Place Ben Youssef.', //
            landmarkOrStop: 'Place Ben Youssef / Rue Kaat Benahid',
          },
        ],
        advices: [
          {
            id: 'rlkb-offline-maps',
            type: 'tip',
            title: 'Save Offline Maps & Watch for Mopeds',
            message:
              'Lanes between Riad Laarous and Kaat Benahid twist around Ben Youssef where GPS bounces—download offline maps and decline street touts claiming a shortcut is closed.', //,
          },
        ],
      },
      {
        id: 'riadlaarous-kaatbenahid-petit-taxi',
        mode: 'petit-taxi',
        label: 'Beige Petit Taxi (Bab Taghzout Loop to Place El Moukef)',
        tag: 'With Luggage',
        price: {
          currency: 'MAD',
          min: 10,
          max: 25,
          unit: 'per-ride',
          meterExpected: true,
          priceNote:
            'Official daytime meter is just the ~7–12 MAD minimum, though drivers at Place Riad Laarous often ask 20–35 MAD flat to loop outside the northern walls via Bab Taghzout and Bab El Khemis to Place El Moukef.', //,,
          nightSurchargeNote: '+50% legal surcharge after 20:00 (12–35 MAD).',
        },
        durationMinutes: { min: 7, max: 13 },
        distanceKm: 2.0,
        comfort: 3,
        availability: 'always',
        info: 'Only needed when moving heavy suitcases between riads; drops at Place El Moukef (Ben Youssef side), leaving a 3–8 min walk.', //
        pickupPoint: 'Place Riad Laarous Car Park', //
        dropoffPoint: 'Place El Moukef (Ben Youssef Side)', //
      },
      {
        id: 'riadlaarous-kaatbenahid-ride-app',
        mode: 'ride-app',
        label: 'Uber / Roby / InDrive to Place El Moukef',
        price: {
          currency: 'MAD',
          min: 18,
          max: 32,
          unit: 'per-ride',
          meterExpected: false,
          priceNote: 'Overkill unless carrying suitcases; pin Place El Moukef (Naji Parking) rather than pedestrian alleys.',
        },
        durationMinutes: { min: 8, max: 14 },
        distanceKm: 2.0,
        comfort: 4,
        availability: 'frequent',
        operatorsOrApps: ['Uber', 'Roby', 'InDrive'],
        pickupPoint: 'Place Riad Laarous Car Park',
        dropoffPoint: 'Place El Moukef',
      },
    ],
    categoryNotes: {
      stays: 'If transferring luggage between Riad Laarous and Kaat Benahid, a riad handcart porter (20–40 MAD tip) is faster than driving the 2 km northern loop.', //
      eats: 'Easy 8-minute dinner walk between Dar El Bacha / Riad Laarous rooftops and Ben Youssef courtyard restaurants.', //
      'things-to-do': 'Connects Dar El Bacha (Musée des Confluences) directly with Le Jardin Secret, Ben Youssef Madrasa, Marrakech Museum, and Maison de la Photographie.', //,,
      shops: 'Quiet boutique lanes around Dar El Bacha flow straight into the northern artisan souks.', //
    },
  },

  // 107. Riad Laarous <-> Guéliz
  {
    id: 'marrakech:riad-laarous->gueliz',
    cityId: 'marrakech',
    fromNeighborhood: 'Riad Laarous',
    toNeighborhood: 'Guéliz',
    bidirectional: true,
    summary:
      'Links residential Riad Laarous in the northwestern Medina with modern Ville Nouvelle (Guéliz — Place du 16 Novembre, Carré Eden, ONCF Train Station, ~2.3 km west). A metered petit taxi from Place Riad Laarous or Bab Doukkala takes 7–13 minutes (12–20 MAD day), while walking takes 25–34 minutes.', //,,
    estimatedDistanceKm: 2.3,
    options: [
      {
        id: 'riadlaarous-gueliz-petit-taxi',
        mode: 'petit-taxi',
        label: 'Beige Petit Taxi (Metered)',
        recommended: true,
        tag: 'Best Overall',
        price: {
          currency: 'MAD',
          min: 12,
          max: 22,
          unit: 'per-ride',
          meterExpected: true,
          priceNote:
            'Fair daytime metered fare is ~12–20 MAD. Some drivers at Place Riad Laarous or Carré Eden ask 30–50 MAD flat; walking 5–8 min to Bab Doukkala perimeter or Boulevard Mohammed V gets a metered cab easily.', //,,
          nightSurchargeNote: '+50% legal surcharge after 20:00 (18–33 MAD metered).',
        },
        durationMinutes: { min: 7, max: 13 }, //
        distanceKm: 2.5,
        comfort: 3,
        availability: 'always',
        info: 'Exits Riad Laarous via Rue El Gza and Bab Doukkala straight up Rue de la Liberté / Avenue Hassan II into Guéliz.', //
        pickupPoint: 'Place Riad Laarous Car Park (or Bab Doukkala) / Avenue Mohammed V', //
        dropoffPoint: 'Place du 16 Novembre / Carré Eden / ONCF Train Station or Place Riad Laarous', //,
        guideSteps: [
          {
            stepNumber: 1,
            title: 'Board at Place Riad Laarous Car Park or Bab Doukkala',
            description:
              'Cars reach Place Riad Laarous via narrow asphalt Rue El Gza; ask for "Place du 16 Novembre / Carré Eden, compteur s\'il vous plaît."', //
            landmarkOrStop: 'Place Riad Laarous Car Park',
          },
          {
            stepNumber: 2,
            title: 'Note Narrow Lane Access Returning Late',
            description:
              'Late at night or in heavy traffic, some Guéliz drivers prefer dropping at Bab Doukkala Gate (an 8–12 min walk along Rue de Bab Doukkala) rather than entering Rue El Gza.', //,
          },
        ],
      },
      {
        id: 'riadlaarous-gueliz-ride-app',
        mode: 'ride-app',
        label: 'Uber / Roby / InDrive',
        tag: 'No Haggling',
        price: {
          currency: 'MAD',
          min: 20,
          max: 35,
          unit: 'per-ride',
          meterExpected: false,
          priceNote: 'Upfront fare with direct pickup at Place Riad Laarous Car Park or anywhere in Guéliz; avoid requesting InDrive inside the Bab Doukkala taxi rank.', //
        },
        durationMinutes: { min: 8, max: 14 },
        distanceKm: 2.5,
        comfort: 4,
        availability: 'frequent',
        operatorsOrApps: ['Uber', 'Roby', 'InDrive'], //
        pickupPoint: 'Place Riad Laarous Car Park or any Guéliz street',
        dropoffPoint: 'Carré Eden / ONCF Train Station or Place Riad Laarous',
      },
      {
        id: 'riadlaarous-gueliz-bus',
        mode: 'city-bus',
        label: 'Marrakech Hafila City Bus (From Bab Doukkala, 8–10 min walk)',
        tag: 'Cheapest',
        price: {
          currency: 'MAD',
          fixed: 5,
          unit: 'per-person',
          priceNote:
            '5 MAD cash to driver. Walk 8–10 min west to Bab Doukkala for BRT 1 and regular city lines (1, 11, 12, 18) up to Guéliz and ONCF Station; skip Airport Line 19 (30 MAD).', //,
        },
        durationMinutes: { min: 18, max: 28 },
        distanceKm: 2.6,
        comfort: 2,
        availability: 'daytime-only',
        operatorsOrApps: ['SGTUPM / Marrakech Hafila (formerly Alsa)'], //
        pickupPoint: 'Bab Doukkala Bus Hub (8–10 min walk west of Riad Laarous)',
        dropoffPoint: 'Place du 16 Novembre / Carré Eden / ONCF Station',
      },
      {
        id: 'riadlaarous-gueliz-walk',
        mode: 'walk',
        label: 'Walk via Bab Doukkala & Rue de la Liberté',
        price: {
          currency: 'MAD',
          fixed: 0,
          unit: 'per-person',
        },
        durationMinutes: { min: 25, max: 35 }, //
        distanceKm: 2.3,
        comfort: 3,
        availability: 'always',
        info: 'Flat walk west along Rue de Bab Doukkala out through the gate and straight up Avenue Hassan II / Rue de la Liberté into Guéliz.', //
        pickupPoint: 'Place Riad Laarous',
        dropoffPoint: 'Place du 16 Novembre / Carré Eden (Guéliz)',
      },
    ],
    categoryNotes: {
      stays: 'Great pairing for travelers catching ONCF trains in Guéliz while staying in a calm Riad Laarous guesthouse.', //
      eats: 'Quick 10-minute taxi hop from quiet Riad Laarous to Guéliz modern brasseries, wine bars, and late-night terraces.', //
      'things-to-do': 'Bridges traditional northern Medina life with Théâtre Royal and Guéliz contemporary art galleries.', //
      shops: 'Jump from Riad Laarous neighborhood bakeries and Dar El Bacha antiques to Carré Eden mall and pharmacies.', //
    },
  },

  // 108. Riad Laarous <-> Hivernage
  {
    id: 'marrakech:riad-laarous->hivernage',
    cityId: 'marrakech',
    fromNeighborhood: 'Riad Laarous',
    toNeighborhood: 'Hivernage',
    bidirectional: true,
    summary:
      'Connects quiet residential Riad Laarous with Hivernage\'s luxury hotels, lounges, and Menara Mall (~2.8 km southwest). A metered petit taxi takes 8–15 minutes (14–24 MAD day), while walking past Bab Doukkala and Koutoubia Gardens takes 32–40 minutes.', //,
    estimatedDistanceKm: 2.8,
    options: [
      {
        id: 'riadlaarous-hivernage-petit-taxi',
        mode: 'petit-taxi',
        label: 'Beige Petit Taxi (Metered)',
        recommended: true,
        tag: 'Best Overall',
        price: {
          currency: 'MAD',
          min: 14,
          max: 24,
          unit: 'per-ride',
          meterExpected: true,
          priceNote:
            'Metered daytime fare is ~14–22 MAD. Returning late at night from Hivernage clubs and casinos, parked drivers routinely refuse the meter and demand 50–100 MAD—step onto Avenue Mohammed VI to flag a moving cab.', //
          nightSurchargeNote: '+50% legal surcharge after 20:00 (21–36 MAD metered).',
        },
        durationMinutes: { min: 8, max: 15 },
        distanceKm: 3.0,
        comfort: 3,
        availability: 'always',
        info: 'Exits via Rue El Gza and Bab Doukkala south along the western ramparts past Bab Nkob into Hivernage.', //
        pickupPoint: 'Place Riad Laarous Car Park or Avenue Mohammed VI (Hivernage)', //
        dropoffPoint: 'Hivernage Hotel / Menara Mall or Place Riad Laarous Car Park',
        guideSteps: [
          {
            stepNumber: 1,
            title: 'Confirm Place Riad Laarous on Late-Night Returns',
            description:
              'When returning to Riad Laarous after midnight, ask specifically for "Place Riad Laarous" (not just Medina) and have your riad\'s lane pin ready offline.', //
            landmarkOrStop: 'Place Riad Laarous Car Park',
          },
        ],
        advices: [
          {
            id: 'rlh-night-derb',
            type: 'night',
            title: 'Choose Drop-Off Near Your Riad Alley Late at Night',
            message:
              'Riad Laarous is peaceful and safe, but residential side derbs are very quiet and dimly lit late at night—take a cab right to Place Riad Laarous Car Park rather than walking from Hivernage.', //
          },
        ],
      },
      {
        id: 'riadlaarous-hivernage-ride-app',
        mode: 'ride-app',
        label: 'Uber / Roby / InDrive',
        tag: 'Late Night Option',
        price: {
          currency: 'MAD',
          min: 22,
          max: 38,
          unit: 'per-ride',
          meterExpected: false,
          priceNote: 'Often far cheaper than stationary nightclub taxis outside Hivernage venues after midnight.', //
        },
        durationMinutes: { min: 9, max: 16 },
        distanceKm: 3.0,
        comfort: 4,
        availability: 'frequent',
        operatorsOrApps: ['Uber', 'Roby', 'InDrive'], //
        pickupPoint: 'Place Riad Laarous Car Park or Hivernage side street',
        dropoffPoint: 'Hivernage Hotel / Lounge or Place Riad Laarous Car Park',
      },
      {
        id: 'riadlaarous-hivernage-bus',
        mode: 'city-bus',
        label: 'Marrakech Hafila City Bus (Line 2 + Transfer or Bab Doukkala)',
        tag: 'Cheapest',
        price: {
          currency: 'MAD',
          fixed: 5,
          unit: 'per-person',
          priceNote:
            '5 MAD cash to driver from Bab Doukkala (Lines 11, 12, 18 to Menara Mall / Hivernage) or take Line 2 right from Riad Laarous to Koutoubia and walk 10 min past Bab Jdid.', //,
        },
        durationMinutes: { min: 22, max: 32 },
        distanceKm: 3.1,
        comfort: 2,
        availability: 'daytime-only',
        operatorsOrApps: ['SGTUPM / Marrakech Hafila (formerly Alsa)'], //
        pickupPoint: 'Riad Laarous Stop (Line 2 to Koutoubia) or Bab Doukkala (Lines 11, 12, 18)', //,
        dropoffPoint: 'Koutoubia / Menara Mall / Avenue Mohammed VI',
      },
      {
        id: 'riadlaarous-hivernage-walk',
        mode: 'walk',
        label: 'Walk via Bab Doukkala & Koutoubia Gardens',
        price: {
          currency: 'MAD',
          fixed: 0,
          unit: 'per-person',
        },
        durationMinutes: { min: 32, max: 40 },
        distanceKm: 2.8,
        comfort: 3,
        availability: 'always',
        info: 'Flat walk west to Bab Doukkala and south along the shaded ramparts past Bab Nkob and Koutoubia Gardens into Hivernage.',
        pickupPoint: 'Place Riad Laarous',
        dropoffPoint: 'Avenue Echouhada / Menara Mall (Hivernage)',
      },
    ],
    categoryNotes: {
      stays: 'Great contrast if switching from an authentic Riad Laarous courtyard house to a large-pool Hivernage resort.', //
      eats: 'Hivernage is the top nearby destination for late-night dining, lounges, and upscale international restaurants.', //
      'things-to-do': 'Connects northern Medina life with La Mamounia gardens, Palais des Congrès, and Menara Gardens.',
      shops: 'Menara Mall and its Carrefour supermarket are a 10-minute ride southwest.',
    },
  },

  // 109. Riad Laarous <-> Majorelle
  {
    id: 'marrakech:riad-laarous->majorelle',
    cityId: 'marrakech',
    fromNeighborhood: 'Riad Laarous',
    toNeighborhood: 'Majorelle',
    bidirectional: true,
    summary:
      'Jardin Majorelle sits only ~1.6 km northwest of Riad Laarous via Bab Doukkala or Bab Taghzout. Walking takes 18–24 minutes (a flat morning stroll that skips gate taxi haggling), while a metered petit taxi takes 5–9 minutes (10–18 MAD day).', //,,
    estimatedDistanceKm: 1.6,
    options: [
      {
        id: 'riadlaarous-majorelle-walk',
        mode: 'walk',
        label: 'Walk via Bab Doukkala & Avenue Yacoub El Marini',
        recommended: true,
        tag: 'Best Overall',
        price: {
          currency: 'MAD',
          fixed: 0,
          unit: 'per-person',
        },
        durationMinutes: { min: 18, max: 24 }, //,
        distanceKm: 1.6,
        comfort: 4,
        availability: 'always',
        info: 'Flat ~20-minute morning walk exiting through Bab Doukkala (or Bab Taghzout) straight northwest to Rue Yves Saint Laurent—saves dealing with flat-fare taxi queues at the Majorelle gate.', //,,
        pickupPoint: 'Place Riad Laarous',
        dropoffPoint: 'Jardin Majorelle / Musée Yves Saint Laurent (Rue Yves Saint Laurent)', //
        guideSteps: [
          {
            stepNumber: 1,
            title: 'Book Timed Online Entry Tickets Before Leaving',
            description:
              'Jardin Majorelle tickets are sold online only (170 MAD) with a timed QR code—do not walk there hoping to buy at the gate.', //
            landmarkOrStop: 'Jardin Majorelle Gate',
          },
          {
            stepNumber: 2,
            title: 'Exit via Bab Doukkala & Head Northwest',
            description:
              'Walk 8–10 min west down Rue de Bab Doukkala, pass through the gate, and follow Avenue Yacoub El Marini 10–12 min north to Rue Yves Saint Laurent.', //
            landmarkOrStop: 'Bab Doukkala Gate / Avenue Yacoub El Marini',
          },
        ],
      },
      {
        id: 'riadlaarous-majorelle-petit-taxi',
        mode: 'petit-taxi',
        label: 'Beige Petit Taxi (Metered)',
        tag: 'Fastest',
        price: {
          currency: 'MAD',
          min: 10,
          max: 20,
          unit: 'per-ride',
          meterExpected: true,
          priceNote:
            'Metered daytime fare is ~10–15 MAD. Parked cabs outside Jardin Majorelle famously refuse the meter and demand 40–80 MAD—walk 5–10 min west to Boulevard Yaacoub El Mansour before hailing a cab back.', //
          nightSurchargeNote: '+50% legal surcharge after 20:00 (15–28 MAD).',
        },
        durationMinutes: { min: 5, max: 9 },
        distanceKm: 1.9,
        comfort: 3,
        availability: 'always',
        info: 'Useful in midday heat or when hurrying for an entry slot; exits via Bab Doukkala or Bab Taghzout.',
        pickupPoint: 'Place Riad Laarous Car Park or Boulevard Yaacoub El Mansour',
        dropoffPoint: 'Rue Yves Saint Laurent or Place Riad Laarous Car Park',
        advices: [
          {
            id: 'rlm-majorelle-app-warning',
            type: 'warning',
            title: 'Walk West Before Ordering InDrive at Majorelle',
            message:
              'Taxi-rank confrontation and police checks around Jardin Majorelle\'s entrance make InDrive pickups risky right at the gate—walk 5–10 minutes west first.',
          },
        ],
      },
      {
        id: 'riadlaarous-majorelle-bus',
        mode: 'city-bus',
        label: 'Marrakech Hafila City Bus (From Bab Doukkala)',
        tag: 'Cheapest',
        price: {
          currency: 'MAD',
          fixed: 5,
          unit: 'per-person',
          priceNote: '5 MAD cash to driver from Bab Doukkala (Lines 11, 12, 18), though walking the whole 1.6 km is almost as fast.',
        },
        durationMinutes: { min: 16, max: 24 },
        distanceKm: 1.9,
        comfort: 2,
        availability: 'daytime-only',
        operatorsOrApps: ['SGTUPM / Marrakech Hafila (formerly Alsa)'],
        pickupPoint: 'Bab Doukkala Bus Hub (8–10 min walk)',
        dropoffPoint: 'Ben Tbib / Alfa 2000 (near Majorelle)',
      },
      {
        id: 'riadlaarous-majorelle-ride-app',
        mode: 'ride-app',
        label: 'Uber / Roby / InDrive',
        price: {
          currency: 'MAD',
          min: 18,
          max: 32,
          unit: 'per-ride',
          meterExpected: false,
          priceNote: 'Convenient outbound from Place Riad Laarous Car Park; walk west of Majorelle before requesting a return ride.',
        },
        durationMinutes: { min: 6, max: 10 },
        distanceKm: 1.9,
        comfort: 4,
        availability: 'frequent',
        operatorsOrApps: ['Uber', 'Roby', 'InDrive'],
        pickupPoint: 'Place Riad Laarous Car Park or west of Majorelle',
        dropoffPoint: 'Rue Yves Saint Laurent or Place Riad Laarous Car Park',
      },
    ],
    categoryNotes: {
      stays: 'Riad Laarous is one of the closest Medina quarters to Jardin Majorelle—book an 08:00 entry and walk over before crowds arrive.', //,
      eats: 'Combine a morning Riad Laarous breakfast with lunch cafés along Rue Yves Saint Laurent.',
      'things-to-do': 'Pairs Jardin Majorelle (170 MAD) and Musée Yves Saint Laurent (140 MAD, closed Wednesdays) effortlessly with Dar El Bacha.', //,
      shops: 'Concept stores opposite Majorelle offer fixed-price alternatives to Medina bazaars.',
    },
  },

  // 110. Riad Laarous <-> Palmeraie
  {
    id: 'marrakech:riad-laarous->palmeraie',
    cityId: 'marrakech',
    fromNeighborhood: 'Riad Laarous',
    toNeighborhood: 'Palmeraie',
    bidirectional: true,
    summary:
      'Runs 8–12 km northeast via neighboring Bab Taghzout and Bab El Khemis out to the Palmeraie resorts and villas. Negotiated grand taxis or Uber VTCs (70–150 MAD) are best for interior resorts, while City Bus 2 stops right at Riad Laarous and runs to the Aïn Itti Palmeraie edge for 5 MAD.', //,,,
    estimatedDistanceKm: 8.5,
    options: [
      {
        id: 'riadlaarous-palmeraie-grand-taxi',
        mode: 'grand-taxi',
        label: 'Private Grand Taxi (Negotiated) or Hotel Transfer',
        recommended: true,
        tag: 'Best Overall',
        price: {
          currency: 'MAD',
          min: 70,
          max: 150,
          unit: 'per-car',
          meterExpected: false,
          priceNote:
            'No meter; agree the full car fare upfront (70–100 MAD to inner Palmeraie, 110–150 MAD to deeper resorts). Hotel-called cabs returning from Palmeraie resorts routinely demand 150–200 MAD.', //,
          nightSurchargeNote: 'Expect 140–200 MAD after 20:00 or for unpaved villa tracks.',
        },
        durationMinutes: { min: 15, max: 28 },
        distanceKm: 9.5,
        comfort: 4,
        availability: 'always',
        info: 'Exits north via Bab Taghzout and Bab El Khemis onto Route de Fès / Circuit de la Palmeraie without urban petit-taxi refusals.', //
        pickupPoint: 'Place Riad Laarous Car Park / Bab Taghzout or Palmeraie Resort Gate', //
        dropoffPoint: 'Named Palmeraie Resort or Exact Villa GPS Pin', //
        guideSteps: [
          {
            stepNumber: 1,
            title: 'Provide a Resort Name or Exact Maps Pin',
            description:
              'Palmeraie spans tens of square kilometers of palm-grove lanes; confirm the exact resort or villa GPS pin and pre-arrange your return pickup.', //
            landmarkOrStop: 'Circuit de la Palmeraie',
          },
        ],
      },
      {
        id: 'riadlaarous-palmeraie-ride-app',
        mode: 'ride-app',
        label: 'Uber (Licensed VTC) or InDrive',
        tag: 'No Haggling',
        price: {
          currency: 'MAD',
          min: 65,
          max: 140,
          unit: 'per-ride',
          meterExpected: false,
          priceNote:
            'Uber sends licensed vans cleanly from Place Riad Laarous; availability returning from deep Palmeraie resorts can be sparse with longer waits.', //
        },
        durationMinutes: { min: 16, max: 30 },
        distanceKm: 9.5,
        comfort: 4,
        availability: 'limited',
        operatorsOrApps: ['Uber', 'InDrive'],
        pickupPoint: 'Place Riad Laarous Car Park or Palmeraie Resort Gate',
        dropoffPoint: 'Palmeraie Resort / Villa or Place Riad Laarous',
      },
      {
        id: 'riadlaarous-palmeraie-bus',
        mode: 'city-bus',
        label: 'Marrakech Hafila City Bus (Direct Line 2 from Riad Laarous, or Line 32 at Bab Taghzout)',
        tag: 'Cheapest (Edge Only)',
        price: {
          currency: 'MAD',
          fixed: 5,
          unit: 'per-person',
          priceNote:
            '5 MAD cash to driver. Line 2 stops right at Riad Laarous and runs via Bab Taghzout and Bab Kechich to Aïn Itti (Palmeraie edge); Line 32 from nearby Bab Taghzout reaches Dar Tounsi / Atacadão along Route de Fès. Buses do not enter interior resort grounds.', //,,,
        },
        durationMinutes: { min: 25, max: 40 }, //
        distanceKm: 8.5,
        comfort: 2,
        availability: 'daytime-only',
        operatorsOrApps: ['SGTUPM / Marrakech Hafila (formerly Alsa)'], //
        pickupPoint: 'Riad Laarous Stop (Line 2) or Bab Taghzout Stop (Lines 2, 32)', //,,
        dropoffPoint: 'Aïn Itti / Dar Tounsi (Outer Palmeraie Edge)', //,
      },
      {
        id: 'riadlaarous-palmeraie-petit-taxi',
        mode: 'petit-taxi',
        label: 'Beige Petit Taxi (Inner Palmeraie Edge Only)',
        price: {
          currency: 'MAD',
          min: 50,
          max: 100,
          unit: 'per-ride',
          meterExpected: false,
          priceNote: 'May agree 50–100 MAD negotiated to the closer Bab Atlas / Route de Fès edge, but often refuse outer Palmeraie beyond city limits.',
        },
        durationMinutes: { min: 15, max: 25 },
        distanceKm: 8.0,
        comfort: 3,
        availability: 'limited',
        pickupPoint: 'Place Riad Laarous Car Park / Bab Taghzout',
        dropoffPoint: 'Inner Palmeraie / Route de Fès Edge',
      },
    ],
    categoryNotes: {
      stays: 'Useful move between an atmospheric Riad Laarous townhouse and a spacious Palmeraie pool resort.', //
      eats: 'Resort dining in Palmeraie requires pre-booked return transport or a hotel taxi.',
      'things-to-do': 'Camel and quad-bike operators in Palmeraie usually collect Riad Laarous guests at Place Riad Laarous (near Collège Mohammed V) or Bab Doukkala.', //,
      shops: 'Do souk and grocery shopping around Riad Laarous/Bab Doukkala before heading out.',
    },
  },

  // 111. Riad Laarous <-> Semlalia
  {
    id: 'marrakech:riad-laarous->semlalia',
    cityId: 'marrakech',
    fromNeighborhood: 'Riad Laarous',
    toNeighborhood: 'Semlalia',
    bidirectional: true,
    summary:
      'Connects Riad Laarous with the quiet residential and university district of Semlalia (~2.9 km northwest via Bab Doukkala and Majorelle). Metered petit taxis take 9–15 minutes (14–24 MAD day), and Uber/InDrive run 22–38 MAD.', //,
    estimatedDistanceKm: 2.9,
    options: [
      {
        id: 'riadlaarous-semlalia-petit-taxi',
        mode: 'petit-taxi',
        label: 'Beige Petit Taxi (Metered)',
        recommended: true,
        tag: 'Best Overall',
        price: {
          currency: 'MAD',
          min: 14,
          max: 24,
          unit: 'per-ride',
          meterExpected: true,
          priceNote:
            'Metered daytime fare is ~14–22 MAD. Returning from Semlalia along Avenue Prince Moulay Abdellah, moving cabs readily use the meter and drop at Place Riad Laarous or Bab Doukkala.', //
          nightSurchargeNote: '+50% legal surcharge after 20:00 (21–36 MAD metered).',
        },
        durationMinutes: { min: 9, max: 15 },
        distanceKm: 3.1,
        comfort: 3,
        availability: 'always',
        info: 'Exits Riad Laarous via Bab Doukkala and continues northwest past Majorelle onto Avenue Prince Moulay Abdellah into Semlalia.', //
        pickupPoint: 'Place Riad Laarous Car Park or Place Semlalia', //
        dropoffPoint: 'Faculté des Sciences Semlalia / Place Semlalia or Place Riad Laarous Car Park',
        guideSteps: [
          {
            stepNumber: 1,
            title: 'Reference "Place Semlalia" or "Faculté des Sciences"',
            description:
              'Ask for "Place Semlalia" or "Faculté des Sciences, compteur s\'il vous plaît" for the most direct route past Majorelle.', //
            landmarkOrStop: 'Faculté des Sciences Semlalia',
          },
        ],
      },
      {
        id: 'riadlaarous-semlalia-ride-app',
        mode: 'ride-app',
        label: 'Uber / Roby / InDrive',
        tag: 'No Haggling',
        price: {
          currency: 'MAD',
          min: 22,
          max: 38,
          unit: 'per-ride',
          meterExpected: false,
          priceNote: 'Smooth pickups at Place Riad Laarous Car Park or quiet Semlalia residential side streets.',
        },
        durationMinutes: { min: 9, max: 16 },
        distanceKm: 3.1,
        comfort: 4,
        availability: 'frequent',
        operatorsOrApps: ['Uber', 'Roby', 'InDrive'],
        pickupPoint: 'Place Riad Laarous Car Park or Semlalia address',
        dropoffPoint: 'Semlalia Apartment / Place Semlalia or Place Riad Laarous',
      },
      {
        id: 'riadlaarous-semlalia-bus',
        mode: 'city-bus',
        label: 'Marrakech Hafila City Bus (From Bab Doukkala, 8–10 min walk)',
        tag: 'Cheapest',
        price: {
          currency: 'MAD',
          fixed: 5,
          unit: 'per-person',
          priceNote: '5 MAD cash to driver; walk 8–10 min to Bab Doukkala for Lines 11, 12, or 18 skirting Guéliz/Semlalia.',
        },
        durationMinutes: { min: 22, max: 34 },
        distanceKm: 3.3,
        comfort: 2,
        availability: 'daytime-only',
        operatorsOrApps: ['SGTUPM / Marrakech Hafila (formerly Alsa)'], //
        pickupPoint: 'Bab Doukkala Bus Hub (8–10 min walk west)',
        dropoffPoint: 'Semlalia / Avenue Abdelkrim El Khattabi Stops',
      },
      {
        id: 'riadlaarous-semlalia-walk',
        mode: 'walk',
        label: 'Walk via Bab Doukkala & Majorelle',
        price: {
          currency: 'MAD',
          fixed: 0,
          unit: 'per-person',
        },
        durationMinutes: { min: 34, max: 42 },
        distanceKm: 2.9,
        comfort: 3,
        availability: 'always',
        info: 'Flat sidewalk walk exiting Bab Doukkala and passing Jardin Majorelle into Semlalia.', //
        pickupPoint: 'Place Riad Laarous',
        dropoffPoint: 'Place Semlalia',
      },
    ],
    categoryNotes: {
      stays: 'Easy ~10-minute hop if visiting friends or pairing a Riad Laarous stay with long-stay Semlalia apartments.', //
      eats: 'Affordable neighborhood cafés and bakeries around Place Semlalia.',
      'things-to-do': 'Passes directly alongside Jardin Majorelle on the way northwest.', //
      shops: 'Local groceries and pharmacies in Semlalia; bakeries and crafts in Riad Laarous.',
    },
  },

  // 112. Riad Laarous <-> Victor Hugo
  {
    id: 'marrakech:riad-laarous->victor-hugo',
    cityId: 'marrakech',
    fromNeighborhood: 'Riad Laarous',
    toNeighborhood: 'Victor Hugo',
    bidirectional: true,
    summary:
      'Travels ~2.8 km northwest from Riad Laarous past Bab Doukkala and Guéliz to the Victor Hugo quarter (Lycée Victor Hugo / Institut Français). A metered petit taxi takes 8–15 minutes (14–22 MAD day), while direct City Buses 16 and 23 run from nearby Bab Doukkala for 5 MAD.', //,
    estimatedDistanceKm: 2.8,
    options: [
      {
        id: 'riadlaarous-victorhugo-petit-taxi',
        mode: 'petit-taxi',
        label: 'Beige Petit Taxi (Metered)',
        recommended: true,
        tag: 'Best Overall',
        price: {
          currency: 'MAD',
          min: 14,
          max: 22,
          unit: 'per-ride',
          meterExpected: true,
          priceNote:
            'Metered daytime fare is ~14–20 MAD. Ask for "Lycée Victor Hugo" or "Institut Français, compteur s\'il vous plaît."', //
          nightSurchargeNote: '+50% legal surcharge after 20:00 (21–33 MAD metered).',
        },
        durationMinutes: { min: 8, max: 15 },
        distanceKm: 3.0,
        comfort: 3,
        availability: 'always',
        info: 'Drives out via Bab Doukkala, Carré Eden, and Place Abdelmoumen onto Avenue de la 4ème DMM / Route de Targa.', //
        pickupPoint: 'Place Riad Laarous Car Park (or Bab Doukkala) / Avenue de la 4ème DMM',
        dropoffPoint: 'Lycée Victor Hugo / Institut Français or Place Riad Laarous Car Park',
        guideSteps: [
          {
            stepNumber: 1,
            title: 'Reference Lycée Victor Hugo or Institut Français',
            description:
              'Every Marrakech taxi driver knows "Lycée Victor Hugo" and "Institut Français"—use either landmark and check the meter.', //
            landmarkOrStop: 'Lycée Victor Hugo / Place d\'Armes',
          },
        ],
      },
      {
        id: 'riadlaarous-victorhugo-bus',
        mode: 'city-bus',
        label: 'Marrakech Hafila City Bus (Lines 16 & 23 from Bab Doukkala)',
        tag: 'Cheapest',
        price: {
          currency: 'MAD',
          fixed: 5,
          unit: 'per-person',
          priceNote:
            '5 MAD cash to driver; walk 8–10 min west to Bab Doukkala / Bab Doukkala Cimetière for direct Lines 16 and 23 to Place d\'Armes and Lycée Victor Hugo.', //
        },
        durationMinutes: { min: 20, max: 30 },
        distanceKm: 3.1,
        comfort: 2,
        availability: 'daytime-only',
        operatorsOrApps: ['SGTUPM / Marrakech Hafila (formerly Alsa)'], //
        pickupPoint: 'Bab Doukkala / Bab Doukkala Cimetière (8–10 min walk west)',
        dropoffPoint: 'Place d\'Armes / Lycée Victor Hugo',
      },
      {
        id: 'riadlaarous-victorhugo-ride-app',
        mode: 'ride-app',
        label: 'Uber / Roby / InDrive',
        tag: 'No Haggling',
        price: {
          currency: 'MAD',
          min: 22,
          max: 36,
          unit: 'per-ride',
          meterExpected: false,
          priceNote: 'Smooth pickups at Victor Hugo gated residences; watch for school-run congestion around 08:00, 12:00, and 16:30.', //
        },
        durationMinutes: { min: 9, max: 16 },
        distanceKm: 3.0,
        comfort: 4,
        availability: 'frequent',
        operatorsOrApps: ['Uber', 'Roby', 'InDrive'],
        pickupPoint: 'Place Riad Laarous Car Park or Victor Hugo residence',
        dropoffPoint: 'Résidence Victor Hugo / Lycée Victor Hugo or Place Riad Laarous',
      },
      {
        id: 'riadlaarous-victorhugo-walk',
        mode: 'walk',
        label: 'Walk via Bab Doukkala & Guéliz',
        price: {
          currency: 'MAD',
          fixed: 0,
          unit: 'per-person',
        },
        durationMinutes: { min: 34, max: 42 },
        distanceKm: 2.8,
        comfort: 3,
        availability: 'always',
        info: 'Flat sidewalk walk exiting Bab Doukkala and cutting across northern Guéliz onto Avenue de la 4ème DMM.', //
        pickupPoint: 'Place Riad Laarous',
        dropoffPoint: 'Quartier Victor Hugo',
      },
    ],
    categoryNotes: {
      stays: 'Convenient 10-minute taxi link between historic Riad Laarous guesthouses and quiet family residences in Victor Hugo.', //
      eats: 'French bakeries, cafés, and bistros around Institut Français offer a relaxed change of pace from Medina tagines.',
      'things-to-do': 'Links the Medina\'s Dar El Bacha / Riad Laarous quarter with Institut Français cultural programs and cinema.',
      shops: 'Local pharmacies, bookstores, and Guéliz supermarkets along the approach.',
    },
  },
];

// C) Include if researching City-to-City Routes
export const RESEARCHED_CITY_TO_CITY_ROUTES: CityToCityRoute[] = [];
```restore

import type {
  CityTransportProfile,
  NeighborhoodZoneGroup,
  NeighborhoodRoute,
  CityToCityRoute,
} from '../schema';

// A) Include if researching a City Profile
export const RESEARCHED_CITY_PROFILE: Record<string, CityTransportProfile> = {};

// B) Include if researching Neighborhood Zones & Intra-City Routes
export const RESEARCHED_NEIGHBORHOOD_ZONES: NeighborhoodZoneGroup[] = [];

export const RESEARCHED_NEIGHBORHOOD_ROUTES: NeighborhoodRoute[] = [
  // 113. Riad Laarous <-> Targa
  {
    id: 'marrakech:riad-laarous->targa',
    cityId: 'marrakech',
    fromNeighborhood: 'Riad Laarous',
    toNeighborhood: 'Targa',
    bidirectional: true,
    summary:
      'Travels ~6.4 km northwest from Riad Laarous past Bab Doukkala, Guéliz, and Victor Hugo to the leafy western villa suburb of Targa. Metered petit taxis take 14–23 minutes (28–46 MAD day), while direct City Buses 16 and 23 (plus Lines 3 & 10) depart nearby Bab Doukkala for 5 MAD.', //,
    estimatedDistanceKm: 6.4,
    options: [
      {
        id: 'riadlaarous-targa-petit-taxi',
        mode: 'petit-taxi',
        label: 'Beige Petit Taxi (Metered)',
        recommended: true,
        tag: 'Best Overall',
        price: {
          currency: 'MAD',
          min: 28,
          max: 46,
          unit: 'per-ride',
          meterExpected: true,
          priceNote:
            'Metered daytime fare is ~28–44 MAD to Carrefour Targa / Route de Targa. Late at night or in heavy traffic, some Targa drivers drop at Bab Doukkala Gate (8–12 min walk) rather than squeezing down narrow Rue El Gza to Place Riad Laarous.', //
          nightSurchargeNote: '+50% legal surcharge after 20:00 (42–69 MAD metered).',
        },
        durationMinutes: { min: 14, max: 23 },
        distanceKm: 6.7,
        comfort: 3,
        availability: 'always',
        info: 'Exits Riad Laarous via Rue El Gza and Bab Doukkala through Guéliz and Lycée Victor Hugo straight out Route de Targa.',
        pickupPoint: 'Place Riad Laarous Car Park (or Bab Doukkala) / Route de Targa',
        dropoffPoint: 'Carrefour Targa / Villa Gate or Place Riad Laarous Car Park',
        guideSteps: [
          {
            stepNumber: 1,
            title: 'Reference Carrefour Targa or Domaine Targa',
            description:
              'Ask for "Route de Targa / Carrefour Targa, compteur s\'il vous plaît" and show your gated residence pin for the final turn.',
            landmarkOrStop: 'Carrefour Targa / Route de Targa',
          },
        ],
      },
      {
        id: 'riadlaarous-targa-ride-app',
        mode: 'ride-app',
        label: 'Uber / Roby / InDrive',
        tag: 'Best Returning',
        price: {
          currency: 'MAD',
          min: 38,
          max: 66,
          unit: 'per-ride',
          meterExpected: false,
          priceNote: 'Essential when returning from quiet Targa villa cul-de-sacs where cruising cabs rarely pass; pin Place Riad Laarous Car Park.',
        },
        durationMinutes: { min: 15, max: 25 },
        distanceKm: 6.7,
        comfort: 4,
        availability: 'frequent',
        operatorsOrApps: ['Uber', 'Roby', 'InDrive'],
        pickupPoint: 'Place Riad Laarous Car Park or Targa Villa Gate',
        dropoffPoint: 'Targa Residence Gate or Place Riad Laarous',
      },
      {
        id: 'riadlaarous-targa-bus',
        mode: 'city-bus',
        label: 'Marrakech Hafila City Bus (From Bab Doukkala, 8–10 min walk)',
        tag: 'Cheapest',
        price: {
          currency: 'MAD',
          fixed: 5,
          unit: 'per-person',
          priceNote:
            '5 MAD cash to driver. Walk 8–10 min west to Bab Doukkala / Bab Doukkala Cimetière for direct Lines 16 and 23 (plus Lines 3 & 10) out Route de Targa.',
        },
        durationMinutes: { min: 28, max: 46 },
        distanceKm: 6.9,
        comfort: 2,
        availability: 'daytime-only',
        operatorsOrApps: ['SGTUPM / Marrakech Hafila (formerly Alsa)'], //
        pickupPoint: 'Bab Doukkala / Bab Doukkala Cimetière (8–10 min walk)',
        dropoffPoint: 'Carrefour Targa / Domaine Targa / Targa Entrance',
      },
      {
        id: 'riadlaarous-targa-grand-taxi',
        mode: 'grand-taxi',
        label: 'Grand Taxi (For Groups of 4–6)',
        price: {
          currency: 'MAD',
          min: 55,
          max: 95,
          unit: 'per-car',
          meterExpected: false,
          priceNote: 'Negotiated full-car rate for groups or heavy luggage exceeding petit-taxi limits.',
        },
        durationMinutes: { min: 14, max: 23 },
        distanceKm: 6.7,
        comfort: 3,
        availability: 'frequent',
        pickupPoint: 'Bab Doukkala Perimeter / Place Riad Laarous',
        dropoffPoint: 'Targa Villa / Carrefour Targa',
      },
    ],
    categoryNotes: {
      stays: 'Pairs calm Medina townhouse stays in Riad Laarous with spacious gated villa compounds in Targa.',
      eats: 'Casual cafés near Carrefour Targa; return to Riad Laarous/Dar El Bacha or Guéliz for wider evening dining.',
      'things-to-do': 'Targa sits close to the A3/A7 motorway interchange for west-bound day trips.',
      shops: 'Carrefour Targa supermarket serves everyday groceries.',
    },
  },

  // 114. Riad Laarous <-> Sidi Youssef Ben Ali
  {
    id: 'marrakech:riad-laarous->sidi-youssef-ben-ali',
    cityId: 'marrakech',
    fromNeighborhood: 'Riad Laarous',
    toNeighborhood: 'Sidi Youssef Ben Ali',
    bidirectional: true,
    summary:
      'Connects Riad Laarous in the northwestern Medina with Sidi Youssef Ben Ali (SYBA, ~3.6 km to SYBA Market or ~6.8 km south to MACAAL Museum in Al Maaden). Metered petit taxis take 10–24 minutes (18–42 MAD day), while direct City Buses 7 and 9 depart nearby Bab Taghzout for 5 MAD.', //,,
    estimatedDistanceKm: 3.6,
    options: [
      {
        id: 'riadlaarous-syba-petit-taxi',
        mode: 'petit-taxi',
        label: 'Beige Petit Taxi (Metered)',
        recommended: true,
        tag: 'Best Overall',
        price: {
          currency: 'MAD',
          min: 18,
          max: 42,
          unit: 'per-ride',
          meterExpected: true,
          priceNote:
            'Metered daytime fare is ~18–28 MAD to northern SYBA (Bab Aghmat / Souk SYBA) and ~28–42 MAD to MACAAL Museum in Al Maaden.', //
          nightSurchargeNote: '+50% legal surcharge after 20:00 (27–63 MAD metered).',
        },
        durationMinutes: { min: 10, max: 24 },
        distanceKm: 4.2,
        comfort: 3,
        availability: 'always',
        info: 'Loops outside the walls via Bab Taghzout / Bab Debbagh or via Bab Doukkala / Koutoubia down to Bab Aghmat and SYBA.',
        pickupPoint: 'Place Riad Laarous Car Park or SYBA Market / MACAAL',
        dropoffPoint: 'Souk SYBA / MACAAL Museum Gate or Place Riad Laarous Car Park',
        guideSteps: [
          {
            stepNumber: 1,
            title: 'State SYBA Market vs. MACAAL Al Maaden',
            description:
              'Tell the driver "Marché Sidi Youssef Ben Ali" or "Musée MACAAL Al Maaden, compteur s\'il vous plaît."',
            landmarkOrStop: 'Souk SYBA / MACAAL Museum',
          },
        ],
      },
      {
        id: 'riadlaarous-syba-bus',
        mode: 'city-bus',
        label: 'Marrakech Hafila City Bus (Direct Lines 7 & 9 from Bab Taghzout)',
        tag: 'Cheapest',
        price: {
          currency: 'MAD',
          fixed: 5,
          unit: 'per-person',
          priceNote:
            '5 MAD cash to driver. Walk 5–8 min northeast to Bab Taghzout for Line 7 (Sidi Youssef Ben Ali Marché de Gros) or Line 9 (via Bab Aylan / Bab Ghmat / SYBA); alternatively take Line 2 right from Riad Laarous to Koutoubia to transfer.', //,,,
        },
        durationMinutes: { min: 22, max: 35 },
        distanceKm: 4.5,
        comfort: 2,
        availability: 'daytime-only',
        operatorsOrApps: ['SGTUPM / Marrakech Hafila (formerly Alsa)'], //
        pickupPoint: 'Bab Taghzout (5–8 min walk northeast of Riad Laarous)', //
        dropoffPoint: 'Sidi Youssef Ben Ali Marché de Gros / Bab Aghmat', //
      },
      {
        id: 'riadlaarous-syba-ride-app',
        mode: 'ride-app',
        label: 'Uber / Roby / InDrive',
        tag: 'Best for MACAAL Return',
        price: {
          currency: 'MAD',
          min: 25,
          max: 55,
          unit: 'per-ride',
          meterExpected: false,
          priceNote: '25–38 MAD to northern SYBA; 38–55 MAD to MACAAL / Al Maaden (very useful returning from the museum).',
        },
        durationMinutes: { min: 11, max: 24 },
        distanceKm: 4.2,
        comfort: 4,
        availability: 'frequent',
        operatorsOrApps: ['Uber', 'Roby', 'InDrive'],
        pickupPoint: 'Place Riad Laarous Car Park or MACAAL Gate',
        dropoffPoint: 'SYBA / MACAAL or Place Riad Laarous Car Park',
      },
    ],
    categoryNotes: {
      stays: 'Stay in Riad Laarous and visit SYBA / MACAAL during daylight hours rather than lodging inside SYBA.',
      eats: 'Budget neighborhood grills around SYBA Market or the daytime garden café at MACAAL.',
      'things-to-do': 'MACAAL (Museum of African Contemporary Art Al Maaden, open Wed–Sun 10:00–18:00) is an easy 18-minute taxi ride south.',
      shops: 'Local produce markets in SYBA rather than tourist crafts.',
    },
  },

  // 115. Riad Laarous <-> Bab Aylen
  {
    id: 'marrakech:riad-laarous->bab-aylen',
    cityId: 'marrakech',
    fromNeighborhood: 'Riad Laarous',
    toNeighborhood: 'Bab Aylen',
    bidirectional: true,
    summary:
      'Connects northwestern Riad Laarous with the quiet eastern gate of Bab Aylan (Bab Aylen, ~1.8 km across the northern Medina). Walking straight east past Ben Youssef and Ben Salah takes 20–27 minutes, while metered petit taxis and Bab Taghzout buses (Lines 7, 9, 32) loop around the northern walls.', //,
    estimatedDistanceKm: 1.8,
    options: [
      {
        id: 'riadlaarous-babaylen-walk',
        mode: 'walk',
        label: 'Walk East via Ben Youssef & Ben Salah (Daytime)',
        recommended: true,
        tag: 'Best Overall',
        price: {
          currency: 'MAD',
          fixed: 0,
          unit: 'per-person',
        },
        durationMinutes: { min: 20, max: 27 },
        distanceKm: 1.7,
        comfort: 3,
        availability: 'always',
        info: 'Direct east-west stroll past Dar El Bacha edge, Ben Youssef Madrasa, Ben Salah Mosque, and down Triq Bab Aylan to Bab Aylan Gate.', //
        pickupPoint: 'Place Riad Laarous',
        dropoffPoint: 'Bab Aylan Gate / Triq Bab Aylan',
        guideSteps: [
          {
            stepNumber: 1,
            title: 'Head East Past Ben Youssef Madrasa',
            description:
              'Walk 8–10 min east through Riad Laarous and Kaat Benahid to Place Ben Youssef, then continue east past Ben Salah onto Triq Bab Aylan.',
            landmarkOrStop: 'Ben Youssef Madrasa / Ben Salah Mosque',
          },
        ],
        advices: [
          {
            id: 'rlba-night-lanes',
            type: 'night',
            title: 'Take a Taxi Around the Walls After 21:30',
            message:
              'Eastern interior alleys toward Triq Bab Aylan grow very quiet and dimly lit late at night; take a petit taxi via Bab Taghzout and Bab Debbagh after dark.',
          },
        ],
      },
      {
        id: 'riadlaarous-babaylen-petit-taxi',
        mode: 'petit-taxi',
        label: 'Beige Petit Taxi (Northern Rampart Loop)',
        tag: 'With Luggage / Night',
        price: {
          currency: 'MAD',
          min: 12,
          max: 20,
          unit: 'per-ride',
          meterExpected: true,
          priceNote:
            'Metered daytime fare looping around Bab Taghzout, Bab El Khemis, and Bab Debbagh is 12–18 MAD; drops at Bab Aylan Gate or the inner drivable end of Triq Bab Aylan.',
          nightSurchargeNote: '+50% legal surcharge after 20:00 (18–30 MAD metered).',
        },
        durationMinutes: { min: 7, max: 13 },
        distanceKm: 2.6,
        comfort: 3,
        availability: 'always',
        info: 'Fast perimeter loop around the northern and eastern walls without navigating narrow souk lanes with suitcases.',
        pickupPoint: 'Place Riad Laarous Car Park or Bab Aylan Gate',
        dropoffPoint: 'Bab Aylan Gate / Triq Bab Aylan Road End or Place Riad Laarous Car Park',
      },
      {
        id: 'riadlaarous-babaylen-bus',
        mode: 'city-bus',
        label: 'Marrakech Hafila City Bus (Lines 7, 9, 32 from Bab Taghzout)',
        tag: 'Cheapest Transit',
        price: {
          currency: 'MAD',
          fixed: 5,
          unit: 'per-person',
          priceNote: '5 MAD cash to driver; walk 5–8 min north to Bab Taghzout for Lines 7, 9, or 32 circling the eastern walls to Bab Aylan.', //
        },
        durationMinutes: { min: 14, max: 24 },
        distanceKm: 2.7,
        comfort: 2,
        availability: 'daytime-only',
        operatorsOrApps: ['SGTUPM / Marrakech Hafila (formerly Alsa)'], //
        pickupPoint: 'Bab Taghzout (5–8 min walk northeast)', //
        dropoffPoint: 'Bab Aylan Stop', //
      },
      {
        id: 'riadlaarous-babaylen-ride-app',
        mode: 'ride-app',
        label: 'Uber / Roby / InDrive',
        price: {
          currency: 'MAD',
          min: 20,
          max: 32,
          unit: 'per-ride',
          meterExpected: false,
          priceNote: 'Pin Place Riad Laarous Car Park or Bab Aylan Gate / Triq Bab Aylan.',
        },
        durationMinutes: { min: 8, max: 14 },
        distanceKm: 2.6,
        comfort: 4,
        availability: 'frequent',
        operatorsOrApps: ['Uber', 'Roby', 'InDrive'],
        pickupPoint: 'Place Riad Laarous Car Park or Bab Aylan Gate',
        dropoffPoint: 'Bab Aylan Gate or Place Riad Laarous',
      },
    ],
    categoryNotes: {
      stays: 'Both quarters host quiet residential riads off the main tourist circuit.',
      eats: 'Riad Laarous / Dar El Bacha offers more sit-down cafés and restaurants than residential Bab Aylan.',
      'things-to-do': 'Passes Ben Youssef Madrasa, Marrakech Museum, and Bab Debbagh tanneries along the way.',
      shops: 'Local artisan lanes, spice stalls, and everyday neighborhood bakeries.',
    },
  },

  // 116. Riad Laarous <-> Daoudiate
  {
    id: 'marrakech:riad-laarous->daoudiate',
    cityId: 'marrakech',
    fromNeighborhood: 'Riad Laarous',
    toNeighborhood: 'Daoudiate',
    bidirectional: true,
    summary:
      'Short ~3.3 km trip northeast from Riad Laarous past Bab Taghzout and Bab El Khemis into the lively residential and student district of Daoudiate. A metered petit taxi takes 9–16 minutes (16–26 MAD day), while City Bus 2 right from Riad Laarous reaches the Bab Kechich / southern Daoudiate edge for 5 MAD.', //,,
    estimatedDistanceKm: 3.3,
    options: [
      {
        id: 'riadlaarous-daoudiate-petit-taxi',
        mode: 'petit-taxi',
        label: 'Beige Petit Taxi (Metered)',
        recommended: true,
        tag: 'Best Overall',
        price: {
          currency: 'MAD',
          min: 16,
          max: 26,
          unit: 'per-ride',
          meterExpected: true,
          priceNote:
            'Metered daytime fare runs 16–24 MAD. Specify "Daoudiate Wilaya," "Piscine Municipale," or "ENCG" so the driver enters the right unit.',
          nightSurchargeNote: '+50% legal surcharge after 20:00 (24–39 MAD metered).',
        },
        durationMinutes: { min: 9, max: 16 },
        distanceKm: 3.6,
        comfort: 3,
        availability: 'always',
        info: 'Exits north via Bab Taghzout and Bab El Khemis straight onto Avenue Daoudiate.',
        pickupPoint: 'Place Riad Laarous Car Park (or Bab Taghzout) / Avenue Daoudiate',
        dropoffPoint: 'Wilaya / Municipal Pool / ENCG / Al Wahda 4 or Place Riad Laarous',
        guideSteps: [
          {
            stepNumber: 1,
            title: 'Exit via Bab Taghzout or Bab Doukkala',
            description:
              'Request "Daoudiate, compteur s\'il vous plaît" plus your target landmark (Wilaya, Piscine Municipale, or ENCG).',
            landmarkOrStop: 'Wilaya / Municipal Swimming Pool / ENCG',
          },
        ],
      },
      {
        id: 'riadlaarous-daoudiate-ride-app',
        mode: 'ride-app',
        label: 'Uber / Roby / InDrive',
        tag: 'No Haggling',
        price: {
          currency: 'MAD',
          min: 24,
          max: 40,
          unit: 'per-ride',
          meterExpected: false,
          priceNote: 'Smooth pickups at Place Riad Laarous Car Park and Daoudiate\'s wide boulevards.',
        },
        durationMinutes: { min: 10, max: 17 },
        distanceKm: 3.6,
        comfort: 4,
        availability: 'frequent',
        operatorsOrApps: ['Uber', 'Roby', 'InDrive'],
        pickupPoint: 'Place Riad Laarous Car Park or Daoudiate street',
        dropoffPoint: 'Daoudiate Unit Address or Place Riad Laarous Car Park',
      },
      {
        id: 'riadlaarous-daoudiate-bus',
        mode: 'city-bus',
        label: 'Marrakech Hafila City Bus (Line 2 from Riad Laarous, or Lines 4/9/32 nearby)',
        tag: 'Cheapest',
        price: {
          currency: 'MAD',
          fixed: 5,
          unit: 'per-person',
          priceNote:
            '5 MAD cash to driver; Line 2 boards directly at Riad Laarous toward Hôpital Antaki / Bab Kechich (southern Daoudiate edge), or walk 8–10 min to Bab Doukkala for Lines 4, 17, 26, and 32 into central Daoudiate.', //,,
        },
        durationMinutes: { min: 18, max: 30 },
        distanceKm: 3.8,
        comfort: 2,
        availability: 'daytime-only',
        operatorsOrApps: ['SGTUPM / Marrakech Hafila (formerly Alsa)'], //
        pickupPoint: 'Riad Laarous Stop (Line 2) or Bab Doukkala (Lines 4, 17, 26, 32)', //,
        dropoffPoint: 'Bab Kechich / Takadoum / Municipal Swimming Pool / Wilaya', //
      },
    ],
    categoryNotes: {
      stays: 'Easy 10-minute hop connecting Riad Laarous Medina guesthouses with budget Daoudiate apartments.',
      eats: 'Busy student cafés, grills, and bakeries along Avenue Daoudiate.',
      'things-to-do': 'Passes Bab El Khemis Thursday/Sunday flea market en route.',
      shops: 'Supermarkets and neighborhood retail along Avenue Daoudiate.',
    },
  },

  // 117. Riad Laarous <-> Mabrouka
  {
    id: 'marrakech:riad-laarous->mabrouka',
    cityId: 'marrakech',
    fromNeighborhood: 'Riad Laarous',
    toNeighborhood: 'Mabrouka',
    bidirectional: true,
    summary:
      'Connects Riad Laarous with Hay Mabrouka (~4.5 km northwest off Route de Safi near Sidi Ghanem and Izdihar). Metered petit taxis take 12–19 minutes (22–34 MAD day), while City Buses 15 and 16 depart nearby Bab Doukkala for 5 MAD.', //,
    estimatedDistanceKm: 4.5,
    options: [
      {
        id: 'riadlaarous-mabrouka-petit-taxi',
        mode: 'petit-taxi',
        label: 'Beige Petit Taxi (Metered)',
        recommended: true,
        tag: 'Best Overall',
        price: {
          currency: 'MAD',
          min: 22,
          max: 34,
          unit: 'per-ride',
          meterExpected: true,
          priceNote:
            'Metered daytime fare is ~22–32 MAD. Ask for "Hay Mabrouka, Route de Safi" (near Sidi Ghanem / Attijari) and check the meter.',
          nightSurchargeNote: '+50% legal surcharge after 20:00 (33–51 MAD metered).',
        },
        durationMinutes: { min: 12, max: 19 },
        distanceKm: 4.7,
        comfort: 3,
        availability: 'always',
        info: 'Exits Riad Laarous via Bab Doukkala and continues past Majorelle onto Route de Safi into Mabrouka.',
        pickupPoint: 'Place Riad Laarous Car Park or Route de Safi (Mabrouka)',
        dropoffPoint: 'Quartier Mabrouka / Route de Safi or Place Riad Laarous Car Park',
        guideSteps: [
          {
            stepNumber: 1,
            title: 'Reference Route de Safi & Attijari Sidi Ghanem',
            description:
              'Say "Hay Mabrouka, Route de Safi, près d\'Attijari Sidi Ghanem, compteur s\'il vous plaît" and guide the final apartment block on Maps.',
            landmarkOrStop: 'Attijari Sidi Ghanem / Route de Safi',
          },
        ],
      },
      {
        id: 'riadlaarous-mabrouka-ride-app',
        mode: 'ride-app',
        label: 'Uber / Roby / InDrive',
        tag: 'Best for Door-to-Door',
        price: {
          currency: 'MAD',
          min: 28,
          max: 46,
          unit: 'per-ride',
          meterExpected: false,
          priceNote: 'Convenient exact-pin pickups inside Mabrouka\'s quiet apartment streets and at Place Riad Laarous Car Park.',
        },
        durationMinutes: { min: 12, max: 20 },
        distanceKm: 4.7,
        comfort: 4,
        availability: 'frequent',
        operatorsOrApps: ['Uber', 'Roby', 'InDrive'],
        pickupPoint: 'Place Riad Laarous Car Park or Mabrouka residence gate',
        dropoffPoint: 'Mabrouka Apartment Pin or Place Riad Laarous Car Park',
      },
      {
        id: 'riadlaarous-mabrouka-bus',
        mode: 'city-bus',
        label: 'Marrakech Hafila City Bus (Lines 15 & 16 from Bab Doukkala)',
        tag: 'Cheapest',
        price: {
          currency: 'MAD',
          fixed: 5,
          unit: 'per-person',
          priceNote:
            '5 MAD cash to driver; walk 8–10 min west to Bab Doukkala for Line 15 or Line 16 to Sidi Ghanem / Route de Safi (~10 min walk into central Mabrouka).',
        },
        durationMinutes: { min: 28, max: 42 },
        distanceKm: 4.9,
        comfort: 2,
        availability: 'daytime-only',
        operatorsOrApps: ['SGTUPM / Marrakech Hafila (formerly Alsa)'], //
        pickupPoint: 'Bab Doukkala Bus Hub (8–10 min walk west)',
        dropoffPoint: 'Sidi Ghanem / Route de Safi',
      },
    ],
    categoryNotes: {
      stays: 'Easy 15-minute connection between traditional Riad Laarous townhouses and quiet modern apartments in Mabrouka.',
      eats: 'Neighborhood cafés and casual eateries off Route de Safi.',
      'things-to-do': 'Passes Jardin Majorelle en route and sits minutes from Palooza Land and Sidi Ghanem showrooms.',
      shops: 'Nearby Sidi Ghanem design studios and neighborhood mini-markets.',
    },
  },

  // 118. Riad Laarous <-> Massira (1-3)
  {
    id: 'marrakech:riad-laarous->massira-1-3',
    cityId: 'marrakech',
    fromNeighborhood: 'Riad Laarous',
    toNeighborhood: 'Massira (1-3)',
    bidirectional: true,
    summary:
      'Connects Riad Laarous in the northwestern Medina with the western district of Al Massira 1, 2, and 3 (~6.2 km west). A metered petit taxi takes 15–24 minutes (26–42 MAD day), while BRT 1 and Lines 5, 6, 10, and 13 depart nearby Bab Doukkala (and Line 9 at Bab Taghzout) for 5 MAD.', //,,,
    estimatedDistanceKm: 6.2,
    options: [
      {
        id: 'riadlaarous-massira-petit-taxi',
        mode: 'petit-taxi',
        label: 'Beige Petit Taxi (Metered)',
        recommended: true,
        tag: 'Best Overall',
        price: {
          currency: 'MAD',
          min: 26,
          max: 42,
          unit: 'per-ride',
          meterExpected: true,
          priceNote:
            'Metered daytime fare is ~26–34 MAD to Massira 1 and ~34–42 MAD to Massira 3. Specify "Massira 1," "Massira 2," or "Massira 3" upfront.',
          nightSurchargeNote: '+50% legal surcharge after 20:00 (39–63 MAD metered).',
        },
        durationMinutes: { min: 15, max: 24 },
        distanceKm: 6.5,
        comfort: 3,
        availability: 'always',
        info: 'Exits Riad Laarous via Bab Doukkala and continues west past Guéliz / ONCF Station or Menara into Massira 1–3.',
        pickupPoint: 'Place Riad Laarous Car Park (or Bab Doukkala) / Massira 1–3 Boulevards',
        dropoffPoint: 'Banque Populaire Massira 1 / Massira 2 / Terminus Massira 3 or Place Riad Laarous',
        guideSteps: [
          {
            stepNumber: 1,
            title: 'Specify Massira 1, 2, or 3 Before Departure',
            description:
              'For the bustling evening food square and night market, ask for "Massira 1, Banque Populaire, compteur s\'il vous plaît."',
            landmarkOrStop: 'Banque Populaire Massira 1 / Massira 3',
          },
        ],
      },
      {
        id: 'riadlaarous-massira-bus',
        mode: 'city-bus',
        label: 'Marrakech BRT 1 & City Buses (From Bab Doukkala or Bab Taghzout)',
        tag: 'Cheapest',
        price: {
          currency: 'MAD',
          fixed: 5,
          unit: 'per-person',
          priceNote:
            '5 MAD cash to driver. Walk 8–10 min west to Bab Doukkala for electric BRT 1 (every 6–12 min, 06:00–22:00) and Lines 5, 6, 10, 13, OR walk 5–8 min north to Bab Taghzout for Line 9 (Massira 3 Douar Dlam).', //,,,,
        },
        durationMinutes: { min: 28, max: 45 },
        distanceKm: 6.8,
        comfort: 3,
        availability: 'daytime-only',
        operatorsOrApps: ['City Bus Motajadida (BRT 1)', 'SGTUPM / Marrakech Hafila'], //
        pickupPoint: 'Bab Doukkala BRT Hub (8–10 min walk) or Bab Taghzout (Line 9, 5–8 min walk)', //,
        dropoffPoint: 'Massira - Marjane / Banque Populaire Massira 1 / Massira 3',
      },
      {
        id: 'riadlaarous-massira-ride-app',
        mode: 'ride-app',
        label: 'Uber / Roby / InDrive',
        tag: 'Best Evening Return',
        price: {
          currency: 'MAD',
          min: 34,
          max: 56,
          unit: 'per-ride',
          meterExpected: false,
          priceNote: 'Helpful returning to Place Riad Laarous Car Park from Massira 1\'s crowded evening market after buses finish at 22:00.',
        },
        durationMinutes: { min: 15, max: 25 },
        distanceKm: 6.5,
        comfort: 4,
        availability: 'frequent',
        operatorsOrApps: ['Uber', 'Roby', 'InDrive'],
        pickupPoint: 'Place Riad Laarous Car Park or Massira 1–3 side street',
        dropoffPoint: 'Massira 1 Market / Massira 2–3 or Place Riad Laarous Car Park',
      },
    ],
    categoryNotes: {
      stays: 'Stay in Riad Laarous for Medina charm and hop out to Massira 1 for an authentic local evening.',
      eats: 'Massira 1\'s lively square offers very affordable street food, grilled meats, and sweets every evening.',
      'things-to-do': 'Massira 3 connects onward toward the Al Azzouzia intercity coach station.',
      shops: 'Bustling Massira 1 night market and Marjane Route d\'Essaouira (BRT 1 terminus).',
    },
  },
];

// C) Include if researching City-to-City Routes
export const RESEARCHED_CITY_TO_CITY_ROUTES: CityToCityRoute[] = [];
```restore


import type {
  CityTransportProfile,
  NeighborhoodZoneGroup,
  NeighborhoodRoute,
  CityToCityRoute,
} from '../schema';

// A) Include if researching a City Profile
export const RESEARCHED_CITY_PROFILE: Record<string, CityTransportProfile> = {};

// B) Include if researching Neighborhood Zones & Intra-City Routes
export const RESEARCHED_NEIGHBORHOOD_ZONES: NeighborhoodZoneGroup[] = [];

export const RESEARCHED_NEIGHBORHOOD_ROUTES: NeighborhoodRoute[] = [
  // 120. Riad Laarous <-> M'hamid
  {
    id: 'marrakech:riad-laarous->m-hamid',
    cityId: 'marrakech',
    fromNeighborhood: 'Riad Laarous',
    toNeighborhood: 'M\'hamid',
    bidirectional: true,
    summary:
      'Connects northwestern Riad Laarous with M\'hamid beside Menara Airport (~5.9 km southwest). A metered petit taxi from Place Riad Laarous Car Park takes 14–23 minutes (25–40 MAD day), while City Buses 11, 12, and 18 depart nearby Bab Doukkala (8–10 min walk) for 5 MAD.', //,
    estimatedDistanceKm: 5.9,
    options: [
      {
        id: 'riadlaarous-mhamid-petit-taxi',
        mode: 'petit-taxi',
        label: 'Beige Petit Taxi (Metered)',
        recommended: true,
        tag: 'Best Overall',
        price: {
          currency: 'MAD',
          min: 25,
          max: 40,
          unit: 'per-ride',
          meterExpected: true,
          priceNote:
            'Metered daytime fare is ~25–34 MAD to Ancien M\'hamid and ~34–40 MAD to M\'hamid 9. Avoid inflated 70–150 MAD airport quotes near Menara Airport by hailing on Avenue Guemassa; late at night some drivers drop at Bab Doukkala instead of entering Rue El Gza.', //,
          nightSurchargeNote: '+50% legal surcharge after 20:00 (38–60 MAD metered).',
        },
        durationMinutes: { min: 14, max: 23 },
        distanceKm: 6.3,
        comfort: 3,
        availability: 'always',
        info: 'Exits Riad Laarous via Rue El Gza and Bab Doukkala, then continues south past Hivernage, Menara Gardens, and Avenue Guemassa.', //
        pickupPoint: 'Place Riad Laarous Car Park (or Bab Doukkala) / Avenue Guemassa',
        dropoffPoint: 'Ancien M\'hamid / M\'hamid Market / M\'hamid 9 or Place Riad Laarous Car Park',
        guideSteps: [
          {
            stepNumber: 1,
            title: 'Name the Specific M\'hamid Zone & Confirm Meter',
            description:
              'Tell the driver "Ancien M\'hamid," "Marché M\'hamid," or "M\'hamid 9, compteur s\'il vous plaît" (do not confuse with the Saharan town M\'Hamid El Ghizlane).', //
            landmarkOrStop: 'Ancien M\'hamid / Mosquée M\'hamid 9',
          },
        ],
      },
      {
        id: 'riadlaarous-mhamid-bus',
        mode: 'city-bus',
        label: 'Marrakech Hafila City Bus (Lines 11, 12, 18 from Bab Doukkala)',
        tag: 'Cheapest',
        price: {
          currency: 'MAD',
          fixed: 5,
          unit: 'per-person',
          priceNote:
            '5 MAD cash to driver; walk 8–10 min west to Bab Doukkala for Lines 11, 12, or 18 straight to Ancien M\'hamid and M\'hamid 9 (skip Airport Line 19\'s 30 MAD fare).', //
        },
        durationMinutes: { min: 34, max: 48 },
        distanceKm: 6.6,
        comfort: 2,
        availability: 'daytime-only',
        operatorsOrApps: ['SGTUPM / Marrakech Hafila (formerly Alsa)'], //
        pickupPoint: 'Bab Doukkala Bus Hub (8–10 min walk west)',
        dropoffPoint: 'Ancien M\'hamid / Mosquée M\'hamid 9',
      },
      {
        id: 'riadlaarous-mhamid-ride-app',
        mode: 'ride-app',
        label: 'Uber / Roby / InDrive',
        tag: 'Early Flights',
        price: {
          currency: 'MAD',
          min: 34,
          max: 54,
          unit: 'per-ride',
          meterExpected: false,
          priceNote:
            'Reliable early-morning or late-night door-to-pin option; pin Place Riad Laarous Car Park and keep 100m clear of the Menara Airport arrivals gate if using InDrive.',
        },
        durationMinutes: { min: 15, max: 24 },
        distanceKm: 6.3,
        comfort: 4,
        availability: 'frequent',
        operatorsOrApps: ['Uber', 'Roby', 'InDrive'],
        pickupPoint: 'Place Riad Laarous Car Park or M\'hamid residence',
        dropoffPoint: 'M\'hamid Apartment or Place Riad Laarous Car Park',
      },
    ],
    categoryNotes: {
      stays: 'Practical link when splitting a trip between a Riad Laarous Medina stay and an airport-adjacent apartment in M\'hamid.', //
      eats: 'M\'hamid offers authentic street food and local grills at Moroccan neighborhood prices.',
      'things-to-do': 'Passes Menara Gardens along Avenue Guemassa on the way to the Agafay Desert road.',
      shops: 'M\'hamid Central Market and modern mini-markets.',
    },
  },

  // 121. Riad Laarous <-> Socoma
  {
    id: 'marrakech:riad-laarous->socoma',
    cityId: 'marrakech',
    fromNeighborhood: 'Riad Laarous',
    toNeighborhood: 'Socoma',
    bidirectional: true,
    summary:
      'Travels ~6.0 km west from Riad Laarous past Bab Doukkala, ONCF Station, and Iziki to quiet residential Socoma. Metered petit taxis take 14–23 minutes (25–40 MAD day), while direct City Bus 66 departs nearby Bab Doukkala (8–10 min walk) for 5 MAD.', //,
    estimatedDistanceKm: 6.0,
    options: [
      {
        id: 'riadlaarous-socoma-petit-taxi',
        mode: 'petit-taxi',
        label: 'Beige Petit Taxi (Metered)',
        recommended: true,
        tag: 'Best Overall',
        price: {
          currency: 'MAD',
          min: 25,
          max: 40,
          unit: 'per-ride',
          meterExpected: true,
          priceNote:
            'Metered daytime fare is ~25–38 MAD. Ask for "Socoma 1, Mosquée Socoma, compteur s\'il vous plaît."',
          nightSurchargeNote: '+50% legal surcharge after 20:00 (38–60 MAD metered).',
        },
        durationMinutes: { min: 14, max: 23 },
        distanceKm: 6.3,
        comfort: 3,
        availability: 'always',
        info: 'Exits Riad Laarous via Bab Doukkala and continues west past Guéliz, ONCF Station, and Iziki into Socoma.',
        pickupPoint: 'Place Riad Laarous Car Park (or Bab Doukkala) / Mosquée Socoma',
        dropoffPoint: 'Socoma 1 / Mosquée Socoma or Place Riad Laarous Car Park',
        guideSteps: [
          {
            stepNumber: 1,
            title: 'Reference Mosquée Socoma or Hammam Al Fatah',
            description:
              'Socoma uses lot numbers internally; give "Mosquée Socoma" first and guide the final residential turn with Maps.',
            landmarkOrStop: 'Mosquée Socoma',
          },
        ],
      },
      {
        id: 'riadlaarous-socoma-bus',
        mode: 'city-bus',
        label: 'Marrakech Hafila City Bus (Line 66 from Bab Doukkala)',
        tag: 'Cheapest',
        price: {
          currency: 'MAD',
          fixed: 5,
          unit: 'per-person',
          priceNote:
            '5 MAD cash to driver; walk 8–10 min west to Bab Doukkala for direct Line 66 (~35 min ride) straight to Socoma.', //
        },
        durationMinutes: { min: 36, max: 50 },
        distanceKm: 6.6,
        comfort: 2,
        availability: 'daytime-only',
        operatorsOrApps: ['SGTUPM / Marrakech Hafila (formerly Alsa)'], //
        pickupPoint: 'Bab Doukkala Bus Hub (8–10 min walk west)',
        dropoffPoint: 'Socoma / Socoma 1',
      },
      {
        id: 'riadlaarous-socoma-ride-app',
        mode: 'ride-app',
        label: 'Uber / Roby / InDrive',
        tag: 'No Haggling',
        price: {
          currency: 'MAD',
          min: 34,
          max: 56,
          unit: 'per-ride',
          meterExpected: false,
          priceNote: 'Convenient after 22:00 when buses stop, with exact drop-off at Place Riad Laarous Car Park or Lotissement Socoma.',
        },
        durationMinutes: { min: 15, max: 24 },
        distanceKm: 6.3,
        comfort: 4,
        availability: 'frequent',
        operatorsOrApps: ['Uber', 'Roby', 'InDrive'],
        pickupPoint: 'Place Riad Laarous Car Park or Socoma apartment',
        dropoffPoint: 'Socoma 1 / Lotissement Socoma or Place Riad Laarous Car Park',
      },
    ],
    categoryNotes: {
      stays: 'Calm, budget-friendly apartments in Socoma linked to the Medina via Bab Doukkala.',
      eats: 'Modest neighborhood cafés and bakeries.',
      'things-to-do': 'Home to traditional local bathhouses such as Hammam Al Fatah beside Socoma Mosque.',
      shops: 'Everyday neighborhood groceries and pharmacies.',
    },
  },

  // 122. Riad Laarous <-> Iziki
  {
    id: 'marrakech:riad-laarous->iziki',
    cityId: 'marrakech',
    fromNeighborhood: 'Riad Laarous',
    toNeighborhood: 'Iziki',
    bidirectional: true,
    summary:
      'Connects Riad Laarous with the western market and residential quarter of Iziki (~5.2 km west). A metered petit taxi takes 12–20 minutes (24–38 MAD day), while high-frequency BRT 1 buses run every 6–12 minutes from nearby Bab Doukkala (8–10 min walk) for 5 MAD.', //,
    estimatedDistanceKm: 5.2,
    options: [
      {
        id: 'riadlaarous-iziki-petit-taxi',
        mode: 'petit-taxi',
        label: 'Beige Petit Taxi (Metered)',
        recommended: true,
        tag: 'Best Overall',
        price: {
          currency: 'MAD',
          min: 24,
          max: 38,
          unit: 'per-ride',
          meterExpected: true,
          priceNote:
            'Metered daytime fare is ~24–36 MAD. Ask for "Rond-Point Iziki, Avenue d\'Essaouira" or "Boulevard Laâyoune."',
          nightSurchargeNote: '+50% legal surcharge after 20:00 (36–57 MAD metered).',
        },
        durationMinutes: { min: 12, max: 20 },
        distanceKm: 5.5,
        comfort: 3,
        availability: 'always',
        info: 'Exits Riad Laarous via Bab Doukkala and continues straight west via Guéliz and ONCF Station onto Avenue d\'Essaouira.',
        pickupPoint: 'Place Riad Laarous Car Park (or Bab Doukkala) / Rond-Point Iziki',
        dropoffPoint: 'Rond-Point Iziki / Avenue de Laâyoune or Place Riad Laarous Car Park',
        guideSteps: [
          {
            stepNumber: 1,
            title: 'Aim for Rond-Point Iziki or Boulevard Laâyoune',
            description:
              'Ask for "Iziki, Avenue d\'Essaouira" for the BRT/market corridor or "Boulevard Laâyoune" for southern blocks, and verify the meter.',
            landmarkOrStop: 'Rond-Point Iziki',
          },
        ],
      },
      {
        id: 'riadlaarous-iziki-bus',
        mode: 'city-bus',
        label: 'Marrakech BRT 1 & City Buses (From Bab Doukkala)',
        tag: 'Cheapest & Frequent',
        price: {
          currency: 'MAD',
          fixed: 5,
          unit: 'per-person',
          priceNote:
            '5 MAD cash to driver; walk 8–10 min west to Bab Doukkala for electric BRT 1 (every 6–12 min, 06:00–22:00) or Lines 5, 6, 22, 27, 43, and 66 straight to Iziki.', //
        },
        durationMinutes: { min: 24, max: 36 },
        distanceKm: 5.7,
        comfort: 3,
        availability: 'daytime-only',
        operatorsOrApps: ['City Bus Motajadida (BRT 1)', 'SGTUPM / Marrakech Hafila'], //
        pickupPoint: 'Bab Doukkala BRT / Bus Hub (8–10 min walk west)',
        dropoffPoint: 'Iziki BRT Stop / Avenue de Laâyoune',
      },
      {
        id: 'riadlaarous-iziki-ride-app',
        mode: 'ride-app',
        label: 'Uber / Roby / InDrive',
        tag: 'No Haggling',
        price: {
          currency: 'MAD',
          min: 30,
          max: 48,
          unit: 'per-ride',
          meterExpected: false,
          priceNote: 'Smooth pickup at Place Riad Laarous Car Park or Rond-Point Iziki without meter negotiation.',
        },
        durationMinutes: { min: 13, max: 21 },
        distanceKm: 5.5,
        comfort: 4,
        availability: 'frequent',
        operatorsOrApps: ['Uber', 'Roby', 'InDrive'],
        pickupPoint: 'Place Riad Laarous Car Park or Rond-Point Iziki',
        dropoffPoint: 'Iziki / Avenue de Laâyoune or Place Riad Laarous Car Park',
      },
    ],
    advices: [
      {
        id: 'rliz-market-pockets',
        type: 'safety',
        title: 'Mind Pockets in Crowded Iziki Produce Markets',
        message:
          'Keep phones and cash zipped inside busy Iziki market lanes and avoid unfamiliar side alleys after dark.',
      },
    ],
    categoryNotes: {
      stays: 'Working-class residential blocks; stay in Riad Laarous and visit Iziki by day via BRT 1.',
      eats: 'Cheap neighborhood snacks and cafés around Souika and Boulevard Laâyoune.',
      'things-to-do': 'Non-touristy local market district.',
      shops: 'Known for discount fresh produce and household markets.',
    },
  },

  // 123. Riad Laarous <-> Azli
  {
    id: 'marrakech:riad-laarous->azli',
    cityId: 'marrakech',
    fromNeighborhood: 'Riad Laarous',
    toNeighborhood: 'Azli',
    bidirectional: true,
    summary:
      'Travels ~5.4 km west-southwest from Riad Laarous past Bab Doukkala and Menara to Azli (Souk Azli / Avenue Laâyoune) and Azli Sud. Metered petit taxis take 13–21 minutes (24–38 MAD day), while City Buses 6, 14, 27, and 66 depart nearby Bab Doukkala for 5 MAD.', //,
    estimatedDistanceKm: 5.4,
    options: [
      {
        id: 'riadlaarous-azli-petit-taxi',
        mode: 'petit-taxi',
        label: 'Beige Petit Taxi (Metered)',
        recommended: true,
        tag: 'Best Overall',
        price: {
          currency: 'MAD',
          min: 24,
          max: 38,
          unit: 'per-ride',
          meterExpected: true,
          priceNote:
            'Metered daytime fare is ~24–36 MAD. Specify "Souk Azli / Avenue Laâyoune" or "Azli Sud, Mosquée Azli Sud" before boarding.',
          nightSurchargeNote: '+50% legal surcharge after 20:00 (36–57 MAD metered).',
        },
        durationMinutes: { min: 13, max: 21 },
        distanceKm: 5.7,
        comfort: 3,
        availability: 'always',
        info: 'Exits via Bab Doukkala and drives past Guéliz, ONCF Station, and Menara to Souk Azli / Avenue Laâyoune.',
        pickupPoint: 'Place Riad Laarous Car Park (or Bab Doukkala) / Avenue Laâyoune (Azli)',
        dropoffPoint: 'Souk Azli / Mosquée Azli Sud or Place Riad Laarous Car Park',
        guideSteps: [
          {
            stepNumber: 1,
            title: 'Distinguish Azli From Azli Sud',
            description:
              'State "Souk Azli / Avenue Laâyoune" for north Azli or "Azli Sud, Mosquée Azli Sud" for the southern blocks plus "compteur s\'il vous plaît."',
            landmarkOrStop: 'Souk Azli / Mosquée Azli Sud',
          },
        ],
      },
      {
        id: 'riadlaarous-azli-bus',
        mode: 'city-bus',
        label: 'Marrakech Hafila City Bus (Lines 6, 14, 27, 66 from Bab Doukkala)',
        tag: 'Cheapest',
        price: {
          currency: 'MAD',
          fixed: 5,
          unit: 'per-person',
          priceNote:
            '5 MAD cash to driver; walk 8–10 min west to Bab Doukkala for Lines 6, 27, or 66 (stopping at Souk Azli) or Line 14 to Azli Sud.', //
        },
        durationMinutes: { min: 26, max: 40 },
        distanceKm: 6.0,
        comfort: 2,
        availability: 'daytime-only',
        operatorsOrApps: ['SGTUPM / Marrakech Hafila (formerly Alsa)'], //
        pickupPoint: 'Bab Doukkala Bus Hub (8–10 min walk west)',
        dropoffPoint: 'Souk Azli (Lines 6, 27, 66) or Mosquée Azli Sud (Line 14)',
      },
      {
        id: 'riadlaarous-azli-ride-app',
        mode: 'ride-app',
        label: 'Uber / Roby / InDrive',
        tag: 'No Haggling',
        price: {
          currency: 'MAD',
          min: 32,
          max: 50,
          unit: 'per-ride',
          meterExpected: false,
          priceNote: 'Convenient door-to-square rides pinning Place Riad Laarous Car Park and Avenue Laâyoune.',
        },
        durationMinutes: { min: 13, max: 22 },
        distanceKm: 5.7,
        comfort: 4,
        availability: 'frequent',
        operatorsOrApps: ['Uber', 'Roby', 'InDrive'],
        pickupPoint: 'Place Riad Laarous Car Park or Avenue Laâyoune (Azli)',
        dropoffPoint: 'Azli / Azli Sud or Place Riad Laarous Car Park',
      },
    ],
    categoryNotes: {
      stays: 'Calm, flat local apartment rentals in Azli connected straight to the Medina via Bab Doukkala.',
      eats: 'Neighborhood cafés and Moroccan restaurants at everyday local prices.',
      'things-to-do': 'Residential area; South Azli sits close to Route d\'Amizmiz resorts.',
      shops: 'Souk Azli, bakeries, pharmacies, and produce shops along Avenue Laâyoune.',
    },
  },

  // 124. Kaat Benahid <-> Guéliz
  {
    id: 'marrakech:kaat-benahid->gueliz',
    cityId: 'marrakech',
    fromNeighborhood: 'Kaat Benahid',
    toNeighborhood: 'Guéliz',
    bidirectional: true,
    summary:
      'Connects historic Kaat Benahid (around Ben Youssef Madrasa in the car-free northern Medina) with modern Ville Nouvelle (Guéliz — Place du 16 Novembre, Carré Eden, ONCF Train Station, ~2.9 km west). Walk 3–7 minutes out to Place El Moukef for a metered petit taxi (10–16 min, 15–24 MAD day).', //,,
    estimatedDistanceKm: 2.9,
    options: [
      {
        id: 'kaatbenahid-gueliz-petit-taxi',
        mode: 'petit-taxi',
        label: 'Walk to Place El Moukef + Beige Petit Taxi (Metered)',
        recommended: true,
        tag: 'Best Overall',
        price: {
          currency: 'MAD',
          min: 15,
          max: 24,
          unit: 'per-ride',
          meterExpected: true,
          priceNote:
            'Metered daytime fare from Place El Moukef or Place Riad Laarous to Place du 16 Novembre / Carré Eden is ~15–22 MAD (~20–26 MAD to ONCF Station). Parked cabs at Place El Moukef and Carré Eden routinely quote 40–60 MAD flat—walk 100m onto a main avenue if refused.', //,
          nightSurchargeNote: '+50% legal surcharge after 20:00 (23–36 MAD metered).',
        },
        durationMinutes: { min: 13, max: 23 },
        distanceKm: 3.4,
        comfort: 3,
        availability: 'always',
        info: 'Includes a 3–7 min walk (250–450m) between your Kaat Benahid riad and Place El Moukef (Naji Parking), then a 10–16 min drive via Bab El Khemis and Bab Doukkala onto Avenue Mohammed V.', //,
        pickupPoint: 'Place El Moukef (Naji Parking) or Avenue Mohammed V (Guéliz)', //
        dropoffPoint: 'Place du 16 Novembre / Carré Eden / ONCF Station or Place El Moukef',
        guideSteps: [
          {
            stepNumber: 1,
            title: 'Walk 3–7 Minutes Out to Place El Moukef',
            description:
              'Cars cannot enter Kaat Benahid\'s interior derbs; walk out past Ben Youssef to Place El Moukef (Naji Parking) or west to Place Riad Laarous.', //,
            landmarkOrStop: 'Place El Moukef (Naji Parking)', //
          },
          {
            stepNumber: 2,
            title: 'Hail a Moving Petit Taxi & Ask for the Meter',
            description:
              'Say "Place du 16 Novembre / Carré Eden, compteur s\'il vous plaît" (or "Place El Moukef, Ben Youssef" on the return from Guéliz).', //
          },
        ],
        advices: [
          {
            id: 'kbg-moukef-luggage',
            type: 'luggage',
            title: 'Book a Riad Porter for Suitcases',
            message:
              'If departing Kaat Benahid for the ONCF Train Station in Guéliz with rolling bags, ask your riad to send a handcart porter to Place El Moukef (20–40 MAD tip).', //
          },
        ],
      },
      {
        id: 'kaatbenahid-gueliz-ride-app',
        mode: 'ride-app',
        label: 'Uber / Roby / InDrive (From Place El Moukef)',
        tag: 'No Haggling',
        price: {
          currency: 'MAD',
          min: 24,
          max: 38,
          unit: 'per-ride',
          meterExpected: false,
          priceNote:
            'Always pin Place El Moukef (Naji Parking) or Place Riad Laarous Car Park—never pin an interior Kaat Benahid riad address.', //
        },
        durationMinutes: { min: 14, max: 24 },
        distanceKm: 3.4,
        comfort: 4,
        availability: 'frequent',
        operatorsOrApps: ['Uber', 'Roby', 'InDrive'],
        pickupPoint: 'Place El Moukef (Naji Parking) or Guéliz address',
        dropoffPoint: 'Carré Eden / ONCF Station or Place El Moukef',
      },
      {
        id: 'kaatbenahid-gueliz-walk',
        mode: 'walk',
        label: 'Walk via Dar El Bacha, Bab Doukkala & Rue de la Liberté',
        tag: 'Cheapest',
        price: {
          currency: 'MAD',
          fixed: 0,
          unit: 'per-person',
        },
        durationMinutes: { min: 34, max: 44 },
        distanceKm: 2.9,
        comfort: 3,
        availability: 'always',
        info: 'Flat ~35–45 min walk west across the northern Medina past Dar El Bacha, through Bab Doukkala Gate, and up Rue de la Liberté into central Guéliz.', //
        pickupPoint: 'Place Ben Youssef / Kaat Benahid',
        dropoffPoint: 'Place du 16 Novembre / Carré Eden (Guéliz)',
      },
      {
        id: 'kaatbenahid-gueliz-bus',
        mode: 'city-bus',
        label: 'Walk to Bab Doukkala + Marrakech Hafila Bus',
        price: {
          currency: 'MAD',
          fixed: 5,
          unit: 'per-person',
          priceNote:
            '5 MAD cash to driver after a 12–15 min walk west to Bab Doukkala (BRT 1 & Lines 1, 11, 12, 18); avoid Airport Line 19 (30 MAD).',
        },
        durationMinutes: { min: 25, max: 36 },
        distanceKm: 3.2,
        comfort: 2,
        availability: 'daytime-only',
        operatorsOrApps: ['SGTUPM / Marrakech Hafila (formerly Alsa)'], //
        pickupPoint: 'Bab Doukkala Bus Hub (12–15 min walk west)',
        dropoffPoint: 'Place du 16 Novembre / Carré Eden / ONCF Station',
      },
    ],
    categoryNotes: {
      stays: 'Great contrast if moving from a centuries-old Kaat Benahid riad to a modern Guéliz hotel near the ONCF Train Station.', //
      eats: 'Easy 15-minute door-to-door taxi hop to Guéliz licensed restaurants and evening terraces.',
      'things-to-do': 'Links Ben Youssef Madrasa and Marrakech Museum with Théâtre Royal and Guéliz galleries.', //
      shops: 'Transition from northern Medina souks to fixed-price Guéliz boutiques and Carré Eden.',
    },
  },

  // 125. Kaat Benahid <-> Hivernage
  {
    id: 'marrakech:kaat-benahid->hivernage',
    cityId: 'marrakech',
    fromNeighborhood: 'Kaat Benahid',
    toNeighborhood: 'Hivernage',
    bidirectional: true,
    summary:
      'Connects interior Kaat Benahid (Ben Youssef area) with Hivernage\'s resort hotels, lounges, and Menara Mall (~3.3 km southwest). Walk 3–7 minutes out to Place El Moukef for a metered petit taxi (12–18 min drive, 16–26 MAD day), or walk ~40 minutes past Jemaa el-Fna and Koutoubia.', //,
    estimatedDistanceKm: 3.3,
    options: [
      {
        id: 'kaatbenahid-hivernage-petit-taxi',
        mode: 'petit-taxi',
        label: 'Walk to Place El Moukef + Beige Petit Taxi (Metered)',
        recommended: true,
        tag: 'Best Overall',
        price: {
          currency: 'MAD',
          min: 16,
          max: 26,
          unit: 'per-ride',
          meterExpected: true,
          priceNote:
            'Metered daytime fare is ~16–24 MAD. Watch out outside Hivernage nightclubs and luxury hotels after midnight where parked taxis demand 50–100 MAD flat—step onto Avenue Mohammed VI to flag a moving cab.', //
          nightSurchargeNote: '+50% legal surcharge after 20:00 (24–39 MAD metered).',
        },
        durationMinutes: { min: 15, max: 25 },
        distanceKm: 3.8,
        comfort: 3,
        availability: 'always',
        info: 'Walk out to Place El Moukef (or Place Riad Laarous), then loop around Bab Doukkala and Bab Nkob onto Avenue Mohammed VI.',
        pickupPoint: 'Place El Moukef (Naji Parking) or Avenue Mohammed VI (Hivernage)', //
        dropoffPoint: 'Hivernage Hotel / Menara Mall or Place El Moukef',
        guideSteps: [
          {
            stepNumber: 1,
            title: 'Have Your Kaat Benahid Riad Pin Ready for Late Returns',
            description:
              'When returning from Hivernage after 22:00, tell the driver "Place El Moukef, Ben Youssef" and follow your offline riad map for the final 3–7 minute walk.', //
            landmarkOrStop: 'Place El Moukef (Ben Youssef Side)',
          },
        ],
        advices: [
          {
            id: 'kbh-night-alleys',
            type: 'night',
            title: 'Use Place El Moukef Late at Night Instead of Walking Through Souks',
            message:
              'Central souk shutters close around 21:00–22:00, turning the walk from Jemaa el-Fna to Kaat Benahid dark and confusing—take a taxi to Place El Moukef after dinner.',
          },
        ],
      },
      {
        id: 'kaatbenahid-hivernage-ride-app',
        mode: 'ride-app',
        label: 'Uber / Roby / InDrive',
        tag: 'Late Night Option',
        price: {
          currency: 'MAD',
          min: 25,
          max: 42,
          unit: 'per-ride',
          meterExpected: false,
          priceNote: 'Often half the price of stationary Hivernage nightclub taxis after midnight; pin Place El Moukef.',
        },
        durationMinutes: { min: 15, max: 26 },
        distanceKm: 3.8,
        comfort: 4,
        availability: 'frequent',
        operatorsOrApps: ['Uber', 'Roby', 'InDrive'],
        pickupPoint: 'Place El Moukef (Naji Parking) or Hivernage side street',
        dropoffPoint: 'Hivernage Venue or Place El Moukef',
      },
      {
        id: 'kaatbenahid-hivernage-walk',
        mode: 'walk',
        label: 'Walk via Jemaa el-Fna, Koutoubia & Bab Jdid',
        tag: 'Cheapest',
        price: {
          currency: 'MAD',
          fixed: 0,
          unit: 'per-person',
        },
        durationMinutes: { min: 36, max: 46 },
        distanceKm: 3.2,
        comfort: 3,
        availability: 'daytime-only',
        info: 'Vibrant daytime walk south through the souks to Jemaa el-Fna, past Koutoubia Mosque, and through Bab Jdid past La Mamounia into Hivernage.',
        pickupPoint: 'Place Ben Youssef / Kaat Benahid',
        dropoffPoint: 'Avenue Echouhada / Menara Mall (Hivernage)',
      },
      {
        id: 'kaatbenahid-hivernage-bus',
        mode: 'city-bus',
        label: 'Walk to Koutoubia / Bab Doukkala + City Bus',
        price: {
          currency: 'MAD',
          fixed: 5,
          unit: 'per-person',
          priceNote: '5 MAD cash to driver after a 12–15 min walk to Bab Doukkala or Arset El Bilk (Lines 11, 12, 18, 20; avoid Line 19\'s 30 MAD fare).',
        },
        durationMinutes: { min: 28, max: 42 },
        distanceKm: 3.7,
        comfort: 2,
        availability: 'daytime-only',
        operatorsOrApps: ['SGTUPM / Marrakech Hafila (formerly Alsa)'], //
        pickupPoint: 'Bab Doukkala or Arset El Bilk (12–15 min walk)',
        dropoffPoint: 'Menara Mall / Avenue Mohammed VI',
      },
    ],
    categoryNotes: {
      stays: 'Pairs an authentic historic Kaat Benahid riad with an Hivernage resort hotel; book a riad porter for Place El Moukef.',
      eats: 'Hivernage is the top nearby destination for late-night cocktails and upscale dining; ride to Place El Moukef on return.',
      'things-to-do': 'Connects Ben Youssef Madrasa and Maison de la Photographie with La Mamounia gardens and Menara Gardens.',
      shops: 'Menara Mall (Carrefour supermarket) is a 15-minute cab hop from Place El Moukef.',
    },
  },

  // 126. Kaat Benahid <-> Majorelle
  {
    id: 'marrakech:kaat-benahid->majorelle',
    cityId: 'marrakech',
    fromNeighborhood: 'Kaat Benahid',
    toNeighborhood: 'Majorelle',
    bidirectional: true,
    summary:
      'Links Kaat Benahid beside Ben Youssef Madrasa with Jardin Majorelle and Musée Yves Saint Laurent (~2.3 km northwest). Walking takes 26–34 minutes via Dar El Bacha and Bab Doukkala, while a metered petit taxi from Place El Moukef takes 7–12 minutes drive (12–20 MAD day).', //,,
    estimatedDistanceKm: 2.3,
    options: [
      {
        id: 'kaatbenahid-majorelle-petit-taxi',
        mode: 'petit-taxi',
        label: 'Walk to Place El Moukef + Beige Petit Taxi (Metered)',
        recommended: true,
        tag: 'Best Overall',
        price: {
          currency: 'MAD',
          min: 12,
          max: 20,
          unit: 'per-ride',
          meterExpected: true,
          priceNote:
            'Metered daytime fare from Place El Moukef or Place Riad Laarous is ~12–18 MAD. Stationary cabs at both Place El Moukef and Jardin Majorelle gate routinely demand 40–70 MAD flat—walk 5–10 min west of Majorelle onto Boulevard Yaacoub El Mansour to hail a moving cab back.', //
          nightSurchargeNote: '+50% legal surcharge after 20:00 (18–30 MAD metered).',
        },
        durationMinutes: { min: 10, max: 18 },
        distanceKm: 2.7,
        comfort: 3,
        availability: 'always',
        info: 'Walk 3–7 min to Place El Moukef (or 8 min to Place Riad Laarous), then ride 7–12 min via Bab El Khemis and Bab Doukkala to Rue Yves Saint Laurent.', //
        pickupPoint: 'Place El Moukef (Naji Parking) or Boulevard Yaacoub El Mansour (near Majorelle)', //
        dropoffPoint: 'Rue Yves Saint Laurent (Jardin Majorelle) or Place El Moukef',
        guideSteps: [
          {
            stepNumber: 1,
            title: 'Book Your Majorelle QR Entry Ticket Online First',
            description:
              'Jardin Majorelle tickets are online-only with timed entry slots—secure your QR code before heading out from Kaat Benahid.',
            landmarkOrStop: 'Jardin Majorelle Entrance',
          },
          {
            stepNumber: 2,
            title: 'Walk West of Majorelle Gate Before Requesting Return Rides',
            description:
              'Avoid parked taxis and InDrive pickups right at the Majorelle gate; walk 5–10 minutes west toward Boulevard Yaacoub El Mansour first.',
            landmarkOrStop: 'Boulevard Yaacoub El Mansour',
          },
        ],
      },
      {
        id: 'kaatbenahid-majorelle-walk',
        mode: 'walk',
        label: 'Walk via Dar El Bacha, Bab Doukkala & Avenue Yacoub El Marini',
        tag: 'Cheapest & No Haggling',
        price: {
          currency: 'MAD',
          fixed: 0,
          unit: 'per-person',
        },
        durationMinutes: { min: 26, max: 34 }, //
        distanceKm: 2.3,
        comfort: 3,
        availability: 'always',
        info: 'Flat ~25–30 minute walk west past Le Jardin Secret, Dar El Bacha, and Bab Doukkala Gate straight up Avenue Yacoub El Marini to Jardin Majorelle.', //
        pickupPoint: 'Place Ben Youssef / Kaat Benahid',
        dropoffPoint: 'Jardin Majorelle (Rue Yves Saint Laurent)',
      },
      {
        id: 'kaatbenahid-majorelle-ride-app',
        mode: 'ride-app',
        label: 'Uber / Roby / InDrive',
        tag: 'No Haggling',
        price: {
          currency: 'MAD',
          min: 20,
          max: 35,
          unit: 'per-ride',
          meterExpected: false,
          priceNote: 'Pin Place El Moukef (Naji Parking) outbound, and walk 5–10 min west of Jardin Majorelle before ordering InDrive back.', //
        },
        durationMinutes: { min: 11, max: 19 },
        distanceKm: 2.7,
        comfort: 4,
        availability: 'frequent',
        operatorsOrApps: ['Uber', 'Roby', 'InDrive'],
        pickupPoint: 'Place El Moukef (Naji Parking) or Boulevard Yaacoub El Mansour',
        dropoffPoint: 'Rue Yves Saint Laurent or Place El Moukef',
      },
    ],
    categoryNotes: {
      stays: 'Kaat Benahid riads sit ~25–30 min on foot from Jardin Majorelle—great for early 08:00 timed entries.', //
      eats: 'Pair morning Kaat Benahid sightseeing with lunch cafés on Rue Yves Saint Laurent.',
      'things-to-do': 'Top northern Medina cultural pairing: Ben Youssef Madrasa & Almoravid Koubba + Jardin Majorelle & Musée Yves Saint Laurent (closed Wednesdays).',
      shops: '33 Rue Majorelle offers curated modern Moroccan design opposite the garden.',
    },
  },

  // 127. Kaat Benahid <-> Palmeraie
  {
    id: 'marrakech:kaat-benahid->palmeraie',
    cityId: 'marrakech',
    fromNeighborhood: 'Kaat Benahid',
    toNeighborhood: 'Palmeraie',
    bidirectional: true,
    summary:
      'Kaat Benahid sits on the northeastern side of the Medina, making Place El Moukef / Bab Debbagh the closest historic launchpad to the Palmeraie resorts (~7.8 km northeast). Walk 3–8 minutes out to Place El Moukef or Bab Debbagh for a negotiated grand taxi or Uber VTC (70–150 MAD), while buses from Bab Debbagh reach only the outer edge for 5 MAD.', //,,,
    estimatedDistanceKm: 7.8,
    options: [
      {
        id: 'kaatbenahid-palmeraie-grand-taxi',
        mode: 'grand-taxi',
        label: 'Walk to Place El Moukef / Bab Debbagh + Private Grand Taxi',
        recommended: true,
        tag: 'Best Overall',
        price: {
          currency: 'MAD',
          min: 70,
          max: 150,
          unit: 'per-car',
          meterExpected: false,
          priceNote:
            'No meter; agree the full car fare upfront (70–100 MAD to inner Palmeraie, 110–150 MAD to deeper resorts). Hotel-called taxis returning from Palmeraie resorts routinely quote 150–200 MAD.',
          nightSurchargeNote: 'Expect 140–200 MAD after 20:00 or for unpaved villa lanes.',
        },
        durationMinutes: { min: 18, max: 32 },
        distanceKm: 8.8,
        comfort: 4,
        availability: 'always',
        info: 'Walk 3–8 min out to Place El Moukef or Bab Debbagh, then drive straight east-northeast along Route de Fès / Circuit de la Palmeraie.', //
        pickupPoint: 'Place El Moukef / Bab Debbagh or Palmeraie Resort Gate', //
        dropoffPoint: 'Named Palmeraie Resort / Exact Villa Pin or Place El Moukef',
        guideSteps: [
          {
            stepNumber: 1,
            title: 'Walk Out to Place El Moukef or Bab Debbagh',
            description:
              'Meet your driver at Place El Moukef (Naji Parking) or Bab Debbagh, ignore any tannery mint touts at Bab Debbagh, and confirm the resort pin before departing.', //
            landmarkOrStop: 'Place El Moukef / Bab Debbagh',
          },
        ],
      },
      {
        id: 'kaatbenahid-palmeraie-ride-app',
        mode: 'ride-app',
        label: 'Uber (Licensed VTC) or InDrive (From Place El Moukef / Bab Debbagh)',
        tag: 'No Haggling',
        price: {
          currency: 'MAD',
          min: 65,
          max: 140,
          unit: 'per-ride',
          meterExpected: false,
          priceNote:
            'Uber dispatches licensed VTC vans smoothly from Place El Moukef or Bab Debbagh; return availability deep inside Palmeraie can be sparse with longer waits.',
        },
        durationMinutes: { min: 18, max: 34 },
        distanceKm: 8.8,
        comfort: 4,
        availability: 'limited',
        operatorsOrApps: ['Uber', 'InDrive'],
        pickupPoint: 'Place El Moukef / Bab Debbagh or Resort Gate',
        dropoffPoint: 'Palmeraie Resort / Villa or Place El Moukef',
      },
      {
        id: 'kaatbenahid-palmeraie-petit-taxi',
        mode: 'petit-taxi',
        label: 'Beige Petit Taxi (Inner Palmeraie Edge Only)',
        price: {
          currency: 'MAD',
          min: 50,
          max: 100,
          unit: 'per-ride',
          meterExpected: false,
          priceNote: 'Drivers may negotiate 50–100 MAD to the closer Bab Atlas / Route de Fès edge, but frequently refuse outer Palmeraie resorts beyond city limits.',
        },
        durationMinutes: { min: 16, max: 28 },
        distanceKm: 7.5,
        comfort: 3,
        availability: 'limited',
        pickupPoint: 'Place El Moukef / Bab Debbagh',
        dropoffPoint: 'Inner Palmeraie / Route de Fès Edge',
      },
      {
        id: 'kaatbenahid-palmeraie-bus',
        mode: 'city-bus',
        label: 'Marrakech Hafila City Bus (From Bab Taghzout / Bab Debbagh — Edge Only)',
        tag: 'Cheapest',
        price: {
          currency: 'MAD',
          fixed: 5,
          unit: 'per-person',
          priceNote:
            '5 MAD cash to driver; walk ~10 min to Bab Taghzout (Line 2 to Aïn Itti, Line 32 to Dar Tounsi / Atacadão) or Bab Debbagh edge. Reaches only outer main roads, not interior resort compounds.', //
        },
        durationMinutes: { min: 28, max: 45 },
        distanceKm: 8.5,
        comfort: 2,
        availability: 'daytime-only',
        operatorsOrApps: ['SGTUPM / Marrakech Hafila (formerly Alsa)'], //
        pickupPoint: 'Bab Taghzout or Bab Debbagh (8–12 min walk)', //
        dropoffPoint: 'Aïn Itti / Dar Tounsi (Outer Palmeraie Edge)', //
      },
    ],
    categoryNotes: {
      stays: 'Arrange a riad porter at Place El Moukef when transferring luggage out to a Palmeraie resort.', //
      eats: 'Palmeraie resort dining requires pre-arranged return transport; book your driver before dinner.',
      'things-to-do': 'Quad-biking and camel-ride tours in Palmeraie normally collect Kaat Benahid guests at Place El Moukef or Bab Debbagh.', //
      shops: 'Pick up souk gifts around Ben Youssef before heading out to Palmeraie.',
    },
  },
];

// C) Include if researching City-to-City Routes
export const RESEARCHED_CITY_TO_CITY_ROUTES: CityToCityRoute[] = [];
```restore


import type {
  CityTransportProfile,
  NeighborhoodZoneGroup,
  NeighborhoodRoute,
  CityToCityRoute,
} from '../schema';

// A) Include if researching a City Profile
export const RESEARCHED_CITY_PROFILE: Record<string, CityTransportProfile> = {};

// B) Include if researching Neighborhood Zones & Intra-City Routes
export const RESEARCHED_NEIGHBORHOOD_ZONES: NeighborhoodZoneGroup[] = [];

export const RESEARCHED_NEIGHBORHOOD_ROUTES: NeighborhoodRoute[] = [
  // 128. Kaat Benahid <-> Semlalia
  {
    id: 'marrakech:kaat-benahid->semlalia',
    cityId: 'marrakech',
    fromNeighborhood: 'Kaat Benahid',
    toNeighborhood: 'Semlalia',
    bidirectional: true,
    summary:
      'Connects interior Kaat Benahid (Ben Youssef Madrasa area) with the quiet residential and university district of Semlalia (~3.4 km northwest). Walk 3–7 minutes out to Place El Moukef (or west to Place Riad Laarous) for a metered petit taxi (10–16 min drive, 16–26 MAD day).', //,
    estimatedDistanceKm: 3.4,
    options: [
      {
        id: 'kaatbenahid-semlalia-petit-taxi',
        mode: 'petit-taxi',
        label: 'Walk to Place El Moukef + Beige Petit Taxi (Metered)',
        recommended: true,
        tag: 'Best Overall',
        price: {
          currency: 'MAD',
          min: 16,
          max: 26,
          unit: 'per-ride',
          meterExpected: true,
          priceNote:
            'Metered daytime fare from Place El Moukef or Place Riad Laarous is ~16–24 MAD. Stationary cabs at Place El Moukef often quote 40–50 MAD flat—walk 100m toward Bab El Khemis if refused; cabs along Avenue Prince Moulay Abdellah in Semlalia use meters readily.', //
          nightSurchargeNote: '+50% legal surcharge after 20:00 (24–39 MAD metered).',
        },
        durationMinutes: { min: 13, max: 23 },
        distanceKm: 3.8,
        comfort: 3,
        availability: 'always',
        info: 'Includes a 3–7 min walk (250–450m) between Kaat Benahid and Place El Moukef, then a 10–16 min drive via Bab Doukkala and Majorelle into Semlalia.', //
        pickupPoint: 'Place El Moukef (Naji Parking) or Place Semlalia', //
        dropoffPoint: 'Faculté des Sciences Semlalia / Place Semlalia or Place El Moukef', //
        guideSteps: [
          {
            stepNumber: 1,
            title: 'Walk Out to Place El Moukef (or Place Riad Laarous)',
            description:
              'Vehicles cannot enter Kaat Benahid\'s interior derbs; walk out past Ben Youssef to Place El Moukef and ask for "Place Semlalia, compteur s\'il vous plaît."', //
            landmarkOrStop: 'Place El Moukef / Faculté des Sciences Semlalia',
          },
        ],
      },
      {
        id: 'kaatbenahid-semlalia-ride-app',
        mode: 'ride-app',
        label: 'Uber / Roby / InDrive (From Place El Moukef)',
        tag: 'No Haggling',
        price: {
          currency: 'MAD',
          min: 24,
          max: 38,
          unit: 'per-ride',
          meterExpected: false,
          priceNote: 'Always pin Place El Moukef (Naji Parking) or Place Riad Laarous Car Park rather than pedestrian alleys.',
        },
        durationMinutes: { min: 14, max: 24 },
        distanceKm: 3.8,
        comfort: 4,
        availability: 'frequent',
        operatorsOrApps: ['Uber', 'Roby', 'InDrive'],
        pickupPoint: 'Place El Moukef (Naji Parking) or Semlalia address',
        dropoffPoint: 'Place Semlalia / Apartment or Place El Moukef',
      },
      {
        id: 'kaatbenahid-semlalia-bus',
        mode: 'city-bus',
        label: 'Walk to Bab Doukkala + City Bus',
        tag: 'Cheapest',
        price: {
          currency: 'MAD',
          fixed: 5,
          unit: 'per-person',
          priceNote: '5 MAD cash to driver after a 12–15 min walk west to Bab Doukkala (Lines 11, 12, 18 skirting Guéliz/Semlalia).',
        },
        durationMinutes: { min: 28, max: 42 },
        distanceKm: 4.0,
        comfort: 2,
        availability: 'daytime-only',
        operatorsOrApps: ['SGTUPM / Marrakech Hafila (formerly Alsa)'], //
        pickupPoint: 'Bab Doukkala Bus Hub (12–15 min walk west)',
        dropoffPoint: 'Semlalia / Avenue Abdelkrim El Khattabi',
      },
      {
        id: 'kaatbenahid-semlalia-walk',
        mode: 'walk',
        label: 'Walk via Dar El Bacha, Bab Doukkala & Majorelle',
        price: {
          currency: 'MAD',
          fixed: 0,
          unit: 'per-person',
        },
        durationMinutes: { min: 38, max: 48 }, //
        distanceKm: 3.4,
        comfort: 3,
        availability: 'always',
        info: 'Flat ~40-minute walk west through Dar El Bacha and Bab Doukkala, then north past Jardin Majorelle into Semlalia.', //
        pickupPoint: 'Place Ben Youssef / Kaat Benahid',
        dropoffPoint: 'Place Semlalia',
      },
    ],
    categoryNotes: {
      stays: 'Pairs historic Kaat Benahid riads with calm, modern long-stay apartments in Semlalia; book a riad porter at Place El Moukef for suitcases.', //
      eats: 'Affordable student cafés and neighborhood bakeries around Place Semlalia.',
      'things-to-do': 'Passes Dar El Bacha and Jardin Majorelle if walking between the two districts.', //
      shops: 'Local groceries and pharmacies in Semlalia; artisan souks in Kaat Benahid.',
    },
  },

  // 129. Kaat Benahid <-> Victor Hugo
  {
    id: 'marrakech:kaat-benahid->victor-hugo',
    cityId: 'marrakech',
    fromNeighborhood: 'Kaat Benahid',
    toNeighborhood: 'Victor Hugo',
    bidirectional: true,
    summary:
      'Links historic Kaat Benahid beside Ben Youssef Madrasa with the Victor Hugo quarter behind Guéliz (~3.3 km northwest, around Lycée Victor Hugo and Institut Français). Walk 3–7 minutes out to Place El Moukef for a metered petit taxi (9–16 min drive, 16–25 MAD day), or catch direct Buses 16 and 23 from Bab Doukkala for 5 MAD.', //,
    estimatedDistanceKm: 3.3,
    options: [
      {
        id: 'kaatbenahid-victorhugo-petit-taxi',
        mode: 'petit-taxi',
        label: 'Walk to Place El Moukef + Beige Petit Taxi (Metered)',
        recommended: true,
        tag: 'Best Overall',
        price: {
          currency: 'MAD',
          min: 16,
          max: 25,
          unit: 'per-ride',
          meterExpected: true,
          priceNote:
            'Metered daytime fare from Place El Moukef or Place Riad Laarous is ~16–24 MAD. Ask for "Lycée Victor Hugo" or "Institut Français, compteur s\'il vous plaît."', //
          nightSurchargeNote: '+50% legal surcharge after 20:00 (24–38 MAD metered).',
        },
        durationMinutes: { min: 13, max: 22 },
        distanceKm: 3.7,
        comfort: 3,
        availability: 'always',
        info: 'Includes a 3–7 min walk to Place El Moukef, then drives via Bab Doukkala and Guéliz onto Avenue de la 4ème DMM / Route de Targa.', //
        pickupPoint: 'Place El Moukef (Naji Parking) or Avenue de la 4ème DMM',
        dropoffPoint: 'Lycée Victor Hugo / Institut Français or Place El Moukef',
        guideSteps: [
          {
            stepNumber: 1,
            title: 'Reference Lycée Victor Hugo or Institut Français',
            description:
              'Every Marrakech cab driver knows "Lycée Victor Hugo" and "Institut Français"—use either landmark and check the meter.',
            landmarkOrStop: 'Lycée Victor Hugo / Place d\'Armes',
          },
        ],
      },
      {
        id: 'kaatbenahid-victorhugo-ride-app',
        mode: 'ride-app',
        label: 'Uber / Roby / InDrive',
        tag: 'No Haggling',
        price: {
          currency: 'MAD',
          min: 24,
          max: 38,
          unit: 'per-ride',
          meterExpected: false,
          priceNote: 'Pin Place El Moukef (or Place Riad Laarous Car Park) outbound; watch for school-run congestion around 08:00, 12:00, and 16:30.',
        },
        durationMinutes: { min: 13, max: 23 },
        distanceKm: 3.7,
        comfort: 4,
        availability: 'frequent',
        operatorsOrApps: ['Uber', 'Roby', 'InDrive'],
        pickupPoint: 'Place El Moukef (Naji Parking) or Victor Hugo residence',
        dropoffPoint: 'Résidence Victor Hugo / Lycée Victor Hugo or Place El Moukef',
      },
      {
        id: 'kaatbenahid-victorhugo-bus',
        mode: 'city-bus',
        label: 'Walk to Bab Doukkala + City Bus (Lines 16 & 23)',
        tag: 'Cheapest',
        price: {
          currency: 'MAD',
          fixed: 5,
          unit: 'per-person',
          priceNote: '5 MAD cash to driver after a 12–15 min walk west through Dar El Bacha to Bab Doukkala for direct Lines 16 and 23 to Lycée Victor Hugo.',
        },
        durationMinutes: { min: 26, max: 38 },
        distanceKm: 3.8,
        comfort: 2,
        availability: 'daytime-only',
        operatorsOrApps: ['SGTUPM / Marrakech Hafila (formerly Alsa)'], //
        pickupPoint: 'Bab Doukkala / Bab Doukkala Cimetière (12–15 min walk)',
        dropoffPoint: 'Place d\'Armes / Lycée Victor Hugo',
      },
      {
        id: 'kaatbenahid-victorhugo-walk',
        mode: 'walk',
        label: 'Walk via Dar El Bacha, Bab Doukkala & Guéliz',
        price: {
          currency: 'MAD',
          fixed: 0,
          unit: 'per-person',
        },
        durationMinutes: { min: 38, max: 48 },
        distanceKm: 3.3,
        comfort: 3,
        availability: 'always',
        info: 'Flat walk west across the northern Medina to Bab Doukkala and straight through Guéliz onto Avenue de la 4ème DMM.',
        pickupPoint: 'Place Ben Youssef / Kaat Benahid',
        dropoffPoint: 'Quartier Victor Hugo',
      },
    ],
    categoryNotes: {
      stays: 'Useful 15-minute hop between historic Kaat Benahid riads and quiet family apartment residences in Victor Hugo.',
      eats: 'French bakeries, cafés, and bistros near Institut Français make a great contrast to Medina dining.',
      'things-to-do': 'Connects Ben Youssef Madrasa with cultural screenings and exhibitions at Institut Français.',
      shops: 'Pharmacies, bookstores, and Guéliz supermarkets along the approach.',
    },
  },

  // 130. Kaat Benahid <-> Targa
  {
    id: 'marrakech:kaat-benahid->targa',
    cityId: 'marrakech',
    fromNeighborhood: 'Kaat Benahid',
    toNeighborhood: 'Targa',
    bidirectional: true,
    summary:
      'Travels ~7.0 km northwest from Kaat Benahid in the northern Medina out past Guéliz and Victor Hugo to the leafy villa suburb of Targa. Walk 3–7 minutes to Place El Moukef for a metered petit taxi (15–24 min drive, 30–48 MAD day), or use Uber/InDrive when returning from quiet Targa villa streets.', //,
    estimatedDistanceKm: 7.0,
    options: [
      {
        id: 'kaatbenahid-targa-petit-taxi',
        mode: 'petit-taxi',
        label: 'Walk to Place El Moukef + Beige Petit Taxi (Metered)',
        recommended: true,
        tag: 'Best Overall',
        price: {
          currency: 'MAD',
          min: 30,
          max: 48,
          unit: 'per-ride',
          meterExpected: true,
          priceNote:
            'Metered daytime fare from Place El Moukef is ~30–46 MAD to Carrefour Targa / Route de Targa. Empty cabs are scarce inside Targa\'s residential cul-de-sacs—walk to Route de Targa or book Uber/InDrive returning.', //
          nightSurchargeNote: '+50% legal surcharge after 20:00 (45–72 MAD metered).',
        },
        durationMinutes: { min: 18, max: 30 },
        distanceKm: 7.4,
        comfort: 3,
        availability: 'always',
        info: 'Includes 3–7 min walk to Place El Moukef, then drives via Bab Doukkala, Guéliz, and Lycée Victor Hugo out Route de Targa.',
        pickupPoint: 'Place El Moukef (Naji Parking) or Route de Targa', //
        dropoffPoint: 'Carrefour Targa / Villa Gate or Place El Moukef',
        guideSteps: [
          {
            stepNumber: 1,
            title: 'Give Carrefour Targa Plus Your Residence Gate',
            description:
              'Say "Route de Targa / Carrefour Targa, compteur s\'il vous plaît" and guide the final gated-compound turn on Maps.',
            landmarkOrStop: 'Carrefour Targa / Route de Targa',
          },
        ],
      },
      {
        id: 'kaatbenahid-targa-ride-app',
        mode: 'ride-app',
        label: 'Uber / Roby / InDrive',
        tag: 'Best Returning',
        price: {
          currency: 'MAD',
          min: 40,
          max: 68,
          unit: 'per-ride',
          meterExpected: false,
          priceNote: 'Essential returning from interior Targa villas where cruising cabs rarely pass; pin Place El Moukef (Naji Parking).',
        },
        durationMinutes: { min: 19, max: 32 },
        distanceKm: 7.4,
        comfort: 4,
        availability: 'frequent',
        operatorsOrApps: ['Uber', 'Roby', 'InDrive'],
        pickupPoint: 'Place El Moukef (Naji Parking) or Targa Villa Gate',
        dropoffPoint: 'Targa Residence Gate or Place El Moukef',
      },
      {
        id: 'kaatbenahid-targa-bus',
        mode: 'city-bus',
        label: 'Walk to Bab Doukkala + City Bus (Lines 16, 23, 3, 10)',
        tag: 'Cheapest',
        price: {
          currency: 'MAD',
          fixed: 5,
          unit: 'per-person',
          priceNote: '5 MAD cash to driver after a 12–15 min walk west to Bab Doukkala for direct Lines 16 and 23 (plus Lines 3 & 10) out Route de Targa.',
        },
        durationMinutes: { min: 36, max: 54 },
        distanceKm: 7.6,
        comfort: 2,
        availability: 'daytime-only',
        operatorsOrApps: ['SGTUPM / Marrakech Hafila (formerly Alsa)'], //
        pickupPoint: 'Bab Doukkala / Bab Doukkala Cimetière (12–15 min walk)',
        dropoffPoint: 'Carrefour Targa / Domaine Targa / Targa Entrance',
      },
      {
        id: 'kaatbenahid-targa-grand-taxi',
        mode: 'grand-taxi',
        label: 'Grand Taxi (For Groups of 4–6)',
        price: {
          currency: 'MAD',
          min: 60,
          max: 100,
          unit: 'per-car',
          meterExpected: false,
          priceNote: 'Negotiated full-car rate when traveling as a group or with luggage exceeding petit-taxi limits.',
        },
        durationMinutes: { min: 18, max: 30 },
        distanceKm: 7.4,
        comfort: 3,
        availability: 'frequent',
        pickupPoint: 'Place El Moukef / Bab Doukkala Perimeter',
        dropoffPoint: 'Targa Villa / Carrefour Targa',
      },
    ],
    categoryNotes: {
      stays: 'Arrange a riad porter at Place El Moukef if transferring suitcases between Kaat Benahid and a Targa villa.',
      eats: 'Casual cafés around Carrefour Targa; return to Place El Moukef or Guéliz for wider dining.',
      'things-to-do': 'Targa sits beside the A3/A7 motorway interchange for day trips west.',
      shops: 'Carrefour Targa supermarket handles groceries and essentials.',
    },
  },

  // 131. Kaat Benahid <-> Sidi Youssef Ben Ali
  {
    id: 'marrakech:kaat-benahid->sidi-youssef-ben-ali',
    cityId: 'marrakech',
    fromNeighborhood: 'Kaat Benahid',
    toNeighborhood: 'Sidi Youssef Ben Ali',
    bidirectional: true,
    summary:
      'Connects Kaat Benahid in the northern Medina with Sidi Youssef Ben Ali (SYBA, ~3.1 km southeast to SYBA Market or ~6.3 km south to MACAAL Museum in Al Maaden). Walk 3–8 minutes to Place El Moukef or Bab Debbagh for a metered petit taxi (8–22 min drive, 15–40 MAD day), or catch Line 7/9 from Bab Aylan / Bab Taghzout for 5 MAD.', //,,
    estimatedDistanceKm: 3.1,
    options: [
      {
        id: 'kaatbenahid-syba-petit-taxi',
        mode: 'petit-taxi',
        label: 'Walk to Place El Moukef / Bab Debbagh + Beige Petit Taxi (Metered)',
        recommended: true,
        tag: 'Best Overall',
        price: {
          currency: 'MAD',
          min: 15,
          max: 40,
          unit: 'per-ride',
          meterExpected: true,
          priceNote:
            'Metered daytime fare is 15–24 MAD to northern SYBA (Bab Aghmat / SYBA Market) and 26–40 MAD to MACAAL Museum in Al Maaden.',
          nightSurchargeNote: '+50% legal surcharge after 20:00 (23–60 MAD metered).',
        },
        durationMinutes: { min: 11, max: 26 },
        distanceKm: 3.6,
        comfort: 3,
        availability: 'always',
        info: 'Walk 3–8 min to Place El Moukef or Bab Debbagh, then loop south along the eastern walls past Bab Aylan and Bab Aghmat into SYBA or Al Maaden.',
        pickupPoint: 'Place El Moukef / Bab Debbagh or SYBA Market / MACAAL',
        dropoffPoint: 'Souk SYBA / MACAAL Museum Gate or Place El Moukef',
        guideSteps: [
          {
            stepNumber: 1,
            title: 'Walk to Place El Moukef or Bab Debbagh & State Target',
            description:
              'Ask for "Marché Sidi Youssef Ben Ali" or "Musée MACAAL Al Maaden, compteur s\'il vous plaît" (ignore any tannery mint touts if exiting at Bab Debbagh).',
            landmarkOrStop: 'Place El Moukef / Bab Debbagh',
          },
        ],
      },
      {
        id: 'kaatbenahid-syba-bus',
        mode: 'city-bus',
        label: 'Walk to Bab Taghzout / Bab Aylan + City Bus (Lines 7 & 9)',
        tag: 'Cheapest',
        price: {
          currency: 'MAD',
          fixed: 5,
          unit: 'per-person',
          priceNote:
            '5 MAD cash to driver after a 10–14 min walk to Bab Taghzout or Bab Aylan for direct Line 7 (SYBA Marché de Gros) or Line 9.',
        },
        durationMinutes: { min: 24, max: 38 },
        distanceKm: 3.8,
        comfort: 2,
        availability: 'daytime-only',
        operatorsOrApps: ['SGTUPM / Marrakech Hafila (formerly Alsa)'], //
        pickupPoint: 'Bab Taghzout or Bab Aylan (10–14 min walk)',
        dropoffPoint: 'Sidi Youssef Ben Ali Marché de Gros / Bab Aghmat',
      },
      {
        id: 'kaatbenahid-syba-ride-app',
        mode: 'ride-app',
        label: 'Uber / Roby / InDrive',
        tag: 'Best for MACAAL Return',
        price: {
          currency: 'MAD',
          min: 22,
          max: 52,
          unit: 'per-ride',
          meterExpected: false,
          priceNote: '22–35 MAD to northern SYBA; 36–52 MAD to MACAAL / Al Maaden (helpful when leaving the museum).',
        },
        durationMinutes: { min: 12, max: 26 },
        distanceKm: 3.6,
        comfort: 4,
        availability: 'frequent',
        operatorsOrApps: ['Uber', 'Roby', 'InDrive'],
        pickupPoint: 'Place El Moukef or MACAAL Gate',
        dropoffPoint: 'SYBA / MACAAL or Place El Moukef',
      },
    ],
    categoryNotes: {
      stays: 'Stay in Kaat Benahid and visit MACAAL in southern SYBA as a daytime outing rather than lodging inside SYBA.',
      eats: 'Cheap local grills around SYBA Market or the daytime garden café at MACAAL.',
      'things-to-do': 'MACAAL (Museum of African Contemporary Art Al Maaden, Wed–Sun 10:00–18:00) is ~20 min south by taxi from Place El Moukef.',
      shops: 'Everyday neighborhood produce markets in SYBA.',
    },
  },

  // 132. Kaat Benahid <-> Bab Aylen
  {
    id: 'marrakech:kaat-benahid->bab-aylen',
    cityId: 'marrakech',
    fromNeighborhood: 'Kaat Benahid',
    toNeighborhood: 'Bab Aylen',
    bidirectional: true,
    summary:
      'Neighboring eastern Medina quarters only ~1.1 km apart. Walking east past Ben Salah Mosque and down Triq Bab Aylan takes 12–18 minutes by day and is faster than looping around Bab Debbagh by taxi (10–18 MAD), though cabs are advisable after 21:30.', //,
    estimatedDistanceKm: 1.1,
    options: [
      {
        id: 'kaatbenahid-babaylen-walk',
        mode: 'walk',
        label: 'Walk East via Ben Salah & Triq Bab Aylan (Daytime)',
        recommended: true,
        tag: 'Best Overall',
        price: {
          currency: 'MAD',
          fixed: 0,
          unit: 'per-person',
        },
        durationMinutes: { min: 12, max: 18 }, //
        distanceKm: 1.1,
        comfort: 3,
        availability: 'always',
        info: 'Direct residential Medina walk east from Place Ben Youssef / Kaat Benahid past Ben Salah Mosque straight down Triq Bab Aylan to Bab Aylan Gate.', //,
        pickupPoint: 'Kaat Benahid / Place Ben Youssef',
        dropoffPoint: 'Bab Aylan Gate / Triq Bab Aylan', //
        guideSteps: [
          {
            stepNumber: 1,
            title: 'Head East Past Ben Salah Toward Triq Bab Aylan',
            description:
              'Save your riad pin offline; walk east past the Ben Salah Mosque minaret onto Triq Bab Aylan straight out to the eastern gate.', //
            landmarkOrStop: 'Ben Salah Mosque / Triq Bab Aylan',
          },
        ],
        advices: [
          {
            id: 'kbba-night-lighting',
            type: 'night',
            title: 'Take a Taxi Around Bab Debbagh Late at Night',
            message:
              'Residential lanes between Kaat Benahid, Ben Salah, and Bab Aylan become very quiet and dimly lit after 21:30—loop around the outside walls by taxi at night.',
          },
        ],
      },
      {
        id: 'kaatbenahid-babaylen-petit-taxi',
        mode: 'petit-taxi',
        label: 'Walk to Place El Moukef + Beige Petit Taxi (Via Bab Debbagh)',
        tag: 'With Luggage / Night',
        price: {
          currency: 'MAD',
          min: 10,
          max: 20,
          unit: 'per-ride',
          meterExpected: true,
          priceNote:
            'Official daytime meter looping around Bab Debbagh to Bab Aylan is ~10–15 MAD (stationary Place El Moukef cabs may quote 25–35 MAD flat). Drops at Bab Aylan Gate or the inner road end of Triq Bab Aylan.',
          nightSurchargeNote: '+50% legal surcharge after 20:00 (15–28 MAD).',
        },
        durationMinutes: { min: 8, max: 15 },
        distanceKm: 1.9,
        comfort: 3,
        availability: 'always',
        info: 'Useful with rolling bags or late at night; loops out via Place El Moukef and Bab Debbagh around the eastern walls.',
        pickupPoint: 'Place El Moukef (Naji Parking) or Bab Aylan Gate',
        dropoffPoint: 'Bab Aylan Gate / Triq Bab Aylan Road End or Place El Moukef',
      },
      {
        id: 'kaatbenahid-babaylen-ride-app',
        mode: 'ride-app',
        label: 'Uber / Roby / InDrive',
        price: {
          currency: 'MAD',
          min: 18,
          max: 30,
          unit: 'per-ride',
          meterExpected: false,
          priceNote: 'Overkill by day; pin Place El Moukef and Bab Aylan Gate / Triq Bab Aylan if traveling with luggage at night.',
        },
        durationMinutes: { min: 9, max: 16 },
        distanceKm: 1.9,
        comfort: 4,
        availability: 'frequent',
        operatorsOrApps: ['Uber', 'Roby', 'InDrive'],
        pickupPoint: 'Place El Moukef (Naji Parking) or Bab Aylan Gate',
        dropoffPoint: 'Bab Aylan Gate or Place El Moukef',
      },
    ],
    categoryNotes: {
      stays: 'Both are authentic residential Medina quarters; arrange a riad handcart porter if transferring suitcases between them.',
      eats: 'Traditional neighborhood bread ovens and local cafés; head toward Ben Youssef / Mouassine for more sit-down restaurants.',
      'things-to-do': 'Links Ben Youssef Madrasa and Marrakech Museum with the Bab Debbagh tanneries, Qadi Ayyad Mausoleum, and Bab Aylan Gate.',
      shops: 'Local artisan workshops and everyday neighborhood stalls.',
    },
  },

  // 133. Kaat Benahid <-> Daoudiate
  {
    id: 'marrakech:kaat-benahid->daoudiate',
    cityId: 'marrakech',
    fromNeighborhood: 'Kaat Benahid',
    toNeighborhood: 'Daoudiate',
    bidirectional: true,
    summary:
      'Short ~2.9 km trip straight north from Kaat Benahid past Bab El Khemis and Route de Casablanca into the bustling residential and university district of Daoudiate. Walk 3–8 minutes to Place El Moukef (or Bab El Khemis) for a metered petit taxi (8–14 min drive, 15–24 MAD day).', //,
    estimatedDistanceKm: 2.9,
    options: [
      {
        id: 'kaatbenahid-daoudiate-petit-taxi',
        mode: 'petit-taxi',
        label: 'Walk to Place El Moukef + Beige Petit Taxi (Metered)',
        recommended: true,
        tag: 'Best Overall',
        price: {
          currency: 'MAD',
          min: 15,
          max: 24,
          unit: 'per-ride',
          meterExpected: true,
          priceNote:
            'Metered daytime fare is ~15–22 MAD straight north via Bab El Khemis and Route de Casablanca. Moving cabs along Avenue Daoudiate use meters reliably.',
          nightSurchargeNote: '+50% legal surcharge after 20:00 (23–36 MAD metered).',
        },
        durationMinutes: { min: 11, max: 21 },
        distanceKm: 3.3,
        comfort: 3,
        availability: 'always',
        info: 'Includes a 3–8 min walk to Place El Moukef (or Bab El Khemis), then an 8–14 min drive north into Daoudiate.',
        pickupPoint: 'Place El Moukef / Bab El Khemis or Avenue Daoudiate',
        dropoffPoint: 'Wilaya / Municipal Pool / ENCG / Al Wahda 4 or Place El Moukef',
        guideSteps: [
          {
            stepNumber: 1,
            title: 'Name Your Daoudiate Landmark Clearly',
            description:
              'Ask for "Daoudiate Wilaya," "Piscine Municipale," or "ENCG, compteur s\'il vous plaît" once out at Place El Moukef or Bab El Khemis.',
            landmarkOrStop: 'Place El Moukef / Bab El Khemis',
          },
        ],
      },
      {
        id: 'kaatbenahid-daoudiate-ride-app',
        mode: 'ride-app',
        label: 'Uber / Roby / InDrive',
        tag: 'No Haggling',
        price: {
          currency: 'MAD',
          min: 22,
          max: 38,
          unit: 'per-ride',
          meterExpected: false,
          priceNote: 'Pin Place El Moukef (Naji Parking) or Bab El Khemis and your Daoudiate unit street.',
        },
        durationMinutes: { min: 12, max: 22 },
        distanceKm: 3.3,
        comfort: 4,
        availability: 'frequent',
        operatorsOrApps: ['Uber', 'Roby', 'InDrive'],
        pickupPoint: 'Place El Moukef (Naji Parking) or Daoudiate street',
        dropoffPoint: 'Daoudiate Unit Address or Place El Moukef',
      },
      {
        id: 'kaatbenahid-daoudiate-bus',
        mode: 'city-bus',
        label: 'Walk to Bab Taghzout / Bab El Khemis + City Bus',
        tag: 'Cheapest',
        price: {
          currency: 'MAD',
          fixed: 5,
          unit: 'per-person',
          priceNote:
            '5 MAD cash to driver after a 10–12 min walk north to Bab Taghzout / Bab El Khemis (Line 2 to Hôpital Antaki / Bab Kechich, or Line 9 / 32 connections toward Daoudiate).',
        },
        durationMinutes: { min: 24, max: 38 },
        distanceKm: 3.6,
        comfort: 2,
        availability: 'daytime-only',
        operatorsOrApps: ['SGTUPM / Marrakech Hafila (formerly Alsa)'], //
        pickupPoint: 'Bab Taghzout / Bab El Khemis (10–12 min walk)',
        dropoffPoint: 'Bab Kechich / Takadoum / Municipal Swimming Pool',
      },
      {
        id: 'kaatbenahid-daoudiate-walk',
        mode: 'walk',
        label: 'Walk North via Bab El Khemis & Route de Casablanca',
        price: {
          currency: 'MAD',
          fixed: 0,
          unit: 'per-person',
        },
        durationMinutes: { min: 32, max: 42 },
        distanceKm: 2.9,
        comfort: 2,
        availability: 'always',
        info: 'Direct ~35-minute walk north exiting Bab El Khemis past the flea-market grounds into Daoudiate; best in cool weather.',
        pickupPoint: 'Place Ben Youssef / Kaat Benahid',
        dropoffPoint: 'Avenue Daoudiate',
      },
    ],
    categoryNotes: {
      stays: 'Quick 10-minute ride connecting historic Kaat Benahid riads with affordable Daoudiate apartments.',
      eats: 'Student-oriented cafés, bakeries, and grills along Avenue Daoudiate at local prices.',
      'things-to-do': 'Passes the Bab El Khemis Thursday/Sunday flea market directly at the Medina gate.',
      shops: 'Supermarkets and everyday neighborhood retail in Daoudiate.',
    },
  },

  // 134. Kaat Benahid <-> Mabrouka
  {
    id: 'marrakech:kaat-benahid->mabrouka',
    cityId: 'marrakech',
    fromNeighborhood: 'Kaat Benahid',
    toNeighborhood: 'Mabrouka',
    bidirectional: true,
    summary:
      'Connects Kaat Benahid in the northern Medina with Hay Mabrouka (~5.0 km northwest off Route de Safi near Sidi Ghanem and Izdihar). Walk 3–7 minutes out to Place El Moukef for a metered petit taxi (13–21 min drive, 24–38 MAD day), or take Uber/InDrive directly to apartment gates.', //,
    estimatedDistanceKm: 5.0,
    options: [
      {
        id: 'kaatbenahid-mabrouka-petit-taxi',
        mode: 'petit-taxi',
        label: 'Walk to Place El Moukef + Beige Petit Taxi (Metered)',
        recommended: true,
        tag: 'Best Overall',
        price: {
          currency: 'MAD',
          min: 24,
          max: 38,
          unit: 'per-ride',
          meterExpected: true,
          priceNote:
            'Metered daytime fare from Place El Moukef is ~24–36 MAD. Ask for "Hay Mabrouka, Route de Safi, près d\'Attijari Sidi Ghanem, compteur s\'il vous plaît."',
          nightSurchargeNote: '+50% legal surcharge after 20:00 (36–57 MAD metered).',
        },
        durationMinutes: { min: 16, max: 28 },
        distanceKm: 5.4,
        comfort: 3,
        availability: 'always',
        info: 'Walk 3–7 min to Place El Moukef (or 7–10 min to Place Riad Laarous), then drive northwest via Bab Doukkala and Route de Safi into Mabrouka.', //
        pickupPoint: 'Place El Moukef (Naji Parking) or Route de Safi (Mabrouka)', //
        dropoffPoint: 'Quartier Mabrouka / Route de Safi or Place El Moukef',
        guideSteps: [
          {
            stepNumber: 1,
            title: 'Reference Route de Safi & Attijari Sidi Ghanem',
            description:
              'Once at Place El Moukef, ask for "Hay Mabrouka, Route de Safi" and use Maps to guide the driver down the final apartment lane.',
            landmarkOrStop: 'Attijari Sidi Ghanem / Route de Safi',
          },
        ],
      },
      {
        id: 'kaatbenahid-mabrouka-ride-app',
        mode: 'ride-app',
        label: 'Uber / Roby / InDrive',
        tag: 'Best Door-to-Door',
        price: {
          currency: 'MAD',
          min: 30,
          max: 48,
          unit: 'per-ride',
          meterExpected: false,
          priceNote: 'Convenient exact-pin pickups in quiet Mabrouka side streets; pin Place El Moukef (Naji Parking) on the Medina side.',
        },
        durationMinutes: { min: 17, max: 28 },
        distanceKm: 5.4,
        comfort: 4,
        availability: 'frequent',
        operatorsOrApps: ['Uber', 'Roby', 'InDrive'],
        pickupPoint: 'Place El Moukef (Naji Parking) or Mabrouka residence gate',
        dropoffPoint: 'Mabrouka Residence Pin or Place El Moukef',
      },
      {
        id: 'kaatbenahid-mabrouka-bus',
        mode: 'city-bus',
        label: 'Walk to Bab Doukkala + City Bus (Lines 15 & 16)',
        tag: 'Cheapest',
        price: {
          currency: 'MAD',
          fixed: 5,
          unit: 'per-person',
          priceNote:
            '5 MAD cash to driver after a 12–15 min walk west to Bab Doukkala for Lines 15 or 16 to Sidi Ghanem / Route de Safi (~10 min walk to central Mabrouka).',
        },
        durationMinutes: { min: 34, max: 50 },
        distanceKm: 5.6,
        comfort: 2,
        availability: 'daytime-only',
        operatorsOrApps: ['SGTUPM / Marrakech Hafila (formerly Alsa)'], //
        pickupPoint: 'Bab Doukkala Bus Hub (12–15 min walk west)',
        dropoffPoint: 'Sidi Ghanem / Route de Safi',
      },
    ],
    categoryNotes: {
      stays: 'Pairs historic Medina riads around Ben Youssef with quiet, modern long-stay apartments in Mabrouka.',
      eats: 'Neighborhood cafés and casual restaurants off Route de Safi.',
      'things-to-do': 'Close to Palooza Land and the Sidi Ghanem industrial design studios.',
      shops: 'Nearby Sidi Ghanem concept showrooms and Marjane Route de Casa hypermarket.',
    },
  },
];

// C) Include if researching City-to-City Routes
export const RESEARCHED_CITY_TO_CITY_ROUTES: CityToCityRoute[] = [];
```restore


import type {
  CityTransportProfile,
  NeighborhoodZoneGroup,
  NeighborhoodRoute,
  CityToCityRoute,
} from '../schema';

// A) Include if researching a City Profile
export const RESEARCHED_CITY_PROFILE: Record<string, CityTransportProfile> = {};

// B) Include if researching Neighborhood Zones & Intra-City Routes
export const RESEARCHED_NEIGHBORHOOD_ZONES: NeighborhoodZoneGroup[] = [];

export const RESEARCHED_NEIGHBORHOOD_ROUTES: NeighborhoodRoute[] = [
  // 135. Kaat Benahid <-> Massira (1-3)
  {
    id: 'marrakech:kaat-benahid->massira-1-3',
    cityId: 'marrakech',
    fromNeighborhood: 'Kaat Benahid',
    toNeighborhood: 'Massira (1-3)',
    bidirectional: true,
    summary:
      'Connects Kaat Benahid (Ben Youssef Madrasa area in the car-free northern Medina) with Al Massira 1, 2, and 3 (~6.7 km west). Walk 3–7 minutes out to Place El Moukef for a metered petit taxi (16–25 min drive, 28–44 MAD day), or walk 12–15 minutes to Bab Doukkala for BRT 1 and direct buses (5 MAD).',
    estimatedDistanceKm: 6.7,
    options: [
      {
        id: 'kaatbenahid-massira-petit-taxi',
        mode: 'petit-taxi',
        label: 'Walk to Place El Moukef + Beige Petit Taxi (Metered)',
        recommended: true,
        tag: 'Best Overall',
        price: {
          currency: 'MAD',
          min: 28,
          max: 44,
          unit: 'per-ride',
          meterExpected: true,
          priceNote:
            'Metered daytime fare from Place El Moukef is ~28–36 MAD to Massira 1 and ~36–44 MAD to Massira 3. Specify "Massira 1," "Massira 2," or "Massira 3" upfront and avoid flat-rate rank quotes.',
          nightSurchargeNote: '+50% legal surcharge after 20:00 (42–66 MAD metered).',
        },
        durationMinutes: { min: 19, max: 32 },
        distanceKm: 7.1,
        comfort: 3,
        availability: 'always',
        info: 'Includes a 3–7 min walk (250–450m) to Place El Moukef, then drives via Bab Doukkala, Guéliz, and Menara into Massira 1–3.',
        pickupPoint: 'Place El Moukef (Naji Parking) or Massira 1–3 Boulevards',
        dropoffPoint: 'Banque Populaire Massira 1 / Massira 2 / Terminus Massira 3 or Place El Moukef',
        guideSteps: [
          {
            stepNumber: 1,
            title: 'Walk Out to Place El Moukef & State Massira 1, 2, or 3',
            description:
              'Vehicles cannot enter Kaat Benahid\'s interior derbs. Meet your cab at Place El Moukef and ask for "Massira 1, Banque Populaire, compteur s\'il vous plaît" (or Massira 2/3).',
            landmarkOrStop: 'Place El Moukef / Banque Populaire Massira 1',
          },
        ],
      },
      {
        id: 'kaatbenahid-massira-bus',
        mode: 'city-bus',
        label: 'Walk to Bab Doukkala / Bab Taghzout + BRT 1 or City Bus',
        tag: 'Cheapest',
        price: {
          currency: 'MAD',
          fixed: 5,
          unit: 'per-person',
          priceNote:
            '5 MAD cash to driver; walk 12–15 min west to Bab Doukkala for electric BRT 1 (every 6–12 min, 06:00–22:00, to Massira Marjane) and Lines 5, 6, 10, 13, or 10–12 min north to Bab Taghzout for Line 9 (Massira 3).',
        },
        durationMinutes: { min: 34, max: 52 },
        distanceKm: 7.4,
        comfort: 3,
        availability: 'daytime-only',
        operatorsOrApps: ['City Bus Motajadida (BRT 1)', 'SGTUPM / Marrakech Hafila'],
        pickupPoint: 'Bab Doukkala BRT Hub (12–15 min walk) or Bab Taghzout (Line 9)',
        dropoffPoint: 'Massira - Marjane / Banque Populaire Massira 1 / Massira 3',
      },
      {
        id: 'kaatbenahid-massira-ride-app',
        mode: 'ride-app',
        label: 'Uber / Roby / InDrive',
        tag: 'Best Evening Return',
        price: {
          currency: 'MAD',
          min: 36,
          max: 58,
          unit: 'per-ride',
          meterExpected: false,
          priceNote:
            'Always pin Place El Moukef (Naji Parking) on the Medina side; handy returning from Massira 1\'s crowded evening food market after BRT 1 stops at 22:00.',
        },
        durationMinutes: { min: 20, max: 34 },
        distanceKm: 7.1,
        comfort: 4,
        availability: 'frequent',
        operatorsOrApps: ['Uber', 'Roby', 'InDrive'],
        pickupPoint: 'Place El Moukef (Naji Parking) or Massira 1–3 street',
        dropoffPoint: 'Massira 1 Market / Massira 2–3 or Place El Moukef',
      },
    ],
    categoryNotes: {
      stays: 'Stay in Kaat Benahid for historic Medina atmosphere and visit Massira 1 in the evening for local life.',
      eats: 'Massira 1 square offers bustling, inexpensive street food, rotisseries, and Moroccan sweets every evening.',
      'things-to-do': 'Massira 3 sits just short of Marrakech\'s Al Azzouzia intercity coach terminal.',
      shops: 'Massira 1 night market and Marjane Route d\'Essaouira (BRT 1 terminus) offer local-price shopping.',
    },
  },

  // 136. Kaat Benahid <-> Hay Hassani
  {
    id: 'marrakech:kaat-benahid->hay-hassani',
    cityId: 'marrakech',
    fromNeighborhood: 'Kaat Benahid',
    toNeighborhood: 'Hay Hassani',
    bidirectional: true,
    summary:
      'Connects Kaat Benahid beside Ben Youssef Madrasa with Marrakech\'s western Hay Hassani neighborhood (~5.5 km west near Massira 1 and Iziki). Walk 3–7 minutes out to Place El Moukef for a metered petit taxi (13–21 min drive, 24–38 MAD day), or walk to Bab Doukkala for direct buses (5 MAD).',
    estimatedDistanceKm: 5.5,
    options: [
      {
        id: 'kaatbenahid-hayhassani-petit-taxi',
        mode: 'petit-taxi',
        label: 'Walk to Place El Moukef + Beige Petit Taxi (Metered)',
        recommended: true,
        tag: 'Best Overall',
        price: {
          currency: 'MAD',
          min: 24,
          max: 38,
          unit: 'per-ride',
          meterExpected: true,
          priceNote:
            'Metered daytime fare from Place El Moukef is ~24–36 MAD. Specify "Hay Hassani, Pharmacie Hay Hassani" or "Complexe Culturel Hay Hassani" and confirm the meter.',
          nightSurchargeNote: '+50% legal surcharge after 20:00 (36–57 MAD metered).',
        },
        durationMinutes: { min: 16, max: 28 },
        distanceKm: 5.9,
        comfort: 3,
        availability: 'always',
        info: 'Includes a 3–7 min walk to Place El Moukef, then drives via Bab Doukkala, ONCF Station, and Route d\'Essaouira into Hay Hassani.',
        pickupPoint: 'Place El Moukef (Naji Parking) or Pharmacie Hay Hassani',
        dropoffPoint: 'Pharmacie Hay Hassani / Complexe Culturel or Place El Moukef',
        guideSteps: [
          {
            stepNumber: 1,
            title: 'Walk Out to Place El Moukef & Name Hay Hassani Landmark',
            description:
              'Ask for "Hay Hassani, Complexe Culturel" or "Pharmacie Hay Hassani, compteur s\'il vous plaît" so the driver follows the Route d\'Essaouira approach.',
            landmarkOrStop: 'Place El Moukef / Complexe Culturel Hay Hassani',
          },
        ],
      },
      {
        id: 'kaatbenahid-hayhassani-bus',
        mode: 'city-bus',
        label: 'Walk to Bab Doukkala + City Bus (Lines 6, 22, 27, 43)',
        tag: 'Cheapest',
        price: {
          currency: 'MAD',
          fixed: 5,
          unit: 'per-person',
          priceNote:
            '5 MAD cash to driver after a 12–15 min walk west to Bab Doukkala for direct Lines 6, 22, 27, or 43 to Pharmacie Hay Hassani / Complexe Culturel.',
        },
        durationMinutes: { min: 32, max: 48 },
        distanceKm: 6.2,
        comfort: 2,
        availability: 'daytime-only',
        operatorsOrApps: ['SGTUPM / Marrakech Hafila (formerly Alsa)'],
        pickupPoint: 'Bab Doukkala Bus Hub (12–15 min walk west)',
        dropoffPoint: 'Pharmacie Hay Hassani / Complexe Culturel',
      },
      {
        id: 'kaatbenahid-hayhassani-ride-app',
        mode: 'ride-app',
        label: 'Uber / Roby / InDrive',
        tag: 'No Haggling',
        price: {
          currency: 'MAD',
          min: 32,
          max: 50,
          unit: 'per-ride',
          meterExpected: false,
          priceNote: 'Pin Place El Moukef (Naji Parking) outbound and your Hay Hassani corner on return.',
        },
        durationMinutes: { min: 17, max: 29 },
        distanceKm: 5.9,
        comfort: 4,
        availability: 'frequent',
        operatorsOrApps: ['Uber', 'Roby', 'InDrive'],
        pickupPoint: 'Place El Moukef (Naji Parking) or Hay Hassani pin',
        dropoffPoint: 'Hay Hassani Address or Place El Moukef',
      },
    ],
    categoryNotes: {
      stays: 'Working-class residential apartments in Hay Hassani rather than tourist riads; arrange a porter at Place El Moukef if transferring bags from Kaat Benahid.',
      eats: 'Everyday neighborhood bakeries and cafés at local Moroccan prices.',
      'things-to-do': 'Residential district around the Hay Hassani Cultural Complex rather than historic sights.',
      shops: 'Local produce stalls and everyday mini-markets.',
    },
  },

  // 137. Kaat Benahid <-> M'hamid
  {
    id: 'marrakech:kaat-benahid->m-hamid',
    cityId: 'marrakech',
    fromNeighborhood: 'Kaat Benahid',
    toNeighborhood: 'M\'hamid',
    bidirectional: true,
    summary:
      'Links Kaat Benahid in the northern Medina with M\'hamid beside Menara Airport (~6.4 km southwest). Walk 3–7 minutes out to Place El Moukef (or west to Place Riad Laarous) for a metered petit taxi (15–24 min drive, 26–42 MAD day), or catch direct Buses 11, 12, or 18 from Bab Doukkala for 5 MAD.',
    estimatedDistanceKm: 6.4,
    options: [
      {
        id: 'kaatbenahid-mhamid-petit-taxi',
        mode: 'petit-taxi',
        label: 'Walk to Place El Moukef + Beige Petit Taxi (Metered)',
        recommended: true,
        tag: 'Best Overall',
        price: {
          currency: 'MAD',
          min: 26,
          max: 42,
          unit: 'per-ride',
          meterExpected: true,
          priceNote:
            'Metered daytime fare from Place El Moukef is ~26–35 MAD to Ancien M\'hamid and ~34–42 MAD to M\'hamid 9. Watch out near the airport boundary: refuse 70–150 MAD airport flat quotes and hail moving cabs on Avenue Guemassa.',
          nightSurchargeNote: '+50% legal surcharge after 20:00 (39–63 MAD metered).',
        },
        durationMinutes: { min: 18, max: 31 },
        distanceKm: 6.8,
        comfort: 3,
        availability: 'always',
        info: 'Walk 3–7 min to Place El Moukef, then loop around Bab Doukkala, Hivernage, Menara Gardens, and Avenue Guemassa into M\'hamid.',
        pickupPoint: 'Place El Moukef (Naji Parking) or Avenue Guemassa (M\'hamid)',
        dropoffPoint: 'Ancien M\'hamid / M\'hamid Market / M\'hamid 9 or Place El Moukef',
        guideSteps: [
          {
            stepNumber: 1,
            title: 'Specify Your M\'hamid Zone at Place El Moukef',
            description:
              'Ask for "Ancien M\'hamid," "Marché M\'hamid," or "M\'hamid 9, compteur s\'il vous plaît" (note this is Marrakech\'s airport neighborhood, not Saharan M\'Hamid El Ghizlane).',
            landmarkOrStop: 'Place El Moukef / Ancien M\'hamid',
          },
        ],
        advices: [
          {
            id: 'kbmh-airport-pricing',
            type: 'warning',
            title: 'Avoid Airport Fixed-Rate Quotes From M\'hamid',
            message:
              'Cabs waiting near Menara Airport roads sometimes demand 70–150 MAD flat; walk onto Avenue Guemassa or Old M\'hamid to flag a metered city petit taxi.',
          },
        ],
      },
      {
        id: 'kaatbenahid-mhamid-bus',
        mode: 'city-bus',
        label: 'Walk to Bab Doukkala + City Bus (Lines 11, 12, 18)',
        tag: 'Cheapest',
        price: {
          currency: 'MAD',
          fixed: 5,
          unit: 'per-person',
          priceNote:
            '5 MAD cash to driver after a 12–15 min walk west to Bab Doukkala for direct Lines 11, 12, or 18 to Ancien M\'hamid and M\'hamid 9 (skip Airport Line 19\'s 30 MAD fare).',
        },
        durationMinutes: { min: 40, max: 55 },
        distanceKm: 7.2,
        comfort: 2,
        availability: 'daytime-only',
        operatorsOrApps: ['SGTUPM / Marrakech Hafila (formerly Alsa)'],
        pickupPoint: 'Bab Doukkala Bus Hub (12–15 min walk west)',
        dropoffPoint: 'Ancien M\'hamid / Mosquée M\'hamid 9',
      },
      {
        id: 'kaatbenahid-mhamid-ride-app',
        mode: 'ride-app',
        label: 'Uber / Roby / InDrive',
        tag: 'Early Flights',
        price: {
          currency: 'MAD',
          min: 35,
          max: 56,
          unit: 'per-ride',
          meterExpected: false,
          priceNote:
            'Great for early flights or late returns; pin Place El Moukef (Naji Parking) and stay 100m clear of the Menara Airport arrivals forecourt if using InDrive.',
        },
        durationMinutes: { min: 19, max: 32 },
        distanceKm: 6.8,
        comfort: 4,
        availability: 'frequent',
        operatorsOrApps: ['Uber', 'Roby', 'InDrive'],
        pickupPoint: 'Place El Moukef (Naji Parking) or M\'hamid residence',
        dropoffPoint: 'M\'hamid Apartment or Place El Moukef',
      },
    ],
    categoryNotes: {
      stays: 'Useful link when moving between a historic Kaat Benahid riad and a modern airport-adjacent apartment in M\'hamid.',
      eats: 'M\'hamid offers authentic street food and neighborhood grills at local prices.',
      'things-to-do': 'Passes Menara Gardens along Avenue Guemassa.',
      shops: 'M\'hamid Central Market and local convenience stores.',
    },
  },

  // 138. Kaat Benahid <-> Socoma
  {
    id: 'marrakech:kaat-benahid->socoma',
    cityId: 'marrakech',
    fromNeighborhood: 'Kaat Benahid',
    toNeighborhood: 'Socoma',
    bidirectional: true,
    summary:
      'Travels ~6.5 km west from Kaat Benahid in the northern Medina to the quiet residential quarter of Socoma. Walk 3–7 minutes to Place El Moukef for a metered petit taxi (15–24 min drive, 26–42 MAD day), or catch direct City Bus 66 from Bab Doukkala or Arset El Bilk for 5 MAD.',
    estimatedDistanceKm: 6.5,
    options: [
      {
        id: 'kaatbenahid-socoma-petit-taxi',
        mode: 'petit-taxi',
        label: 'Walk to Place El Moukef + Beige Petit Taxi (Metered)',
        recommended: true,
        tag: 'Best Overall',
        price: {
          currency: 'MAD',
          min: 26,
          max: 42,
          unit: 'per-ride',
          meterExpected: true,
          priceNote:
            'Metered daytime fare from Place El Moukef is ~26–40 MAD. Ask for "Socoma 1, Mosquée Socoma, compteur s\'il vous plaît."',
          nightSurchargeNote: '+50% legal surcharge after 20:00 (39–63 MAD metered).',
        },
        durationMinutes: { min: 18, max: 30 },
        distanceKm: 6.9,
        comfort: 3,
        availability: 'always',
        info: 'Walk 3–7 min to Place El Moukef, then ride west via Bab Doukkala, ONCF Station, and Iziki into Socoma.',
        pickupPoint: 'Place El Moukef (Naji Parking) or Mosquée Socoma',
        dropoffPoint: 'Socoma 1 / Mosquée Socoma or Place El Moukef',
        guideSteps: [
          {
            stepNumber: 1,
            title: 'Reference Mosquée Socoma or Hammam Al Fatah',
            description:
              'Socoma interior blocks use lot numbers; name "Mosquée Socoma" first and guide the final turn with Maps.',
            landmarkOrStop: 'Mosquée Socoma',
          },
        ],
      },
      {
        id: 'kaatbenahid-socoma-bus',
        mode: 'city-bus',
        label: 'Walk to Bab Doukkala / Arset El Bilk + City Bus (Line 66)',
        tag: 'Cheapest',
        price: {
          currency: 'MAD',
          fixed: 5,
          unit: 'per-person',
          priceNote:
            '5 MAD cash to driver after a 12–16 min walk to Bab Doukkala or Arset El Bilk / Jemaa el-Fna for direct Line 66 (~35 min ride) straight to Socoma.',
        },
        durationMinutes: { min: 42, max: 58 },
        distanceKm: 7.2,
        comfort: 2,
        availability: 'daytime-only',
        operatorsOrApps: ['SGTUPM / Marrakech Hafila (formerly Alsa)'],
        pickupPoint: 'Bab Doukkala or Arset El Bilk (12–16 min walk)',
        dropoffPoint: 'Socoma / Socoma 1',
      },
      {
        id: 'kaatbenahid-socoma-ride-app',
        mode: 'ride-app',
        label: 'Uber / Roby / InDrive',
        tag: 'No Haggling',
        price: {
          currency: 'MAD',
          min: 36,
          max: 58,
          unit: 'per-ride',
          meterExpected: false,
          priceNote: 'Convenient after 22:00 when buses stop; pin Place El Moukef (Naji Parking) on the Medina side.',
        },
        durationMinutes: { min: 19, max: 32 },
        distanceKm: 6.9,
        comfort: 4,
        availability: 'frequent',
        operatorsOrApps: ['Uber', 'Roby', 'InDrive'],
        pickupPoint: 'Place El Moukef (Naji Parking) or Socoma apartment',
        dropoffPoint: 'Socoma 1 / Lotissement Socoma or Place El Moukef',
      },
    ],
    categoryNotes: {
      stays: 'Calm, budget-friendly apartments in Socoma; stay in Kaat Benahid for Medina sightseeing.',
      eats: 'Simple neighborhood cafés and Moroccan bakeries.',
      'things-to-do': 'Home to traditional local bathhouses such as Hammam Al Fatah next to Socoma Mosque.',
      shops: 'Everyday neighborhood groceries and pharmacies.',
    },
  },

  // 139. Kaat Benahid <-> Iziki
  {
    id: 'marrakech:kaat-benahid->iziki',
    cityId: 'marrakech',
    fromNeighborhood: 'Kaat Benahid',
    toNeighborhood: 'Iziki',
    bidirectional: true,
    summary:
      'Connects Kaat Benahid beside Ben Youssef Madrasa with the western market and residential quarter of Iziki (~5.7 km west). Walk 3–7 minutes out to Place El Moukef for a metered petit taxi (13–21 min drive, 24–38 MAD day), or walk to Bab Doukkala for high-frequency BRT 1 buses (5 MAD).',
    estimatedDistanceKm: 5.7,
    options: [
      {
        id: 'kaatbenahid-iziki-petit-taxi',
        mode: 'petit-taxi',
        label: 'Walk to Place El Moukef + Beige Petit Taxi (Metered)',
        recommended: true,
        tag: 'Best Overall',
        price: {
          currency: 'MAD',
          min: 24,
          max: 38,
          unit: 'per-ride',
          meterExpected: true,
          priceNote:
            'Metered daytime fare from Place El Moukef is ~24–36 MAD. Ask for "Rond-Point Iziki, Avenue d\'Essaouira" or "Boulevard Laâyoune."',
          nightSurchargeNote: '+50% legal surcharge after 20:00 (36–57 MAD metered).',
        },
        durationMinutes: { min: 16, max: 28 },
        distanceKm: 6.1,
        comfort: 3,
        availability: 'always',
        info: 'Walk 3–7 min to Place El Moukef, then ride west via Bab Doukkala, ONCF Station, and Avenue d\'Essaouira.',
        pickupPoint: 'Place El Moukef (Naji Parking) or Rond-Point Iziki',
        dropoffPoint: 'Rond-Point Iziki / Avenue de Laâyoune or Place El Moukef',
        guideSteps: [
          {
            stepNumber: 1,
            title: 'Walk Out to Place El Moukef & Target Rond-Point Iziki',
            description:
              'Ask for "Iziki, Avenue d\'Essaouira" for the BRT/market side or "Boulevard Laâyoune" for southern blocks, and verify the meter.',
            landmarkOrStop: 'Place El Moukef / Rond-Point Iziki',
          },
        ],
      },
      {
        id: 'kaatbenahid-iziki-bus',
        mode: 'city-bus',
        label: 'Walk to Bab Doukkala + BRT 1 or City Bus (Lines 5, 6, 22, 27, 43, 66)',
        tag: 'Cheapest',
        price: {
          currency: 'MAD',
          fixed: 5,
          unit: 'per-person',
          priceNote:
            '5 MAD cash to driver after a 12–15 min walk west to Bab Doukkala for electric BRT 1 (every 6–12 min, 06:00–22:00) or Lines 5, 6, 22, 27, 43, and 66 straight to Iziki.',
        },
        durationMinutes: { min: 28, max: 42 },
        distanceKm: 6.3,
        comfort: 3,
        availability: 'daytime-only',
        operatorsOrApps: ['City Bus Motajadida (BRT 1)', 'SGTUPM / Marrakech Hafila'],
        pickupPoint: 'Bab Doukkala BRT / Bus Hub (12–15 min walk west)',
        dropoffPoint: 'Iziki BRT Stop / Avenue de Laâyoune',
      },
      {
        id: 'kaatbenahid-iziki-ride-app',
        mode: 'ride-app',
        label: 'Uber / Roby / InDrive',
        tag: 'No Haggling',
        price: {
          currency: 'MAD',
          min: 32,
          max: 50,
          unit: 'per-ride',
          meterExpected: false,
          priceNote: 'Pin Place El Moukef (Naji Parking) on the Medina side and Rond-Point Iziki in Iziki.',
        },
        durationMinutes: { min: 17, max: 29 },
        distanceKm: 6.1,
        comfort: 4,
        availability: 'frequent',
        operatorsOrApps: ['Uber', 'Roby', 'InDrive'],
        pickupPoint: 'Place El Moukef (Naji Parking) or Rond-Point Iziki',
        dropoffPoint: 'Iziki / Avenue de Laâyoune or Place El Moukef',
      },
    ],
    advices: [
      {
        id: 'kbiz-market-pockets',
        type: 'safety',
        title: 'Watch Pockets in Busy Iziki Produce Markets',
        message:
          'Keep phones and cash zipped securely in crowded Iziki market alleys and avoid dark side lanes late at night.',
      },
    ],
    categoryNotes: {
      stays: 'Working-class residential apartments rather than tourist lodging; use Kaat Benahid as your sightseeing base.',
      eats: 'Cheap local street snacks and cafés around Souika and Boulevard Laâyoune.',
      'things-to-do': 'Local market neighborhood rather than tourist monuments.',
      shops: 'Bargain open-air fresh produce and household markets.',
    },
  },

  // 140. Kaat Benahid <-> Azli
  {
    id: 'marrakech:kaat-benahid->azli',
    cityId: 'marrakech',
    fromNeighborhood: 'Kaat Benahid',
    toNeighborhood: 'Azli',
    bidirectional: true,
    summary:
      'Travels ~5.9 km west-southwest from Kaat Benahid in the northern Medina to Azli (Souk Azli / Avenue Laâyoune) and Azli Sud. Walk 3–7 minutes out to Place El Moukef for a metered petit taxi (14–22 min drive, 25–40 MAD day), or walk to Bab Doukkala / Arset El Bilk for direct buses (5 MAD).',
    estimatedDistanceKm: 5.9,
    options: [
      {
        id: 'kaatbenahid-azli-petit-taxi',
        mode: 'petit-taxi',
        label: 'Walk to Place El Moukef + Beige Petit Taxi (Metered)',
        recommended: true,
        tag: 'Best Overall',
        price: {
          currency: 'MAD',
          min: 25,
          max: 40,
          unit: 'per-ride',
          meterExpected: true,
          priceNote:
            'Metered daytime fare from Place El Moukef is ~25–38 MAD. Specify "Souk Azli / Avenue Laâyoune" or "Azli Sud, Mosquée Azli Sud" before departure.',
          nightSurchargeNote: '+50% legal surcharge after 20:00 (38–60 MAD metered).',
        },
        durationMinutes: { min: 17, max: 29 },
        distanceKm: 6.3,
        comfort: 3,
        availability: 'always',
        info: 'Walk 3–7 min to Place El Moukef, then ride west via Bab Doukkala, ONCF Station, and Menara to Souk Azli / Avenue Laâyoune.',
        pickupPoint: 'Place El Moukef (Naji Parking) or Avenue Laâyoune (Azli)',
        dropoffPoint: 'Souk Azli / Mosquée Azli Sud or Place El Moukef',
        guideSteps: [
          {
            stepNumber: 1,
            title: 'Distinguish Azli From Azli Sud',
            description:
              'At Place El Moukef, ask for "Souk Azli / Avenue Laâyoune" for north Azli or "Azli Sud, Mosquée Azli Sud" for southern blocks plus "compteur s\'il vous plaît."',
            landmarkOrStop: 'Place El Moukef / Souk Azli',
          },
        ],
      },
      {
        id: 'kaatbenahid-azli-bus',
        mode: 'city-bus',
        label: 'Walk to Bab Doukkala / Arset El Bilk + City Bus (Lines 6, 14, 27, 66)',
        tag: 'Cheapest',
        price: {
          currency: 'MAD',
          fixed: 5,
          unit: 'per-person',
          priceNote:
            '5 MAD cash to driver after a 12–16 min walk to Bab Doukkala (Lines 6, 27, 66 to Souk Azli) or Arset El Bilk / Jemaa el-Fna (Line 14 to Azli Sud).',
        },
        durationMinutes: { min: 32, max: 48 },
        distanceKm: 6.6,
        comfort: 2,
        availability: 'daytime-only',
        operatorsOrApps: ['SGTUPM / Marrakech Hafila (formerly Alsa)'],
        pickupPoint: 'Bab Doukkala or Arset El Bilk (12–16 min walk)',
        dropoffPoint: 'Souk Azli (Lines 6, 27, 66) or Mosquée Azli Sud (Line 14)',
      },
      {
        id: 'kaatbenahid-azli-ride-app',
        mode: 'ride-app',
        label: 'Uber / Roby / InDrive',
        tag: 'No Haggling',
        price: {
          currency: 'MAD',
          min: 34,
          max: 52,
          unit: 'per-ride',
          meterExpected: false,
          priceNote: 'Pin Place El Moukef (Naji Parking) on the Medina side and Avenue Laâyoune in Azli.',
        },
        durationMinutes: { min: 18, max: 30 },
        distanceKm: 6.3,
        comfort: 4,
        availability: 'frequent',
        operatorsOrApps: ['Uber', 'Roby', 'InDrive'],
        pickupPoint: 'Place El Moukef (Naji Parking) or Avenue Laâyoune (Azli)',
        dropoffPoint: 'Azli / Azli Sud or Place El Moukef',
      },
    ],
    categoryNotes: {
      stays: 'Calm, flat local apartment rentals in Azli rather than historic Medina riads.',
      eats: 'Sidewalk cafés and local Moroccan restaurants at everyday neighborhood prices.',
      'things-to-do': 'Residential neighborhood; South Azli sits minutes from Route d\'Amizmiz resorts.',
      shops: 'Souk Azli, bakeries, pharmacies, and produce shops along Avenue Laâyoune.',
    },
  },
];

// C) Include if researching City-to-City Routes
export const RESEARCHED_CITY_TO_CITY_ROUTES: CityToCityRoute[] = [];
```restore

import type {
  CityTransportProfile,
  NeighborhoodZoneGroup,
  NeighborhoodRoute,
  CityToCityRoute,
} from '../schema';

// A) Include if researching a City Profile
export const RESEARCHED_CITY_PROFILE: Record<string, CityTransportProfile> = {};

// B) Include if researching Neighborhood Zones & Intra-City Routes
export const RESEARCHED_NEIGHBORHOOD_ZONES: NeighborhoodZoneGroup[] = [];

export const RESEARCHED_NEIGHBORHOOD_ROUTES: NeighborhoodRoute[] = [
  // 141. Guéliz <-> Hivernage
  {
    id: 'marrakech:gueliz->hivernage',
    cityId: 'marrakech',
    fromNeighborhood: 'Guéliz',
    toNeighborhood: 'Hivernage',
    bidirectional: true,
    summary:
      'Immediately adjacent Ville Nouvelle districts separated only by Avenue Hassan II and the ONCF Train Station (~1.7 km). Walking takes 15–25 minutes along wide paved sidewalks, while a metered petit taxi takes 4–9 minutes (8–15 MAD day).', //,,
    estimatedDistanceKm: 1.7,
    options: [
      {
        id: 'gueliz-hivernage-walk',
        mode: 'walk',
        label: 'Walk via Avenue Hassan II & Théâtre Royal',
        recommended: true,
        tag: 'Best Overall',
        price: {
          currency: 'MAD',
          fixed: 0,
          unit: 'per-person',
        },
        durationMinutes: { min: 15, max: 25 },
        distanceKm: 1.7,
        comfort: 4,
        availability: 'always',
        info: 'Flat, tree-lined paved sidewalks linking Place du 16 Novembre and Carré Eden past Théâtre Royal straight onto Avenue Mohammed VI / Avenue Echouhada.', //,,
        pickupPoint: 'Place du 16 Novembre / Carré Eden / ONCF Station (Guéliz)',
        dropoffPoint: 'Palais des Congrès / Menara Mall / Avenue Echouhada (Hivernage)',
      },
      {
        id: 'gueliz-hivernage-petit-taxi',
        mode: 'petit-taxi',
        label: 'Beige Petit Taxi (Metered)',
        tag: 'Night & Heels',
        price: {
          currency: 'MAD',
          min: 10,
          max: 18,
          unit: 'per-ride',
          meterExpected: true,
          priceNote:
            'Metered daytime fare is ~8–15 MAD (close to the 7–8 MAD minimum). Avoid stationary rank cabs outside Carré Eden, the ONCF Train Station, and Hivernage clubs/hotels after midnight that ask 40–80 MAD flat—hail a moving cab on Avenue Mohammed V or Avenue Mohammed VI.', //,,
          nightSurchargeNote: '+50% legal surcharge after 20:00 (12–24 MAD metered).',
        },
        durationMinutes: { min: 4, max: 9 },
        distanceKm: 1.9,
        comfort: 3,
        availability: 'always',
        info: 'Quick hop across Avenue Hassan II onto Avenue Mohammed VI or Avenue Echouhada.',
        pickupPoint: 'Avenue Mohammed V (Guéliz) or Avenue Mohammed VI (Hivernage)',
        dropoffPoint: 'Hivernage Hotel / Restaurant or Place du 16 Novembre / Carré Eden',
        advices: [
          {
            id: 'gh-rank-refusal',
            type: 'scam-alert',
            title: 'Skip Stationary Cabs at ONCF Station & Nightclubs',
            message:
              'Drivers lined up at Marrakech Train Station, Carré Eden, and late-night Hivernage clubs routinely refuse meters for tourists; step onto the main avenue to wave down a moving cab.', //
          },
        ],
      },
      {
        id: 'gueliz-hivernage-ride-app',
        mode: 'ride-app',
        label: 'Uber / Roby / InDrive',
        tag: 'Late Night Option',
        price: {
          currency: 'MAD',
          min: 18,
          max: 30,
          unit: 'per-ride',
          meterExpected: false,
          priceNote: 'Useful after midnight leaving Hivernage lounges when street taxis demand flat tourist rates.', //
        },
        durationMinutes: { min: 5, max: 10 },
        distanceKm: 1.9,
        comfort: 4,
        availability: 'frequent',
        operatorsOrApps: ['Uber', 'Roby', 'InDrive'], //
        pickupPoint: 'Guéliz side street or Hivernage avenue curb',
        dropoffPoint: 'Exact Venue / Hotel Entrance',
      },
      {
        id: 'gueliz-hivernage-bus',
        mode: 'city-bus',
        label: 'Marrakech Hafila City Bus (Lines 11, 12, 18)',
        tag: 'Cheapest Transit',
        price: {
          currency: 'MAD',
          fixed: 5,
          unit: 'per-person',
          priceNote:
            '5 MAD cash to driver on regular city buses via Grande Poste / ONCF; skip Airport Express Line 19 (Gare ONCF – Le Méridien), which charges a flat 30 MAD.', //,
        },
        durationMinutes: { min: 10, max: 18 }, //
        distanceKm: 2.0,
        comfort: 2,
        availability: 'daytime-only',
        operatorsOrApps: ['SGTUPM / Marrakech Hafila (formerly Alsa)'],
        pickupPoint: 'Grande Poste / Carré Eden / ONCF Station', //
        dropoffPoint: 'Menara Mall / Avenue Mohammed VI (Hivernage)',
      },
    ],
    categoryNotes: {
      stays: 'Both modern districts offer full car drop-off to hotel receptions; easily walked with rolling carry-ons along paved sidewalks.', //
      eats: 'Effortless dinner-and-drinks pairing between Guéliz bistros and Hivernage rooftop lounges or nightclubs.', //
      'things-to-do': 'Connects Théâtre Royal and Guéliz galleries with Palais des Congrès and Menara Gardens.', //
      shops: 'Links Carré Eden shopping center (Guéliz) with Menara Mall (Hivernage) in under 10 minutes by car.', //
    },
  },

  // 142. Guéliz <-> Majorelle
  {
    id: 'marrakech:gueliz->majorelle',
    cityId: 'marrakech',
    fromNeighborhood: 'Guéliz',
    toNeighborhood: 'Majorelle',
    bidirectional: true,
    summary:
      'Jardin Majorelle and Musée Yves Saint Laurent sit immediately on the northern edge of Guéliz (~1.4 km from Place du 16 Novembre / Carré Eden). Walking takes 15–22 minutes along wide sidewalks and avoids aggressive gate taxi ranks, while a metered petit taxi takes 4–8 minutes (8–15 MAD day).', //,,
    estimatedDistanceKm: 1.4,
    options: [
      {
        id: 'gueliz-majorelle-walk',
        mode: 'walk',
        label: 'Walk North via Boulevard Abdelkrim El Khattabi / Rue de Yougoslavie',
        recommended: true,
        tag: 'Best Overall',
        price: {
          currency: 'MAD',
          fixed: 0,
          unit: 'per-person',
        },
        durationMinutes: { min: 15, max: 22 }, //
        distanceKm: 1.4,
        comfort: 4,
        availability: 'always',
        info: 'Easy, flat sidewalk walk (~1.2–1.7 km from central Guéliz hotels and Carré Eden) straight up to Rue Yves Saint Laurent.', //
        pickupPoint: 'Place du 16 Novembre / Carré Eden (Guéliz)',
        dropoffPoint: 'Jardin Majorelle / Musée Yves Saint Laurent (Rue Yves Saint Laurent)', //
        guideSteps: [
          {
            stepNumber: 1,
            title: 'Buy Your Majorelle Ticket Online Before Walking Over',
            description:
              'Jardin Majorelle tickets (~170 MAD) are sold exclusively online with timed QR codes—skip touts outside claiming to sell fast-track tickets.', //,,
            landmarkOrStop: 'Jardin Majorelle Gate (Rue Yves Saint Laurent)',
          },
        ],
      },
      {
        id: 'gueliz-majorelle-petit-taxi',
        mode: 'petit-taxi',
        label: 'Beige Petit Taxi (Metered)',
        tag: 'Summer Heat / Quick',
        price: {
          currency: 'MAD',
          min: 10,
          max: 18,
          unit: 'per-ride',
          meterExpected: true,
          priceNote:
            'Official metered daytime fare is ~8–15 MAD, yet parked cabs at Carré Eden and outside Jardin Majorelle\'s gate routinely demand 40–70 MAD flat. Walk 5 min west onto Boulevard Yaacoub El Mansour before hailing a cab back.', //
          nightSurchargeNote: '+50% legal surcharge after 20:00 (12–24 MAD).',
        },
        durationMinutes: { min: 4, max: 8 },
        distanceKm: 1.6,
        comfort: 3,
        availability: 'always',
        info: 'Quick 5-minute hop in midday heat or when rushing for an 08:00 timed entry slot.',
        pickupPoint: 'Avenue Mohammed V (moving cab) or Boulevard Yaacoub El Mansour',
        dropoffPoint: 'Rue Yves Saint Laurent or Carré Eden / Place du 16 Novembre',
      },
      {
        id: 'gueliz-majorelle-ride-app',
        mode: 'ride-app',
        label: 'Uber / Roby / InDrive',
        price: {
          currency: 'MAD',
          min: 18,
          max: 30,
          unit: 'per-ride',
          meterExpected: false,
          priceNote:
            'Smooth from Guéliz hotels; when leaving Jardin Majorelle, walk 5–10 min west away from the tourist gate before booking InDrive to avoid police/taxi confrontation.', //
        },
        durationMinutes: { min: 5, max: 9 },
        distanceKm: 1.6,
        comfort: 4,
        availability: 'frequent',
        operatorsOrApps: ['Uber', 'Roby', 'InDrive'], //
        pickupPoint: 'Guéliz street or Boulevard Yaacoub El Mansour (west of Majorelle)',
        dropoffPoint: 'Rue Yves Saint Laurent or Central Guéliz',
      },
      {
        id: 'gueliz-majorelle-bus',
        mode: 'city-bus',
        label: 'Marrakech Hafila City Bus (Lines 11, 12, 15, 18)',
        tag: 'Cheapest Transit',
        price: {
          currency: 'MAD',
          fixed: 5,
          unit: 'per-person',
          priceNote: '5 MAD cash to driver from Grande Poste / Carré Eden to Ben Tbib / Alfa 2000 stops.', //,
        },
        durationMinutes: { min: 10, max: 16 },
        distanceKm: 1.6,
        comfort: 2,
        availability: 'daytime-only',
        operatorsOrApps: ['SGTUPM / Marrakech Hafila (formerly Alsa)'], //
        pickupPoint: 'Grande Poste / Carré Eden', //
        dropoffPoint: 'Ben Tbib / Alfa 2000 (2–6 min walk to Majorelle)', //
      },
    ],
    categoryNotes: {
      stays: 'Guéliz hotels sit within an easy 15–20 minute walk of Jardin Majorelle—great for beating tour buses at 08:00.', //,
      eats: 'Combine morning garden visits with Guéliz cafés, bakeries, or Rue Yves Saint Laurent lunch patios.', //
      'things-to-do': 'Musée Yves Saint Laurent closes on Wednesdays; book combo tickets online on the official site.', //
      shops: '33 Rue Majorelle opposite the garden pairs nicely with Guéliz concept stores and MACMA gallery.', //
    },
  },

  // 143. Guéliz <-> Palmeraie
  {
    id: 'marrakech:gueliz->palmeraie',
    cityId: 'marrakech',
    fromNeighborhood: 'Guéliz',
    toNeighborhood: 'Palmeraie',
    bidirectional: true,
    summary:
      'Travels 9–14 km east-northeast from central Guéliz past Semlalia, Daoudiate, and Route de Fès to the sprawling Palmeraie oasis resorts and villas. Negotiated grand taxis or Uber VTCs (75–160 MAD) are the most dependable choices, as outer Palmeraie sits beyond normal petit-taxi meter zones.', //,,
    estimatedDistanceKm: 9.5,
    options: [
      {
        id: 'gueliz-palmeraie-grand-taxi',
        mode: 'grand-taxi',
        label: 'Private Grand Taxi (Negotiated) or Hotel Transfer',
        recommended: true,
        tag: 'Best Overall',
        price: {
          currency: 'MAD',
          min: 80,
          max: 160,
          unit: 'per-car',
          meterExpected: false,
          priceNote:
            'No meter; agree the full car fare upfront (80–110 MAD to inner Palmeraie, 120–160 MAD to outer resorts). Hotels inside Palmeraie routinely quote 150–200 MAD for taxis returning to Guéliz.', //
          nightSurchargeNote: 'Expect 150–220 MAD after 20:00 or for unpaved villa tracks.',
        },
        durationMinutes: { min: 18, max: 32 },
        distanceKm: 10.5,
        comfort: 4,
        availability: 'always',
        info: 'Direct ride east-northeast across Daoudiate and Route de Fès onto Circuit de la Palmeraie without urban petit-taxi boundary refusals.', //
        pickupPoint: 'Central Guéliz or Palmeraie Resort Gate',
        dropoffPoint: 'Named Palmeraie Resort or Exact Villa GPS Pin', //
        guideSteps: [
          {
            stepNumber: 1,
            title: 'Give the Exact Resort or Villa Pin & Agree Return Transport',
            description:
              'Palmeraie spans many kilometers of palm groves; share the exact resort/villa pin and confirm whether your driver can return at a set time.', //
            landmarkOrStop: 'Circuit de la Palmeraie',
          },
        ],
      },
      {
        id: 'gueliz-palmeraie-ride-app',
        mode: 'ride-app',
        label: 'Uber (Licensed VTC) or InDrive',
        tag: 'No Haggling',
        price: {
          currency: 'MAD',
          min: 75,
          max: 150,
          unit: 'per-ride',
          meterExpected: false,
          priceNote:
            'Uber dispatches licensed VTCs smoothly outbound from Guéliz; returning from deep Palmeraie resorts, app availability is sparse so allow extra wait time or walk outside resort gates.', //,
        },
        durationMinutes: { min: 18, max: 34 },
        distanceKm: 10.5,
        comfort: 4,
        availability: 'limited',
        operatorsOrApps: ['Uber', 'InDrive', 'Roby'], //,
        pickupPoint: 'Guéliz Hotel / Street or Palmeraie Resort Entrance',
        dropoffPoint: 'Palmeraie Resort / Villa or Central Guéliz',
      },
      {
        id: 'gueliz-palmeraie-petit-taxi',
        mode: 'petit-taxi',
        label: 'Beige Petit Taxi (Inner Palmeraie Edge / Negotiated)',
        price: {
          currency: 'MAD',
          min: 60,
          max: 120,
          unit: 'per-ride',
          meterExpected: false,
          priceNote: 'Drivers may negotiate 60–120 MAD to inner Palmeraie / Route de Fès edge, but often refuse outer resorts beyond city limits.', //
        },
        durationMinutes: { min: 18, max: 28 },
        distanceKm: 9.0,
        comfort: 3,
        availability: 'limited',
        pickupPoint: 'Guéliz Main Boulevards',
        dropoffPoint: 'Inner Palmeraie / Route de Fès Edge',
      },
      {
        id: 'gueliz-palmeraie-private-transfer',
        mode: 'private-transfer',
        label: 'Pre-Booked Private Sedan / Minivan',
        tag: 'For Groups & Dinner',
        price: {
          currency: 'MAD',
          min: 180,
          max: 350,
          unit: 'per-car',
          meterExpected: false,
          priceNote: 'Stress-free fixed pricing for golf groups, villas, or late Palmeraie resort dinners.',
        },
        durationMinutes: { min: 18, max: 32 },
        distanceKm: 10.5,
        comfort: 5,
        availability: 'book-ahead',
        pickupPoint: 'Guéliz Hotel Lobby',
        dropoffPoint: 'Palmeraie Villa or Resort Lobby',
      },
    ],
    categoryNotes: {
      stays: 'Guéliz offers walkable cafés and cheap taxis compared to car-dependent Palmeraie resorts (~20–30 min apart).', //
      eats: 'Arrange return transport before heading out to Palmeraie resort restaurants for dinner.',
      'things-to-do': 'Quad-biking and camel-ride tours in the Palmeraie include hotel pickup from Guéliz.', //
      shops: 'Stock up at Carré Eden or Guéliz pharmacies/supermarkets before heading to Palmeraie villas.',
    },
  },

  // 144. Guéliz <-> Semlalia
  {
    id: 'marrakech:gueliz->semlalia',
    cityId: 'marrakech',
    fromNeighborhood: 'Guéliz',
    toNeighborhood: 'Semlalia',
    bidirectional: true,
    summary:
      'Immediately adjacent neighborhoods on Marrakech\'s northwestern grid (~1.6 km). Walking north takes 16–24 minutes along wide sidewalks, metered petit taxis take 4–8 minutes (8–15 MAD day), and City Bus 13 links Grande Poste / Carré Eden with Faculté des Sciences Semlalia for 5 MAD.', //,
    estimatedDistanceKm: 1.6,
    options: [
      {
        id: 'gueliz-semlalia-walk',
        mode: 'walk',
        label: 'Walk North via Avenue Abdelkrim El Khattabi / Moulay Abdellah',
        recommended: true,
        tag: 'Best Overall',
        price: {
          currency: 'MAD',
          fixed: 0,
          unit: 'per-person',
        },
        durationMinutes: { min: 16, max: 24 },
        distanceKm: 1.6,
        comfort: 4,
        availability: 'always',
        info: 'Flat sidewalk walk straight north from central Guéliz into Place Semlalia and Faculté des Sciences.', //
        pickupPoint: 'Place du 16 Novembre / Carré Eden (Guéliz)',
        dropoffPoint: 'Place Semlalia / Faculté des Sciences Semlalia',
      },
      {
        id: 'gueliz-semlalia-petit-taxi',
        mode: 'petit-taxi',
        label: 'Beige Petit Taxi (Metered)',
        tag: 'Fastest',
        price: {
          currency: 'MAD',
          min: 8,
          max: 16,
          unit: 'per-ride',
          meterExpected: true,
          priceNote:
            'Metered daytime fare is ~8–15 MAD. Moving cabs in both Guéliz and Semlalia use meters reliably; just avoid stationary cabs parked right outside Carré Eden.', //
          nightSurchargeNote: '+50% legal surcharge after 20:00 (12–24 MAD metered).',
        },
        durationMinutes: { min: 4, max: 8 },
        distanceKm: 1.8,
        comfort: 3,
        availability: 'always',
        info: 'Quick 5-minute ride north along Avenue Abdelkrim El Khattabi or Avenue Prince Moulay Abdellah.',
        pickupPoint: 'Avenue Mohammed V (Guéliz) or Place Semlalia',
        dropoffPoint: 'Place Semlalia / Faculté des Sciences or Guéliz',
      },
      {
        id: 'gueliz-semlalia-bus',
        mode: 'city-bus',
        label: 'Marrakech Hafila City Bus (Line 13 & Line 16)',
        tag: 'Cheapest Transit',
        price: {
          currency: 'MAD',
          fixed: 5,
          unit: 'per-person',
          priceNote: '5 MAD cash to driver; Line 13 runs directly between Grande Poste / Carré Eden and Faculté des Sciences Semlalia (~10–19 min).', //
        },
        durationMinutes: { min: 10, max: 19 }, //
        distanceKm: 1.9,
        comfort: 2,
        availability: 'daytime-only',
        operatorsOrApps: ['SGTUPM / Marrakech Hafila (formerly Alsa)'],
        pickupPoint: 'Grande Poste / Carré Eden (Guéliz)', //
        dropoffPoint: 'Faculté des Sciences Semlalia / Place Semlalia', //
      },
      {
        id: 'gueliz-semlalia-ride-app',
        mode: 'ride-app',
        label: 'Uber / Roby / InDrive',
        price: {
          currency: 'MAD',
          min: 18,
          max: 28,
          unit: 'per-ride',
          meterExpected: false,
          priceNote: 'Smooth pickups on quiet Semlalia residential streets.',
        },
        durationMinutes: { min: 5, max: 9 },
        distanceKm: 1.8,
        comfort: 4,
        availability: 'frequent',
        operatorsOrApps: ['Uber', 'Roby', 'InDrive'], //
        pickupPoint: 'Guéliz street or Semlalia apartment',
        dropoffPoint: 'Exact Address',
      },
    ],
    categoryNotes: {
      stays: 'Semlalia offers quieter, lower-priced apartments just a 5-minute taxi hop north of central Guéliz hotels.', //
      eats: 'Affordable student cafés and bakeries in Semlalia complement Guéliz\'s upscale dining.',
      'things-to-do': 'Right beside Jardin Majorelle and Cadi Ayyad University.',
      shops: 'Easy walking/taxi access to Carré Eden supermarket and neighborhood shops in Semlalia.',
    },
  },

  // 145. Guéliz <-> Victor Hugo
  {
    id: 'marrakech:gueliz->victor-hugo',
    cityId: 'marrakech',
    fromNeighborhood: 'Guéliz',
    toNeighborhood: 'Victor Hugo',
    bidirectional: true,
    summary:
      'Neighboring Ville Nouvelle quarters (~1.3 km between central Guéliz / Carré Eden and the Lycée Victor Hugo / Institut Français hub). Walking takes 14–20 minutes, metered petit taxis take 4–8 minutes (8–14 MAD day), and direct City Buses 6, 16, and 23 run from Grande Poste / Carré Eden for 5 MAD.', //,,
    estimatedDistanceKm: 1.3,
    options: [
      {
        id: 'gueliz-victorhugo-walk',
        mode: 'walk',
        label: 'Walk Northwest via Place Abdelmoumen & Avenue de la 4ème DMM',
        recommended: true,
        tag: 'Best Overall',
        price: {
          currency: 'MAD',
          fixed: 0,
          unit: 'per-person',
        },
        durationMinutes: { min: 14, max: 20 },
        distanceKm: 1.3,
        comfort: 4,
        availability: 'always',
        info: 'Flat, shaded sidewalk stroll from Carré Eden / Place du 16 Novembre past Place Abdelmoumen straight to Lycée Victor Hugo and Institut Français.', //,
        pickupPoint: 'Carré Eden / Place du 16 Novembre (Guéliz)',
        dropoffPoint: 'Lycée Victor Hugo / Institut Français',
      },
      {
        id: 'gueliz-victorhugo-petit-taxi',
        mode: 'petit-taxi',
        label: 'Beige Petit Taxi (Metered)',
        tag: 'Fastest',
        price: {
          currency: 'MAD',
          min: 8,
          max: 14,
          unit: 'per-ride',
          meterExpected: true,
          priceNote:
            'Metered daytime fare is ~8–14 MAD. Avoid school-run bottlenecks around 08:00, 12:00, and 16:30 if possible, and hail moving cabs off Carré Eden\'s main avenue.',
          nightSurchargeNote: '+50% legal surcharge after 20:00 (12–21 MAD metered).',
        },
        durationMinutes: { min: 4, max: 8 },
        distanceKm: 1.4,
        comfort: 3,
        availability: 'always',
        info: 'Quick hop northwest past Place Abdelmoumen to Place d\'Armes / Lycée Victor Hugo.', //
        pickupPoint: 'Avenue Mohammed V (Guéliz) or Avenue de la 4ème DMM (Victor Hugo)',
        dropoffPoint: 'Lycée Victor Hugo / Institut Français or Carré Eden',
      },
      {
        id: 'gueliz-victorhugo-bus',
        mode: 'city-bus',
        label: 'Marrakech Hafila City Bus (Lines 6, 16, 23, 30)',
        tag: 'Cheapest Transit',
        price: {
          currency: 'MAD',
          fixed: 5,
          unit: 'per-person',
          priceNote:
            '5 MAD cash to driver; Lines 6, 16, 23, and 30 run straight from Grande Poste / Carré Eden through Place Abdelmoumen to Place d\'Armes and Lycée Victor Hugo.', //,,
        },
        durationMinutes: { min: 7, max: 14 },
        distanceKm: 1.5,
        comfort: 2,
        availability: 'daytime-only',
        operatorsOrApps: ['SGTUPM / Marrakech Hafila (formerly Alsa)'],
        pickupPoint: 'Grande Poste / Carré Eden (Guéliz)', //
        dropoffPoint: 'Place d\'Armes / Lycée Victor Hugo / Acima Guéliz', //
      },
      {
        id: 'gueliz-victorhugo-ride-app',
        mode: 'ride-app',
        label: 'Uber / Roby / InDrive',
        price: {
          currency: 'MAD',
          min: 18,
          max: 28,
          unit: 'per-ride',
          meterExpected: false,
          priceNote: 'App minimum makes it pricier than walking or a metered cab, though handy with groceries or luggage.',
        },
        durationMinutes: { min: 5, max: 9 },
        distanceKm: 1.4,
        comfort: 4,
        availability: 'frequent',
        operatorsOrApps: ['Uber', 'Roby', 'InDrive'], //
        pickupPoint: 'Guéliz address or Victor Hugo residence',
        dropoffPoint: 'Exact Address',
      },
    ],
    categoryNotes: {
      stays: 'Victor Hugo gated residences sit within a 15-minute walk of Guéliz cafés and shops with quieter nights.',
      eats: 'French boulangeries and cafés around Institut Français blend seamlessly with Guéliz bistros.',
      'things-to-do': 'Easy walk to Institut Français cinema and cultural exhibitions.',
      shops: 'Acima supermarket, pharmacies, and Carré Eden sit directly along the corridor.', //
    },
  },

  // 146. Guéliz <-> Targa
  {
    id: 'marrakech:gueliz->targa',
    cityId: 'marrakech',
    fromNeighborhood: 'Guéliz',
    toNeighborhood: 'Targa',
    bidirectional: true,
    summary:
      'Runs ~4.8 km northwest straight out Avenue de la 4ème DMM and Route de Targa from Guéliz to the leafy western villa suburb of Targa. Metered petit taxis take 10–18 minutes (20–34 MAD day), while direct City Buses 6, 15, 16, and 23 from Grande Poste / Carré Eden cost 5 MAD.', //,,
    estimatedDistanceKm: 4.8,
    options: [
      {
        id: 'gueliz-targa-petit-taxi',
        mode: 'petit-taxi',
        label: 'Beige Petit Taxi (Metered)',
        recommended: true,
        tag: 'Best Overall',
        price: {
          currency: 'MAD',
          min: 20,
          max: 34,
          unit: 'per-ride',
          meterExpected: true,
          priceNote:
            'Metered daytime fare is ~20–32 MAD to Carrefour Targa / Domaine Targa. Moving cabs in Guéliz run meters readily; returning from quiet Targa villa streets, walk out to Route de Targa or use Uber/InDrive.',
          nightSurchargeNote: '+50% legal surcharge after 20:00 (30–51 MAD metered).',
        },
        durationMinutes: { min: 10, max: 18 },
        distanceKm: 5.0,
        comfort: 3,
        availability: 'always',
        info: 'Direct ride northwest via Place Abdelmoumen and Lycée Victor Hugo straight out Route de Targa.', //
        pickupPoint: 'Avenue Mohammed V (Guéliz) or Route de Targa / Carrefour Targa',
        dropoffPoint: 'Carrefour Targa / Villa Gate or Place du 16 Novembre / Carré Eden', //
        guideSteps: [
          {
            stepNumber: 1,
            title: 'Give Carrefour Targa Plus Your Residence Name',
            description:
              'Say "Route de Targa / Carrefour Targa, compteur s\'il vous plaît" and use Maps to direct the final gated-villa turn.', //
            landmarkOrStop: 'Carrefour Targa / Domaine Targa',
          },
        ],
      },
      {
        id: 'gueliz-targa-bus',
        mode: 'city-bus',
        label: 'Marrakech Hafila City Bus (Direct Lines 6, 15, 16, 23)',
        tag: 'Cheapest',
        price: {
          currency: 'MAD',
          fixed: 5,
          unit: 'per-person',
          priceNote:
            '5 MAD cash to driver. Line 6 (Grande Poste / Carré Eden – Route Targa – Carrefour – CNSS), Line 23 (Carré Eden – Carrefour – Domaine Targa), and Line 16 (Carré Eden – Entrée Targa) run directly from central Guéliz.', //,,
        },
        durationMinutes: { min: 18, max: 32 },
        distanceKm: 5.2,
        comfort: 2,
        availability: 'daytime-only',
        operatorsOrApps: ['SGTUPM / Marrakech Hafila (formerly Alsa)'],
        pickupPoint: 'Grande Poste / Carré Eden (Guéliz)', //
        dropoffPoint: 'Carrefour Targa / CNSS / Domaine Targa / Entrée Targa', //,
      },
      {
        id: 'gueliz-targa-ride-app',
        mode: 'ride-app',
        label: 'Uber / Roby / InDrive',
        tag: 'Best Returning',
        price: {
          currency: 'MAD',
          min: 28,
          max: 48,
          unit: 'per-ride',
          meterExpected: false,
          priceNote: 'Essential when leaving quiet Targa villa cul-de-sacs where cruising petit taxis are scarce.', //
        },
        durationMinutes: { min: 11, max: 20 },
        distanceKm: 5.0,
        comfort: 4,
        availability: 'frequent',
        operatorsOrApps: ['Uber', 'Roby', 'InDrive'], //
        pickupPoint: 'Guéliz address or Targa Villa Gate',
        dropoffPoint: 'Targa Residence Gate or Guéliz',
      },
    ],
    categoryNotes: {
      stays: 'Targa villas sit just 12–15 minutes northwest of Guéliz\'s restaurants and ONCF Train Station.', //
      eats: 'Casual cafés near Carrefour Targa; hop into Guéliz for wider restaurant and bar choices.',
      'things-to-do': 'Direct corridor to the A3/A7 motorway interchange for west-bound road trips.',
      shops: 'Carrefour Targa handles daily groceries, while Guéliz offers Carré Eden boutiques.', //
    },
  },

  // 147. Guéliz <-> Sidi Youssef Ben Ali
  {
    id: 'marrakech:gueliz->sidi-youssef-ben-ali',
    cityId: 'marrakech',
    fromNeighborhood: 'Guéliz',
    toNeighborhood: 'Sidi Youssef Ben Ali',
    bidirectional: true,
    summary:
      'Crosses ~5.5 km southeast from Guéliz past Koutoubia and Sidi Mimoun / Bab Aghmat to Sidi Youssef Ben Ali (SYBA, or ~7.8 km south to MACAAL Museum in Al Maaden). Metered petit taxis take 13–24 minutes (24–46 MAD day), while direct City Bus 6 links Grande Poste / Carré Eden with Souk SYBA for 5 MAD.', //,,,
    estimatedDistanceKm: 5.5,
    options: [
      {
        id: 'gueliz-syba-petit-taxi',
        mode: 'petit-taxi',
        label: 'Beige Petit Taxi (Metered)',
        recommended: true,
        tag: 'Best Overall',
        price: {
          currency: 'MAD',
          min: 24,
          max: 46,
          unit: 'per-ride',
          meterExpected: true,
          priceNote:
            'Metered daytime fare is ~24–36 MAD to northern SYBA (Bab Aghmat / Souk SYBA) and ~32–46 MAD to MACAAL Museum in Al Maaden. Hail a moving cab away from Carré Eden / ONCF Station ranks.', //
          nightSurchargeNote: '+50% legal surcharge after 20:00 (36–69 MAD metered).',
        },
        durationMinutes: { min: 13, max: 25 },
        distanceKm: 5.8,
        comfort: 3,
        availability: 'always',
        info: 'Drives down Avenue Mohammed V past Koutoubia, Sidi Mimoun, and Bab Rob to Souk SYBA or south to Al Maaden / MACAAL.', //
        pickupPoint: 'Avenue Mohammed V (Guéliz) or SYBA Market / MACAAL Gate',
        dropoffPoint: 'Souk Sidi Youssef Ben Ali / MACAAL Museum or Guéliz',
        guideSteps: [
          {
            stepNumber: 1,
            title: 'Distinguish Souk SYBA From MACAAL Al Maaden',
            description:
              'Say "Souk Sidi Youssef Ben Ali" or "Musée MACAAL Al Maaden, compteur s\'il vous plaît" so the driver takes the right exit past Bab Aghmat.', //
            landmarkOrStop: 'Souk SYBA / MACAAL Museum',
          },
        ],
      },
      {
        id: 'gueliz-syba-bus',
        mode: 'city-bus',
        label: 'Marrakech Hafila City Bus (Direct Line 6 or Line 9)',
        tag: 'Cheapest',
        price: {
          currency: 'MAD',
          fixed: 5,
          unit: 'per-person',
          priceNote:
            '5 MAD cash to driver; Line 6 (Grande Poste / Carré Eden – Bab Doukkala – Koutoubia – Sidi Mimoun – Souk Sidi Youssef Ben Ali) runs directly in ~28–38 min; Line 9 also connects Carré Eden with SYBA.', //,,,
        },
        durationMinutes: { min: 28, max: 40 }, //
        distanceKm: 6.4,
        comfort: 2,
        availability: 'daytime-only',
        operatorsOrApps: ['SGTUPM / Marrakech Hafila (formerly Alsa)'],
        pickupPoint: 'Grande Poste / Carré Eden (Guéliz)', //
        dropoffPoint: 'Souk Sidi Youssef Ben Ali / Sidi Youssef Ben Ali', //
      },
      {
        id: 'gueliz-syba-ride-app',
        mode: 'ride-app',
        label: 'Uber / Roby / InDrive',
        tag: 'Best for MACAAL Return',
        price: {
          currency: 'MAD',
          min: 32,
          max: 58,
          unit: 'per-ride',
          meterExpected: false,
          priceNote: '32–44 MAD to northern SYBA; 42–58 MAD to MACAAL / Al Maaden (especially useful returning from the museum).',
        },
        durationMinutes: { min: 14, max: 25 },
        distanceKm: 5.8,
        comfort: 4,
        availability: 'frequent',
        operatorsOrApps: ['Uber', 'Roby', 'InDrive'], //
        pickupPoint: 'Guéliz street or MACAAL Museum Gate',
        dropoffPoint: 'SYBA / MACAAL or Guéliz',
      },
    ],
    categoryNotes: {
      stays: 'Base in Guéliz for modern hotels and cafés, and take a 20-minute cab ride to MACAAL in southern SYBA by day.',
      eats: 'Cheap local grills near SYBA Market or the daytime café at MACAAL Museum.',
      'things-to-do': 'MACAAL (Museum of African Contemporary Art Al Maaden, Wed–Sun 10:00–18:00) is an essential contemporary art stop from Guéliz.',
      shops: 'Local produce markets in SYBA vs. modern malls in Guéliz.',
    },
  },

  // 148. Guéliz <-> Bab Aylen
  {
    id: 'marrakech:gueliz->bab-aylen',
    cityId: 'marrakech',
    fromNeighborhood: 'Guéliz',
    toNeighborhood: 'Bab Aylen',
    bidirectional: true,
    summary:
      'Crosses ~4.0 km east from Guéliz past Bab Doukkala and the northern Medina walls to the quiet eastern gate of Bab Aylan (Bab Aylen). Metered petit taxis take 11–18 minutes (18–28 MAD day), while direct City Bus 9 connects Carré Eden and Bab Aylan for 5 MAD.', //,,
    estimatedDistanceKm: 4.0,
    options: [
      {
        id: 'gueliz-babaylen-petit-taxi',
        mode: 'petit-taxi',
        label: 'Beige Petit Taxi (Metered)',
        recommended: true,
        tag: 'Best Overall',
        price: {
          currency: 'MAD',
          min: 18,
          max: 28,
          unit: 'per-ride',
          meterExpected: true,
          priceNote:
            'Metered daytime fare is ~18–26 MAD. Ask for "Bab Aylan" or "Triq Bab Aylan, compteur s\'il vous plaît" and hail moving cabs off Carré Eden\'s rank.', //
          nightSurchargeNote: '+50% legal surcharge after 20:00 (27–42 MAD metered).',
        },
        durationMinutes: { min: 11, max: 18 },
        distanceKm: 4.3,
        comfort: 3,
        availability: 'always',
        info: 'Loops around the northern walls via Bab Doukkala, Bab El Khemis, and Bab Debbagh straight to Bab Aylan Gate or Triq Bab Aylan.',
        pickupPoint: 'Avenue Mohammed V (Guéliz) or Bab Aylan Gate',
        dropoffPoint: 'Bab Aylan Gate / Triq Bab Aylan Road End or Place du 16 Novembre',
        guideSteps: [
          {
            stepNumber: 1,
            title: 'Request "Bab Aylan" or "Triq Bab Aylan"',
            description:
              'If staying in an eastern Medina riad near Ben Salah, ask for "Triq Bab Aylan" so the cab drops you inside the drivable lane end.',
            landmarkOrStop: 'Bab Aylan Gate / Triq Bab Aylan',
          },
        ],
      },
      {
        id: 'gueliz-babaylen-ride-app',
        mode: 'ride-app',
        label: 'Uber / Roby / InDrive',
        tag: 'No Haggling',
        price: {
          currency: 'MAD',
          min: 26,
          max: 42,
          unit: 'per-ride',
          meterExpected: false,
          priceNote: 'Pin Bab Aylan Gate or Triq Bab Aylan rather than pedestrian side derbs inside the eastern Medina.',
        },
        durationMinutes: { min: 12, max: 19 },
        distanceKm: 4.3,
        comfort: 4,
        availability: 'frequent',
        operatorsOrApps: ['Uber', 'Roby', 'InDrive'], //
        pickupPoint: 'Guéliz street or Bab Aylan Gate',
        dropoffPoint: 'Bab Aylan Gate / Triq Bab Aylan or Guéliz',
      },
      {
        id: 'gueliz-babaylen-bus',
        mode: 'city-bus',
        label: 'Marrakech Hafila City Bus (Direct Line 9)',
        tag: 'Cheapest',
        price: {
          currency: 'MAD',
          fixed: 5,
          unit: 'per-person',
          priceNote: '5 MAD cash to driver; Line 9 passes both Carré Eden / Bab Doukkala and Bab Aylan (transferring via Line 12/32 takes ~40–45 min).', //,,
        },
        durationMinutes: { min: 26, max: 42 }, //
        distanceKm: 4.8,
        comfort: 2,
        availability: 'daytime-only',
        operatorsOrApps: ['SGTUPM / Marrakech Hafila (formerly Alsa)'],
        pickupPoint: 'Carré Eden (Guéliz)', //
        dropoffPoint: 'Bab Aylan Stop', //
      },
    ],
    categoryNotes: {
      stays: 'Useful 15-minute taxi hop between a quiet eastern Medina riad in Bab Aylan and the ONCF Train Station or Guéliz hotels.',
      eats: 'Bab Aylan riads rely heavily on Guéliz for late-night modern dining, bars, and cafés; take a metered cab or Uber back to Bab Aylan Gate after dark.',
      'things-to-do': 'Connects Théâtre Royal and Guéliz galleries with Qadi Ayyad Mausoleum, Bab Debbagh tanneries, and eastern Medina craft lanes.',
      shops: 'Modern boutiques and supermarkets in Guéliz vs. neighborhood bakeries and workshops at Bab Aylan.',
    },
  },
];

// C) Include if researching City-to-City Routes
export const RESEARCHED_CITY_TO_CITY_ROUTES: CityToCityRoute[] = [];
```restore


import type {
  CityTransportProfile,
  NeighborhoodZoneGroup,
  NeighborhoodRoute,
  CityToCityRoute,
} from '../schema';

// A) Include if researching a City Profile
export const RESEARCHED_CITY_PROFILE: Record<string, CityTransportProfile> = {};

// B) Include if researching Neighborhood Zones & Intra-City Routes
export const RESEARCHED_NEIGHBORHOOD_ZONES: NeighborhoodZoneGroup[] = [];

export const RESEARCHED_NEIGHBORHOOD_ROUTES: NeighborhoodRoute[] = [
  // 149. Guéliz <-> Daoudiate
  {
    id: 'marrakech:gueliz->daoudiate',
    cityId: 'marrakech',
    fromNeighborhood: 'Guéliz',
    toNeighborhood: 'Daoudiate',
    bidirectional: true,
    summary:
      'Short ~3.0 km hop northeast from central Guéliz across Boulevard Abdelkrim El Khattabi into the lively residential and student quarter of Daoudiate. A metered petit taxi takes 7–13 minutes (12–22 MAD day), while City Buses 9, 11, 13, and 32 link the corridor for 5 MAD.', //,,,,
    estimatedDistanceKm: 3.0,
    options: [
      {
        id: 'gueliz-daoudiate-petit-taxi',
        mode: 'petit-taxi',
        label: 'Beige Petit Taxi (Metered)',
        recommended: true,
        tag: 'Best Overall',
        price: {
          currency: 'MAD',
          min: 12,
          max: 22,
          unit: 'per-ride',
          meterExpected: true,
          priceNote:
            'Metered daytime fare is ~12–20 MAD. Hail a moving cab off Avenue Mohammed V or Avenue Abdelkrim El Khattabi rather than stationary cabs parked right outside Carré Eden or ONCF Station.', //
          nightSurchargeNote: '+50% legal surcharge after 20:00 (18–33 MAD metered).',
        },
        durationMinutes: { min: 7, max: 13 },
        distanceKm: 3.1,
        comfort: 3,
        availability: 'always',
        info: 'Direct drive northeast via Boulevard Abdelkrim El Khattabi onto Avenue Daoudiate.',
        pickupPoint: 'Avenue Mohammed V (Guéliz) or Avenue Daoudiate',
        dropoffPoint: 'Takadoum / Municipal Pool / Wilaya / ENCG or Place du 16 Novembre', //
        guideSteps: [
          {
            stepNumber: 1,
            title: 'Give the Exact Daoudiate Landmark or Unit',
            description:
              'Ask for "Daoudiate Wilaya," "Piscine Municipale," or "ENCG, compteur s\'il vous plaît" so the driver heads to the right unit.', //
            landmarkOrStop: 'Takadoum / Municipal Swimming Pool / Wilaya', //
          },
        ],
      },
      {
        id: 'gueliz-daoudiate-ride-app',
        mode: 'ride-app',
        label: 'Uber / Roby / InDrive',
        tag: 'No Haggling',
        price: {
          currency: 'MAD',
          min: 18,
          max: 32,
          unit: 'per-ride',
          meterExpected: false,
          priceNote: 'Smooth pickups in both Guéliz and Daoudiate; on InDrive, select the Taxi tier or set a fixed fair offer.', //,
        },
        durationMinutes: { min: 8, max: 14 },
        distanceKm: 3.1,
        comfort: 4,
        availability: 'frequent',
        operatorsOrApps: ['Uber', 'Roby', 'InDrive'], //,
        pickupPoint: 'Guéliz street or Daoudiate unit entrance',
        dropoffPoint: 'Exact Address',
      },
      {
        id: 'gueliz-daoudiate-bus',
        mode: 'city-bus',
        label: 'Marrakech Hafila City Bus (Lines 9, 11, 13, 32)',
        tag: 'Cheapest',
        price: {
          currency: 'MAD',
          fixed: 5,
          unit: 'per-person',
          priceNote:
            '5 MAD cash to driver; Line 9 passes Carré Eden / Grande Poste and Daoudiate, Line 11 serves Cité Universitaire / Al Wahda 4, and Line 13 skirts the Izdihar/Daoudiate border.', //,,,
        },
        durationMinutes: { min: 15, max: 26 },
        distanceKm: 3.3,
        comfort: 2,
        availability: 'daytime-only',
        operatorsOrApps: ['SGTUPM / Marrakech Hafila (formerly Alsa)'],
        pickupPoint: 'Carré Eden / Grande Poste (Guéliz)', //
        dropoffPoint: 'Takadoum / Cité Universitaire / Wilaya (Daoudiate)', //,
      },
      {
        id: 'gueliz-daoudiate-walk',
        mode: 'walk',
        label: 'Walk via Avenue Abdelkrim El Khattabi & Avenue Daoudiate',
        price: {
          currency: 'MAD',
          fixed: 0,
          unit: 'per-person',
        },
        durationMinutes: { min: 32, max: 42 },
        distanceKm: 2.9,
        comfort: 3,
        availability: 'always',
        info: 'Flat sidewalk walk northeast across Boulevard Abdelkrim El Khattabi; comfortable in cooler morning or evening hours.',
        pickupPoint: 'Place du 16 Novembre / Carré Eden (Guéliz)',
        dropoffPoint: 'Avenue Daoudiate',
      },
    ],
    categoryNotes: {
      stays: 'Daoudiate offers lower-cost local apartments just a 10-minute ride northeast of Guéliz hotels and the ONCF Train Station.',
      eats: 'Busy student cafés, grills, and bakeries along Avenue Daoudiate at local prices.',
      'things-to-do': 'Close to local sports facilities, Cité Universitaire, and the Bab El Khemis flea market.',
      shops: 'Everyday supermarkets and neighborhood shops.',
    },
  },

  // 150. Guéliz <-> Mabrouka
  {
    id: 'marrakech:gueliz->mabrouka',
    cityId: 'marrakech',
    fromNeighborhood: 'Guéliz',
    toNeighborhood: 'Mabrouka',
    bidirectional: true,
    summary:
      'Short ~3.0 km northwest hop from central Guéliz past Majorelle and Semlalia off Route de Safi to Hay Mabrouka. A metered petit taxi takes 7–13 minutes (14–22 MAD day), while City Bus 16 from Grande Poste / Carré Eden connects to nearby Sidi Ghanem for 5 MAD.', //,,
    estimatedDistanceKm: 3.0,
    options: [
      {
        id: 'gueliz-mabrouka-petit-taxi',
        mode: 'petit-taxi',
        label: 'Beige Petit Taxi (Metered)',
        recommended: true,
        tag: 'Best Overall',
        price: {
          currency: 'MAD',
          min: 14,
          max: 22,
          unit: 'per-ride',
          meterExpected: true,
          priceNote:
            'Metered daytime fare runs 14–20 MAD. Ask for "Hay Mabrouka, Route de Safi" (near Sidi Ghanem / Attijari); hail moving cabs off Carré Eden\'s rank.', //
          nightSurchargeNote: '+50% legal surcharge after 20:00 (21–33 MAD metered).',
        },
        durationMinutes: { min: 7, max: 13 }, //
        distanceKm: 3.2,
        comfort: 3,
        availability: 'always',
        info: 'Drives northwest via Boulevard Abdelkrim El Khattabi and Route de Safi straight into Quartier Mabrouka.', //
        pickupPoint: 'Avenue Mohammed V (Guéliz) or Route de Safi (Mabrouka)',
        dropoffPoint: 'Quartier Mabrouka / Route de Safi or Carré Eden / Place du 16 Novembre',
        guideSteps: [
          {
            stepNumber: 1,
            title: 'Reference Route de Safi & Attijari Sidi Ghanem',
            description:
              'Say "Hay Mabrouka, Route de Safi, près d\'Attijari Sidi Ghanem, compteur s\'il vous plaît" and use Maps to guide the final apartment lane.',
            landmarkOrStop: 'Attijari Sidi Ghanem / Route de Safi',
          },
        ],
      },
      {
        id: 'gueliz-mabrouka-ride-app',
        mode: 'ride-app',
        label: 'Uber / Roby / InDrive',
        tag: 'Best Door-to-Door',
        price: {
          currency: 'MAD',
          min: 20,
          max: 34,
          unit: 'per-ride',
          meterExpected: false,
          priceNote: 'Convenient exact-pin pickup inside quiet Mabrouka apartment streets where empty street cabs may be a short walk away on Route de Safi.', //
        },
        durationMinutes: { min: 8, max: 14 },
        distanceKm: 3.2,
        comfort: 4,
        availability: 'frequent',
        operatorsOrApps: ['Uber', 'Roby', 'InDrive'], //
        pickupPoint: 'Guéliz street or Mabrouka residence gate',
        dropoffPoint: 'Mabrouka Residence Pin or Guéliz',
      },
      {
        id: 'gueliz-mabrouka-bus',
        mode: 'city-bus',
        label: 'Marrakech Hafila City Bus (Line 16 from Grande Poste / Carré Eden)',
        tag: 'Cheapest',
        price: {
          currency: 'MAD',
          fixed: 5,
          unit: 'per-person',
          priceNote:
            '5 MAD cash to driver; Line 16 runs from La Grande Poste / Carré Eden to Sidi Ghanem (~10 min walk into central Mabrouka), while Line 13 serves neighboring Izdihar.', //,,,
        },
        durationMinutes: { min: 20, max: 32 },
        distanceKm: 3.5,
        comfort: 2,
        availability: 'daytime-only',
        operatorsOrApps: ['SGTUPM / Marrakech Hafila (formerly Alsa)'],
        pickupPoint: 'La Grande Poste / Carré Eden (Guéliz)', //
        dropoffPoint: 'Sidi Ghanem / Route de Safi (10 min walk to Mabrouka)', //
      },
    ],
    categoryNotes: {
      stays: 'Mabrouka offers quiet, budget-friendly apartments just 10 minutes northwest of central Guéliz.',
      eats: 'Local cafés and casual restaurants off Route de Safi; hop into Guéliz for upscale dining and bars.',
      'things-to-do': 'Right beside Palooza Land family park and the Sidi Ghanem design district.',
      shops: 'Close to Sidi Ghanem interior showrooms and Marjane Route de Casa.',
    },
  },

  // 151. Guéliz <-> Massira (1-3)
  {
    id: 'marrakech:gueliz->massira-1-3',
    cityId: 'marrakech',
    fromNeighborhood: 'Guéliz',
    toNeighborhood: 'Massira (1-3)',
    bidirectional: true,
    summary:
      'Direct western transit spine (~4.5 km) linking Guéliz (Carré Eden / Grande Poste / Gare ONCF) with Al Massira 1, 2, and 3. Electric BRT 1 and City Buses 5, 6, 9, 10, and 13 run straight down the corridor for 5 MAD, while a metered petit taxi takes 10–18 minutes (18–32 MAD day).', //,,,
    estimatedDistanceKm: 4.5,
    options: [
      {
        id: 'gueliz-massira-petit-taxi',
        mode: 'petit-taxi',
        label: 'Beige Petit Taxi (Metered)',
        recommended: true,
        tag: 'Best Overall',
        price: {
          currency: 'MAD',
          min: 18,
          max: 32,
          unit: 'per-ride',
          meterExpected: true,
          priceNote:
            'Metered daytime fare is ~18–26 MAD to Massira 1 and ~24–32 MAD to Massira 3. Specify "Massira 1," "Massira 2," or "Massira 3" upfront and hail away from Carré Eden / ONCF Station ranks.', //
          nightSurchargeNote: '+50% legal surcharge after 20:00 (27–48 MAD metered).',
        },
        durationMinutes: { min: 10, max: 18 },
        distanceKm: 4.8,
        comfort: 3,
        availability: 'always',
        info: 'Direct ride west past Gare ONCF and Route d\'Essaouira into Massira 1, 2, and 3.',
        pickupPoint: 'Avenue Mohammed V / Avenue Hassan II (Guéliz) or Massira 1–3 Boulevards',
        dropoffPoint: 'Banque Populaire Massira 1 / Massira 2 / Terminus Massira 3 or Carré Eden',
        guideSteps: [
          {
            stepNumber: 1,
            title: 'State Massira 1, 2, or 3 Clearly',
            description:
              'For the bustling evening food and shopping square, ask for "Massira 1, Banque Populaire, compteur s\'il vous plaît."',
            landmarkOrStop: 'Banque Populaire Massira 1 / Massira 3',
          },
        ],
      },
      {
        id: 'gueliz-massira-bus',
        mode: 'city-bus',
        label: 'Marrakech BRT 1 & City Buses (Lines 5, 6, 9, 10, 13)',
        tag: 'Cheapest & Frequent',
        price: {
          currency: 'MAD',
          fixed: 5,
          unit: 'per-person',
          priceNote:
            '5 MAD cash to driver. Electric BRT 1 runs every 6–12 min (06:00–22:00) from Grande Poste / Carré Eden / Gare ONCF to Massira Marjane; Lines 5, 6, 9, 10, and 13 also stop at Grande Poste / Carré Eden.', //,,,
        },
        durationMinutes: { min: 16, max: 28 }, //
        distanceKm: 5.0,
        comfort: 3,
        availability: 'daytime-only',
        operatorsOrApps: ['City Bus Motajadida (BRT 1)', 'SGTUPM / Marrakech Hafila'], //
        pickupPoint: 'Grande Poste / Carré Eden / Gare ONCF (Guéliz)', //
        dropoffPoint: 'Massira - Marjane (BRT 1) / Banque Populaire Massira 1 / Massira 3',
      },
      {
        id: 'gueliz-massira-ride-app',
        mode: 'ride-app',
        label: 'Uber / Roby / InDrive',
        tag: 'Best Evening Return',
        price: {
          currency: 'MAD',
          min: 26,
          max: 46,
          unit: 'per-ride',
          meterExpected: false,
          priceNote:
            'Handy when returning to Guéliz from Massira 1\'s crowded night market after BRT 1 stops at 22:00; avoid ordering InDrive directly inside the ONCF Train Station forecourt.', //
        },
        durationMinutes: { min: 11, max: 20 },
        distanceKm: 4.8,
        comfort: 4,
        availability: 'frequent',
        operatorsOrApps: ['Uber', 'Roby', 'InDrive'], //
        pickupPoint: 'Guéliz street (100m from ONCF/Carré Eden ranks) or Massira 1–3',
        dropoffPoint: 'Massira 1 Market / Massira 2–3 or Guéliz',
      },
    ],
    categoryNotes: {
      stays: 'Base in Guéliz for cafés and ONCF train access, and visit Massira 1 in the evening by BRT 1 or petit taxi.',
      eats: 'Massira 1 square features lively, inexpensive local street food every night.',
      'things-to-do': 'Massira 3 leads onward toward Marrakech\'s Al Azzouzia intercity coach station.', //
      shops: 'Massira 1 night market and Marjane Route d\'Essaouira (BRT 1 terminus).', //
    },
  },

  // 152. Guéliz <-> Hay Hassani
  {
    id: 'marrakech:gueliz->hay-hassani',
    cityId: 'marrakech',
    fromNeighborhood: 'Guéliz',
    toNeighborhood: 'Hay Hassani',
    bidirectional: true,
    summary:
      'Short ~3.3 km trip west-southwest from Guéliz past the ONCF Train Station and Avenue d\'Essaouira into Marrakech\'s Hay Hassani quarter. Metered petit taxis take 8–14 minutes (15–24 MAD day), while direct City Buses 6, 22, 27, 43, and 66 depart Grande Poste / Carré Eden for 5 MAD.', //,,
    estimatedDistanceKm: 3.3,
    options: [
      {
        id: 'gueliz-hayhassani-petit-taxi',
        mode: 'petit-taxi',
        label: 'Beige Petit Taxi (Metered)',
        recommended: true,
        tag: 'Best Overall',
        price: {
          currency: 'MAD',
          min: 15,
          max: 24,
          unit: 'per-ride',
          meterExpected: true,
          priceNote:
            'Metered daytime fare runs 15–22 MAD. Ask for "Hay Hassani, Pharmacie Hay Hassani" or "Complexe Culturel Hay Hassani" and hail away from Carré Eden / ONCF ranks.',
          nightSurchargeNote: '+50% legal surcharge after 20:00 (23–36 MAD metered).',
        },
        durationMinutes: { min: 8, max: 14 },
        distanceKm: 3.5,
        comfort: 3,
        availability: 'always',
        info: 'Direct ride west past Gare ONCF and Route d\'Essaouira into Hay Hassani.',
        pickupPoint: 'Avenue Hassan II / Avenue Mohammed V (Guéliz) or Pharmacie Hay Hassani',
        dropoffPoint: 'Pharmacie Hay Hassani / Complexe Culturel or Guéliz',
        guideSteps: [
          {
            stepNumber: 1,
            title: 'Reference Complexe Culturel or Pharmacie Hay Hassani',
            description:
              'Tell the driver "Hay Hassani, Complexe Culturel" or "Pharmacie Hay Hassani, compteur s\'il vous plaît" so they don\'t confuse it with other neighborhoods.',
            landmarkOrStop: 'Complexe Culturel / Pharmacie Hay Hassani',
          },
        ],
      },
      {
        id: 'gueliz-hayhassani-bus',
        mode: 'city-bus',
        label: 'Marrakech Hafila City Bus (Direct Lines 6, 22, 27, 43, 66)',
        tag: 'Cheapest',
        price: {
          currency: 'MAD',
          fixed: 5,
          unit: 'per-person',
          priceNote:
            '5 MAD cash to driver; frequent buses from Grande Poste / Carré Eden / Gare ONCF run straight west to Pharmacie Hay Hassani / Complexe Culturel.', //,,
        },
        durationMinutes: { min: 14, max: 24 },
        distanceKm: 3.7,
        comfort: 2,
        availability: 'daytime-only',
        operatorsOrApps: ['SGTUPM / Marrakech Hafila (formerly Alsa)'],
        pickupPoint: 'Grande Poste / Carré Eden / Gare ONCF', //,
        dropoffPoint: 'Pharmacie Hay Hassani / Complexe Culturel',
      },
      {
        id: 'gueliz-hayhassani-ride-app',
        mode: 'ride-app',
        label: 'Uber / Roby / InDrive',
        tag: 'No Haggling',
        price: {
          currency: 'MAD',
          min: 22,
          max: 36,
          unit: 'per-ride',
          meterExpected: false,
          priceNote: 'Smooth pickups on Hay Hassani residential streets without rank negotiation.',
        },
        durationMinutes: { min: 9, max: 16 },
        distanceKm: 3.5,
        comfort: 4,
        availability: 'frequent',
        operatorsOrApps: ['Uber', 'Roby', 'InDrive'], //
        pickupPoint: 'Guéliz street or Hay Hassani pin',
        dropoffPoint: 'Hay Hassani Address or Guéliz',
      },
    ],
    categoryNotes: {
      stays: 'Residential Hay Hassani apartments sit just 10–12 minutes west of Guéliz shops and ONCF Train Station.',
      eats: 'Neighborhood bakeries and local cafés in Hay Hassani at everyday Moroccan prices.',
      'things-to-do': 'Residential district around the Hay Hassani Cultural Complex.',
      shops: 'Local produce stalls and everyday mini-markets.',
    },
  },

  // 153. Guéliz <-> M'hamid
  {
    id: 'marrakech:gueliz->m-hamid',
    cityId: 'marrakech',
    fromNeighborhood: 'Guéliz',
    toNeighborhood: 'M\'hamid',
    bidirectional: true,
    summary:
      'Travels ~4.8 km southwest from Guéliz past Hivernage, Menara Gardens, and Menara Airport to M\'hamid (not to be confused with Saharan M\'Hamid El Ghizlane). A metered petit taxi takes 11–19 minutes (20–34 MAD day), while direct City Bus 18 links Grande Poste / Gare ONCF with Ancien M\'hamid in ~24–26 minutes for 5 MAD.', //,,,,
    estimatedDistanceKm: 4.8,
    options: [
      {
        id: 'gueliz-mhamid-petit-taxi',
        mode: 'petit-taxi',
        label: 'Beige Petit Taxi (Metered)',
        recommended: true,
        tag: 'Best Overall',
        price: {
          currency: 'MAD',
          min: 20,
          max: 34,
          unit: 'per-ride',
          meterExpected: true,
          priceNote:
            'Metered daytime fare is ~20–28 MAD to Ancien M\'hamid and ~28–34 MAD to M\'hamid 9. Watch out near the Menara Airport perimeter where waiting cabs may demand 70–150 MAD airport flat fares—hail a moving cab on Avenue Guemassa.', //
          nightSurchargeNote: '+50% legal surcharge after 20:00 (30–51 MAD metered).',
        },
        durationMinutes: { min: 11, max: 19 },
        distanceKm: 5.2,
        comfort: 3,
        availability: 'always',
        info: 'Direct ride southwest via Avenue Hassan II, Menara Mall, Menara Gardens, and Avenue Guemassa.',
        pickupPoint: 'Avenue Hassan II / Avenue Mohammed V (Guéliz) or Avenue Guemassa (M\'hamid)',
        dropoffPoint: 'Ancien M\'hamid / M\'hamid Market / M\'hamid 9 or Guéliz', //
        guideSteps: [
          {
            stepNumber: 1,
            title: 'Specify Your M\'hamid Section & Insist on the Meter',
            description:
              'Ask for "Ancien M\'hamid," "Marché M\'hamid," or "M\'hamid 9, compteur s\'il vous plaît" and avoid airport-gate taxi queues.', //
            landmarkOrStop: 'Ancien M\'hamid / Mosquée M\'hamid 9',
          },
        ],
      },
      {
        id: 'gueliz-mhamid-bus',
        mode: 'city-bus',
        label: 'Marrakech Hafila City Bus (Direct Line 18, plus Line 12)',
        tag: 'Cheapest',
        price: {
          currency: 'MAD',
          fixed: 5,
          unit: 'per-person',
          priceNote:
            '5 MAD cash to driver; Line 18 runs directly from Grande Poste / Carré Eden / Office Haouz (Gare ONCF) to Ancien M\'hamid 1 & 2 in ~24–26 min (avoid Airport Line 19\'s 30 MAD shuttle fare unless going to the terminal).', //,,,
        },
        durationMinutes: { min: 24, max: 35 }, //,
        distanceKm: 5.6,
        comfort: 2,
        availability: 'daytime-only',
        operatorsOrApps: ['SGTUPM / Marrakech Hafila (formerly Alsa)'],
        pickupPoint: 'Grande Poste / Carré Eden / Office Haouz (Gare ONCF)', //,
        dropoffPoint: 'Ancien M\'hamid 1 & 2 / M\'hamid 9', //,
      },
      {
        id: 'gueliz-mhamid-ride-app',
        mode: 'ride-app',
        label: 'Uber / Roby / InDrive',
        tag: 'Early Flights',
        price: {
          currency: 'MAD',
          min: 28,
          max: 48,
          unit: 'per-ride',
          meterExpected: false,
          priceNote:
            'Great for early-morning airport/train links; stay 100m clear of both the ONCF Train Station forecourt and the Menara Airport terminal gate when requesting InDrive.', //,
        },
        durationMinutes: { min: 12, max: 21 },
        distanceKm: 5.2,
        comfort: 4,
        availability: 'frequent',
        operatorsOrApps: ['Uber', 'Roby', 'InDrive'], //
        pickupPoint: 'Guéliz street (100m from ONCF rank) or M\'hamid residence',
        dropoffPoint: 'M\'hamid Apartment or Guéliz / ONCF Station',
      },
    ],
    categoryNotes: {
      stays: 'M\'hamid apartments sit 5 min from Menara Airport and ~15 min from Guéliz\'s ONCF Train Station (note: distinct from Saharan M\'Hamid El Ghizlane 8 hours south).', //
      eats: 'Authentic Moroccan neighborhood street food and grills in M\'hamid at far lower prices than Guéliz bistros.',
      'things-to-do': 'Passes Menara Mall and Menara Gardens along the route.',
      shops: 'M\'hamid Central Market and local convenience stores.',
    },
  },

  // 154. Guéliz <-> Socoma
  {
    id: 'marrakech:gueliz->socoma',
    cityId: 'marrakech',
    fromNeighborhood: 'Guéliz',
    toNeighborhood: 'Socoma',
    bidirectional: true,
    summary:
      'Travels ~4.4 km west from Guéliz past the ONCF Train Station, Souk Azli, and Iziki to quiet residential Socoma. Metered petit taxis take 10–17 minutes (20–32 MAD day), while direct City Bus 66 (plus Lines 22, 27, 43) runs from Grande Poste / Carré Eden / Gare ONCF for 5 MAD.', //,,,
    estimatedDistanceKm: 4.4,
    options: [
      {
        id: 'gueliz-socoma-petit-taxi',
        mode: 'petit-taxi',
        label: 'Beige Petit Taxi (Metered)',
        recommended: true,
        tag: 'Best Overall',
        price: {
          currency: 'MAD',
          min: 20,
          max: 32,
          unit: 'per-ride',
          meterExpected: true,
          priceNote:
            'Metered daytime fare is ~20–30 MAD. Ask for "Socoma 1, Mosquée Socoma, compteur s\'il vous plaît" and hail away from Carré Eden / ONCF ranks.', //
          nightSurchargeNote: '+50% legal surcharge after 20:00 (30–48 MAD metered).',
        },
        durationMinutes: { min: 10, max: 17 },
        distanceKm: 4.6,
        comfort: 3,
        availability: 'always',
        info: 'Direct ride west past Gare ONCF, Menara, Souk Azli, and Iziki into Socoma.', //
        pickupPoint: 'Avenue Hassan II / Avenue Mohammed V (Guéliz) or Mosquée Socoma',
        dropoffPoint: 'Socoma 1 / Mosquée Socoma or Guéliz',
        guideSteps: [
          {
            stepNumber: 1,
            title: 'Reference Mosquée Socoma or Hammam Al Fatah',
            description:
              'Socoma interior blocks use lot numbers; name "Mosquée Socoma" first and guide the final residential turn with Maps.',
            landmarkOrStop: 'Mosquée Socoma',
          },
        ],
      },
      {
        id: 'gueliz-socoma-bus',
        mode: 'city-bus',
        label: 'Marrakech Hafila City Bus (Direct Line 66, plus 22, 27, 43)',
        tag: 'Cheapest',
        price: {
          currency: 'MAD',
          fixed: 5,
          unit: 'per-person',
          priceNote:
            '5 MAD cash to driver; Line 66 connects Grande Poste / Carré Eden / Gare ONCF directly with Socoma Terminus in ~20–30 min.', //,,,
        },
        durationMinutes: { min: 20, max: 32 },
        distanceKm: 5.0,
        comfort: 2,
        availability: 'daytime-only',
        operatorsOrApps: ['SGTUPM / Marrakech Hafila (formerly Alsa)'],
        pickupPoint: 'Grande Poste / Carré Eden / Gare ONCF', //,
        dropoffPoint: 'Socoma / Socoma 1', //
      },
      {
        id: 'gueliz-socoma-ride-app',
        mode: 'ride-app',
        label: 'Uber / Roby / InDrive',
        tag: 'No Haggling',
        price: {
          currency: 'MAD',
          min: 26,
          max: 44,
          unit: 'per-ride',
          meterExpected: false,
          priceNote: 'Convenient evening alternative after Line 66 finishes around 22:00.',
        },
        durationMinutes: { min: 11, max: 19 },
        distanceKm: 4.6,
        comfort: 4,
        availability: 'frequent',
        operatorsOrApps: ['Uber', 'Roby', 'InDrive'], //
        pickupPoint: 'Guéliz street or Socoma apartment',
        dropoffPoint: 'Socoma 1 / Lotissement Socoma or Guéliz',
      },
    ],
    categoryNotes: {
      stays: 'Calm, budget-friendly apartments in Socoma linked straight to Guéliz and the ONCF Train Station via Bus 66.', //
      eats: 'Simple neighborhood cafés and bakeries in Socoma vs. international restaurants in Guéliz.',
      'things-to-do': 'Visited locally for traditional neighborhood bathhouses such as Hammam Al Fatah beside Socoma Mosque.',
      shops: 'Everyday neighborhood groceries and pharmacies.',
    },
  },

  // 155. Guéliz <-> Iziki
  {
    id: 'marrakech:gueliz->iziki',
    cityId: 'marrakech',
    fromNeighborhood: 'Guéliz',
    toNeighborhood: 'Iziki',
    bidirectional: true,
    summary:
      'Direct ~3.6 km corridor west from Guéliz (Grande Poste / Carré Eden / Gare ONCF) along Avenue d\'Essaouira to Iziki. High-frequency electric BRT 1 buses (every 6–12 min, 06:00–22:00) plus Lines 5, 6, 22, 27, 43, and 66 reach Iziki in 12–20 minutes for 5 MAD, while metered petit taxis take 8–15 minutes (16–26 MAD day).', //,,,
    estimatedDistanceKm: 3.6,
    options: [
      {
        id: 'gueliz-iziki-petit-taxi',
        mode: 'petit-taxi',
        label: 'Beige Petit Taxi (Metered)',
        recommended: true,
        tag: 'Best Overall',
        price: {
          currency: 'MAD',
          min: 16,
          max: 26,
          unit: 'per-ride',
          meterExpected: true,
          priceNote:
            'Metered daytime fare is ~16–24 MAD. Ask for "Rond-Point Iziki, Avenue d\'Essaouira" or "Boulevard Laâyoune" and hail moving cabs off Carré Eden / ONCF ranks.',
          nightSurchargeNote: '+50% legal surcharge after 20:00 (24–39 MAD metered).',
        },
        durationMinutes: { min: 8, max: 15 },
        distanceKm: 3.8,
        comfort: 3,
        availability: 'always',
        info: 'Direct ride west via Gare ONCF, Aïn Mezouar, and Avenue d\'Essaouira.',
        pickupPoint: 'Avenue Hassan II / Avenue Mohammed V (Guéliz) or Rond-Point Iziki',
        dropoffPoint: 'Rond-Point Iziki / Avenue de Laâyoune or Guéliz',
        guideSteps: [
          {
            stepNumber: 1,
            title: 'Aim for Rond-Point Iziki or Boulevard Laâyoune',
            description:
              'Ask for "Iziki, Avenue d\'Essaouira" for the BRT corridor or "Boulevard Laâyoune" for southern blocks, and confirm the meter.',
            landmarkOrStop: 'Iziki BRT Stop / Rond-Point Iziki',
          },
        ],
      },
      {
        id: 'gueliz-iziki-bus',
        mode: 'city-bus',
        label: 'Marrakech BRT 1 & City Buses (Lines 5, 6, 22, 27, 43, 66)',
        tag: 'Cheapest & Frequent',
        price: {
          currency: 'MAD',
          fixed: 5,
          unit: 'per-person',
          priceNote:
            '5 MAD cash to driver. Electric BRT 1 runs directly from Grande Poste / Carré Eden / Gare ONCF to Iziki every 6–12 min (06:00–22:00), alongside Lines 5, 6, 22, 27, 43, and 66 (night bus 2N was phased out in late 2025).', //,,,,
        },
        durationMinutes: { min: 12, max: 20 },
        distanceKm: 4.0,
        comfort: 3,
        availability: 'daytime-only',
        operatorsOrApps: ['City Bus Motajadida (BRT 1)', 'SGTUPM / Marrakech Hafila'], //
        pickupPoint: 'Grande Poste / Carré Eden / Gare ONCF', //,
        dropoffPoint: 'Iziki BRT Stop / Avenue de Laâyoune', //
      },
      {
        id: 'gueliz-iziki-ride-app',
        mode: 'ride-app',
        label: 'Uber / Roby / InDrive',
        tag: 'No Haggling',
        price: {
          currency: 'MAD',
          min: 24,
          max: 38,
          unit: 'per-ride',
          meterExpected: false,
          priceNote: 'Convenient late-night option after BRT 1 finishes at 22:00.',
        },
        durationMinutes: { min: 9, max: 16 },
        distanceKm: 3.8,
        comfort: 4,
        availability: 'frequent',
        operatorsOrApps: ['Uber', 'Roby', 'InDrive'], //
        pickupPoint: 'Guéliz street (100m from ONCF rank) or Rond-Point Iziki',
        dropoffPoint: 'Iziki / Avenue de Laâyoune or Guéliz',
      },
    ],
    advices: [
      {
        id: 'giz-market-safety',
        type: 'safety',
        title: 'Guard Valuables in Crowded Iziki Markets',
        message:
          'Keep phones and cash zipped securely in Iziki\'s busy open-air produce markets and avoid unfamiliar side alleys after dark.',
      },
    ],
    categoryNotes: {
      stays: 'Working-class residential apartments; base in Guéliz and visit Iziki by day on BRT 1.',
      eats: 'Cheap local street snacks and cafés around Souika and Boulevard Laâyoune.',
      'things-to-do': 'Non-touristy local market district.',
      shops: 'Famous locally for discount open-air produce and household markets.',
    },
  },

  // 156. Guéliz <-> Azli
  {
    id: 'marrakech:gueliz->azli',
    cityId: 'marrakech',
    fromNeighborhood: 'Guéliz',
    toNeighborhood: 'Azli',
    bidirectional: true,
    summary:
      'Travels ~3.8 km west-southwest from Guéliz past the ONCF Train Station and Menara to Azli (Souk Azli / Avenue Laâyoune) and Azli Sud. Metered petit taxis take 9–16 minutes (18–28 MAD day), while direct City Buses 6, 14, 27, and 66 from Grande Poste / Carré Eden / Gare ONCF run for 5 MAD.', //,,,
    estimatedDistanceKm: 3.8,
    options: [
      {
        id: 'gueliz-azli-petit-taxi',
        mode: 'petit-taxi',
        label: 'Beige Petit Taxi (Metered)',
        recommended: true,
        tag: 'Best Overall',
        price: {
          currency: 'MAD',
          min: 18,
          max: 28,
          unit: 'per-ride',
          meterExpected: true,
          priceNote:
            'Metered daytime fare is ~18–26 MAD. Clarify "Souk Azli / Avenue Laâyoune" or "Azli Sud, Mosquée Azli Sud" and hail moving cabs off Carré Eden / ONCF ranks.',
          nightSurchargeNote: '+50% legal surcharge after 20:00 (27–42 MAD metered).',
        },
        durationMinutes: { min: 9, max: 16 },
        distanceKm: 4.0,
        comfort: 3,
        availability: 'always',
        info: 'Direct ride west via Gare ONCF, Menara, and Aïn Mezouar to Souk Azli / Avenue Laâyoune or Azli Sud.', //
        pickupPoint: 'Avenue Hassan II / Avenue Mohammed V (Guéliz) or Souk Azli / Avenue Laâyoune',
        dropoffPoint: 'Souk Azli / Mosquée Azli Sud or Guéliz',
        guideSteps: [
          {
            stepNumber: 1,
            title: 'Distinguish Azli (Souk Azli) From Azli Sud',
            description:
              'Ask for "Souk Azli / Avenue Laâyoune" for northern Azli or "Azli Sud, Mosquée Azli Sud" for southern blocks plus "compteur s\'il vous plaît."', //
            landmarkOrStop: 'Souk Azli / Mosquée Azli Sud',
          },
        ],
      },
      {
        id: 'gueliz-azli-bus',
        mode: 'city-bus',
        label: 'Marrakech Hafila City Bus (Direct Lines 6, 14, 27, 66)',
        tag: 'Cheapest',
        price: {
          currency: 'MAD',
          fixed: 5,
          unit: 'per-person',
          priceNote:
            '5 MAD cash to driver; Lines 6, 27, and 66 run from Grande Poste / Carré Eden / Gare ONCF to Souk Azli, while Line 14 serves Azli Sud directly.', //,,,
        },
        durationMinutes: { min: 15, max: 25 },
        distanceKm: 4.4,
        comfort: 2,
        availability: 'daytime-only',
        operatorsOrApps: ['SGTUPM / Marrakech Hafila (formerly Alsa)'],
        pickupPoint: 'Grande Poste / Carré Eden / Gare ONCF', //,
        dropoffPoint: 'Souk Azli (Lines 6, 27, 66) or Mosquée Azli Sud (Line 14)', //
      },
      {
        id: 'gueliz-azli-ride-app',
        mode: 'ride-app',
        label: 'Uber / Roby / InDrive',
        tag: 'No Haggling',
        price: {
          currency: 'MAD',
          min: 25,
          max: 40,
          unit: 'per-ride',
          meterExpected: false,
          priceNote: 'Smooth pickups along Boulevard Laâyoune and Lotissement Azli streets without meter negotiation.',
        },
        durationMinutes: { min: 10, max: 17 },
        distanceKm: 4.0,
        comfort: 4,
        availability: 'frequent',
        operatorsOrApps: ['Uber', 'Roby', 'InDrive'], //
        pickupPoint: 'Guéliz street (100m from ONCF rank) or Avenue Laâyoune (Azli)',
        dropoffPoint: 'Azli / Azli Sud or Guéliz',
      },
    ],
    categoryNotes: {
      stays: 'Calm, flat local apartment rentals connected straight to Guéliz and the ONCF Train Station via Buses 6, 14, 27, and 66.', //
      eats: 'Neighborhood Moroccan cafés and restaurants in Azli charging everyday local prices.',
      'things-to-do': 'Residential quarter; South Azli sits minutes from Route d\'Amizmiz resorts.',
      shops: 'Souk Azli, bakeries, pharmacies, and corner groceries along Avenue Laâyoune.', //
    },
  },
];

// C) Include if researching City-to-City Routes
export const RESEARCHED_CITY_TO_CITY_ROUTES: CityToCityRoute[] = [];
```restore

import type {
  CityTransportProfile,
  NeighborhoodZoneGroup,
  NeighborhoodRoute,
  CityToCityRoute,
} from '../schema';

// A) Include if researching a City Profile
export const RESEARCHED_CITY_PROFILE: Record<string, CityTransportProfile> = {};

// B) Include if researching Neighborhood Zones & Intra-City Routes
export const RESEARCHED_NEIGHBORHOOD_ZONES: NeighborhoodZoneGroup[] = [];

export const RESEARCHED_NEIGHBORHOOD_ROUTES: NeighborhoodRoute[] = [
  // 157. Hivernage <-> Majorelle
  {
    id: 'marrakech:hivernage->majorelle',
    cityId: 'marrakech',
    fromNeighborhood: 'Hivernage',
    toNeighborhood: 'Majorelle',
    bidirectional: true,
    summary:
      'Travels ~2.9 km north from Hivernage across Avenue Hassan II and Guéliz to Jardin Majorelle and Musée Yves Saint Laurent. A metered petit taxi takes 8–14 minutes (14–22 MAD day), while walking along shaded Ville Nouvelle sidewalks takes 35–42 minutes.',
    estimatedDistanceKm: 2.9,
    options: [
      {
        id: 'hivernage-majorelle-petit-taxi',
        mode: 'petit-taxi',
        label: 'Beige Petit Taxi (Metered)',
        recommended: true,
        tag: 'Best Overall',
        price: {
          currency: 'MAD',
          min: 14,
          max: 22,
          unit: 'per-ride',
          meterExpected: true,
          priceNote:
            'Metered daytime fare is ~14–20 MAD. Parked cabs outside Hivernage luxury hotels and outside Jardin Majorelle\'s gate routinely refuse meters and demand 40–70 MAD flat—step onto Avenue Mohammed VI / Avenue Echouhada or walk 5–10 min west of Majorelle onto Boulevard Yaacoub El Mansour before hailing.',
          nightSurchargeNote: '+50% legal surcharge after 20:00 (21–33 MAD metered).',
        },
        durationMinutes: { min: 8, max: 14 },
        distanceKm: 3.1,
        comfort: 3,
        availability: 'always',
        info: 'Direct ride north via Avenue Hassan II and Boulevard Abdelkrim El Khattabi onto Rue Yves Saint Laurent.',
        pickupPoint: 'Avenue Mohammed VI / Avenue Echouhada (Hivernage) or Boulevard Yaacoub El Mansour',
        dropoffPoint: 'Rue Yves Saint Laurent (Jardin Majorelle) or Hivernage Hotel',
        guideSteps: [
          {
            stepNumber: 1,
            title: 'Book Your Majorelle Timed QR Ticket Online First',
            description:
              'Jardin Majorelle tickets (~170 MAD) are sold online only—there is no ticket box office at the gate.',
            landmarkOrStop: 'Jardin Majorelle Gate',
          },
          {
            stepNumber: 2,
            title: 'Walk West Away From Majorelle Gate Before Hailing Return',
            description:
              'Skip parked cabs and InDrive pickups right outside the Majorelle entrance; walk 5–10 min west toward Boulevard Yaacoub El Mansour first.',
            landmarkOrStop: 'Boulevard Yaacoub El Mansour',
          },
        ],
      },
      {
        id: 'hivernage-majorelle-ride-app',
        mode: 'ride-app',
        label: 'Uber / Roby / InDrive',
        tag: 'No Haggling',
        price: {
          currency: 'MAD',
          min: 22,
          max: 36,
          unit: 'per-ride',
          meterExpected: false,
          priceNote:
            'Uber and Roby pick up smoothly from Hivernage hotels/apartments; when using InDrive, walk away from hotel taxi stands and Majorelle\'s front gate before requesting.',
        },
        durationMinutes: { min: 9, max: 15 },
        distanceKm: 3.1,
        comfort: 4,
        availability: 'frequent',
        operatorsOrApps: ['Uber', 'Roby', 'InDrive'],
        pickupPoint: 'Hivernage street (away from hotel ranks) or west of Majorelle',
        dropoffPoint: 'Rue Yves Saint Laurent or Hivernage Venue',
      },
      {
        id: 'hivernage-majorelle-bus',
        mode: 'city-bus',
        label: 'Marrakech Hafila City Bus (Lines 11, 12, 18 via Bab Doukkala / Guéliz)',
        tag: 'Cheapest',
        price: {
          currency: 'MAD',
          fixed: 5,
          unit: 'per-person',
          priceNote:
            '5 MAD cash to driver on regular orange city buses (confirm destination with the driver as some lines were renumbered after Dec 2025). Avoid Airport Express Line 19, which stops at Le Méridien and Bab Doukkala but charges 30 MAD.',
        },
        durationMinutes: { min: 20, max: 32 },
        distanceKm: 3.4,
        comfort: 2,
        availability: 'daytime-only',
        operatorsOrApps: ['SGTUPM / Marrakech Hafila (formerly Alsa)'],
        pickupPoint: 'Le Méridien / Menara Mall or Lycée Hassan 2',
        dropoffPoint: 'Ben Tbib / Alfa 2000 / Bab Doukkala',
      },
      {
        id: 'hivernage-majorelle-walk',
        mode: 'walk',
        label: 'Walk North Through Guéliz',
        price: {
          currency: 'MAD',
          fixed: 0,
          unit: 'per-person',
        },
        durationMinutes: { min: 35, max: 45 },
        distanceKm: 2.9,
        comfort: 3,
        availability: 'always',
        info: 'Flat, shaded sidewalk stroll north across Avenue Hassan II and straight through Guéliz to Rue Yves Saint Laurent; pleasant in cooler morning hours.',
        pickupPoint: 'Hivernage (Avenue Echouhada / Avenue Mohammed VI)',
        dropoffPoint: 'Jardin Majorelle',
      },
    ],
    categoryNotes: {
      stays: 'Hivernage resorts are ~10 minutes by car from Jardin Majorelle—great for an 08:00 timed slot before midday heat.',
      eats: 'Combine Rue Yves Saint Laurent lunch cafés with evening fine dining back in Hivernage.',
      'things-to-do': 'Musée Yves Saint Laurent closes Wednesdays; buy the combo ticket online beforehand.',
      shops: '33 Rue Majorelle opposite the garden complements Menara Mall retail in Hivernage.',
    },
  },

  // 158. Hivernage <-> Palmeraie
  {
    id: 'marrakech:hivernage->palmeraie',
    cityId: 'marrakech',
    fromNeighborhood: 'Hivernage',
    toNeighborhood: 'Palmeraie',
    bidirectional: true,
    summary:
      'Crosses ~11.2 km northeast from Hivernage across Marrakech to the isolated Palmeraie oasis resorts and villas. Because outer Palmeraie sits beyond urban petit-taxi meter zones, negotiated grand taxis, Uber VTCs, or private transfers (90–180 MAD) are the real-world standard.',
    estimatedDistanceKm: 11.2,
    options: [
      {
        id: 'hivernage-palmeraie-grand-taxi',
        mode: 'grand-taxi',
        label: 'Private Grand Taxi (Negotiated) or Resort Transfer',
        recommended: true,
        tag: 'Best Overall',
        price: {
          currency: 'MAD',
          min: 90,
          max: 180,
          unit: 'per-car',
          meterExpected: false,
          priceNote:
            'No meter; agree the full car fare upfront (90–120 MAD to inner Palmeraie, 130–180 MAD to outer resorts). Taxis waiting outside Palmeraie hotels routinely quote 150–200 MAD back to Hivernage.',
          nightSurchargeNote: 'Expect 150–220 MAD after 20:00 or for unpaved villa tracks.',
        },
        durationMinutes: { min: 20, max: 35 },
        distanceKm: 12.0,
        comfort: 4,
        availability: 'always',
        info: 'Direct drive across Guéliz and Daoudiate onto Route de Fès / Circuit de la Palmeraie without petit-taxi city-limit refusals.',
        pickupPoint: 'Hivernage Hotel / Avenue Mohammed VI or Palmeraie Resort Gate',
        dropoffPoint: 'Named Palmeraie Resort or Exact Villa GPS Pin',
        guideSteps: [
          {
            stepNumber: 1,
            title: 'Give the Exact Resort or Villa Pin & Plan Your Return',
            description:
              'Palmeraie stretches 10+ km across unmarked palm-grove tracks; confirm the exact resort/villa pin and pre-arrange a return pickup time.',
            landmarkOrStop: 'Circuit de la Palmeraie',
          },
        ],
      },
      {
        id: 'hivernage-palmeraie-ride-app',
        mode: 'ride-app',
        label: 'Uber (Licensed VTC) or InDrive',
        tag: 'No Haggling',
        price: {
          currency: 'MAD',
          min: 85,
          max: 165,
          unit: 'per-ride',
          meterExpected: false,
          priceNote:
            'Uber works well outbound from Hivernage apartments/avenues; returning from deep Palmeraie resorts, drivers are sparser so allow extra wait time or use your hotel\'s cab.',
        },
        durationMinutes: { min: 20, max: 36 },
        distanceKm: 12.0,
        comfort: 4,
        availability: 'limited',
        operatorsOrApps: ['Uber', 'InDrive', 'Roby'],
        pickupPoint: 'Hivernage street (away from hotel taxi ranks) or Palmeraie Resort Gate',
        dropoffPoint: 'Palmeraie Resort / Villa or Hivernage Hotel',
      },
      {
        id: 'hivernage-palmeraie-petit-taxi',
        mode: 'petit-taxi',
        label: 'Beige Petit Taxi (Inner Palmeraie Edge Only)',
        price: {
          currency: 'MAD',
          min: 70,
          max: 130,
          unit: 'per-ride',
          meterExpected: false,
          priceNote: 'May negotiate 70–130 MAD to the closer Route de Fès / Bab Atlas edge, but most petit taxis refuse deeper Palmeraie resorts beyond urban limits.',
        },
        durationMinutes: { min: 20, max: 32 },
        distanceKm: 10.5,
        comfort: 3,
        availability: 'limited',
        pickupPoint: 'Avenue Mohammed VI / Avenue Echouhada (Hivernage)',
        dropoffPoint: 'Inner Palmeraie / Route de Fès Edge',
      },
      {
        id: 'hivernage-palmeraie-private-transfer',
        mode: 'private-transfer',
        label: 'Pre-Booked Private Sedan / Minivan',
        tag: 'For Groups & Golf',
        price: {
          currency: 'MAD',
          min: 180,
          max: 350,
          unit: 'per-car',
          meterExpected: false,
          priceNote: 'Fixed door-to-door pricing (~15–25 EUR depending on distance up to 15 km and group size).',
        },
        durationMinutes: { min: 20, max: 35 },
        distanceKm: 12.0,
        comfort: 5,
        availability: 'book-ahead',
        pickupPoint: 'Hivernage Hotel Reception',
        dropoffPoint: 'Palmeraie Villa or Golf Clubhouse',
      },
    ],
    categoryNotes: {
      stays: 'Hivernage gives walkable cafés and easy taxis, whereas Palmeraie resorts are secluded pool sanctuaries (~25 min apart by car).',
      eats: 'Arrange return transport before heading to a Palmeraie resort dinner, or stay in Hivernage for late-night lounges.',
      'things-to-do': 'Camel and quad-bike excursions in Palmeraie normally include free hotel pickup from Hivernage.',
      shops: 'Visit Menara Mall in Hivernage before heading out to Palmeraie.',
    },
  },

  // 159. Hivernage <-> Semlalia
  {
    id: 'marrakech:hivernage->semlalia',
    cityId: 'marrakech',
    fromNeighborhood: 'Hivernage',
    toNeighborhood: 'Semlalia',
    bidirectional: true,
    summary:
      'Travels ~3.1 km straight north from Hivernage across Avenue Hassan II and Guéliz to the quiet residential and university quarter of Semlalia. Metered petit taxis take 8–14 minutes (14–24 MAD day), while walking takes 36–46 minutes along paved boulevards.',
    estimatedDistanceKm: 3.1,
    options: [
      {
        id: 'hivernage-semlalia-petit-taxi',
        mode: 'petit-taxi',
        label: 'Beige Petit Taxi (Metered)',
        recommended: true,
        tag: 'Best Overall',
        price: {
          currency: 'MAD',
          min: 14,
          max: 24,
          unit: 'per-ride',
          meterExpected: true,
          priceNote:
            'Metered daytime fare is ~14–22 MAD. Hail a moving cab on Avenue Mohammed VI or Avenue Hassan II rather than parked hotel/nightclub ranks; cabs in Semlalia use meters reliably.',
          nightSurchargeNote: '+50% legal surcharge after 20:00 (21–36 MAD metered).',
        },
        durationMinutes: { min: 8, max: 14 },
        distanceKm: 3.3,
        comfort: 3,
        availability: 'always',
        info: 'Direct ride north past ONCF Train Station and Boulevard Abdelkrim El Khattabi into Place Semlalia.',
        pickupPoint: 'Avenue Mohammed VI (Hivernage) or Place Semlalia',
        dropoffPoint: 'Faculté des Sciences Semlalia / Place Semlalia or Hivernage Hotel',
        guideSteps: [
          {
            stepNumber: 1,
            title: 'Name "Place Semlalia" or "Faculté des Sciences"',
            description:
              'Ask for "Place Semlalia" or "Faculté des Sciences Semlalia, compteur s\'il vous plaît" so the driver cuts straight north through Guéliz.',
            landmarkOrStop: 'Faculté des Sciences Semlalia',
          },
        ],
      },
      {
        id: 'hivernage-semlalia-ride-app',
        mode: 'ride-app',
        label: 'Uber / Roby / InDrive',
        tag: 'No Haggling',
        price: {
          currency: 'MAD',
          min: 22,
          max: 38,
          unit: 'per-ride',
          meterExpected: false,
          priceNote: 'Reliable pickup on quiet Semlalia streets and Hivernage avenues after dark.',
        },
        durationMinutes: { min: 9, max: 15 },
        distanceKm: 3.3,
        comfort: 4,
        availability: 'frequent',
        operatorsOrApps: ['Uber', 'Roby', 'InDrive'],
        pickupPoint: 'Hivernage street or Semlalia apartment',
        dropoffPoint: 'Exact Address',
      },
      {
        id: 'hivernage-semlalia-bus',
        mode: 'city-bus',
        label: 'Marrakech Hafila City Bus (Via Lycée Hassan 2 / Grande Poste)',
        tag: 'Cheapest',
        price: {
          currency: 'MAD',
          fixed: 5,
          unit: 'per-person',
          priceNote:
            '5 MAD cash to driver from Lycée Hassan 2 / Grande Poste (Line 13 to Faculté des Sciences Semlalia); confirm destination with the driver due to post-Dec 2025 line renumbering.',
        },
        durationMinutes: { min: 22, max: 34 },
        distanceKm: 3.5,
        comfort: 2,
        availability: 'daytime-only',
        operatorsOrApps: ['SGTUPM / Marrakech Hafila (formerly Alsa)'],
        pickupPoint: 'Lycée Hassan 2 / Grande Poste (north edge of Hivernage)',
        dropoffPoint: 'Faculté des Sciences Semlalia / Place Semlalia',
      },
      {
        id: 'hivernage-semlalia-walk',
        mode: 'walk',
        label: 'Walk North Across Guéliz',
        price: {
          currency: 'MAD',
          fixed: 0,
          unit: 'per-person',
        },
        durationMinutes: { min: 36, max: 46 },
        distanceKm: 3.1,
        comfort: 3,
        availability: 'always',
        info: 'Flat sidewalk walk north past Théâtre Royal and through Guéliz into Semlalia; pleasant in cool morning hours.',
        pickupPoint: 'Hivernage',
        dropoffPoint: 'Place Semlalia',
      },
    ],
    categoryNotes: {
      stays: 'Semlalia offers calm, budget-friendly apartments ~10 minutes north of Hivernage resorts.',
      eats: 'Local student cafés and bakeries in Semlalia contrast with Hivernage upscale dining.',
      'things-to-do': 'Passes right alongside Jardin Majorelle and Guéliz galleries.',
      shops: 'Menara Mall in Hivernage vs. neighborhood grocers in Semlalia.',
    },
  },

  // 160. Hivernage <-> Victor Hugo
  {
    id: 'marrakech:hivernage->victor-hugo',
    cityId: 'marrakech',
    fromNeighborhood: 'Hivernage',
    toNeighborhood: 'Victor Hugo',
    bidirectional: true,
    summary:
      'Short ~2.8 km trip north-northwest from Hivernage past the ONCF Train Station and Place Abdelmoumen to the Victor Hugo quarter (Lycée Victor Hugo / Institut Français). Metered petit taxis take 7–13 minutes (14–22 MAD day), while buses from Lycée Hassan 2 / Grande Poste cost 5 MAD.',
    estimatedDistanceKm: 2.8,
    options: [
      {
        id: 'hivernage-victorhugo-petit-taxi',
        mode: 'petit-taxi',
        label: 'Beige Petit Taxi (Metered)',
        recommended: true,
        tag: 'Best Overall',
        price: {
          currency: 'MAD',
          min: 14,
          max: 22,
          unit: 'per-ride',
          meterExpected: true,
          priceNote:
            'Metered daytime fare is ~14–20 MAD. Ask for "Lycée Victor Hugo" or "Institut Français, compteur s\'il vous plaît"; watch for school traffic around 08:00, 12:00, and 16:30.',
          nightSurchargeNote: '+50% legal surcharge after 20:00 (21–33 MAD metered).',
        },
        durationMinutes: { min: 7, max: 13 },
        distanceKm: 2.9,
        comfort: 3,
        availability: 'always',
        info: 'Drives north past ONCF Station / Théâtre Royal and Place Abdelmoumen onto Avenue de la 4ème DMM.',
        pickupPoint: 'Avenue Mohammed VI (Hivernage) or Avenue de la 4ème DMM (Victor Hugo)',
        dropoffPoint: 'Lycée Victor Hugo / Institut Français or Hivernage Hotel',
        guideSteps: [
          {
            stepNumber: 1,
            title: 'Reference Lycée Victor Hugo or Institut Français',
            description:
              'Every driver knows both landmarks—hail a moving cab on Avenue Mohammed VI rather than hotel taxi ranks.',
            landmarkOrStop: 'Lycée Victor Hugo / Institut Français',
          },
        ],
      },
      {
        id: 'hivernage-victorhugo-ride-app',
        mode: 'ride-app',
        label: 'Uber / Roby / InDrive',
        tag: 'No Haggling',
        price: {
          currency: 'MAD',
          min: 20,
          max: 34,
          unit: 'per-ride',
          meterExpected: false,
          priceNote: 'Smooth pickups at gated Victor Hugo residences and Hivernage apartment buildings.',
        },
        durationMinutes: { min: 8, max: 14 },
        distanceKm: 2.9,
        comfort: 4,
        availability: 'frequent',
        operatorsOrApps: ['Uber', 'Roby', 'InDrive'],
        pickupPoint: 'Hivernage street or Victor Hugo gate',
        dropoffPoint: 'Résidence Victor Hugo / Hivernage Address',
      },
      {
        id: 'hivernage-victorhugo-bus',
        mode: 'city-bus',
        label: 'Marrakech Hafila City Bus (Via Lycée Hassan 2 / Grande Poste)',
        tag: 'Cheapest',
        price: {
          currency: 'MAD',
          fixed: 5,
          unit: 'per-person',
          priceNote:
            '5 MAD cash to driver from Lycée Hassan 2 / Grande Poste (Lines 6, 16, 23, 30 serve Victor Hugo / Place d\'Armes; verify destination with the driver).',
        },
        durationMinutes: { min: 18, max: 28 },
        distanceKm: 3.1,
        comfort: 2,
        availability: 'daytime-only',
        operatorsOrApps: ['SGTUPM / Marrakech Hafila (formerly Alsa)'],
        pickupPoint: 'Lycée Hassan 2 / Grande Poste (northern Hivernage edge)',
        dropoffPoint: 'Place d\'Armes / Lycée Victor Hugo',
      },
      {
        id: 'hivernage-victorhugo-walk',
        mode: 'walk',
        label: 'Walk North Past Théâtre Royal & Place Abdelmoumen',
        price: {
          currency: 'MAD',
          fixed: 0,
          unit: 'per-person',
        },
        durationMinutes: { min: 32, max: 42 },
        distanceKm: 2.8,
        comfort: 3,
        availability: 'always',
        info: 'Flat paved sidewalk walk north past the ONCF Train Station and Guéliz onto Avenue de la 4ème DMM.',
        pickupPoint: 'Hivernage',
        dropoffPoint: 'Quartier Victor Hugo',
      },
    ],
    categoryNotes: {
      stays: 'Victor Hugo residences offer quiet family apartments under 10 minutes north of Hivernage.',
      eats: 'French cafés and boulangeries near Institut Français vs. late-night lounges in Hivernage.',
      'things-to-do': 'Links Hivernage venues with Institut Français cinema and cultural events.',
      shops: 'Menara Mall (Hivernage) and Acima / Carré Eden (Guéliz/Victor Hugo).',
    },
  },

  // 161. Hivernage <-> Targa
  {
    id: 'marrakech:hivernage->targa',
    cityId: 'marrakech',
    fromNeighborhood: 'Hivernage',
    toNeighborhood: 'Targa',
    bidirectional: true,
    summary:
      'Travels ~5.8 km northwest from Hivernage past the ONCF Train Station and Victor Hugo out Route de Targa to the leafy western villa suburb of Targa. Metered petit taxis take 12–21 minutes (24–40 MAD day), while Uber/InDrive is best when returning from quiet Targa villa streets.',
    estimatedDistanceKm: 5.8,
    options: [
      {
        id: 'hivernage-targa-petit-taxi',
        mode: 'petit-taxi',
        label: 'Beige Petit Taxi (Metered)',
        recommended: true,
        tag: 'Best Overall',
        price: {
          currency: 'MAD',
          min: 24,
          max: 40,
          unit: 'per-ride',
          meterExpected: true,
          priceNote:
            'Metered daytime fare is ~24–38 MAD to Carrefour Targa / Route de Targa. Empty cabs are scarce inside Targa\'s quiet residential cul-de-sacs—walk out to Route de Targa or use Uber/InDrive returning.',
          nightSurchargeNote: '+50% legal surcharge after 20:00 (36–60 MAD metered).',
        },
        durationMinutes: { min: 12, max: 21 },
        distanceKm: 6.0,
        comfort: 3,
        availability: 'always',
        info: 'Direct ride northwest past Gare ONCF and Lycée Victor Hugo straight out Route de Targa.',
        pickupPoint: 'Avenue Mohammed VI (Hivernage) or Route de Targa / Carrefour Targa',
        dropoffPoint: 'Carrefour Targa / Villa Gate or Hivernage Hotel',
        guideSteps: [
          {
            stepNumber: 1,
            title: 'Name Carrefour Targa Plus Your Residence Gate',
            description:
              'Say "Route de Targa / Carrefour Targa, compteur s\'il vous plaît" and use Maps to direct the final gated-villa turn.',
            landmarkOrStop: 'Carrefour Targa / Route de Targa',
          },
        ],
      },
      {
        id: 'hivernage-targa-ride-app',
        mode: 'ride-app',
        label: 'Uber / Roby / InDrive',
        tag: 'Best Returning',
        price: {
          currency: 'MAD',
          min: 34,
          max: 56,
          unit: 'per-ride',
          meterExpected: false,
          priceNote: 'Essential when returning to Hivernage from quiet Targa villa compounds where cruising cabs rarely pass.',
        },
        durationMinutes: { min: 13, max: 23 },
        distanceKm: 6.0,
        comfort: 4,
        availability: 'frequent',
        operatorsOrApps: ['Uber', 'Roby', 'InDrive'],
        pickupPoint: 'Hivernage street or Targa Villa Gate',
        dropoffPoint: 'Targa Residence Gate or Hivernage',
      },
      {
        id: 'hivernage-targa-bus',
        mode: 'city-bus',
        label: 'Marrakech Hafila City Bus (From Lycée Hassan 2 / Grande Poste)',
        tag: 'Cheapest',
        price: {
          currency: 'MAD',
          fixed: 5,
          unit: 'per-person',
          priceNote:
            '5 MAD cash to driver from Lycée Hassan 2 / Grande Poste (Lines 3, 6, 16, 23 serve Entrée Targa / Carrefour Targa / Domaine Targa; confirm destination with driver).',
        },
        durationMinutes: { min: 30, max: 45 },
        distanceKm: 6.4,
        comfort: 2,
        availability: 'daytime-only',
        operatorsOrApps: ['SGTUPM / Marrakech Hafila (formerly Alsa)'],
        pickupPoint: 'Lycée Hassan 2 / Grande Poste (north Hivernage border)',
        dropoffPoint: 'Entrée Targa / Carrefour Targa / Domaine Targa',
      },
    ],
    categoryNotes: {
      stays: 'Pairs peaceful suburban Targa villas with Hivernage\'s resort spas and dining (~15 min drive).',
      eats: 'Casual cafés at Carrefour Targa; head back to Hivernage for late-night restaurants and bars.',
      'things-to-do': 'Targa sits next to the A3/A7 motorway interchange for day trips west.',
      shops: 'Carrefour Targa supermarket in Targa vs. Menara Mall in Hivernage.',
    },
  },

  // 162. Hivernage <-> Sidi Youssef Ben Ali
  {
    id: 'marrakech:hivernage->sidi-youssef-ben-ali',
    cityId: 'marrakech',
    fromNeighborhood: 'Hivernage',
    toNeighborhood: 'Sidi Youssef Ben Ali',
    bidirectional: true,
    summary:
      'Crosses ~4.5 km east from Hivernage past Bab Jdid, Koutoubia, Sidi Mimoun, and Bab Aghmat to Sidi Youssef Ben Ali (SYBA, or ~6.6 km to MACAAL Museum in Al Maaden). Metered petit taxis take 10–22 minutes (20–42 MAD day), while direct City Bus 20 connects Le Méridien and Menara Mall with SYBA for 5 MAD.',
    estimatedDistanceKm: 4.5,
    options: [
      {
        id: 'hivernage-syba-petit-taxi',
        mode: 'petit-taxi',
        label: 'Beige Petit Taxi (Metered)',
        recommended: true,
        tag: 'Best Overall',
        price: {
          currency: 'MAD',
          min: 20,
          max: 42,
          unit: 'per-ride',
          meterExpected: true,
          priceNote:
            'Metered daytime fare is ~20–30 MAD to northern SYBA (Bab Aghmat / SYBA Market) and ~28–42 MAD to MACAAL Museum in Al Maaden.',
          nightSurchargeNote: '+50% legal surcharge after 20:00 (30–63 MAD metered).',
        },
        durationMinutes: { min: 10, max: 22 },
        distanceKm: 4.8,
        comfort: 3,
        availability: 'always',
        info: 'Drives east past Bab Jdid, Sidi Mimoun, and Bab Aghmat into SYBA or south to MACAAL.',
        pickupPoint: 'Avenue Mohammed VI / Avenue Echouhada (Hivernage) or SYBA Market / MACAAL',
        dropoffPoint: 'SYBA Market / MACAAL Museum Gate or Hivernage Hotel',
        guideSteps: [
          {
            stepNumber: 1,
            title: 'Specify SYBA Market vs. MACAAL Al Maaden',
            description:
              'Ask for "Marché Sidi Youssef Ben Ali" or "Musée MACAAL Al Maaden, compteur s\'il vous plaît" (note MACAAL is closed Mondays and Tuesdays).',
            landmarkOrStop: 'SYBA Market / MACAAL Museum',
          },
        ],
      },
      {
        id: 'hivernage-syba-bus',
        mode: 'city-bus',
        label: 'Marrakech Hafila City Bus (Direct Line 20 from Le Méridien / Menara Mall)',
        tag: 'Cheapest',
        price: {
          currency: 'MAD',
          fixed: 5,
          unit: 'per-person',
          priceNote:
            '5 MAD cash to driver; Line 20 (Bab Ghmat – Maâtallah M\'hamid) stops at Le Méridien and Menara Mall and runs past Sidi Mimoun and Bab Ghmat into Sidi Youssef Ben Ali Market (confirm destination with driver).',
        },
        durationMinutes: { min: 24, max: 38 },
        distanceKm: 5.2,
        comfort: 2,
        availability: 'daytime-only',
        operatorsOrApps: ['SGTUPM / Marrakech Hafila (formerly Alsa)'],
        pickupPoint: 'Le Méridien / Menara Mall (Hivernage)',
        dropoffPoint: 'Sidi Youssef Ben Ali Market / Bab Ghmat',
      },
      {
        id: 'hivernage-syba-ride-app',
        mode: 'ride-app',
        label: 'Uber / Roby / InDrive',
        tag: 'Best for MACAAL Return',
        price: {
          currency: 'MAD',
          min: 28,
          max: 52,
          unit: 'per-ride',
          meterExpected: false,
          priceNote: '28–40 MAD to northern SYBA; 38–52 MAD to MACAAL / Al Maaden (helpful returning from the museum).',
        },
        durationMinutes: { min: 11, max: 22 },
        distanceKm: 4.8,
        comfort: 4,
        availability: 'frequent',
        operatorsOrApps: ['Uber', 'Roby', 'InDrive'],
        pickupPoint: 'Hivernage street or MACAAL Gate',
        dropoffPoint: 'SYBA / MACAAL or Hivernage',
      },
    ],
    categoryNotes: {
      stays: 'Stay in Hivernage for resort comfort and visit MACAAL in southern SYBA on a daytime excursion.',
      eats: 'Cheap local grills near SYBA Market or the daytime garden café at MACAAL Museum.',
      'things-to-do': 'MACAAL (Museum of African Contemporary Art Al Maaden, Wed–Sun 10:00–18:00) is an easy 18-minute cab ride from Hivernage.',
      shops: 'Local produce markets in SYBA vs. Menara Mall in Hivernage.',
    },
  },

  // 163. Hivernage <-> Bab Aylen
  {
    id: 'marrakech:hivernage->bab-aylen',
    cityId: 'marrakech',
    fromNeighborhood: 'Hivernage',
    toNeighborhood: 'Bab Aylen',
    bidirectional: true,
    summary:
      'Crosses ~4.0 km east from Hivernage around the southern or northern Medina ramparts to the quiet eastern gate of Bab Aylan (Bab Aylen). A metered petit taxi takes 11–18 minutes (18–28 MAD day), while Uber/InDrive run 26–42 MAD.',
    estimatedDistanceKm: 4.0,
    options: [
      {
        id: 'hivernage-babaylen-petit-taxi',
        mode: 'petit-taxi',
        label: 'Beige Petit Taxi (Metered)',
        recommended: true,
        tag: 'Best Overall',
        price: {
          currency: 'MAD',
          min: 18,
          max: 28,
          unit: 'per-ride',
          meterExpected: true,
          priceNote:
            'Metered daytime fare is ~18–26 MAD. Ask for "Bab Aylan" or "Triq Bab Aylan, compteur s\'il vous plaît"; avoid stationary Hivernage club/hotel taxis asking 50–80 MAD late at night.',
          nightSurchargeNote: '+50% legal surcharge after 20:00 (27–42 MAD metered).',
        },
        durationMinutes: { min: 11, max: 18 },
        distanceKm: 4.3,
        comfort: 3,
        availability: 'always',
        info: 'Loops past Bab Jdid, Sidi Mimoun, Mellah, and Bab Ghmat straight to Bab Aylan Gate or the inner road end of Triq Bab Aylan.',
        pickupPoint: 'Avenue Mohammed VI / Avenue Echouhada (Hivernage) or Bab Aylan Gate',
        dropoffPoint: 'Bab Aylan Gate / Triq Bab Aylan Road End or Hivernage Hotel',
        guideSteps: [
          {
            stepNumber: 1,
            title: 'Request "Bab Aylan" or "Triq Bab Aylan"',
            description:
              'If staying at an eastern Medina riad near Ben Salah, ask for "Triq Bab Aylan" so the cab drops you at the drivable lane end.',
            landmarkOrStop: 'Bab Aylan Gate / Triq Bab Aylan',
          },
        ],
      },
      {
        id: 'hivernage-babaylen-ride-app',
        mode: 'ride-app',
        label: 'Uber / Roby / InDrive',
        tag: 'Late Night Option',
        price: {
          currency: 'MAD',
          min: 26,
          max: 42,
          unit: 'per-ride',
          meterExpected: false,
          priceNote: 'Useful returning to Bab Aylan Gate after midnight from Hivernage venues without nightclub taxi haggling.',
        },
        durationMinutes: { min: 12, max: 19 },
        distanceKm: 4.3,
        comfort: 4,
        availability: 'frequent',
        operatorsOrApps: ['Uber', 'Roby', 'InDrive'],
        pickupPoint: 'Hivernage street or Bab Aylan Gate',
        dropoffPoint: 'Bab Aylan Gate / Triq Bab Aylan or Hivernage',
      },
      {
        id: 'hivernage-babaylen-bus',
        mode: 'city-bus',
        label: 'Marrakech Hafila City Bus (Line 20 + Transfer at Bab Ghmat)',
        tag: 'Cheapest',
        price: {
          currency: 'MAD',
          min: 5,
          max: 10,
          unit: 'per-person',
          priceNote:
            '5 MAD on Line 20 from Le Méridien / Menara Mall to Bab Ghmat, then an 11-min walk north along the ramparts to Bab Aylan (or another 5 MAD on Lines 2, 7, 9, or 32).',
        },
        durationMinutes: { min: 28, max: 42 },
        distanceKm: 4.6,
        comfort: 2,
        availability: 'daytime-only',
        operatorsOrApps: ['SGTUPM / Marrakech Hafila (formerly Alsa)'],
        pickupPoint: 'Le Méridien / Menara Mall (Hivernage)',
        dropoffPoint: 'Bab Ghmat / Bab Aylan',
      },
    ],
    categoryNotes: {
      stays: 'Bridges quiet eastern Medina riads at Bab Aylan with Hivernage luxury hotels.',
      eats: 'Bab Aylan guests often head to Hivernage for upscale dining and lounges; take a metered taxi or Uber back to Bab Aylan Gate at night.',
      'things-to-do': 'Connects Menara Gardens and La Mamounia with Qadi Ayyad Mausoleum and the eastern tanneries.',
      shops: 'Menara Mall retail vs. traditional neighborhood workshops at Bab Aylan.',
    },
  },

  // 164. Hivernage <-> Daoudiate
  {
    id: 'marrakech:hivernage->daoudiate',
    cityId: 'marrakech',
    fromNeighborhood: 'Hivernage',
    toNeighborhood: 'Daoudiate',
    bidirectional: true,
    summary:
      'Travels ~4.5 km north from Hivernage across Guéliz and Boulevard Abdelkrim El Khattabi to the busy residential and university district of Daoudiate. A metered petit taxi takes 11–19 minutes (20–32 MAD day), while Uber/InDrive run 28–46 MAD.',
    estimatedDistanceKm: 4.5,
    options: [
      {
        id: 'hivernage-daoudiate-petit-taxi',
        mode: 'petit-taxi',
        label: 'Beige Petit Taxi (Metered)',
        recommended: true,
        tag: 'Best Overall',
        price: {
          currency: 'MAD',
          min: 20,
          max: 32,
          unit: 'per-ride',
          meterExpected: true,
          priceNote:
            'Metered daytime fare is ~20–30 MAD. Specify "Daoudiate Wilaya," "Piscine Municipale," or "ENCG"; hail moving cabs on Avenue Mohammed VI rather than hotel ranks.',
          nightSurchargeNote: '+50% legal surcharge after 20:00 (30–48 MAD metered).',
        },
        durationMinutes: { min: 11, max: 19 },
        distanceKm: 4.7,
        comfort: 3,
        availability: 'always',
        info: 'Direct ride north past ONCF Station, Guéliz, and Boulevard Abdelkrim El Khattabi onto Avenue Daoudiate.',
        pickupPoint: 'Avenue Mohammed VI (Hivernage) or Avenue Daoudiate',
        dropoffPoint: 'Wilaya / Municipal Pool / ENCG / Al Wahda 4 or Hivernage Hotel',
        guideSteps: [
          {
            stepNumber: 1,
            title: 'State Your Daoudiate Unit or Landmark',
            description:
              'Ask for "Daoudiate Wilaya," "Piscine Municipale," or "ENCG, compteur s\'il vous plaît" so the driver heads straight to the right section.',
            landmarkOrStop: 'Wilaya / Municipal Pool / ENCG',
          },
        ],
      },
      {
        id: 'hivernage-daoudiate-ride-app',
        mode: 'ride-app',
        label: 'Uber / Roby / InDrive',
        tag: 'No Haggling',
        price: {
          currency: 'MAD',
          min: 28,
          max: 46,
          unit: 'per-ride',
          meterExpected: false,
          priceNote: 'Smooth pickups along Daoudiate\'s wide avenues and Hivernage residential streets.',
        },
        durationMinutes: { min: 12, max: 20 },
        distanceKm: 4.7,
        comfort: 4,
        availability: 'frequent',
        operatorsOrApps: ['Uber', 'Roby', 'InDrive'],
        pickupPoint: 'Hivernage street or Daoudiate unit entrance',
        dropoffPoint: 'Exact Address',
      },
      {
        id: 'hivernage-daoudiate-bus',
        mode: 'city-bus',
        label: 'Marrakech Hafila City Bus (Via Lycée Hassan 2 / Bab Doukkala)',
        tag: 'Cheapest',
        price: {
          currency: 'MAD',
          min: 5,
          max: 10,
          unit: 'per-person',
          priceNote:
            '5 MAD cash from Lycée Hassan 2 / Grande Poste (Lines 9 & 11 toward Daoudiate / Cité Universitaire), or 10 MAD transferring via Line 18 from Le Méridien at Bab Doukkala.',
        },
        durationMinutes: { min: 26, max: 40 },
        distanceKm: 5.0,
        comfort: 2,
        availability: 'daytime-only',
        operatorsOrApps: ['SGTUPM / Marrakech Hafila (formerly Alsa)'],
        pickupPoint: 'Lycée Hassan 2 / Grande Poste or Le Méridien (via Bab Doukkala)',
        dropoffPoint: 'Takadoum / Cité Universitaire / Wilaya (Daoudiate)',
      },
    ],
    categoryNotes: {
      stays: 'Pairs affordable local apartment stays in Daoudiate with Hivernage resorts and nightlife (~15 min apart).',
      eats: 'Budget student cafés and bakeries in Daoudiate vs. upscale dining in Hivernage.',
      'things-to-do': 'Passes Guéliz galleries and Théâtre Royal along the way.',
      shops: 'Menara Mall in Hivernage vs. everyday neighborhood supermarkets in Daoudiate.',
    },
  },
];

// C) Include if researching City-to-City Routes
export const RESEARCHED_CITY_TO_CITY_ROUTES: CityToCityRoute[] = [];
```restore


import type {
  CityTransportProfile,
  NeighborhoodZoneGroup,
  NeighborhoodRoute,
  CityToCityRoute,
} from '../schema';

// A) Include if researching a City Profile
export const RESEARCHED_CITY_PROFILE: Record<string, CityTransportProfile> = {};

// B) Include if researching Neighborhood Zones & Intra-City Routes
export const RESEARCHED_NEIGHBORHOOD_ZONES: NeighborhoodZoneGroup[] = [];

export const RESEARCHED_NEIGHBORHOOD_ROUTES: NeighborhoodRoute[] = [
  // 165. Hivernage <-> Mabrouka
  {
    id: 'marrakech:hivernage->mabrouka',
    cityId: 'marrakech',
    fromNeighborhood: 'Hivernage',
    toNeighborhood: 'Mabrouka',
    bidirectional: true,
    summary:
      'Travels ~4.4 km north-northwest from Hivernage past the ONCF Train Station, Guéliz, and Route de Safi to the quiet modern apartment district of Hay Mabrouka. A metered petit taxi takes 10–18 minutes (20–32 MAD day), while Uber/InDrive run 28–45 MAD.',
    estimatedDistanceKm: 4.4,
    options: [
      {
        id: 'hivernage-mabrouka-petit-taxi',
        mode: 'petit-taxi',
        label: 'Beige Petit Taxi (Metered)',
        recommended: true,
        tag: 'Best Overall',
        price: {
          currency: 'MAD',
          min: 20,
          max: 32,
          unit: 'per-ride',
          meterExpected: true,
          priceNote:
            'Metered daytime fare is ~20–30 MAD. Hail a moving cab on Avenue Mohammed VI or Avenue Hassan II (skip parked hotel/nightclub cabs) and ask for "Hay Mabrouka, Route de Safi" near Attijari Sidi Ghanem.',
          nightSurchargeNote: '+50% legal surcharge after 20:00 (30–48 MAD metered).',
        },
        durationMinutes: { min: 10, max: 18 },
        distanceKm: 4.6,
        comfort: 3,
        availability: 'always',
        info: 'Direct ride north past Gare ONCF, Guéliz, and Boulevard Abdelkrim El Khattabi onto Route de Safi.',
        pickupPoint: 'Avenue Mohammed VI / Avenue Hassan II (Hivernage) or Route de Safi (Mabrouka)',
        dropoffPoint: 'Quartier Mabrouka / Route de Safi or Hivernage Hotel',
        guideSteps: [
          {
            stepNumber: 1,
            title: 'Reference Route de Safi & Attijari Sidi Ghanem',
            description:
              'Say "Hay Mabrouka, Route de Safi, près d\'Attijari Sidi Ghanem, compteur s\'il vous plaît" and use Maps to guide the final residential turn.',
            landmarkOrStop: 'Attijari Sidi Ghanem / Route de Safi',
          },
        ],
      },
      {
        id: 'hivernage-mabrouka-ride-app',
        mode: 'ride-app',
        label: 'Uber / Roby / InDrive',
        tag: 'Best Door-to-Door',
        price: {
          currency: 'MAD',
          min: 28,
          max: 45,
          unit: 'per-ride',
          meterExpected: false,
          priceNote:
            'Ideal for exact apartment pins in quiet Mabrouka side streets where cruising taxis may require a 3–5 min walk out to Route de Safi.',
        },
        durationMinutes: { min: 11, max: 19 },
        distanceKm: 4.6,
        comfort: 4,
        availability: 'frequent',
        operatorsOrApps: ['Uber', 'Roby', 'InDrive'],
        pickupPoint: 'Hivernage street (away from hotel ranks) or Mabrouka residence gate',
        dropoffPoint: 'Mabrouka Residence Pin or Hivernage Venue',
      },
      {
        id: 'hivernage-mabrouka-bus',
        mode: 'city-bus',
        label: 'Marrakech Hafila City Bus (From Lycée Hassan 2 / Grande Poste)',
        tag: 'Cheapest',
        price: {
          currency: 'MAD',
          fixed: 5,
          unit: 'per-person',
          priceNote:
            '5 MAD cash to driver from Lycée Hassan 2 / Grande Poste on Line 16 to Sidi Ghanem (~10 min walk to central Mabrouka); confirm destination with driver due to post-Dec 2025 line renumbering.',
        },
        durationMinutes: { min: 26, max: 40 },
        distanceKm: 4.9,
        comfort: 2,
        availability: 'daytime-only',
        operatorsOrApps: ['SGTUPM / Marrakech Hafila (formerly Alsa)'],
        pickupPoint: 'Lycée Hassan 2 / Grande Poste (north Hivernage border)',
        dropoffPoint: 'Sidi Ghanem / Route de Safi (10 min walk to Mabrouka)',
      },
    ],
    categoryNotes: {
      stays: 'Calm modern apartments in Mabrouka ~12 minutes northwest of Hivernage\'s resort spas and lounges.',
      eats: 'Local cafés off Route de Safi in Mabrouka vs. late-night dining in Hivernage.',
      'things-to-do': 'Close to Palooza Land family park and the Sidi Ghanem design studios.',
      shops: 'Menara Mall (Hivernage) vs. Sidi Ghanem showrooms and Marjane Route de Casa.',
    },
  },

  // 166. Hivernage <-> Massira (1-3)
  {
    id: 'marrakech:hivernage->massira-1-3',
    cityId: 'marrakech',
    fromNeighborhood: 'Hivernage',
    toNeighborhood: 'Massira (1-3)',
    bidirectional: true,
    summary:
      'Runs ~4.3 km west from Hivernage past Menara Gardens to Al Massira 1, 2, and 3. A metered petit taxi takes 9–17 minutes (18–32 MAD day), while electric BRT 1 and direct buses depart nearby Lycée Hassan 2 / Grande Poste / Gare ONCF for 5 MAD.',
    estimatedDistanceKm: 4.3,
    options: [
      {
        id: 'hivernage-massira-petit-taxi',
        mode: 'petit-taxi',
        label: 'Beige Petit Taxi (Metered)',
        recommended: true,
        tag: 'Best Overall',
        price: {
          currency: 'MAD',
          min: 18,
          max: 32,
          unit: 'per-ride',
          meterExpected: true,
          priceNote:
            'Metered daytime fare is ~18–25 MAD to Massira 1 and ~24–32 MAD to Massira 3. Specify "Massira 1," "Massira 2," or "Massira 3" upfront and hail away from hotel/nightclub ranks.',
          nightSurchargeNote: '+50% legal surcharge after 20:00 (27–48 MAD metered).',
        },
        durationMinutes: { min: 9, max: 17 },
        distanceKm: 4.6,
        comfort: 3,
        availability: 'always',
        info: 'Direct ride west past Menara Gardens and Avenue Guemassa / Route d\'Essaouira into Massira 1–3.',
        pickupPoint: 'Avenue Mohammed VI (Hivernage) or Massira 1–3 Boulevards',
        dropoffPoint: 'Banque Populaire Massira 1 / Massira 2 / Terminus Massira 3 or Hivernage',
        guideSteps: [
          {
            stepNumber: 1,
            title: 'State Massira 1, 2, or 3 Clearly',
            description:
              'For the bustling evening street-food square and night market, ask for "Massira 1, Banque Populaire, compteur s\'il vous plaît."',
            landmarkOrStop: 'Banque Populaire Massira 1 / Massira 3',
          },
        ],
      },
      {
        id: 'hivernage-massira-bus',
        mode: 'city-bus',
        label: 'Marrakech BRT 1 & City Buses (From Lycée Hassan 2 / Gare ONCF)',
        tag: 'Cheapest',
        price: {
          currency: 'MAD',
          fixed: 5,
          unit: 'per-person',
          priceNote:
            '5 MAD cash to driver from Lycée Hassan 2 / Grande Poste / Gare ONCF on electric BRT 1 (every 6–12 min, 06:00–22:00, to Massira Marjane) and Lines 5, 6, 9, 10, 13; confirm destination with the driver.',
        },
        durationMinutes: { min: 18, max: 30 },
        distanceKm: 4.8,
        comfort: 3,
        availability: 'daytime-only',
        operatorsOrApps: ['City Bus Motajadida (BRT 1)', 'SGTUPM / Marrakech Hafila'],
        pickupPoint: 'Lycée Hassan 2 / Grande Poste / Gare ONCF (8–12 min walk north)',
        dropoffPoint: 'Massira - Marjane / Banque Populaire Massira 1 / Massira 3',
      },
      {
        id: 'hivernage-massira-ride-app',
        mode: 'ride-app',
        label: 'Uber / Roby / InDrive',
        tag: 'Best Evening Return',
        price: {
          currency: 'MAD',
          min: 26,
          max: 46,
          unit: 'per-ride',
          meterExpected: false,
          priceNote: 'Handy returning to Hivernage from Massira 1\'s crowded evening market after BRT 1 ends at 22:00.',
        },
        durationMinutes: { min: 10, max: 19 },
        distanceKm: 4.6,
        comfort: 4,
        availability: 'frequent',
        operatorsOrApps: ['Uber', 'Roby', 'InDrive'],
        pickupPoint: 'Hivernage street or Massira 1–3 side street',
        dropoffPoint: 'Massira 1 Market / Massira 2–3 or Hivernage',
      },
    ],
    categoryNotes: {
      stays: 'Stay in walkable Hivernage and hop out to Massira 1 for an authentic local Moroccan evening.',
      eats: 'Massira 1 square offers ultra-affordable street food and local grills vs. upscale Hivernage restaurants.',
      'things-to-do': 'Massira 3 leads onward toward Marrakech\'s Al Azzouzia intercity coach station.',
      shops: 'Massira 1 night market and Marjane Route d\'Essaouira (BRT 1 terminus) contrast with Menara Mall.',
    },
  },

  // 167. Hivernage <-> Hay Hassani
  {
    id: 'marrakech:hivernage->hay-hassani',
    cityId: 'marrakech',
    fromNeighborhood: 'Hivernage',
    toNeighborhood: 'Hay Hassani',
    bidirectional: true,
    summary:
      'Short ~3.1 km trip west from Hivernage past Menara Gardens to Marrakech\'s Hay Hassani neighborhood. A metered petit taxi takes 7–13 minutes (14–22 MAD day), while direct buses from nearby Lycée Hassan 2 / Gare ONCF run for 5 MAD.',
    estimatedDistanceKm: 3.1,
    options: [
      {
        id: 'hivernage-hayhassani-petit-taxi',
        mode: 'petit-taxi',
        label: 'Beige Petit Taxi (Metered)',
        recommended: true,
        tag: 'Best Overall',
        price: {
          currency: 'MAD',
          min: 14,
          max: 22,
          unit: 'per-ride',
          meterExpected: true,
          priceNote:
            'Metered daytime fare is ~14–20 MAD. Ask for "Hay Hassani, Complexe Culturel" or "Pharmacie Hay Hassani, compteur s\'il vous plaît."',
          nightSurchargeNote: '+50% legal surcharge after 20:00 (21–33 MAD metered).',
        },
        durationMinutes: { min: 7, max: 13 },
        distanceKm: 3.3,
        comfort: 3,
        availability: 'always',
        info: 'Direct drive west via Menara Gardens and Avenue de Laâyoune / Route d\'Essaouira into Hay Hassani.',
        pickupPoint: 'Avenue Mohammed VI (Hivernage) or Pharmacie Hay Hassani',
        dropoffPoint: 'Complexe Culturel / Pharmacie Hay Hassani or Hivernage Hotel',
        guideSteps: [
          {
            stepNumber: 1,
            title: 'Reference Complexe Culturel or Pharmacie Hay Hassani',
            description:
              'Give the exact landmark so the driver takes the Route d\'Essaouira / Avenue de Laâyoune approach directly into Hay Hassani.',
            landmarkOrStop: 'Complexe Culturel / Pharmacie Hay Hassani',
          },
        ],
      },
      {
        id: 'hivernage-hayhassani-bus',
        mode: 'city-bus',
        label: 'Marrakech Hafila City Bus (From Lycée Hassan 2 / Gare ONCF)',
        tag: 'Cheapest',
        price: {
          currency: 'MAD',
          fixed: 5,
          unit: 'per-person',
          priceNote:
            '5 MAD cash to driver from Lycée Hassan 2 / Grande Poste / Gare ONCF on Lines 6, 22, 27, 43, or 66 straight to Pharmacie Hay Hassani / Complexe Culturel.',
        },
        durationMinutes: { min: 16, max: 28 },
        distanceKm: 3.6,
        comfort: 2,
        availability: 'daytime-only',
        operatorsOrApps: ['SGTUPM / Marrakech Hafila (formerly Alsa)'],
        pickupPoint: 'Lycée Hassan 2 / Grande Poste / Gare ONCF (8–12 min walk north)',
        dropoffPoint: 'Pharmacie Hay Hassani / Complexe Culturel',
      },
      {
        id: 'hivernage-hayhassani-ride-app',
        mode: 'ride-app',
        label: 'Uber / Roby / InDrive',
        tag: 'No Haggling',
        price: {
          currency: 'MAD',
          min: 22,
          max: 36,
          unit: 'per-ride',
          meterExpected: false,
          priceNote: 'Smooth pickups on Hay Hassani streets and Hivernage avenues.',
        },
        durationMinutes: { min: 8, max: 15 },
        distanceKm: 3.3,
        comfort: 4,
        availability: 'frequent',
        operatorsOrApps: ['Uber', 'Roby', 'InDrive'],
        pickupPoint: 'Hivernage street or Hay Hassani pin',
        dropoffPoint: 'Hay Hassani Address or Hivernage',
      },
    ],
    categoryNotes: {
      stays: 'Residential Hay Hassani apartments sit under 10 minutes west of Hivernage hotels and Menara Mall.',
      eats: 'Everyday neighborhood bakeries and cafés at local Moroccan prices.',
      'things-to-do': 'Residential district around the Hay Hassani Cultural Complex.',
      shops: 'Local produce stalls vs. Menara Mall retail in Hivernage.',
    },
  },

  // 168. Hivernage <-> M'hamid
  {
    id: 'marrakech:hivernage->m-hamid',
    cityId: 'marrakech',
    fromNeighborhood: 'Hivernage',
    toNeighborhood: 'M\'hamid',
    bidirectional: true,
    summary:
      'Direct adjacent corridor (~3.4 km southwest) running past Menara Gardens and Menara Airport straight into M\'hamid. Four direct city bus lines (11, 12, 18, 20) stop right at Le Méridien and Menara Mall in Hivernage for 5 MAD, while metered petit taxis take 7–14 minutes (14–24 MAD day).',
    estimatedDistanceKm: 3.4,
    options: [
      {
        id: 'hivernage-mhamid-petit-taxi',
        mode: 'petit-taxi',
        label: 'Beige Petit Taxi (Metered)',
        recommended: true,
        tag: 'Best Overall',
        price: {
          currency: 'MAD',
          min: 14,
          max: 24,
          unit: 'per-ride',
          meterExpected: true,
          priceNote:
            'Metered daytime fare is ~14–20 MAD to Ancien M\'hamid and ~18–24 MAD to M\'hamid 9. Watch out near the Menara Airport perimeter where cabs may quote 70–150 MAD airport rates—hail a moving cab on Avenue Guemassa or Avenue Mohammed VI.',
          nightSurchargeNote: '+50% legal surcharge after 20:00 (21–36 MAD metered).',
        },
        durationMinutes: { min: 7, max: 14 },
        distanceKm: 3.8,
        comfort: 3,
        availability: 'always',
        info: 'Straight down Avenue Guemassa (Airport Road) past Menara Gardens into Ancien M\'hamid and M\'hamid 9.',
        pickupPoint: 'Avenue Mohammed VI (Hivernage) or Avenue Guemassa (M\'hamid)',
        dropoffPoint: 'Ancien M\'hamid / M\'hamid Market / M\'hamid 9 or Hivernage Hotel',
        guideSteps: [
          {
            stepNumber: 1,
            title: 'Specify Ancien M\'hamid vs. M\'hamid 9',
            description:
              'Ask for "Ancien M\'hamid," "Marché M\'hamid," or "M\'hamid 9, compteur s\'il vous plaît"—do not confuse with the Saharan town M\'Hamid El Ghizlane.',
            landmarkOrStop: 'Ancien M\'hamid / Mosquée M\'hamid 9',
          },
        ],
        advices: [
          {
            id: 'hmh-airport-pricing',
            type: 'warning',
            title: 'Avoid Airport Flat Rates & Line 19',
            message:
              'Do not board Airport Express Line 19 at Le Méridien/Menara Mall for M\'hamid (it charges a 30 MAD airport flat fare), and skip taxis parked right by the airport gate quoting 70–150 MAD.',
          },
        ],
      },
      {
        id: 'hivernage-mhamid-bus',
        mode: 'city-bus',
        label: 'Marrakech Hafila City Bus (Direct Lines 11, 12, 18, 20)',
        tag: 'Cheapest',
        price: {
          currency: 'MAD',
          fixed: 5,
          unit: 'per-person',
          priceNote:
            '5 MAD cash to driver; Lines 11, 12, 18, and 20 all stop directly at Le Méridien / Menara Mall and run straight into M\'hamid in ~10–18 min (confirm destination with the driver due to post-Dec 2025 renumbering).',
        },
        durationMinutes: { min: 12, max: 22 },
        distanceKm: 4.0,
        comfort: 2,
        availability: 'daytime-only',
        operatorsOrApps: ['SGTUPM / Marrakech Hafila (formerly Alsa)'],
        pickupPoint: 'Le Méridien / Menara Mall (Hivernage)',
        dropoffPoint: 'Ancien M\'hamid / M\'hamid Market / Mosquée M\'hamid 9',
      },
      {
        id: 'hivernage-mhamid-ride-app',
        mode: 'ride-app',
        label: 'Uber / Roby / InDrive',
        tag: 'Early Flights',
        price: {
          currency: 'MAD',
          min: 22,
          max: 38,
          unit: 'per-ride',
          meterExpected: false,
          priceNote:
            'Handy for early flights or late returns; stay clear of hotel taxi stands and the Menara Airport arrival terminal when ordering InDrive.',
        },
        durationMinutes: { min: 8, max: 15 },
        distanceKm: 3.8,
        comfort: 4,
        availability: 'frequent',
        operatorsOrApps: ['Uber', 'Roby', 'InDrive'],
        pickupPoint: 'Hivernage street or M\'hamid residence',
        dropoffPoint: 'M\'hamid Apartment or Hivernage',
      },
    ],
    categoryNotes: {
      stays: 'M\'hamid apartments sit right beside Menara Airport, ~10 minutes southwest of Hivernage hotels.',
      eats: 'Authentic Moroccan street food and grills in M\'hamid at local neighborhood prices.',
      'things-to-do': 'Passes Menara Gardens directly along the Avenue Guemassa corridor.',
      shops: 'Menara Mall in Hivernage vs. M\'hamid Central Market.',
    },
  },

  // 169. Hivernage <-> Socoma
  {
    id: 'marrakech:hivernage->socoma',
    cityId: 'marrakech',
    fromNeighborhood: 'Hivernage',
    toNeighborhood: 'Socoma',
    bidirectional: true,
    summary:
      'Travels ~4.5 km west from Hivernage past Menara Gardens, Souk Azli, and Iziki to quiet residential Socoma. A metered petit taxi takes 10–18 minutes (20–32 MAD day), while direct City Bus 66 departs nearby Lycée Hassan 2 / Gare ONCF for 5 MAD.',
    estimatedDistanceKm: 4.5,
    options: [
      {
        id: 'hivernage-socoma-petit-taxi',
        mode: 'petit-taxi',
        label: 'Beige Petit Taxi (Metered)',
        recommended: true,
        tag: 'Best Overall',
        price: {
          currency: 'MAD',
          min: 20,
          max: 32,
          unit: 'per-ride',
          meterExpected: true,
          priceNote:
            'Metered daytime fare is ~20–30 MAD. Ask for "Socoma 1, Mosquée Socoma, compteur s\'il vous plaît" and hail a moving cab on Avenue Mohammed VI.',
          nightSurchargeNote: '+50% legal surcharge after 20:00 (30–48 MAD metered).',
        },
        durationMinutes: { min: 10, max: 18 },
        distanceKm: 4.8,
        comfort: 3,
        availability: 'always',
        info: 'Direct ride west past Menara Gardens, Souk Azli, and Iziki into Socoma.',
        pickupPoint: 'Avenue Mohammed VI (Hivernage) or Mosquée Socoma',
        dropoffPoint: 'Socoma 1 / Mosquée Socoma or Hivernage Hotel',
        guideSteps: [
          {
            stepNumber: 1,
            title: 'Reference Mosquée Socoma or Hammam Al Fatah',
            description:
              'Socoma blocks use lot numbers internally; name "Mosquée Socoma" first and guide the final residential turn on Maps.',
            landmarkOrStop: 'Mosquée Socoma',
          },
        ],
      },
      {
        id: 'hivernage-socoma-bus',
        mode: 'city-bus',
        label: 'Marrakech Hafila City Bus (Line 66 from Lycée Hassan 2 / Gare ONCF)',
        tag: 'Cheapest',
        price: {
          currency: 'MAD',
          fixed: 5,
          unit: 'per-person',
          priceNote:
            '5 MAD cash to driver from Lycée Hassan 2 / Grande Poste / Gare ONCF on direct Line 66 (~22–30 min ride) to Socoma; confirm destination with driver.',
        },
        durationMinutes: { min: 24, max: 38 },
        distanceKm: 5.1,
        comfort: 2,
        availability: 'daytime-only',
        operatorsOrApps: ['SGTUPM / Marrakech Hafila (formerly Alsa)'],
        pickupPoint: 'Lycée Hassan 2 / Grande Poste / Gare ONCF (8–12 min walk north)',
        dropoffPoint: 'Socoma / Socoma 1',
      },
      {
        id: 'hivernage-socoma-ride-app',
        mode: 'ride-app',
        label: 'Uber / Roby / InDrive',
        tag: 'No Haggling',
        price: {
          currency: 'MAD',
          min: 28,
          max: 45,
          unit: 'per-ride',
          meterExpected: false,
          priceNote: 'Convenient evening alternative after Line 66 finishes around 22:00.',
        },
        durationMinutes: { min: 11, max: 19 },
        distanceKm: 4.8,
        comfort: 4,
        availability: 'frequent',
        operatorsOrApps: ['Uber', 'Roby', 'InDrive'],
        pickupPoint: 'Hivernage street or Socoma apartment',
        dropoffPoint: 'Socoma 1 / Lotissement Socoma or Hivernage',
      },
    ],
    categoryNotes: {
      stays: 'Calm, budget-friendly apartments in Socoma ~12–15 minutes west of Hivernage.',
      eats: 'Modest neighborhood cafés in Socoma vs. upscale dining in Hivernage.',
      'things-to-do': 'Visited locally for traditional neighborhood bathhouses such as Hammam Al Fatah beside Socoma Mosque.',
      shops: 'Menara Mall in Hivernage vs. everyday neighborhood grocers in Socoma.',
    },
  },

  // 170. Hivernage <-> Iziki
  {
    id: 'marrakech:hivernage->iziki',
    cityId: 'marrakech',
    fromNeighborhood: 'Hivernage',
    toNeighborhood: 'Iziki',
    bidirectional: true,
    summary:
      'Runs ~3.6 km west from Hivernage past Menara Gardens along Avenue de Laâyoune / Route d\'Essaouira to Iziki. A metered petit taxi takes 8–15 minutes (16–26 MAD day), while electric BRT 1 and direct buses depart nearby Lycée Hassan 2 / Gare ONCF for 5 MAD.',
    estimatedDistanceKm: 3.6,
    options: [
      {
        id: 'hivernage-iziki-petit-taxi',
        mode: 'petit-taxi',
        label: 'Beige Petit Taxi (Metered)',
        recommended: true,
        tag: 'Best Overall',
        price: {
          currency: 'MAD',
          min: 16,
          max: 26,
          unit: 'per-ride',
          meterExpected: true,
          priceNote:
            'Metered daytime fare is ~16–24 MAD. Ask for "Rond-Point Iziki, Avenue d\'Essaouira" or "Boulevard Laâyoune, compteur s\'il vous plaît."',
          nightSurchargeNote: '+50% legal surcharge after 20:00 (24–39 MAD metered).',
        },
        durationMinutes: { min: 8, max: 15 },
        distanceKm: 3.9,
        comfort: 3,
        availability: 'always',
        info: 'Direct ride west past Menara Gardens onto Avenue d\'Essaouira and Boulevard Laâyoune.',
        pickupPoint: 'Avenue Mohammed VI (Hivernage) or Rond-Point Iziki',
        dropoffPoint: 'Rond-Point Iziki / Boulevard Laâyoune or Hivernage Hotel',
        guideSteps: [
          {
            stepNumber: 1,
            title: 'Aim for Rond-Point Iziki or Boulevard Laâyoune',
            description:
              'State "Iziki, Avenue d\'Essaouira" for the BRT/market corridor or "Boulevard Laâyoune" for southern blocks, and confirm the meter.',
            landmarkOrStop: 'Rond-Point Iziki / Iziki BRT Stop',
          },
        ],
      },
      {
        id: 'hivernage-iziki-bus',
        mode: 'city-bus',
        label: 'Marrakech BRT 1 & City Buses (From Lycée Hassan 2 / Gare ONCF)',
        tag: 'Cheapest',
        price: {
          currency: 'MAD',
          fixed: 5,
          unit: 'per-person',
          priceNote:
            '5 MAD cash to driver from Lycée Hassan 2 / Grande Poste / Gare ONCF on electric BRT 1 (every 6–12 min, 06:00–22:00) or Lines 5, 6, 22, 27, 43, 66.',
        },
        durationMinutes: { min: 18, max: 28 },
        distanceKm: 4.1,
        comfort: 3,
        availability: 'daytime-only',
        operatorsOrApps: ['City Bus Motajadida (BRT 1)', 'SGTUPM / Marrakech Hafila'],
        pickupPoint: 'Lycée Hassan 2 / Grande Poste / Gare ONCF (8–12 min walk north)',
        dropoffPoint: 'Iziki BRT Stop / Avenue de Laâyoune',
      },
      {
        id: 'hivernage-iziki-ride-app',
        mode: 'ride-app',
        label: 'Uber / Roby / InDrive',
        tag: 'No Haggling',
        price: {
          currency: 'MAD',
          min: 24,
          max: 38,
          unit: 'per-ride',
          meterExpected: false,
          priceNote: 'Smooth pickups on Rond-Point Iziki and Hivernage avenues without meter negotiation.',
        },
        durationMinutes: { min: 9, max: 16 },
        distanceKm: 3.9,
        comfort: 4,
        availability: 'frequent',
        operatorsOrApps: ['Uber', 'Roby', 'InDrive'],
        pickupPoint: 'Hivernage street or Rond-Point Iziki',
        dropoffPoint: 'Iziki / Avenue de Laâyoune or Hivernage',
      },
    ],
    advices: [
      {
        id: 'hiz-market-pockets',
        type: 'safety',
        title: 'Guard Valuables in Busy Iziki Produce Markets',
        message:
          'Keep phones and wallets zipped securely in dense Iziki market crowds and avoid dark side lanes late at night.',
      },
    ],
    categoryNotes: {
      stays: 'Working-class residential blocks in Iziki vs. hotel/resort stays in Hivernage.',
      eats: 'Cheap local street snacks in Iziki vs. upscale dining in Hivernage.',
      'things-to-do': 'Passes Menara Gardens between the two districts.',
      shops: 'Iziki discount open-air produce markets vs. Menara Mall in Hivernage.',
    },
  },

  // 171. Hivernage <-> Azli
  {
    id: 'marrakech:hivernage->azli',
    cityId: 'marrakech',
    fromNeighborhood: 'Hivernage',
    toNeighborhood: 'Azli',
    bidirectional: true,
    summary:
      'Immediately adjacent across Menara Gardens (~3.5 km southwest from Hivernage to Souk Azli / Avenue Laâyoune and Azli Sud). A metered petit taxi takes 8–15 minutes (16–26 MAD day), while direct buses from nearby Lycée Hassan 2 / Gare ONCF cost 5 MAD.',
    estimatedDistanceKm: 3.5,
    options: [
      {
        id: 'hivernage-azli-petit-taxi',
        mode: 'petit-taxi',
        label: 'Beige Petit Taxi (Metered)',
        recommended: true,
        tag: 'Best Overall',
        price: {
          currency: 'MAD',
          min: 16,
          max: 26,
          unit: 'per-ride',
          meterExpected: true,
          priceNote:
            'Metered daytime fare is ~16–24 MAD. Clarify "Souk Azli / Avenue Laâyoune" or "Azli Sud, Mosquée Azli Sud" and hail away from Hivernage hotel ranks.',
          nightSurchargeNote: '+50% legal surcharge after 20:00 (24–39 MAD metered).',
        },
        durationMinutes: { min: 8, max: 15 },
        distanceKm: 3.7,
        comfort: 3,
        availability: 'always',
        info: 'Direct ride southwest past Menara Gardens onto Avenue Laâyoune / Route d\'Essaouira into Azli.',
        pickupPoint: 'Avenue Mohammed VI (Hivernage) or Avenue Laâyoune (Azli)',
        dropoffPoint: 'Souk Azli / Mosquée Azli Sud or Hivernage Hotel',
        guideSteps: [
          {
            stepNumber: 1,
            title: 'Distinguish Azli (Souk Azli) From Azli Sud',
            description:
              'Ask for "Souk Azli / Avenue Laâyoune" for northern Azli or "Azli Sud, Mosquée Azli Sud" for southern blocks plus "compteur s\'il vous plaît."',
            landmarkOrStop: 'Souk Azli / Mosquée Azli Sud',
          },
        ],
      },
      {
        id: 'hivernage-azli-bus',
        mode: 'city-bus',
        label: 'Marrakech Hafila City Bus (From Lycée Hassan 2 / Gare ONCF)',
        tag: 'Cheapest',
        price: {
          currency: 'MAD',
          fixed: 5,
          unit: 'per-person',
          priceNote:
            '5 MAD cash to driver from Lycée Hassan 2 / Grande Poste / Gare ONCF (Lines 6, 27, 66 to Souk Azli; Line 14 to Azli Sud); confirm destination with the driver.',
        },
        durationMinutes: { min: 18, max: 30 },
        distanceKm: 4.0,
        comfort: 2,
        availability: 'daytime-only',
        operatorsOrApps: ['SGTUPM / Marrakech Hafila (formerly Alsa)'],
        pickupPoint: 'Lycée Hassan 2 / Grande Poste / Gare ONCF (8–12 min walk north)',
        dropoffPoint: 'Souk Azli or Mosquée Azli Sud',
      },
      {
        id: 'hivernage-azli-ride-app',
        mode: 'ride-app',
        label: 'Uber / Roby / InDrive',
        tag: 'No Haggling',
        price: {
          currency: 'MAD',
          min: 24,
          max: 38,
          unit: 'per-ride',
          meterExpected: false,
          priceNote: 'Smooth pickups along Boulevard Laâyoune and Lotissement Azli streets.',
        },
        durationMinutes: { min: 9, max: 16 },
        distanceKm: 3.7,
        comfort: 4,
        availability: 'frequent',
        operatorsOrApps: ['Uber', 'Roby', 'InDrive'],
        pickupPoint: 'Hivernage street or Avenue Laâyoune (Azli)',
        dropoffPoint: 'Azli / Azli Sud or Hivernage',
      },
    ],
    categoryNotes: {
      stays: 'Calm, flat local apartment rentals in Azli just ~10 minutes west of Hivernage.',
      eats: 'Local neighborhood Moroccan restaurants and cafés in Azli at everyday prices.',
      'things-to-do': 'Passes Menara Gardens; South Azli sits minutes from Route d\'Amizmiz resorts.',
      shops: 'Souk Azli and neighborhood grocers vs. Menara Mall in Hivernage.',
    },
  },

  // 172. Majorelle <-> Palmeraie
  {
    id: 'marrakech:majorelle->palmeraie',
    cityId: 'marrakech',
    fromNeighborhood: 'Majorelle',
    toNeighborhood: 'Palmeraie',
    bidirectional: true,
    summary:
      'Travels ~8.8 km east-northeast from Jardin Majorelle across Semlalia, Daoudiate, and Route de Fès to the Palmeraie oasis resorts and villas. Negotiated grand taxis or Uber VTCs (70–150 MAD) are the most reliable choice, and travelers departing Majorelle should walk 5–10 minutes west before hailing cabs or booking InDrive.',
    estimatedDistanceKm: 8.8,
    options: [
      {
        id: 'majorelle-palmeraie-grand-taxi',
        mode: 'grand-taxi',
        label: 'Private Grand Taxi (Negotiated) or Hotel Transfer',
        recommended: true,
        tag: 'Best Overall',
        price: {
          currency: 'MAD',
          min: 80,
          max: 150,
          unit: 'per-car',
          meterExpected: false,
          priceNote:
            'No meter; agree the full car fare upfront (80–110 MAD to inner Palmeraie, 120–150 MAD to deeper resorts). Resort-called taxis returning from Palmeraie hotels to Majorelle routinely quote 150–200 MAD.',
          nightSurchargeNote: 'Expect 140–200 MAD after 20:00 or for unpaved villa tracks.',
        },
        durationMinutes: { min: 16, max: 30 },
        distanceKm: 9.5,
        comfort: 4,
        availability: 'always',
        info: 'Direct ride east across Semlalia, Daoudiate, and Route de Fès onto Circuit de la Palmeraie without urban petit-taxi boundary refusals.',
        pickupPoint: 'Boulevard Yaacoub El Mansour / Avenue Allal El Fassi (near Majorelle) or Palmeraie Resort Gate',
        dropoffPoint: 'Named Palmeraie Resort / Exact Villa Pin or Rue Yves Saint Laurent',
        guideSteps: [
          {
            stepNumber: 1,
            title: 'Walk 5–10 Minutes West of Majorelle Gate First',
            description:
              'Avoid parked tourist taxis directly outside Jardin Majorelle\'s entrance; walk toward Boulevard Yaacoub El Mansour or Avenue Allal El Fassi to find fair rides.',
            landmarkOrStop: 'Boulevard Yaacoub El Mansour / Avenue Allal El Fassi',
          },
          {
            stepNumber: 2,
            title: 'Share a Resort Name or Exact Maps Pin',
            description:
              'Palmeraie spans 10+ km of palm groves; give the exact resort or villa GPS pin and pre-arrange return transport if visiting an isolated villa.',
            landmarkOrStop: 'Circuit de la Palmeraie',
          },
        ],
      },
      {
        id: 'majorelle-palmeraie-ride-app',
        mode: 'ride-app',
        label: 'Uber (Licensed VTC) or InDrive',
        tag: 'No Haggling',
        price: {
          currency: 'MAD',
          min: 70,
          max: 145,
          unit: 'per-ride',
          meterExpected: false,
          priceNote:
            'Walk 5–10 min west away from Jardin Majorelle\'s gate before requesting InDrive due to taxi/police checks. Returning from deep Palmeraie resorts, Uber/InDrive supply is sparse—expect longer waits.',
        },
        durationMinutes: { min: 17, max: 32 },
        distanceKm: 9.5,
        comfort: 4,
        availability: 'limited',
        operatorsOrApps: ['Uber', 'InDrive', 'Roby'],
        pickupPoint: 'Boulevard Yaacoub El Mansour (west of Majorelle) or Palmeraie Resort Gate',
        dropoffPoint: 'Palmeraie Resort / Villa or Rue Yves Saint Laurent',
        advices: [
          {
            id: 'mpalm-indrive-gate',
            type: 'warning',
            title: 'Do Not Request InDrive Right at Majorelle\'s Gate',
            message:
              'Travelers on Reddit warn that parked taxis and police monitor Jardin Majorelle\'s entrance—walk 5–10 minutes west before calling InDrive.',
          },
        ],
      },
      {
        id: 'majorelle-palmeraie-petit-taxi',
        mode: 'petit-taxi',
        label: 'Beige Petit Taxi (Inner Palmeraie Edge Only)',
        price: {
          currency: 'MAD',
          min: 60,
          max: 110,
          unit: 'per-ride',
          meterExpected: false,
          priceNote:
            'Some drivers accept 60–110 MAD negotiated to the closer Route de Fès / Bab Atlas edge, but many refuse outer Palmeraie resorts beyond city limits.',
        },
        durationMinutes: { min: 16, max: 28 },
        distanceKm: 8.5,
        comfort: 3,
        availability: 'limited',
        pickupPoint: 'Boulevard Yaacoub El Mansour / Avenue Allal El Fassi',
        dropoffPoint: 'Inner Palmeraie / Route de Fès Edge',
      },
      {
        id: 'majorelle-palmeraie-private-transfer',
        mode: 'private-transfer',
        label: 'Pre-Booked Private Sedan / Minivan',
        tag: 'For Groups & Tours',
        price: {
          currency: 'MAD',
          min: 180,
          max: 340,
          unit: 'per-car',
          meterExpected: false,
          priceNote: 'Fixed door-to-door pricing for families or combining morning Majorelle tickets with an afternoon Palmeraie camel/quad excursion.',
        },
        durationMinutes: { min: 16, max: 30 },
        distanceKm: 9.5,
        comfort: 5,
        availability: 'book-ahead',
        pickupPoint: 'Rue Yves Saint Laurent / Boulevard Yaacoub El Mansour',
        dropoffPoint: 'Palmeraie Villa or Resort Lobby',
      },
    ],
    categoryNotes: {
      stays: 'Combining a morning Majorelle visit with a Palmeraie resort stay requires pre-booked transport or a grand taxi; buses do not enter deep resorts.',
      eats: 'Have lunch at Rue Yves Saint Laurent cafés after Majorelle before heading out to Palmeraie resorts.',
      'things-to-do': 'Popular full-day pairing: timed 08:00 Jardin Majorelle & YSL Museum visit followed by afternoon quad biking or sunset camel rides in Palmeraie.',
      shops: 'Browse 33 Rue Majorelle boutiques before heading to resort-heavy Palmeraie.',
    },
  },
];

// C) Include if researching City-to-City Routes
export const RESEARCHED_CITY_TO_CITY_ROUTES: CityToCityRoute[] = [];
```restore

import type {
  CityTransportProfile,
  NeighborhoodZoneGroup,
  NeighborhoodRoute,
  CityToCityRoute,
} from '../schema';

// A) Include if researching a City Profile
export const RESEARCHED_CITY_PROFILE: Record<string, CityTransportProfile> = {};

// B) Include if researching Neighborhood Zones & Intra-City Routes
export const RESEARCHED_NEIGHBORHOOD_ZONES: NeighborhoodZoneGroup[] = [];

export const RESEARCHED_NEIGHBORHOOD_ROUTES: NeighborhoodRoute[] = [
  // 173. Majorelle <-> Semlalia
  {
    id: 'marrakech:majorelle->semlalia',
    cityId: 'marrakech',
    fromNeighborhood: 'Majorelle',
    toNeighborhood: 'Semlalia',
    bidirectional: true,
    summary:
      'Immediately adjacent neighborhoods on Marrakech\'s northwestern grid (~1.0 km). Walking north from Jardin Majorelle to Place Semlalia / Faculté des Sciences takes 10–15 minutes along paved sidewalks and skips the Majorelle gate taxi rank.',
    estimatedDistanceKm: 1.0,
    options: [
      {
        id: 'majorelle-semlalia-walk',
        mode: 'walk',
        label: 'Walk North Along Avenue Allal El Fassi / Abdelkrim El Khattabi',
        recommended: true,
        tag: 'Best Overall',
        price: {
          currency: 'MAD',
          fixed: 0,
          unit: 'per-person',
        },
        durationMinutes: { min: 10, max: 15 },
        distanceKm: 1.0,
        comfort: 4,
        availability: 'always',
        info: 'Flat, shaded sidewalk walk straight north from Rue Yves Saint Laurent into Semlalia.',
        pickupPoint: 'Jardin Majorelle (Rue Yves Saint Laurent)',
        dropoffPoint: 'Place Semlalia / Faculté des Sciences Semlalia',
      },
      {
        id: 'majorelle-semlalia-petit-taxi',
        mode: 'petit-taxi',
        label: 'Beige Petit Taxi (Metered)',
        tag: 'Midday Heat / Bags',
        price: {
          currency: 'MAD',
          min: 8,
          max: 15,
          unit: 'per-ride',
          meterExpected: true,
          priceNote:
            'Official metered daytime fare is ~7–12 MAD, yet cabs parked right outside Jardin Majorelle\'s entrance often demand 30–50 MAD flat. Walk 5 min west onto Boulevard Yaacoub El Mansour or north toward Avenue Allal El Fassi before hailing.',
          nightSurchargeNote: '+50% legal surcharge after 20:00 (11–20 MAD metered).',
        },
        durationMinutes: { min: 3, max: 6 },
        distanceKm: 1.1,
        comfort: 3,
        availability: 'always',
        info: 'Quick 4-minute hop when carrying bags or avoiding midday summer heat.',
        pickupPoint: 'Boulevard Yaacoub El Mansour (west of Majorelle) or Place Semlalia',
        dropoffPoint: 'Place Semlalia / Faculté des Sciences or Rue Yves Saint Laurent',
      },
      {
        id: 'majorelle-semlalia-bus',
        mode: 'city-bus',
        label: 'Marrakech Hafila City Bus (Line 15 from Alfa 2000)',
        tag: 'Cheapest Transit',
        price: {
          currency: 'MAD',
          fixed: 5,
          unit: 'per-person',
          priceNote: '5 MAD cash to driver from Alfa 2000 / Ben Tbib stops straight to Faculté des Sciences Semlalia (walking is just as fast).',
        },
        durationMinutes: { min: 8, max: 14 },
        distanceKm: 1.2,
        comfort: 2,
        availability: 'daytime-only',
        operatorsOrApps: ['SGTUPM / Marrakech Hafila (formerly Alsa)'],
        pickupPoint: 'Alfa 2000 / Ben Tbib (2–6 min walk from Majorelle)',
        dropoffPoint: 'Faculté des Sciences Semlalia',
      },
      {
        id: 'majorelle-semlalia-ride-app',
        mode: 'ride-app',
        label: 'Uber / Roby / InDrive',
        price: {
          currency: 'MAD',
          min: 18,
          max: 26,
          unit: 'per-ride',
          meterExpected: false,
          priceNote: 'Walk 5 min away from Jardin Majorelle\'s front gate before requesting InDrive to avoid taxi-rank/police checks.',
        },
        durationMinutes: { min: 4, max: 7 },
        distanceKm: 1.1,
        comfort: 4,
        availability: 'frequent',
        operatorsOrApps: ['Uber', 'Roby', 'InDrive'],
        pickupPoint: 'Boulevard Yaacoub El Mansour or Semlalia street',
        dropoffPoint: 'Exact Address',
      },
    ],
    categoryNotes: {
      stays: 'Semlalia offers calm, affordable apartments an easy 10–15 minute walk north of Jardin Majorelle.',
      eats: 'Pair morning visits to Majorelle with casual student cafés and bakeries in Semlalia.',
      'things-to-do': 'Remember Jardin Majorelle and Musée Yves Saint Laurent require online-only timed QR tickets (YSL Museum closed Wednesdays).',
      shops: 'Local groceries and pharmacies in Semlalia vs. curated boutiques on Rue Yves Saint Laurent.',
    },
  },

  // 174. Majorelle <-> Victor Hugo
  {
    id: 'marrakech:majorelle->victor-hugo',
    cityId: 'marrakech',
    fromNeighborhood: 'Majorelle',
    toNeighborhood: 'Victor Hugo',
    bidirectional: true,
    summary:
      'Short ~1.6 km cross-neighborhood hop west-southwest from Jardin Majorelle to the Victor Hugo quarter (Lycée Victor Hugo / Institut Français). Walking takes 18–24 minutes along wide paved sidewalks, while a metered petit taxi takes 4–9 minutes (8–15 MAD day).',
    estimatedDistanceKm: 1.6,
    options: [
      {
        id: 'majorelle-victorhugo-walk',
        mode: 'walk',
        label: 'Walk West via Boulevard Yaacoub El Mansour & Avenue de la 4ème DMM',
        recommended: true,
        tag: 'Best Overall',
        price: {
          currency: 'MAD',
          fixed: 0,
          unit: 'per-person',
        },
        durationMinutes: { min: 18, max: 24 },
        distanceKm: 1.6,
        comfort: 4,
        availability: 'always',
        info: 'Flat, straightforward Ville Nouvelle sidewalk walk west from Rue Yves Saint Laurent to Lycée Victor Hugo and Institut Français.',
        pickupPoint: 'Jardin Majorelle (Rue Yves Saint Laurent)',
        dropoffPoint: 'Lycée Victor Hugo / Institut Français',
      },
      {
        id: 'majorelle-victorhugo-petit-taxi',
        mode: 'petit-taxi',
        label: 'Beige Petit Taxi (Metered)',
        tag: 'Fastest',
        price: {
          currency: 'MAD',
          min: 8,
          max: 15,
          unit: 'per-ride',
          meterExpected: true,
          priceNote:
            'Metered daytime fare is ~8–14 MAD. Walk 5 min west of Majorelle\'s entrance onto Boulevard Yaacoub El Mansour to hail a moving cab rather than negotiating with parked gate taxis.',
          nightSurchargeNote: '+50% legal surcharge after 20:00 (12–22 MAD metered).',
        },
        durationMinutes: { min: 4, max: 9 },
        distanceKm: 1.7,
        comfort: 3,
        availability: 'always',
        info: 'Quick hop west across Avenue Abdelkrim El Khattabi to Place d\'Armes / Lycée Victor Hugo.',
        pickupPoint: 'Boulevard Yaacoub El Mansour (west of Majorelle) or Avenue de la 4ème DMM',
        dropoffPoint: 'Lycée Victor Hugo / Institut Français or Rue Yves Saint Laurent',
      },
      {
        id: 'majorelle-victorhugo-ride-app',
        mode: 'ride-app',
        label: 'Uber / Roby / InDrive',
        price: {
          currency: 'MAD',
          min: 18,
          max: 30,
          unit: 'per-ride',
          meterExpected: false,
          priceNote: 'Walk 5–10 min west away from Majorelle\'s entrance before requesting InDrive; smooth pickup at Victor Hugo residences.',
        },
        durationMinutes: { min: 5, max: 10 },
        distanceKm: 1.7,
        comfort: 4,
        availability: 'frequent',
        operatorsOrApps: ['Uber', 'Roby', 'InDrive'],
        pickupPoint: 'Boulevard Yaacoub El Mansour or Victor Hugo residence',
        dropoffPoint: 'Exact Address',
      },
      {
        id: 'majorelle-victorhugo-bus',
        mode: 'city-bus',
        label: 'Marrakech Hafila City Bus (From Place Abdelmoumen)',
        tag: 'Cheapest Transit',
        price: {
          currency: 'MAD',
          fixed: 5,
          unit: 'per-person',
          priceNote: '5 MAD cash to driver after a 10 min walk south to Place Abdelmoumen (Lines 6, 16, 23 to Lycée Victor Hugo), though walking straight west is nearly as fast.',
        },
        durationMinutes: { min: 18, max: 26 },
        distanceKm: 1.9,
        comfort: 2,
        availability: 'daytime-only',
        operatorsOrApps: ['SGTUPM / Marrakech Hafila (formerly Alsa)'],
        pickupPoint: 'Place Abdelmoumen (10 min walk south)',
        dropoffPoint: 'Place d\'Armes / Lycée Victor Hugo',
      },
    ],
    categoryNotes: {
      stays: 'Victor Hugo apartments sit within a 20-minute walk of Jardin Majorelle with quiet residential nights.',
      eats: 'French bakeries and cafés around Institut Français pair easily with morning Majorelle visits.',
      'things-to-do': 'Connects Majorelle & YSL Museum with cinema screenings and cultural events at Institut Français.',
      shops: '33 Rue Majorelle boutiques vs. pharmacies and Acima supermarket near Victor Hugo.',
    },
  },

  // 175. Majorelle <-> Targa
  {
    id: 'marrakech:majorelle->targa',
    cityId: 'marrakech',
    fromNeighborhood: 'Majorelle',
    toNeighborhood: 'Targa',
    bidirectional: true,
    summary:
      'Travels ~5.0 km west-northwest from Jardin Majorelle past Victor Hugo out Route de Targa to the leafy villa suburb of Targa. A metered petit taxi takes 11–19 minutes (22–36 MAD day), while Uber/InDrive is best when returning from quiet interior Targa villa streets.',
    estimatedDistanceKm: 5.0,
    options: [
      {
        id: 'majorelle-targa-petit-taxi',
        mode: 'petit-taxi',
        label: 'Beige Petit Taxi (Metered)',
        recommended: true,
        tag: 'Best Overall',
        price: {
          currency: 'MAD',
          min: 22,
          max: 36,
          unit: 'per-ride',
          meterExpected: true,
          priceNote:
            'Metered daytime fare is ~22–34 MAD to Carrefour Targa / Domaine Targa. Walk 5 min west of Majorelle\'s entrance onto Boulevard Yaacoub El Mansour before hailing; returning from Targa villas, walk out to Route de Targa or book Uber/InDrive.',
          nightSurchargeNote: '+50% legal surcharge after 20:00 (33–54 MAD metered).',
        },
        durationMinutes: { min: 11, max: 19 },
        distanceKm: 5.2,
        comfort: 3,
        availability: 'always',
        info: 'Direct ride west via Victor Hugo onto Route de Targa.',
        pickupPoint: 'Boulevard Yaacoub El Mansour (west of Majorelle) or Route de Targa',
        dropoffPoint: 'Carrefour Targa / Villa Gate or Rue Yves Saint Laurent',
        guideSteps: [
          {
            stepNumber: 1,
            title: 'Walk West of Majorelle Gate & Name Carrefour Targa',
            description:
              'Skip parked taxis at Majorelle\'s gate; hail a moving cab on Boulevard Yaacoub El Mansour and ask for "Route de Targa / Carrefour Targa, compteur s\'il vous plaît."',
            landmarkOrStop: 'Boulevard Yaacoub El Mansour / Carrefour Targa',
          },
        ],
      },
      {
        id: 'majorelle-targa-ride-app',
        mode: 'ride-app',
        label: 'Uber / Roby / InDrive',
        tag: 'Best Returning',
        price: {
          currency: 'MAD',
          min: 30,
          max: 50,
          unit: 'per-ride',
          meterExpected: false,
          priceNote: 'Essential returning from interior Targa villas where empty cabs are scarce; walk 5–10 min west of Majorelle gate before ordering InDrive.',
        },
        durationMinutes: { min: 12, max: 20 },
        distanceKm: 5.2,
        comfort: 4,
        availability: 'frequent',
        operatorsOrApps: ['Uber', 'Roby', 'InDrive'],
        pickupPoint: 'Boulevard Yaacoub El Mansour or Targa Villa Gate',
        dropoffPoint: 'Targa Residence Gate or Rue Yves Saint Laurent',
      },
      {
        id: 'majorelle-targa-bus',
        mode: 'city-bus',
        label: 'Marrakech Hafila City Bus (Line 15 at Alfa 2000, or Lines 16/23 at Place Abdelmoumen)',
        tag: 'Cheapest',
        price: {
          currency: 'MAD',
          fixed: 5,
          unit: 'per-person',
          priceNote:
            '5 MAD cash to driver; Line 15 stops near Majorelle (Alfa 2000 / Ben Tbib), and Lines 16 & 23 from Place Abdelmoumen (10 min walk south) run out Route de Targa (confirm destination with driver due to post-Dec 2025 renumbering).',
        },
        durationMinutes: { min: 22, max: 36 },
        distanceKm: 5.5,
        comfort: 2,
        availability: 'daytime-only',
        operatorsOrApps: ['SGTUPM / Marrakech Hafila (formerly Alsa)'],
        pickupPoint: 'Alfa 2000 (Line 15) or Place Abdelmoumen (Lines 16, 23)',
        dropoffPoint: 'Entrée Targa / Carrefour Targa / Domaine Targa',
      },
    ],
    categoryNotes: {
      stays: 'Targa villas lie ~15 minutes northwest of Jardin Majorelle—great for morning garden visits before midday heat.',
      eats: 'Grab lunch on Rue Yves Saint Laurent after Majorelle before heading back to quiet Targa.',
      'things-to-do': 'Direct corridor toward the A3/A7 motorway interchange for west-bound road trips.',
      shops: 'Carrefour Targa for groceries vs. 33 Rue Majorelle boutiques.',
    },
  },

  // 176. Majorelle <-> Sidi Youssef Ben Ali
  {
    id: 'marrakech:majorelle->sidi-youssef-ben-ali',
    cityId: 'marrakech',
    fromNeighborhood: 'Majorelle',
    toNeighborhood: 'Sidi Youssef Ben Ali',
    bidirectional: true,
    summary:
      'Crosses ~5.6 km southeast from Jardin Majorelle past Bab Doukkala, Koutoubia, and Bab Aghmat to Sidi Youssef Ben Ali (SYBA, or ~8.0 km to MACAAL Museum in Al Maaden). A metered petit taxi takes 14–25 minutes (24–48 MAD day), while Uber/InDrive avoids rank haggling at the Majorelle gate.',
    estimatedDistanceKm: 5.6,
    options: [
      {
        id: 'majorelle-syba-petit-taxi',
        mode: 'petit-taxi',
        label: 'Beige Petit Taxi (Metered)',
        recommended: true,
        tag: 'Best Overall',
        price: {
          currency: 'MAD',
          min: 24,
          max: 48,
          unit: 'per-ride',
          meterExpected: true,
          priceNote:
            'Metered daytime fare is ~24–36 MAD to northern SYBA (Bab Aghmat / Souk SYBA) and ~34–48 MAD to MACAAL Museum in Al Maaden. Walk 5 min west of Majorelle\'s gate before hailing.',
          nightSurchargeNote: '+50% legal surcharge after 20:00 (36–72 MAD metered).',
        },
        durationMinutes: { min: 14, max: 26 },
        distanceKm: 5.9,
        comfort: 3,
        availability: 'always',
        info: 'Drives south past Bab Doukkala, Koutoubia, and Sidi Mimoun / Bab Aghmat into SYBA or south to Al Maaden / MACAAL.',
        pickupPoint: 'Boulevard Yaacoub El Mansour (west of Majorelle) or SYBA Market / MACAAL',
        dropoffPoint: 'Souk SYBA / MACAAL Museum Gate or Rue Yves Saint Laurent',
        guideSteps: [
          {
            stepNumber: 1,
            title: 'Specify SYBA Market vs. MACAAL Al Maaden',
            description:
              'Walk 5 min west of Majorelle gate, hail a moving cab, and say "Marché Sidi Youssef Ben Ali" or "Musée MACAAL Al Maaden, compteur s\'il vous plaît."',
            landmarkOrStop: 'Boulevard Yaacoub El Mansour / MACAAL Museum',
          },
        ],
      },
      {
        id: 'majorelle-syba-ride-app',
        mode: 'ride-app',
        label: 'Uber / Roby / InDrive',
        tag: 'Best for MACAAL Return',
        price: {
          currency: 'MAD',
          min: 32,
          max: 58,
          unit: 'per-ride',
          meterExpected: false,
          priceNote:
            '32–46 MAD to northern SYBA; 42–58 MAD to MACAAL / Al Maaden (helpful returning from the museum). Walk 5–10 min west of Majorelle gate before booking InDrive.',
        },
        durationMinutes: { min: 15, max: 26 },
        distanceKm: 5.9,
        comfort: 4,
        availability: 'frequent',
        operatorsOrApps: ['Uber', 'Roby', 'InDrive'],
        pickupPoint: 'Boulevard Yaacoub El Mansour or MACAAL Gate',
        dropoffPoint: 'SYBA / MACAAL or Rue Yves Saint Laurent',
      },
      {
        id: 'majorelle-syba-bus',
        mode: 'city-bus',
        label: 'Marrakech Hafila City Bus (Line 11/12/18 + Transfer to Line 6/20)',
        tag: 'Cheapest',
        price: {
          currency: 'MAD',
          min: 5,
          max: 10,
          unit: 'per-person',
          priceNote:
            'Take Line 11, 12, or 18 from Alfa 2000 / Ben Tbib south to Bab Doukkala or Koutoubia (5 MAD), then transfer to Line 6 or 20 to Souk Sidi Youssef Ben Ali (5 MAD cash per boarding).',
        },
        durationMinutes: { min: 34, max: 50 },
        distanceKm: 6.4,
        comfort: 2,
        availability: 'daytime-only',
        operatorsOrApps: ['SGTUPM / Marrakech Hafila (formerly Alsa)'],
        pickupPoint: 'Alfa 2000 / Ben Tbib (near Majorelle)',
        dropoffPoint: 'Souk Sidi Youssef Ben Ali (via Bab Doukkala / Koutoubia)',
      },
    ],
    categoryNotes: {
      stays: 'Stay near Majorelle/Guéliz and visit MACAAL in southern SYBA on a daytime museum trip.',
      eats: 'Pair Rue Yves Saint Laurent cafés with the daytime garden café at MACAAL Museum.',
      'things-to-do': 'Full-day contemporary culture pairing: morning at Jardin Majorelle & YSL Museum, afternoon at MACAAL (open Wed–Sun 10:00–18:00).',
      shops: '33 Rue Majorelle boutiques vs. everyday neighborhood markets in SYBA.',
    },
  },

  // 177. Majorelle <-> Bab Aylen
  {
    id: 'marrakech:majorelle->bab-aylen',
    cityId: 'marrakech',
    fromNeighborhood: 'Majorelle',
    toNeighborhood: 'Bab Aylen',
    bidirectional: true,
    summary:
      'Crosses ~3.5 km east-southeast from Jardin Majorelle past Bab Doukkala, Bab Taghzout, and Bab Debbagh to the quiet eastern Medina gate of Bab Aylan (Bab Aylen). A metered petit taxi takes 10–17 minutes (16–26 MAD day), while Uber/InDrive run 24–38 MAD.',
    estimatedDistanceKm: 3.5,
    options: [
      {
        id: 'majorelle-babaylen-petit-taxi',
        mode: 'petit-taxi',
        label: 'Beige Petit Taxi (Metered)',
        recommended: true,
        tag: 'Best Overall',
        price: {
          currency: 'MAD',
          min: 16,
          max: 26,
          unit: 'per-ride',
          meterExpected: true,
          priceNote:
            'Metered daytime fare is ~16–24 MAD. Walk 5 min west of Majorelle\'s gate onto Boulevard Yaacoub El Mansour to hail a moving cab, and ask for "Bab Aylan" or "Triq Bab Aylan."',
          nightSurchargeNote: '+50% legal surcharge after 20:00 (24–39 MAD metered).',
        },
        durationMinutes: { min: 10, max: 17 },
        distanceKm: 3.8,
        comfort: 3,
        availability: 'always',
        info: 'Loops around the northern walls via Bab Doukkala, Bab El Khemis, and Bab Debbagh straight to Bab Aylan Gate or Triq Bab Aylan.',
        pickupPoint: 'Boulevard Yaacoub El Mansour (west of Majorelle) or Bab Aylan Gate',
        dropoffPoint: 'Bab Aylan Gate / Triq Bab Aylan or Rue Yves Saint Laurent',
        guideSteps: [
          {
            stepNumber: 1,
            title: 'Request "Bab Aylan" or "Triq Bab Aylan"',
            description:
              'If staying at an eastern Medina riad near Ben Salah, ask for "Triq Bab Aylan" so the driver drops at the drivable lane end.',
            landmarkOrStop: 'Bab Aylan Gate / Triq Bab Aylan',
          },
        ],
      },
      {
        id: 'majorelle-babaylen-ride-app',
        mode: 'ride-app',
        label: 'Uber / Roby / InDrive',
        tag: 'No Haggling',
        price: {
          currency: 'MAD',
          min: 24,
          max: 38,
          unit: 'per-ride',
          meterExpected: false,
          priceNote: 'Walk 5–10 min west of Majorelle\'s gate before requesting InDrive; pin Bab Aylan Gate or Triq Bab Aylan on return.',
        },
        durationMinutes: { min: 11, max: 18 },
        distanceKm: 3.8,
        comfort: 4,
        availability: 'frequent',
        operatorsOrApps: ['Uber', 'Roby', 'InDrive'],
        pickupPoint: 'Boulevard Yaacoub El Mansour or Bab Aylan Gate',
        dropoffPoint: 'Bab Aylan Gate / Triq Bab Aylan or Rue Yves Saint Laurent',
      },
      {
        id: 'majorelle-babaylen-bus',
        mode: 'city-bus',
        label: 'Marrakech Hafila City Bus (Line 11/12 + Line 9/32 at Bab Doukkala)',
        tag: 'Cheapest',
        price: {
          currency: 'MAD',
          min: 5,
          max: 10,
          unit: 'per-person',
          priceNote:
            'Ride Line 11 or 12 from Alfa 2000 to Bab Doukkala (5 MAD), then connect to Line 9 or Line 32 around the eastern walls to Bab Aylan (5 MAD).',
        },
        durationMinutes: { min: 25, max: 38 },
        distanceKm: 4.3,
        comfort: 2,
        availability: 'daytime-only',
        operatorsOrApps: ['SGTUPM / Marrakech Hafila (formerly Alsa)'],
        pickupPoint: 'Alfa 2000 / Ben Tbib (near Majorelle)',
        dropoffPoint: 'Bab Aylan Stop (via Bab Doukkala)',
      },
    ],
    categoryNotes: {
      stays: 'Useful 15-minute ride for Bab Aylan riad guests visiting Jardin Majorelle in the morning.',
      eats: 'Grab lunch at Rue Yves Saint Laurent cafés after Majorelle before returning to quiet residential Bab Aylan.',
      'things-to-do': 'Connects Jardin Majorelle and YSL Museum with Qadi Ayyad Mausoleum and the eastern tanneries.',
      shops: 'Curated modern shops at 33 Rue Majorelle vs. neighborhood artisan workshops at Bab Aylan.',
    },
  },

  // 178. Majorelle <-> Daoudiate
  {
    id: 'marrakech:majorelle->daoudiate',
    cityId: 'marrakech',
    fromNeighborhood: 'Majorelle',
    toNeighborhood: 'Daoudiate',
    bidirectional: true,
    summary:
      'Short ~2.3 km trip northeast from Jardin Majorelle across Semlalia and Boulevard Abdelkrim El Khattabi into Daoudiate. Direct City Bus 11 passes Alfa 2000 near Majorelle for 5 MAD straight to Cité Universitaire / Al Wahda 4, while a metered petit taxi takes 6–12 minutes (12–20 MAD day).',
    estimatedDistanceKm: 2.3,
    options: [
      {
        id: 'majorelle-daoudiate-petit-taxi',
        mode: 'petit-taxi',
        label: 'Beige Petit Taxi (Metered)',
        recommended: true,
        tag: 'Best Overall',
        price: {
          currency: 'MAD',
          min: 12,
          max: 20,
          unit: 'per-ride',
          meterExpected: true,
          priceNote:
            'Metered daytime fare is ~12–18 MAD. Walk 5 min west or north away from Jardin Majorelle\'s entrance to avoid tourist flat-quotes; cabs on Avenue Daoudiate run meters reliably.',
          nightSurchargeNote: '+50% legal surcharge after 20:00 (18–30 MAD metered).',
        },
        durationMinutes: { min: 6, max: 12 },
        distanceKm: 2.4,
        comfort: 3,
        availability: 'always',
        info: 'Direct ride northeast past Semlalia onto Avenue Daoudiate.',
        pickupPoint: 'Boulevard Yaacoub El Mansour / Avenue Allal El Fassi or Avenue Daoudiate',
        dropoffPoint: 'Wilaya / Municipal Pool / ENCG / Cité Universitaire or Rue Yves Saint Laurent',
        guideSteps: [
          {
            stepNumber: 1,
            title: 'Give the Exact Daoudiate Landmark or Unit',
            description:
              'Ask for "Daoudiate Wilaya," "Cité Universitaire," or "ENCG, compteur s\'il vous plaît" once clear of Majorelle\'s gate rank.',
            landmarkOrStop: 'Cité Universitaire / Wilaya / ENCG',
          },
        ],
      },
      {
        id: 'majorelle-daoudiate-bus',
        mode: 'city-bus',
        label: 'Marrakech Hafila City Bus (Direct Line 11 from Alfa 2000)',
        tag: 'Cheapest',
        price: {
          currency: 'MAD',
          fixed: 5,
          unit: 'per-person',
          priceNote: '5 MAD cash to driver; Line 11 passes Alfa 2000 (near Majorelle) and runs straight into Daoudiate (Cité Universitaire / Al Wahda 4).',
        },
        durationMinutes: { min: 10, max: 18 },
        distanceKm: 2.6,
        comfort: 2,
        availability: 'daytime-only',
        operatorsOrApps: ['SGTUPM / Marrakech Hafila (formerly Alsa)'],
        pickupPoint: 'Alfa 2000 (6 min walk from Majorelle)',
        dropoffPoint: 'Cité Universitaire / Al Wahda 4 / Lycée Ben Youssef',
      },
      {
        id: 'majorelle-daoudiate-ride-app',
        mode: 'ride-app',
        label: 'Uber / Roby / InDrive',
        tag: 'No Haggling',
        price: {
          currency: 'MAD',
          min: 18,
          max: 32,
          unit: 'per-ride',
          meterExpected: false,
          priceNote: 'Walk 5–10 min west/north of Majorelle\'s entrance before requesting InDrive; smooth pickup in Daoudiate.',
        },
        durationMinutes: { min: 7, max: 13 },
        distanceKm: 2.4,
        comfort: 4,
        availability: 'frequent',
        operatorsOrApps: ['Uber', 'Roby', 'InDrive'],
        pickupPoint: 'Boulevard Yaacoub El Mansour or Daoudiate unit street',
        dropoffPoint: 'Daoudiate Address or Rue Yves Saint Laurent',
      },
      {
        id: 'majorelle-daoudiate-walk',
        mode: 'walk',
        label: 'Walk Northeast via Semlalia',
        price: {
          currency: 'MAD',
          fixed: 0,
          unit: 'per-person',
        },
        durationMinutes: { min: 24, max: 32 },
        distanceKm: 2.2,
        comfort: 3,
        availability: 'always',
        info: 'Flat sidewalk walk northeast across Avenue Abdelkrim El Khattabi into Daoudiate.',
        pickupPoint: 'Jardin Majorelle',
        dropoffPoint: 'Avenue Daoudiate',
      },
    ],
    categoryNotes: {
      stays: 'Budget apartments in Daoudiate sit under 10 minutes by bus or cab from Jardin Majorelle.',
      eats: 'Student cafés, bakeries, and affordable Moroccan grills along Avenue Daoudiate.',
      'things-to-do': 'Passes close to Semlalia campus and local sports facilities.',
      shops: 'Everyday supermarkets in Daoudiate vs. design boutiques on Rue Yves Saint Laurent.',
    },
  },

  // 179. Majorelle <-> Mabrouka
  {
    id: 'marrakech:majorelle->mabrouka',
    cityId: 'marrakech',
    fromNeighborhood: 'Majorelle',
    toNeighborhood: 'Mabrouka',
    bidirectional: true,
    summary:
      'Short ~2.6 km trip northwest from Jardin Majorelle past Semlalia and along Route de Safi to Hay Mabrouka (near Sidi Ghanem and Izdihar). Direct City Bus 15 runs from Ben Tbib / Alfa 2000 right beside Majorelle to Sidi Ghanem for 5 MAD, while a metered petit taxi takes 7–13 minutes (12–20 MAD day).',
    estimatedDistanceKm: 2.6,
    options: [
      {
        id: 'majorelle-mabrouka-petit-taxi',
        mode: 'petit-taxi',
        label: 'Beige Petit Taxi (Metered)',
        recommended: true,
        tag: 'Best Overall',
        price: {
          currency: 'MAD',
          min: 12,
          max: 20,
          unit: 'per-ride',
          meterExpected: true,
          priceNote:
            'Metered daytime fare is ~12–18 MAD. Walk 5 min west of Majorelle\'s entrance before hailing, and ask for "Hay Mabrouka, Route de Safi" near Attijari Sidi Ghanem.',
          nightSurchargeNote: '+50% legal surcharge after 20:00 (18–30 MAD metered).',
        },
        durationMinutes: { min: 7, max: 13 },
        distanceKm: 2.8,
        comfort: 3,
        availability: 'always',
        info: 'Direct ride northwest via Avenue Abdelkrim El Khattabi and Route de Safi into Quartier Mabrouka.',
        pickupPoint: 'Boulevard Yaacoub El Mansour / Avenue Allal El Fassi or Route de Safi',
        dropoffPoint: 'Quartier Mabrouka / Route de Safi or Rue Yves Saint Laurent',
        guideSteps: [
          {
            stepNumber: 1,
            title: 'Reference Route de Safi & Attijari Sidi Ghanem',
            description:
              'Say "Hay Mabrouka, Route de Safi, près d\'Attijari Sidi Ghanem, compteur s\'il vous plaît" and guide the final residential turn on Maps.',
            landmarkOrStop: 'Attijari Sidi Ghanem / Route de Safi',
          },
        ],
      },
      {
        id: 'majorelle-mabrouka-bus',
        mode: 'city-bus',
        label: 'Marrakech Hafila City Bus (Direct Line 15 from Ben Tbib / Alfa 2000)',
        tag: 'Cheapest',
        price: {
          currency: 'MAD',
          fixed: 5,
          unit: 'per-person',
          priceNote:
            '5 MAD cash to driver; Line 15 stops directly near Majorelle (Ben Tbib / Alfa 2000) and runs straight up Route de Safi to Sidi Ghanem (~10 min walk into central Mabrouka).',
        },
        durationMinutes: { min: 14, max: 24 },
        distanceKm: 3.0,
        comfort: 2,
        availability: 'daytime-only',
        operatorsOrApps: ['SGTUPM / Marrakech Hafila (formerly Alsa)'],
        pickupPoint: 'Ben Tbib / Alfa 2000 (2–6 min walk from Majorelle)',
        dropoffPoint: 'Attijari Sidi Ghanem / Route de Safi (10 min walk to Mabrouka)',
      },
      {
        id: 'majorelle-mabrouka-ride-app',
        mode: 'ride-app',
        label: 'Uber / Roby / InDrive',
        tag: 'Best Returning',
        price: {
          currency: 'MAD',
          min: 20,
          max: 34,
          unit: 'per-ride',
          meterExpected: false,
          priceNote: 'Convenient exact-pin pickup inside Mabrouka\'s quiet apartment lanes; walk 5–10 min west of Majorelle gate before ordering InDrive.',
        },
        durationMinutes: { min: 8, max: 14 },
        distanceKm: 2.8,
        comfort: 4,
        availability: 'frequent',
        operatorsOrApps: ['Uber', 'Roby', 'InDrive'],
        pickupPoint: 'Boulevard Yaacoub El Mansour or Mabrouka residence gate',
        dropoffPoint: 'Mabrouka Residence Pin or Rue Yves Saint Laurent',
      },
    ],
    categoryNotes: {
      stays: 'Mabrouka apartments sit just 10 minutes northwest of Jardin Majorelle along Route de Safi / Bus 15.',
      eats: 'Neighborhood cafés off Route de Safi vs. brunch cafés on Rue Yves Saint Laurent.',
      'things-to-do': 'Easy cultural combo: morning at Jardin Majorelle followed by Sidi Ghanem artisan/design studios or Palooza Land.',
      shops: '33 Rue Majorelle boutiques pair well with Sidi Ghanem interior showrooms nearby.',
    },
  },

  // 180. Majorelle <-> Massira (1-3)
  {
    id: 'marrakech:majorelle->massira-1-3',
    cityId: 'marrakech',
    fromNeighborhood: 'Majorelle',
    toNeighborhood: 'Massira (1-3)',
    bidirectional: true,
    summary:
      'Crosses ~4.8 km southwest from Jardin Majorelle past Guéliz and the ONCF Train Station into Al Massira 1, 2, and 3. A metered petit taxi takes 11–19 minutes (20–34 MAD day), while direct City Bus 13 runs from nearby Place Semlalia / Faculté des Sciences (or BRT 1 via Grande Poste) for 5 MAD.',
    estimatedDistanceKm: 4.8,
    options: [
      {
        id: 'majorelle-massira-petit-taxi',
        mode: 'petit-taxi',
        label: 'Beige Petit Taxi (Metered)',
        recommended: true,
        tag: 'Best Overall',
        price: {
          currency: 'MAD',
          min: 20,
          max: 34,
          unit: 'per-ride',
          meterExpected: true,
          priceNote:
            'Metered daytime fare is ~20–28 MAD to Massira 1 and ~26–34 MAD to Massira 3. Walk 5 min west of Majorelle\'s gate before hailing, and specify "Massira 1," "Massira 2," or "Massira 3."',
          nightSurchargeNote: '+50% legal surcharge after 20:00 (30–51 MAD metered).',
        },
        durationMinutes: { min: 11, max: 19 },
        distanceKm: 5.1,
        comfort: 3,
        availability: 'always',
        info: 'Drives southwest across Guéliz and Route d\'Essaouira into Massira 1–3.',
        pickupPoint: 'Boulevard Yaacoub El Mansour (west of Majorelle) or Massira 1–3 Boulevards',
        dropoffPoint: 'Banque Populaire Massira 1 / Massira 2 / Terminus Massira 3 or Rue Yves Saint Laurent',
        guideSteps: [
          {
            stepNumber: 1,
            title: 'Walk West of Majorelle & Specify Massira 1, 2, or 3',
            description:
              'For the bustling evening street-food square and night market, ask for "Massira 1, Banque Populaire, compteur s\'il vous plaît."',
            landmarkOrStop: 'Boulevard Yaacoub El Mansour / Banque Populaire Massira 1',
          },
        ],
      },
      {
        id: 'majorelle-massira-bus',
        mode: 'city-bus',
        label: 'Marrakech Hafila City Bus (Line 13 at Semlalia or BRT 1 via Grande Poste)',
        tag: 'Cheapest',
        price: {
          currency: 'MAD',
          fixed: 5,
          unit: 'per-person',
          priceNote:
            '5 MAD cash to driver; walk ~10 min north to Faculté des Sciences Semlalia for direct Line 13 toward Massira, or ride Line 11/12/18 to Grande Poste / Bab Doukkala for BRT 1 (every 6–12 min, 06:00–22:00).',
        },
        durationMinutes: { min: 24, max: 38 },
        distanceKm: 5.4,
        comfort: 3,
        availability: 'daytime-only',
        operatorsOrApps: ['SGTUPM / Marrakech Hafila', 'City Bus Motajadida (BRT 1)'],
        pickupPoint: 'Faculté des Sciences Semlalia (10 min walk) or Alfa 2000',
        dropoffPoint: 'Massira - Marjane / Banque Populaire Massira 1 / Massira 3',
      },
      {
        id: 'majorelle-massira-ride-app',
        mode: 'ride-app',
        label: 'Uber / Roby / InDrive',
        tag: 'Best Evening Return',
        price: {
          currency: 'MAD',
          min: 28,
          max: 48,
          unit: 'per-ride',
          meterExpected: false,
          priceNote:
            'Walk 5–10 min west of Majorelle\'s gate before requesting InDrive; ideal returning from Massira 1\'s crowded night market after 22:00.',
        },
        durationMinutes: { min: 12, max: 20 },
        distanceKm: 5.1,
        comfort: 4,
        availability: 'frequent',
        operatorsOrApps: ['Uber', 'Roby', 'InDrive'],
        pickupPoint: 'Boulevard Yaacoub El Mansour or Massira 1–3 street',
        dropoffPoint: 'Massira 1 Market / Massira 2–3 or Rue Yves Saint Laurent',
      },
    ],
    categoryNotes: {
      stays: 'Local apartments in Massira 1–3 connect to Majorelle in ~15 minutes by cab or Line 13.',
      eats: 'Massira 1 square features lively, inexpensive local street food every evening.',
      'things-to-do': 'Massira 3 leads onward toward Marrakech\'s Al Azzouzia intercity coach station.',
      shops: 'Massira 1 night market and Marjane Route d\'Essaouira contrast with Rue Majorelle designer boutiques.',
    },
  },

  // 181. Majorelle <-> Hay Hassani
  {
    id: 'marrakech:majorelle->hay-hassani',
    cityId: 'marrakech',
    fromNeighborhood: 'Majorelle',
    toNeighborhood: 'Hay Hassani',
    bidirectional: true,
    summary:
      'Travels ~3.8 km southwest from Jardin Majorelle across Guéliz and Route d\'Essaouira to Marrakech\'s western Hay Hassani neighborhood. A metered petit taxi takes 9–16 minutes (18–28 MAD day), while Uber/InDrive run 25–40 MAD.',
    estimatedDistanceKm: 3.8,
    options: [
      {
        id: 'majorelle-hayhassani-petit-taxi',
        mode: 'petit-taxi',
        label: 'Beige Petit Taxi (Metered)',
        recommended: true,
        tag: 'Best Overall',
        price: {
          currency: 'MAD',
          min: 18,
          max: 28,
          unit: 'per-ride',
          meterExpected: true,
          priceNote:
            'Metered daytime fare is ~18–26 MAD. Walk 5 min west of Majorelle\'s gate before hailing, and ask for "Hay Hassani, Complexe Culturel" or "Pharmacie Hay Hassani, compteur s\'il vous plaît."',
          nightSurchargeNote: '+50% legal surcharge after 20:00 (27–42 MAD metered).',
        },
        durationMinutes: { min: 9, max: 16 },
        distanceKm: 4.0,
        comfort: 3,
        availability: 'always',
        info: 'Direct ride southwest across Guéliz and Avenue d\'Essaouira into Hay Hassani.',
        pickupPoint: 'Boulevard Yaacoub El Mansour (west of Majorelle) or Pharmacie Hay Hassani',
        dropoffPoint: 'Complexe Culturel / Pharmacie Hay Hassani or Rue Yves Saint Laurent',
        guideSteps: [
          {
            stepNumber: 1,
            title: 'Walk West of Majorelle Gate & Name Hay Hassani Landmark',
            description:
              'State "Hay Hassani, Complexe Culturel" or "Pharmacie Hay Hassani, compteur s\'il vous plaît" so the driver heads toward the Massira 1 border.',
            landmarkOrStop: 'Boulevard Yaacoub El Mansour / Complexe Culturel Hay Hassani',
          },
        ],
      },
      {
        id: 'majorelle-hayhassani-ride-app',
        mode: 'ride-app',
        label: 'Uber / Roby / InDrive',
        tag: 'No Haggling',
        price: {
          currency: 'MAD',
          min: 25,
          max: 40,
          unit: 'per-ride',
          meterExpected: false,
          priceNote: 'Walk 5–10 min west of Majorelle\'s gate before ordering InDrive; smooth pickups along Hay Hassani streets.',
        },
        durationMinutes: { min: 10, max: 17 },
        distanceKm: 4.0,
        comfort: 4,
        availability: 'frequent',
        operatorsOrApps: ['Uber', 'Roby', 'InDrive'],
        pickupPoint: 'Boulevard Yaacoub El Mansour or Hay Hassani pin',
        dropoffPoint: 'Hay Hassani Address or Rue Yves Saint Laurent',
      },
      {
        id: 'majorelle-hayhassani-bus',
        mode: 'city-bus',
        label: 'Marrakech Hafila City Bus (From Grande Poste / Place Abdelmoumen)',
        tag: 'Cheapest',
        price: {
          currency: 'MAD',
          fixed: 5,
          unit: 'per-person',
          priceNote:
            '5 MAD cash to driver from Place Abdelmoumen / Grande Poste (10–14 min walk south) on Lines 6, 22, 27, 43, or 66 straight to Pharmacie Hay Hassani / Complexe Culturel (confirm destination with driver).',
        },
        durationMinutes: { min: 22, max: 35 },
        distanceKm: 4.4,
        comfort: 2,
        availability: 'daytime-only',
        operatorsOrApps: ['SGTUPM / Marrakech Hafila (formerly Alsa)'],
        pickupPoint: 'Place Abdelmoumen / Grande Poste (10–14 min walk south)',
        dropoffPoint: 'Pharmacie Hay Hassani / Complexe Culturel',
      },
    ],
    categoryNotes: {
      stays: 'Residential Hay Hassani apartments sit ~12 minutes southwest of Jardin Majorelle.',
      eats: 'Everyday bakeries and cafés in Hay Hassani vs. Rue Yves Saint Laurent cafés.',
      'things-to-do': 'Residential district around Hay Hassani Cultural Complex rather than tourist sights.',
      shops: 'Local produce markets in Hay Hassani vs. 33 Rue Majorelle boutiques.',
    },
  },
];

// C) Include if researching City-to-City Routes
export const RESEARCHED_CITY_TO_CITY_ROUTES: CityToCityRoute[] = [];
```restore