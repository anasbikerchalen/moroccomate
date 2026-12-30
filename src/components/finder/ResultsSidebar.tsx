import { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import {
  Check,
  ChevronDown,
  Search,
  SlidersHorizontal,
  Sparkles,
  Star,
  X,
} from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { cn } from '../../utils/cn';
import type { SearchIntent } from '../../data/seo/searchIntents';
import type { QuizQuestion } from '../../data/explore/questions';
import {
  SIDEBAR_RATING_PRESETS,
  getSidebarQuickFilters,
  isSidebarQuickFilterActive,
  normalizeResultCategory,
  type SidebarQuickFilterOption,
} from '../../utils/resultSidebarOptions';

export interface QuizAnswerPillItem {
  questionId: string;
  label: string;
  question: QuizQuestion;
  onRemove: () => void;
}

export interface ActiveFilterPillItem {
  key: string;
  label: string;
  onRemove: () => void;
}

interface ResultsSidebarProps {
  activeCategory: string | null;
  filters: Record<string, any>;
  onToggleFilterFlag: (key: string, nextValue: boolean) => void;
  onSetShopDomain?: (domain: 'all' | 'artisan' | 'essentials') => void;
  dishQuery?: string;
  onSetDishQuery?: (value: string) => void;
  onOpenTagineGuide?: () => void;
  onToggleVibe: (vibeTag: string) => void;
  onSetRating: (rating: number) => void;
  onOpenFullFilters: () => void;
  onClearAll: () => void;
  activeFilterPills: ActiveFilterPillItem[];
  popularIntents: SearchIntent[];
  activeFeatureSlug: string | null;
  onSelectIntent: (slug: string | null) => void;
  quizAnswerPills: QuizAnswerPillItem[];
  quizAnswers: Record<string, any>;
  editingQuestionId: string | null;
  onSetEditingQuestionId: (id: string | null) => void;
  onSelectQuizOption: (pill: QuizAnswerPillItem, optionId: string) => void;
  onEditQuiz: () => void;
  onResetQuiz: () => void;
  exactCount: number;
  totalCount: number;
  isMobileOpen: boolean;
  onCloseMobile: () => void;
}

const INITIAL_VISIBLE_INTENTS = 8;

export default function ResultsSidebar({
  activeCategory,
  filters,
  onToggleFilterFlag,
  onSetShopDomain,
  dishQuery = '',
  onSetDishQuery,
  onOpenTagineGuide,
  onToggleVibe,
  onSetRating,
  onOpenFullFilters,
  onClearAll,
  activeFilterPills,
  popularIntents,
  activeFeatureSlug,
  onSelectIntent,
  quizAnswerPills,
  quizAnswers,
  editingQuestionId,
  onSetEditingQuestionId,
  onSelectQuizOption,
  onEditQuiz,
  onResetQuiz,
  exactCount,
  totalCount,
  isMobileOpen,
  onCloseMobile,
}: ResultsSidebarProps) {
  const { t } = useTranslation();
  const [showAllTopics, setShowAllTopics] = useState(false);

  useEffect(() => {
    if (!isMobileOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onCloseMobile();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isMobileOpen, onCloseMobile]);

  const isShoppingCategory = normalizeResultCategory(activeCategory) === 'shopping';
  const isFoodCategory = normalizeResultCategory(activeCategory) === 'food';
  const currentShopDomain: 'all' | 'artisan' | 'essentials' =
    filters?.shopDomain === 'artisan' || filters?.shopDomain === 'essentials'
      ? filters.shopDomain
      : 'all';

  const quickFilters = getSidebarQuickFilters(activeCategory);
  const quickFilterKeys = new Set(
    quickFilters.map((f) => (f.kind === 'boolean' ? f.filterKey : `vibe-${f.vibeTag}`))
  );
  const extraActivePills = activeFilterPills.filter(
    (pill) =>
      pill.key !== 'rating' &&
      pill.key !== 'shopDomain' &&
      !quickFilterKeys.has(pill.key)
  );

  const hasAnyActiveResettable =
    activeFilterPills.length > 0 || quizAnswerPills.length > 0 || Boolean(activeFeatureSlug);

  const visibleIntents =
    showAllTopics || popularIntents.length <= INITIAL_VISIBLE_INTENTS
      ? popularIntents
      : popularIntents.slice(0, INITIAL_VISIBLE_INTENTS);

  const handleQuickToggle = (option: SidebarQuickFilterOption) => {
    if (option.kind === 'boolean' && option.filterKey) {
      onToggleFilterFlag(option.filterKey, !filters[option.filterKey]);
    } else if (option.kind === 'vibe' && option.vibeTag) {
      onToggleVibe(option.vibeTag);
    }
  };

  const sidebarBody = (
    <div className="space-y-3">
      {/* ─── Quiz Preferences Section (when user has quiz answers) ─── */}
      {quizAnswerPills.length > 0 && (
        <section
          aria-label={t('results.sidebar.quizProfile', { defaultValue: 'Your quiz choices' })}
          className="bg-white/95 border border-[#E5D7C6] rounded-2xl p-3.5 shadow-2xs space-y-2.5"
        >
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-1.5 min-w-0">
              <Sparkles className="w-3.5 h-3.5 text-[#C2613C] shrink-0" />
              <span className="text-xs font-bold text-stone-900 tabular-nums truncate">
                {t('results.exactSummary', {
                  exact: exactCount,
                  total: totalCount,
                  defaultValue: `${exactCount} of ${totalCount} exact matches`,
                })}
              </span>
            </div>
            <div className="flex items-center gap-2 text-[11px] shrink-0">
              <button
                type="button"
                onClick={onEditQuiz}
                className="font-bold text-[#C2613C] hover:text-[#A84926] transition-colors cursor-pointer whitespace-nowrap"
              >
                {t('results.editQuiz', { defaultValue: 'Edit quiz' })}
              </button>
              <span className="text-stone-300" aria-hidden="true">·</span>
              <button
                type="button"
                onClick={onResetQuiz}
                className="font-semibold text-stone-500 hover:text-[#C2613C] transition-colors cursor-pointer whitespace-nowrap"
              >
                {t('results.resetProfile', { defaultValue: 'Reset' })}
              </button>
            </div>
          </div>

          <div className="space-y-1.5">
            {quizAnswerPills.map((pill) => {
              const isOpen = editingQuestionId === pill.questionId;
              return (
                <div key={pill.questionId} className="relative">
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => onSetEditingQuestionId(isOpen ? null : pill.questionId)}
                      aria-expanded={isOpen}
                      title={t('results.clickToEditAnswer')}
                      className={cn(
                        'flex-1 min-w-0 px-3 py-2 rounded-xl border text-xs font-semibold text-start flex items-center justify-between gap-2 transition-colors cursor-pointer',
                        isOpen
                          ? 'bg-[#FAF3EA] border-[#C2613C] text-stone-900'
                          : 'bg-[#FAF7F2] border-[#E5DDD0] text-stone-800 hover:border-[#C2613C]'
                      )}
                    >
                      <span className="truncate">{pill.label}</span>
                      <ChevronDown
                        className={cn(
                          'w-3.5 h-3.5 text-stone-400 shrink-0 transition-transform',
                          isOpen && 'rotate-180'
                        )}
                      />
                    </button>
                    <button
                      type="button"
                      onClick={pill.onRemove}
                      aria-label={t('results.removeFilterAria', {
                        label: pill.label,
                        defaultValue: `Remove ${pill.label}`,
                      })}
                      className="w-8 h-8 rounded-lg border border-[#E5DDD0] bg-white hover:bg-[#FAF3EA] hover:border-[#C2613C] text-stone-400 hover:text-[#C2613C] flex items-center justify-center shrink-0 transition-colors cursor-pointer"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  {isOpen && (
                    <div className="mt-1.5 bg-white rounded-xl border border-[#E2D4C2] shadow-md p-1.5 space-y-1">
                      <div className="text-[11px] font-bold text-stone-500 px-2 py-1">
                        {pill.question.question}
                      </div>
                      {pill.question.options.map((opt) => {
                        const currentValue = quizAnswers[pill.questionId];
                        const currentIds = Array.isArray(currentValue) ? currentValue : [currentValue];
                        const isSelected = pill.question.multiSelect
                          ? (currentIds || []).includes(opt.id)
                          : currentValue === opt.id;
                        return (
                          <button
                            key={opt.id}
                            type="button"
                            onClick={() => onSelectQuizOption(pill, opt.id)}
                            className={cn(
                              'w-full text-start px-2.5 py-2 rounded-lg text-xs font-semibold transition-colors flex items-center gap-2 cursor-pointer',
                              isSelected
                                ? 'bg-[#C2613C] text-white'
                                : 'text-stone-700 hover:bg-[#FAF3EA]'
                            )}
                          >
                            {opt.icon && <span aria-hidden="true">{opt.icon}</span>}
                            <span className="flex-1 truncate">{opt.label}</span>
                            {isSelected && <Check className="w-3.5 h-3.5 shrink-0" />}
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* ─── Quick Filters Section ─── */}
      <section
        aria-label={t('results.sidebar.filtersHeading', { defaultValue: 'Filters' })}
        className="bg-white/95 border border-[#E7DFD3] rounded-2xl p-3.5 shadow-2xs space-y-3"
      >
        <div className="flex items-center justify-between gap-2 pb-2 border-b border-[#EFE8DC]">
          <div className="flex items-center gap-2">
            <SlidersHorizontal className="w-4 h-4 text-[#C2613C] shrink-0" />
            <h2 className="text-sm font-bold text-stone-900">
              {t('results.sidebar.filtersHeading', { defaultValue: 'Filters' })}
            </h2>
            {activeFilterPills.length > 0 && (
              <span className="text-[11px] font-bold px-2 py-0.5 rounded-md bg-[#FAF3EA] text-[#C2613C] border border-[#E5D4BA] tabular-nums">
                {activeFilterPills.length}
              </span>
            )}
          </div>
          {hasAnyActiveResettable && (
            <button
              type="button"
              onClick={() => {
                onClearAll();
                if (activeFeatureSlug) onSelectIntent(null);
              }}
              className="text-xs font-semibold text-stone-500 hover:text-[#C2613C] transition-colors cursor-pointer whitespace-nowrap"
            >
              {t('results.clearAll')}
            </button>
          )}
        </div>

        {/* Minimum Rating Segmented Control */}
        <div className="space-y-1.5">
          <div className="flex items-center gap-1.5 text-xs font-semibold text-stone-600">
            <Star className="w-3.5 h-3.5 text-[#D99A30] fill-current" />
            <span>{t('results.sidebar.minRating', { defaultValue: 'Minimum rating' })}</span>
          </div>
          <div className="grid grid-cols-3 gap-1 p-1 bg-[#F5EFE6] rounded-xl">
            {SIDEBAR_RATING_PRESETS.map((preset) => {
              const isSelected = (filters.rating || 0) === preset.value;
              return (
                <button
                  key={preset.value}
                  type="button"
                  onClick={() => onSetRating(preset.value === filters.rating ? 0 : preset.value)}
                  className={cn(
                    'py-1.5 px-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap tabular-nums',
                    isSelected
                      ? 'bg-white text-stone-900 shadow-2xs'
                      : 'text-stone-600 hover:text-stone-900'
                  )}
                >
                  {t(preset.labelKey, { defaultValue: preset.defaultLabel })}
                </button>
              );
            })}
          </div>
        </div>

        {/* Food Dish Filter & Agadir Tagine Comparison Trigger */}
        {isFoodCategory && onSetDishQuery && (
          <div className="space-y-2">
            <div className="text-xs font-semibold text-stone-600">
              {t('results.sidebar.dishSearchLabel', { defaultValue: 'Search by dish' })}
            </div>
            <div className="relative flex items-center bg-[#FAF7F2] border border-[#E8E0D2] focus-within:border-[#C2613C] rounded-xl px-2.5 py-1.5">
              <Search className="w-3.5 h-3.5 text-[#C2613C] shrink-0" />
              <input
                type="text"
                value={dishQuery}
                onChange={(e) => onSetDishQuery(e.target.value)}
                placeholder={t('results.sidebar.dishSearchPlaceholder', { defaultValue: 'e.g. Tagine, Pastilla, Fish...' })}
                className="w-full min-w-0 bg-transparent px-2 text-xs font-medium text-stone-900 placeholder:text-stone-400 focus:outline-none"
              />
              {dishQuery && (
                <button
                  type="button"
                  onClick={() => onSetDishQuery('')}
                  aria-label={t('common.clear', { defaultValue: 'Clear' })}
                  className="text-stone-400 hover:text-stone-700 cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
            {onOpenTagineGuide && (
              <button
                type="button"
                onClick={onOpenTagineGuide}
                className="w-full py-2 px-3 rounded-xl bg-[#FAF1E4] hover:bg-[#C2613C] text-[#9E411E] hover:text-white border border-[#E6CEB4] hover:border-[#C2613C] text-xs font-bold transition-colors cursor-pointer text-start flex items-center justify-between gap-2"
              >
                <span className="truncate">🍲 Agadir Tagine Prices (41)</span>
                <span aria-hidden="true">→</span>
              </button>
            )}
          </div>
        )}

        {/* Shop Focus Domain Switcher (Artisan & Souks vs Everyday Essentials) */}
        {isShoppingCategory && onSetShopDomain && (
          <div className="space-y-1.5">
            <div className="text-xs font-semibold text-stone-600">
              {t('results.sidebar.shopDomainLabel', { defaultValue: 'Shop Focus' })}
            </div>
            <div className="grid grid-cols-3 gap-1 p-1 bg-[#F5EFE6] rounded-xl">
              {(
                [
                  { id: 'all', key: 'results.sidebar.shopDomainAll', def: 'All' },
                  { id: 'artisan', key: 'results.sidebar.shopDomainArtisan', def: 'Artisan & Souks' },
                  { id: 'essentials', key: 'results.sidebar.shopDomainEssentials', def: 'Everyday Essentials' },
                ] as const
              ).map((opt) => {
                const isSelected = currentShopDomain === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => onSetShopDomain(opt.id)}
                    aria-pressed={isSelected}
                    className={cn(
                      'py-1.5 px-1.5 rounded-lg text-[11px] font-semibold transition-colors cursor-pointer leading-tight text-center',
                      isSelected
                        ? 'bg-white text-stone-900 shadow-2xs'
                        : 'text-stone-600 hover:text-stone-900'
                    )}
                  >
                    {t(opt.key, { defaultValue: opt.def })}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Category Quick Toggles */}
        <div className="space-y-1.5">
          <div className="text-xs font-semibold text-stone-600">
            {t('results.sidebar.quickOptions', { defaultValue: 'Quick options' })}
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-1 gap-1">
            {quickFilters.map((opt) => {
              const isActive = isSidebarQuickFilterActive(opt, filters);
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => handleQuickToggle(opt)}
                  aria-pressed={isActive}
                  className={cn(
                    'w-full px-2.5 py-1.5 rounded-lg text-xs font-semibold border transition-colors flex items-center justify-between gap-2 cursor-pointer text-start min-h-[34px]',
                    isActive
                      ? 'bg-[#1F241D] text-white border-[#1F241D]'
                      : 'bg-[#FAF7F2] text-stone-700 border-[#E8E0D2] hover:border-[#C2613C] hover:bg-white'
                  )}
                >
                  <span className="truncate">
                    {t(opt.labelKey, { defaultValue: opt.defaultLabel })}
                  </span>
                  {isActive && <Check className="w-3.5 h-3.5 shrink-0" />}
                </button>
              );
            })}
          </div>
        </div>

        {/* Extra active filters applied via modal */}
        {extraActivePills.length > 0 && (
          <div className="pt-2 border-t border-[#EFE8DC] flex flex-wrap gap-1.5">
            {extraActivePills.map((pill) => (
              <button
                key={pill.key}
                type="button"
                onClick={pill.onRemove}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#FAF3EA] border border-[#DFCBB2] text-xs font-semibold text-stone-800 hover:border-[#C2613C] cursor-pointer"
              >
                <span className="truncate max-w-[160px]">{pill.label}</span>
                <X className="w-3 h-3 text-stone-500 shrink-0" />
              </button>
            ))}
          </div>
        )}

        {/* Full FilterPanel Modal Trigger */}
        <button
          type="button"
          onClick={onOpenFullFilters}
          className="w-full py-2.5 px-3.5 rounded-xl bg-white hover:bg-[#FAF3EA] border border-[#DDD0BE] hover:border-[#C2613C] text-stone-800 hover:text-[#C2613C] text-xs font-bold transition-colors flex items-center justify-center gap-2 cursor-pointer"
        >
          <SlidersHorizontal className="w-3.5 h-3.5 shrink-0" />
          <span className="whitespace-nowrap">
            {t('results.sidebar.allFilters', { defaultValue: 'All filters & budget' })}
          </span>
        </button>
      </section>

      {/* ─── Popular Search Topics ("People Also Search For") ─── */}
      {popularIntents.length > 0 && (
        <section
          aria-label={t('results.peopleAlsoSearchFor')}
          className="bg-white/95 border border-[#E7DFD3] rounded-2xl p-4 shadow-2xs space-y-2.5"
        >
          <div className="flex items-center justify-between gap-2 pb-2 border-b border-[#EFE8DC]">
            <div className="flex items-center gap-1.5 min-w-0">
              <Search className="w-3.5 h-3.5 text-[#C2613C] shrink-0" />
              <h2 className="text-xs font-bold text-stone-900 truncate">
                {t('results.peopleAlsoSearchFor')}
              </h2>
            </div>
            {activeFeatureSlug && (
              <button
                type="button"
                onClick={() => onSelectIntent(null)}
                className="text-xs font-semibold text-[#C2613C] hover:text-[#A84926] transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                {t('results.showAll')}
              </button>
            )}
          </div>

          <div className="flex flex-wrap gap-1.5">
            {visibleIntents.map((intent) => {
              const isSelected = activeFeatureSlug === intent.slug;
              return (
                <button
                  key={intent.slug}
                  type="button"
                  onClick={() => onSelectIntent(intent.slug)}
                  aria-pressed={isSelected}
                  className={cn(
                    'inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl text-xs font-semibold border transition-colors cursor-pointer text-start min-h-[34px]',
                    isSelected
                      ? 'bg-[#C2613C] text-white border-[#C2613C]'
                      : 'bg-[#FAF7F2] text-stone-700 border-[#E8E0D2] hover:border-[#C2613C] hover:bg-white'
                  )}
                >
                  <span aria-hidden="true">{intent.icon}</span>
                  <span>{intent.label}</span>
                  {isSelected && <Check className="w-3 h-3 shrink-0" />}
                </button>
              );
            })}
          </div>

          {popularIntents.length > INITIAL_VISIBLE_INTENTS && (
            <button
              type="button"
              onClick={() => setShowAllTopics((prev) => !prev)}
              className="text-xs font-semibold text-stone-600 hover:text-[#C2613C] transition-colors cursor-pointer pt-0.5"
            >
              {showAllTopics
                ? t('results.sidebar.fewerTopics', { defaultValue: 'Show fewer' })
                : t('results.sidebar.moreTopics', { defaultValue: 'More topics' })}
            </button>
          )}
        </section>
      )}
    </div>
  );

  const mobileDrawer =
    isMobileOpen && typeof document !== 'undefined'
      ? createPortal(
          <div
            className="fixed inset-0 z-[120] lg:hidden bg-stone-900/50 backdrop-blur-xs flex justify-end"
            onClick={onCloseMobile}
          >
            <div
              role="dialog"
              aria-modal="true"
              aria-label={t('results.sidebar.filtersAndTopics', { defaultValue: 'Filters & Topics' })}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-sm bg-[#FAF7F2] h-full overflow-y-auto p-4 sm:p-5 shadow-2xl flex flex-col justify-between gap-4"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between pb-3 border-b border-[#E5DDD0]">
                  <span className="font-serif text-lg font-bold text-stone-900">
                    {t('results.sidebar.filtersAndTopics', { defaultValue: 'Filters & Topics' })}
                  </span>
                  <button
                    type="button"
                    onClick={onCloseMobile}
                    aria-label={t('finder.closeFinder')}
                    className="w-9 h-9 rounded-xl bg-white border border-[#E5DDD0] flex items-center justify-center text-stone-600 hover:text-stone-900 cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
                {sidebarBody}
              </div>

              <button
                type="button"
                onClick={onCloseMobile}
                className="w-full py-3 rounded-xl bg-[#1F241D] text-white text-xs font-bold uppercase tracking-wider cursor-pointer sticky bottom-0 shadow-md"
              >
                {t('results.sidebar.applyAndView', {
                  count: totalCount,
                  defaultValue: `Show ${totalCount} places`,
                })}
              </button>
            </div>
          </div>,
          document.body
        )
      : null;

  return (
    <>
      {/* Desktop Sticky Sidebar */}
      <aside className="hidden lg:block w-[272px] xl:w-[288px] shrink-0 lg:sticky lg:top-4 lg:self-start">
        {sidebarBody}
      </aside>

      {/* Mobile / Tablet Slide-over Drawer (portaled above ExplorePage header) */}
      {mobileDrawer}
    </>
  );
}
