/**
 * =========================================================================
 * UNIFIED DECISION-TREE MATCH & SMART RELAXATION ENGINE
 * =========================================================================
 * Deterministic, read-only scoring and relaxation across all 4 categories:
 *   - Food & Drink (foodQuiz)
 *   - Things to Do (thingsQuiz)
 *   - Stays / Sleep (sleepQuiz)
 *   - Shopping (shopQuiz)
 *
 * Also bridges Sleep branching quiz answers into Stay Fit baseline seeds.
 */

import type { QuizQuestion } from '../data/explore/questions';
import {
  getTagForOptionId,
  getQuizWeightForQuestionId,
  getQuizOptionLabel,
  QUIZ_STOP_WORDS,
} from '../data/explore/questions';
import {
  FOOD_TREE_ROOT_ID,
  FOOD_BRANCH_QUESTIONS,
  FOOD_TREE_FOLLOW_UP_QUESTION_IDS,
  FOOD_TREE_OPTION_IDS,
  matchesFoodQuizAnswer,
} from '../data/explore/foodQuiz';
import {
  THINGS_TREE_ROOT_ID,
  THINGS_ROAD_QUESTIONS,
  THINGS_TREE_FOLLOW_UP_QUESTION_IDS,
  THINGS_TREE_OPTION_IDS,
  matchesThingsQuizAnswer,
} from '../data/explore/thingsQuiz';
import {
  SLEEP_TREE_ROOT_ID,
  SLEEP_BRANCH_QUESTIONS,
  SLEEP_TREE_FOLLOW_UP_QUESTION_IDS,
  SLEEP_TREE_OPTION_IDS,
  matchesSleepQuizAnswer,
} from '../data/explore/sleepQuiz';
import {
  SHOP_TREE_ROOT_ID,
  SHOP_BRANCH_QUESTIONS,
  SHOP_TREE_FOLLOW_UP_QUESTION_IDS,
  SHOP_TREE_OPTION_IDS,
  matchesShopQuizAnswer,
} from '../data/explore/shopQuiz';
import type { AppLanguage } from '../utils/localeRouting';
import type { StayFitAnswerMap, StayFitBubbleId } from '../types/stayFit';
import type { ShopFitAnswerMap, ShopFitBubbleId } from '../types/shopFit';

export type QuizMatchTier = 'strong' | 'good' | 'close' | 'low';

export interface QuizMatchEvaluation {
  score: number; // 0-100
  tier: QuizMatchTier;
  isExact: boolean;
  answeredCount: number;
  matchedCount: number;
  matchedLabels: string[];
  missedCriteria: { questionId: string; label: string; weight: 'hard' | 'strong' | 'soft' }[];
}

export interface RelaxedBucketResult<T> {
  exact: (T & { quizEval: QuizMatchEvaluation })[];
  closest: (T & { quizEval: QuizMatchEvaluation })[];
  relaxedCriterion: { questionId: string; label: string; weight: 'hard' | 'strong' | 'soft' } | null;
  shouldShowClosest: boolean;
}

const WEIGHT_POINTS: Record<'hard' | 'strong' | 'soft', number> = {
  hard: 3,
  strong: 2,
  soft: 1,
};

const IGNORED_ANSWER_KEYS = new Set([
  'quick-category',
  'dish-filter',
  'stay-style',
  'shopping-category',
]);

/** Returns all root question IDs for branching trees across the 4 categories. */
export const BRANCH_ROOT_IDS = new Set<string>([
  FOOD_TREE_ROOT_ID,
  THINGS_TREE_ROOT_ID,
  SLEEP_TREE_ROOT_ID,
  SHOP_TREE_ROOT_ID,
]);

