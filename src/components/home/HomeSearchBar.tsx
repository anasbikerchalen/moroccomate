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
} from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { useLangPath } from '../../utils/localeRouting';
import { sanitizeSearchTerm, trackEvent, trackSearchQuery } from '../../utils/analytics';
import type { HomeSearchKind, HomeSearchResult } from '../../utils/homeSearch';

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
}

const KIND_ICON: Record<HomeSearchKind, React.ReactNode> = {
  city: <MapPin className="w-4 h-4 text-[#5E6D3B]" />,
  food: <UtensilsCrossed className="w-4 h-4 text-[#B77431]" />,
  sleep: <BedDouble className="w-4 h-4 text-[#8A6D1F]" />,
  shopping: <ShoppingBag className="w-4 h-4 text-[#C2613C]" />,
  things: <Compass className="w-4 h-4 text-[#5E6D3B]" />,
  guide: <BookOpen className="w-4 h-4 text-[#615B52]" />,
};

export const HomeSearchBar: React.FC<HomeSearchBarProps> = ({ onSelectCity }) => {
  const { t } = useTranslation();
  const { navigateLang } = useLangPath();
  const [query, setQuery] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const [highlightedIdx, setHighlightedIdx] = useState<number>(0);
  const [searchFn, setSearchFn] = useState<SearchFn | null>(null);

  const containerRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const lastTrackedTermRef = useRef<string>('');

  const ensureSearchLoaded = () => {
    if (searchFn) return;
    loadSearchCatalogFn().then((fn) => {
      setSearchFn(() => fn);
    }).catch(() => {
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

  return (
    <div ref={containerRef} className="relative w-full max-w-[680px] mx-auto z-30">
      <div className="relative flex items-center bg-[#FFFDF9] border border-[#E6DCCB] focus-within:border-[#5E6D3B] focus-within:ring-2 focus-within:ring-[#5E6D3B]/20 rounded-2xl sm:rounded-full shadow-[0_10px_28px_-8px_rgba(68,52,34,0.10),inset_0_1px_0_rgba(255,255,255,0.9)] transition-all">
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
            className="mr-3 rtl:mr-0 rtl:ml-3 p-1.5 rounded-xl text-[#615B52] hover:text-[#1F241D] hover:bg-[#EFE7DA] transition-colors cursor-pointer shrink-0"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        )}
      </div>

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
