export const TRANSPORT_HUBS = [
  'Casablanca',
  'Marrakech',
  'Rabat',
  'Tangier',
  'Fès',
  'Meknès',
  'Agadir',
  'Essaouira',
  'Taghazout',
  'Chefchaouen',
  'Ouarzazate',
  'Merzouga',
  'Zagora',
] as const;

export type TransportHub = (typeof TRANSPORT_HUBS)[number];

export type IntercityMode = 'al-boraq' | 'oncf' | 'ctm' | 'grand-taxi';

export interface HubMeta {
  name: TransportHub;
  group: 'rail' | 'coast' | 'atlas-north-desert';
  cue: string;
  liveCityPath?: string;
}

export const HUB_METADATA: Record<TransportHub, HubMeta> = {
  Casablanca: { name: 'Casablanca', group: 'rail', cue: 'Casa Voyageurs · Casa Port · Al Boraq' },
  Marrakech: {
    name: 'Marrakech',
    group: 'rail',
    cue: 'ONCF station · CTM & Supratours (Guéliz)',
    liveCityPath: '/move-around/marrakech',
  },
  Rabat: { name: 'Rabat', group: 'rail', cue: 'Rabat Ville · Rabat Agdal (Al Boraq)' },
  Tangier: { name: 'Tangier', group: 'rail', cue: 'Tangier Ville · Al Boraq · Port' },
  Fès: { name: 'Fès', group: 'rail', cue: 'Fès Ville ONCF · CTM terminal' },
  Meknès: { name: 'Meknès', group: 'rail', cue: 'Meknès Ville · El Amir Abdelkader' },
  Agadir: {
    name: 'Agadir',
    group: 'coast',
    cue: 'CTM / Bus station · No passenger rail yet',
    liveCityPath: '/move-around/agadir',
  },
  Essaouira: { name: 'Essaouira', group: 'coast', cue: 'Supratours & CTM near Medina wall' },
  Taghazout: { name: 'Taghazout', group: 'coast', cue: 'Surf village · Bus L32 & Grand Taxi' },
  Chefchaouen: { name: 'Chefchaouen', group: 'atlas-north-desert', cue: 'Rif Mountains · CTM & Grand Taxi' },
  Ouarzazate: { name: 'Ouarzazate', group: 'atlas-north-desert', cue: 'Atlas gateway · CTM & Supratours' },
  Merzouga: { name: 'Merzouga', group: 'atlas-north-desert', cue: 'Erg Chebbi dunes · Supratours / Tours' },
  Zagora: { name: 'Zagora', group: 'atlas-north-desert', cue: 'Draa Valley · CTM / 2-day tours' },
};

export interface BookingLink {
  label: string;
  url: string;
}

export type TravelOptionMode =
  | 'al-boraq'
  | 'oncf'
  | 'ctm'
  | 'supratours'
  | 'local-bus'
  | 'grand-taxi'
  | 'private-transfer'
  | 'rental-car'
  | 'flight'
  | 'tour';

export interface TravelOption {
  mode: TravelOptionMode;
  operator: string;
  duration: string;
  priceMad: string;
  stations: string;
  luggageNote?: string;
  bookingLinks?: BookingLink[];
  notes?: string;
  badge?: 'Best Overall' | 'Cheapest' | 'Fastest';
}

export interface ScamWarning {
  scope: string;
  title: string;
  detail: string;
}

export interface RouteSource {
  label: string;
  url: string;
  kind: 'official' | 'community';
}

export interface IntercityRoute {
  from: TransportHub;
  to: TransportHub;
  mode: IntercityMode;
  modeLabel: string;
  duration: string;
  priceMad: string;
  stations: string;
  luggageNote?: string;
  bookingLinks: BookingLink[];
  tip: string;
  /** Direction-specific tip when traveling from `to` back to `from`. */
  tipReverse?: string;
  /** Quick picks & enriched multi-option breakdown (added pack-by-pack). */
  bestOverall?: string;
  cheapest?: string;
  fastest?: string;
  options?: TravelOption[];
  warnings?: ScamWarning[];
  sources?: RouteSource[];
  verifiedDate?: string;
}

const ONCF_LINK: BookingLink = { label: 'ONCF (oncf-voyages.ma)', url: 'https://www.oncf-voyages.ma/' };
const CTM_LINK: BookingLink = { label: 'CTM (ctm.ma)', url: 'https://ctm.ma/' };
const SUPRATOURS_LINK: BookingLink = { label: 'Supratours (supratours.ma)', url: 'https://www.supratours.ma/' };
const ADM_LINK: BookingLink = { label: 'ADM Tolls (adm.co.ma)', url: 'https://www.adm.co.ma/' };
const RAM_LINK: BookingLink = { label: 'Royal Air Maroc', url: 'https://www.royalairmaroc.com/' };

const SOURCE_ONCF: RouteSource = { label: 'ONCF Voyages', url: 'https://www.oncf-voyages.ma/', kind: 'official' };
const SOURCE_CTM: RouteSource = { label: 'CTM', url: 'https://ctm.ma/', kind: 'official' };
const SOURCE_SUPRATOURS: RouteSource = { label: 'Supratours', url: 'https://www.supratours.ma/', kind: 'official' };
const SOURCE_ADM: RouteSource = { label: 'ADM Tolls', url: 'https://www.adm.co.ma/', kind: 'official' };
const SOURCE_REDDIT_STATIONS: RouteSource = {
  label: 'r/Morocco & r/travel reports',
  url: 'https://www.reddit.com/r/Morocco/',
  kind: 'community',
};

