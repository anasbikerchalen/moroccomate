import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { ExploreCategory, ArchetypeId, ThingsToDoSubCategory, SportIntent, SportFacilityType, SportExperienceType } from '../types';

export type ExploreView = 'hub' | 'decision' | 'quiz' | 'results' | 'listing' | 'detail' | 'gallery' | 'subcategory' | 'sport-path' | 'curated-eat' | 'curated-sleep' | 'curated-things' | 'shopping-categories' | 'free-scroll';

export interface CategoryQuizProfile {
  answers: Record<string, any>;
  skippedIds: string[];
  completedAt: number | null;
  cityId?: string;
}

export interface FilterState {
  search: string;
  types: string[];
  cities: string[];
  priceRange: [number, number];
  rating: number;
  sortBy: 'match' | 'popular' | 'rating' | 'price' | 'distance';
  hasPool?: boolean;
  hasAC?: boolean;
  vibes: string[];
  neighborhoods: string[];
  isVegetarian?: boolean;
  isHalal?: boolean;
  isWheelchairAccessible?: boolean;
  servesAlcohol?: boolean;
  isKidFriendly?: boolean;
  isVerified?: boolean;
  isFixedPrice?: boolean;
  isNoHassle?: boolean;
  isWorkshop?: boolean;
  isLocalFav?: boolean;
  isOpenNow?: boolean;
  shopDomain?: 'all' | 'artisan' | 'essentials';
  acceptsCards?: boolean;
  hasShipping?: boolean;
}

export interface ContextData {
  userLocation?: { city: string; area?: string; coordinates?: [number, number] };
  userRoute?: { from: string; to: string; via: string; distance: number; duration: string };
  departure?: { date: string; time: string; airport: string; timeRemaining: number };
}

interface ExploreState {
  view: ExploreView;
  history: ExploreView[];
  activeCategory: ExploreCategory | null;
  activeSubCategory: ThingsToDoSubCategory | null;
  sportIntent: SportIntent | null;
  sportFacilityType: SportFacilityType | null;
  sportExperienceType: SportExperienceType | null;
  activeItemId: string | null;
  omitGoogleImage: boolean;
  modalOpen: boolean;
  quizAnswers: Record<string, any>;
  categoryProfiles: Record<string, CategoryQuizProfile>;
  draftSteps: Record<string, number>;
  archetype: ArchetypeId | null;
  secondaryArchetype: ArchetypeId | null;
  filters: FilterState;
  context: ContextData;
  exploredCategories: string[];
  setView: (view: ExploreView) => void;
  pushView: (view: ExploreView) => void;
  popView: () => void;
  setActiveCategory: (category: ExploreCategory | null) => void;
  setActiveSubCategory: (sub: ThingsToDoSubCategory | null) => void;
  setSportIntent: (intent: SportIntent | null) => void;
  setSportFacilityType: (type: SportFacilityType | null) => void;
  setSportExperienceType: (type: SportExperienceType | null) => void;
  setActiveItem: (itemId: string | null) => void;
  setOmitGoogleImage: (omit: boolean) => void;
  setModalOpen: (open: boolean) => void;
  setQuizAnswer: (questionId: string, answer: any) => void;
  saveCategoryProfile: (category: string, answers: Record<string, any>, skippedIds?: string[], cityId?: string) => void;
  clearCategoryProfile: (category?: string | null) => void;
  setDraftStep: (category: string, step: number) => void;
  setArchetype: (archetype: ArchetypeId | null) => void;
  setFilter: (key: keyof FilterState, value: any) => void;
  setFilters: (filters: Partial<FilterState>) => void;
  resetFilters: () => void;
  setContext: (context: Partial<ContextData>) => void;
  addExploredCategory: (categoryId: string) => void;
  applyQuizAutoFilters: (quizAnswers: Record<string, any>) => void;
  resetExplore: () => void;
}

