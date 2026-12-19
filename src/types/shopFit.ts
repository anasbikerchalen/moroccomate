/**
 * Shop Fit Check Types
 * Powers "Is this shop right for you?" across ShopDetailView, ResultPage, and CategoryListing
 * without mutating any src/listings/shop/*.shop.ts data files.
 */

import type { ShopListing } from '../listings/types';

export type ShopFitBubbleId =
  | 'pricing'
  | 'craft'
  | 'luggage'
  | 'workshop'
  | 'payment'
  | 'location'
  | 'essentials'
  | 'access';

export type ShopFitImageKey = ShopFitBubbleId;

export interface ShopFitOption {
  id: string;
  label: string;
  sub?: string;
  exclusive?: boolean;
}

export interface ShopFitQuestion {
  id: string;
  bubbleId: ShopFitBubbleId;
  question: string;
  helperText?: string;
  multiSelect?: boolean;
  allowMustHave?: boolean;
  options: ShopFitOption[];
  /** Included in the 1-tap "Quick Check (Top 8 Essentials)" preset */
  isEssential?: boolean;
}

export interface ShopFitBubble {
  id: ShopFitBubbleId;
  title: string;
  shortLabel: string;
  subtitle: string;
  imageKey: ShopFitImageKey;
  accentColor: string;
  questionIds: string[];
}

export interface ShopFitAnswer {
  questionId: string;
  selectedOptionIds: string[];
  skipped?: boolean;
  mustHave?: boolean;
}

export type ShopFitAnswerMap = Record<string, ShopFitAnswer>;

export interface ShopFitProfileInput {
  selectedBubbles: ShopFitBubbleId[];
  quickCheckMode?: boolean;
  answers: ShopFitAnswerMap;
}

export type ShopFitBulletStatus = 'match' | 'warning' | 'mismatch' | 'unconfirmed';

export interface ShopFitBullet {
  id: string;
  questionId: string;
  bubbleId: ShopFitBubbleId;
  status: ShopFitBulletStatus;
  title: string;
  detail: string;
  evidence?: string;
  isMustHave?: boolean;
}

export interface ShopFitDimensionScore {
  bubbleId: ShopFitBubbleId;
  label: string;
  answeredCount: number;
  confirmedCount: number;
  score: number | null;
}

export interface ShopFitUnconfirmedItem {
  questionId: string;
  bubbleId: ShopFitBubbleId;
  label: string;
  promptQuestion: string;
  reason: string;
}

export interface ShopFitComparisonCell {
  bubbleId: ShopFitBubbleId;
  label: string;
  currentSummary: string;
  alternativeSummary: string;
  winner: 'current' | 'alternative' | 'tie';
}

export interface ShopFitAlternative {
  id: string;
  city: string;
  slug: string;
  placeUrl: string;
  name: string;
  type: string;
  shopDomain: 'artisan' | 'essentials';
  neighborhood: string;
  priceLevel: string;
  pricingModel: string;
  rating: number | null;
  reviewCount: number;
  matchPercent: number;
  deltaPercent: number;
  topReasons: string[];
  comparison: ShopFitComparisonCell[];
  listing: ShopListing | Record<string, any>;
}

export type ShopFitVerdictTier =
  | 'excellent'
  | 'good'
  | 'mixed'
  | 'mismatch'
  | 'insufficient';

export interface ShopFitEvaluation {
  shopId: string;
  shopName: string;
  shopDomain: 'artisan' | 'essentials';
  city: string;
  matchPercent: number;
  verdictTier: ShopFitVerdictTier;
  answeredCount: number;
  confirmedCount: number;
  skippedCount: number;
  hasDealbreakerMismatch: boolean;
  dimensionScores: ShopFitDimensionScore[];
  greenLights: ShopFitBullet[];
  watchOuts: ShopFitBullet[];
  unconfirmedItems: ShopFitUnconfirmedItem[];
  whatsappPrompt: string;
  betterAlternatives: ShopFitAlternative[];
}