export const INTERCITY_ROUTES: IntercityRoute[] = [
  // --- Al Boraq High-Speed Rail ---
  {
    from: 'Tangier',
    to: 'Casablanca',
    mode: 'al-boraq',
    modeLabel: 'Al Boraq High-Speed Train',
    duration: '2h 10m',
    priceMad: '89–295 MAD',
    stations: 'Tangier Ville ↔ Casa Voyageurs (stops: Kenitra, Rabat Agdal)',
    luggageNote: 'Large luggage racks at carriage ends; no extra bag fee.',
    bookingLinks: [ONCF_LINK],
    tip: 'Book 7+ days early on oncf-voyages.ma for Yalla Al Boraq promos (89 MAD 2nd / 129 MAD 1st). Heading south, Rabat Agdal comes before Casa Voyageurs.',
    tipReverse: 'Book 7+ days early for Yalla Al Boraq promos (from 89 MAD). Depart from Casa Voyageurs (not Casa Port) for direct Al Boraq.',
    bestOverall: 'Al Boraq high-speed train (2h 10m)',
    cheapest: 'Yalla Al Boraq promo (89 MAD) or local bus (90–130 MAD)',
    fastest: 'Al Boraq (2h 10m station-to-station)',
    verifiedDate: '2026-12-27',
    options: [
      {
        mode: 'al-boraq',
        operator: 'Al Boraq (ONCF)',
        duration: '2h 10m',
        priceMad: '89 MAD promo · 149–295 MAD (2nd) · 229–300+ MAD (1st)',
        stations: 'Tangier Ville ↔ Casa Voyageurs (via Kenitra, Rabat Agdal)',
        luggageNote: 'Free racks at carriage ends.',
        bookingLinks: [ONCF_LINK],
        notes: 'Yalla promo starts at 89 MAD if booked 7+ days ahead (non-refundable).',
        badge: 'Best Overall',
      },
      {
        mode: 'oncf',
        operator: 'ONCF Classic / Night Train',
        duration: '4h 45m – 5h 30m',
        priceMad: '110–185 MAD',
        stations: 'Tangier Ville ↔ Casa Voyageurs',
        luggageNote: 'No extra luggage fee.',
        bookingLinks: [ONCF_LINK],
        notes: 'Slower backup when Al Boraq peaks on weekends or holidays.',
      },
      {
        mode: 'ctm',
        operator: 'CTM Coach',
        duration: '5h 00m – 6h 00m',
        priceMad: '135–150+ MAD',
        stations: 'Tangier CTM ↔ Casa CTM',
        luggageNote: 'Arrive 30m early; hold bag fee ~5–20 MAD cash.',
        bookingLinks: [CTM_LINK],
        notes: 'Clean private terminal; keep your luggage claim sticker.',
      },
      {
        mode: 'local-bus',
        operator: 'Gare Routière / Regional Bus',
        duration: '5h 30m – 6h 30m',
        priceMad: '90–130 MAD',
        stations: 'Tangier Gare Routière ↔ Casa Ouled Ziane',
        luggageNote: 'Small cash fee per checked bag.',
        notes: 'Cheaper walk-up option, but Ouled Ziane is busy with heavy tout activity.',
        badge: 'Cheapest',
      },
      {
        mode: 'private-transfer',
        operator: 'Private Car / Whole Grand Taxi',
        duration: '3h 30m – 4h 00m',
        priceMad: '1,800–2,500 MAD (whole car)',
        stations: 'Door-to-door',
        notes: 'Only worth it for families/groups with heavy luggage or late-night arrivals.',
      },
      {
        mode: 'rental-car',
        operator: 'Rental Car (A5/A1 motorway)',
        duration: '3h 30m – 4h 00m',
        priceMad: 'Toll 107–117 MAD + fuel',
        stations: '~340 km via Rabat & Kenitra',
        bookingLinks: [ADM_LINK],
        notes: 'Pay ADM tolls by cash, card, or Jawaz tag.',
      },
      {
        mode: 'flight',
        operator: 'Royal Air Maroc',
        duration: '55m – 1h (air) · 3h+ total',
        priceMad: '~700–1,500 MAD',
        stations: 'Tangier (TNG) ↔ Casablanca (CMN)',
        bookingLinks: [RAM_LINK],
        notes: 'CMN airport is ~45m outside Casa center; Al Boraq usually wins door-to-door.',
      },
    ],
    warnings: [
      {
        scope: 'Casablanca station',
        title: 'Do not go to Casa Port for Al Boraq',
        detail: 'Al Boraq stops strictly at Casa Voyageurs, not Casa Port.',
      },
      {
        scope: 'Tangier Ville',
        title: 'Taxi drivers outside the exit refusing meters',
        detail: 'Travelers on r/Morocco report taxis queuing at Tangier Ville quoting inflated flat fares ("compteur cassé"). Walk 50–100 m past the rank or use inDrive/Careem.',
      },
      {
        scope: 'Casablanca Ouled Ziane',
        title: 'Aggressive touts & fake cancellations',
        detail: 'Do not let strangers grab your bags or tell you buses stopped running to push you into unmarked private cars. Prefer CTM or ONCF.',
      },
    ],
    sources: [SOURCE_ONCF, SOURCE_CTM, SOURCE_ADM, SOURCE_REDDIT_STATIONS],
  },
  {
    from: 'Tangier',
    to: 'Rabat',
    mode: 'al-boraq',
    modeLabel: 'Al Boraq High-Speed Train',
    duration: '1h 20m',
    priceMad: '89–230 MAD',
    stations: 'Tangier Ville ↔ Rabat Agdal',
    luggageNote: 'Free overhead and end-of-car luggage racks.',
    bookingLinks: [ONCF_LINK],
    tip: 'Fastest corridor in Morocco. Al Boraq stops at Rabat Agdal—about 10 minutes by tram or taxi to the Medina.',
    tipReverse: 'Depart from Rabat Agdal (not Rabat Ville) for Al Boraq trains north to Tangier Ville.',
    bestOverall: 'Al Boraq high-speed train (1h 20m)',
    cheapest: 'Yalla Al Boraq promo (89 MAD) or ONCF classic train (90–145 MAD)',
    fastest: 'Al Boraq (1h 20m)',
    verifiedDate: '2026-12-27',
    options: [
      {
        mode: 'al-boraq',
        operator: 'Al Boraq (ONCF)',
        duration: '1h 20m',
        priceMad: '89 MAD promo · 110–230 MAD (2nd) · 180–250 MAD (1st)',
        stations: 'Tangier Ville ↔ Rabat Agdal',
        luggageNote: 'Free overhead & end-of-car racks.',
        bookingLinks: [ONCF_LINK],
        notes: 'Book 7+ days ahead for the 89 MAD Yalla promo fare.',
        badge: 'Best Overall',
      },
      {
        mode: 'oncf',
        operator: 'ONCF Classic Train',
        duration: '3h 00m – 3h 40m',
        priceMad: '90–145 MAD',
        stations: 'Tangier Ville ↔ Rabat Ville / Rabat Agdal',
        luggageNote: 'No extra luggage fee.',
        bookingLinks: [ONCF_LINK],
        notes: 'Stops at Rabat Ville, which is closer to the Medina and Kasbah.',
      },
      {
        mode: 'ctm',
        operator: 'CTM Coach',
        duration: '4h 00m – 4h 30m',
        priceMad: '95–135 MAD',
        stations: 'Tangier CTM ↔ Rabat Kamra',
        luggageNote: 'Check in hold bags 30m early (~5–20 MAD cash).',
        bookingLinks: [CTM_LINK],
        notes: 'Good backup if all Al Boraq seats are sold out on peak days.',
      },
      {
        mode: 'private-transfer',
        operator: 'Private Car / Whole Grand Taxi',
        duration: '2h 45m – 3h 15m',
        priceMad: '1,500–2,000 MAD (whole car)',
        stations: 'Door-to-door',
        notes: 'Best only for groups, late arrivals, or hotel-to-hotel luggage.',
      },
      {
        mode: 'rental-car',
        operator: 'Rental Car (A5 motorway)',
        duration: '2h 45m – 3h 15m',
        priceMad: 'Toll 82–92 MAD + fuel',
        stations: '~250 km via Kenitra',
        bookingLinks: [ADM_LINK],
        notes: 'Smooth toll motorway; watch posted speed-camera limits.',
      },
    ],
    warnings: [
      {
        scope: 'Rabat station',
        title: 'Al Boraq skips Rabat Ville',
        detail: 'Al Boraq stops at Rabat Agdal only. Take the tram (~10 min) or a metered petit taxi to reach the Medina.',
      },
      {
        scope: 'Tangier Ville taxis',
        title: 'Meter refusal at station exit',
        detail: 'Drivers queuing at Tangier Ville often refuse the meter for tourists. Say "Compteur, s\'il vous plaît", walk a block away, or use inDrive/Careem.',
      },
      {
        scope: 'Rabat Kamra',
        title: 'Ignore unofficial taxi touts',
        detail: 'Rabat taxis are generally more honest than Tangier or Marrakech, but still ignore anyone shouting taxi offers inside Kamra bus station.',
      },
    ],
    sources: [SOURCE_ONCF, SOURCE_CTM, SOURCE_ADM, SOURCE_REDDIT_STATIONS],
  },

  // --- ONCF Intercity & Regional Trains ---
  {
    from: 'Casablanca',
    to: 'Rabat',
    mode: 'oncf',
    modeLabel: 'ONCF TNR Regional Train',
    duration: '55m – 1h 05m',
    priceMad: '40–90 MAD',
    stations: 'Casa Port / Casa Voyageurs ↔ Rabat Ville / Rabat Agdal',
    bookingLinks: [ONCF_LINK],
    tip: 'Runs roughly every 30 minutes all day. Rabat Ville is closest to the Medina and Kasbah of the Udayas.',
    bestOverall: 'ONCF TNR regional train (~every 30 min)',
    cheapest: 'CTM coach (35–50 MAD) or TNR 2nd class (40–50 MAD)',
    fastest: 'ONCF TNR / Al Boraq (50m–1h)',
    verifiedDate: '2026-12-27',
    options: [
      {
        mode: 'oncf',
        operator: 'ONCF TNR Regional Train',
        duration: '55m – 1h 05m',
        priceMad: '40–50 MAD (2nd) · 60–90 MAD (1st)',
        stations: 'Casa Port / Casa Voyageurs ↔ Rabat Ville / Rabat Agdal',
        luggageNote: 'Carry-on and suitcases go on racks; no fee.',
        bookingLinks: [ONCF_LINK],
        notes: 'Frequent departures all day; no need to book weeks ahead.',
        badge: 'Best Overall',
      },
      {
        mode: 'ctm',
        operator: 'CTM Coach',
        duration: '1h 00m – 1h 15m',
        priceMad: '35–50 MAD',
        stations: 'Casa CTM ↔ Rabat Kamra',
        luggageNote: 'Small cash fee (~5–20 MAD) for hold luggage.',
        bookingLinks: [CTM_LINK],
        notes: 'Slightly cheaper if you are staying right next to a CTM office.',
        badge: 'Cheapest',
      },
      {
        mode: 'grand-taxi',
        operator: 'Shared Grand Taxi',
        duration: '1h 00m – 1h 15m',
        priceMad: '40–60 MAD / seat · 300–400 MAD whole car',
        stations: 'Designated city Grand Taxi ranks',
        notes: 'Leaves when all 6 passenger seats are full; buy extra seats for privacy.',
      },
      {
        mode: 'private-transfer',
        operator: 'Private Car / Minivan',
        duration: '1h 00m – 1h 30m',
        priceMad: '700–1,100 MAD (sedan) · 1,000–1,300 MAD (van)',
        stations: 'Door-to-door',
        notes: 'Mostly useful for airport pickups or groups with heavy bags.',
      },
      {
        mode: 'rental-car',
        operator: 'Rental Car (A1 motorway)',
        duration: '1h 00m – 1h 20m',
        priceMad: 'Toll 23–25 MAD + fuel',
        stations: '~90 km coastal highway',
        bookingLinks: [ADM_LINK],
        notes: 'Expect heavy commuter traffic entering Casablanca or Rabat.',
      },
    ],
    warnings: [
      {
        scope: 'Casa Voyageurs',
        title: 'Flat-rate taxi markups outside the doors',
        detail: 'Metered petit taxis in Casablanca are normally fair, except opportunistic drivers outside Casa Voyageurs quoting 80–100 MAD for a 15–30 MAD ride.',
      },
      {
        scope: 'Rabat stop choice',
        title: 'Pick Rabat Ville for the Medina',
        detail: 'Rabat Ville drops you right beside central Rabat and the Medina; Rabat Agdal is further south in the modern district.',
      },
      {
        scope: 'Grand Taxis',
        title: 'Confirm per-seat vs. whole-car fare',
        detail: 'Before loading luggage, confirm clearly whether the quoted MAD amount is per seat (40–60 MAD) or for the entire vehicle.',
      },
    ],
    sources: [SOURCE_ONCF, SOURCE_CTM, SOURCE_ADM, SOURCE_REDDIT_STATIONS],
  },
  {
    from: 'Casablanca',
    to: 'Marrakech',
    mode: 'oncf',
    modeLabel: 'ONCF Atlas Direct Train',
    duration: '2h 40m',
    priceMad: '49–270 MAD',
    stations: 'Casa Voyageurs ↔ Marrakech Station (Guéliz)',
    luggageNote: 'First class guarantees a reserved numbered seat; great on weekends.',
    bookingLinks: [ONCF_LINK],
    tip: 'Al Boraq does not serve Marrakech yet—take the direct Al Atlas train from Casa Voyageurs. Book early for Yalla promos from 49 MAD.',
    tipReverse: 'Trains leave from Marrakech Station in Guéliz (~10–15 min taxi from the Medina). Walk off the forecourt or use an app for fair taxi fares.',
    bestOverall: 'ONCF Al Atlas direct train (2h 40m)',
    cheapest: 'Yalla Al Atlas promo (49 MAD) or local bus (75–100 MAD)',
    fastest: 'ONCF Al Atlas train (2h 40m) or car (~2h 30m)',
    verifiedDate: '2026-12-27',
    options: [
      {
        mode: 'oncf',
        operator: 'ONCF Al Atlas Direct Train',
        duration: '2h 40m – 3h 00m',
        priceMad: '49 MAD promo · 95–150 MAD (2nd) · 120–270 MAD (1st)',
        stations: 'Casa Voyageurs ↔ Marrakech Station (Guéliz)',
        luggageNote: 'No extra bag fee; 1st class assigns numbered seats.',
        bookingLinks: [ONCF_LINK],
        notes: 'Comfortable and avoids city traffic. Reserve early on Fri–Sun.',
        badge: 'Best Overall',
      },
      {
        mode: 'ctm',
        operator: 'CTM / Supratours Coach',
        duration: '3h 00m – 3h 30m',
        priceMad: '95–130 MAD',
        stations: 'Casa CTM / Supratours ↔ Marrakech Guéliz / Al Azzouzia',
        luggageNote: 'Check bags 30m early (~5–20 MAD cash); keep claim ticket.',
        bookingLinks: [CTM_LINK, SUPRATOURS_LINK],
        notes: 'Reliable backup when trains fill up.',
      },
      {
        mode: 'local-bus',
        operator: 'Gare Routière / Local Bus',
        duration: '3h 30m – 4h 00m',
        priceMad: '75–100 MAD',
        stations: 'Casa Ouled Ziane ↔ Bab Doukkala / Al Azzouzia',
        notes: 'Budget walk-up coaches, but Ouled Ziane has aggressive touts.',
        badge: 'Cheapest',
      },
      {
        mode: 'private-transfer',
        operator: 'Private Car / Minivan',
        duration: '2h 30m – 3h 00m',
        priceMad: '1,100–1,400 MAD (sedan) · 1,400–1,800 MAD (van)',
        stations: 'Door-to-door (drops at nearest Medina gate)',
        notes: 'Popular directly from CMN airport to Marrakech riads.',
      },
      {
        mode: 'rental-car',
        operator: 'Rental Car (A3 motorway)',
        duration: '~2h 30m',
        priceMad: 'Toll 80–89 MAD + fuel',
        stations: '~240 km straight motorway',
        bookingLinks: [ADM_LINK],
        notes: 'Smooth toll road; frequent speed-camera checks.',
        badge: 'Fastest',
      },
      {
        mode: 'flight',
        operator: 'Royal Air Maroc',
        duration: '55m (air) · 3h+ total',
        priceMad: '~850–1,200 MAD',
        stations: 'Casablanca (CMN) ↔ Marrakech (RAK)',
        bookingLinks: [RAM_LINK],
        notes: 'Usually slower and pricier than the direct train once airport transfers are added.',
      },
    ],
    warnings: [
      {
        scope: 'Marrakech Station',
        title: 'Heavy taxi meter refusal ("taxi mafia")',
        detail: 'Reddit travelers consistently warn Marrakech Station taxis refuse the meter, cover it up, or charge fake night rates. Walk 50–100 m past the rank or book inDrive/Careem.',
      },
      {
        scope: 'Casablanca Ouled Ziane',
        title: 'Avoid touts & private-car diversions',
        detail: 'Hold onto your bags and walk straight to official desks. Ignore anyone claiming buses are cancelled.',
      },
      {
        scope: 'Train type',
        title: 'No Al Boraq to Marrakech yet',
        detail: 'High-speed trains end at Casablanca; board the regular Al Atlas train from Casa Voyageurs.',
      },
    ],
    sources: [SOURCE_ONCF, SOURCE_CTM, SOURCE_SUPRATOURS, SOURCE_ADM, SOURCE_REDDIT_STATIONS],
  },
  {
    from: 'Marrakech',
    to: 'Rabat',
    mode: 'oncf',
    modeLabel: 'ONCF Direct Train',
    duration: '3h 40m – 3h 55m',
    priceMad: '89–300 MAD',
    stations: 'Marrakech Station ↔ Rabat Agdal / Rabat Ville',
    luggageNote: 'No extra luggage fee; reserve 1st class on Friday–Sunday.',
    bookingLinks: [ONCF_LINK],
    tip: 'Direct air-conditioned Al Atlas trains run multiple times daily without changing in Casablanca.',
    bestOverall: 'ONCF direct Al Atlas train (3h 40m–3h 55m)',
    cheapest: 'ONCF promo (~89 MAD) or local bus (100–130 MAD)',
    fastest: 'ONCF direct train (3h 40m–3h 55m)',
    verifiedDate: '2026-12-27',
    options: [
      {
        mode: 'oncf',
        operator: 'ONCF Direct Al Atlas Train',
        duration: '3h 40m – 3h 55m',
        priceMad: '~89 MAD promo · 110–160 MAD (2nd) · 160–300 MAD (1st)',
        stations: 'Marrakech Station ↔ Rabat Agdal / Rabat Ville',
        luggageNote: 'No extra bag fee; 1st class recommended Fri–Sun.',
        bookingLinks: [ONCF_LINK],
        notes: 'No train change needed in Casablanca.',
        badge: 'Best Overall',
      },
      {
        mode: 'ctm',
        operator: 'CTM Coach',
        duration: '4h 00m – 4h 30m',
        priceMad: '150+ MAD',
        stations: 'Marrakech CTM ↔ Rabat Kamra',
        luggageNote: 'Check bags 30m early (~5–20 MAD cash).',
        bookingLinks: [CTM_LINK],
        notes: 'Higher comfort classes (Confort Plus) cost slightly more.',
      },
      {
        mode: 'local-bus',
        operator: 'Gare Routière / Local Bus',
        duration: '4h 30m – 5h 00m',
        priceMad: '100–130 MAD',
        stations: 'Al Azzouzia / Bab Doukkala ↔ Rabat Kamra',
        notes: 'Lower comfort; keep valuables close when boarding.',
        badge: 'Cheapest',
      },
      {
        mode: 'private-transfer',
        operator: 'Private Car / Whole Grand Taxi',
        duration: '3h 30m – 4h 00m',
        priceMad: '1,500–2,200 MAD (whole car)',
        stations: 'Door-to-door',
        notes: 'Practical only for larger groups or tight schedules.',
      },
      {
        mode: 'rental-car',
        operator: 'Rental Car (A3 + A1 motorways)',
        duration: '3h 30m – 4h 00m',
        priceMad: 'Toll 105–115 MAD + fuel',
        stations: '~330 km past Casablanca',
        bookingLinks: [ADM_LINK],
        notes: 'Easy highway driving; watch rush-hour traffic near Casablanca.',
      },
    ],
    warnings: [
      {
        scope: 'Marrakech departure',
        title: 'Watch out for station taxis & touts',
        detail: 'Arrive early and use the meter or an app to reach Marrakech Station in Guéliz; avoid fixed inflated offers.',
      },
      {
        scope: 'Rabat stop choice',
        title: 'Get off at Rabat Ville for the Medina',
        detail: 'Use Rabat Ville for old-city sights, or Rabat Agdal if connecting onto Al Boraq north.',
      },
      {
        scope: 'Fake ticket sellers',
        title: 'Verify "sold out" claims online',
        detail: 'Check oncf-voyages.ma or ctm.ma directly rather than buying from unofficial resellers outside stations.',
      },
    ],
    sources: [SOURCE_ONCF, SOURCE_CTM, SOURCE_ADM, SOURCE_REDDIT_STATIONS],
  },
  {
    from: 'Marrakech',
    to: 'Tangier',
    mode: 'oncf',
    modeLabel: 'ONCF Overnight / Transfer via Casa',
    duration: '5h 30m (via Al Boraq) · 9h 30m (night)',
    priceMad: '240–450 MAD',
    stations: 'Marrakech ↔ Casa Voyageurs ↔ Tangier Ville',
    luggageNote: 'Couchette cabins sell out early on the direct night train.',
    bookingLinks: [ONCF_LINK],
    tip: 'Fastest daytime option is Atlas train to Casa Voyageurs, then Al Boraq to Tangier Ville. A direct overnight train also runs nightly.',
  },
  {
    from: 'Marrakech',
    to: 'Fès',
    mode: 'oncf',
    modeLabel: 'ONCF Direct / Via Casablanca',
    duration: '6h 40m – 7h 10m',
    priceMad: '220–360 MAD',
    stations: 'Marrakech ↔ Casa Voyageurs ↔ Fès Ville',
    luggageNote: 'Book 1st class for assigned seating on this long rail day.',
    bookingLinks: [ONCF_LINK],
    tip: 'Comfortable rail link across central Morocco; check oncf-voyages.ma for direct vs quick Casa Voyageurs transfer times.',
  },
  {
    from: 'Casablanca',
    to: 'Fès',
    mode: 'oncf',
    modeLabel: 'ONCF Intercity Train',
    duration: '3h 50m – 4h 05m',
    priceMad: '130–225 MAD',
    stations: 'Casa Voyageurs ↔ Fès Ville (via Rabat & Meknès)',
    bookingLinks: [ONCF_LINK],
    tip: 'Scenic direct train stopping at Rabat Ville and Meknès; arrive 20 minutes early.',
  },
  {
    from: 'Rabat',
    to: 'Fès',
    mode: 'oncf',
    modeLabel: 'ONCF Intercity Train',
    duration: '2h 40m – 2h 55m',
    priceMad: '95–170 MAD',
    stations: 'Rabat Ville / Rabat Agdal ↔ Fès Ville',
    bookingLinks: [ONCF_LINK],
    tip: 'Use Rabat Ville station when staying near the Medina or Kasbah of the Udayas.',
  },
  {
    from: 'Casablanca',
    to: 'Meknès',
    mode: 'oncf',
    modeLabel: 'ONCF Intercity Train',
    duration: '3h 05m – 3h 20m',
    priceMad: '110–185 MAD',
    stations: 'Casa Voyageurs ↔ Meknès Ville / El Amir Abdelkader',
    bookingLinks: [ONCF_LINK],
    tip: 'El Amir Abdelkader station is slightly closer to the historic Medina and Bab Mansour.',
  },
  {
    from: 'Rabat',
    to: 'Meknès',
    mode: 'oncf',
    modeLabel: 'ONCF Intercity Train',
    duration: '1h 55m – 2h 10m',
    priceMad: '70–120 MAD',
    stations: 'Rabat Ville ↔ Meknès Ville / El Amir Abdelkader',
    bookingLinks: [ONCF_LINK],
    tip: 'Easy half-day rail hop linking Rabat with Meknès and Volubilis excursions.',
  },
  {
    from: 'Fès',
    to: 'Meknès',
    mode: 'oncf',
    modeLabel: 'ONCF Train / Shared Grand Taxi',
    duration: '40–50 min',
    priceMad: '24–40 MAD',
    stations: 'Fès Ville ↔ Meknès Ville',
    bookingLinks: [ONCF_LINK],
    tip: 'Frequent trains make Meknès the easiest day trip from Fès (faster and calmer than driving).',
  },
  {
    from: 'Fès',
    to: 'Tangier',
    mode: 'oncf',
    modeLabel: 'ONCF Train (Direct or via Kenitra)',
    duration: '4h 15m – 5h 00m',
    priceMad: '140–245 MAD',
    stations: 'Fès Ville ↔ Tangier Ville',
    bookingLinks: [ONCF_LINK],
    tip: 'Compare direct trains with the Kenitra transfer connecting onto Al Boraq to save time.',
  },

  // --- CTM & Supratours Intercity Coaches ---
  {
    from: 'Marrakech',
    to: 'Essaouira',
    mode: 'ctm',
    modeLabel: 'Supratours / CTM Bus',
    duration: '2h 45m – 3h 00m',
    priceMad: '80–120 MAD',
    stations: 'Marrakech Guéliz offices (separate CTM & Supratours) ↔ Essaouira',
    luggageNote: 'Pay ~5–10 MAD cash per checked bag at the luggage counter.',
    bookingLinks: [SUPRATOURS_LINK, CTM_LINK],
    tip: 'Supratours drops right outside Essaouira’s Bab Doukkala wall; CTM uses a separate station a short walk away.',
  },
  {
    from: 'Marrakech',
    to: 'Agadir',
    mode: 'ctm',
    modeLabel: 'CTM / Supratours Highway Bus',
    duration: '3h 15m – 3h 45m',
    priceMad: '110–160 MAD',
    stations: 'Marrakech (CTM/Supratours Guéliz or Al Azzouzia) ↔ Agadir bus terminal',
    luggageNote: '~5–10 MAD cash per checked bag; surfboards require extra tag.',
    bookingLinks: [CTM_LINK, SUPRATOURS_LINK],
    tip: 'No passenger train reaches Agadir yet—direct air-conditioned coach via the A3 motorway is the easiest choice.',
  },
  {
    from: 'Casablanca',
    to: 'Agadir',
    mode: 'ctm',
    modeLabel: 'CTM / Supratours Express Coach',
    duration: '6h 00m – 6h 45m',
    priceMad: '190–260 MAD',
    stations: 'Casablanca CTM / Casa Voyageurs (Supratours) ↔ Agadir',
    luggageNote: '~5–10 MAD cash luggage fee at check-in desk.',
    bookingLinks: [CTM_LINK, SUPRATOURS_LINK],
    tip: 'Direct highway coaches run day and night; arrive 30 minutes early to tag checked bags.',
  },
  {
    from: 'Casablanca',
    to: 'Essaouira',
    mode: 'ctm',
    modeLabel: 'Supratours / CTM Coach',
    duration: '5h 30m – 6h 15m',
    priceMad: '160–220 MAD',
    stations: 'Casablanca ↔ Essaouira (often via Marrakech or Safi)',
    luggageNote: '~5–10 MAD cash per checked bag.',
    bookingLinks: [SUPRATOURS_LINK, CTM_LINK],
    tip: 'Taking the ONCF train to Marrakech then a Supratours bus to Essaouira is often more comfortable.',
  },
  {
    from: 'Tangier',
    to: 'Chefchaouen',
    mode: 'ctm',
    modeLabel: 'CTM Bus / Shared Grand Taxi',
    duration: '2h 15m – 2h 45m',
    priceMad: '60–90 MAD (bus)',
    stations: 'Tangier Gare Routière / CTM ↔ Chefchaouen CTM',
    luggageNote: 'Book CTM online 3–7 days ahead in spring and autumn.',
    bookingLinks: [CTM_LINK],
    tip: 'The Chefchaouen CTM stop is downhill from the Medina—take a petit taxi (~15–20 MAD) uphill with bags.',
  },
  {
    from: 'Fès',
    to: 'Chefchaouen',
    mode: 'ctm',
    modeLabel: 'CTM Coach',
    duration: '4h 00m – 4h 30m',
    priceMad: '85–115 MAD',
    stations: 'Fès CTM terminal ↔ Chefchaouen CTM',
    luggageNote: '~5–10 MAD cash luggage ticket at departure.',
    bookingLinks: [CTM_LINK],
    tip: 'Bring motion-sickness tablets if sensitive to winding Rif Mountain roads.',
  },
  {
    from: 'Rabat',
    to: 'Chefchaouen',
    mode: 'ctm',
    modeLabel: 'CTM Coach',
    duration: '4h 30m – 5h 00m',
    priceMad: '100–140 MAD',
    stations: 'Rabat CTM terminal (Kamra) ↔ Chefchaouen CTM',
    luggageNote: '~5–10 MAD cash luggage fee.',
    bookingLinks: [CTM_LINK],
    tip: 'Seats sell out quickly on weekends—book online in advance rather than waiting at the desk.',
  },
  {
    from: 'Agadir',
    to: 'Essaouira',
    mode: 'ctm',
    modeLabel: 'CTM / Supratours Coastal Bus',
    duration: '3h 15m',
    priceMad: '90–130 MAD',
    stations: 'Agadir CTM / Supratours ↔ Essaouira',
    luggageNote: '~5–10 MAD cash per bag (extra for surfboards).',
    bookingLinks: [CTM_LINK, SUPRATOURS_LINK],
    tip: 'Heading north from Agadir, sit on the left side for Atlantic cliff views.',
    tipReverse: 'Heading south toward Agadir, sit on the right side for Atlantic cliff views.',
  },
  {
    from: 'Marrakech',
    to: 'Ouarzazate',
    mode: 'ctm',
    modeLabel: 'CTM / Supratours Atlas Coach',
    duration: '4h 00m – 4h 30m',
    priceMad: '90–135 MAD',
    stations: 'Marrakech (Guéliz offices / Al Azzouzia) ↔ Ouarzazate',
    luggageNote: '~5–10 MAD cash luggage fee.',
    bookingLinks: [CTM_LINK, SUPRATOURS_LINK],
    tip: 'Crosses the dramatic Tizi n’Tichka High Atlas pass—sit near the front if prone to car sickness.',
  },
  {
    from: 'Marrakech',
    to: 'Merzouga',
    mode: 'ctm',
    modeLabel: 'Supratours Bus / 3-Day Tour',
    duration: '9h 30m – 11h (direct)',
    priceMad: '240–320 MAD (bus)',
    stations: 'Marrakech Supratours (Guéliz) ↔ Merzouga village',
    luggageNote: 'Daily morning departure; bring snacks and water for long mountain stretches.',
    bookingLinks: [SUPRATOURS_LINK],
    tip: 'Most visitors split this route over 3 days via Aït Benhaddou and Dadès Valley instead of one long bus ride.',
  },
  {
    from: 'Fès',
    to: 'Merzouga',
    mode: 'ctm',
    modeLabel: 'Supratours Overnight Bus / Tour',
    duration: '8h 30m – 9h 30m',
    priceMad: '210–280 MAD (bus)',
    stations: 'Fès Supratours ↔ Merzouga',
    luggageNote: 'Pack a warm layer—overnight desert buses and early arrivals can be cold.',
    bookingLinks: [SUPRATOURS_LINK],
    tip: 'Popular overnight coach connecting imperial Fès straight to Erg Chebbi dunes at sunrise.',
  },
  {
    from: 'Marrakech',
    to: 'Zagora',
    mode: 'ctm',
    modeLabel: 'CTM Bus / 2-Day Tour',
    duration: '6h 30m – 7h 30m',
    priceMad: '160–220 MAD (bus)',
    stations: 'Marrakech CTM ↔ Zagora CTM',
    luggageNote: '~5–10 MAD cash luggage fee.',
    bookingLinks: [CTM_LINK],
    tip: 'Shorter desert route from Marrakech via Ouarzazate and Draa Valley, though terrain is flatter and rockier than Merzouga.',
  },
  {
    from: 'Ouarzazate',
    to: 'Merzouga',
    mode: 'ctm',
    modeLabel: 'Supratours Coach',
    duration: '5h 30m – 6h 30m',
    priceMad: '140–190 MAD',
    stations: 'Ouarzazate Supratours ↔ Merzouga',
    bookingLinks: [SUPRATOURS_LINK],
    tip: 'Great mid-route leg if you want to break up the Marrakech–Sahara drive with an overnight in Ouarzazate.',
  },
  {
    from: 'Ouarzazate',
    to: 'Zagora',
    mode: 'ctm',
    modeLabel: 'CTM Bus / Shared Grand Taxi',
    duration: '2h 30m – 3h 00m',
    priceMad: '55–85 MAD (bus)',
    stations: 'Ouarzazate ↔ Zagora (Draa Valley)',
    bookingLinks: [CTM_LINK],
    tip: 'Scenic drive through Draa palm oases; shared grand taxis run more often than CTM.',
  },

  // --- Local Coastal Grand Taxi / Bus Corridors ---
  {
    from: 'Agadir',
    to: 'Taghazout',
    mode: 'grand-taxi',
    modeLabel: 'Shared Grand Taxi / Bus L32',
    duration: '30–40 min',
    priceMad: '10–25 MAD (shared) · 150–250 MAD (private)',
    stations: 'Agadir Boulevard / Grand Taxi stand ↔ Taghazout village road',
    luggageNote: 'Extra small charge may apply if carrying a surfboard bag.',
    bookingLinks: [],
    tip: 'No online booking needed—board ALSA bus L32 along the boulevard or ask a grand taxi stand for a seat to Taghazout.',
  },
  {
    from: 'Taghazout',
    to: 'Essaouira',
    mode: 'grand-taxi',
    modeLabel: 'Direct Coach Stop / Private Taxi',
    duration: '2h 45m – 3h 15m',
    priceMad: '90–140 MAD (bus) · 850–1,200 MAD (private)',
    stations: 'Taghazout highway stop (or via Agadir) ↔ Essaouira',
    luggageNote: 'Pre-confirm surfboard roof-rack fees before agreeing on a private taxi.',
    bookingLinks: [CTM_LINK, SUPRATOURS_LINK],
    tip: 'Popular surfer transfer; check whether your coach boards along the coast road or departs from central Agadir.',
  },
];

