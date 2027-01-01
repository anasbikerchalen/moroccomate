import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Search,
  X,
  MapPin,
  UtensilsCrossed,
  BedDouble,
  ShoppingBag,
  Compass,
  BookOpen,
  ArrowUpRight,
  ArrowRight,
  ArrowLeft,
} from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { useLangPath } from '../../utils/localeRouting';
import { sanitizeSearchTerm, trackEvent, trackSearchQuery } from '../../utils/analytics';
import type { HomeSearchKind, HomeSearchResult } from '../../utils/homeSearch';
import { cityMap } from '../../data/cities';
import {
  DISH_PICKER_CITIES,
  detectCityInDishQuery,
  getDishSuggestions,
  parseDishAndCityQuery,
  resolveDishPickerCityById,
  type DishAutocompleteSuggestion,
  type DishPickerCityOption,
} from '../../data/dishes/dishDictionary';
import type { TagineVariant } from '../../data/dishes/types';

type SearchFn = (query: string, limit?: number) => HomeSearchResult[];
let searchLoaderPromise: Promise<SearchFn> | null = null;

function loadSearchCatalogFn(): Promise<SearchFn> {
  if (!searchLoaderPromise) {
    searchLoaderPromise = import('../../utils/homeSearch').then((mod) => mod.searchHomeCatalog);
  }
  return searchLoaderPromise;
}

interface HomeSearchBarProps {
  onSelectCity?: (cityId: string) => void;
  onClearCity?: () => void;
  isFoodMode?: boolean;
  selectedCityId?: string;
  onActivateFoodMode?: () => void;
  onClearFoodMode?: () => void;
  onSearchDropdownChange?: (open: boolean) => void;
}

interface PendingDishSelection {
  label: string;
  dishSlug: string;
  variantHint?: TagineVariant;
  searchQuery: string;
}

const KIND_ICON: Record<HomeSearchKind, React.ReactNode> = {
  city: <MapPin className="w-4 h-4 text-[#5E6D3B]" />,
  food: <UtensilsCrossed className="w-4 h-4 text-[#B77431]" />,
  sleep: <BedDouble className="w-4 h-4 text-[#8A6D1F]" />,
  shopping: <ShoppingBag className="w-4 h-4 text-[#C2613C]" />,
  things: <Compass className="w-4 h-4 text-[#5E6D3B]" />,
  guide: <BookOpen className="w-4 h-4 text-[#615B52]" />,
};

