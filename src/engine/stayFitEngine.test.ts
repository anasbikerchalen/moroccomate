import test from 'node:test';
import assert from 'node:assert/strict';
import {
  STAY_FIT_BUBBLES,
  STAY_FIT_QUESTIONS,
  QUICK_FULL_CHECK_QUESTION_IDS,
  chunkQuestionsIntoScreens,
  getQuestionsForSelection,
} from '../data/stayFitQuestions';
import { evaluateStayFit, rankCityAlternativesForFit } from './stayFitEngine';
import { agadirSleep } from '../listings/sleep/agadir.sleep';
import { marrakechSleep } from '../listings/sleep/marrakech.sleep';
import type { StayFitProfileInput } from '../types/stayFit';

test('Question bank covers all 10 bubbles and chunks screens to 3-5 questions', () => {
  assert.equal(STAY_FIT_BUBBLES.length, 10);
  assert.ok(STAY_FIT_QUESTIONS.length >= 30);
  assert.equal(QUICK_FULL_CHECK_QUESTION_IDS.length, 10);

  const quickQuestions = getQuestionsForSelection([], true);
  assert.equal(quickQuestions.length, 10);
  const quickScreens = chunkQuestionsIntoScreens(quickQuestions, 5);
  assert.equal(quickScreens.length, 2);
  assert.ok(quickScreens.every((s) => s.length >= 3 && s.length <= 5));

  // Verify 7 questions splits cleanly into [4, 3] (both within 3-5 per screen)
  const twoBubbles = getQuestionsForSelection(['budget', 'location']); // 3 + 4 = 7
  assert.equal(twoBubbles.length, 7);
  const twoBubbleScreens = chunkQuestionsIntoScreens(twoBubbles, 4);
  assert.deepEqual(
    twoBubbleScreens.map((s) => s.length),
    [4, 3]
  );

  // Verify 6 questions splits cleanly into [3, 3] instead of [4, 2]
  const sixQuestions = twoBubbles.slice(0, 6);
  assert.deepEqual(
    chunkQuestionsIntoScreens(sixQuestions, 4).map((s) => s.length),
    [3, 3]
  );
});

test('Skipped questions never skew matchPercent or count as confirmed', () => {
  const sofitel = agadirSleep[0];
  assert.ok(sofitel);

  const profileWithSkips: StayFitProfileInput = {
    selectedBubbles: ['budget', 'facilities'],
    answers: {
      budget_tier: { questionId: 'budget_tier', selectedOptionIds: ['premium'] },
      fac_water_relax: { questionId: 'fac_water_relax', selectedOptionIds: ['pool_any', 'hammam_spa'] },
      budget_all_in: { questionId: 'budget_all_in', selectedOptionIds: [], skipped: true },
      fac_practical: { questionId: 'fac_practical', selectedOptionIds: [], skipped: true },
    },
  };

  const result = evaluateStayFit(sofitel, profileWithSkips, { includeAlternatives: false });
  assert.equal(result.answeredCount, 2);
  assert.equal(result.confirmedCount, 2);
  assert.equal(result.skippedCount, 2);
  assert.equal(result.matchPercent, 100);
  assert.equal(result.verdictTier, 'excellent');
});

test('Must-have dealbreaker mismatch caps matchPercent and surfaces first in watchOuts', () => {
  const budgetNoPoolStay = {
    id: 'test-riad-basic',
    city: 'marrakech',
    name: 'Riad Simple Test',
    type: 'riad',
    neighborhood: 'Medina',
    description: 'Simple medina guesthouse with rooftop.',
    pricePerNight: 45,
    lifestyle: 'lean',
    amenities: ['wifi', 'breakfast'],
    hasPool: false,
    hasBreakfast: true,
    hasAC: true,
    hasRooftop: true,
    hasEnsuite: true,
    hasElevator: false,
    isWheelchairAccessible: false,
    nearMedina: true,
    nearMosque: true,
    safetyLevel: 4,
    groupTypes: ['solo', 'couple'],
    freeCancellation: false,
    taxesIncluded: true,
  };

  const profile: StayFitProfileInput = {
    selectedBubbles: ['facilities', 'accessibility', 'food'],
    answers: {
      food_breakfast: { questionId: 'food_breakfast', selectedOptionIds: ['included_morning'] },
      fac_water_relax: {
        questionId: 'fac_water_relax',
        selectedOptionIds: ['pool_any'],
        mustHave: true,
      },
      acc_mobility: {
        questionId: 'acc_mobility',
        selectedOptionIds: ['wheelchair_step_free'],
        mustHave: true,
      },
    },
  };

  const evalRes = evaluateStayFit(budgetNoPoolStay, profile, { includeAlternatives: false });
  assert.equal(evalRes.hasDealbreakerMismatch, true);
  assert.ok(evalRes.matchPercent <= 68);
  assert.equal(evalRes.verdictTier, 'mismatch');
  assert.ok(evalRes.watchOuts.length >= 2);
  assert.equal(evalRes.watchOuts[0].isMustHave, true);
});

