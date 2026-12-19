import test from 'node:test';
import assert from 'node:assert/strict';
import {
  SHOP_FIT_BUBBLES,
  SHOP_FIT_QUESTIONS,
  SHOP_FIT_QUICK_CHECK_IDS,
  chunkShopFitQuestionsIntoScreens,
  getOrderedShopFitBubbles,
  getShopFitQuestionsForSelection,
} from '../data/shopFitQuestions';
import {
  evaluateShopFit,
  rankCityShopAlternativesForFit,
} from './shopFitEngine';
import { buildShopFitSeedFromShopQuiz } from './quizMatchEngine';
import type { ShopFitProfileInput } from '../types/shopFit';
import type { ShopListing } from '../listings/types';

const ARTISAN_COOP_FIXTURE: ShopListing = {
  id: 'shop-test-coop',
  city: 'marrakech',
  category: 'shopping',
  name: 'Ensemble Artisanal Test Cooperative',
  type: 'cooperative',
  shopDomain: 'artisan',
  neighborhood: 'Medina',
  googleMapsUrl: 'https://maps.google.com/?q=Ensemble+Artisanal+Marrakech',
  address: 'Avenue Mohammed V, Marrakech',
  description: 'State-backed artisan collective with live weaving looms, pottery wheels, fixed price tags, and DHL worldwide shipping.',
  priceLevel: 'mid-range',
  pricingModel: 'fixed',
  isVerified: true,
  hasNoPressure: true,
  workshopVisitable: true,
  isWheelchairAccessible: true,
  productCategories: ['rugs', 'ceramics', 'leather'],
  paymentMethods: ['cash', 'visa', 'mastercard'],
  authenticitySeals: ['label_artisanat', 'wfto'],
  shipping: {
    available: true,
    international: true,
    partner: 'dhl',
  },
  openingHours: [{ day: 'Monday', hours: '09:00 - 18:30' }],
  languagesSpoken: ['en', 'fr', 'ar'],
  whatTheySell: [
    { item: 'Handwoven Berber Kilim', priceEstimate: '1800 MAD', carryOnSafe: false },
    { item: 'Brass Lantern Mini', priceEstimate: '250 MAD', carryOnSafe: true },
  ],
  tags: ['fixed-price', 'workshop', 'verified'],
};

const SOUK_NEGOTIABLE_FIXTURE: ShopListing = {
  id: 'shop-test-souk-leather',
  city: 'marrakech',
  category: 'shopping',
  name: 'Souk El Kebir Leather Workshop',
  type: 'souk_stall',
  shopDomain: 'artisan',
  neighborhood: 'Medina',
  googleMapsUrl: 'https://maps.google.com/?q=Souk+El+Kebir+Marrakech',
  address: 'Souk El Kebir, Medina, Marrakech',
  description: 'Traditional babouche slip-ons and leather bags made to order in historic alleys.',
  priceLevel: 'budget',
  pricingModel: 'negotiable',
  isVerified: true,
  workshopVisitable: true,
  isWheelchairAccessible: false,
  productCategories: ['leather', 'babouches'],
  paymentMethods: ['cash'],
  openingHours: [{ day: 'Monday', hours: '09:30 - 19:00' }],
  languagesSpoken: ['en', 'fr', 'ar'],
  whatTheySell: [{ item: 'Moroccan Babouches', priceEstimate: '180 MAD', carryOnSafe: true }],
  tags: ['souk', 'workshop'],
};

const ESSENTIALS_PHARMACY_FIXTURE: ShopListing = {
  id: 'shop-test-pharmacy',
  city: 'marrakech',
  category: 'shopping',
  name: 'Pharmacie Gueliz Garde',
  type: 'pharmacy',
  shopDomain: 'essentials',
  neighborhood: 'Gueliz',
  googleMapsUrl: 'https://maps.google.com/?q=Pharmacie+Gueliz+Marrakech',
  address: '124 Avenue Mohammed V, Gueliz, Marrakech',
  description: 'Full modern pharmacy and parapharmacy open late on Avenue Mohammed V.',
  priceLevel: 'budget',
  pricingModel: 'fixed',
  isVerified: true,
  isWheelchairAccessible: true,
  productCategories: ['pharmacy', 'toiletries'],
  paymentMethods: ['cash', 'visa', 'cmi'],
  openingHours: [
    { day: 'Monday', hours: '08:30 - 22:00' },
    { day: 'Friday', hours: '08:30 - 22:00' },
  ],
  languagesSpoken: ['fr', 'ar'],
  tags: ['pharmacy', 'fixed-price'],
};