export const HomeSearchBar: React.FC<HomeSearchBarProps> = ({
  onSelectCity,
  onClearCity,
  isFoodMode = false,
  selectedCityId,
  onActivateFoodMode,
  onClearFoodMode,
  onSearchDropdownChange,
}) => {
  const { t } = useTranslation();
  const { navigateLang } = useLangPath();
  const [query, setQuery] = useState('');
  const [dishQuery, setDishQuery] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const [highlightedIdx, setHighlightedIdx] = useState<number>(0);
  const [searchFn, setSearchFn] = useState<SearchFn | null>(null);

  // Two-step Dish Autocomplete -> Inline City Picker state
  const [dishDropdownOpen, setDishDropdownOpen] = useState(false);
  const [dishStep, setDishStep] = useState<'dishes' | 'cities'>('dishes');
  const [dishHighlightIdx, setDishHighlightIdx] = useState<number>(0);
  const [pendingDish, setPendingDish] = useState<PendingDishSelection | null>(null);
  const [comingSoonNoticeCity, setComingSoonNoticeCity] = useState<DishPickerCityOption | null>(null);

  const containerRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const dishInputRef = useRef<HTMLInputElement | null>(null);
  const lastTrackedTermRef = useRef<string>('');

  const ensureSearchLoaded = () => {
    if (searchFn) return;
    loadSearchCatalogFn()
      .then((fn) => {
        setSearchFn(() => fn);
      })
      .catch(() => {
        // ignore transient chunk load errors
      });
  };

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const initialQuery = new URLSearchParams(window.location.search).get('q')?.trim();
    if (initialQuery) {
      setQuery(initialQuery);
      setIsOpen(true);
    }
  }, []);

  useEffect(() => {
    if (query.trim().length > 0 && !searchFn) {
      ensureSearchLoaded();
    }
  }, [query, searchFn]);

  useEffect(() => {
    if (isFoodMode) {
      setIsOpen(false);
      setDishStep('dishes');
      setComingSoonNoticeCity(null);
      const id = window.requestAnimationFrame(() => {
        dishInputRef.current?.focus();
      });
      return () => window.cancelAnimationFrame(id);
    } else {
      setDishDropdownOpen(false);
      setDishStep('dishes');
      setPendingDish(null);
      setComingSoonNoticeCity(null);
    }
  }, [isFoodMode]);

  useEffect(() => {
    setComingSoonNoticeCity(null);
    if (selectedCityId && dishStep === 'cities') {
      setDishStep('dishes');
    }
  }, [selectedCityId]);

  const preselectedCityOption = useMemo<DishPickerCityOption | null>(() => {
    if (!selectedCityId) return null;
    const known = resolveDishPickerCityById(selectedCityId);
    if (known) return known;
    const city = cityMap[selectedCityId.toLowerCase()];
    if (!city) return null;
    return {
      id: city.id,
      finderSlug: city.id === 'tanger' ? 'tangier' : city.id.toLowerCase(),
      name: city.name,
      isLive: false,
    };
  }, [selectedCityId]);

  const parsedDishInput = useMemo(() => detectCityInDishQuery(dishQuery), [dishQuery]);
  const effectiveCity = parsedDishInput.city || preselectedCityOption;

  const dishSuggestions = useMemo(() => {
    const base = getDishSuggestions(dishQuery, 6);
    const cleanedPart = parsedDishInput.dishPart.trim();
    if (
      cleanedPart.length >= 2 &&
      !base.some((s) => s.label.toLowerCase() === cleanedPart.toLowerCase())
    ) {
      const customSuggestion: DishAutocompleteSuggestion = {
        id: `custom:${cleanedPart}`,
        label: cleanedPart,
        subtitle: t('home.dishCustomSubtitle', {
          defaultValue: 'Search restaurant menus & prices',
        }),
        dishSlug: 'custom',
        searchQuery: cleanedPart,
        isLiveCatalog: false,
        aliases: [],
      };
      return [...base, customSuggestion];
    }
    return base;
  }, [dishQuery, parsedDishInput.dishPart, t]);

  const results = useMemo(() => {
    if (!query.trim() || !searchFn) return [];
    return searchFn(query, 8);
  }, [query, searchFn]);

  const showDropdown = !isFoodMode && isOpen && query.trim().length > 0;
  const showDishDropdown = isFoodMode && dishDropdownOpen;

  useEffect(() => {
    onSearchDropdownChange?.(showDropdown || showDishDropdown);
  }, [showDropdown, showDishDropdown, onSearchDropdownChange]);

  useEffect(() => {
    setHighlightedIdx(0);
  }, [query]);

  useEffect(() => {
    setDishHighlightIdx(0);
  }, [dishQuery, dishStep]);

  // Send one GA4 search event after the user stops typing (900ms debounce)
  useEffect(() => {
    if (!searchFn) return;
    const safeTerm = sanitizeSearchTerm(query);
    if (!safeTerm || safeTerm === lastTrackedTermRef.current) return;
    const timer = window.setTimeout(() => {
      lastTrackedTermRef.current = safeTerm;
      trackSearchQuery(query, results.length, 'home_search');
    }, 900);
    return () => window.clearTimeout(timer);
  }, [query, results.length, searchFn]);

  useEffect(() => {
    const handleOutsideClick = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
        setDishDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, []);

  const kindLabel = (kind: HomeSearchKind): string => {
    switch (kind) {
      case 'city':
        return t('home.searchKinds.city');
      case 'food':
        return t('home.searchKinds.food');
      case 'sleep':
        return t('home.searchKinds.sleep');
      case 'shopping':
        return t('home.searchKinds.shopping');
      case 'things':
        return t('home.searchKinds.things');
      case 'guide':
        return t('home.searchKinds.guide');
    }
  };

  const handleSelectResult = (item: HomeSearchResult) => {
    const safeTerm = sanitizeSearchTerm(query);
    if (safeTerm && safeTerm !== lastTrackedTermRef.current) {
      lastTrackedTermRef.current = safeTerm;
      trackSearchQuery(query, results.length, 'home_search');
    }
    trackEvent('select_search_result', {
      search_term: safeTerm || undefined,
      result_kind: item.kind,
      result_title: item.title,
      city_id: item.cityId,
      search_source: 'home_search',
    });
    setIsOpen(false);
    setQuery('');
    if (item.kind === 'city' && onSelectCity) {
      onSelectCity(item.cityId);
      return;
    }
    navigateLang(item.url);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (!showDropdown || results.length === 0) {
      if (e.key === 'Escape') setIsOpen(false);
      return;
    }
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setHighlightedIdx((prev) => (prev + 1) % results.length);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setHighlightedIdx((prev) => (prev - 1 + results.length) % results.length);
    } else if (e.key === 'Enter') {
      e.preventDefault();
      const target = results[highlightedIdx] || results[0];
      if (target) handleSelectResult(target);
    } else if (e.key === 'Escape') {
      setIsOpen(false);
      inputRef.current?.blur();
    }
  };

  const navigateWithDishAndCity = (
    dishSelection: PendingDishSelection,
    cityOption: DishPickerCityOption
  ) => {
    setDishDropdownOpen(false);
    setComingSoonNoticeCity(null);

    if (!cityOption.isLive) {
      setPendingDish(dishSelection);
      setDishStep('cities');
      setDishDropdownOpen(true);
      setComingSoonNoticeCity(cityOption);
      return;
    }

    trackEvent('ui_click', {
      button_name: 'dish_search_submit',
      search_term: dishSelection.searchQuery,
      city_id: cityOption.finderSlug,
      canonical_dish: dishSelection.dishSlug,
      location: 'home_dish_bar',
    });

    if (
      dishSelection.dishSlug === 'tagine' &&
      (cityOption.finderSlug === 'agadir' || cityOption.finderSlug === 'marrakech')
    ) {
      const qs = new URLSearchParams();
      if (dishSelection.variantHint) {
        qs.set('variant', dishSelection.variantHint);
      }
      const suffix = qs.toString() ? `?${qs.toString()}` : '';
      navigateLang(`/dishes/${cityOption.finderSlug}/tagine${suffix}`);
      return;
    }

    const params = new URLSearchParams({
      city: cityOption.finderSlug,
      dish: dishSelection.searchQuery,
    });
    if (dishSelection.variantHint) {
      params.set('variant', dishSelection.variantHint);
    }
    navigateLang(`/dishes?${params.toString()}`);
  };

  const handleSelectDishSuggestion = (item: DishAutocompleteSuggestion) => {
    const selection: PendingDishSelection = {
      label: item.label,
      dishSlug: item.dishSlug,
      variantHint: item.variantHint,
      searchQuery: item.searchQuery,
    };

    setDishQuery(item.label);
    setPendingDish(selection);
    setComingSoonNoticeCity(null);

    const cityNow = parsedDishInput.city || preselectedCityOption;
    if (!cityNow) {
      trackEvent('ui_click', {
        button_name: 'dish_autocomplete_pick_wait_city',
        canonical_dish: item.dishSlug,
        location: 'home_dish_bar',
      });
      setDishStep('cities');
      setDishHighlightIdx(0);
      setDishDropdownOpen(true);
      return;
    }

    navigateWithDishAndCity(selection, cityNow);
  };

  const handleSelectDishCity = (cityOption: DishPickerCityOption) => {
    if (!cityOption.isLive) {
      trackEvent('ui_click', {
        button_name: 'dish_city_coming_soon',
        city_id: cityOption.finderSlug,
        location: 'home_dish_dropdown',
      });
      setComingSoonNoticeCity(cityOption);
      return;
    }

    const fallbackSelection: PendingDishSelection = pendingDish || (() => {
      const clean = parsedDishInput.dishPart || dishQuery.trim() || 'tagine';
      const parsed = parseDishAndCityQuery(clean);
      return {
        label: parsed.dish ? parsed.dish.name : clean,
        dishSlug: parsed.dish?.slug || 'custom',
        variantHint: parsed.variantHint || undefined,
        searchQuery: clean,
      };
    })();

    navigateWithDishAndCity(fallbackSelection, cityOption);
  };

  const handleDishSubmit = (e?: React.FormEvent) => {
    if (e) e.preventDefault();

    if (dishDropdownOpen && dishStep === 'cities') {
      const highlightedCity = DISH_PICKER_CITIES[dishHighlightIdx];
      if (highlightedCity) {
        handleSelectDishCity(highlightedCity);
      }
      return;
    }

    const trimmed = dishQuery.trim();
    if (!trimmed) {
      setDishStep('dishes');
      setDishDropdownOpen(true);
      setComingSoonNoticeCity(null);
      dishInputRef.current?.focus();
      return;
    }

    if (dishDropdownOpen && dishStep === 'dishes' && dishSuggestions[dishHighlightIdx]) {
      handleSelectDishSuggestion(dishSuggestions[dishHighlightIdx]);
      return;
    }

    const dishPart = parsedDishInput.dishPart || trimmed;
    const parsed = parseDishAndCityQuery(dishPart);
    const selection: PendingDishSelection = {
      label: parsed.dish ? parsed.dish.name : dishPart,
      dishSlug: parsed.dish?.slug || 'custom',
      variantHint: parsed.variantHint || undefined,
      searchQuery: dishPart,
    };

    const cityNow = parsedDishInput.city || preselectedCityOption;
    if (!cityNow) {
      setPendingDish(selection);
      setDishStep('cities');
      setDishHighlightIdx(0);
      setComingSoonNoticeCity(null);
      setDishDropdownOpen(true);
      return;
    }

    navigateWithDishAndCity(selection, cityNow);
  };

  const handleDishKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Escape') {
      if (dishDropdownOpen && dishStep === 'cities') {
        e.preventDefault();
        setDishStep('dishes');
        setComingSoonNoticeCity(null);
        return;
      }
      if (dishDropdownOpen) {
        e.preventDefault();
        setDishDropdownOpen(false);
        return;
      }
      if (dishQuery) {
        e.preventDefault();
        setDishQuery('');
        setPendingDish(null);
        return;
      }
      handleExitDishMode();
      return;
    }

    const itemCount = dishStep === 'cities' ? DISH_PICKER_CITIES.length : dishSuggestions.length;
    if (!dishDropdownOpen || itemCount === 0) return;

    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setDishHighlightIdx((prev) => (prev + 1) % itemCount);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setDishHighlightIdx((prev) => (prev - 1 + itemCount) % itemCount);
    }
  };

  const handleExitDishMode = () => {
    setDishDropdownOpen(false);
    setDishStep('dishes');
    setPendingDish(null);
    setComingSoonNoticeCity(null);
    onClearFoodMode?.();
    window.requestAnimationFrame(() => {
      inputRef.current?.focus();
    });
  };

  return (
    <div ref={containerRef} className="relative w-full max-w-[680px] mx-auto z-30">
      <div className="relative">
        {isFoodMode ? (
          /* Focused Single-Input Dish Search Bar */
          <form
            onSubmit={handleDishSubmit}
            data-testid="home-food-split-bar"
            className="relative flex flex-wrap sm:flex-nowrap items-center gap-1.5 bg-[#FFFDF9] border border-[#D8C5AF] focus-within:border-[#C2613C] focus-within:ring-2 focus-within:ring-[#C2613C]/20 rounded-2xl sm:rounded-full shadow-[0_10px_28px_-8px_rgba(68,52,34,0.12),inset_0_1px_0_rgba(255,255,255,0.9)] transition-all p-1.5"
          >
            {onClearFoodMode && (
              <button
                type="button"
                onClick={handleExitDishMode}
                data-testid="home-dish-back-places"
                className="min-h-[38px] px-2.5 sm:px-3.5 py-1.5 rounded-xl sm:rounded-full bg-[#FAF1E4] hover:bg-[#EFE7DA] border border-[#E6DCCB] text-[#4B582E] text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 inline-flex items-center gap-1"
              >
                <ArrowLeft className="w-3.5 h-3.5 rtl:rotate-180 shrink-0" aria-hidden="true" />
                <span>{t('home.placesModeButton', { defaultValue: 'Places' })}</span>
              </button>
            )}

            {preselectedCityOption && (
              <span
                data-testid="home-dish-city-chip"
                className="min-h-[34px] px-2.5 py-1 rounded-xl sm:rounded-full bg-[#EEF2E6] border border-[#C8D4B2] text-[#3F4B25] text-xs font-semibold inline-flex items-center gap-1 whitespace-nowrap shrink-0"
              >
                <MapPin className="w-3 h-3 shrink-0" aria-hidden="true" />
                <span>{preselectedCityOption.name}</span>
                {onClearCity && (
                  <button
                    type="button"
                    onClick={() => {
                      onClearCity();
                      setComingSoonNoticeCity(null);
                      dishInputRef.current?.focus();
                    }}
                    aria-label={t('home.clearSelectedCity', { defaultValue: 'Clear city' })}
                    className="p-0.5 rounded-full hover:bg-[#DCE4CC] text-[#4B582E] cursor-pointer"
                  >
                    <X className="w-3 h-3" />
                  </button>
                )}
              </span>
            )}

            <UtensilsCrossed
              className="w-4 h-4 text-[#C2613C] hidden sm:block ml-1 rtl:ml-0 rtl:mr-1 shrink-0"
              aria-hidden="true"
            />

            <input
              ref={dishInputRef}
              type="text"
              role="combobox"
              aria-expanded={showDishDropdown}
              aria-autocomplete="list"
              aria-label={t('home.dishSearchLabel', {
                defaultValue: 'Search a dish',
              })}
              placeholder={
                preselectedCityOption
                  ? t('home.dishSearchPlaceholderWithCity', {
                      city: preselectedCityOption.name,
                      defaultValue: `Type a dish in ${preselectedCityOption.name}...`,
                    })
                  : t('home.dishSearchPlaceholder', {
                      defaultValue: 'Type a dish (tagine, kefta)...',
                    })
              }
              value={dishQuery}
              onFocus={() => {
                setDishDropdownOpen(true);
                if (!pendingDish) {
                  setDishStep('dishes');
                }
              }}
              onChange={(e) => {
                setDishQuery(e.target.value);
                setPendingDish(null);
                setComingSoonNoticeCity(null);
                setDishStep('dishes');
                setDishDropdownOpen(true);
              }}
              onKeyDown={handleDishKeyDown}
              data-testid="home-dish-search-input"
              className="flex-1 min-w-[130px] bg-transparent px-2 py-1.5 text-sm font-sans text-[#1F241D] placeholder:text-[#7E766B] focus:outline-none"
            />

            {dishQuery && (
              <button
                type="button"
                onClick={() => {
                  setDishQuery('');
                  setPendingDish(null);
                  setComingSoonNoticeCity(null);
                  setDishStep('dishes');
                  setDishDropdownOpen(true);
                  dishInputRef.current?.focus();
                }}
                aria-label={t('common.clear', 'Clear search')}
                className="p-1.5 rounded-xl text-[#615B52] hover:text-[#1F241D] hover:bg-[#EFE7DA] transition-colors cursor-pointer shrink-0"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}

            <button
              type="submit"
              data-testid="home-dish-search-submit"
              className="min-h-[38px] px-3.5 sm:px-4 py-1.5 rounded-xl sm:rounded-full bg-[#C2613C] hover:bg-[#A44724] text-white text-xs font-bold shadow-xs transition-colors active:scale-95 cursor-pointer whitespace-nowrap shrink-0 inline-flex items-center gap-1.5 ml-auto sm:ml-0"
            >
              <span>{t('home.dishSearchCta', { defaultValue: 'Find Dish' })}</span>
              <ArrowRight className="w-3.5 h-3.5 rtl:rotate-180 shrink-0" aria-hidden="true" />
            </button>
          </form>
        ) : (
          /* Standard Single Search Bar */
          <div className="relative flex flex-wrap sm:flex-nowrap items-center gap-1.5 bg-[#FFFDF9] border border-[#E6DCCB] focus-within:border-[#5E6D3B] focus-within:ring-2 focus-within:ring-[#5E6D3B]/20 rounded-2xl sm:rounded-full shadow-[0_10px_28px_-8px_rgba(68,52,34,0.10),inset_0_1px_0_rgba(255,255,255,0.9)] transition-all pl-3.5 pr-1.5 rtl:pl-1.5 rtl:pr-3.5 py-1.5">
            <Search className="w-4 h-4 text-[#5E6D3B] shrink-0" aria-hidden="true" />
            {preselectedCityOption && (
              <span
                data-testid="home-places-city-chip"
                className="min-h-[32px] px-2.5 py-1 rounded-xl sm:rounded-full bg-[#EEF2E6] border border-[#C8D4B2] text-[#3F4B25] text-xs font-semibold inline-flex items-center gap-1 whitespace-nowrap shrink-0"
              >
                <MapPin className="w-3 h-3 shrink-0" aria-hidden="true" />
                <span>{preselectedCityOption.name}</span>
                {onClearCity && (
                  <button
                    type="button"
                    onClick={() => {
                      onClearCity();
                      inputRef.current?.focus();
                    }}
                    aria-label={t('home.clearSelectedCity', { defaultValue: 'Clear city' })}
                    className="p-0.5 rounded-full hover:bg-[#DCE4CC] text-[#4B582E] cursor-pointer"
                  >
                    <X className="w-3 h-3" />
                  </button>
                )}
              </span>
            )}
            <input
              ref={inputRef}
              type="text"
              role="combobox"
              aria-expanded={showDropdown}
              aria-autocomplete="list"
              aria-label={t('home.searchPlaceholder')}
              placeholder={
                preselectedCityOption
                  ? t('home.searchPlaceholderWithCity', {
                      city: preselectedCityOption.name,
                      defaultValue: `Search places in ${preselectedCityOption.name} or Morocco...`,
                    })
                  : t('home.searchPlaceholder')
              }
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setIsOpen(true);
              }}
              onFocus={() => {
                ensureSearchLoaded();
                setIsOpen(true);
              }}
              onKeyDown={handleKeyDown}
              data-testid="home-search-input"
              className="flex-1 bg-transparent px-2 py-1.5 sm:py-2 text-sm font-sans text-[#1F241D] placeholder:text-[#7E766B] focus:outline-none min-w-[140px]"
            />
            {query && (
              <button
                type="button"
                onClick={() => {
                  setQuery('');
                  inputRef.current?.focus();
                }}
                aria-label={t('common.clear', 'Clear search')}
                className="mr-1.5 rtl:mr-0 rtl:ml-1.5 p-1.5 rounded-xl text-[#615B52] hover:text-[#1F241D] hover:bg-[#EFE7DA] transition-colors cursor-pointer shrink-0"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
            {onActivateFoodMode && (
              <button
                type="button"
                onClick={() => {
                  trackEvent('ui_click', { button_name: 'home_search_dish_toggle', location: 'home_search' });
                  onActivateFoodMode();
                }}
                className="min-h-[38px] px-3 py-1.5 rounded-xl sm:rounded-full bg-[#FAF1E4] hover:bg-[#C2613C] text-[#9E411E] hover:text-white border border-[#E7CEB5] hover:border-[#C2613C] text-xs font-bold transition-colors cursor-pointer whitespace-nowrap shrink-0 inline-flex items-center gap-1.5"
              >
                <UtensilsCrossed className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>{t('home.dishToggleButton', { defaultValue: 'By Dish' })}</span>
              </button>
            )}
          </div>
        )}

        {/* Dish Autocomplete & Step-2 Inline City Picker Dropdown */}
        {showDishDropdown && (
          <div
            role="listbox"
            data-testid="home-dish-dropdown"
            className="absolute left-0 right-0 top-full mt-2 mm-tactile-card overflow-hidden text-left rtl:text-right z-50"
          >
            {dishStep === 'dishes' ? (
              <div>
                <div className="px-4 py-2.5 border-b border-[#EFE7DA] bg-[#FAF7F2] flex items-center justify-between gap-2 text-xs text-[#615B52]">
                  <span className="font-semibold text-[#1F241D]">
                    {dishQuery.trim()
                      ? t('home.dishMatchesLabel', { defaultValue: 'Matching dishes' })
                      : t('home.dishSuggestionsLabel', { defaultValue: 'Popular dishes' })}
                  </span>
                  {effectiveCity ? (
                    <span className="text-[#4B582E] font-medium truncate">
                      {t('home.dishCityStatusActive', {
                        city: effectiveCity.name,
                        defaultValue: `City: ${effectiveCity.name}`,
                      })}
                    </span>
                  ) : (
                    <span className="truncate">
                      {t('home.dishPickFirstHint', { defaultValue: 'Pick a dish, then choose a city' })}
                    </span>
                  )}
                </div>

                <ul className="divide-y divide-[#EFE7DA] max-h-[320px] overflow-y-auto">
                  {dishSuggestions.map((item, idx) => {
                    const isActive = idx === dishHighlightIdx;
                    return (
                      <li key={item.id}>
                        <button
                          type="button"
                          role="option"
                          aria-selected={isActive}
                          onMouseEnter={() => setDishHighlightIdx(idx)}
                          onClick={() => handleSelectDishSuggestion(item)}
                          className={`w-full min-h-[44px] flex items-center justify-between gap-3 px-4 py-2.5 text-left rtl:text-right transition-colors cursor-pointer ${
                            isActive ? 'bg-[#FAF1E4]/90' : 'hover:bg-[#FAF7F2]'
                          }`}
                        >
                          <div className="flex items-center gap-3 min-w-0">
                            <span className="w-9 h-9 rounded-xl bg-[#FAF1E4] border border-[#E6DCCB] flex items-center justify-center shrink-0">
                              <UtensilsCrossed className="w-4 h-4 text-[#C2613C]" aria-hidden="true" />
                            </span>
                            <div className="min-w-0">
                              <p className="text-sm font-semibold text-[#1F241D] truncate">
                                {item.label}
                              </p>
                              <p className="text-xs text-[#615B52] truncate">{item.subtitle}</p>
                            </div>
                          </div>
                          <ArrowRight className="w-4 h-4 text-[#C2613C] rtl:rotate-180 shrink-0" aria-hidden="true" />
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ) : (
              <div>
                {/* Step 2: Inline City Picker */}
                <div className="px-4 py-2.5 border-b border-[#EFE7DA] bg-[#FAF7F2] flex items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setDishStep('dishes');
                      setComingSoonNoticeCity(null);
                      dishInputRef.current?.focus();
                    }}
                    className="min-h-[32px] px-2 py-1 -ml-1 rounded-lg hover:bg-[#EFE7DA] text-xs font-semibold text-[#4B582E] inline-flex items-center gap-1 cursor-pointer whitespace-nowrap shrink-0"
                  >
                    <ArrowLeft className="w-3.5 h-3.5 rtl:rotate-180 shrink-0" aria-hidden="true" />
                    <span>{t('home.dishBackToList', { defaultValue: 'Dishes' })}</span>
                  </button>
                  <p className="text-xs font-semibold text-[#1F241D] truncate">
                    {t('home.pickCityForDish', {
                      dish: pendingDish?.label || dishQuery || 'dish',
                      defaultValue: `Pick a city for ${pendingDish?.label || dishQuery || 'this dish'}`,
                    })}
                  </p>
                </div>

                {/* Pinned Live City (Always Visible Above Scroll) */}
                {DISH_PICKER_CITIES.filter((c) => c.isLive).map((cityOpt) => {
                  const idx = DISH_PICKER_CITIES.indexOf(cityOpt);
                  const isActive = idx === dishHighlightIdx;
                  return (
                    <div key={cityOpt.id} className="border-b border-[#E6DCCB] bg-[#FFFDF9]">
                      <button
                        type="button"
                        role="option"
                        aria-selected={isActive}
                        onMouseEnter={() => setDishHighlightIdx(idx)}
                        onClick={() => handleSelectDishCity(cityOpt)}
                        className={`w-full min-h-[54px] flex items-center justify-between gap-3 px-4 py-3 text-left rtl:text-right transition-colors cursor-pointer ${
                          isActive ? 'bg-[#FAF1E4]' : 'hover:bg-[#FAF1E4]/75'
                        }`}
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <span className="w-9 h-9 rounded-xl border bg-[#FAF1E4] border-[#E3C8AC] text-[#C2613C] flex items-center justify-center shrink-0">
                            <MapPin className="w-4 h-4" aria-hidden="true" />
                          </span>
                          <div className="min-w-0">
                            <p className="text-sm font-bold text-[#1F241D] truncate">
                              {cityOpt.name}
                            </p>
                            <p className="text-xs text-[#615B52] truncate tabular-nums">
                              <span className="font-semibold text-[#5E6D3B]">
                                {t('home.cityLiveLabel', { defaultValue: 'Live' })}
                              </span>
                              <span aria-hidden="true" className="mx-1.5">·</span>
                              <span>
                                {cityOpt.spotCount}{' '}
                                {cityOpt.finderSlug === 'marrakech' ? 'Tagine & Tanjia' : 'Tagine'} spots · from{' '}
                                {cityOpt.minMadText || `${cityOpt.minMad} MAD`}
                              </span>
                            </p>
                          </div>
                        </div>
                        <ArrowRight className="w-4 h-4 text-[#C2613C] rtl:rotate-180 shrink-0" aria-hidden="true" />
                      </button>
                    </div>
                  );
                })}

                {/* Compact Coming Soon Cities Group */}
                <div className="px-4 py-2 bg-[#FAF7F2] border-b border-[#EFE7DA] text-[11px] font-medium text-[#615B52]">
                  {t('home.moreCitiesSoonLabel', {
                    defaultValue: 'More cities coming soon — tap any city to browse places to eat',
                  })}
                </div>
                <div className="px-3.5 py-2.5 flex flex-wrap gap-2 bg-[#FFFDF9]">
                  {DISH_PICKER_CITIES.filter((c) => !c.isLive).map((cityOpt) => {
                    const idx = DISH_PICKER_CITIES.indexOf(cityOpt);
                    const isActive = idx === dishHighlightIdx;
                    const isNoticeTarget = comingSoonNoticeCity?.id === cityOpt.id;
                    return (
                      <button
                        key={cityOpt.id}
                        type="button"
                        role="option"
                        aria-selected={isActive}
                        onMouseEnter={() => setDishHighlightIdx(idx)}
                        onClick={() => handleSelectDishCity(cityOpt)}
                        className={`min-h-[38px] px-3 py-1.5 rounded-full border text-xs font-medium transition-colors cursor-pointer whitespace-nowrap inline-flex items-center gap-1.5 ${
                          isNoticeTarget || isActive
                            ? 'bg-[#FAF1E4] border-[#C2613C]/60 text-[#1F241D]'
                            : 'bg-[#FAF7F2] hover:bg-[#EFE7DA] border-[#E6DCCB] text-[#4C453C]'
                        }`}
                      >
                        <MapPin className="w-3 h-3 text-[#7E766B] shrink-0" aria-hidden="true" />
                        <span>{cityOpt.name}</span>
                      </button>
                    );
                  })}
                </div>

                {comingSoonNoticeCity && (
                  <div
                    data-testid="home-dish-coming-soon-notice"
                    className="px-4 py-3 bg-[#FAF1E4] border-t border-[#E6DCCB] flex flex-col sm:flex-row sm:items-center justify-between gap-2.5"
                  >
                    <p className="text-xs text-[#1F241D] leading-snug">
                      {t('home.cityDishSoonBody', {
                        city: comingSoonNoticeCity.name,
                        defaultValue: `Dish prices for ${comingSoonNoticeCity.name} are coming soon.`,
                      })}
                    </p>
                    <div className="flex flex-wrap items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => {
                          setDishDropdownOpen(false);
                          navigateLang(`/finder/${comingSoonNoticeCity.finderSlug}/food`);
                        }}
                        className="min-h-[36px] px-3 py-1.5 rounded-full bg-[#FFFDF9] hover:bg-[#EFE7DA] border border-[#D8C5AF] text-xs font-semibold text-[#1F241D] transition-colors cursor-pointer whitespace-nowrap"
                      >
                        {t('home.browseCityFoodButton', {
                          city: comingSoonNoticeCity.name,
                          defaultValue: `${comingSoonNoticeCity.name} Restaurants`,
                        })}
                      </button>
                      {DISH_PICKER_CITIES.filter((c) => c.isLive).map((liveCity) => (
                        <button
                          key={liveCity.id}
                          type="button"
                          onClick={() => handleSelectDishCity(liveCity)}
                          className="min-h-[36px] px-3 py-1.5 rounded-full bg-[#C2613C] hover:bg-[#A44724] text-xs font-bold text-white transition-colors cursor-pointer whitespace-nowrap inline-flex items-center gap-1"
                        >
                          <span>{liveCity.name} (Live)</span>
                          <ArrowRight className="w-3 h-3 rtl:rotate-180 shrink-0" aria-hidden="true" />
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        )}

        {/* Standard Places Autocomplete Dropdown */}
        {showDropdown && (
          <div
            role="listbox"
            data-testid="home-search-results"
            className="absolute left-0 right-0 top-full mt-2 mm-tactile-card overflow-hidden text-left rtl:text-right z-50"
          >
            {!searchFn ? (
              <div className="px-4 py-5 text-center text-xs text-[#615B52]">
                {t('common.loading', 'Searching Morocco places...')}
              </div>
            ) : results.length === 0 ? (
              <div className="px-4 py-5 text-center text-xs text-[#615B52]">
                {t('home.searchEmpty', { query })}
              </div>
            ) : (
              <ul className="divide-y divide-[#EFE7DA] max-h-[340px] overflow-y-auto">
                {results.map((item, idx) => {
                  const isActive = idx === highlightedIdx;
                  return (
                    <li key={item.id}>
                      <button
                        type="button"
                        role="option"
                        aria-selected={isActive}
                        onMouseEnter={() => setHighlightedIdx(idx)}
                        onClick={() => handleSelectResult(item)}
                        className={`w-full flex items-center justify-between gap-3 px-4 py-3 text-left rtl:text-right transition-colors cursor-pointer ${
                          isActive ? 'bg-[#EEF2E6]/80' : 'hover:bg-[#FAF7F2]'
                        }`}
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <span className="w-9 h-9 rounded-xl bg-[#F5EFE6] border border-[#E6DCCB] flex items-center justify-center shrink-0 shadow-2xs">
                            {KIND_ICON[item.kind]}
                          </span>
                          <div className="min-w-0">
                            <p className="text-sm font-semibold text-[#1F241D] truncate">
                              {item.title}
                            </p>
                            <p className="text-xs text-[#615B52] truncate">
                              <span>{kindLabel(item.kind)}</span>
                              <span aria-hidden="true" className="mx-1.5">·</span>
                              <span>{item.subtitle}</span>
                            </p>
                          </div>
                        </div>
                        <ArrowUpRight className="w-4 h-4 text-[#5E6D3B] shrink-0" aria-hidden="true" />
                      </button>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>
        )}
      </div>

      {/* Clear Live Tagine Shortcuts Below Dish Search (hidden while dropdown is open to avoid overlap) */}
      {isFoodMode && !showDishDropdown && (
        <div
          data-testid="home-food-craving-strip"
          className="mt-2.5 flex flex-wrap items-center justify-center gap-2 px-2"
        >
          {(!preselectedCityOption || preselectedCityOption.finderSlug !== 'marrakech') && (
            <button
              type="button"
              onClick={() => {
                trackEvent('ui_click', { button_name: 'craving_chip_agadir_tagine', location: 'home_dish_bar' });
                navigateLang('/dishes/agadir/tagine');
              }}
              className="min-h-[42px] max-w-full px-4 py-2 rounded-full bg-[#FFFDF9] hover:bg-[#FAF1E4] border border-[#E3D4BF] hover:border-[#C2613C] text-[#1F241D] text-xs sm:text-sm font-semibold shadow-xs transition-colors active:scale-[0.98] cursor-pointer inline-flex items-center justify-center gap-2 text-center sm:whitespace-nowrap tabular-nums"
            >
              <UtensilsCrossed className="w-3.5 h-3.5 text-[#C2613C] shrink-0" aria-hidden="true" />
              <span>{t('home.agadirTagineChip', { defaultValue: 'Tagine in Agadir · 41 spots from 38 MAD' })}</span>
              <ArrowRight className="w-3.5 h-3.5 text-[#C2613C] rtl:rotate-180 shrink-0" aria-hidden="true" />
            </button>
          )}
          {(!preselectedCityOption || preselectedCityOption.finderSlug !== 'agadir') && (
            <button
              type="button"
              onClick={() => {
                trackEvent('ui_click', { button_name: 'craving_chip_marrakech_tagine', location: 'home_dish_bar' });
                navigateLang('/dishes/marrakech/tagine');
              }}
              className="min-h-[42px] max-w-full px-4 py-2 rounded-full bg-[#FFFDF9] hover:bg-[#FAF1E4] border border-[#E3D4BF] hover:border-[#C2613C] text-[#1F241D] text-xs sm:text-sm font-semibold shadow-xs transition-colors active:scale-[0.98] cursor-pointer inline-flex items-center justify-center gap-2 text-center sm:whitespace-nowrap tabular-nums"
            >
              <UtensilsCrossed className="w-3.5 h-3.5 text-[#C2613C] shrink-0" aria-hidden="true" />
              <span>Tagine &amp; Tanjia in Marrakech · 46 spots from 30 MAD</span>
              <ArrowRight className="w-3.5 h-3.5 text-[#C2613C] rtl:rotate-180 shrink-0" aria-hidden="true" />
            </button>
          )}
        </div>
      )}
    </div>
  );
};

export default HomeSearchBar;