export const PETIT_VS_GRAND_TAXI = {
  petit: [
    'Small city cars colored by city (beige in Marrakech, orange in Agadir, red in Casablanca, blue in Rabat).',
    'Maximum 3 passengers per car; stays strictly within city boundaries.',
    'Ask politely for the meter (“Compteur, s’il vous plaît”). If refused, agree on the exact price before stepping in.',
    'Night rates (typically after 20:00) add a 50% meter surcharge.',
  ],
  grand: [
    'Larger white sedans or vans linking neighboring towns, beaches (like Taghazout), and airports.',
    'Runs shared by seat (fixed local fare, leaves when full) or privately (“course privée”).',
    'No meter—always confirm whether the quoted MAD fare is per seat or for the whole vehicle before loading bags.',
  ],
};

export function findIntercityRoute(fromCity: string, toCity: string): {
  route: IntercityRoute;
  isReversed: boolean;
} | null {
  const direct = INTERCITY_ROUTES.find((r) => r.from === fromCity && r.to === toCity);
  if (direct) return { route: direct, isReversed: false };
  const reversed = INTERCITY_ROUTES.find((r) => r.from === toCity && r.to === fromCity);
  if (reversed) return { route: reversed, isReversed: true };
  return null;
}

export function getIntercityTip(route: IntercityRoute, isReversed: boolean): string {
  return isReversed && route.tipReverse ? route.tipReverse : route.tip;
}