/** Returns the follow-up question IDs to clear when switching a root branch. */
export function getFollowUpIdsForRoot(rootQuestionId: string): string[] {
  if (rootQuestionId === FOOD_TREE_ROOT_ID) return Array.from(FOOD_TREE_FOLLOW_UP_QUESTION_IDS);
  if (rootQuestionId === THINGS_TREE_ROOT_ID) return Array.from(THINGS_TREE_FOLLOW_UP_QUESTION_IDS);
  if (rootQuestionId === SLEEP_TREE_ROOT_ID) return Array.from(SLEEP_TREE_FOLLOW_UP_QUESTION_IDS);
  if (rootQuestionId === SHOP_TREE_ROOT_ID) return Array.from(SHOP_TREE_FOLLOW_UP_QUESTION_IDS);
  return [];
}

/** Resolves the live question sequence for any category (flat or branching). */
export function resolveEffectiveQuestions(
  baseQuestions: QuizQuestion[],
  answers: Record<string, any>
): { questions: QuizQuestion[]; estimatedTotal: number; isPendingBranch: boolean } {
  if (baseQuestions.length === 1) {
    const rootId = baseQuestions[0].id;
    const chosen = answers[rootId];
    if (rootId === THINGS_TREE_ROOT_ID) {
      const branch = chosen ? THINGS_ROAD_QUESTIONS[chosen] || [] : [];
      return {
        questions: [baseQuestions[0], ...branch],
        estimatedTotal: chosen ? 1 + branch.length : 5,
        isPendingBranch: !chosen,
      };
    }
    if (rootId === FOOD_TREE_ROOT_ID) {
      const branch = chosen ? FOOD_BRANCH_QUESTIONS[chosen] || [] : [];
      return {
        questions: [baseQuestions[0], ...branch],
        estimatedTotal: chosen ? 1 + branch.length : 4,
        isPendingBranch: !chosen,
      };
    }
    if (rootId === SLEEP_TREE_ROOT_ID) {
      const branch = chosen ? SLEEP_BRANCH_QUESTIONS[chosen] || [] : [];
      return {
        questions: [baseQuestions[0], ...branch],
        estimatedTotal: chosen ? 1 + branch.length : 4,
        isPendingBranch: !chosen,
      };
    }
    if (rootId === SHOP_TREE_ROOT_ID) {
      const branch = chosen ? SHOP_BRANCH_QUESTIONS[chosen] || [] : [];
      return {
        questions: [baseQuestions[0], ...branch],
        estimatedTotal: chosen ? 1 + branch.length : 4,
        isPendingBranch: !chosen,
      };
    }
  }
  return {
    questions: baseQuestions,
    estimatedTotal: baseQuestions.length,
    isPendingBranch: false,
  };
}

