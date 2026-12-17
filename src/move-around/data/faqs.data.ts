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
    cityId: 'agadir',
    cityName: 'Agadir',
    transitHighlight: 'Alsa Bus · Orange Petit Taxis · Airport Shuttle',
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
      'Marrakech is currently live with 180+ researched neighborhood-to-neighborhood routes, official petit taxi meter tariffs, ride-app pickup advice, and Hafila bus details. Dedicated city transport profiles for Casablanca, Fès, Tangier, Rabat, Agadir, and Essaouira are being added next.',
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
};

export function getMoveAroundFaqs(cityId?: string): MoveAroundFaqItem[] {
  if (!cityId) return MOVE_AROUND_MOROCCO_FAQS;
  const key = cityId.trim().toLowerCase();
  return MOVE_AROUND_CITY_FAQS[key] ?? MOVE_AROUND_MOROCCO_FAQS;
}
