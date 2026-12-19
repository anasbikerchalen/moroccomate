/**
 * Curated Shop Fit Question Bank & Priority Bubbles
 * Pure data module (no Vite asset imports) so both UI and node:test can import cleanly.
 */

import type {
  ShopFitBubble,
  ShopFitBubbleId,
  ShopFitQuestion,
} from '../types/shopFit';

export const SHOP_FIT_BUBBLES: ShopFitBubble[] = [
  {
    id: 'pricing',
    title: 'Pricing & No Pressure',
    shortLabel: 'Pricing',
    subtitle: 'Fixed labels vs haggling, price tier & zero sales pressure',
    imageKey: 'pricing',
    accentColor: '#C85A32',
    questionIds: ['shop_price_style', 'shop_budget_tier'],
  },
  {
    id: 'craft',
    title: 'Craft & Authenticity',
    shortLabel: 'Authenticity',
    subtitle: 'Certified origin seals, handmade goods & ethical cooperatives',
    imageKey: 'craft',
    accentColor: '#8B5E3C',
    questionIds: ['shop_focus_goal', 'shop_authenticity'],
  },
  {
    id: 'luggage',
    title: 'Carry-On & Shipping',
    shortLabel: 'Packing',
    subtitle: 'Flight-safe packing vs worldwide insured DHL/FedEx shipping',
    imageKey: 'luggage',
    accentColor: '#0E7490',
    questionIds: ['shop_packing_shipping', 'shop_fragility_check'],
  },
  {
    id: 'workshop',
    title: 'Live Workshops & Story',
    shortLabel: 'Workshops',
    subtitle: 'Watch master makers weave, carve, throw clay or distill oils',
    imageKey: 'workshop',
    accentColor: '#D97706',
    questionIds: ['shop_workshop_visit'],
  },
  {
    id: 'payment',
    title: 'Cards, Cash & Receipts',
    shortLabel: 'Payments',
    subtitle: 'Visa/Mastercard, Apple Pay, CMI local cards & clear receipts',
    imageKey: 'payment',
    accentColor: '#4338CA',
    questionIds: ['shop_payment_method', 'shop_receipts'],
  },
  {
    id: 'location',
    title: 'District & Timing',
    shortLabel: 'Location',
    subtitle: 'Medina alleys vs modern streets, Friday & evening hours',
    imageKey: 'location',
    accentColor: '#1F5A3B',
    questionIds: ['shop_district', 'shop_timing'],
  },
  {
    id: 'essentials',
    title: 'Everyday Essentials',
    shortLabel: 'Essentials',
    subtitle: 'Pharmacies, supermarkets, late-night snacks & daily basics',
    imageKey: 'essentials',
    accentColor: '#059669',
    questionIds: ['shop_essentials_need'],
  },
  {
    id: 'access',
    title: 'Access & Language',
    shortLabel: 'Access',
    subtitle: 'Step-free entrance, staff languages & relaxed assistance',
    imageKey: 'access',
    accentColor: '#0F766E',
    questionIds: ['shop_accessibility', 'shop_language'],
  },
];

