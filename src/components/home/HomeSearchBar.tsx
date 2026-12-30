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
  ChefHat,
} from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { useLangPath } from '../../utils/localeRouting';
import { sanitizeSearchTerm, trackEvent, trackSearchQuery } from '../../utils/analytics';
import type { HomeSearchKind, HomeSearchResult } from '../../utils/homeSearch';
import { parseDishAndCityQuery } from '../../data/dishes/dishDictionary';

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
  isFoodMode?: boolean;
  selectedCityId?: string;
  onActivateFoodMode?: () => void;
  onClearFoodMode?: () => void;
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
  isFoodMode = false,
  selectedCityId,
  onActivateFoodMode,
  onClearFoodMode,
}) => {
  const { t } = useTranslation();
  const { navigateLang } = useLangPath();
  const [query, setQuery] = useState('');
  const [dishQuery, setDishQuery] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const [highlightedIdx, setHighlightedIdx] = useState<number>(0);
  const [searchFn, setSearchFn] = useState<SearchFn | null>(null);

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

  const results = useMemo(() => {
    if (!query.trim() || !searchFn) return [];
    return searchFn(query, 8);
  }, [query, searchFn]);
  const showDropdown = isOpen && query.trim().length > 0;

  useEffect(() => {
    setHighlightedIdx(0);
  }, [query]);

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

  const handleDishSubmit = (e?: React.FormEvent, overrideVariant?: string) => {
    if (e) e.preventDefault();
    const raw = dishQuery.trim() || 'tagine';
    const parsed = parseDishAndCityQuery(raw);
    const targetCity =
      parsed.cityId ||
      (selectedCityId && ['agadir', 'marrakech', 'casablanca'].includes(selectedCityId.toLowerCase())
        ? selectedCityId.toLowerCase()
        : 'agadir');

    trackEvent('ui_click', {
      button_name: 'dish_search_submit',
      search_term: raw,
      city_id: targetCity,
      canonical_dish: parsed.dish?.slug || 'custom',
      location: 'home_split_bar',
    });

    if (parsed.dish?.slug === 'tagine' && targetCity === 'agadir') {
      const qs = new URLSearchParams();
      if (overrideVariant || parsed.variantHint) {
        qs.set('variant', overrideVariant || parsed.variantHint!);
      }
      const suffix = qs.toString() ? `?${qs.toString()}` : '';
      navigateLang(`/dishes/agadir/tagine${suffix}`);
      return;
    }

    const params = new URLSearchParams({
      city: targetCity,
      dish: raw,
    });
    if (overrideVariant || parsed.variantHint) {
      params.set('variant', overrideVariant || parsed.variantHint!);
    }
    navigateLang(`/dishes?${params.toString()}`);
  };

  return (
    <div
      ref={containerRef}
      className={`relative w-full mx-auto z-30 transition-all duration-300 ${
        isFoodMode ? 'max-w-[880px]' : 'max-w-[680px]'
      }`}
    >
      {/* Split 60/40 Search Bar when Food & Dining is active */}
      {isFoodMode ? (
        <div
          data-testid="home-food-split-bar"
          className="flex flex-col sm:flex-row items-stretch rounded-3xl sm:rounded-full bg-[#FFFDF9] border border-[#E6DCCB] shadow-[0_14px_34px_-10px_rgba(68,52,34,0.16)] overflow-hidden"
        >
          {/* 60% Left Zone: Places & Cities */}
          <div className="relative flex items-center w-full sm:w-[58%] px-4 py-2.5 sm:py-3 focus-within:bg-white transition-colors">
            <Search className="w-4 h-4 text-[#5E6D3B] shrink-0" aria-hidden="true" />
            <input
              ref={inputRef}
              type="text"
              role="combobox"
              aria-expanded={showDropdown}
              aria-autocomplete="list"
              aria-label={t('home.searchPlaceholder')}
              placeholder={t('home.splitPlacesPlaceholder', {
                defaultValue: 'Search restaurants, cafés, or cities...',
              })}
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
              className="w-full bg-transparent px-3 py-1 text-sm font-sans text-[#1F241D] placeholder:text-[#7E766B] focus:outline-none min-w-0"
            />
            {query && (
              <button
                type="button"
                onClick={() => {
                  setQuery('');
                  inputRef.current?.focus();
                }}
                aria-label={t('common.clear', 'Clear search')}
                className="p-1.5 rounded-xl text-[#615B52] hover:text-[#1F241D] hover:bg-[#EFE7DA] transition-colors cursor-pointer shrink-0"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          {/* 40% Right Zone: Colored Dish Craving Finder */}
          <form
            onSubmit={handleDishSubmit}
            className="w-full sm:w-[42%] flex items-center gap-2 bg-gradient-to-br from-[#C2613C] to-[#A44724] text-white px-4 py-2.5 sm:py-2 border-t sm:border-t-0 sm:border-l border-white/20"
          >
            <ChefHat className="w-4 h-4 text-[#FFE6CC] shrink-0" aria-hidden="true" />
            <input
              ref={dishInputRef}
              type="text"
              aria-label={t('home.dishSearchLabel', {
                defaultValue: 'Search a dish in Agadir',
              })}
              placeholder={t('home.dishSearchPlaceholder', {
                defaultValue: 'Pick or type a dish (Tagine)...',
              })}
              value={dishQuery}
              onChange={(e) => setDishQuery(e.target.value)}
              data-testid="home-dish-search-input"
              className="w-full min-w-0 bg-transparent text-sm font-semibold text-white placeholder:text-white/80 focus:outline-none"
            />
            <button
              type="submit"
              data-testid="home-dish-search-submit"
              className="min-h-[38px] px-3.5 py-1.5 rounded-full bg-white text-[#9E411E] hover:bg-[#FFF5EC] text-xs font-extrabold tracking-tight shadow-xs transition-transform active:scale-95 cursor-pointer whitespace-nowrap shrink-0 inline-flex items-center gap-1"
            >
              <span>{t('home.dishSearchCta', { defaultValue: 'Find Dish' })}</span>
              <ArrowRight className="w-3.5 h-3.5 rtl:rotate-180 shrink-0" />
            </button>
          </form>
        </div>
      ) : (
        /* Standard Single Search Bar */
        <div className="relative flex items-center bg-[#FFFDF9] border border-[#E6DCCB] focus-within:border-[#5E6D3B] focus-within:ring-2 focus-within:ring-[#5E6D3B]/20 rounded-2xl sm:rounded-full shadow-[0_10px_28px_-8px_rgba(68,52,34,0.10),inset_0_1px_0_rgba(255,255,255,0.9)] transition-all pr-1.5 rtl:pr-0 rtl:pl-1.5">
          <Search className="w-4 h-4 text-[#5E6D3B] ml-4 rtl:ml-0 rtl:mr-4 shrink-0" aria-hidden="true" />
          <input
            ref={inputRef}
            type="text"
            role="combobox"
            aria-expanded={showDropdown}
            aria-autocomplete="list"
            aria-label={t('home.searchPlaceholder')}
            placeholder={t('home.searchPlaceholder')}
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
            className="w-full bg-transparent px-3 py-2.5 sm:py-3 text-sm font-sans text-[#1F241D] placeholder:text-[#7E766B] focus:outline-none min-w-0"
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
              className="min-h-[36px] px-3 py-1.5 rounded-xl sm:rounded-full bg-[#FAF1E4] hover:bg-[#C2613C] text-[#9E411E] hover:text-white border border-[#E7CEB5] hover:border-[#C2613C] text-xs font-bold transition-colors cursor-pointer whitespace-nowrap shrink-0 inline-flex items-center gap-1.5"
            >
              <UtensilsCrossed className="w-3.5 h-3.5 shrink-0" />
              <span className="hidden xs:inline sm:inline">
                {t('home.dishToggleButton', { defaultValue: 'By Dish' })}
              </span>
            </button>
          )}
        </div>
      )}

      {/* Glovo-Style Craving Quick Chips Strip (Shown when Food & Dining is active) */}
      {isFoodMode && (
        <div
          data-testid="home-food-craving-strip"
          className="mt-2.5 flex flex-wrap items-center justify-center gap-2 px-2"
        >
          <button
            type="button"
            onClick={() => {
              trackEvent('ui_click', { button_name: 'craving_chip_agadir_tagine', location: 'home_split_bar' });
              navigateLang('/dishes/agadir/tagine');
            }}
            className="min-h-[42px] px-4 py-2 rounded-full bg-[#C2613C] hover:bg-[#A44724] text-white text-xs sm:text-sm font-bold shadow-sm transition-transform active:scale-95 cursor-pointer inline-flex items-center gap-2 whitespace-nowrap"
          >
            <span aria-hidden="true">🍲</span>
            <span>{t('home.agadirTagineChip', { defaultValue: 'Tagine in Agadir · 41 spots from 38 MAD' })}</span>
            <ArrowRight className="w-3.5 h-3.5 rtl:rotate-180 shrink-0" />
          </button>

          {(
            [
              { id: 'chicken', label: t('dishes.variants.chicken', { defaultValue: 'Chicken Tagine' }) },
              { id: 'seafood', label: t('dishes.variants.seafood', { defaultValue: 'Fish Tagine' }) },
              { id: 'kefta', label: t('dishes.variants.kefta', { defaultValue: 'Kefta & Egg' }) },
            ] as const
          ).map((chip) => (
            <button
              key={chip.id}
              type="button"
              onClick={() => navigateLang(`/dishes/agadir/tagine?variant=${chip.id}`)}
              className="min-h-[40px] px-3.5 py-1.5 rounded-full bg-[#FFFDF9] hover:bg-[#F4E8D2] border border-[#E3D4BF] hover:border-[#C2613C] text-[#1F241D] text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap"
            >
              {chip.label}
            </button>
          ))}

          {onClearFoodMode && (
            <button
              type="button"
              onClick={onClearFoodMode}
              className="min-h-[36px] px-2.5 py-1 text-xs font-medium text-[#615B52] hover:text-[#1F241D] underline-offset-2 hover:underline cursor-pointer whitespace-nowrap"
            >
              {t('common.close', { defaultValue: 'Close' })}
            </button>
          )}
        </div>
      )}

      {showDropdown && (
        <div
          role="listbox"
          data-testid="home-search-results"
          className="absolute left-0 right-0 mt-2.5 mm-tactile-card overflow-hidden text-left rtl:text-right z-50"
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
  );
};

export default HomeSearchBar;