const initialFilters: FilterState = {
  search: '',
  types: [],
  cities: [],
  priceRange: [0, 1000],
  rating: 0,
  sortBy: 'popular',
  vibes: [],
  neighborhoods: [],
  isVegetarian: false,
  isHalal: false,
  isWheelchairAccessible: false,
  servesAlcohol: false,
  isKidFriendly: false,
  shopDomain: 'all',
  acceptsCards: false,
  hasShipping: false,
};

export const useExploreStore = create<ExploreState>()(
  persist(
    (set) => ({
      view: 'hub',
      history: [],
      activeCategory: null,
      activeSubCategory: null,
      sportIntent: null,
      sportFacilityType: null,
      sportExperienceType: null,
      activeItemId: null,
      omitGoogleImage: false,
      modalOpen: false,
      quizAnswers: {},
      categoryProfiles: {},
      draftSteps: {},
      archetype: null,
      secondaryArchetype: null,
      filters: initialFilters,
      context: {},
      exploredCategories: [],

      setView: (view) => set({ view }),
      pushView: (view) => set((state) => ({ history: [...state.history, state.view], view })),
      popView: () => set((state) => {
        if (state.history.length === 0) return {};
        const newHistory = [...state.history];
        const prevView = newHistory.pop()!;
        const updates: Partial<ExploreState> = { view: prevView, history: newHistory };
        if (prevView === 'hub') {
          updates.activeCategory = null;
          updates.activeSubCategory = null;
          updates.sportIntent = null;
          updates.sportFacilityType = null;
          updates.sportExperienceType = null;
          updates.activeItemId = null;
        } else if (prevView === 'subcategory') {
          updates.activeSubCategory = null;
          updates.sportIntent = null;
          updates.sportFacilityType = null;
          updates.sportExperienceType = null;
        } else if (prevView === 'listing' || prevView === 'results' || prevView === 'decision') {
          updates.activeItemId = null;
        }
        return updates;
      }),
      setActiveCategory: (activeCategory) =>
        set((state) => {
          // Restore this category's previously saved quiz answers instead of wiping them
          const restored =
            activeCategory && state.categoryProfiles[activeCategory]?.answers
              ? { ...state.categoryProfiles[activeCategory].answers }
              : {};
          return {
            activeCategory,
            activeItemId: null,
            quizAnswers: restored,
            filters: {
              ...initialFilters,
              sortBy: Object.keys(restored).length > 0 ? 'match' : 'popular',
            },
            activeSubCategory: null,
            sportIntent: null,
            sportFacilityType: null,
            sportExperienceType: null,
          };
        }),
      setActiveSubCategory: (activeSubCategory) => set({ activeSubCategory }),
      setSportIntent: (sportIntent) => set({ sportIntent }),
      setSportFacilityType: (sportFacilityType) => set({ sportFacilityType }),
      setSportExperienceType: (sportExperienceType) => set({ sportExperienceType }),
      setActiveItem: (activeItemId) => set({ activeItemId }),
      setOmitGoogleImage: (omitGoogleImage) => set({ omitGoogleImage }),
      setModalOpen: (modalOpen) => set({ modalOpen }),
      setQuizAnswer: (questionId, answer) =>
        set((state) => {
          const nextAnswers = { ...state.quizAnswers };
          if (answer === null || answer === undefined || (Array.isArray(answer) && answer.length === 0)) {
            delete nextAnswers[questionId];
          } else {
            nextAnswers[questionId] = answer;
          }
          const cat = state.activeCategory;
          const nextProfiles = cat
            ? {
                ...state.categoryProfiles,
                [cat]: {
                  answers: nextAnswers,
                  skippedIds: state.categoryProfiles[cat]?.skippedIds || [],
                  completedAt: state.categoryProfiles[cat]?.completedAt ?? null,
                  cityId: state.categoryProfiles[cat]?.cityId,
                },
              }
            : state.categoryProfiles;
          return {
            quizAnswers: nextAnswers,
            categoryProfiles: nextProfiles,
          };
        }),
      saveCategoryProfile: (category, answers, skippedIds = [], cityId) =>
        set((state) => {
          const cleaned: Record<string, any> = {};
          for (const [k, v] of Object.entries(answers)) {
            if (v !== null && v !== undefined && (!Array.isArray(v) || v.length > 0)) {
              cleaned[k] = v;
            }
          }
          const hasAny = Object.keys(cleaned).length > 0;
          const nextProfiles = { ...state.categoryProfiles };
          if (hasAny) {
            nextProfiles[category] = {
              answers: cleaned,
              skippedIds,
              completedAt: Date.now(),
              cityId,
            };
          } else {
            delete nextProfiles[category];
          }
          const nextDrafts = { ...state.draftSteps };
          delete nextDrafts[category];
          return {
            quizAnswers: cleaned,
            categoryProfiles: nextProfiles,
            draftSteps: nextDrafts,
            filters: {
              ...state.filters,
              sortBy: hasAny ? 'match' : state.filters.sortBy,
            },
          };
        }),
      clearCategoryProfile: (category) =>
        set((state) => {
          const target = category ?? state.activeCategory;
          const nextProfiles = { ...state.categoryProfiles };
          const nextDrafts = { ...state.draftSteps };
          if (target) {
            delete nextProfiles[target];
            delete nextDrafts[target];
          }
          return {
            quizAnswers: target === state.activeCategory ? {} : state.quizAnswers,
            categoryProfiles: nextProfiles,
            draftSteps: nextDrafts,
            filters: {
              ...state.filters,
              sortBy: state.filters.sortBy === 'match' ? 'popular' : state.filters.sortBy,
            },
          };
        }),
      setDraftStep: (category, step) =>
        set((state) => ({
          draftSteps: { ...state.draftSteps, [category]: step },
        })),
      setArchetype: (archetype) => set({ archetype }),
      setFilter: (key, value) => set((state) => ({ filters: { ...state.filters, [key]: value } })),
      setFilters: (newFilters) => set((state) => ({ filters: { ...state.filters, ...newFilters } })),
      resetFilters: () => set({ filters: initialFilters }),
      setContext: (context) => set((state) => ({ context: { ...state.context, ...context } })),
      addExploredCategory: (categoryId: string) => set((state) => ({
        exploredCategories: state.exploredCategories.includes(categoryId) ? state.exploredCategories : [...state.exploredCategories, categoryId]
      })),

      // Smart auto-filters (lite): silently activate filters from quiz answers so
      // personalization kicks in without adding more quiz steps
      applyQuizAutoFilters: (quizAnswers) => set((state) => {
        const updates: Partial<FilterState> = {};
        const group = quizAnswers?.['base-group'];
        if (group !== undefined) {
           updates.isKidFriendly = group === 'family';
        }
        const diet = quizAnswers?.['food-diet'];
        if (diet !== undefined && (!Array.isArray(diet) || diet.length > 0)) {
           updates.isHalal = Array.isArray(diet) ? diet.includes('halal') : diet === 'halal';
        }
        if (quizAnswers?.['shop-workshop-vibe'] === 'shop-exp-essentials') {
          updates.shopDomain = 'essentials';
        }
        if (Object.keys(updates).length === 0) return state;
        return { filters: { ...state.filters, ...updates } };
      }),
      resetExplore: () => set({
        view: 'hub',
        history: [],
        activeCategory: null,
        activeSubCategory: null,
        sportIntent: null,
        sportFacilityType: null,
        sportExperienceType: null,
        activeItemId: null,
        omitGoogleImage: false,
        quizAnswers: {},
        archetype: null,
        secondaryArchetype: null,
        filters: initialFilters
      }),
    }),
    {
      name: 'morocco-explore-storage',
      partialize: (state) => ({
        context: state.context,
        quizAnswers: state.quizAnswers,
        categoryProfiles: state.categoryProfiles,
        draftSteps: state.draftSteps,
        archetype: state.archetype,
        secondaryArchetype: state.secondaryArchetype,
        exploredCategories: state.exploredCategories,
        activeSubCategory: state.activeSubCategory,
        sportIntent: state.sportIntent,
        sportFacilityType: state.sportFacilityType,
        sportExperienceType: state.sportExperienceType
      })
    }
  )
);
