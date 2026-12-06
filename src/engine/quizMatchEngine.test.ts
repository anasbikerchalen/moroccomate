import test from 'node:test';
import assert from 'node:assert/strict';
import {
  BRANCH_ROOT_IDS,
  getFollowUpIdsForRoot,
  resolveEffectiveQuestions,
  countExactQuizMatches,
  evaluateListingMatch,
  getTierForScore,
  partitionWithSmartRelaxation,
  buildStayFitSeedFromSleepQuiz,
} from './quizMatchEngine';
import { SLEEP_TREE_ROOT_ID, SLEEP_TREE_ROOT_QUESTION } from '../data/explore/sleepQuiz';
import { SHOP_TREE_ROOT_ID, SHOP_TREE_ROOT_QUESTION } from '../data/explore/shopQuiz';
import { FOOD_TREE_ROOT_ID } from '../data/explore/foodQuiz';
import { THINGS_TREE_ROOT_ID } from '../data/explore/thingsQuiz';

test('BRANCH_ROOT_IDS covers all 4 branching trees with follow-up cleanup IDs', () => {
  assert.ok(BRANCH_ROOT_IDS.has(SLEEP_TREE_ROOT_ID));
  assert.ok(BRANCH_ROOT_IDS.has(SHOP_TREE_ROOT_ID));
  assert.ok(BRANCH_ROOT_IDS.has(FOOD_TREE_ROOT_ID));
  assert.ok(BRANCH_ROOT_IDS.has(THINGS_TREE_ROOT_ID));

  assert.ok(getFollowUpIdsForRoot(SLEEP_TREE_ROOT_ID).length > 0);
  assert.ok(getFollowUpIdsForRoot(SHOP_TREE_ROOT_ID).length > 0);
  assert.ok(getFollowUpIdsForRoot(FOOD_TREE_ROOT_ID).length > 0);
  assert.ok(getFollowUpIdsForRoot(THINGS_TREE_ROOT_ID).length > 0);
});

test('resolveEffectiveQuestions expands Sleep and Shopping branches cleanly', () => {
  const sleepRootOnly = resolveEffectiveQuestions([SLEEP_TREE_ROOT_QUESTION], {});
  assert.equal(sleepRootOnly.questions.length, 1);
  assert.equal(sleepRootOnly.questions[0].id, 'sleep-intent');
  assert.equal(sleepRootOnly.isPendingBranch, true);

  const sleepRiad = resolveEffectiveQuestions([SLEEP_TREE_ROOT_QUESTION], {
    'sleep-intent': 'sleep-branch-riad',
  });
  assert.ok(sleepRiad.questions.length >= 4);
  assert.ok(sleepRiad.questions.some((q) => q.id === 'sleep-riad-location'));
  assert.ok(!sleepRiad.questions.some((q) => q.id === 'sleep-hotel-setting'));

  const sleepHotel = resolveEffectiveQuestions([SLEEP_TREE_ROOT_QUESTION], {
    'sleep-intent': 'sleep-branch-hotel',
  });
  assert.ok(sleepHotel.questions.some((q) => q.id === 'sleep-hotel-setting'));
  assert.ok(!sleepHotel.questions.some((q) => q.id === 'sleep-riad-location'));

  const shopCrafts = resolveEffectiveQuestions([SHOP_TREE_ROOT_QUESTION], {
    'shop-intent': 'shop-branch-crafts',
  });
  assert.ok(shopCrafts.questions.length >= 3);
});

test('evaluateListingMatch excludes skipped questions from denominator', () => {
  const sampleRiad = {
    id: 'riad-test-1',
    name: 'Riad Atlas Courtyard',
    type: 'riad',
    neighborhood: 'Medina',
    lifestyle: ['balanced'],
    groupTypes: ['couple'],
    amenities: ['rooftop', 'pool', 'breakfast', 'ac'],
    vibeTags: ['riad', 'medina', 'rooftop', 'quiet'],
  };

  const fullEval = evaluateListingMatch(sampleRiad, {
    'sleep-intent': 'sleep-branch-riad',
    'sleep-budget': 'sleep-balanced',
    'sleep-group': 'sleep-couple',
  });
  assert.equal(fullEval.score, 100);
  assert.equal(fullEval.isExact, true);
  assert.equal(fullEval.tier, 'strong');

  const withSkipped = evaluateListingMatch(sampleRiad, {
    'sleep-intent': 'sleep-branch-riad',
    'sleep-budget': null,
    'sleep-group': '',
    'sleep-riad-must': [],
  });
  assert.equal(withSkipped.score, 100);
  assert.equal(withSkipped.answeredCount, 1);
});

test('partitionWithSmartRelaxation activates when exact matches < 3 and identifies relaxed criterion', () => {
  const listings = [
    {
      id: 'stay-1',
      name: 'Riad One',
      type: 'riad',
      neighborhood: 'Medina',
      lifestyle: ['balanced'],
      amenities: ['breakfast', 'ac'],
    },
    {
      id: 'stay-2',
      name: 'Riad Two',
      type: 'riad',
      neighborhood: 'Medina',
      lifestyle: ['balanced'],
      amenities: ['breakfast'],
    },
    {
      id: 'stay-3',
      name: 'Riad Three',
      type: 'riad',
      neighborhood: 'Medina',
      lifestyle: ['balanced'],
      amenities: ['rooftop'],
    },
  ];

  const answers = {
    'sleep-intent': 'sleep-branch-riad',
    'sleep-budget': 'sleep-balanced',
    'sleep-riad-must': ['sleep-feat-pool'], // none have pool -> 0 exact
  };

  assert.equal(countExactQuizMatches(listings, answers), 0);

  const bucket = partitionWithSmartRelaxation(listings, answers, 'en', 3);
  assert.equal(bucket.exact.length, 0);
  assert.equal(bucket.shouldShowClosest, true);
  assert.ok(bucket.closest.length > 0);
  assert.equal(bucket.relaxedCriterion?.questionId, 'sleep-riad-must');
});

test('getTierForScore maps score thresholds accurately', () => {
  assert.equal(getTierForScore(95), 'strong');
  assert.equal(getTierForScore(85), 'strong');
  assert.equal(getTierForScore(72), 'good');
  assert.equal(getTierForScore(50), 'close');
  assert.equal(getTierForScore(20), 'low');
});

test('buildStayFitSeedFromSleepQuiz seeds overlapping budget and group answers', () => {
  const seed = buildStayFitSeedFromSleepQuiz({
    'sleep-budget': 'sleep-balanced',
    'sleep-group': 'sleep-solo',
  });
  assert.ok(seed.bubbles.includes('budget'));
  assert.deepEqual(seed.answers['budget_tier']?.selectedOptionIds, ['midrange']);
  assert.ok(seed.bubbles.includes('rooms'));
  assert.deepEqual(seed.answers['travel_group']?.selectedOptionIds, ['solo']);
});