/** Checks whether a single listing satisfies one quiz answer (single or multi-select OR). */
export function answerMatchesListing(
  item: any,
  questionId: string,
  answerIds: string[]
): boolean {
  if (!item || !answerIds.length) return true;

  return answerIds.some((id) => {
    if (FOOD_TREE_OPTION_IDS.has(id)) return matchesFoodQuizAnswer(item, id);
    if (THINGS_TREE_OPTION_IDS.has(id)) return matchesThingsQuizAnswer(item, id);
    if (SLEEP_TREE_OPTION_IDS.has(id)) return matchesSleepQuizAnswer(item, id);
    if (SHOP_TREE_OPTION_IDS.has(id)) return matchesShopQuizAnswer(item, id);

    if (questionId === 'base-lifestyle' || questionId === 'ft-style') {
      const tag = getTagForOptionId(id);
      if (item.priceLevel) {
        const priceMap: Record<string, string[]> = {
          lean: ['budget'],
          balanced: ['mid-range'],
          premium: ['premium', 'luxury'],
        };
        return priceMap[tag]?.includes(item.priceLevel) ?? false;
      }
      return Array.isArray(item.lifestyle)
        ? item.lifestyle.includes(tag)
        : String(item.lifestyle || '').toLowerCase() === tag;
    }

    if (questionId === 'base-group') {
      const tag = getTagForOptionId(id);
      return Array.isArray(item.groupTypes) && item.groupTypes.includes(tag);
    }

    const tagMap: Record<string, string> = {
      relaxed: 'relaxed-energy',
      moderate: 'moderate-energy',
      active: 'active-energy',
    };
    const answerTag = getTagForOptionId(id);
    const targetTag = tagMap[answerTag] || answerTag;

    if (item.tags?.includes(targetTag) || item.archetypeAffinity?.includes(targetTag)) {
      return true;
    }

    const searchableText = [
      item.name,
      item.title,
      item.description,
      item.type,
      item.category,
      item.cuisine,
      String(item.neighborhood || ''),
      String(item.locationSummary || ''),
      ...(Array.isArray(item.vibeTags) ? item.vibeTags : []),
      ...(Array.isArray(item.tags) ? item.tags : []),
      ...(Array.isArray(item.archetypeAffinity) ? item.archetypeAffinity : []),
      ...(Array.isArray(item.foodStyles) ? item.foodStyles : []),
      ...(Array.isArray(item.experienceTypes) ? item.experienceTypes : []),
      ...(Array.isArray(item.mealTypes) ? item.mealTypes : []),
      ...(Array.isArray(item.amenities) ? item.amenities : []),
      ...(Array.isArray(item.productCategories) ? item.productCategories : []),
    ]
      .filter(Boolean)
      .map((t: any) => String(t).toLowerCase());

    const parts = id
      .toLowerCase()
      .split('-')
      .filter((p: string) => p.length >= 4 && !QUIZ_STOP_WORDS.has(p));

    return parts.length > 0
      ? parts.some((part: string) => searchableText.some((text: string) => text.includes(part)))
      : searchableText.some((text: string) => text.includes(id.toLowerCase()));
  });
}

/** Counts how many listings satisfy ALL non-empty quiz answers (strict AND). */
export function countExactQuizMatches(
  listings: any[],
  answers: Record<string, any>
): number {
  if (!listings.length) return 0;
  const activeEntries = Object.entries(answers).filter(([qId, val]) => {
    if (IGNORED_ANSWER_KEYS.has(qId)) return false;
    if (!val) return false;
    if (Array.isArray(val)) return val.length > 0;
    return true;
  });
  if (!activeEntries.length) return listings.length;

  return listings.filter((item) =>
    activeEntries.every(([qId, val]) => {
      const ids = Array.isArray(val) ? val : [String(val)];
      return answerMatchesListing(item, qId, ids);
    })
  ).length;
}

export function getTierForScore(score: number): QuizMatchTier {
  if (score >= 85) return 'strong';
  if (score >= 65) return 'good';
  if (score >= 45) return 'close';
  return 'low';
}

/**
 * Evaluates a listing against a traveler's answered quiz questions.
 * Skipped / empty questions are excluded from the denominator so skipping
 * never penalizes a listing's % Match score.
 */
