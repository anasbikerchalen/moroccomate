/**
 * Stay Fit Quiz & Decision Assistant Types
 * Powers "Is this stay right for me?" across all StayDetailView pages
 * without mutating the 25 city *.sleep.ts data files.
 */

import type { SleepListing } from '../listings/types';

export type StayFitBubbleId =
  | 'budget'
  | 'location'
  | 'rooms'
  | 'facilities'
  | 'food'
  | 'trust'
  | 'booking'
  | 'morocco_locals'
  | 'accessibility'
  | 'tourists_extras';

export type StayFitImageKey =
  | 'budget'
  | 'location'
  | 'rooms'
  | 'facilities'
  | 'food'
  | 'trust'
  | 'booking'
  | 'morocco_locals'
  | 'accessibility'
  | 'tourists_extras';

export interface StayFitOption {
  id: string;
  label: string;
  sub?: string;
  /** Optional mutually exclusive option (e.g., "None / No dietary restrictions") */
  exclusive?: boolean;
}

export interface StayFitQuestion {
  id: string;
  bubbleId: StayFitBubbleId;
  question: string;
  helperText?: string;
  multiSelect?: boolean;
  allowMustHave?: boolean;
  options: StayFitOption[];
  /** Included in the 1-tap "Quick Full Check (Top 10 Essentials)" preset */
  isEssential?: boolean;
}

export interface StayFitBubble {
  id: StayFitBubbleId;
  title: string;
  shortLabel: string;
  subtitle: string;
  imageKey: StayFitImageKey;
  accentColor: string;
  questionIds: string[];
}

export interface StayFitAnswer {
  questionId: string;
  selectedOptionIds: string[];
  skipped?: boolean;
  mustHave?: boolean;
}

export type StayFitAnswerMap = Record<string, StayFitAnswer>;

export interface StayFitProfileInput {
  selectedBubbles: StayFitBubbleId[];
  quickCheckMode?: boolean;
  answers: StayFitAnswerMap;
}

export type StayFitBulletStatus = 'match' | 'warning' | 'mismatch' | 'unconfirmed';

export interface StayFitBullet {
  id: string;
  questionId: string;
  bubbleId: StayFitBubbleId;
  status: StayFitBulletStatus;
  title: string;
  detail: string;
  evidence?: string;
  isMustHave?: boolean;
}

export interface StayFitDimensionScore {
  bubbleId: StayFitBubbleId;
  label: string;
  answeredCount: number;
  confirmedCount: number;
  score: number | null; // 0..100 or null if no confirmed answers in this dimension
}

export interface StayFitUnconfirmedItem {
  questionId: string;
  bubbleId: StayFitBubbleId;
  label: string;
  promptQuestion: string;
  reason: string;
}

export interface StayFitComparisonCell {
  bubbleId: StayFitBubbleId;
  label: string;
  currentSummary: string;
  alternativeSummary: string;
  winner: 'current' | 'alternative' | 'tie';
}

export interface StayFitAlternative {
  id: string;
  city: string;
  slug: string;
  placeUrl: string;
  name: string;
  type: string;
  neighborhood: string;
  lifestyle: string;
  pricePerNight: number;
  rating: number | null;
  reviewCount: number;
  matchPercent: number;
  deltaPercent: number;
  topReasons: string[];
  comparison: StayFitComparisonCell[];
  affiliateUrl: string;
  listing: SleepListing | Record<string, any>;
}

export type StayFitVerdictTier =
  | 'excellent'
  | 'good'
  | 'mixed'
  | 'mismatch'
  | 'insufficient';

export interface StayFitEvaluation {
  stayId: string;
  stayName: string;
  city: string;
  matchPercent: number;
  verdictTier: StayFitVerdictTier;
  answeredCount: number;
  confirmedCount: number;
  skippedCount: number;
  hasDealbreakerMismatch: boolean;
  dimensionScores: StayFitDimensionScore[];
  greenLights: StayFitBullet[];
  watchOuts: StayFitBullet[];
  unconfirmedItems: StayFitUnconfirmedItem[];
  whatsappPrompt: string;
  betterAlternatives: StayFitAlternative[];
}
