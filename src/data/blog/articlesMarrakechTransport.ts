import type { BlogArticle } from './types';

export const ARTICLES_MARRAKECH_TRANSPORT: BlogArticle[] = [
  {
    slug: 'marrakech-airport-to-city-center',
    issueNumber: '12',
    desk: 'transport',
    cityId: 'marrakech',
    publishedAt: '2026-12-09',
    readTimeMinutes: 6,
    heroImageKey: 'marrakech-airport-transport',
    featured: true,
    linkedPlaces: [
      { kind: 'things', city: 'marrakech', slug: 'jemaa-el-fnaa' },
      { kind: 'things', city: 'marrakech', slug: 'koutoubia-mosque' },
    ],
    translations: {
      en: {
        title: 'How to Get From Marrakech Airport to the City Center (Bus 19, Taxis & Transfers)',
        deck: 'Travelling from Marrakech Airport (RAK) to the Medina or Guéliz? Compare Bus Line 19 (30 MAD), official Kech.Cab taxi rates, and private riad transfers.',
        seoTitle: 'Marrakech Airport to City Center: Bus 19, Taxi & Transfers',
        seoDescription:
          'Travelling from Marrakech Airport (RAK) to the city center or Medina? Compare Bus Line 19 (30 MAD), official airport taxi prices, and riad transfers.',
        seoKeywords: [
          'marrakech airport to city center',
          'bus from marrakech airport to medina',
          'marrakech airport taxi price',
        ],
        authorName: 'Moroccan Mate',
        authorRole: 'Transport Desk · Marrakech',
        kickerCityLabel: 'Marrakech',
        heroCaption:
          'Main avenue connecting Marrakech Menara Airport (RAK) with Guéliz, Hivernage, and the Medina gates.',
        blocks: [
          {
            type: 'paragraph',
            segments: [
              {
                type: 'text',
                text: 'Landing at Marrakech Menara Airport (RAK) puts you surprisingly close to the heart of the Red City—just ',
              },
              { type: 'strong', text: '6 to 8 kilometers (about 15–25 minutes by car)' },
              {
                type: 'text',
                text: ' from both the historic Medina and the modern district of Guéliz.',
              },
            ],
          },
          {
            type: 'paragraph',
            segments: [
              {
                type: 'text',
                text: 'Yet those final few kilometers are where most arrival headaches happen. Between confusing taxi quotes, changed bus operators, and car-free Medina alleys that no vehicle can enter, knowing your exact options before you walk out of Arrivals saves both money and stress.',
              },
            ],
          },
          {
            type: 'paragraph',
            segments: [
              {
                type: 'text',
                text: 'Below is a straightforward breakdown of how to get from ',
              },
              { type: 'strong', text: 'Marrakech Airport to the city center' },
              {
                type: 'text',
                text: ' using Bus Line 19, an official airport taxi, or a pre-booked private transfer.',
              },
            ],
          },
          {
            type: 'jump-nav',
            title: 'Quick Navigation',
            items: [
              { label: 'Quick Comparison', targetId: 'quick-comparison' },
              { label: 'Bus Line 19 (30 MAD)', targetId: 'bus-line-19' },
              { label: 'Airport Taxi Prices', targetId: 'airport-taxi-prices' },
              { label: 'Private Transfers & Riads', targetId: 'private-transfers' },
              { label: 'Decision Guide', targetId: 'decision-guide' },
              { label: 'RAK Arrival Tips', targetId: 'arrival-tips' },
            ],
          },
          {
            type: 'heading',
            id: 'quick-comparison',
            index: '01',
            text: 'Quick Comparison: Marrakech Airport to City Center',
          },
          {
            type: 'comparison-table',
            columns: [
              'Transport Option',
              'Typical Cost (MAD / EUR)',
              'Travel Time',
              'Best For',
              'Drops Off at Medina Riads?',
            ],
            rows: [
              {
                cells: [
                  { label: 'Bus Line 19', targetId: 'bus-line-19' },
                  '30 MAD (~€3) one-way / 50 MAD (~€5) return',
                  '25–45 mins',
                  'Solo travelers & couples with light bags arriving by day',
                  'No (stops at Jemaa el-Fna / Koutoubia edge)',
                ],
              },
              {
                cells: [
                  { label: 'Official Airport Taxi', targetId: 'airport-taxi-prices' },
                  '100–160 MAD (~€9–€15) day / 150–240 MAD night',
                  '15–25 mins',
                  'Daytime arrivals staying in Guéliz, Hivernage, or near a main gate',
                  'Nearest accessible Medina gate only',
                ],
              },
              {
                cells: [
                  { label: 'Private Transfer', targetId: 'private-transfers' },
                  '160–220 MAD (~€15–€20) fixed per car',
                  '15–25 mins',
                  'Families, late-night landings, heavy luggage, & hidden riads',
                  'Nearest gate + driver coordinates riad escort',
                ],
              },
            ],
          },
          {
            type: 'heading',
            id: 'bus-line-19',
            index: '02',
            text: 'Bus From Marrakech Airport to the Medina (Line 19)',
          },
          {
            type: 'paragraph',
            segments: [
              {
                type: 'text',
                text: 'If you are traveling light and landing during the day, ',
              },
              { type: 'strong', text: 'Bus Line 19' },
              {
                type: 'text',
                text: ' is by far the cheapest and most transparent way to travel from Marrakech Airport to the Medina or Guéliz.',
              },
            ],
          },
          {
            type: 'bullet-list',
            items: [
              {
                lead: 'Ticket Price',
                segments: [
                  { type: 'strong', text: '30 MAD (~€3)' },
                  { type: 'text', text: ' per person one-way, or ' },
                  { type: 'strong', text: '50 MAD (~€5)' },
                  {
                    type: 'text',
                    text: ' for a return ticket (keep your paper ticket—the return leg is typically valid for up to 14 days).',
                  },
                ],
              },
              {
                lead: 'How to Pay',
                segments: [
                  {
                    type: 'text',
                    text: 'Cash in Moroccan Dirhams (MAD) directly to the driver when boarding. Try to carry small bills or coins rather than a 200 MAD note.',
                  },
                ],
              },
              {
                lead: 'Frequency & Hours',
                segments: [
                  { type: 'text', text: 'Buses run roughly every ' },
                  { type: 'strong', text: '20 to 30 minutes' },
                  { type: 'text', text: '. Service starts around ' },
                  { type: 'strong', text: '6:00 AM' },
                  { type: 'text', text: ' and winds down in the evening around ' },
                  { type: 'strong', text: '9:30 PM' },
                  {
                    type: 'text',
                    text: ' (though some departures run later, evening schedules are inconsistent—treat Line 19 as a daytime option).',
                  },
                ],
              },
            ],
          },
          {
            type: 'figure',
            imageKey: 'marrakech-bus-19',
            figNumber: '01',
            caption:
              'Bus Line 19 links Marrakech Menara Airport directly with Hivernage, Guéliz, Bab Doukkala, and the Koutoubia edge of the Medina.',
          },
          {
            type: 'field-ledger',
            title: 'Important Local Update: ALSA to Supratours Transition',
            tone: 'caution',
            rows: [
              {
                label: 'Operator Change (Dec 2025)',
                value: 'ALSA → Supratours (ONCF)',
                detail:
                  'After more than two decades under ALSA, Marrakech’s urban bus network transitioned to Supratours (the coach subsidiary of Morocco’s national railway, ONCF) in December 2025.',
              },
              {
                label: 'What to Look For at RAK',
                value: 'Still Bus Line 19',
                detail:
                  'You may still see older ALSA signs at the airport or outdated references on map apps, but the shuttle route is still Line 19.',
              },
            ],
          },
          {
            type: 'subheading',
            id: 'where-to-catch-bus-19',
            text: 'Where to Catch Bus 19 at RAK',
          },
          {
            type: 'paragraph',
            segments: [
              {
                type: 'text',
                text: 'Do not stop at the terminal doors—and politely ignore anyone outside telling you “the bus isn’t running today.” Walk straight out of the Arrivals hall, cross the main forecourt and open parking lot past the taxi rank (roughly an 80-meter walk), and look for the marked ',
              },
              { type: 'strong', text: 'Line 19 bus shelter' },
              { type: 'text', text: '.' },
            ],
          },
          {
            type: 'subheading',
            id: 'key-bus-19-stops',
            text: 'Key Bus 19 Stops',
          },
          {
            type: 'bullet-list',
            ordered: true,
            items: [
              {
                lead: 'Hivernage (Avenue Menara)',
                segments: [{ type: 'text', text: 'Best for large resort hotels.' }],
              },
              {
                lead: 'Gare de Marrakech',
                segments: [
                  {
                    type: 'text',
                    text: 'The main ONCF train station (ideal if you are heading straight to Casablanca, Rabat, or Fes).',
                  },
                ],
              },
              {
                lead: 'Guéliz (Place 16 Novembre)',
                segments: [{ type: 'text', text: 'The heart of the modern city center.' }],
              },
              {
                lead: 'Bab Doukkala',
                segments: [{ type: 'text', text: 'Northern Medina gate and central bus hub.' }],
              },
              {
                lead: 'Koutoubia / Place Jemaa el-Fna',
                segments: [
                  { type: 'text', text: 'The main drop-off for the Medina beside ' },
                  {
                    type: 'place',
                    label: 'Koutoubia Mosque',
                    ref: { kind: 'things', city: 'marrakech', slug: 'koutoubia-mosque' },
                  },
                  { type: 'text', text: ' and ' },
                  {
                    type: 'place',
                    label: 'Jemaa el-Fnaa',
                    ref: { kind: 'things', city: 'marrakech', slug: 'jemaa-el-fnaa' },
                  },
                  { type: 'text', text: '.' },
                ],
              },
            ],
          },
          {
            type: 'paragraph',
            segments: [
              { type: 'strong', text: 'When to skip the bus: ' },
              {
                type: 'text',
                text: 'If you land after dark, have bulky suitcases, are traveling in a group of three or more (where a 150 MAD taxi splits to 50 MAD per person), or are staying deep inside the Medina maze.',
              },
            ],
          },
          {
            type: 'heading',
            id: 'airport-taxi-prices',
            index: '03',
            text: 'Marrakech Airport Taxi Price: Official Rates vs. Haggling',
          },
          {
            type: 'paragraph',
            segments: [
              {
                type: 'text',
                text: 'Understanding the ',
              },
              { type: 'strong', text: 'Marrakech airport taxi price' },
              {
                type: 'text',
                text: ' before you land is the easiest way to avoid the notorious arrival-curb negotiation. Marrakech has two types of taxis, plus a regulated airport booking desk designed to stop overcharging.',
              },
            ],
          },
          {
            type: 'subheading',
            id: 'petit-vs-grand-taxis',
            text: 'Petit Taxis vs. Grand Taxis',
          },
          {
            type: 'bullet-list',
            items: [
              {
                lead: 'Petit Taxis (Beige sedans)',
                segments: [
                  { type: 'text', text: 'Legally limited to ' },
                  { type: 'strong', text: '3 passengers maximum' },
                  { type: 'text', text: '. They have small trunks and are meant for city rides.' },
                ],
              },
              {
                lead: 'Grand Taxis (Larger sedans/vans)',
                segments: [
                  { type: 'text', text: 'Carry up to ' },
                  { type: 'strong', text: '6 passengers' },
                  { type: 'text', text: ' and handle bigger luggage loads.' },
                ],
              },
            ],
          },
          {
            type: 'figure',
            imageKey: 'marrakech-airport-taxi',
            figNumber: '02',
            caption:
              'Beige Marrakech petit taxis carry up to 3 passengers; always start at the official Kech.Cab desk inside Arrivals.',
          },
          {
            type: 'subheading',
            id: 'official-taxi-desk',
            text: 'Official Airport Taxi Desk (Kech.Cab)',
          },
          {
            type: 'paragraph',
            segments: [
              {
                type: 'text',
                text: 'To curb price disputes, Marrakech Menara Airport operates an official prepaid taxi counter (',
              },
              { type: 'strong', text: 'Kech.Cab' },
              {
                type: 'text',
                text: ') at the Arrivals exit. You state your destination zone, pay the fixed zonal tariff at the desk (or get an official fare ticket), and hand the receipt to the assigned driver outside.',
              },
            ],
          },
          {
            type: 'field-ledger',
            title: 'Official Kech.Cab Airport Taxi Tariffs (Central Zones)',
            tone: 'neutral',
            rows: [
              {
                label: 'Daytime Rate (06:00 – 20:00)',
                value: '100 – 160 MAD (~€9–€15)',
                detail:
                  'Medina gates, Jemaa el-Fna, Guéliz, and Hivernage depending on exact zone and vehicle type.',
              },
              {
                label: 'Nighttime Rate (20:00 – 06:00)',
                value: '150 – 240 MAD (~€14–€22)',
                detail:
                  'Includes Morocco’s regulated +50% night surcharge after 8:00 PM—this is a legal tariff, not a scam.',
              },
            ],
          },
          {
            type: 'subheading',
            id: 'haggling-trap',
            text: 'The Haggling Trap (Unbooked Curb Taxis)',
          },
          {
            type: 'paragraph',
            segments: [
              {
                type: 'text',
                text: 'If you bypass the official counter and approach drivers directly outside, meters are almost never switched on. Opening quotes for tourists frequently start at ',
              },
              { type: 'strong', text: '250 to 300+ MAD' },
              {
                type: 'text',
                text: ', and some drivers will ask for extra “parking” or “luggage” fees upon arrival.',
              },
            ],
          },
          {
            type: 'bullet-list',
            ordered: true,
            items: [
              {
                lead: 'Use the Desk First',
                segments: [
                  { type: 'text', text: 'Always use the official Kech.Cab ticket counter first.' },
                ],
              },
              {
                lead: 'Lock the Total Price',
                segments: [
                  {
                    type: 'text',
                    text: 'If negotiating directly, ',
                  },
                  {
                    type: 'strong',
                    text: 'agree on the total price per vehicle (not per person) in MAD',
                  },
                  { type: 'text', text: ' before your bags go in the trunk.' },
                ],
              },
              {
                lead: 'Ride-Hailing Apps',
                segments: [
                  {
                    type: 'text',
                    text: 'Know that ride-hailing apps like InDrive and Uber operate in Marrakech, but airport pickups are heavily restricted near the terminal taxi rank—don’t rely on them right outside Arrivals.',
                  },
                ],
              },
            ],
          },
          {
            type: 'heading',
            id: 'private-transfers',
            index: '04',
            text: 'Pre-Booked Private Transfers (Best for Medina Riads)',
          },
          {
            type: 'paragraph',
            segments: [
              {
                type: 'text',
                text: 'For roughly the same cost as a nighttime taxi—usually ',
              },
              { type: 'strong', text: '160 to 220 MAD (€15–€20) per sedan' },
              {
                type: 'text',
                text: ', or €30–€45 for larger minivans—you can pre-book a private airport transfer.',
              },
            ],
          },
          {
            type: 'paragraph',
            segments: [
              {
                type: 'text',
                text: 'Unlike airport taxis, most licensed private transfers charge a ',
              },
              { type: 'strong', text: 'single fixed rate day or night' },
              {
                type: 'text',
                text: ', track your flight in case of delays, and include a driver waiting inside Arrivals holding a name sign.',
              },
            ],
          },
          {
            type: 'subheading',
            id: 'car-free-medina-riads',
            text: 'Why This Matters If You Are Staying in a Medina Riad',
          },
          {
            type: 'pullquote',
            quote:
              'No cars, taxis, or buses can drive into the Medina. Every vehicle must stop at the nearest perimeter gate or parking square.',
            attribution: 'Medina Arrival Logistics · Marrakech',
          },
          {
            type: 'paragraph',
            segments: [
              {
                type: 'text',
                text: 'Marrakech’s Old Town is a dense, pedestrian-only labyrinth of narrow alleys, scooters, and donkey carts. Whether you take a bus, a taxi, or a private car, ',
              },
              {
                type: 'strong',
                text: 'you will be dropped off at the nearest accessible Medina gate (Bab) or main square',
              },
              {
                type: 'text',
                text: '—such as Bab Laksour, Bab Doukkala, Riad Laarous, or Jemaa el-Fna—and must walk the remaining 3 to 15 minutes to your riad.',
              },
            ],
          },
          {
            type: 'bullet-list',
            items: [
              {
                lead: 'With a regular taxi',
                segments: [
                  {
                    type: 'text',
                    text: 'Drivers often drop you at the easiest main road rather than the closest alley, leaving you to navigate offline maps in the dark with rolling suitcases (and attracting unsolicited “guides” who demand tips to walk you to your door).',
                  },
                ],
              },
              {
                lead: 'With a pre-booked transfer (or riad-arranged driver)',
                segments: [
                  {
                    type: 'text',
                    text: 'Give the driver your riad’s name and phone number. Local transfer drivers routinely call or WhatsApp your riad 10 minutes before arrival so a ',
                  },
                  {
                    type: 'strong',
                    text: 'riad staff member or luggage porter meets you directly at the drop-off gate',
                  },
                  { type: 'text', text: ' and escorts you safely to the front door.' },
                ],
              },
            ],
          },
          {
            type: 'heading',
            id: 'decision-guide',
            index: '05',
            text: 'Quick Decision Guide: Which Should You Choose?',
          },
          {
            type: 'bullet-list',
            items: [
              {
                lead: 'Take Bus Line 19 (30 MAD) if',
                segments: [
                  {
                    type: 'text',
                    text: 'You are traveling solo or as a couple with backpacks, landing between 7:00 AM and 8:30 PM, and staying in Guéliz or within a 5-minute walk of Jemaa el-Fna.',
                  },
                ],
              },
              {
                lead: 'Take an Official Airport Taxi (100–160 MAD day) if',
                segments: [
                  {
                    type: 'text',
                    text: 'You land during the day, there are 2–3 of you with standard suitcases, and you are staying at a modern hotel in Guéliz or Hivernage where a car can pull straight up to the lobby.',
                  },
                ],
              },
              {
                lead: 'Book a Private Transfer (€15–€20) if',
                segments: [
                  {
                    type: 'text',
                    text: 'You land after 8:00 PM (when taxi night rates match transfer prices anyway), you are a family of 4+ needing one vehicle, or it is your first time navigating to a riad tucked inside the Medina.',
                  },
                ],
              },
            ],
          },
          {
            type: 'heading',
            id: 'arrival-tips',
            index: '06',
            text: 'Essential Arrival Tips at Marrakech Airport (RAK)',
          },
          {
            type: 'bullet-list',
            items: [
              {
                lead: 'Withdraw Dirhams Before Leaving the Terminal',
                segments: [
                  {
                    type: 'text',
                    text: 'You’ll need cash in MAD for Bus 19, official taxis, and small tips. ATMs are available in the Arrivals hall after passport control and baggage claim.',
                  },
                ],
              },
              {
                lead: 'Grab a Local SIM or Activate Your eSIM',
                segments: [
                  {
                    type: 'text',
                    text: 'Having mobile data immediately makes WhatsApp coordination with your riad or transfer driver effortless. Morocco Telecom, Orange, and Inwi kiosks are right inside Arrivals.',
                  },
                ],
              },
              {
                lead: 'Write Down Your Nearest Medina Gate',
                segments: [
                  {
                    type: 'text',
                    text: 'Before boarding your flight, ask your riad which gate (Bab) or landmark is closest to their door, and save their WhatsApp number. Still choosing a stay? Browse verified Medina riads and hotels in our ',
                  },
                  {
                    type: 'finder',
                    label: 'Marrakech Stays Finder',
                    city: 'marrakech',
                    category: 'sleep',
                  },
                  { type: 'text', text: '.' },
                ],
              },
            ],
          },
        ],
        faqs: [
          {
            question: 'How much is a taxi from Marrakech airport to the Medina?',
            answer:
              'At the official airport taxi desk (Kech.Cab), expect to pay 100 to 160 MAD during the day and 150 to 240 MAD at night (after 8:00 PM). Unbooked drivers outside the terminal often ask for 250–300+ MAD initially, so use the official desk or agree on the fare before getting in.',
          },
          {
            question: 'Does Bus 19 go straight to the Medina?',
            answer:
              'Bus 19 drops off right on the edge of the Medina next to Koutoubia Mosque and Place Jemaa el-Fna (as well as Bab Doukkala on the northern edge). Because the Medina is car-free, you will walk the rest of the way from the bus stop to your riad.',
          },
          {
            question: 'Does the Marrakech airport bus run at night?',
            answer:
              'Bus 19 typically runs from around 6:00 AM until 9:30 PM (occasionally later depending on the season, though evening departures are infrequent). If your flight lands after 9:00 PM, plan on taking a taxi or pre-booked transfer.',
          },
          {
            question: 'Can a taxi or transfer drop me right at my riad door?',
            answer:
              'Only if your riad sits directly on a drivable perimeter road. Most riads sit inside pedestrian-only alleyways, meaning all vehicles must stop at the nearest gate or parking square. Ask your riad to send someone to meet your driver at the drop-off point.',
          },
          {
            question: 'Can I pay for the bus or airport taxi by credit card?',
            answer:
              'Bus 19 requires cash in Moroccan Dirhams (MAD). Street and rank taxis are also overwhelmingly cash-only. If you prefer to pay by card, pre-book a private transfer online in advance.',
          },
        ],
      },
      fr: {
        title: 'Rejoindre le centre de Marrakech depuis l’aéroport (Bus 19, taxis & transferts)',
        deck: 'Atterrissage à Marrakech-Ménara (RAK) ? Comparez le Bus 19 (30 MAD), les tarifs officiels des taxis Kech.Cab et les transferts privés vers votre riad.',
        seoTitle: 'Aéroport Marrakech au centre : Bus 19, taxi & transferts',
        seoDescription:
          'De l’aéroport de Marrakech (RAK) à la médina ou Guéliz : comparez le Bus 19 (30 MAD), les tarifs officiels des taxis et les transferts privés.',
        seoKeywords: [
          'aéroport marrakech centre ville',
          'bus 19 aéroport marrakech médina',
          'prix taxi aéroport marrakech',
        ],
        authorName: 'Moroccan Mate',
        authorRole: 'Rubrique Transport · Marrakech',
        kickerCityLabel: 'Marrakech',
        heroCaption:
          'Grande avenue reliant l’aéroport Marrakech-Ménara (RAK) à Guéliz, l’Hivernage et les portes de la médina.',
        blocks: [
          {
            type: 'paragraph',
            segments: [
              {
                type: 'text',
                text: 'L’aéroport Marrakech-Ménara (RAK) se trouve à seulement ',
              },
              { type: 'strong', text: '6 à 8 kilomètres (environ 15 à 25 minutes en voiture)' },
              {
                type: 'text',
                text: ' de la médina historique comme du quartier moderne de Guéliz.',
              },
            ],
          },
          {
            type: 'paragraph',
            segments: [
              {
                type: 'text',
                text: 'Pourtant, ces derniers kilomètres concentrent l’essentiel des imprévus : tarifs de taxi flous, changement d’opérateur de bus et ruelles piétonnes de la médina inaccessibles aux voitures. Connaître vos options avant de sortir du terminal évite stress et surcoûts.',
              },
            ],
          },
          {
            type: 'jump-nav',
            title: 'Accès rapide',
            items: [
              { label: 'Tableau comparatif', targetId: 'quick-comparison' },
              { label: 'Bus ligne 19 (30 MAD)', targetId: 'bus-line-19' },
              { label: 'Tarifs officiels taxi', targetId: 'airport-taxi-prices' },
              { label: 'Transferts & riads', targetId: 'private-transfers' },
              { label: 'Guide de choix', targetId: 'decision-guide' },
              { label: 'Conseils à l’arrivée', targetId: 'arrival-tips' },
            ],
          },
          {
            type: 'heading',
            id: 'quick-comparison',
            index: '01',
            text: 'Comparatif rapide : aéroport de Marrakech vers le centre',
          },
          {
            type: 'comparison-table',
            columns: [
              'Option de transport',
              'Tarif habituel (MAD / EUR)',
              'Temps de trajet',
              'Idéal pour',
              'Dépose devant les riads ?',
            ],
            rows: [
              {
                cells: [
                  { label: 'Bus ligne 19', targetId: 'bus-line-19' },
                  '30 MAD (~3 €) aller / 50 MAD (~5 €) A/R',
                  '25–45 min',
                  'Voyageurs solo ou couples légers en journée',
                  'Non (arrêt Koutoubia / Jemaa el-Fna)',
                ],
              },
              {
                cells: [
                  { label: 'Taxi officiel Kech.Cab', targetId: 'airport-taxi-prices' },
                  '100–160 MAD jour / 150–240 MAD nuit',
                  '15–25 min',
                  'Arrivées de jour vers Guéliz, Hivernage ou porte principale',
                  'Porte carrossable la plus proche',
                ],
              },
              {
                cells: [
                  { label: 'Transfert privé', targetId: 'private-transfers' },
                  '160–220 MAD (~15–20 €) fixe par voiture',
                  '15–25 min',
                  'Familles, vols de nuit, bagages et riads en médina',
                  'Porte la plus proche + accueil coordonné avec le riad',
                ],
              },
            ],
          },
          {
            type: 'heading',
            id: 'bus-line-19',
            index: '02',
            text: 'Le bus de l’aéroport de Marrakech vers la médina (Ligne 19)',
          },
          {
            type: 'paragraph',
            segments: [
              {
                type: 'text',
                text: 'Si vous voyagez léger en journée, la ',
              },
              { type: 'strong', text: 'ligne de bus 19' },
              {
                type: 'text',
                text: ' est l’option la plus économique et la plus transparente pour rejoindre la médina ou Guéliz.',
              },
            ],
          },
          {
            type: 'bullet-list',
            items: [
              {
                lead: 'Prix du billet',
                segments: [
                  { type: 'strong', text: '30 MAD (~3 €)' },
                  { type: 'text', text: ' l’aller simple, ou ' },
                  { type: 'strong', text: '50 MAD (~5 €)' },
                  {
                    type: 'text',
                    text: ' l’aller-retour (conservez votre ticket papier, le retour reste valable jusqu’à 14 jours).',
                  },
                ],
              },
              {
                lead: 'Paiement',
                segments: [
                  {
                    type: 'text',
                    text: 'En espèces en dirhams (MAD) directement auprès du chauffeur. Prévoyez de la monnaie ou des petites coupures.',
                  },
                ],
              },
              {
                lead: 'Fréquence & horaires',
                segments: [
                  {
                    type: 'text',
                    text: 'Un départ toutes les 20 à 30 minutes environ, de 6h00 à 21h30 (considérez la ligne 19 comme un service de jour).',
                  },
                ],
              },
            ],
          },
          {
            type: 'figure',
            imageKey: 'marrakech-bus-19',
            figNumber: '01',
            caption:
              'La navette ligne 19 dessert l’Hivernage, la gare ONCF, Guéliz, Bab Doukkala et la Koutoubia.',
          },
          {
            type: 'field-ledger',
            title: 'Mise à jour locale : transition ALSA vers Supratours',
            tone: 'caution',
            rows: [
              {
                label: 'Changement d’opérateur (déc. 2025)',
                value: 'ALSA → Supratours (ONCF)',
                detail:
                  'Le réseau de bus urbains de Marrakech est passé d’ALSA à Supratours, filiale de l’ONCF.',
              },
              {
                label: 'Repère à l’aéroport',
                value: 'Toujours la ligne 19',
                detail:
                  'D’anciens panneaux ALSA peuvent encore subsister, mais l’itinéraire de la navette reste identique.',
              },
            ],
          },
          {
            type: 'subheading',
            id: 'where-to-catch-bus-19',
            text: 'Où prendre le bus 19 à l’aéroport RAK ?',
          },
          {
            type: 'paragraph',
            segments: [
              {
                type: 'text',
                text: 'Ignorez poliment les personnes affirmant devant les portes que « le bus ne circule pas ». Traversez le parvis et le parking au-delà de la file de taxis (environ 80 mètres) jusqu’à l’abri signalé ',
              },
              { type: 'strong', text: 'Ligne 19' },
              { type: 'text', text: '.' },
            ],
          },
          {
            type: 'subheading',
            id: 'key-bus-19-stops',
            text: 'Principaux arrêts du bus 19',
          },
          {
            type: 'bullet-list',
            ordered: true,
            items: [
              {
                lead: 'Hivernage (Avenue Ménara)',
                segments: [{ type: 'text', text: 'Pratique pour les grands hôtels du quartier.' }],
              },
              {
                lead: 'Gare de Marrakech',
                segments: [
                  {
                    type: 'text',
                    text: 'Idéal pour enchaîner en train ONCF vers Casablanca, Rabat ou Fès.',
                  },
                ],
              },
              {
                lead: 'Guéliz (Place du 16 Novembre)',
                segments: [{ type: 'text', text: 'Cœur du centre-ville moderne.' }],
              },
              {
                lead: 'Bab Doukkala',
                segments: [{ type: 'text', text: 'Porte nord de la médina et nœud de bus.' }],
              },
              {
                lead: 'Koutoubia / Place Jemaa el-Fna',
                segments: [
                  { type: 'text', text: 'Descente principale pour la médina près de la ' },
                  {
                    type: 'place',
                    label: 'Mosquée Koutoubia',
                    ref: { kind: 'things', city: 'marrakech', slug: 'koutoubia-mosque' },
                  },
                  { type: 'text', text: ' et de ' },
                  {
                    type: 'place',
                    label: 'Jemaa el-Fna',
                    ref: { kind: 'things', city: 'marrakech', slug: 'jemaa-el-fnaa' },
                  },
                  { type: 'text', text: '.' },
                ],
              },
            ],
          },
          {
            type: 'heading',
            id: 'airport-taxi-prices',
            index: '03',
            text: 'Prix du taxi à l’aéroport de Marrakech : tarifs officiels vs négociation',
          },
          {
            type: 'paragraph',
            segments: [
              {
                type: 'text',
                text: 'Marrakech distingue les ',
              },
              { type: 'strong', text: 'Petits Taxis' },
              {
                type: 'text',
                text: ' beiges (3 passagers max) et les ',
              },
              { type: 'strong', text: 'Grands Taxis' },
              {
                type: 'text',
                text: ' (jusqu’à 6 passagers avec grands bagages). À la sortie des Arrivées, passez en priorité par le guichet prépayé officiel ',
              },
              { type: 'strong', text: 'Kech.Cab' },
              { type: 'text', text: ' pour obtenir un ticket à tarif fixe par zone.' },
            ],
          },
          {
            type: 'figure',
            imageKey: 'marrakech-airport-taxi',
            figNumber: '02',
            caption:
              'Les petits taxis beiges prennent jusqu’à 3 passagers ; passez par le comptoir officiel Kech.Cab.',
          },
          {
            type: 'field-ledger',
            title: 'Tarifs officiels Kech.Cab (zones centrales)',
            tone: 'neutral',
            rows: [
              {
                label: 'Tarif de jour (06h00 – 20h00)',
                value: '100 – 160 MAD (~9–15 €)',
                detail: 'Portes de la médina, Jemaa el-Fna, Guéliz et Hivernage selon la zone.',
              },
              {
                label: 'Tarif de nuit (20h00 – 06h00)',
                value: '150 – 240 MAD (~14–22 €)',
                detail: 'Inclut la majoration légale de +50 % après 20h00 partout au Maroc.',
              },
            ],
          },
          {
            type: 'bullet-list',
            ordered: true,
            items: [
              {
                lead: 'Évitez la négociation au trottoir',
                segments: [
                  {
                    type: 'text',
                    text: 'Sans ticket Kech.Cab, les premiers prix annoncés dépassent souvent 250–300 MAD.',
                  },
                ],
              },
              {
                lead: 'Fixez le tarif total en MAD',
                segments: [
                  {
                    type: 'text',
                    text: 'Convenez du prix par voiture (et non par personne) avant de charger les valises.',
                  },
                ],
              },
              {
                lead: 'Applications VTC',
                segments: [
                  {
                    type: 'text',
                    text: 'InDrive et Uber sont très restreints devant la file officielle des taxis de l’aéroport.',
                  },
                ],
              },
            ],
          },
          {
            type: 'heading',
            id: 'private-transfers',
            index: '04',
            text: 'Transferts privés réservés à l’avance (idéal pour les riads)',
          },
          {
            type: 'paragraph',
            segments: [
              {
                type: 'text',
                text: 'Pour ',
              },
              { type: 'strong', text: '160 à 220 MAD (15–20 €) par berline' },
              {
                type: 'text',
                text: ' — soit le prix d’un taxi de nuit — un chauffeur vous attend dans le hall avec pancarte, suit votre vol et applique un tarif fixe jour et nuit.',
              },
            ],
          },
          {
            type: 'pullquote',
            quote:
              'Aucune voiture, aucun taxi ni aucun bus ne peut pénétrer dans les ruelles piétonnes de la médina.',
            attribution: 'Logistique d’arrivée en médina · Marrakech',
          },
          {
            type: 'paragraph',
            segments: [
              {
                type: 'text',
                text: 'Tous les véhicules déposent à la porte carrossable la plus proche (Bab Laksour, Bab Doukkala, Riad Laarous ou Jemaa el-Fna), avec 3 à 15 minutes de marche. Avec un transfert coordonné, le chauffeur appelle votre riad sur WhatsApp 10 minutes avant l’arrivée pour qu’un membre de l’équipe vienne vous accueillir à la porte.',
              },
            ],
          },
          {
            type: 'heading',
            id: 'decision-guide',
            index: '05',
            text: 'Guide rapide : quelle option choisir ?',
          },
          {
            type: 'bullet-list',
            items: [
              {
                lead: 'Bus ligne 19 (30 MAD)',
                segments: [
                  {
                    type: 'text',
                    text: 'Solo ou en couple avec sac à dos, arrivée entre 7h00 et 20h30, hôtel à Guéliz ou près de Jemaa el-Fna.',
                  },
                ],
              },
              {
                lead: 'Taxi officiel Kech.Cab (100–160 MAD de jour)',
                segments: [
                  {
                    type: 'text',
                    text: 'Arrivée de jour à 2 ou 3 avec valises vers un hôtel accessible en voiture à Guéliz ou l’Hivernage.',
                  },
                ],
              },
              {
                lead: 'Transfert privé (15–20 €)',
                segments: [
                  {
                    type: 'text',
                    text: 'Vol après 20h00, famille de 4 personnes et plus, ou premier séjour dans un riad niché au cœur de la médina.',
                  },
                ],
              },
            ],
          },
          {
            type: 'heading',
            id: 'arrival-tips',
            index: '06',
            text: 'Conseils essentiels dès l’atterrissage à RAK',
          },
          {
            type: 'bullet-list',
            items: [
              {
                lead: 'Retirez des dirhams dans le hall',
                segments: [
                  {
                    type: 'text',
                    text: 'Des distributeurs se trouvent après le contrôle des passeports et les bagages ; le bus et la majorité des taxis n’acceptent que les espèces.',
                  },
                ],
              },
              {
                lead: 'Activez votre SIM locale ou eSIM',
                segments: [
                  {
                    type: 'text',
                    text: 'Indispensable pour joindre votre riad sur WhatsApp depuis les stands Maroc Telecom, Orange ou Inwi.',
                  },
                ],
              },
              {
                lead: 'Notez votre porte (Bab) la plus proche',
                segments: [
                  {
                    type: 'text',
                    text: 'Demandez-la à votre hébergement avant le départ. Vous cherchez encore un riad ? Consultez notre ',
                  },
                  {
                    type: 'finder',
                    label: 'Guide Hébergements Marrakech',
                    city: 'marrakech',
                    category: 'sleep',
                  },
                  { type: 'text', text: '.' },
                ],
              },
            ],
          },
        ],
        faqs: [
          {
            question: 'Combien coûte un taxi de l’aéroport de Marrakech vers la médina ?',
            answer:
              'Au comptoir officiel Kech.Cab, comptez 100 à 160 MAD de jour et 150 à 240 MAD la nuit (après 20h00). Sans ticket officiel, les chauffeurs demandent souvent 250–300 MAD au départ.',
          },
          {
            question: 'Le bus 19 va-t-il directement dans la médina ?',
            answer:
              'Le bus 19 s’arrête en bordure de la médina près de la mosquée Koutoubia et de la place Jemaa el-Fna, ainsi qu’à Bab Doukkala. Comme la médina est piétonne, vous terminerez à pied jusqu’à votre riad.',
          },
          {
            question: 'Le bus de l’aéroport de Marrakech circule-t-il la nuit ?',
            answer:
              'La ligne 19 fonctionne généralement de 6h00 à 21h30 environ (les départs tardifs étant irréguliers). Après 21h00, privilégiez un taxi officiel ou un transfert réservé.',
          },
          {
            question: 'Un taxi ou transfert peut-il me déposer devant la porte du riad ?',
            answer:
              'Uniquement si le riad donne sur une voie carrossable périphérique. Sinon, l’arrêt se fait à la porte ou place la plus proche, où le personnel du riad peut venir vous chercher.',
          },
          {
            question: 'Peut-on payer le bus ou le taxi de l’aéroport par carte bancaire ?',
            answer:
              'Le bus 19 et les taxis de ville fonctionnent quasi exclusivement en espèces (MAD). Pour régler par carte, réservez un transfert privé en ligne avant le départ.',
          },
        ],
      },
      es: {
        title: 'Cómo ir del aeropuerto de Marrakech al centro (Bus 19, taxis y traslados)',
        deck: '¿Llegas al aeropuerto de Marrakech (RAK)? Compara el Bus 19 (30 MAD), las tarifas oficiales de taxi Kech.Cab y los traslados privados a tu riad.',
        seoTitle: 'Aeropuerto de Marrakech al centro: Bus 19, taxi y traslados',
        seoDescription:
          '¿Viajas del aeropuerto de Marrakech (RAK) al centro o la medina? Compara el Bus 19 (30 MAD), precios oficiales de taxi y traslados a tu riad.',
        seoKeywords: [
          'aeropuerto marrakech al centro',
          'bus 19 aeropuerto marrakech medina',
          'precio taxi aeropuerto marrakech',
        ],
        authorName: 'Moroccan Mate',
        authorRole: 'Sección Transporte · Marrakech',
        kickerCityLabel: 'Marrakech',
        heroCaption:
          'Avenida principal que conecta el aeropuerto Marrakech-Menara (RAK) con Guéliz, Hivernage y las puertas de la medina.',
        blocks: [
          {
            type: 'paragraph',
            segments: [
              {
                type: 'text',
                text: 'Aterrizar en el aeropuerto Marrakech-Menara (RAK) te deja sorprendentemente cerca del corazón de la Ciudad Roja: a solo ',
              },
              { type: 'strong', text: '6 u 8 kilómetros (15–25 minutos en coche)' },
              {
                type: 'text',
                text: ' tanto de la medina histórica como del barrio moderno de Guéliz.',
              },
            ],
          },
          {
            type: 'paragraph',
            segments: [
              {
                type: 'text',
                text: 'Aun así, esos últimos kilómetros concentran casi todos los contratiempos: tarifas infladas de taxi, cambios en el operador de autobuses y callejones peatonales de la medina inaccesibles para los coches.',
              },
            ],
          },
          {
            type: 'jump-nav',
            title: 'Navegación rápida',
            items: [
              { label: 'Comparativa rápida', targetId: 'quick-comparison' },
              { label: 'Bus línea 19 (30 MAD)', targetId: 'bus-line-19' },
              { label: 'Precios oficiales de taxi', targetId: 'airport-taxi-prices' },
              { label: 'Traslados y riads', targetId: 'private-transfers' },
              { label: 'Guía de decisión', targetId: 'decision-guide' },
              { label: 'Consejos al llegar', targetId: 'arrival-tips' },
            ],
          },
          {
            type: 'heading',
            id: 'quick-comparison',
            index: '01',
            text: 'Comparativa rápida: del aeropuerto de Marrakech al centro',
          },
          {
            type: 'comparison-table',
            columns: [
              'Opción',
              'Coste habitual (MAD / EUR)',
              'Duración',
              'Ideal para',
              '¿Deja en la puerta del riad?',
            ],
            rows: [
              {
                cells: [
                  { label: 'Bus línea 19', targetId: 'bus-line-19' },
                  '30 MAD (~3 €) ida / 50 MAD (~5 €) I/V',
                  '25–45 min',
                  'Viajeros solos o parejas con poco equipaje de día',
                  'No (para en Koutoubia / Jemaa el-Fna)',
                ],
              },
              {
                cells: [
                  { label: 'Taxi oficial Kech.Cab', targetId: 'airport-taxi-prices' },
                  '100–160 MAD día / 150–240 MAD noche',
                  '15–25 min',
                  'Llegadas diurnas a Guéliz, Hivernage o puerta principal',
                  'Solo hasta la puerta accesible más cercana',
                ],
              },
              {
                cells: [
                  { label: 'Traslado privado', targetId: 'private-transfers' },
                  '160–220 MAD (~15–20 €) fijo por coche',
                  '15–25 min',
                  'Familias, vuelos nocturnos, maletas y riads en la medina',
                  'Puerta más cercana + coordinación con el riad',
                ],
              },
            ],
          },
          {
            type: 'heading',
            id: 'bus-line-19',
            index: '02',
            text: 'Bus del aeropuerto de Marrakech a la medina (Línea 19)',
          },
          {
            type: 'bullet-list',
            items: [
              {
                lead: 'Precio del billete',
                segments: [
                  { type: 'strong', text: '30 MAD (~3 €)' },
                  { type: 'text', text: ' por trayecto o ' },
                  { type: 'strong', text: '50 MAD (~5 €)' },
                  { type: 'text', text: ' ida y vuelta (válido hasta 14 días).' },
                ],
              },
              {
                lead: 'Pago y horarios',
                segments: [
                  {
                    type: 'text',
                    text: 'En efectivo (MAD) directamente al conductor. Sale cada 20–30 minutos de 06:00 a 21:30 aproximadamente.',
                  },
                ],
              },
            ],
          },
          {
            type: 'figure',
            imageKey: 'marrakech-bus-19',
            figNumber: '01',
            caption:
              'La línea 19 conecta el aeropuerto RAK con Hivernage, la estación de tren, Guéliz, Bab Doukkala y Koutoubia.',
          },
          {
            type: 'field-ledger',
            title: 'Actualización local: transición de ALSA a Supratours',
            tone: 'caution',
            rows: [
              {
                label: 'Cambio de operador (dic. 2025)',
                value: 'ALSA → Supratours (ONCF)',
                detail:
                  'La red urbana de autobuses pasó de ALSA a Supratours en diciembre de 2025. El servicio al aeropuerto sigue siendo la Línea 19.',
              },
            ],
          },
          {
            type: 'subheading',
            id: 'where-to-catch-bus-19',
            text: 'Dónde coger el Bus 19 y paradas clave',
          },
          {
            type: 'paragraph',
            segments: [
              {
                type: 'text',
                text: 'Camina unos 80 metros desde Llegadas cruzando la explanada y el aparcamiento más allá de la fila de taxis hasta la marquesina de la Línea 19. Para en Hivernage, Gare de Marrakech, Guéliz (Place 16 Novembre), Bab Doukkala y junto a ',
              },
              {
                type: 'place',
                label: 'Mezquita Koutoubia',
                ref: { kind: 'things', city: 'marrakech', slug: 'koutoubia-mosque' },
              },
              { type: 'text', text: ' y ' },
              {
                type: 'place',
                label: 'Jemaa el-Fna',
                ref: { kind: 'things', city: 'marrakech', slug: 'jemaa-el-fnaa' },
              },
              { type: 'text', text: '.' },
            ],
          },
          {
            type: 'heading',
            id: 'airport-taxi-prices',
            index: '03',
            text: 'Precio del taxi en el aeropuerto de Marrakech: tarifas oficiales vs regateo',
          },
          {
            type: 'figure',
            imageKey: 'marrakech-airport-taxi',
            figNumber: '02',
            caption:
              'Los Petit Taxis beige admiten hasta 3 pasajeros; acude primero al mostrador oficial Kech.Cab.',
          },
          {
            type: 'field-ledger',
            title: 'Tarifas oficiales Kech.Cab (zonas céntricas)',
            tone: 'neutral',
            rows: [
              {
                label: 'Tarifa diurna (06:00 – 20:00)',
                value: '100 – 160 MAD (~9–15 €)',
                detail: 'Puertas de la medina, Jemaa el-Fna, Guéliz e Hivernage.',
              },
              {
                label: 'Tarifa nocturna (20:00 – 06:00)',
                value: '150 – 240 MAD (~14–22 €)',
                detail: 'Incluye el recargo nocturno oficial del +50 % tras las 20:00.',
              },
            ],
          },
          {
            type: 'paragraph',
            segments: [
              {
                type: 'text',
                text: 'Sin ticket del mostrador Kech.Cab, muchos taxistas en la acera piden 250–300+ MAD de inicio. Si negocias directamente, acuerda siempre el precio total por vehículo en MAD antes de cargar las maletas; las apps como InDrive o Uber están muy restringidas en la terminal.',
              },
            ],
          },
          {
            type: 'heading',
            id: 'private-transfers',
            index: '04',
            text: 'Traslados privados reservados (la mejor opción para riads)',
          },
          {
            type: 'pullquote',
            quote:
              'Ningún coche, taxi ni autobús puede entrar en los callejones peatonales de la medina.',
            attribution: 'Logística de llegada en Marrakech',
          },
          {
            type: 'paragraph',
            segments: [
              {
                type: 'text',
                text: 'Por 160–220 MAD (15–20 €) por coche con tarifa fija día y noche, el conductor te espera en Llegadas y avisa por WhatsApp a tu riad 10 minutos antes para que alguien del alojamiento te reciba en la puerta (Bab) más cercana.',
              },
            ],
          },
          {
            type: 'heading',
            id: 'decision-guide',
            index: '05',
            text: 'Guía rápida: qué opción elegir',
          },
          {
            type: 'bullet-list',
            items: [
              {
                lead: 'Bus 19 (30 MAD)',
                segments: [
                  {
                    type: 'text',
                    text: 'Si viajas ligero entre las 07:00 y las 20:30 hacia Guéliz o el entorno de Jemaa el-Fna.',
                  },
                ],
              },
              {
                lead: 'Taxi oficial (100–160 MAD día)',
                segments: [
                  {
                    type: 'text',
                    text: 'Si llegas de día en pareja o grupo de 3 hacia un hotel en Guéliz o Hivernage.',
                  },
                ],
              },
              {
                lead: 'Traslado privado (15–20 €)',
                segments: [
                  {
                    type: 'text',
                    text: 'Si aterrizas después de las 20:00, viajas en familia o te alojas en un riad escondido en la medina.',
                  },
                ],
              },
            ],
          },
          {
            type: 'heading',
            id: 'arrival-tips',
            index: '06',
            text: 'Consejos clave al aterrizar en Marrakech (RAK)',
          },
          {
            type: 'bullet-list',
            items: [
              {
                lead: 'Saca dirhams en la terminal',
                segments: [
                  {
                    type: 'text',
                    text: 'El bus y casi todos los taxis solo aceptan efectivo en MAD.',
                  },
                ],
              },
              {
                lead: 'Activa tu SIM o eSIM',
                segments: [
                  {
                    type: 'text',
                    text: 'Facilita la coordinación por WhatsApp con tu riad al llegar.',
                  },
                ],
              },
              {
                lead: 'Anota la puerta (Bab) más cercana',
                segments: [
                  {
                    type: 'text',
                    text: '¿Aún buscas alojamiento? Explora riads y hoteles verificados en el ',
                  },
                  {
                    type: 'finder',
                    label: 'Buscador de Alojamientos en Marrakech',
                    city: 'marrakech',
                    category: 'sleep',
                  },
                  { type: 'text', text: '.' },
                ],
              },
            ],
          },
        ],
        faqs: [
          {
            question: '¿Cuánto cuesta un taxi del aeropuerto de Marrakech a la medina?',
            answer:
              'En el mostrador oficial Kech.Cab cuesta entre 100 y 160 MAD de día y entre 150 y 240 MAD de noche (después de las 20:00). Fuera del mostrador suelen pedir 250–300+ MAD de inicio.',
          },
          {
            question: '¿El Bus 19 entra en la medina?',
            answer:
              'Para en el borde de la medina junto a la mezquita Koutoubia y la plaza Jemaa el-Fna (y en Bab Doukkala). Desde ahí se camina hasta el riad.',
          },
          {
            question: '¿Funciona de noche el autobús del aeropuerto de Marrakech?',
            answer:
              'Circula aproximadamente de 06:00 a 21:30. Si tu vuelo llega pasada esa hora, es mejor tomar taxi oficial o traslado privado.',
          },
          {
            question: '¿Un taxi o traslado puede dejarme en la puerta de mi riad?',
            answer:
              'Solo si el riad está en una calle perimetral transitable. En la mayoría de los casos los vehículos paran en la puerta o plaza más cercana.',
          },
          {
            question: '¿Se puede pagar el bus o el taxi con tarjeta?',
            answer:
              'No: tanto el Bus 19 como los taxis de parada requieren efectivo en dírhams marroquíes (MAD). Para pagar con tarjeta, reserva un traslado privado online.',
          },
        ],
      },
      de: {
        title: 'Vom Flughafen Marrakesch ins Zentrum: Bus 19, Taxi-Preise & Transfers',
        deck: 'Ankunft am Flughafen Marrakesch-Menara (RAK)? Vergleiche Bus 19 (30 MAD), offizielle Kech.Cab-Taxipreise und private Riad-Transfers.',
        seoTitle: 'Flughafen Marrakesch ins Zentrum: Bus 19, Taxi & Transfer',
        seoDescription:
          'Vom Flughafen Marrakesch (RAK) ins Zentrum oder die Medina: Vergleiche Bus 19 (30 MAD), offizielle Taxipreise und private Riad-Transfers.',
        seoKeywords: [
          'flughafen marrakesch zentrum',
          'bus 19 flughafen marrakesch medina',
          'marrakesch flughafen taxi preise',
        ],
        authorName: 'Moroccan Mate',
        authorRole: 'Ressort Transport · Marrakesch',
        kickerCityLabel: 'Marrakesch',
        heroCaption:
          'Hauptallee zwischen dem Flughafen Marrakesch-Menara (RAK), Guéliz, Hivernage und den Medina-Toren.',
        blocks: [
          {
            type: 'paragraph',
            segments: [
              {
                type: 'text',
                text: 'Der Flughafen Marrakesch-Menara (RAK) liegt nur ',
              },
              { type: 'strong', text: '6 bis 8 Kilometer (ca. 15–25 Minuten per Auto)' },
              {
                type: 'text',
                text: ' von der historischen Medina und dem modernen Stadtteil Guéliz entfernt.',
              },
            ],
          },
          {
            type: 'paragraph',
            segments: [
              {
                type: 'text',
                text: 'Trotzdem entstehen auf diesen letzten Kilometern die meisten Ankunftsprobleme: unklare Taxipreise, neue Busbetreiber und autofreie Medina-Gassen. Wer seine Optionen vorab kennt, spart Geld und Nerven.',
              },
            ],
          },
          {
            type: 'jump-nav',
            title: 'Schnellnavigation',
            items: [
              { label: 'Kurzvergleich', targetId: 'quick-comparison' },
              { label: 'Buslinie 19 (30 MAD)', targetId: 'bus-line-19' },
              { label: 'Offizielle Taxipreise', targetId: 'airport-taxi-prices' },
              { label: 'Privattransfer & Riads', targetId: 'private-transfers' },
              { label: 'Entscheidungshilfe', targetId: 'decision-guide' },
              { label: 'Ankunftstipps', targetId: 'arrival-tips' },
            ],
          },
          {
            type: 'heading',
            id: 'quick-comparison',
            index: '01',
            text: 'Kurzvergleich: Flughafen Marrakesch ins Stadtzentrum',
          },
          {
            type: 'comparison-table',
            columns: [
              'Option',
              'Typische Kosten (MAD / EUR)',
              'Fahrzeit',
              'Ideal für',
              'Hält direkt am Riad?',
            ],
            rows: [
              {
                cells: [
                  { label: 'Buslinie 19', targetId: 'bus-line-19' },
                  '30 MAD (~3 €) einfach / 50 MAD (~5 €) hin & zurück',
                  '25–45 Min.',
                  'Alleinreisende & Paare mit leichtem Gepäck tagsüber',
                  'Nein (hält an Koutoubia / Jemaa el-Fna)',
                ],
              },
              {
                cells: [
                  { label: 'Offizielles Kech.Cab-Taxi', targetId: 'airport-taxi-prices' },
                  '100–160 MAD Tag / 150–240 MAD Nacht',
                  '15–25 Min.',
                  'Tagesankünfte nach Guéliz, Hivernage oder zum Stadttor',
                  'Nur bis zum nächsten befahrbaren Tor',
                ],
              },
              {
                cells: [
                  { label: 'Privattransfer', targetId: 'private-transfers' },
                  '160–220 MAD (~15–20 €) Festpreis pro Pkw',
                  '15–25 Min.',
                  'Familien, späte Flüge, viel Gepäck & versteckte Riads',
                  'Nächstes Tor + Fahrer koordiniert Riad-Abholung',
                ],
              },
            ],
          },
          {
            type: 'heading',
            id: 'bus-line-19',
            index: '02',
            text: 'Bus vom Flughafen Marrakesch zur Medina (Linie 19)',
          },
          {
            type: 'bullet-list',
            items: [
              {
                lead: 'Ticketpreis',
                segments: [
                  { type: 'strong', text: '30 MAD (~3 €)' },
                  { type: 'text', text: ' pro Person einfach oder ' },
                  { type: 'strong', text: '50 MAD (~5 €)' },
                  { type: 'text', text: ' Hin- und Rückfahrt (Rückfahrt bis 14 Tage gültig).' },
                ],
              },
              {
                lead: 'Zahlung & Takt',
                segments: [
                  {
                    type: 'text',
                    text: 'Bar in MAD beim Fahrer (möglichst kleine Scheine/Münzen). Abfahrt alle 20–30 Minuten von ca. 06:00 bis 21:30 Uhr.',
                  },
                ],
              },
            ],
          },
          {
            type: 'figure',
            imageKey: 'marrakech-bus-19',
            figNumber: '01',
            caption:
              'Buslinie 19 verbindet den Flughafen RAK direkt mit Hivernage, Bahnhof, Guéliz, Bab Doukkala und der Koutoubia.',
          },
          {
            type: 'field-ledger',
            title: 'Wichtiges Update: Betreiberwechsel von ALSA zu Supratours',
            tone: 'caution',
            rows: [
              {
                label: 'Neuer Betreiber (seit Dez. 2025)',
                value: 'ALSA → Supratours (ONCF)',
                detail:
                  'Das Stadtbusnetz wechselte von ALSA zu Supratours. Auch wenn mancherorts noch alte ALSA-Schilder hängen, bleibt der Flughafen-Shuttle Linie 19.',
              },
            ],
          },
          {
            type: 'subheading',
            id: 'where-to-catch-bus-19',
            text: 'Haltestelle am Flughafen RAK & wichtige Stopps',
          },
          {
            type: 'paragraph',
            segments: [
              {
                type: 'text',
                text: 'Gehe rund 80 Meter aus der Ankunftshalle über den Vorplatz und Parkplatz am Taxistand vorbei bis zum markierten Unterstand der Linie 19. Wichtige Halte sind Hivernage, Gare de Marrakech, Guéliz (Place 16 Novembre), Bab Doukkala sowie ',
              },
              {
                type: 'place',
                label: 'Koutoubia-Moschee',
                ref: { kind: 'things', city: 'marrakech', slug: 'koutoubia-mosque' },
              },
              { type: 'text', text: ' und ' },
              {
                type: 'place',
                label: 'Jemaa el-Fna',
                ref: { kind: 'things', city: 'marrakech', slug: 'jemaa-el-fnaa' },
              },
              { type: 'text', text: '.' },
            ],
          },
          {
            type: 'heading',
            id: 'airport-taxi-prices',
            index: '03',
            text: 'Taxipreise am Flughafen Marrakesch: Offizielle Tarife vs. Verhandlung',
          },
          {
            type: 'figure',
            imageKey: 'marrakech-airport-taxi',
            figNumber: '02',
            caption:
              'Beige Petit Taxis nehmen maximal 3 Fahrgäste mit; Tickets gibt es am offiziellen Kech.Cab-Schalter.',
          },
          {
            type: 'field-ledger',
            title: 'Offizielle Kech.Cab-Tarife (Zentrum & Medina-Tore)',
            tone: 'neutral',
            rows: [
              {
                label: 'Tagtarif (06:00 – 20:00)',
                value: '100 – 160 MAD (~9–15 €)',
                detail: 'Medina-Tore, Jemaa el-Fna, Guéliz und Hivernage je nach Zone.',
              },
              {
                label: 'Nachttarif (20:00 – 06:00)',
                value: '150 – 240 MAD (~14–22 €)',
                detail: 'Inklusive gesetzlichem +50-%-Nachtzuschlag ab 20:00 Uhr.',
              },
            ],
          },
          {
            type: 'paragraph',
            segments: [
              {
                type: 'text',
                text: 'Ohne Ticket vom Kech.Cab-Schalter beginnen Einstiegspreise draußen oft bei 250–300+ MAD. Vereinbare bei Direktverhandlung den Gesamtpreis pro Fahrzeug in MAD vor dem Einladen des Gepäcks. InDrive und Uber sind direkt am Terminal stark eingeschränkt.',
              },
            ],
          },
          {
            type: 'heading',
            id: 'private-transfers',
            index: '04',
            text: 'Vorgebuchter Privattransfer (ideal für Medina-Riads)',
          },
          {
            type: 'pullquote',
            quote:
              'Kein Auto, Taxi oder Bus darf in die autofreien Gassen der Altstadt einfahren.',
            attribution: 'Medina-Ankunftslogistik · Marrakesch',
          },
          {
            type: 'paragraph',
            segments: [
              {
                type: 'text',
                text: 'Für 160–220 MAD (15–20 €) pro Pkw zum Festpreis Tag und Nacht wartet ein Fahrer mit Namensschild in der Ankunftshalle und informiert dein Riad per WhatsApp 10 Minuten vor Ankunft, sodass dich ein Mitarbeiter direkt am nächstgelegenen Tor (Bab) abholt.',
              },
            ],
          },
          {
            type: 'heading',
            id: 'decision-guide',
            index: '05',
            text: 'Schnelle Entscheidungshilfe',
          },
          {
            type: 'bullet-list',
            items: [
              {
                lead: 'Buslinie 19 (30 MAD)',
                segments: [
                  {
                    type: 'text',
                    text: 'Allein oder zu zweit mit Rucksack zwischen 07:00 und 20:30 Uhr nach Guéliz oder nahe Jemaa el-Fna.',
                  },
                ],
              },
              {
                lead: 'Offizielles Flughafentaxi (100–160 MAD tagsüber)',
                segments: [
                  {
                    type: 'text',
                    text: 'Tagesankunft zu zweit oder dritt mit Koffern zu Hotels in Guéliz oder Hivernage.',
                  },
                ],
              },
              {
                lead: 'Privattransfer (15–20 €)',
                segments: [
                  {
                    type: 'text',
                    text: 'Landung nach 20:00 Uhr, Familien ab 4 Personen oder erster Aufenthalt in einem Riad tief in der Medina.',
                  },
                ],
              },
            ],
          },
          {
            type: 'heading',
            id: 'arrival-tips',
            index: '06',
            text: 'Wichtige Ankunftstipps am Flughafen RAK',
          },
          {
            type: 'bullet-list',
            items: [
              {
                lead: 'Dirhams am Geldautomaten abheben',
                segments: [
                  {
                    type: 'text',
                    text: 'Bus 19 und fast alle Taxis akzeptieren ausschließlich Bargeld in MAD.',
                  },
                ],
              },
              {
                lead: 'SIM-Karte oder eSIM aktivieren',
                segments: [
                  {
                    type: 'text',
                    text: 'Mobile Daten erleichtern die WhatsApp-Abstimmung mit deinem Riad sofort nach der Landung.',
                  },
                ],
              },
              {
                lead: 'Nächstes Medina-Tor notieren',
                segments: [
                  {
                    type: 'text',
                    text: 'Noch auf Unterkunftssuche? Entdecke geprüfte Riads in unserem ',
                  },
                  {
                    type: 'finder',
                    label: 'Marrakesch Unterkunfts-Finder',
                    city: 'marrakech',
                    category: 'sleep',
                  },
                  { type: 'text', text: '.' },
                ],
              },
            ],
          },
        ],
        faqs: [
          {
            question: 'Wie viel kostet ein Taxi vom Flughafen Marrakesch in die Medina?',
            answer:
              'Am offiziellen Schalter (Kech.Cab) liegen die Festpreise tagsüber bei 100–160 MAD und nachts (ab 20:00 Uhr) bei 150–240 MAD. Ungebuchte Fahrer draußen verlangen oft 250–300+ MAD.',
          },
          {
            question: 'Fährt Bus 19 direkt in die Medina?',
            answer:
              'Bus 19 hält am Rand der Medina an der Koutoubia-Moschee / Jemaa el-Fna sowie an Bab Doukkala. Die letzten Minuten zum Riad legt man zu Fuß zurück.',
          },
          {
            question: 'Fährt der Flughafenbus in Marrakesch auch nachts?',
            answer:
              'Linie 19 verkehrt in der Regel von ca. 06:00 bis 21:30 Uhr. Bei Ankünften nach 21:00 Uhr empfiehlt sich ein Taxi oder Privattransfer.',
          },
          {
            question: 'Kann ein Taxi direkt bis vor die Riad-Tür fahren?',
            answer:
              'Nur wenn das Riad direkt an einer befahrbaren Randstraße liegt. Meist halten Fahrzeuge am nächsten Stadttor oder Platz.',
          },
          {
            question: 'Kann man Bus oder Flughafentaxi mit Kreditkarte bezahlen?',
            answer:
              'Bus 19 und Taxis vor Ort sind fast immer reine Barzahler (MAD). Kartenzahlung klappt am besten per vorab online gebuchtem Privattransfer.',
          },
        ],
      },
      ar: {
        title: 'كيفية الوصول من مطار مراكش إلى وسط المدينة (حافلة 19، التاكسي والنقل الخاص)',
        deck: 'هل تهبط في مطار مراكش المنارة (RAK)؟ قارن بين حافلة خط 19 (30 درهم)، أسعار التاكسي الرسمية في Kech.Cab، وخدمات النقل الخاص إلى الرياضات.',
        seoTitle: 'مطار مراكش إلى وسط المدينة: حافلة 19، تاكسي ونقل خاص',
        seoDescription:
          'هل تصل إلى مطار مراكش المنارة (RAK)؟ قارن بين حافلة خط 19 (30 درهم)، وأسعار التاكسي الرسمية، وخدمات النقل الخاص إلى الرياضات.',
        seoKeywords: [
          'مطار مراكش إلى وسط المدينة',
          'حافلة مطار مراكش إلى المدينة القديمة',
          'سعر التاكسي من مطار مراكش',
        ],
        authorName: 'Moroccan Mate',
        authorRole: 'قسم المواصلات · مراكش',
        kickerCityLabel: 'مراكش',
        heroCaption:
          'الشارع الرئيسي الرابط بين مطار مراكش المنارة (RAK) وحي كليز والحي الشتوي وأبواب المدينة القديمة.',
        blocks: [
          {
            type: 'paragraph',
            segments: [
              {
                type: 'text',
                text: 'يضعك مطار مراكش المنارة (RAK) على مسافة قريبة جداً من قلب المدينة الحمراء—فقط ',
              },
              { type: 'strong', text: '6 إلى 8 كيلومترات (حوالي 15 إلى 25 دقيقة بالسيارة)' },
              {
                type: 'text',
                text: ' عن كل من المدينة القديمة التاريخية وحي كليز الحديث.',
              },
            ],
          },
          {
            type: 'paragraph',
            segments: [
              {
                type: 'text',
                text: 'ورغم قصر المسافة، فإن هذه الكيلومترات الأخيرة هي التي تشهد معظم الارتباك عند الوصول: اختلاف أسعار سيارات الأجرة، وتغيّر مشغّل الحافلات، والأزقة الخالية من السيارات داخل المدينة القديمة.',
              },
            ],
          },
          {
            type: 'jump-nav',
            title: 'تصفح سريع',
            items: [
              { label: 'مقارنة سريعة', targetId: 'quick-comparison' },
              { label: 'حافلة خط 19 (30 درهم)', targetId: 'bus-line-19' },
              { label: 'أسعار التاكسي الرسمية', targetId: 'airport-taxi-prices' },
              { label: 'النقل الخاص والرياضات', targetId: 'private-transfers' },
              { label: 'دليل الاختيار', targetId: 'decision-guide' },
              { label: 'نصائح الوصول', targetId: 'arrival-tips' },
            ],
          },
          {
            type: 'heading',
            id: 'quick-comparison',
            index: '01',
            text: 'مقارنة سريعة: من مطار مراكش إلى وسط المدينة',
          },
          {
            type: 'comparison-table',
            columns: [
              'وسيلة النقل',
              'التكلفة المعتادة (درهم / يورو)',
              'مدة الرحلة',
              'الأنسب لـ',
              'التوصيل لباب الرياض؟',
            ],
            rows: [
              {
                cells: [
                  { label: 'حافلة خط 19', targetId: 'bus-line-19' },
                  '30 درهم (~3 يورو) ذهاب / 50 درهم ذهاب وإياب',
                  '25–45 دقيقة',
                  'المسافرون بمفردهم أو الأزواج بحقائب خفيفة نهاراً',
                  'لا (تتوقف عند الكتبية / جامع الفنا)',
                ],
              },
              {
                cells: [
                  { label: 'التاكسي الرسمي Kech.Cab', targetId: 'airport-taxi-prices' },
                  '100–160 درهم نهاراً / 150–240 درهم ليلاً',
                  '15–25 دقيقة',
                  'الوصول نهاراً إلى كليز أو الحي الشتوي أو أبواب المدينة',
                  'أقرب باب رئيسي متاح للسيارات فقط',
                ],
              },
              {
                cells: [
                  { label: 'نقل خاص محجوز مسبقاً', targetId: 'private-transfers' },
                  '160–220 درهم (~15–20 يورو) ثابت للسيارة',
                  '15–25 دقيقة',
                  'العائلات، الرحلات الليلية، الأمتعة الكثيرة والرياضات',
                  'أقرب باب + تنسيق استقبال من طاقم الرياض',
                ],
              },
            ],
          },
          {
            type: 'heading',
            id: 'bus-line-19',
            index: '02',
            text: 'حافلة مطار مراكش إلى المدينة القديمة (الخط 19)',
          },
          {
            type: 'bullet-list',
            items: [
              {
                lead: 'سعر التذكرة',
                segments: [
                  { type: 'strong', text: '30 درهم (~3 يورو)' },
                  { type: 'text', text: ' للاتجاه الواحد، أو ' },
                  { type: 'strong', text: '50 درهم (~5 يورو)' },
                  { type: 'text', text: ' ذهاباً وإياباً (صالحة عادة لمدة تصل إلى 14 يوماً).' },
                ],
              },
              {
                lead: 'الدفع والمواعيد',
                segments: [
                  {
                    type: 'text',
                    text: 'الدفع نقداً بالدرهم المغربي مباشرة للسائق. تنطلق الحافلات كل 20 إلى 30 دقيقة تقريباً من الساعة 6:00 صباحاً حتى 9:30 مساءً.',
                  },
                ],
              },
            ],
          },
          {
            type: 'figure',
            imageKey: 'marrakech-bus-19',
            figNumber: '01',
            caption:
              'يربط خط الحافلة 19 مطار مراكش المنارة مباشرة بالحي الشتوي ومحطة القطار وكليز وباب دكالة والكتبية.',
          },
          {
            type: 'field-ledger',
            title: 'تحديث محلي مهم: الانتقال من ALSA إلى سوبراتور',
            tone: 'caution',
            rows: [
              {
                label: 'تغيير المشغّل (ديسمبر 2025)',
                value: 'ALSA → Supratours (ONCF)',
                detail:
                  'انتقلت شبكة حافلات مراكش إلى شركة سوبراتور التابعة للمكتب الوطني للسكك الحديدية، لكن حافلة المطار ما زالت تحمل رقم الخط 19.',
              },
            ],
          },
          {
            type: 'subheading',
            id: 'where-to-catch-bus-19',
            text: 'أين تركب حافلة 19 وأهم المحطات؟',
          },
          {
            type: 'paragraph',
            segments: [
              {
                type: 'text',
                text: 'اخرج مباشرة من صالة الوصول واعبر الساحة وموقف السيارات بعد صف التاكسي (حوالي 80 متراً) نحو مظلة الخط 19. تشمل المحطات الرئيسية الحي الشتوي، محطة قطار مراكش، كليز (ساحة 16 نونبر)، باب دكالة، ثم محيط ',
              },
              {
                type: 'place',
                label: 'مسجد الكتبية',
                ref: { kind: 'things', city: 'marrakech', slug: 'koutoubia-mosque' },
              },
              { type: 'text', text: ' و' },
              {
                type: 'place',
                label: 'ساحة جامع الفنا',
                ref: { kind: 'things', city: 'marrakech', slug: 'jemaa-el-fnaa' },
              },
              { type: 'text', text: '.' },
            ],
          },
          {
            type: 'heading',
            id: 'airport-taxi-prices',
            index: '03',
            text: 'سعر التاكسي في مطار مراكش: التسعيرة الرسمية مقابل التفاوض',
          },
          {
            type: 'figure',
            imageKey: 'marrakech-airport-taxi',
            figNumber: '02',
            caption:
              'تستوعب سيارات الطاكسي الصغير البيج 3 ركاب كحد أقصى؛ ابدأ دائماً من شباك Kech.Cab الرسمي.',
          },
          {
            type: 'field-ledger',
            title: 'أسعار شباك Kech.Cab الرسمي (المناطق المركزية)',
            tone: 'neutral',
            rows: [
              {
                label: 'التسعيرة النهارية (06:00 – 20:00)',
                value: '100 – 160 درهم (~9–15 يورو)',
                detail: 'أبواب المدينة القديمة، جامع الفنا، كليز والحي الشتوي حسب المنطقة.',
              },
              {
                label: 'التسعيرة الليلية (20:00 – 06:00)',
                value: '150 – 240 درهم (~14–22 يورو)',
                detail: 'تشمل الزيادة الليلية القانونية (+50٪) بعد الثامنة مساءً في المغرب.',
              },
            ],
          },
          {
            type: 'paragraph',
            segments: [
              {
                type: 'text',
                text: 'إذا تجاوزت الشباك الرسمي، غالباً ما يطلب السائقون في الخارج 250 إلى 300+ درهم كبداية. اتفق دائماً على السعر الإجمالي للسيارة بالدرهم قبل وضع الحقائب، ولا تعتمد على تطبيقات النقل عند باب الصالة لوجود قيود على الاستلام.',
              },
            ],
          },
          {
            type: 'heading',
            id: 'private-transfers',
            index: '04',
            text: 'النقل الخاص المحجوز مسبقاً (الأفضل لرياضات المدينة القديمة)',
          },
          {
            type: 'pullquote',
            quote:
              'لا يُسمح بدخول السيارات أو سيارات الأجرة أو الحافلات إلى أزقة المدينة القديمة المخصصة للمشاة.',
            attribution: 'لوجستيات الوصول إلى المدينة القديمة · مراكش',
          },
          {
            type: 'paragraph',
            segments: [
              {
                type: 'text',
                text: 'مقابل 160 إلى 220 درهم (15–20 يورو) بسعر ثابت ليلاً ونهاراً، ينتظرك السائق داخل المطار ويتواصل عبر واتساب مع الرياض قبل الوصول بـ10 دقائق ليقابلك موظف الرياض عند أقرب باب.',
              },
            ],
          },
          {
            type: 'heading',
            id: 'decision-guide',
            index: '05',
            text: 'دليل سريع: أي خيار تختار؟',
          },
          {
            type: 'bullet-list',
            items: [
              {
                lead: 'حافلة خط 19 (30 درهم)',
                segments: [
                  {
                    type: 'text',
                    text: 'للمسافر المنفرد أو الثنائي بحقائب ظهر بين 7:00 صباحاً و8:30 مساءً نحو كليز أو محيط جامع الفنا.',
                  },
                ],
              },
              {
                lead: 'التاكسي الرسمي (100–160 درهم نهاراً)',
                segments: [
                  {
                    type: 'text',
                    text: 'للوصول النهاري من 2 إلى 3 أشخاص مع حقائب نحو فندق في كليز أو الحي الشتوي.',
                  },
                ],
              },
              {
                lead: 'نقل خاص (15–20 يورو)',
                segments: [
                  {
                    type: 'text',
                    text: 'عند الهبوط بعد 8:00 مساءً أو للعائلات من 4+ أفراد أو الإقامة الأولى داخل رياض في المدينة القديمة.',
                  },
                ],
              },
            ],
          },
          {
            type: 'heading',
            id: 'arrival-tips',
            index: '06',
            text: 'نصائح أساسية عند الوصول إلى مطار مراكش (RAK)',
          },
          {
            type: 'bullet-list',
            items: [
              {
                lead: 'اسحب الدراهم داخل المطار',
                segments: [
                  {
                    type: 'text',
                    text: 'الحافلة ومعظم سيارات التاكسي تقبل الدفع نقداً بالدرهم فقط.',
                  },
                ],
              },
              {
                lead: 'فعّل شريحة محلية أو eSIM',
                segments: [
                  {
                    type: 'text',
                    text: 'تتوفر أكشاك اتصالات المغرب وأورنج وإنوي داخل الصالة للتنسيق السريع عبر واتساب.',
                  },
                ],
              },
              {
                lead: 'دوّن أقرب باب للرياض',
                segments: [
                  {
                    type: 'text',
                    text: 'هل ما زلت تبحث عن إقامة؟ تصفح الرياضات والفنادق الموثوقة في ',
                  },
                  {
                    type: 'finder',
                    label: 'دليل الإقامة في مراكش',
                    city: 'marrakech',
                    category: 'sleep',
                  },
                  { type: 'text', text: '.' },
                ],
              },
            ],
          },
        ],
        faqs: [
          {
            question: 'كم سعر التاكسي من مطار مراكش إلى المدينة القديمة؟',
            answer:
              'في شباك Kech.Cab الرسمي تتراوح الأسعار بين 100 و160 درهم نهاراً و150 إلى 240 درهم ليلاً (بعد الساعة 8 مساءً). خارج الشباك غالباً ما يبدأ السائقون بطلب 250–300+ درهم.',
          },
          {
            question: 'هل تدخل حافلة 19 إلى داخل المدينة القديمة؟',
            answer:
              'تتوقف الحافلة عند أطراف المدينة القديمة بجوار مسجد الكتبية وساحة جامع الفنا وعند باب دكالة، ثم تكمل سيراً إلى الرياض.',
          },
          {
            question: 'هل تعمل حافلة مطار مراكش ليلاً؟',
            answer:
              'يعمل الخط 19 عادة من 6:00 صباحاً حتى نحو 9:30 مساءً. للرحلات المتأخرة بعد التاسعة مساءً يُنصح بالتاكسي الرسمي أو النقل الخاص.',
          },
          {
            question: 'هل يمكن للتاكسي توصيلي حتى باب الرياض؟',
            answer:
              'فقط إذا كان الرياض يطل مباشرة على شارع رئيسي. معظم الرياضات تقع داخل أزقة للمشاة، لذا تتوقف المركبات عند أقرب باب.',
          },
          {
            question: 'هل يمكن دفع ثمن الحافلة أو التاكسي بالبطاقة البنكية؟',
            answer:
              'حافلة 19 وسيارات التاكسي تعتمد على الدفع النقدي بالدرهم المغربي. إذا فضّلت الدفع بالبطاقة، احجز نقلاً خاصاً عبر الإنترنت مسبقاً.',
          },
        ],
      },
    },
  },
];