const ESSENTIALS_SUPERMARKET_FIXTURE: ShopListing = {
  id: 'shop-test-supermarket',
  city: 'marrakech',
  category: 'shopping',
  name: 'Carrefour Market Gueliz',
  type: 'supermarket',
  shopDomain: 'essentials',
  neighborhood: 'Gueliz',
  googleMapsUrl: 'https://maps.google.com/?q=Carrefour+Market+Gueliz+Marrakech',
  address: 'Rue de la Liberté, Gueliz, Marrakech',
  description: 'Everyday supermarket for bottled water, groceries, snacks, and travel basics.',
  priceLevel: 'budget',
  pricingModel: 'fixed',
  isVerified: true,
  isWheelchairAccessible: true,
  productCategories: ['groceries', 'water', 'snacks'],
  paymentMethods: ['cash', 'visa', 'mastercard', 'cmi'],
  openingHours: [{ day: 'Monday', hours: '08:30 - 22:30' }],
  languagesSpoken: ['fr', 'ar'],
  tags: ['supermarket', 'fixed-price'],
};

test('Shop Fit question bank covers 8 bubbles, 14 questions, and clean quick-check screen chunks', () => {
  assert.equal(SHOP_FIT_BUBBLES.length, 8);
  assert.equal(SHOP_FIT_QUESTIONS.length, 14);
  assert.equal(SHOP_FIT_QUICK_CHECK_IDS.length, 8);

  const quickQuestions = getShopFitQuestionsForSelection([], true);
  assert.equal(quickQuestions.length, 8);

  const screens = chunkShopFitQuestionsIntoScreens(quickQuestions, 4);
  assert.equal(screens.length, 2);
  assert.deepEqual(
    screens.map((s) => s.length),
    [4, 4]
  );
});

test('Skipped Shop Fit questions never reduce matchPercent or count as confirmed', () => {
  const profileWithSkips: ShopFitProfileInput = {
    selectedBubbles: ['pricing', 'craft'],
    answers: {
      shop_price_style: { questionId: 'shop_price_style', selectedOptionIds: ['strict_fixed'] },
      shop_budget_tier: { questionId: 'shop_budget_tier', selectedOptionIds: ['mid-range'] },
      shop_authenticity: { questionId: 'shop_authenticity', selectedOptionIds: [], skipped: true },
    },
  };

  const result = evaluateShopFit(ARTISAN_COOP_FIXTURE, profileWithSkips, { includeAlternatives: false });
  assert.equal(result.answeredCount, 2);
  assert.equal(result.confirmedCount, 2);
  assert.equal(result.skippedCount, 1);
  assert.equal(result.matchPercent, 100);
  assert.equal(result.verdictTier, 'excellent');
});

test('Must-have dealbreaker mismatch caps matchPercent <= 68 and prioritizes failed must-haves', () => {
  const profile: ShopFitProfileInput = {
    selectedBubbles: ['pricing', 'access', 'payment'],
    answers: {
      shop_price_style: {
        questionId: 'shop_price_style',
        selectedOptionIds: ['strict_fixed'],
        mustHave: true,
      },
      shop_accessibility: {
        questionId: 'shop_accessibility',
        selectedOptionIds: ['step_free_required'],
        mustHave: true,
      },
      shop_payment_method: {
        questionId: 'shop_payment_method',
        selectedOptionIds: ['card_tap'],
      },
    },
  };

  const result = evaluateShopFit(SOUK_NEGOTIABLE_FIXTURE, profile, { includeAlternatives: false });
  assert.equal(result.hasDealbreakerMismatch, true);
  assert.ok(result.matchPercent <= 68, `Expected matchPercent <= 68, got ${result.matchPercent}`);
  assert.equal(result.verdictTier, 'mismatch');
  assert.ok(result.watchOuts.length >= 2);
  assert.equal(result.watchOuts[0].isMustHave, true);
});