export function evaluateListingMatch(
  item: any,
  answers: Record<string, any>,
  lang: AppLanguage = 'en'
): QuizMatchEvaluation {
  const activeEntries = Object.entries(answers).filter(([qId, val]) => {
    if (IGNORED_ANSWER_KEYS.has(qId)) return false;
    if (!val) return false;
    if (Array.isArray(val)) return val.length > 0;
    return true;
  });

  if (activeEntries.length === 0) {
    return {
      score: 100,
      tier: 'strong',
      isExact: true,
      answeredCount: 0,
      matchedCount: 0,
      matchedLabels: [],
      missedCriteria: [],
    };
  }

  let earnedPoints = 0;
  let totalPoints = 0;
  let matchedCount = 0;
  const matchedLabels: string[] = [];
  const missedCriteria: { questionId: string; label: string; weight: 'hard' | 'strong' | 'soft' }[] = [];

  for (const [questionId, rawVal] of activeEntries) {
    const weight = getQuizWeightForQuestionId(questionId);
    const pts = WEIGHT_POINTS[weight];
    const ids = (Array.isArray(rawVal) ? rawVal : [String(rawVal)]).map(String);

    if (ids.length > 1) {
      // Multi-select: proportional credit for how many selected options match
      let subMatched = 0;
      for (const optId of ids) {
        if (answerMatchesListing(item, questionId, [optId])) {
          subMatched += 1;
          matchedLabels.push(getQuizOptionLabel(questionId, optId, lang));
        } else {
          missedCriteria.push({
            questionId,
            label: getQuizOptionLabel(questionId, optId, lang),
            weight,
          });
        }
      }
      totalPoints += pts;
      earnedPoints += pts * (subMatched / ids.length);
      if (subMatched > 0) matchedCount += 1;
    } else {
      const optId = ids[0];
      const label = getQuizOptionLabel(questionId, optId, lang);
      totalPoints += pts;
      if (answerMatchesListing(item, questionId, [optId])) {
        earnedPoints += pts;
        matchedCount += 1;
        matchedLabels.push(label);
      } else {
        missedCriteria.push({ questionId, label, weight });
      }
    }
  }

  const score = totalPoints > 0 ? Math.max(0, Math.min(100, Math.round((earnedPoints / totalPoints) * 100))) : 100;
  const isExact = missedCriteria.length === 0;

  return {
    score,
    tier: getTierForScore(score),
    isExact,
    answeredCount: activeEntries.length,
    matchedCount,
    matchedLabels: Array.from(new Set(matchedLabels)).slice(0, 4),
    missedCriteria,
  };
}

/**
 * Splits a scored listing list into Exact Matches and smart Closest Matches
 * when strict answers yield fewer than `minExactCount` (default 3) listings.
 * Picks the single softest/most-commonly-missed criterion to explain what was relaxed.
 */
export function partitionWithSmartRelaxation<T>(
  listings: T[],
  answers: Record<string, any>,
  lang: AppLanguage = 'en',
  minExactCount = 3
): RelaxedBucketResult<T> {
  const evaluated = listings.map((item) => ({
    ...item,
    quizEval: evaluateListingMatch(item, answers, lang),
  }));

  const hasAnswers = evaluated.some((e) => e.quizEval.answeredCount > 0);
  if (!hasAnswers) {
    return {
      exact: evaluated,
      closest: [],
      relaxedCriterion: null,
      shouldShowClosest: false,
    };
  }

  const exact = evaluated
    .filter((e) => e.quizEval.isExact)
    .sort((a, b) => b.quizEval.score - a.quizEval.score);

  const nonExact = evaluated
    .filter((e) => !e.quizEval.isExact && e.quizEval.score >= 30)
    .sort((a, b) => b.quizEval.score - a.quizEval.score);

  const shouldShowClosest = exact.length < minExactCount && nonExact.length > 0;

  let relaxedCriterion: { questionId: string; label: string; weight: 'hard' | 'strong' | 'soft' } | null = null;
  if (shouldShowClosest) {
    // Prefer relaxing soft -> strong -> hard, breaking ties by how many top close matches missed it
    const missCounts = new Map<string, { questionId: string; label: string; weight: 'hard' | 'strong' | 'soft'; count: number }>();
    for (const item of nonExact.slice(0, 12)) {
      for (const m of item.quizEval.missedCriteria) {
        const key = `${m.questionId}:${m.label}`;
        const existing = missCounts.get(key);
        if (existing) existing.count += 1;
        else missCounts.set(key, { ...m, count: 1 });
      }
    }
    const weightOrder = { soft: 0, strong: 1, hard: 2 };
    const ranked = Array.from(missCounts.values()).sort((a, b) => {
      if (weightOrder[a.weight] !== weightOrder[b.weight]) {
        return weightOrder[a.weight] - weightOrder[b.weight];
      }
      return b.count - a.count;
    });
    if (ranked[0]) {
      relaxedCriterion = {
        questionId: ranked[0].questionId,
        label: ranked[0].label,
        weight: ranked[0].weight,
      };
    }
  }

  return {
    exact,
    closest: nonExact,
    relaxedCriterion,
    shouldShowClosest,
  };
}

