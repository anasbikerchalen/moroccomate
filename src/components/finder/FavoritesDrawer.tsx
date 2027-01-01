import React, { useEffect, useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  X,
  Heart,
  Trash2,
  ArrowRight,
  MapPin,
  Sparkles,
  Luggage,
  Truck,
  Scale,
  Check,
  ShoppingBag,
} from 'lucide-react';
import { useSavedStore } from '../../state/savedStore';
import { getListingUrl } from '../../listings/placeRoutes';
import { loadCityListings } from '../../listings/asyncLoader';
import { cityMap } from '../../data/cities';
import { useTranslation } from 'react-i18next';
import { useLangPath } from '../../utils/localeRouting';
import { getPlaceUiCopy, localizeCityName } from '../../data/placeUiI18n';
import { evaluateShopFit } from '../../engine/shopFitEngine';
import {
  getShopFitProfileInput,
  hasActiveShopFitProfile,
  useShopFitStore,
} from '../../state/shopFitStore';
import { useShopCompareStore } from '../../state/shopCompareStore';
import type { ShopListing } from '../../listings/types';

interface FavoritesDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

type LuggageFilter = 'all' | 'carry_on' | 'ship_home';

function isShopCarryOnFriendly(shop?: ShopListing | null): boolean {
  if (!shop) return false;
  if (Array.isArray(shop.whatTheySell) && shop.whatTheySell.length > 0) {
    if (shop.whatTheySell.some((item) => item.carryOnSafe === true)) return true;
    if (shop.whatTheySell.every((item) => item.fragile === true)) return false;
  }
  const cats = (shop.productCategories || []).map((c) => String(c).toLowerCase());
  const lightCats = ['spices', 'leather', 'jewelry', 'argan-oil', 'textiles', 'cosmetics', 'souvenirs', 'fashion'];
  if (cats.some((c) => lightCats.includes(c))) return true;
  return !cats.includes('furniture') && !cats.includes('ceramics');
}

function acceptsCards(shop?: ShopListing | null): boolean {
  if (!shop || !Array.isArray(shop.paymentMethods)) return false;
  return shop.paymentMethods.some((m) =>
    ['visa', 'mastercard', 'amex', 'apple_pay', 'google_pay', 'credit_card', 'cmi', 'card'].includes(String(m).toLowerCase())
  );
}

