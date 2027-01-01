import React, { useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Search, X, MapPin, Star, Check, Loader2, Globe2 } from 'lucide-react';
import { cn } from '../../utils/cn';
import type { AppLanguage } from '../../utils/localeRouting';
import { getStayPrice, getStayPriceMad, mapPropertyType } from '../../engine/stayAdapter';
import { formatStayDualPrice } from '../../utils/stayAffiliate';
import { getPlaceUiCopy } from '../../data/placeUiI18n';
import {
  getCompareCityDisplay,
  resolveStayCompareRating,
} from '../../data/stayCompare/stayCompareCatalog';
import { STAY_COMPARE_I18N } from '../../data/stayCompare/stayCompareI18n';

interface StayComparePickerModalProps {
  isOpen: boolean;
  onClose: () => void;
  lang: AppLanguage;
  defaultCityKey: string;
  cityStays: any[];
  allStays: any[] | null;
  loadingAll: boolean;
  onRequestAllStays: () => void;
  selectedIds: string[];
  onSelectStay: (stay: any) => void;
}

export const StayComparePickerModal: React.FC<StayComparePickerModalProps> = ({
  isOpen,
  onClose,
  lang,
  defaultCityKey,
  cityStays,
  allStays,
  loadingAll,
  onRequestAllStays,
  selectedIds,
  onSelectStay,
}) => {
  const copy = STAY_COMPARE_I18N[lang];
  const placeUi = useMemo(() => getPlaceUiCopy(lang), [lang]);
  const [scope, setScope] = useState<'city' | 'all'>(defaultCityKey ? 'city' : 'all');
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    const nextScope = defaultCityKey && cityStays.length > 0 ? 'city' : 'all';
    setScope(nextScope);
    setQuery('');
    if (nextScope === 'all' && !allStays) {
      onRequestAllStays();
    }
    const timer = window.setTimeout(() => inputRef.current?.focus(), 60);
    return () => window.clearTimeout(timer);
  }, [isOpen, defaultCityKey, cityStays.length, allStays, onRequestAllStays]);

  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [isOpen, onClose]);

  const handleScopeChange = (next: 'city' | 'all') => {
    setScope(next);
    if (next === 'all' && !allStays) {
      onRequestAllStays();
    }
  };

  const selectedSet = useMemo(() => new Set(selectedIds), [selectedIds]);
  const cityDisplay = getCompareCityDisplay(defaultCityKey, lang);

  const sourceList = useMemo(() => {
    const normalizedCity = defaultCityKey.toLowerCase();
    const raw =
      scope === 'city'
        ? cityStays.filter(
            (s) => !normalizedCity || String(s?.city || '').toLowerCase() === normalizedCity
          )
        : allStays || cityStays;
    return [...raw].sort((a, b) => {
      const ra = resolveStayCompareRating(a).score || 0;
      const rb = resolveStayCompareRating(b).score || 0;
      if (rb !== ra) return rb - ra;
      return String(a?.name || '').localeCompare(String(b?.name || ''));
    });
  }, [scope, cityStays, allStays, defaultCityKey]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return sourceList.slice(0, 80);
    return sourceList
      .filter((s) => {
        const name = String(s?.name || s?.title || '').toLowerCase();
        const area = String(s?.neighborhood || '').toLowerCase();
        const city = String(s?.city || '').toLowerCase().replace(/_/g, ' ');
        const type = String(s?.type || '').toLowerCase();
        return (
          name.includes(q) ||
          area.includes(q) ||
          city.includes(q) ||
          type.includes(q)
        );
      })
      .slice(0, 80);
  }, [sourceList, query]);

  if (!isOpen || typeof document === 'undefined') return null;

  return createPortal(
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-[#1F241D]/55 backdrop-blur-[2px] p-0 sm:p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={copy.pickerTitle}
    >
      <div
        className="w-full sm:max-w-xl max-h-[88vh] sm:max-h-[82vh] flex flex-col rounded-t-3xl sm:rounded-3xl border-[1.5px] border-[#D9CCB7] bg-[#FFFDF9] shadow-[0_24px_60px_-14px_rgba(31,36,29,0.38)] overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between gap-3 px-5 pt-5 pb-3 border-b border-[#EFE7DA]">
          <div className="min-w-0">
            <h3 className="font-display text-xl sm:text-2xl font-bold text-[#1F241D] leading-tight">
              {copy.pickerTitle}
            </h3>
            <p className="text-xs text-[#615B52] mt-0.5 tabular-nums">
              {copy.pickerStaysCount(filtered.length)}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={copy.pickerClose}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#E6DCCB] bg-[#FAF7F2] text-[#1F241D] hover:border-[#5E6D3B] hover:text-[#5E6D3B] transition-colors cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Scope toggle + Search */}
        <div className="px-5 py-3.5 bg-[#FAF7F2] border-b border-[#EFE7DA] space-y-3">
          {defaultCityKey && (
            <div className="inline-flex w-full rounded-xl border border-[#E6DCCB] bg-[#FFFDF9] p-1 gap-1">
              <button
                type="button"
                onClick={() => handleScopeChange('city')}
                className={cn(
                  'flex-1 min-h-[38px] rounded-lg px-3 py-1.5 text-xs sm:text-sm font-bold transition-colors cursor-pointer inline-flex items-center justify-center gap-1.5',
                  scope === 'city'
                    ? 'bg-[#5E6D3B] text-white shadow-xs'
                    : 'text-[#615B52] hover:text-[#1F241D]'
                )}
              >
                <MapPin className="w-3.5 h-3.5 shrink-0" />
                <span className="truncate">{copy.pickerScopeCity(cityDisplay)}</span>
              </button>
              <button
                type="button"
                onClick={() => handleScopeChange('all')}
                className={cn(
                  'flex-1 min-h-[38px] rounded-lg px-3 py-1.5 text-xs sm:text-sm font-bold transition-colors cursor-pointer inline-flex items-center justify-center gap-1.5',
                  scope === 'all'
                    ? 'bg-[#5E6D3B] text-white shadow-xs'
                    : 'text-[#615B52] hover:text-[#1F241D]'
                )}
              >
                <Globe2 className="w-3.5 h-3.5 shrink-0" />
                <span className="truncate">{copy.pickerScopeAll}</span>
              </button>
            </div>
          )}

          <div className="relative">
            <Search className="w-4 h-4 text-[#615B52] absolute start-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              ref={inputRef}
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={copy.pickerSearchPlaceholder}
              className="w-full min-h-[44px] rounded-xl border border-[#D9CCB7] bg-[#FFFDF9] ps-10 pe-9 py-2.5 text-sm text-[#1F241D] placeholder:text-[#8E8475] focus:outline-none focus:border-[#5E6D3B] focus:ring-2 focus:ring-[#5E6D3B]/15"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label="Clear search"
                className="absolute end-2.5 top-1/2 -translate-y-1/2 p-1 text-[#615B52] hover:text-[#1F241D] cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Results list */}
        <div className="flex-1 overflow-y-auto px-3 py-3 divide-y divide-[#F0E8DC]">
          {scope === 'all' && loadingAll && (
            <div className="flex items-center justify-center gap-2.5 py-10 text-sm font-medium text-[#615B52]">
              <Loader2 className="w-4 h-4 animate-spin text-[#5E6D3B]" />
              <span>{copy.pickerLoadingAll}</span>
            </div>
          )}

          {!(scope === 'all' && loadingAll) && filtered.length === 0 && (
            <div className="py-10 px-4 text-center space-y-3">
              <p className="text-sm text-[#615B52]">{copy.pickerEmpty}</p>
              {scope === 'city' && defaultCityKey && (
                <button
                  type="button"
                  onClick={() => handleScopeChange('all')}
                  className="inline-flex min-h-[40px] items-center justify-center rounded-xl bg-[#5E6D3B] px-4 py-2 text-xs font-bold text-white hover:bg-[#4B582E] transition-colors cursor-pointer"
                >
                  {copy.pickerScopeAll}
                </button>
              )}
            </div>
          )}

          {filtered.map((stay) => {
            const id = String(stay?.id || '');
            const isSelected = selectedSet.has(id);
            const eur = getStayPrice(stay);
            const mad = getStayPriceMad(eur, stay?.city);
            const dual = formatStayDualPrice(eur, mad);
            const rating = resolveStayCompareRating(stay);
            const rawType = String(stay?.type || 'hotel').toLowerCase();
            const typeLabel = placeUi.stay.propertyTypes[rawType] || mapPropertyType(rawType);
            const cityLabel = getCompareCityDisplay(String(stay?.city || ''), lang);

            return (
              <button
                key={id}
                type="button"
                disabled={isSelected}
                onClick={() => {
                  onSelectStay(stay);
                  onClose();
                }}
                className={cn(
                  'w-full flex items-center justify-between gap-3 px-3 py-3 text-start rounded-xl transition-colors',
                  isSelected
                    ? 'opacity-55 cursor-not-allowed bg-[#FAF7F2]'
                    : 'hover:bg-[#F5EFE6] cursor-pointer'
                )}
              >
                <div className="min-w-0 flex-1 space-y-0.5">
                  <div className="flex items-center gap-2">
                    <span className="font-display text-base font-bold text-[#1F241D] truncate">
                      {stay.name || stay.title}
                    </span>
                    {isSelected && (
                      <span className="inline-flex items-center gap-1 text-[11px] font-bold text-[#5E6D3B] shrink-0">
                        <Check className="w-3.5 h-3.5" />
                        {copy.pickerSelectedBadge}
                      </span>
                    )}
                  </div>
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-[#615B52]">
                    <span>{typeLabel}</span>
                    <span aria-hidden="true">·</span>
                    <span className="truncate">
                      {stay.neighborhood ? `${stay.neighborhood}, ${cityLabel}` : cityLabel}
                    </span>
                  </div>
                </div>

                <div className="text-end shrink-0 space-y-0.5">
                  {dual.primaryMad ? (
                    <div className="text-sm font-extrabold text-[#1F241D] tabular-nums">
                      {dual.primaryMad}
                    </div>
                  ) : (
                    <div className="text-xs text-[#8E8475]">{copy.values.notListed}</div>
                  )}
                  {rating.score && (
                    <div className="inline-flex items-center gap-1 text-xs font-semibold text-[#5E6D3B] tabular-nums">
                      <Star className="w-3 h-3 fill-[#5E6D3B] text-[#5E6D3B]" />
                      <span>{rating.score.toFixed(1)}</span>
                    </div>
                  )}
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>,
    document.body
  );
};
