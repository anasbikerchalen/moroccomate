export type ToolSlug =
  | 'dirham-converter'
  | 'tipping-calculator'
  | 'haggle-calculator';

export type SupportedCurrency = 'EUR' | 'USD' | 'GBP' | 'CHF' | 'CAD' | 'AED';

export interface ReferenceRateInfo {
  code: SupportedCurrency;
  name: string;
  symbol: string;
  /** Approximate MAD received per 1 unit of foreign currency (offline fallback only). */
  fallbackMadPerUnit: number;
}

/**
 * Fallback reference rates used strictly when the live exchange-rate API
 * cannot be reached or before hydration completes. UI clearly labels them as estimates.
 */
export const CURRENCY_LIST: ReferenceRateInfo[] = [
  { code: 'EUR', name: 'Euro', symbol: '€', fallbackMadPerUnit: 10.75 },
  { code: 'USD', name: 'US Dollar', symbol: '$', fallbackMadPerUnit: 9.95 },
  { code: 'GBP', name: 'British Pound', symbol: '£', fallbackMadPerUnit: 12.65 },
  { code: 'CHF', name: 'Swiss Franc', symbol: 'CHF ', fallbackMadPerUnit: 11.25 },
  { code: 'CAD', name: 'Canadian Dollar', symbol: 'CA$', fallbackMadPerUnit: 7.2 },
  { code: 'AED', name: 'UAE Dirham', symbol: 'AED ', fallbackMadPerUnit: 2.71 },
];

export interface CashVsCardRow {
  placeType: string;
  payment: 'cash-only' | 'cash-preferred' | 'card-ok';
  typicalRangeMad: string;
  note: string;
}

export const CASH_VS_CARD_ROWS: CashVsCardRow[] = [
  {
    placeType: 'Petit Taxis & Grand Taxis',
    payment: 'cash-only',
    typicalRangeMad: '10–150 MAD',
    note: 'Keep small coins (5, 10, 20 MAD). Drivers rarely have change for 200 MAD bills.',
  },
  {
    placeType: 'Medina Souks & Small Stalls',
    payment: 'cash-only',
    typicalRangeMad: '20–400 MAD',
    note: 'Most vendors take cash only. Some larger showrooms take cards with a 3–5% fee.',
  },
  {
    placeType: 'Mint Tea & Street Snacks',
    payment: 'cash-only',
    typicalRangeMad: '10–45 MAD',
    note: 'Keep coins handy for juice carts, msemen, sfenj, and neighborhood cafés.',
  },
  {
    placeType: 'Mid-Range Restaurants & Riads',
    payment: 'cash-preferred',
    typicalRangeMad: '120–600 MAD',
    note: 'Many accept Visa/Mastercard for larger bills, but always ask before ordering.',
  },
  {
    placeType: 'Upscale Dining, Malls & Supermarkets',
    payment: 'card-ok',
    typicalRangeMad: '150–1,500+ MAD',
    note: 'Marjane, Carrefour, hotels, and Ville Nouvelle restaurants take cards reliably.',
  },
  {
    placeType: 'ONCF Trains & CTM Buses',
    payment: 'card-ok',
    typicalRangeMad: '50–350 MAD',
    note: 'Online booking and main station desks accept cards; carry cash for rural stops.',
  },
];

export interface AtmFeeTip {
  bank: string;
  typicalFeeMad: string;
  note: string;
}

export const MOROCCO_ATM_NOTES: AtmFeeTip[] = [
  {
    bank: 'Attijariwafa / BMCE Bank of Africa / Banque Populaire',
    typicalFeeMad: '30–35 MAD',
    note: 'Standard flat fee per foreign card withdrawal (typically capped at 2,000 MAD per transaction).',
  },
  {
    bank: 'Al Barid Bank (Post Office)',
    typicalFeeMad: '0–25 MAD',
    note: 'Often lower local surcharge on select foreign debit cards, though limits may be lower.',
  },
  {
    bank: 'Always Decline DCC (“Charge in Home Currency”)',
    typicalFeeMad: 'Saves 5–10%',
    note: 'Always choose “Continue in MAD” / “Without Conversion” so your own bank applies the real rate.',
  },
];

export interface TippingScenario {
  id: string;
  label: string;
  mode: 'bill' | 'flat' | 'per-day';
  defaultAmount: number;
  lowPct?: number;
  highPct?: number;
  lowMad?: number;
  highMad?: number;
  note: string;
  phraseDarija: string;
  phraseMeaning: string;
}

