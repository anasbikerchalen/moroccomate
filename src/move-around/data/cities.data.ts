import type { CityTransportProfile } from "../schema";

/**
 * CITY TRANSPORT PROFILES
 * ---------------------------------------------------------------------------
 * Researched local taxi, ride-app, bus, and hub guidance per Moroccan city.
 */
export const CITY_TRANSPORT_PROFILES: Record<string, CityTransportProfile> = {
  "marrakech": {
    "cityId": "marrakech",
    "cityName": "Marrakech",
    "petitTaxi": {
      "colorName": "Beige / Ochre-Cream",
      "colorHex": "#E5D3B3",
      "hasMeter": true,
      "meterStartMad": 2.5,
      "minFareDayMad": 7,
      "minFareNightMad": 10.5,
      "nightSurchargePercent": 50,
      "maxPassengers": 3,
      "notes": "Officially metered within city limits (min 7 MAD day, ~10.50 MAD night from 20:00 to 06:00). On the ground, taxis parked near Jemaa el-Fna, Koutoubia, and Bab Doukkala routinely refuse the meter and quote tourists 30–60 MAD for short hops. Walk 100 m away from tourist ranks and hail a moving taxi saying \"Compteur, afak\" (Meter, please). Shared rides with locals heading the same direction are normal unless you negotiate a private flat fare."
    },
    "rideApps": {
      "available": true,
      "apps": [
        "inDrive",
        "Uber",
        "Roby",
        "Careem"
      ],
      "statusNote": "inDrive is the most widely used app (passenger proposes a cash fare, typically 15–30 MAD for short Medina-edge rides), though drivers operate without commercial taxi licences and face hostility from official taxi ranks near Koutoubia and Jemaa el-Fna—always set pickup 1–2 blocks off main ranks. Uber relaunched in Marrakech in late Nov 2025 using licensed transport operators (upfront pricing, higher fares). Roby (roby.taxi) dispatches licensed beige taxis at official metered rates plus a ~15 MAD service fee. Careem coverage in Marrakech is patchy compared to Casablanca/Rabat—check live availability in-app."
    },
    "publicTransit": {
      "hasTram": false,
      "hasCityBus": true,
      "ticketPriceMad": 5,
      "notes": "No tramway. City buses transitioned from ALSA to Marrakech Hafila (operated by Supratours/ONCF) in Dec 2025. Standard urban routes cost 4–5 MAD paid in cash/coins on board; Airport Shuttle Line 19 costs 30 MAD and should not be used for short intra-city hops. Stops are not announced aloud—ask the driver or check live GPS before alighting."
    },
    "hubs": [
      {
        "id": "arset-el-bilk",
        "name": "Arset El Bilk / Place Foucauld (Koutoubia Bus & Taxi Hub)",
        "type": "grand-taxi-stand",
        "neighborhood": "Jemaa el-Fna",
        "info": "Main vehicle perimeter right beside Jemaa el-Fna and Koutoubia Mosque. Serves Marrakech Hafila city buses, Line 19 airport bus, calèche stands, and petit taxis."
      },
      {
        "id": "bab-doukkala-hub",
        "name": "Place Bab Doukkala Transit Hub",
        "type": "grand-taxi-stand",
        "neighborhood": "Bab Doukkala",
        "info": "Important western Medina gate with city buses, petit taxis, and suburban grand taxis. Note: intercity coach departures permanently moved out of Bab Doukkala bus station to Al Azzouzia in July 2026."
      },
      {
        "id": "al-azzouzia-bus",
        "name": "Gare Routière d’Al Azzouzia",
        "type": "bus-terminal",
        "neighborhood": "Al Azzouzia",
        "info": "New main Marrakech intercity bus terminal (12 km northwest of the Medina), replacing Bab Doukkala station as of July 2026."
      },
      {
        "id": "marrakech-oncf",
        "name": "Marrakech ONCF Railway Station",
        "type": "train-station",
        "neighborhood": "Gueliz / Hivernage",
        "info": "Main national rail terminal ~3 km northwest of Jemaa el-Fna. CTM and Supratours intercity coach offices sit nearby."
      },
      {
        "id": "rak-airport",
        "name": "Marrakech Menara Airport (RAK)",
        "type": "airport",
        "neighborhood": "Menara",
        "info": "Located ~6 km southwest of the Medina. Fixed official taxi rank rates (70–150 MAD day, +50% night) or 30 MAD Line 19 shuttle bus to Arset El Bilk / Bab Doukkala."
      }
    ],
    "generalGuides": [
      {
        "stepNumber": 1,
        "title": "Identify Vehicle Access vs Pedestrian Alleys",
        "description": "Most of the inner Medina (Mouassine, souks, inner Mellah) is car-free. Taxis and ride-apps drop you at perimeter gates or squares (Koutoubia/Arset El Bilk, Dar El Bacha, Place des Ferblantiers, Bab Agnaou, Bab Doukkala), leaving a 2–10 minute walk to riads and shops."
      },
      {
        "stepNumber": 2,
        "title": "Hail Moving Petit Taxis & Lock the Meter",
        "description": "Bypass parked taxis at Jemaa el-Fna ranks where drivers quote tourist flat rates. Step onto a moving avenue (Avenue Mohammed V, Rue de la Koutoubia, Avenue El Mouahidine), flag an empty beige cab, and confirm \"Compteur, afak\" before closing the door."
      },
      {
        "stepNumber": 3,
        "title": "Carry Small Coins and 20 MAD Notes",
        "description": "City buses (4–5 MAD) and short petit taxi rides (10–25 MAD) are cash-only. Drivers frequently claim they cannot break 100 or 200 MAD bills."
      }
    ],
    "generalAdvices": [
      {
        "id": "mk-advice-meter",
        "type": "scam-alert",
        "title": "Parked Rank Drivers vs Moving Taxis",
        "message": "Drivers waiting at Jemaa el-Fna or Koutoubia frequently claim their meter is broken and ask 40–60 MAD for 1 km rides. Decline politely and flag a passing taxi in traffic, or book via Roby/inDrive."
      },
      {
        "id": "mk-advice-mopeds",
        "type": "safety",
        "title": "Watch for Mopeds in Narrow Medina Lanes",
        "message": "Motorcycles and mopeds weave quickly through pedestrian souks and alleys between Jemaa el-Fna, Mouassine, and Mellah. Keep to the right side (\"Balak!\" means watch out) and keep bags tucked securely in front."
      },
      {
        "id": "mk-advice-faux-guides",
        "type": "scam-alert",
        "title": "\"Closed Road / Closed Monument\" Touts",
        "message": "Around Medina gates and palace approaches, unofficial touts often tell walking tourists that a street, mosque, or palace is closed to steer them into a cousin’s spice shop or tannery. Trust offline GPS maps (Google Maps / Maps.me) and ignore unsolicited reroutes."
      },
      {
        "id": "mk-advice-luggage",
        "type": "luggage",
        "title": "Medina Handcart Porters (Carrossa)",
        "message": "When arriving with rolling suitcases at taxi drop-off gates (Bab Doukkala, Dar El Bacha, Koutoubia, Place des Ferblantiers), wooden handcart porters charge 20–30 MAD depending on distance. Always agree on the price before bags are loaded, or ask your riad to send a staff porter."
      },
      {
        "id": "mk-advice-night",
        "type": "night",
        "title": "Legal +50% Night Tariff After 20:00",
        "message": "Petit taxi meters automatically switch to Tariff 2 (+50% surcharge) between 20:00 and 06:00. This is legal and expected—only un-metered 60–100 MAD night quotes for short Medina hops are inflated."
      }
    ]
  },
  "agadir": {
    "cityId": "agadir",
    "cityName": "Agadir",
    "petitTaxi": {
      "colorName": "Orange",
      "colorHex": "#E67E22",
      "hasMeter": true,
      "meterStartMad": 2.5,
      "minFareDayMad": 7,
      "minFareNightMad": 10.5,
      "nightSurchargePercent": 50,
      "maxPassengers": 3,
      "notes": "Orange petit taxis run strictly inside city limits for up to 3 passengers and are NOT allowed to pick up arrivals at Agadir Al Massira Airport (AGA). Standard metered city hops cost ~15–30 MAD by day (+50% legal night tariff from 20:00 to 06:00). Drivers waiting beside beachfront resorts and Marina Agadir often refuse the meter and quote 3×–4× flat rates—flag a moving taxi away from hotel ranks and say \"Chaal el-countour, afak\" (Turn on the meter, please)."
    },
    "rideApps": {
      "available": true,
      "apps": [
        "inDrive",
        "Roby",
        "Uber"
      ],
      "statusNote": "inDrive is the most widely used ride app in Agadir (passenger proposes a cash bid), though drivers face hostility near official taxi ranks—always walk 1–2 blocks away from beachfront stands before requesting pickup. Roby dispatches official metered orange taxis plus a small service fee. Uber (UberX / UberXL) operates with licensed drivers and upfront card pricing. Careem and Heetch have minimal coverage in Agadir."
    },
    "publicTransit": {
      "hasTram": false,
      "hasCityBus": true,
      "ticketPriceMad": 5,
      "notes": "No tramway, but Agadir operates the dedicated Amalway BHNS Busway (~5 MAD, replaced legacy line L22) linking Le Port, La Marina, Mohammed V, Place Al Amal, Souk El Had, Dakhla, Salam, Al Houda, and Tikiouine. Regular ALSA city buses cost 4.00–5.50 MAD cash (or ~3.60 MAD with a 15 MAD reloadable Ikhlas card) on key corridors including L1, L2, L3, L5, L6, L15, L16, L32/L33, and L97. From AGA Airport, take the AE Aerobus shuttle (50 MAD one-way / 80 MAD round trip) to Vallée des Oiseaux."
    },
    "hubs": [
      {
        "id": "aga-airport",
        "name": "Agadir Al Massira Airport (AGA)",
        "type": "airport",
        "neighborhood": "Al Massira / Temsia",
        "info": "Located ~22–25 km southeast of central Agadir. Orange petit taxis cannot pick up here—use official white/cream grand taxis (~200–220 MAD fixed per car to central Agadir), AE Aerobus (50 MAD one-way to Vallée des Oiseaux), or a pre-booked transfer."
      },
      {
        "id": "agadir-bus-station",
        "name": "Agadir Bus Station (Gare Routière / Al Massira)",
        "type": "bus-terminal",
        "neighborhood": "Al Massira / Salam",
        "info": "Main intercity coach terminal (CTM, Supratours, and regional buses) near Boulevard Hassan I and Al Massira. Served directly by orange petit taxis, ride apps, and the Amalway BHNS Busway."
      },
      {
        "id": "vallee-des-oiseaux-hub",
        "name": "Vallée des Oiseaux (AE Aerobus & ALSA Hub)",
        "type": "grand-taxi-stand",
        "neighborhood": "Secteur Balnéaire / Nouveau Talborjt",
        "info": "Central transit terminus for the AE Aerobus airport shuttle (50 MAD) and major ALSA city bus lines including L2, L3, L5, and L16."
      },
      {
        "id": "souk-el-had-hub",
        "name": "Souk El Had & Salam Transit Corridor",
        "type": "grand-taxi-stand",
        "neighborhood": "Dakhla / Salam",
        "info": "High-frequency Amalway BHNS Busway stop and major taxi junction linking central beachfront resorts with eastern residential quarters and Inezgane."
      }
    ],
    "generalGuides": [
      {
        "stepNumber": 1,
        "title": "Use Official Transfers from AGA Airport",
        "description": "Orange petit taxis are banned from picking up passengers at Agadir Al Massira Airport arrivals. Choose an official fixed-rate white/cream grand taxi (~200–220 MAD per car to central Agadir), the AE Aerobus shuttle (50 MAD to Vallée des Oiseaux), or a pre-booked private car."
      },
      {
        "stepNumber": 2,
        "title": "Flag Moving Orange Taxis & Ask for the Meter",
        "description": "Step away from resort entrances and beachfront stands to wave down a moving orange petit taxi. Confirm the meter is reset before closing the door (\"Le compteur, s'il vous plaît\" or \"Chaal el-countour, afak\")."
      },
      {
        "stepNumber": 3,
        "title": "Ride Amalway BHNS & ALSA Buses for 4–5.50 MAD",
        "description": "The dedicated Amalway BHNS Busway glides past traffic between La Marina, Mohammed V, Souk El Had, Dakhla, Salam, Al Houda, and Tikiouine for ~5 MAD. Keep small coins handy for buses and short taxi hops."
      }
    ],
    "generalAdvices": [
      {
        "id": "ag-advice-airport",
        "type": "scam-alert",
        "title": "Confirm Airport Grand Taxi Covers the Whole Car",
        "message": "Official white/cream grand taxis from AGA Airport cost ~200–220 MAD per vehicle to central Agadir (higher for Anza or far suburbs). Always confirm the quoted price is for the entire car, not per person, before loading bags."
      },
      {
        "id": "ag-advice-meter",
        "type": "scam-alert",
        "title": "Beachfront & Marina Meter Refusals",
        "message": "Parked orange taxis outside Marina Agadir, Secteur Balnéaire hotels, and Founty resorts often quote 60–100 MAD flat fares for 2–4 km rides. Walk onto a moving boulevard or book Roby/inDrive/Uber instead."
      },
      {
        "id": "ag-advice-outer-night",
        "type": "night",
        "title": "Evening Return Planning from Outer Districts",
        "message": "Late after 20:00, orange petit taxis are sparser around Anza Plage, Tikiouine, Al Wifaq, Tilila, and Al Houda. Use inDrive, Roby, or Uber, or catch the Amalway BHNS corridor while running."
      },
      {
        "id": "ag-advice-bhns",
        "type": "tip",
        "title": "Amalway BHNS Replaced Legacy Bus L22",
        "message": "Old travel blogs still mention ALSA L22 for the coastal-to-Tikiouine corridor. Use the modern dedicated Amalway BHNS Busway (~5 MAD) from Le Port and La Marina through Souk El Had to Tikiouine."
      },
      {
        "id": "ag-advice-night-tariff",
        "type": "night",
        "title": "Legal +50% Night Tariff After 20:00",
        "message": "Between 20:00 and 06:00, metered orange petit taxis legally add 50% (Tariff 2). Carry 10 and 20 MAD notes—drivers often lack change for 200 MAD bills."
      }
    ]
  }
};