export default function FavoritesDrawer({ isOpen, onClose }: FavoritesDrawerProps) {
  const { bookmarks, removeBookmark } = useSavedStore();
  const { t } = useTranslation();
  const { lang, navigateLang, dir } = useLangPath();
  const isRtl = dir === 'rtl';
  const uiCopy = useMemo(() => getPlaceUiCopy(lang), [lang]);

  const [luggageFilter, setLuggageFilter] = useState<LuggageFilter>('all');
  const {
    items: storeCompareItems,
    toggleCompare: toggleStoreCompare,
    openCompareModal,
  } = useShopCompareStore();
  const compareIds = useMemo(() => storeCompareItems.map((i) => i.id), [storeCompareItems]);
  const [showComparePanel, setShowComparePanel] = useState(false);
  const [confirmClearAll, setConfirmClearAll] = useState(false);
  const [shopDetailsById, setShopDetailsById] = useState<Record<string, ShopListing>>({});

  const shopFitSelectedBubbles = useShopFitStore((s) => s.selectedBubbles);
  const shopFitQuickCheckMode = useShopFitStore((s) => s.quickCheckMode);
  const shopFitAnswers = useShopFitStore((s) => s.answers);
  const shopFitCompletedAt = useShopFitStore((s) => s.completedAt);

  const hasShopFit = useMemo(
    () => hasActiveShopFitProfile({ answers: shopFitAnswers, completedAt: shopFitCompletedAt }),
    [shopFitAnswers, shopFitCompletedAt]
  );

  const shopFitProfileInput = useMemo(
    () =>
      getShopFitProfileInput({
        selectedBubbles: shopFitSelectedBubbles,
        quickCheckMode: shopFitQuickCheckMode,
        answers: shopFitAnswers,
      }),
    [shopFitSelectedBubbles, shopFitQuickCheckMode, shopFitAnswers]
  );

  const savedShops = useMemo(
    () =>
      bookmarks.filter((b) => {
        const cat = String(b.category || b.type || '').toLowerCase();
        return cat === 'shopping' || cat === 'shop';
      }),
    [bookmarks]
  );

  // Lazily load city shop metadata only for cities present in saved shop bookmarks or compare list
  useEffect(() => {
    if (!isOpen || (savedShops.length === 0 && storeCompareItems.length === 0)) return;
    let active = true;
    const uniqueCities = Array.from(
      new Set([
        ...savedShops.map((s) => String(s.city || 'marrakech').toLowerCase()),
        ...storeCompareItems.map((s) => String(s.city || 'marrakech').toLowerCase()),
      ])
    );

    Promise.all(
      uniqueCities.map((c) => loadCityListings(c, 'shopping').catch(() => []))
    ).then((cityLists) => {
      if (!active) return;
      const nextMap: Record<string, ShopListing> = {};
      for (const list of cityLists) {
        if (!Array.isArray(list)) continue;
        for (const item of list) {
          if (item && item.id) {
            nextMap[String(item.id)] = item as ShopListing;
          }
        }
      }
      setShopDetailsById(nextMap);
    });

    return () => {
      active = false;
    };
  }, [isOpen, savedShops, storeCompareItems]);

  useEffect(() => {
    if (!isOpen) {
      setConfirmClearAll(false);
    }
  }, [isOpen]);

  const displayedBookmarks = useMemo(() => {
    if (luggageFilter === 'all') return bookmarks;
    return bookmarks.filter((b) => {
      const cat = String(b.category || b.type || '').toLowerCase();
      if (cat !== 'shopping' && cat !== 'shop') return false;
      const detail = shopDetailsById[b.id];
      if (!detail) return true;
      if (luggageFilter === 'carry_on') return isShopCarryOnFriendly(detail);
      if (luggageFilter === 'ship_home') return Boolean(detail.shipping?.available);
      return true;
    });
  }, [bookmarks, luggageFilter, shopDetailsById]);

  const comparedEntries = useMemo(
    () =>
      storeCompareItems
        .map((cmp) => {
          const savedMatch = savedShops.find((s) => s.id === cmp.id);
          const bookmark = savedMatch || {
            id: cmp.id,
            city: cmp.city,
            name: cmp.name,
            category: 'shopping',
            type: 'shop',
          };
          const detail = shopDetailsById[cmp.id];
          const fit =
            detail && hasShopFit
              ? evaluateShopFit(detail, shopFitProfileInput, { includeAlternatives: false })
              : null;
          return { bookmark, detail, fit };
        }),
    [storeCompareItems, savedShops, shopDetailsById, hasShopFit, shopFitProfileInput]
  );

  const toggleCompareItem = (item: { id: string; city: string; name: string }) => {
    toggleStoreCompare({
      id: String(item.id),
      city: String(item.city || 'marrakech').toLowerCase(),
      name: String(item.name || 'Shop'),
    });
  };

  const handleCardClick = (bookmark: any) => {
    onClose();
    const url = getListingUrl({
      id: bookmark.id,
      city: bookmark.city,
      category: bookmark.category,
      type: bookmark.type,
      name: bookmark.name,
      title: bookmark.name,
    });

    if (url) {
      navigateLang(url);
    } else {
      const citySlug = String(bookmark.city || '').toLowerCase();
      const cat = String(bookmark.category || 'food').toLowerCase();
      navigateLang(`/finder/${citySlug}/${cat}`);
    }
  };

  const getCityName = (cityKey: string) => {
    const key = String(cityKey || '').toLowerCase();
    const fallback = cityMap[key]?.name || (key ? key.charAt(0).toUpperCase() + key.slice(1) : 'Morocco');
    return localizeCityName(key, fallback, lang);
  };

  const getCategoryLabel = (cat?: string) => {
    switch (String(cat || '').toLowerCase()) {
      case 'food':
      case 'eat':
        return t('home.categories.food.title');
      case 'sleep':
      case 'stay':
        return t('home.categories.sleep.title');
      case 'things-to-do':
      case 'things':
        return t('home.categories.things-to-do.title');
      case 'shopping':
      case 'shop':
        return t('home.categories.shopping.title');
      default:
        return t('common.explore');
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="fixed inset-0 z-50 bg-[#29231F]/40 backdrop-blur-xs"
            aria-hidden="true"
          />

          {/* Slide-over panel */}
          <motion.aside
            initial={{ x: isRtl ? '-100%' : '100%' }}
            animate={{ x: 0 }}
            exit={{ x: isRtl ? '-100%' : '100%' }}
            transition={{ type: 'spring', damping: 28, stiffness: 280 }}
            className={`fixed top-0 z-50 h-full w-full max-w-md bg-[#FAF7F2] text-[#29231F] shadow-2xl flex flex-col ${
              isRtl ? 'left-0 border-r border-[#EADFCE]' : 'right-0 border-l border-[#EADFCE]'
            }`}
            aria-label={t('favorites.title')}
          >
            {/* Header */}
            <div className="px-6 py-5 border-b border-[#EADFCE] flex items-center justify-between bg-[#FFFDF9]/80 backdrop-blur-sm">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-full bg-[#FAF3EA] border border-[#E8DAAA] flex items-center justify-center">
                  <Heart className="w-4 h-4 text-[#C85A32] fill-[#C85A32]" />
                </div>
                <div>
                  <h2 className="font-display text-lg font-bold leading-none text-[#29231F]">{t('favorites.title')}</h2>
                  <p className="text-[11px] text-[#71685F] font-sans mt-0.5 tabular-nums">
                    {bookmarks.length === 0
                      ? t('favorites.none')
                      : t('favorites.count', { count: bookmarks.length })}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={onClose}
                className="w-8 h-8 rounded-full bg-white hover:bg-[#FAF3EA] border border-[#EADFCE] flex items-center justify-center text-[#71685F] hover:text-[#29231F] transition-colors cursor-pointer"
                aria-label={t('common.close')}
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Suitcase Carry-On / Ship-Home Planner & Shop Comparison Controls */}
            {(savedShops.length > 0 || storeCompareItems.length > 0) && (
              <div className="px-5 py-3 border-b border-[#EADFCE] bg-[#F5EFE3]/85 space-y-2.5">
                {savedShops.length > 0 && (
                  <div className="flex flex-wrap items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => setLuggageFilter('all')}
                      className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition-colors cursor-pointer ${
                        luggageFilter === 'all'
                          ? 'bg-[#173042] text-white'
                          : 'bg-white border border-[#E5D9C5] text-[#5C4E3E] hover:border-[#C9A84C]'
                      }`}
                    >
                      {t('favorites.luggageAll')}
                    </button>
                    <button
                      type="button"
                      onClick={() => setLuggageFilter('carry_on')}
                      className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-bold transition-colors cursor-pointer ${
                        luggageFilter === 'carry_on'
                          ? 'bg-[#5E6D3B] text-white'
                          : 'bg-white border border-[#E5D9C5] text-[#5C4E3E] hover:border-[#5E6D3B]'
                      }`}
                    >
                      <Luggage className="w-3 h-3" />
                      <span>{t('favorites.luggageCarryOn')}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setLuggageFilter('ship_home')}
                      className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-bold transition-colors cursor-pointer ${
                        luggageFilter === 'ship_home'
                          ? 'bg-[#C85A32] text-white'
                          : 'bg-white border border-[#E5D9C5] text-[#5C4E3E] hover:border-[#C85A32]'
                      }`}
                    >
                      <Truck className="w-3 h-3" />
                      <span>{t('favorites.luggageShipHome')}</span>
                    </button>
                  </div>
                )}

                <div className="flex items-center justify-between gap-2 text-[11px]">
                  <span className="inline-flex items-center gap-1 font-semibold text-[#5C4E3E]">
                    <Scale className="w-3.5 h-3.5 text-[#8C6218]" />
                    {compareIds.length >= 2
                      ? t('favorites.compareSelected', { count: compareIds.length })
                      : t('favorites.compareHint')}
                  </span>
                  <div className="flex items-center gap-1.5">
                    {compareIds.length >= 2 ? (
                      <button
                        type="button"
                        onClick={() => setShowComparePanel((prev) => !prev)}
                        className="px-2.5 py-1 rounded-lg bg-[#C9A84C] hover:bg-[#B8953C] text-white font-bold cursor-pointer transition-colors whitespace-nowrap"
                      >
                        {showComparePanel ? t('favorites.compareHide') : t('favorites.compareShow')}
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={() => {
                          onClose();
                          openCompareModal();
                        }}
                        className="px-2.5 py-1 rounded-lg bg-[#173042] hover:bg-[#0F2331] text-white font-bold cursor-pointer transition-colors whitespace-nowrap"
                      >
                        {t('favorites.compareTitle')}
                      </button>
                    )}
                  </div>
                </div>
              </div>
            )}

            {/* Side-by-Side Shop Comparison Drawer Panel */}
            {showComparePanel && comparedEntries.length >= 2 && (
              <div className="px-5 py-3.5 border-b border-[#EADFCE] bg-white space-y-2.5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#173042] flex items-center gap-1.5">
                    <Scale className="w-3.5 h-3.5 text-[#C85A32]" />
                    {t('favorites.compareTitle')}
                  </span>
                  <button
                    type="button"
                    onClick={() => setShowComparePanel(false)}
                    className="text-[11px] font-semibold text-[#71685F] hover:text-[#29231F] cursor-pointer"
                  >
                    {t('favorites.compareHide')}
                  </button>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-start border-collapse text-[11px]">
                    <thead>
                      <tr className="border-b border-[#EFE7DA]">
                        <th className="py-1.5 pe-2 text-start font-semibold text-[#71685F]" />
                        {comparedEntries.map(({ bookmark }) => (
                          <th
                            key={bookmark.id}
                            className="py-1.5 px-1.5 text-start font-bold text-[#173042] max-w-[110px] truncate"
                          >
                            {bookmark.name}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#F5EFE3]">
                      {hasShopFit && (
                        <tr>
                          <td className="py-1.5 pe-2 font-semibold text-[#71685F]">
                            {t('favorites.compareFit')}
                          </td>
                          {comparedEntries.map(({ bookmark, fit }) => (
                            <td key={bookmark.id} className="py-1.5 px-1.5 font-bold text-[#1F5A3B] tabular-nums">
                              {fit && fit.confirmedCount > 0 ? `${fit.matchPercent}%` : '—'}
                            </td>
                          ))}
                        </tr>
                      )}
                      <tr>
                        <td className="py-1.5 pe-2 font-semibold text-[#71685F]">
                          {t('favorites.comparePricing')}
                        </td>
                        {comparedEntries.map(({ bookmark, detail }) => {
                          const pKey = String(detail?.pricingModel || 'fixed').toLowerCase() as keyof typeof uiCopy.shop.pricingModels;
                          const pLabel = detail?.pricingModel ? uiCopy.shop.pricingModels[pKey] || detail.pricingModel : '—';
                          return (
                            <td key={bookmark.id} className="py-1.5 px-1.5 font-medium text-[#29231F]">
                              {pLabel}
                            </td>
                          );
                        })}
                      </tr>
                      <tr>
                        <td className="py-1.5 pe-2 font-semibold text-[#71685F]">
                          {t('favorites.compareCards')}
                        </td>
                        {comparedEntries.map(({ bookmark, detail }) => (
                          <td key={bookmark.id} className="py-1.5 px-1.5 text-[#29231F]">
                            {acceptsCards(detail) ? t('favorites.yesLabel') : t('favorites.noLabel')}
                          </td>
                        ))}
                      </tr>
                      <tr>
                        <td className="py-1.5 pe-2 font-semibold text-[#71685F]">
                          {t('favorites.compareCarryOn')}
                        </td>
                        {comparedEntries.map(({ bookmark, detail }) => (
                          <td key={bookmark.id} className="py-1.5 px-1.5 text-[#29231F]">
                            {isShopCarryOnFriendly(detail) ? t('favorites.yesLabel') : t('favorites.fragilePack')}
                          </td>
                        ))}
                      </tr>
                      <tr>
                        <td className="py-1.5 pe-2 font-semibold text-[#71685F]">
                          {t('favorites.compareShipping')}
                        </td>
                        {comparedEntries.map(({ bookmark, detail }) => (
                          <td key={bookmark.id} className="py-1.5 px-1.5 text-[#29231F]">
                            {detail?.shipping?.international
                              ? t('favorites.shipWorldwide')
                              : detail?.shipping?.available
                                ? t('favorites.shipDomestic')
                                : t('favorites.noLabel')}
                          </td>
                        ))}
                      </tr>
                      <tr>
                        <td className="py-1.5 pe-2 font-semibold text-[#71685F]">
                          {t('favorites.compareSeals')}
                        </td>
                        {comparedEntries.map(({ bookmark, detail }) => (
                          <td key={bookmark.id} className="py-1.5 px-1.5 text-[#29231F] tabular-nums">
                            {Array.isArray(detail?.authenticitySeals) && detail.authenticitySeals.length > 0
                              ? detail.authenticitySeals.length
                              : '—'}
                          </td>
                        ))}
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* Content Body */}
            <div className="flex-1 overflow-y-auto p-6 space-y-3">
              {displayedBookmarks.length === 0 ? (
                <div className="h-full min-h-[300px] flex flex-col items-center justify-center text-center px-4">
                  <div className="w-16 h-16 rounded-full bg-[#FAF3EA] border border-[#E8DAAA] flex items-center justify-center mb-4">
                    <Heart className="w-8 h-8 text-[#C85A32]/60" />
                  </div>
                  <h3 className="font-display text-xl font-bold text-[#29231F]">{t('favorites.emptyTitle')}</h3>
                  <p className="text-xs text-[#71685F] max-w-xs mt-2 leading-relaxed">
                    {t('favorites.emptyDesc')}
                  </p>
                  <button
                    type="button"
                    onClick={onClose}
                    className="mt-6 inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#C9A84C] hover:bg-[#b8953c] text-white text-xs font-bold shadow-xs transition-colors cursor-pointer"
                  >
                    <span>{t('common.explore')}</span>
                    <ArrowRight className="w-3.5 h-3.5 rtl:rotate-180" />
                  </button>
                </div>
              ) : (
                displayedBookmarks.map((item) => {
                  const cat = String(item.category || item.type || '').toLowerCase();
                  const isShop = cat === 'shopping' || cat === 'shop';
                  const shopDetail = isShop ? shopDetailsById[item.id] : undefined;
                  const shopFit =
                    shopDetail && hasShopFit
                      ? evaluateShopFit(shopDetail, shopFitProfileInput, { includeAlternatives: false })
                      : null;
                  const isCompared = compareIds.includes(item.id);
                  const carryOnReady = shopDetail ? isShopCarryOnFriendly(shopDetail) : false;

                  return (
                    <motion.div
                      key={item.id}
                      layout
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      onClick={() => handleCardClick(item)}
                      className="group bg-white rounded-2xl p-3.5 border border-[#EADFCE] shadow-xs hover:border-[#C9A84C] hover:shadow-md transition-all cursor-pointer flex items-center gap-3"
                    >
                      {/* Thumbnail */}
                      <div className="w-14 h-14 rounded-xl overflow-hidden bg-[#FAF3EA] shrink-0 border border-[#EADFCE]/60">
                        {item.image ? (
                          <img
                            src={item.image}
                            alt={item.name}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                            onError={(e) => {
                              (e.target as HTMLElement).style.display = 'none';
                            }}
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center text-[#C9A84C]">
                            {isShop ? <ShoppingBag className="w-5 h-5" /> : <Sparkles className="w-5 h-5" />}
                          </div>
                        )}
                      </div>

                      {/* Details */}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-1.5 text-[10px] font-bold text-[#C85A32] uppercase tracking-wider flex-wrap">
                          <MapPin className="w-2.5 h-2.5" />
                          <span>{getCityName(item.city)}</span>
                          <span>·</span>
                          <span className="text-[#71685F]">{getCategoryLabel(item.category)}</span>
                          {shopFit && shopFit.confirmedCount > 0 && (
                            <span className="ms-1 px-1.5 py-0.5 rounded bg-[#1F5A3B]/10 text-[#1F5A3B] normal-case tracking-normal tabular-nums">
                              {shopFit.matchPercent}%
                            </span>
                          )}
                        </div>
                        <h4 className="font-serif text-base font-medium text-[#29231F] group-hover:text-[#C85A32] transition-colors truncate mt-0.5">
                          {item.name}
                        </h4>

                        {isShop && shopDetail ? (
                          <div className="flex items-center flex-wrap gap-2 mt-1 text-[10.5px] font-semibold text-[#5C4E3E]">
                            <span className="inline-flex items-center gap-1">
                              <Luggage className="w-3 h-3 text-[#5E6D3B]" />
                              {carryOnReady ? t('favorites.carryOnReady') : t('favorites.fragilePack')}
                            </span>
                            {shopDetail.shipping?.available && (
                              <span className="inline-flex items-center gap-1 text-[#8C6218]">
                                <Truck className="w-3 h-3" />
                                {shopDetail.shipping.international
                                  ? t('favorites.shipWorldwide')
                                  : t('favorites.shipDomestic')}
                              </span>
                            )}
                          </div>
                        ) : (
                          <p className="text-[11px] text-[#71685F] flex items-center gap-1 mt-1 group-hover:underline">
                            <span>{t('favorites.viewDetails')}</span>
                            <ArrowRight className="w-3 h-3 transition-transform group-hover:translate-x-0.5 rtl:rotate-180" />
                          </p>
                        )}
                      </div>

                      {/* Compare checkbox for saved shops + Remove action */}
                      <div className="flex items-center gap-1 shrink-0">
                        {isShop && (
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              toggleCompareItem({
                                id: item.id,
                                city: item.city,
                                name: item.name,
                              });
                            }}
                            aria-label={t('favorites.compareSelected', { count: compareIds.length })}
                            title={t('favorites.compareSelected', { count: compareIds.length })}
                            className={`w-8 h-8 rounded-full flex items-center justify-center border transition-colors cursor-pointer ${
                              isCompared
                                ? 'bg-[#173042] border-[#173042] text-white'
                                : 'bg-white border-[#E5D9C5] text-[#71685F] hover:border-[#173042]'
                            }`}
                          >
                            {isCompared ? <Check className="w-3.5 h-3.5" /> : <Scale className="w-3.5 h-3.5" />}
                          </button>
                        )}

                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            removeBookmark(item.id);
                          }}
                          className="w-8 h-8 rounded-full flex items-center justify-center text-stone-300 hover:text-red-500 hover:bg-red-50 transition-colors shrink-0 cursor-pointer"
                          title={t('favorites.removeSaved')}
                          aria-label={t('favorites.removeSaved')}
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </motion.div>
                  );
                })
              )}
            </div>

            {/* Footer */}
            {bookmarks.length > 0 && (
              <div className="p-4 border-t border-[#EADFCE] bg-[#FFFDF9]/90 flex items-center justify-between gap-2 text-xs text-[#71685F]">
                <span>{t('favorites.savedLocally')}</span>
                <button
                  type="button"
                  onClick={() => {
                    if (!confirmClearAll) {
                      setConfirmClearAll(true);
                      return;
                    }
                    bookmarks.forEach((b) => removeBookmark(b.id));
                    setConfirmClearAll(false);
                  }}
                  className="text-[#C85A32] hover:underline font-semibold cursor-pointer whitespace-nowrap"
                >
                  {confirmClearAll ? t('favorites.confirmClear') : t('favorites.clearAll')}
                </button>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