test('Unconfirmed Morocco-specific policies produce honest unconfirmedItems and WhatsApp prompt', () => {
  const sofitel = agadirSleep[0];
  const profile: StayFitProfileInput = {
    selectedBubbles: ['morocco_locals', 'booking', 'food'],
    answers: {
      local_couple_family: {
        questionId: 'local_couple_family',
        selectedOptionIds: ['unmarried_couple_check'],
      },
      book_payment: {
        questionId: 'book_payment',
        selectedOptionIds: ['cmi_moroccan_card'],
      },
      food_dietary: {
        questionId: 'food_dietary',
        selectedOptionIds: ['gluten_free'],
      },
    },
  };

  const evalRes = evaluateStayFit(sofitel, profile, { includeAlternatives: false });
  assert.equal(evalRes.unconfirmedItems.length, 3);
  assert.equal(evalRes.verdictTier, 'insufficient');
  assert.match(evalRes.whatsappPrompt, /Sofitel Agadir Thalassa Sea & Spa/);
  assert.match(evalRes.whatsappPrompt, /CMI/i);
  assert.match(evalRes.whatsappPrompt, /gluten-free/i);
});

test('City alternative ranker surfaces better-matching stays with side-by-side comparison', () => {
  // Pick a budget/lean stay in Agadir, but ask for a luxury beachfront spa + pool + wheelchair access
  const leanCandidate =
    agadirSleep.find((s) => s.lifestyle === 'lean' && !s.hasPool) || agadirSleep[agadirSleep.length - 1];

  const profile: StayFitProfileInput = {
    selectedBubbles: ['budget', 'location', 'facilities', 'accessibility'],
    answers: {
      budget_tier: { questionId: 'budget_tier', selectedOptionIds: ['premium'] },
      loc_setting: { questionId: 'loc_setting', selectedOptionIds: ['beachfront'], mustHave: true },
      fac_water_relax: {
        questionId: 'fac_water_relax',
        selectedOptionIds: ['pool_any', 'hammam_spa'],
        mustHave: true,
      },
      acc_mobility: { questionId: 'acc_mobility', selectedOptionIds: ['wheelchair_step_free'] },
    },
  };

  const currentEval = evaluateStayFit(leanCandidate, profile, {
    cityListings: agadirSleep,
    includeAlternatives: true,
    alternativeLimit: 3,
  });

  assert.ok(currentEval.betterAlternatives.length > 0);
  const topAlt = currentEval.betterAlternatives[0];
  assert.ok(topAlt.matchPercent > currentEval.matchPercent);
  assert.ok(topAlt.deltaPercent > 0);
  assert.ok(topAlt.placeUrl.startsWith('/place/agadir/sleep/'));
  assert.ok(topAlt.affiliateUrl.includes('booking.com'));
  assert.ok(topAlt.comparison.length > 0);
  assert.ok(topAlt.comparison.some((c) => c.winner === 'alternative'));

  // Also test Marrakech listings run cleanly without errors
  const marrakechSample = marrakechSleep[0];
  const mAlts = rankCityAlternativesForFit(marrakechSample, marrakechSleep, profile, undefined, 2);
  assert.ok(Array.isArray(mAlts));
});

test('Explicit Stay-Fit fields resolve true/false/enum accurately while preserving null as unconfirmed', () => {
  const confirmedStay = {
    ...agadirSleep[0],
    hasHeatedPool: true,
    hasAirportTransfer: true,
    acceptsCmiCard: true,
    has24hReception: true,
    hasWorkspace: true,
    dietaryOptions: ['halal', 'vegan', 'gluten-free'] as const,
    coupleIdPolicy: 'all-welcome-id-required' as const,
  };

  const profile: StayFitProfileInput = {
    selectedBubbles: ['facilities', 'location', 'booking', 'food', 'morocco_locals', 'accessibility'],
    answers: {
      fac_water_relax: { questionId: 'fac_water_relax', selectedOptionIds: ['heated_indoor_pool'] },
      loc_transport: { questionId: 'loc_transport', selectedOptionIds: ['airport_transfer'] },
      book_payment: { questionId: 'book_payment', selectedOptionIds: ['cmi_moroccan_card'] },
      book_checkin: { questionId: 'book_checkin', selectedOptionIds: ['late_night_24h'] },
      food_dietary: { questionId: 'food_dietary', selectedOptionIds: ['vegetarian_vegan', 'gluten_free'] },
      local_couple_family: { questionId: 'local_couple_family', selectedOptionIds: ['unmarried_couple_check'] },
      acc_workspace: { questionId: 'acc_workspace', selectedOptionIds: ['quiet_desk_wifi'] },
    },
  };

  const fullMatch = evaluateStayFit(confirmedStay, profile, { includeAlternatives: false });
  assert.equal(fullMatch.unconfirmedItems.length, 0);
  assert.equal(fullMatch.confirmedCount, 7);
  assert.equal(fullMatch.matchPercent, 100);

  // Explicit negatives + Hotel Ezzahia marriage-cert policy resolve cleanly as watchOuts (mismatch), not unconfirmed
  const ezzahia = marrakechSleep.find((s) => s.id === 'm-sleep-34');
  assert.ok(ezzahia);
  assert.equal(ezzahia.coupleIdPolicy, 'marriage-cert-for-moroccans');

  const mismatchRes = evaluateStayFit(
    {
      ...ezzahia,
      hasHeatedPool: false,
      hasAirportTransfer: false,
      acceptsCmiCard: false,
    },
    profile,
    { includeAlternatives: false }
  );
  assert.ok(mismatchRes.watchOuts.some((w) => w.questionId === 'local_couple_family' && w.status === 'mismatch'));
  assert.ok(mismatchRes.watchOuts.some((w) => w.questionId === 'fac_water_relax' && w.status === 'mismatch'));
  assert.ok(mismatchRes.watchOuts.some((w) => w.questionId === 'loc_transport' && w.status === 'mismatch'));
});
