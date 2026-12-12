import React, { useEffect, useMemo } from 'react';
import { motion } from 'motion/react';
import { ChevronLeft, ChevronRight, BookOpen, Eye } from 'lucide-react';
import { LocalizedLink } from '../ui/LocalizedLink';
import { useLangPath } from '../../utils/localeRouting';
import { getPlaceUiCopy } from '../../data/placeUiI18n';
import {
  getDeckNeighbors,
  type DeckPlaceItem,
} from '../../utils/listingDeckEngine';
import type { ListingPlayCategory } from '../../state/passportStore';
import { playTactileSound, prefersReducedMotion } from '../../utils/playfulFeedback';

interface CityDeckNavigatorProps {
  cityKey: string;
  cityLabel: string;
  category: ListingPlayCategory;
  categoryLabel: string;
  currentSlug: string;
  onQuickPeek?: (place: DeckPlaceItem) => void;
}

/**
 * Booklet-style Prev / Next city deck bar with horizontal swipe gesture
 * and keyboard arrow shortcuts (Alt+ArrowLeft / Alt+ArrowRight).
 */
export const CityDeckNavigator: React.FC<CityDeckNavigatorProps> = ({
  cityKey,
  cityLabel,
  category,
  categoryLabel,
  currentSlug,
  onQuickPeek,
}) => {
  const { lang, navigateLang } = useLangPath();
  const ui = getPlaceUiCopy(lang);

  const deck = useMemo(
    () => getDeckNeighbors(cityKey, category, currentSlug, lang),
    [cityKey, category, currentSlug, lang]
  );

  // Keyboard deck flip (Alt + Left / Right arrows)
  useEffect(() => {
    if (!deck.prev && !deck.next) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (!e.altKey) return;
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;

      if (e.key === 'ArrowLeft' && deck.prev) {
        e.preventDefault();
        playTactileSound('tick');
        navigateLang(deck.prev.url);
      } else if (e.key === 'ArrowRight' && deck.next) {
        e.preventDefault();
        playTactileSound('tick');
        navigateLang(deck.next.url);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [deck.prev, deck.next, navigateLang]);

  if (deck.total < 2 || (!deck.prev && !deck.next)) {
    return null;
  }

  return (
    <motion.div
      drag={prefersReducedMotion() ? false : 'x'}
      dragConstraints={{ left: 0, right: 0 }}
      dragElastic={0.18}
      onDragEnd={(_, info) => {
        if (info.offset.x > 75 && deck.prev) {
          playTactileSound('tick');
          navigateLang(deck.prev.url);
        } else if (info.offset.x < -75 && deck.next) {
          playTactileSound('tick');
          navigateLang(deck.next.url);
        }
      }}
      className="mm-tactile-card !rounded-2xl p-3.5 sm:p-4 select-none cursor-grab active:cursor-grabbing"
    >
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
        {/* Previous Place */}
        {deck.prev ? (
          <div className="flex items-center gap-1.5 flex-1 min-w-0">
            <LocalizedLink
              to={deck.prev.url}
              onClick={() => playTactileSound('tick')}
              className="flex-1 min-w-0 flex items-center gap-2.5 p-2.5 mm-compact-row group"
            >
              <span className="w-8 h-8 rounded-lg bg-[#FAF7F2] border border-[#E6DCCB] flex items-center justify-center shrink-0 text-[#1F241D] group-hover:-translate-x-0.5 transition-transform">
                <ChevronLeft className="w-4 h-4 rtl:rotate-180" />
              </span>
              <span className="min-w-0">
                <span className="block text-[10px] font-bold uppercase tracking-wider text-[#615B52]">
                  {ui.play.previous}
                </span>
                <span className="block text-xs sm:text-sm font-serif font-bold text-[#1F241D] group-hover:text-[#5E6D3B] truncate">
                  {deck.prev.name}
                </span>
              </span>
            </LocalizedLink>
            {onQuickPeek && (
              <button
                type="button"
                onClick={() => {
                  playTactileSound('tick');
                  onQuickPeek(deck.prev!);
                }}
                title={ui.play.quickPeekAria(deck.prev.name)}
                aria-label={ui.play.quickPeekAria(deck.prev.name)}
                className="p-2.5 mm-icon-tile !rounded-xl hover:bg-[#5E6D3B] text-[#615B52] hover:text-white cursor-pointer shrink-0"
              >
                <Eye className="w-4 h-4" />
              </button>
            )}
          </div>
        ) : (
          <div className="flex-1" />
        )}

        {/* Center Deck Indicator */}
        <div className="flex sm:flex-col items-center justify-center gap-1.5 px-2 text-center shrink-0">
          <span className="inline-flex items-center gap-1.5 text-[11px] font-bold text-[#1F241D] tabular-nums">
            <BookOpen className="w-3.5 h-3.5 text-[#5E6D3B]" />
            <span>
              {ui.play.ofTotal(deck.index + 1, deck.total)}
            </span>
          </span>
          <span className="text-[10px] text-[#615B52] whitespace-nowrap">
            {categoryLabel} · {cityLabel}
          </span>
          <span className="hidden md:inline text-[10px] text-[#8E8274]">
            {ui.play.swipeOrAlt}
          </span>
        </div>

        {/* Next Place */}
        {deck.next ? (
          <div className="flex items-center gap-1.5 flex-1 min-w-0">
            {onQuickPeek && (
              <button
                type="button"
                onClick={() => {
                  playTactileSound('tick');
                  onQuickPeek(deck.next!);
                }}
                title={ui.play.quickPeekAria(deck.next.name)}
                aria-label={ui.play.quickPeekAria(deck.next.name)}
                className="p-2.5 mm-icon-tile !rounded-xl hover:bg-[#5E6D3B] text-[#615B52] hover:text-white cursor-pointer shrink-0"
              >
                <Eye className="w-4 h-4" />
              </button>
            )}
            <LocalizedLink
              to={deck.next.url}
              onClick={() => playTactileSound('tick')}
              className="flex-1 min-w-0 flex items-center justify-end gap-2.5 p-2.5 mm-compact-row group text-end"
            >
              <span className="min-w-0">
                <span className="block text-[10px] font-bold uppercase tracking-wider text-[#615B52]">
                  {ui.play.nextGem}
                </span>
                <span className="block text-xs sm:text-sm font-serif font-bold text-[#1F241D] group-hover:text-[#5E6D3B] truncate">
                  {deck.next.name}
                </span>
              </span>
              <span className="w-8 h-8 rounded-lg bg-[#FAF7F2] border border-[#E6DCCB] flex items-center justify-center shrink-0 text-[#1F241D] group-hover:translate-x-0.5 transition-transform">
                <ChevronRight className="w-4 h-4 rtl:rotate-180" />
              </span>
            </LocalizedLink>
          </div>
        ) : (
          <div className="flex-1" />
        )}
      </div>
    </motion.div>
  );
};

export default CityDeckNavigator;