/**
 * Maps overlapping answers from the Sleep branching quiz into baseline seeds
 * for Stay Fit (`useStayFitStore`) so travelers never have to repeat basics.
 */
export function buildStayFitSeedFromSleepQuiz(sleepAnswers: Record<string, any>): {
  bubbles: StayFitBubbleId[];
  answers: StayFitAnswerMap;
} {
  const bubbles = new Set<StayFitBubbleId>();
  const answers: StayFitAnswerMap = {};

  const budget = sleepAnswers['sleep-budget'] || sleepAnswers['base-lifestyle'];
  if (budget === 'sleep-lean' || budget === 'lean') {
    bubbles.add('budget');
    answers['budget_tier'] = { questionId: 'budget_tier', selectedOptionIds: ['budget'] };
  } else if (budget === 'sleep-balanced' || budget === 'balanced') {
    bubbles.add('budget');
    answers['budget_tier'] = { questionId: 'budget_tier', selectedOptionIds: ['midrange'] };
  } else if (budget === 'sleep-premium' || budget === 'premium') {
    bubbles.add('budget');
    answers['budget_tier'] = { questionId: 'budget_tier', selectedOptionIds: ['luxury'] };
  }

  const group = sleepAnswers['sleep-group'] || sleepAnswers['base-group'];
  if (group === 'sleep-solo' || group === 'solo') {
    bubbles.add('rooms');
    answers['travel_group'] = { questionId: 'travel_group', selectedOptionIds: ['solo'] };
  } else if (group === 'sleep-couple' || group === 'couple') {
    bubbles.add('rooms');
    answers['travel_group'] = { questionId: 'travel_group', selectedOptionIds: ['couple'] };
  } else if (group === 'sleep-family' || group === 'family') {
    bubbles.add('rooms');
    answers['travel_group'] = { questionId: 'travel_group', selectedOptionIds: ['family'] };
  } else if (group === 'sleep-friends' || group === 'friends') {
    bubbles.add('rooms');
    answers['travel_group'] = { questionId: 'travel_group', selectedOptionIds: ['friends'] };
  }

  const loc =
    sleepAnswers['sleep-riad-location'] ||
    sleepAnswers['sleep-hotel-setting'] ||
    sleepAnswers['sleep-budget-loc'];
  if (loc === 'sleep-loc-medina') {
    bubbles.add('location');
    answers['location_area'] = { questionId: 'location_area', selectedOptionIds: ['medina'] };
  } else if (loc === 'sleep-loc-beach') {
    bubbles.add('location');
    answers['location_area'] = { questionId: 'location_area', selectedOptionIds: ['beach'] };
  } else if (loc === 'sleep-loc-modern') {
    bubbles.add('location');
    answers['location_area'] = { questionId: 'location_area', selectedOptionIds: ['modern'] };
  } else if (loc === 'sleep-loc-garden') {
    bubbles.add('location');
    answers['location_area'] = { questionId: 'location_area', selectedOptionIds: ['nature'] };
  }

  const mustHaves: string[] = [
    ...(Array.isArray(sleepAnswers['sleep-riad-must']) ? sleepAnswers['sleep-riad-must'] : []),
    ...(Array.isArray(sleepAnswers['sleep-hotel-must']) ? sleepAnswers['sleep-hotel-must'] : []),
    ...(Array.isArray(sleepAnswers['sleep-budget-must']) ? sleepAnswers['sleep-budget-must'] : []),
    ...(Array.isArray(sleepAnswers['sleep-escape-must']) ? sleepAnswers['sleep-escape-must'] : []),
  ];

  if (mustHaves.includes('sleep-feat-breakfast')) {
    bubbles.add('food');
    answers['breakfast_pref'] = { questionId: 'breakfast_pref', selectedOptionIds: ['included'] };
  }
  if (mustHaves.includes('sleep-feat-freecancel')) {
    bubbles.add('booking');
    answers['cancellation_pref'] = { questionId: 'cancellation_pref', selectedOptionIds: ['free_cancel'] };
  }

  return {
    bubbles: Array.from(bubbles),
    answers,
  };
}