test('Unconfirmed details generate honest unconfirmedItems and a ready WhatsApp prompt', () => {
  const profile: ShopFitProfileInput = {
    selectedBubbles: ['luggage', 'payment'],
    answers: {
      shop_fragility_check: {
        questionId: 'shop_fragility_check',
        selectedOptionIds: ['tsa_liquids', 'protective_wrap'],
      },
      shop_payment_method: {
        questionId: 'shop_payment_method',
        selectedOptionIds: ['cmi_bank'],
      },
    },
  };

  const result = evaluateShopFit(SOUK_NEGOTIABLE_FIXTURE, profile, { includeAlternatives: false });
  assert.ok(result.unconfirmedItems.length >= 1);
  assert.ok(result.whatsappPrompt.includes('Souk El Kebir Leather Workshop'));
});

test('Domain isolation keeps artisan alternatives separate from essentials alternatives', () => {
  const cityPool = [
    ARTISAN_COOP_FIXTURE,
    SOUK_NEGOTIABLE_FIXTURE,
    ESSENTIALS_PHARMACY_FIXTURE,
    ESSENTIALS_SUPERMARKET_FIXTURE,
  ];

  const artisanWantedProfile: ShopFitProfileInput = {
    selectedBubbles: ['pricing', 'access'],
    answers: {
      shop_price_style: { questionId: 'shop_price_style', selectedOptionIds: ['strict_fixed'], mustHave: true },
      shop_accessibility: { questionId: 'shop_accessibility', selectedOptionIds: ['step_free_required'] },
    },
  };

  const artisanAlts = rankCityShopAlternativesForFit(
    SOUK_NEGOTIABLE_FIXTURE,
    cityPool,
    artisanWantedProfile,
    undefined,
    3
  );
  assert.ok(artisanAlts.length >= 1);
  assert.ok(
    artisanAlts.every((alt) => alt.id !== ESSENTIALS_PHARMACY_FIXTURE.id && alt.id !== ESSENTIALS_SUPERMARKET_FIXTURE.id),
    'Artisan alternatives must never include supermarkets or pharmacies'
  );

  const essentialsAlts = rankCityShopAlternativesForFit(
    ESSENTIALS_PHARMACY_FIXTURE,
    cityPool,
    artisanWantedProfile,
    undefined,
    3
  );
  assert.ok(
    essentialsAlts.every((alt) => alt.id === ESSENTIALS_SUPERMARKET_FIXTURE.id),
    'Essentials store alternatives must only come from essentials domain'
  );
});

test('buildShopFitSeedFromShopQuiz bridges Shopping quiz selections into Shop Fit answers cleanly', () => {
  const seed = buildShopFitSeedFromShopQuiz({
    'shop-pricing-style': 'shop-price-fixed',
    'shop-budget': 'shop-tier-premium',
    'shop-intent': 'shop-branch-crafts',
    'shop-crafts-focus': 'shop-item-ceramics',
    'shop-workshop-vibe': 'shop-exp-live',
  });

  assert.ok(seed.bubbles.includes('pricing'));
  assert.ok(seed.bubbles.includes('craft'));
  assert.ok(seed.bubbles.includes('workshop'));
  assert.deepEqual(seed.answers.shop_budget_tier?.selectedOptionIds, ['premium']);
  assert.deepEqual(seed.answers.shop_price_style?.selectedOptionIds, ['strict_fixed']);
  assert.deepEqual(seed.answers.shop_focus_goal?.selectedOptionIds, ['ceramics_decor']);
  assert.deepEqual(seed.answers.shop_workshop_visit?.selectedOptionIds, ['must_workshop']);
});

test('Batch 3 guards: getOrderedShopFitBubbles prioritizes domain-relevant topics for essentials vs artisan shops', () => {
  const essentialsOrder = getOrderedShopFitBubbles('essentials').map((b) => b.id);
  assert.deepEqual(essentialsOrder.slice(0, 4), ['essentials', 'payment', 'location', 'access']);
  assert.deepEqual(essentialsOrder.slice(-2), ['craft', 'workshop']);

  const artisanOrder = getOrderedShopFitBubbles('artisan').map((b) => b.id);
  assert.deepEqual(artisanOrder.slice(0, 4), ['pricing', 'craft', 'luggage', 'workshop']);
  assert.equal(artisanOrder[artisanOrder.length - 1], 'essentials');
});