export const SHOP_FIT_QUESTIONS: ShopFitQuestion[] = [
  // ── 1. PRICING & PRESSURE ────────────────────────────────────
  {
    id: 'shop_price_style',
    bubbleId: 'pricing',
    question: 'How do you prefer prices to work here?',
    helperText: 'Matches against transparent fixed-price tags, no-pressure policies, or souk negotiation.',
    allowMustHave: true,
    isEssential: true,
    options: [
      { id: 'strict_fixed', label: 'Strictly Fixed Price & Zero Pressure', sub: 'Clear labels — no bargaining needed' },
      { id: 'cooperative_fair', label: 'Fixed Cooperative / Official Guild Pricing', sub: 'Direct artisan revenue & clear prices' },
      { id: 'friendly_bargain', label: 'Open to Friendly Souk Bargaining', sub: 'Enjoy negotiating respectfully' },
    ],
  },
  {
    id: 'shop_budget_tier',
    bubbleId: 'pricing',
    question: 'What spend tier fits your trip right now?',
    allowMustHave: true,
    isEssential: true,
    options: [
      { id: 'budget', label: 'Everyday & Budget-Friendly', sub: 'Affordable gifts, spices & essentials' },
      { id: 'mid-range', label: 'Quality Mid-Range', sub: 'Well-crafted pieces at fair value' },
      { id: 'premium', label: 'Heirloom / Designer Splurge', sub: 'Fine rugs, silver, leather & ateliers' },
      { id: 'flexible', label: 'Flexible depending on quality' },
    ],
  },

  // ── 2. CRAFT & AUTHENTICITY ──────────────────────────────────
  {
    id: 'shop_focus_goal',
    bubbleId: 'craft',
    question: 'What are you primarily hoping to pick up?',
    multiSelect: true,
    isEssential: true,
    options: [
      { id: 'rugs_textiles', label: 'Berber rugs, kilims & textiles' },
      { id: 'ceramics_decor', label: 'Ceramics, zellige & brass decor' },
      { id: 'leather_fashion', label: 'Leather bags, babouches & kaftans' },
      { id: 'argan_spices', label: 'Argan oil, cosmetics, saffron & spices' },
      { id: 'jewelry_wood', label: 'Silver jewelry, thuya wood & keepsakes' },
      { id: 'any_craft', label: 'Just browsing authentic craft', exclusive: true },
    ],
  },
  {
    id: 'shop_authenticity',
    bubbleId: 'craft',
    question: 'How important are verified seals & origin proof?',
    allowMustHave: true,
    isEssential: true,
    options: [
      { id: 'verified_seals', label: 'Want verified authenticity seals / ONSA / cooperatives', sub: 'Crucial for argan, saffron & fine rugs' },
      { id: 'trusted_local', label: 'Local reputation & curated recommendation is enough' },
      { id: 'casual', label: 'Not strict — just browsing souvenirs' },
    ],
  },

  // ── 3. LUGGAGE & SHIPPING ────────────────────────────────────
  {
    id: 'shop_packing_shipping',
    bubbleId: 'luggage',
    question: 'How are you bringing your purchases home?',
    allowMustHave: true,
    isEssential: true,
    options: [
      { id: 'carry_on_only', label: 'Carry-on / small luggage only', sub: 'Needs lightweight items or safe tube packaging' },
      { id: 'worldwide_shipping', label: 'Need insured international shipping (DHL/FedEx)', sub: 'Buying carpets, large ceramics or lanterns' },
      { id: 'local_delivery', label: 'Hotel / same-city delivery in Morocco' },
    ],
  },
  {
    id: 'shop_fragility_check',
    bubbleId: 'luggage',
    question: 'Concerned about liquids (100ml flight limit) or fragile ceramics?',
    multiSelect: true,
    options: [
      { id: 'tsa_liquids', label: 'Carry-on 100ml bottle sizes needed (argan/rose water)' },
      { id: 'protective_wrap', label: 'Extra protective wrapping for ceramics/glass' },
      { id: 'none', label: 'Checking a suitcase — no packing worry', exclusive: true },
    ],
  },

  // ── 4. LIVE WORKSHOPS ────────────────────────────────────────
  {
    id: 'shop_workshop_visit',
    bubbleId: 'workshop',
    question: 'Do you want to watch artisans create things live on-site?',
    allowMustHave: true,
    isEssential: true,
    options: [
      { id: 'must_workshop', label: 'Yes — live workshop / maker demonstration on-site' },
      { id: 'nice_to_have', label: 'Nice bonus, especially if maker origin is shared' },
      { id: 'quick_shop', label: 'Just want to shop efficiently' },
    ],
  },

  // ── 5. PAYMENT & RECEIPTS ────────────────────────────────────
  {
    id: 'shop_payment_method',
    bubbleId: 'payment',
    question: 'How do you plan to pay?',
    allowMustHave: true,
    isEssential: true,
    options: [
      { id: 'card_tap', label: 'Visa / Mastercard or Apple/Google Pay', sub: 'Avoids hunting for cash ATMs' },
      { id: 'cash_mad', label: 'Moroccan Dirhams (MAD) Cash' },
      { id: 'cmi_bank', label: 'Moroccan CMI card' },
    ],
  },
  {
    id: 'shop_receipts',
    bubbleId: 'payment',
    question: 'Need itemized receipts or card slips without extra fee?',
    options: [
      { id: 'clean_receipt', label: 'Yes — prefer established stores with receipts' },
      { id: 'casual_ok', label: 'Cash market style is fine' },
    ],
  },

  // ── 6. DISTRICT & TIMING ─────────────────────────────────────
  {
    id: 'shop_district',
    bubbleId: 'location',
    question: 'Which neighborhood setting feels best to explore?',
    options: [
      { id: 'medina_souk', label: 'Historic Medina & Souks', sub: 'Traditional craft lanes & pedestrian alleys' },
      { id: 'modern_district', label: 'Modern District / Ave / Marina', sub: 'Easy taxi drop-off, wide sidewalks & malls' },
      { id: 'flexible_area', label: 'Anywhere worth the visit', exclusive: true },
    ],
  },
  {
    id: 'shop_timing',
    bubbleId: 'location',
    question: 'When are you likely to visit?',
    options: [
      { id: 'friday_visit', label: 'Friday midday / afternoon', sub: 'Check Friday prayer closure gaps' },
      { id: 'evening_visit', label: 'Late evening (after 19:00)' },
      { id: 'standard_day', label: 'Standard daytime hours' },
    ],
  },

  // ── 7. EVERYDAY ESSENTIALS ───────────────────────────────────
  {
    id: 'shop_essentials_need',
    bubbleId: 'essentials',
    question: 'Looking for practical travel essentials instead of souvenirs?',
    isEssential: true,
    options: [
      { id: 'essentials_required', label: 'Yes — Supermarket, groceries, bottled water or pharmacy' },
      { id: 'crafts_only', label: 'No — Craft boutiques, souks & Moroccan goods only' },
      { id: 'either_fine', label: 'Open to both craft shops and practical stops' },
    ],
  },

  // ── 8. ACCESS & LANGUAGE ─────────────────────────────────────
  {
    id: 'shop_accessibility',
    bubbleId: 'access',
    question: 'Do you need step-free or stroller/wheelchair access?',
    allowMustHave: true,
    options: [
      { id: 'step_free_required', label: 'Yes — Ground floor / wheelchair-friendly entrance' },
      { id: 'steps_ok', label: 'Steps or multi-floor riads are fine' },
    ],
  },
  {
    id: 'shop_language',
    bubbleId: 'access',
    question: 'Which spoken languages make browsing easier for you?',
    multiSelect: true,
    options: [
      { id: 'english', label: 'English' },
      { id: 'french', label: 'French' },
      { id: 'spanish', label: 'Spanish' },
      { id: 'arabic', label: 'Arabic / Darija' },
    ],
  },
];

