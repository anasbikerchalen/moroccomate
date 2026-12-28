export interface MoveAroundFaqItem {
  question: string;
  answer: string;
}

export interface UpcomingMoveAroundCity {
  cityId: string;
  cityName: string;
  transitHighlight: string;
}

export const UPCOMING_MOROCCO_CITIES: UpcomingMoveAroundCity[] = [
  {
    cityId: 'casablanca',
    cityName: 'Casablanca',
    transitHighlight: 'Tramway · Red Petit Taxis · Casa-Voyageurs Rail',
  },
  {
    cityId: 'fes',
    cityName: 'Fès',
    transitHighlight: 'Red Petit Taxis · Car-Free Medina Gates',
  },
  {
    cityId: 'tangier',
    cityName: 'Tangier',
    transitHighlight: 'Al Boraq Rail · Tangier Ville Port · Taxis',
  },
  {
    cityId: 'rabat',
    cityName: 'Rabat',
    transitHighlight: 'Rabat-Salé Tramway · Blue Petit Taxis',
  },
  {
    cityId: 'essaouira',
    cityName: 'Essaouira',
    transitHighlight: 'Blue Petit Taxis · Walkable Coastal Medina',
  },
];

export const MOVE_AROUND_MOROCCO_FAQS: MoveAroundFaqItem[] = [
  {
    question: 'How do petit taxis and grand taxis work in Morocco?',
    answer:
      'Petit taxis operate inside city limits for up to 3 passengers, use distinct city colors (such as beige in Marrakech or red in Casablanca and Fès), and are legally required to run a meter. Grand taxis handle longer suburban routes, airports, and intercity transfers on shared per-seat or private flat fares.',
  },
  {
    question: 'Which ride-hailing apps work in Moroccan cities?',
    answer:
      'inDrive, Careem, Roby, and licensed Uber operate across selected Moroccan cities, though coverage and pickup rules vary locally. In dense historic centers, set pickup pins one or two blocks away from official taxi ranks to avoid disputes.',
  },
  {
    question: 'How do travelers get between major cities in Morocco?',
    answer:
      'ONCF national trains link Tangier, Rabat, Casablanca, Fès, Meknès, and Marrakech—including the high-speed Al Boraq line along the Atlantic north. For coastal or mountain destinations without rail (such as Chefchaouen, Essaouira, or Ouarzazate), CTM and Supratours coaches provide reserved air-conditioned service.',
  },
  {
    question: 'Can taxis and cars drop passengers inside historic Moroccan medinas?',
    answer:
      'Most historic Moroccan medinas are car-free pedestrian networks. Taxis and ride-hailing vehicles drop passengers at major perimeter gates or outer squares, followed by a short 2 to 10 minute walk to riads, restaurants, and souks.',
  },
  {
    question: 'Which Moroccan cities currently have live neighborhood routes in Move Around?',
    answer:
      'Marrakech (325 researched routes) and Agadir (153 researched routes, including 33 AGA Airport and Bus Station transfers) are currently live with official petit taxi meter rules, ride-app pickup advice, and local bus networks. Dedicated city transport guides for Casablanca, Fès, Tangier, Rabat, and Essaouira are being added next.',
  },
  {
    question: 'Where do I book ONCF train, Al Boraq, CTM, and Supratours tickets?',
    answer:
      'Book Al Boraq and ONCF intercity rail directly on oncf-voyages.ma. Book highway coaches on ctm.ma or supratours.ma—and carry 5–10 MAD in cash per checked suitcase for bus luggage tags at the terminal.',
  },
];

