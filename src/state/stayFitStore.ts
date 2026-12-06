import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type {
  StayFitAnswer,
  StayFitAnswerMap,
  StayFitBubbleId,
  StayFitProfileInput,
} from '../types/stayFit';

export interface StayFitState {
  selectedBubbles: StayFitBubbleId[];
  quickCheckMode: boolean;
  answers: StayFitAnswerMap;
  completedAt: number | null;

  toggleBubble: (id: StayFitBubbleId) => void;
  setSelectedBubbles: (ids: StayFitBubbleId[]) => void;
  setQuickCheckMode: (enabled: boolean) => void;
  setAnswerOption: (
    questionId: string,
    optionId: string,
    options?: { multiSelect?: boolean; exclusive?: boolean }
  ) => void;
  toggleSkipQuestion: (questionId: string) => void;
  toggleMustHave: (questionId: string) => void;
  markCompleted: () => void;
  seedFromSleepQuiz: (bubbles: StayFitBubbleId[], seededAnswers: StayFitAnswerMap) => void;
  resetQuiz: () => void;
}

export const useStayFitStore = create<StayFitState>()(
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
          const prev: StayFitAnswer = state.answers[questionId] || {
            questionId,
            selectedOptionIds: [],
          };

          let nextSelected: string[];
          if (opts?.multiSelect) {
            if (opts.exclusive) {
              nextSelected = prev.selectedOptionIds.includes(optionId)
                ? []
                : [optionId];
            } else {
              const withoutNone = prev.selectedOptionIds.filter(
                (id) => id !== 'none' && id !== 'standard_hours'
              );
              nextSelected = withoutNone.includes(optionId)
                ? withoutNone.filter((id) => id !== optionId)
                : [...withoutNone, optionId];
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
          const prev: StayFitAnswer = state.answers[questionId] || {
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
          const prev: StayFitAnswer = state.answers[questionId] || {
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

      seedFromSleepQuiz: (bubbles, seededAnswers) =>
        set((state) => {
          // Do not overwrite an already-completed Stay Fit assessment
          if (state.completedAt !== null) return state;
          const mergedAnswers: StayFitAnswerMap = { ...state.answers };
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
      name: 'morocco-stay-fit-profile-v1',
    }
  )
);

export function getStayFitProfileInput(state: Pick<StayFitState, 'selectedBubbles' | 'quickCheckMode' | 'answers'>): StayFitProfileInput {
  return {
    selectedBubbles: state.selectedBubbles,
    quickCheckMode: state.quickCheckMode,
    answers: state.answers,
  };
}

export function hasActiveStayFitProfile(state: Pick<StayFitState, 'answers' | 'completedAt'>): boolean {
  if (state.completedAt !== null) return true;
  return Object.values(state.answers).some(
    (a) => !a.skipped && Array.isArray(a.selectedOptionIds) && a.selectedOptionIds.length > 0
  );
}