export const TIPPING_SCENARIOS: TippingScenario[] = [
  {
    id: 'cafe',
    label: 'Café / Mint Tea',
    mode: 'flat',
    defaultAmount: 20,
    lowMad: 2,
    highMad: 5,
    note: 'Leave small coins on the table or round up to the nearest 5 MAD.',
    phraseDarija: 'Barak Allahou fik',
    phraseMeaning: 'Thank you kindly (bless you)',
  },
  {
    id: 'restaurant',
    label: 'Casual Restaurant',
    mode: 'bill',
    defaultAmount: 250,
    lowPct: 0.08,
    highPct: 0.1,
    note: 'Leave cash directly on the table even if you pay the food bill by card.',
    phraseDarija: 'Chokran bezzaf',
    phraseMeaning: 'Thank you very much',
  },
  {
    id: 'fine-dining',
    label: 'Upscale Restaurant',
    mode: 'bill',
    defaultAmount: 700,
    lowPct: 0.1,
    highPct: 0.15,
    note: 'Check if service is already included on the receipt before adding 10–15%.',
    phraseDarija: 'Mekla zwina bezzaf',
    phraseMeaning: 'The food was delicious',
  },
  {
    id: 'riad',
    label: 'Riad Staff (Per Night)',
    mode: 'per-day',
    defaultAmount: 3,
    lowMad: 30,
    highMad: 50,
    note: 'Hand 30–50 MAD per night into the shared tip box at checkout, or tip housekeeping directly.',
    phraseDarija: 'Lah ykhalik',
    phraseMeaning: 'Thank you / may God bless you',
  },
  {
    id: 'guide',
    label: 'Licensed Tour Guide (Per Day)',
    mode: 'per-day',
    defaultAmount: 1,
    lowMad: 150,
    highMad: 250,
    note: 'For a private full-day city guide; half that (80–120 MAD) for a half-day walk.',
    phraseDarija: 'Chokran 3la l-jawla',
    phraseMeaning: 'Thank you for the tour',
  },
  {
    id: 'driver',
    label: 'Private Driver (Per Day)',
    mode: 'per-day',
    defaultAmount: 1,
    lowMad: 100,
    highMad: 150,
    note: 'For full-day excursions like Paradise Valley, Atlas Mountains, or Sahara routes.',
    phraseDarija: 'Triq salama',
    phraseMeaning: 'Safe journey / thank you',
  },
  {
    id: 'hammam',
    label: 'Hammam Kessa / Attendant',
    mode: 'flat',
    defaultAmount: 150,
    lowMad: 20,
    highMad: 50,
    note: 'Local neighborhood hammam scrub: 20–30 MAD. Boutique spa hammam: 40–60 MAD.',
    phraseDarija: 'Bssaha w raha',
    phraseMeaning: 'Enjoy your wellness (common reply after bath)',
  },
  {
    id: 'porter',
    label: 'Medina Luggage Cart / Porter',
    mode: 'flat',
    defaultAmount: 1,
    lowMad: 20,
    highMad: 40,
    note: 'Agree on the price before the cart starts moving through narrow medina alleys.',
    phraseDarija: 'Chhal l-kria?',
    phraseMeaning: 'How much is the fare?',
  },
  {
    id: 'taxi',
    label: 'Petit Taxi',
    mode: 'flat',
    defaultAmount: 20,
    lowMad: 2,
    highMad: 5,
    note: 'Not expected when using the meter, though rounding up 2–5 MAD is polite.',
    phraseDarija: 'Khalli s-sarf',
    phraseMeaning: 'Keep the change',
  },
];

export interface HaggleCategory {
  id: string;
  label: string;
  defaultAskingMad: number;
  openingRatio: number;
  fairMinRatio: number;
  fairMaxRatio: number;
  typicalFairMad: string;
  tip: string;
}

