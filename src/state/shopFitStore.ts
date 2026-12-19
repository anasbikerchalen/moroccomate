import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type {
  ShopFitAnswer,
  ShopFitAnswerMap,
  ShopFitBubbleId,
  ShopFitProfileInput,
} from '../types/shopFit';

export interface ShopFitState {
  selectedBubbles: ShopFitBubbleId[];
  quickCheckMode: boolean;
  answers: ShopFitAnswerMap;
  completedAt: number | null;

  toggleBubble: (id: ShopFitBubbleId) => void;
  setSelectedBubbles: (ids: ShopFitBubbleId[]) => void;
  setQuickCheckMode: (enabled: boolean) => void;
  setAnswerOption: (
    questionId: string,
    optionId: string,
    options?: { multiSelect?: boolean; exclusive?: boolean }
  ) => void;
  toggleSkipQuestion: (questionId: string) => void;
  toggleMustHave: (questionId: string) => void;
  markCompleted: () => void;
  seedFromShopQuiz: (bubbles: ShopFitBubbleId[], seededAnswers: ShopFitAnswerMap) => void;
  resetQuiz: () => void;
}

export const useShopFitStore = create<ShopFitState>()(
  persist(
    (set) => ({
      selectedBubbles: [],
      quickCheckMode: false,
      answers: {},
      completedAt: null,

      toggleBubble: (id) =>
        set((state) => {
          const exists = state.selectedBubbles.includes(id);
          const next = exists
            ? state.selectedBubbles.filter((b) => b !== id)
            : [...state.selectedBubbles, id];
          return {
            selectedBubbles: next,
            quickCheckMode: false,
          };
        }),

      setSelectedBubbles: (ids) =>
        set({
          selectedBubbles: Array.from(new Set(ids)),
          quickCheckMode: false,
        }),

      setQuickCheckMode: (enabled) =>
        set({
          quickCheckMode: enabled,
        }),

      setAnswerOption: (questionId, optionId, opts) =>
        set((state) => {
          const prev: ShopFitAnswer = state.answers[questionId] || {
            questionId,
            selectedOptionIds: [],
          };

          let nextSelected: string[];
          if (opts?.multiSelect) {
            if (opts.exclusive) {
              nextSelected = prev.selectedOptionIds.includes(optionId) ? [] : [optionId];
            } else {
              const withoutExclusive = prev.selectedOptionIds.filter(
                (id) => id !== 'none' && id !== 'any_craft' && id !== 'flexible_area'
              );
              nextSelected = withoutExclusive.includes(optionId)
                ? withoutExclusive.filter((id) => id !== optionId)
                : [...withoutExclusive, optionId];
            }
          } else {
            nextSelected = [optionId];
          }

          return {
            answers: {
              ...state.answers,
              [questionId]: {
                ...prev,
                questionId,
                selectedOptionIds: nextSelected,
                skipped: false,
              },
            },
          };
        }),

      toggleSkipQuestion: (questionId) =>
        set((state) => {
          const prev: ShopFitAnswer = state.answers[questionId] || {
            questionId,
            selectedOptionIds: [],
          };
          const nextSkipped = !prev.skipped;
          return {
            answers: {
              ...state.answers,
              [questionId]: {
                ...prev,
                questionId,
                skipped: nextSkipped,
                selectedOptionIds: nextSkipped ? [] : prev.selectedOptionIds,
                mustHave: nextSkipped ? false : prev.mustHave,
              },
            },
          };
        }),

      toggleMustHave: (questionId) =>
        set((state) => {
          const prev: ShopFitAnswer = state.answers[questionId] || {
            questionId,
            selectedOptionIds: [],
          };
          return {
            answers: {
              ...state.answers,
              [questionId]: {
                ...prev,
                questionId,
                mustHave: !prev.mustHave,
              },
            },
          };
        }),

      markCompleted: () => set({ completedAt: Date.now() }),

      seedFromShopQuiz: (bubbles, seededAnswers) =>
        set((state) => {
          if (state.completedAt !== null) return state;
          const mergedAnswers: ShopFitAnswerMap = { ...state.answers };
          for (const [qId, ans] of Object.entries(seededAnswers)) {
            const existing = mergedAnswers[qId];
            if (!existing || (!existing.skipped && existing.selectedOptionIds.length === 0)) {
              mergedAnswers[qId] = ans;
            }
          }
          const mergedBubbles = Array.from(new Set([...state.selectedBubbles, ...bubbles]));
          return {
            selectedBubbles: mergedBubbles,
            answers: mergedAnswers,
          };
        }),

      resetQuiz: () =>
        set({
          selectedBubbles: [],
          quickCheckMode: false,
          answers: {},
          completedAt: null,
        }),
    }),
    {
      name: 'morocco-shop-fit-profile-v1',
    }
  )
);

export function getShopFitProfileInput(
  state: Pick<ShopFitState, 'selectedBubbles' | 'quickCheckMode' | 'answers'>
): ShopFitProfileInput {
  return {
    selectedBubbles: state.selectedBubbles,
    quickCheckMode: state.quickCheckMode,
    answers: state.answers,
  };
}

export function hasActiveShopFitProfile(
  state: Pick<ShopFitState, 'answers' | 'completedAt'>
): boolean {
  if (state.completedAt !== null) return true;
  return Object.values(state.answers).some(
    (a) => !a.skipped && Array.isArray(a.selectedOptionIds) && a.selectedOptionIds.length > 0
  );
}