/**
 * Maps answers from the Shopping branching quiz into baseline seeds for
 * Shop Fit (`useShopFitStore`) so travelers never repeat choices.
 */
export function buildShopFitSeedFromShopQuiz(shopAnswers: Record<string, any>): {
  bubbles: ShopFitBubbleId[];
  answers: ShopFitAnswerMap;
} {
  const bubbles = new Set<ShopFitBubbleId>();
  const answers: ShopFitAnswerMap = {};

  const pricing = shopAnswers['shop-pricing-style'];
  if (pricing === 'shop-price-fixed') {
    bubbles.add('pricing');
    answers['shop_price_style'] = { questionId: 'shop_price_style', selectedOptionIds: ['strict_fixed'] };
  } else if (pricing === 'shop-price-coop') {
    bubbles.add('pricing');
    answers['shop_price_style'] = { questionId: 'shop_price_style', selectedOptionIds: ['cooperative_fair'] };
  } else if (pricing === 'shop-price-souk') {
    bubbles.add('pricing');
    answers['shop_price_style'] = { questionId: 'shop_price_style', selectedOptionIds: ['friendly_bargain'] };
  }

  const budget = shopAnswers['shop-budget'];
  if (budget === 'shop-tier-budget') {
    bubbles.add('pricing');
    answers['shop_budget_tier'] = { questionId: 'shop_budget_tier', selectedOptionIds: ['budget'] };
  } else if (budget === 'shop-tier-mid') {
    bubbles.add('pricing');
    answers['shop_budget_tier'] = { questionId: 'shop_budget_tier', selectedOptionIds: ['mid-range'] };
  } else if (budget === 'shop-tier-premium') {
    bubbles.add('pricing');
    answers['shop_budget_tier'] = { questionId: 'shop_budget_tier', selectedOptionIds: ['premium'] };
  }

  const intent = shopAnswers['shop-intent'];
  const craftFocus = shopAnswers['shop-crafts-focus'] || shopAnswers['shop-gifts-focus'] || shopAnswers['shop-fashion-focus'];
  const workshopVibe = shopAnswers['shop-workshop-vibe'];

  const craftGoals: string[] = [];
  if (craftFocus === 'shop-item-rugs') craftGoals.push('rugs_textiles');
  else if (craftFocus === 'shop-item-ceramics' || craftFocus === 'shop-item-woodbrass') craftGoals.push('ceramics_decor');
  else if (craftFocus === 'shop-item-leather' || craftFocus === 'shop-item-apparel') craftGoals.push('leather_fashion');
  else if (craftFocus === 'shop-item-argan' || craftFocus === 'shop-item-spices') craftGoals.push('argan_spices');
  else if (craftFocus === 'shop-item-jewelry') craftGoals.push('jewelry_wood');
  else if (intent === 'shop-branch-crafts') craftGoals.push('rugs_textiles', 'ceramics_decor');
  else if (intent === 'shop-branch-gifts') craftGoals.push('argan_spices');
  else if (intent === 'shop-branch-fashion') craftGoals.push('leather_fashion');

  if (craftGoals.length > 0) {
    bubbles.add('craft');
    answers['shop_focus_goal'] = { questionId: 'shop_focus_goal', selectedOptionIds: craftGoals };
  }

  if (workshopVibe === 'shop-exp-live') {
    bubbles.add('workshop');
    answers['shop_workshop_visit'] = { questionId: 'shop_workshop_visit', selectedOptionIds: ['must_workshop'] };
  } else if (workshopVibe === 'shop-exp-essentials') {
    bubbles.add('essentials');
    answers['shop_essentials_need'] = { questionId: 'shop_essentials_need', selectedOptionIds: ['essentials_required'] };
  }

  return {
    bubbles: Array.from(bubbles),
    answers,
  };
}