export const HAGGLE_CATEGORIES: HaggleCategory[] = [
  {
    id: 'leather',
    label: 'Leather Babouches / Bags',
    defaultAskingMad: 350,
    openingRatio: 0.4,
    fairMinRatio: 0.5,
    fairMaxRatio: 0.65,
    typicalFairMad: '90–160 MAD (babouches) · 250–650 MAD (bag)',
    tip: 'Smell the leather (chemical glue smells harsh) and inspect inner strap stitching.',
  },
  {
    id: 'ceramics',
    label: 'Ceramic Bowl / Tagine',
    defaultAskingMad: 180,
    openingRatio: 0.4,
    fairMinRatio: 0.5,
    fairMaxRatio: 0.65,
    typicalFairMad: '40–100 MAD (small bowl) · 90–220 MAD (painted plate)',
    tip: 'Tap gently to listen for a clean ring (cracks sound dull). Ask if glaze is food-safe.',
  },
  {
    id: 'scarf',
    label: 'Woven Scarf / Shawl',
    defaultAskingMad: 220,
    openingRatio: 0.35,
    fairMinRatio: 0.45,
    fairMaxRatio: 0.6,
    typicalFairMad: '60–150 MAD (cotton/viscose) · 180–350 MAD (cactus silk)',
    tip: 'Many “cactus silk” scarves in tourist alleys are rayon blends; pay accordingly.',
  },
  {
    id: 'lantern',
    label: 'Brass Lantern / Lamp',
    defaultAskingMad: 450,
    openingRatio: 0.4,
    fairMinRatio: 0.5,
    fairMaxRatio: 0.65,
    typicalFairMad: '120–350 MAD (small) · 400–900 MAD (medium)',
    tip: 'Real brass feels heavy and does not bend easily with finger pressure.',
  },
  {
    id: 'rug',
    label: 'Berber Rug / Kilim',
    defaultAskingMad: 1500,
    openingRatio: 0.35,
    fairMinRatio: 0.45,
    fairMaxRatio: 0.65,
    typicalFairMad: '600–2,500+ MAD depending on size & knot density',
    tip: 'Turn the rug over to check knot consistency and take a walk before deciding.',
  },
  {
    id: 'argan',
    label: 'Argan Oil (100 ml)',
    defaultAskingMad: 200,
    openingRatio: 0.6,
    fairMinRatio: 0.7,
    fairMaxRatio: 0.9,
    typicalFairMad: '90–160 MAD / 100 ml cosmetic · 130–220 MAD / 250 ml culinary',
    tip: 'Avoid bargain 30 MAD bottles on beaches. Buy from certified women’s cooperatives.',
  },
  {
    id: 'spices',
    label: 'Spices / Ras el Hanout (100 g)',
    defaultAskingMad: 80,
    openingRatio: 0.55,
    fairMinRatio: 0.65,
    fairMaxRatio: 0.85,
    typicalFairMad: '20–45 MAD / 100 g (saffron is much higher per gram)',
    tip: 'Real saffron is dark red threads (not yellow powder) and stains water golden slowly.',
  },
];

export const ARGAN_CHECKLIST = [
  {
    title: 'Real Agadir Price Anchor',
    detail: 'Pure cosmetic argan oil costs ~90–160 MAD per 100 ml. Roasted culinary oil costs ~130–220 MAD per 250 ml.',
  },
  {
    title: 'Absorption Test',
    detail: 'Rub a drop on the back of your hand. Real oil absorbs within 1–2 minutes leaving a soft matte feel—never greasy.',
  },
  {
    title: 'Smell Test',
    detail: 'Cosmetic oil has a mild, faintly nutty scent. Culinary oil smells warmly of toasted hazelnuts.',
  },
  {
    title: 'Container & Label',
    detail: 'Look for dark amber/UV glass bottles or sealed tins labeled 100% Argania Spinosa Kernel Oil.',
  },
];

/**
 * Parses numeric user input cleanly for both dot and comma decimal locales (e.g. "12,50" -> 12.5).
 */
export function parseFlexibleNumber(raw: string | number): number {
  if (typeof raw === 'number') return Number.isFinite(raw) ? raw : 0;
  const cleaned = raw.trim().replace(/\s+/g, '').replace(',', '.');
  if (!cleaned) return 0;
  const parsed = Number(cleaned);
  return Number.isFinite(parsed) ? parsed : 0;
}

export function formatMadAmount(value: number): string {
  const safe = Math.max(0, Number.isFinite(value) ? value : 0);
  if (safe === 0) return '0 MAD';
  if (safe < 100) return `${safe.toFixed(2)} MAD`;
  return `${Math.round(safe).toLocaleString('en-US')} MAD`;
}