export function getTransferSuggestion(fromCity: string, toCity: string): {
  viaCity: TransportHub;
  summary: string;
} {
  const southOrDesert: string[] = ['Agadir', 'Taghazout', 'Essaouira', 'Ouarzazate', 'Merzouga', 'Zagora'];
  const northOrRif: string[] = ['Tangier', 'Chefchaouen'];

  if (fromCity === 'Taghazout' || toCity === 'Taghazout') {
    return {
      viaCity: 'Agadir',
      summary: `Take Bus L32 or a grand taxi between Taghazout and Agadir (30–40 min), then connect onward by CTM or Supratours coach.`,
    };
  }
  if (fromCity === 'Zagora' || toCity === 'Zagora') {
    return {
      viaCity: 'Ouarzazate',
      summary: `Travel between Zagora and Ouarzazate by CTM or shared grand taxi, then connect toward Marrakech or Merzouga.`,
    };
  }
  if (northOrRif.includes(fromCity) && southOrDesert.includes(toCity)) {
    return {
      viaCity: 'Casablanca',
      summary: `Take Al Boraq or CTM to Casablanca (or Rabat), connect by ONCF train to Marrakech, then continue by CTM/Supratours.`,
    };
  }
  if (southOrDesert.includes(fromCity) || southOrDesert.includes(toCity)) {
    return {
      viaCity: 'Marrakech',
      summary: `No single direct corridor listed. Most travelers connect via Marrakech (ONCF trains north, CTM/Supratours coaches to the coast, Atlas & Sahara).`,
    };
  }
  return {
    viaCity: 'Casablanca',
    summary: `No single direct corridor listed. Connect via Casa Voyageurs station on the main ONCF rail network.`,
  };
}