export const MOVE_AROUND_CITY_FAQS: Record<string, MoveAroundFaqItem[]> = {
  marrakech: [
    {
      question: 'How much does a petit taxi cost in Marrakech and how do I get the meter?',
      answer:
        'Beige Marrakech petit taxis start at 2.50 MAD on the meter with an official minimum fare of 7 MAD during the day (06:00–20:00) and about 10.50 MAD at night (+50% tariff from 20:00 to 06:00). Skip parked cabs at Jemaa el-Fna or Koutoubia ranks, walk 100 meters onto a moving avenue, and say "Compteur, afak" before closing the door.',
    },
    {
      question: 'Do inDrive, Uber, Careem, or Roby work in Marrakech?',
      answer:
        'Yes, with important local differences: inDrive is the most active app (usually 15–30 MAD for short edge-of-Medina hops, set pickup 1–2 blocks away from official taxi ranks); Uber operates with licensed transport partners at higher upfront rates; Roby dispatches metered beige taxis plus a ~15 MAD booking fee; and Careem availability is patchy.',
    },
    {
      question: 'What is the cheapest way from Marrakech Menara Airport (RAK) to the city center?',
      answer:
        'Hafila Airport Shuttle Line 19 costs 30 MAD and runs between Menara Airport, Guéliz, Bab Doukkala, and Arset El Bilk beside Jemaa el-Fna. Official fixed-rate airport taxis cost 70–150 MAD by day (+50% at night) depending on destination.',
    },
    {
      question: 'Where do intercity buses depart in Marrakech now?',
      answer:
        'As of July 2026, main intercity coaches moved from the old Bab Doukkala terminal to the new Gare Routière d’Al Azzouzia about 12 km northwest of the Medina. CTM and Supratours coach offices also operate near the Marrakech ONCF railway station in Guéliz.',
    },
    {
      question: 'Can a taxi take me directly to my riad inside the Marrakech Medina?',
      answer:
        'Most inner Medina alleys in Mouassine, the souks, and inner Mellah are closed to cars. Taxis drop guests at perimeter gates and squares such as Arset El Bilk (Koutoubia), Bab Doukkala, Dar El Bacha, Place des Ferblantiers, or Bab Agnaou, leaving a 2–10 minute walk (or 20–30 MAD handcart porter for heavy luggage).',
    },
  ],
  agadir: [
    {
      question: 'How do I get from Agadir Al Massira Airport (AGA) to the beach or city center?',
      answer:
        'Orange petit taxis cannot pick up arrivals at AGA Airport. Use an official fixed-rate white/cream grand taxi (~200–220 MAD per car to central Agadir, confirming it covers the whole car), the AE Aerobus shuttle (50 MAD one-way / 80 MAD round trip to Vallée des Oiseaux), or a pre-booked private transfer for families, surfboards, or late arrivals.',
    },
    {
      question: 'How much does an orange petit taxi cost in Agadir?',
      answer:
        'Orange petit taxis carry up to 3 passengers inside city limits on a meter (standard city hops ~15–30 MAD by day, with a legal +50% night surcharge from 20:00 to 06:00). Skip parked cabs outside beachfront hotels and Marina Agadir if they refuse the meter—wave down a moving taxi and say "Chaal el-countour, afak."',
    },
    {
      question: 'How does the Amalway BHNS Busway and ALSA bus network work in Agadir?',
      answer:
        'The dedicated Amalway BHNS Busway (~5 MAD, replacing legacy line L22) runs along traffic-free lanes from Le Port and La Marina through Mohammed V, Place Al Amal, Souk El Had, Dakhla, Salam, and Al Houda to Tikiouine. Regular ALSA buses cost 4.00–5.50 MAD cash (or ~3.60 MAD with a 15 MAD reloadable Ikhlas card).',
    },
    {
      question: 'Do inDrive, Uber, or Roby work in Agadir?',
      answer:
        'Yes. inDrive is the most widely used app (cash bidding—step 1–2 blocks away from official taxi ranks before ordering), Roby dispatches official metered orange taxis plus a small booking fee, and Uber (UberX / UberXL) operates with licensed drivers and upfront card pricing.',
    },
    {
      question: 'How should I get back to central Agadir from Anza Plage or Tikiouine at night?',
      answer:
        'After 20:00, orange petit taxis are less frequent in outer districts like Anza Plage, Tikiouine, Al Wifaq, Tilila, and Al Houda. Book inDrive, Roby, or Uber, or check the Amalway BHNS Busway if you are traveling along the eastern corridor.',
    },
  ],
};

export function getMoveAroundFaqs(cityId?: string): MoveAroundFaqItem[] {
  if (!cityId) return MOVE_AROUND_MOROCCO_FAQS;
  const key = cityId.trim().toLowerCase();
  return MOVE_AROUND_CITY_FAQS[key] ?? MOVE_AROUND_MOROCCO_FAQS;
}