export function calculateDirhamConversion(
  amount: number,
  madPerUnit: number,
  direction: 'to-mad' | 'from-mad'
): number {
  const safeAmount = Math.max(0, Number.isFinite(amount) ? amount : 0);
  const safeRate = madPerUnit > 0 ? madPerUnit : 1;
  return direction === 'to-mad' ? safeAmount * safeRate : safeAmount / safeRate;
}

export const TYPICAL_DCC_MARKUP_PCT = 0.07;

export function calculateAtmFees(
  withdrawalMad: number,
  localAtmFeeMad: number,
  homeCardFeePct: number,
  madPerUnit: number
) {
  const safeWithdrawal = Math.max(100, Number.isFinite(withdrawalMad) ? withdrawalMad : 100);
  const safeLocalFee = Math.max(0, Number.isFinite(localAtmFeeMad) ? localAtmFeeMad : 0);
  const safeHomePct = Math.max(0, Number.isFinite(homeCardFeePct) ? homeCardFeePct : 0);
  const safeRate = madPerUnit > 0 ? madPerUnit : 1;

  const localFeePct = (safeLocalFee / safeWithdrawal) * 100;
  const totalEffectivePct = localFeePct + safeHomePct;
  const dccTrapMad = safeWithdrawal * TYPICAL_DCC_MARKUP_PCT;
  const totalCostMad = safeWithdrawal + safeLocalFee + (safeWithdrawal * safeHomePct) / 100;

  return {
    totalEffectivePct,
    dccTrapMad,
    dccTrapForeign: dccTrapMad / safeRate,
    totalCostForeign: totalCostMad / safeRate,
    feeForeign: (totalCostMad - safeWithdrawal) / safeRate,
  };
}

export function calculateTipRange(
  scenario: TippingScenario,
  billOrDays: number
): { lowMad: number; highMad: number } {
  if (scenario.mode === 'bill') {
    const safeBill = Math.max(1, Number.isFinite(billOrDays) ? billOrDays : 1);
    const lowPct = scenario.lowPct ?? 0.08;
    const highPct = scenario.highPct ?? 0.1;

    if (safeBill < 50) {
      const low = Math.max(1, Math.round(safeBill * lowPct));
      const high = Math.max(low + 1, Math.round(safeBill * highPct));
      return { lowMad: Math.min(low, 5), highMad: Math.min(high, 5) };
    }

    const round5 = (n: number) => Math.max(5, Math.round(n / 5) * 5);
    const low = round5(safeBill * lowPct);
    const high = round5(safeBill * highPct);
    return { lowMad: low, highMad: Math.max(low, high) };
  }

  if (scenario.mode === 'per-day') {
    const days = Math.max(1, Math.round(Number.isFinite(billOrDays) ? billOrDays : 1));
    return {
      lowMad: (scenario.lowMad ?? 30) * days,
      highMad: (scenario.highMad ?? 50) * days,
    };
  }

  return { lowMad: scenario.lowMad ?? 5, highMad: scenario.highMad ?? 10 };
}

export type MarketType = 'tourist-souk' | 'local-souk' | 'cooperative';

export function calculateHaggleOffer(
  askingPrice: number,
  category: Pick<HaggleCategory, 'openingRatio' | 'fairMinRatio' | 'fairMaxRatio'>,
  marketType: MarketType
): {
  opening: number;
  fairLow: number;
  fairHigh: number;
  isFixedPrice: boolean;
} {
  const ask = Math.max(1, Number.isFinite(askingPrice) ? askingPrice : 1);
  if (marketType === 'cooperative') {
    return {
      opening: ask,
      fairLow: ask,
      fairHigh: ask,
      isFixedPrice: true,
    };
  }

  const shift = marketType === 'local-souk' ? 0.2 : 0;
  const step = ask < 40 ? 1 : 5;
  const roundToStep = (n: number) => Math.max(1, Math.round(n / step) * step);
  const clampAsk = (n: number) => Math.min(ask, Math.max(1, n));

  const opening = clampAsk(roundToStep(ask * Math.min(0.85, category.openingRatio + shift)));
  const fairLow = clampAsk(roundToStep(ask * Math.min(0.9, category.fairMinRatio + shift)));
  const rawFairHigh = clampAsk(roundToStep(ask * Math.min(0.95, category.fairMaxRatio + shift)));
  const fairHigh = Math.max(fairLow, rawFairHigh);

  return {
    opening,
    fairLow,
    fairHigh,
    isFixedPrice: false,
  };
}