export const SHOP_FIT_QUESTION_BY_ID: Record<string, ShopFitQuestion> = Object.fromEntries(
  SHOP_FIT_QUESTIONS.map((q) => [q.id, q])
);

export const SHOP_FIT_BUBBLE_BY_ID: Record<ShopFitBubbleId, ShopFitBubble> = Object.fromEntries(
  SHOP_FIT_BUBBLES.map((b) => [b.id, b])
) as Record<ShopFitBubbleId, ShopFitBubble>;

const ESSENTIALS_BUBBLE_ORDER: ShopFitBubbleId[] = [
  'essentials',
  'payment',
  'location',
  'access',
  'pricing',
  'luggage',
  'craft',
  'workshop',
];

const ARTISAN_BUBBLE_ORDER: ShopFitBubbleId[] = [
  'pricing',
  'craft',
  'luggage',
  'workshop',
  'payment',
  'location',
  'access',
  'essentials',
];

export function getOrderedShopFitBubbles(shopDomain: 'artisan' | 'essentials' = 'artisan'): ShopFitBubble[] {
  const order = shopDomain === 'essentials' ? ESSENTIALS_BUBBLE_ORDER : ARTISAN_BUBBLE_ORDER;
  return order.map((id) => SHOP_FIT_BUBBLE_BY_ID[id]).filter(Boolean);
}

export const SHOP_FIT_QUICK_CHECK_IDS: string[] = SHOP_FIT_QUESTIONS
  .filter((q) => q.isEssential)
  .map((q) => q.id);

export function getShopFitQuestionsForSelection(
  selectedBubbles: ShopFitBubbleId[],
  quickCheckMode = false
): ShopFitQuestion[] {
  if (quickCheckMode) {
    return SHOP_FIT_QUICK_CHECK_IDS
      .map((id) => SHOP_FIT_QUESTION_BY_ID[id])
      .filter(Boolean);
  }

  const seen = new Set<string>();
  const result: ShopFitQuestion[] = [];
  for (const bubbleId of selectedBubbles) {
    const bubble = SHOP_FIT_BUBBLE_BY_ID[bubbleId];
    if (!bubble) continue;
    for (const qId of bubble.questionIds) {
      if (seen.has(qId)) continue;
      const q = SHOP_FIT_QUESTION_BY_ID[qId];
      if (q) {
        seen.add(qId);
        result.push(q);
      }
    }
  }
  return result;
}

export function chunkShopFitQuestionsIntoScreens(
  questions: ShopFitQuestion[],
  preferredPerScreen = 4
): ShopFitQuestion[][] {
  if (questions.length === 0) return [];
  const clampedSize = Math.max(3, Math.min(5, preferredPerScreen));
  if (questions.length <= 5) return [questions];

  const screens: ShopFitQuestion[][] = [];
  let idx = 0;

  while (idx < questions.length) {
    const remaining = questions.length - idx;
    if (remaining <= 5) {
      screens.push(questions.slice(idx));
      break;
    }
    if (remaining - clampedSize > 0 && remaining - clampedSize < 3 && remaining >= 6) {
      screens.push(questions.slice(idx, idx + 3));
      idx += 3;
    } else {
      screens.push(questions.slice(idx, idx + clampedSize));
      idx += clampedSize;
    }
  }

  return screens;
}
