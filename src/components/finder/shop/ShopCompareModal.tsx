import React, { useEffect, useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  X,
  Scale,
  Plus,
  Trash2,
  ExternalLink,
  Luggage,
  Truck,
  CreditCard,
  ShieldCheck,
  Sparkles,
  Check,
  Hammer,
} from 'lucide-react';
import { loadCityListings } from '../../../listings/asyncLoader';
import { getListingUrl } from '../../../listings/placeRoutes';
import { useLangPath, type AppLanguage } from '../../../utils/localeRouting';
import { getPlaceUiCopy, localizeCityName } from '../../../data/placeUiI18n';
import { getShopDomain } from '../../../engine/shopTagRules';
import { evaluateShopFit } from '../../../engine/shopFitEngine';
import {
  getShopFitProfileInput,
  hasActiveShopFitProfile,
  useShopFitStore,
} from '../../../state/shopFitStore';
import { useShopCompareStore } from '../../../state/shopCompareStore';
import type { ShopListing } from '../../../listings/types';

interface ShopCompareCopy {
  title: string;
  subtitle: string;
  clearAll: string;
  addMoreTitle: string;
  addMoreSubtitle: string;
  addBtn: string;
  addedBtn: string;
  viewShop: string;
  remove: string;
  rowDomain: string;
  rowFit: string;
  rowPricing: string;
  rowCards: string;
  rowCarryOn: string;
  rowShipping: string;
  rowSeals: string;
  rowWorkshop: string;
  yes: string;
  no: string;
  carryOnReady: string;
  fragilePack: string;
  worldwide: string;
  domestic: string;
  barLabel: (count: number) => string;
  compareNow: string;
  needOneMore: string;
  emptyState: string;
}

const COMPARE_COPY: Record<AppLanguage, ShopCompareCopy> = {
  en: {
    title: 'Side-by-Side Shop Comparison',
    subtitle: 'Compare pricing posture, card acceptance, carry-on friendliness, shipping, and craft proof before you go.',
    clearAll: 'Clear all',
    addMoreTitle: 'Add another shop to compare (max 3)',
    addMoreSubtitle: 'Pick up to 3 shops side by side to weigh fixed pricing vs bargaining and luggage rules.',
    addBtn: 'Add',
    addedBtn: 'Selected',
    viewShop: 'View shop',
    remove: 'Remove',
    rowDomain: 'Focus',
    rowFit: 'Shop Fit',
    rowPricing: 'Pricing',
    rowCards: 'Cards / CMI',
    rowCarryOn: 'Suitcase / Carry-On',
    rowShipping: 'Shipping',
    rowSeals: 'Craft Seals',
    rowWorkshop: 'Live Workshop',
    yes: 'Yes',
    no: 'Cash only',
    carryOnReady: 'Carry-on safe',
    fragilePack: 'Pack carefully / Ship',
    worldwide: 'Worldwide',
    domestic: 'Domestic',
    barLabel: (c) => (c === 1 ? '1 shop in compare — pick 1 more' : `${c} of 3 shops selected to compare`),
    compareNow: 'Compare Side by Side',
    needOneMore: 'View / Add 2nd',
    emptyState: 'Select 2 or 3 shops from listings or quick picks below to compare pricing, shipping, and authenticity side by side.',
  },
  fr: {
    title: 'Comparateur de boutiques côte à côte',
    subtitle: 'Comparez politique de prix, paiement par carte, bagage cabine, livraison et labels avant de vous déplacer.',
    clearAll: 'Tout effacer',
    addMoreTitle: 'Ajouter une autre boutique (max 3)',
    addMoreSubtitle: 'Sélectionnez jusqu’à 3 boutiques pour comparer prix fixes, négociation et transport.',
    addBtn: 'Ajouter',
    addedBtn: 'Sélectionnée',
    viewShop: 'Voir la fiche',
    remove: 'Retirer',
    rowDomain: 'Type',
    rowFit: 'Shop Fit',
    rowPricing: 'Tarifs',
    rowCards: 'Cartes / CMI',
    rowCarryOn: 'Bagage cabine',
    rowShipping: 'Expédition',
    rowSeals: 'Labels artisanat',
    rowWorkshop: 'Atelier vivant',
    yes: 'Oui',
    no: 'Espèces uniquement',
    carryOnReady: 'Format cabine',
    fragilePack: 'Fragile / À expédier',
    worldwide: 'International',
    domestic: 'Maroc',
    barLabel: (c) => (c === 1 ? '1 boutique — choisissez-en une 2e' : `${c} sur 3 boutiques à comparer`),
    compareNow: 'Comparer côte à côte',
    needOneMore: 'Ouvrir / Ajouter',
    emptyState: 'Sélectionnez 2 ou 3 boutiques pour comparer prix, paiement par carte, bagage cabine et expédition.',
  },
  es: {
    title: 'Comparador de tiendas lado a lado',
    subtitle: 'Compara precios, pago con tarjeta, equipaje de mano, envío y sellos de autenticidad antes de ir.',
    clearAll: 'Borrar todo',
    addMoreTitle: 'Añadir otra tienda (máx. 3)',
    addMoreSubtitle: 'Elige hasta 3 tiendas para comparar precios fijos, regateo y envío internacional.',
    addBtn: 'Añadir',
    addedBtn: 'Elegida',
    viewShop: 'Ver tienda',
    remove: 'Quitar',
    rowDomain: 'Enfoque',
    rowFit: 'Shop Fit',
    rowPricing: 'Precios',
    rowCards: 'Tarjetas / CMI',
    rowCarryOn: 'Equipaje de mano',
    rowShipping: 'Envío',
    rowSeals: 'Sellos',
    rowWorkshop: 'Taller en vivo',
    yes: 'Sí',
    no: 'Solo efectivo',
    carryOnReady: 'Apto para cabina',
    fragilePack: 'Frágil / Enviar',
    worldwide: 'Internacional',
    domestic: 'Nacional',
    barLabel: (c) => (c === 1 ? '1 tienda seleccionada — añade otra' : `${c} de 3 tiendas para comparar`),
    compareNow: 'Comparar lado a lado',
    needOneMore: 'Abrir / Añadir',
    emptyState: 'Selecciona 2 o 3 tiendas para comparar precios, tarjetas, equipaje de mano y envíos lado a lado.',
  },
  de: {
    title: 'Shop-Vergleich nebeneinander',
    subtitle: 'Vergleiche Preispolitik, Kartenzahlung, Handgepäck-Eignung, Versand und Echtheitssiegel vor dem Besuch.',
    clearAll: 'Alle leeren',
    addMoreTitle: 'Weiteren Shop hinzufügen (max. 3)',
    addMoreSubtitle: 'Wähle bis zu 3 Geschäfte, um Festpreise, Handeln und Versand direkt zu vergleichen.',
    addBtn: 'Hinzufügen',
    addedBtn: 'Gewählt',
    viewShop: 'Zum Shop',
    remove: 'Entfernen',
    rowDomain: 'Fokus',
    rowFit: 'Shop Fit',
    rowPricing: 'Preise',
    rowCards: 'Karten / CMI',
    rowCarryOn: 'Handgepäck',
    rowShipping: 'Versand',
    rowSeals: 'Siegel',
    rowWorkshop: 'Werkstatt',
    yes: 'Ja',
    no: 'Nur bar',
    carryOnReady: 'Handgepäck-tauglich',
    fragilePack: 'Zerbrechlich / Versand',
    worldwide: 'Weltweit',
    domestic: 'Inland',
    barLabel: (c) => (c === 1 ? '1 Shop gewählt — noch 1 wählen' : `${c} von 3 Shops im Vergleich`),
    compareNow: 'Direkt vergleichen',
    needOneMore: 'Öffnen / Hinzufügen',
    emptyState: 'Wähle 2 oder 3 Geschäfte aus, um Preise, Kartenzahlung, Handgepäck und Versand zu vergleichen.',
  },
  ar: {
    title: 'مقارنة المتاجر جنبًا إلى جنب',
    subtitle: 'قارن بين سياسة الأسعار والدفع بالبطاقة وملاءمة حقيبة اليد والشحن الدولي وشهادات الأصالة.',
    clearAll: 'مسح الكل',
    addMoreTitle: 'إضافة متجر آخر للمقارنة (الحد الأقصى 3)',
    addMoreSubtitle: 'اختر حتى 3 متاجر للمقارنة بين الأسعار الثابتة والتفاوض وخيارات الشحن.',
    addBtn: 'إضافة',
    addedBtn: 'محدد',
    viewShop: 'عرض المتجر',
    remove: 'إزالة',
    rowDomain: 'الفئة',
    rowFit: 'توافق المتجر',
    rowPricing: 'الأسعار',
    rowCards: 'البطاقات',
    rowCarryOn: 'حقيبة اليد',
    rowShipping: 'الشحن',
    rowSeals: 'أختام الحرف',
    rowWorkshop: 'ورشة حية',
    yes: 'نعم',
    no: 'نقدًا فقط',
    carryOnReady: 'مناسب لحقيبة اليد',
    fragilePack: 'قابل للكسر / يفضل الشحن',
    worldwide: 'شحن عالمي',
    domestic: 'محلي',
    barLabel: (c) => (c === 1 ? 'متجر واحد محدد — أضف متجرًا آخر' : `${c} من 3 متاجر للمقارنة`),
    compareNow: 'مقارنة الآن',
    needOneMore: 'فتح / إضافة',
    emptyState: 'اختر متجرين أو ثلاثة لمقارنة الأسعار والبطاقات وحقيبة السفر والشحن جنبًا إلى جنب.',
  },
};

function isCarryOnFriendly(shop?: ShopListing | null): boolean {
  if (!shop) return false;
  if (Array.isArray(shop.whatTheySell) && shop.whatTheySell.length > 0) {
    if (shop.whatTheySell.some((item) => item.carryOnSafe === true)) return true;
    if (shop.whatTheySell.every((item) => item.fragile === true)) return false;
  }
  const cats = (shop.productCategories || []).map((c) => String(c).toLowerCase());
  if (cats.some((c) => ['spices', 'leather', 'jewelry', 'argan-oil', 'textiles', 'cosmetics', 'souvenirs', 'fashion'].includes(c))) {
    return true;
  }
  return !cats.includes('furniture') && !cats.includes('ceramics');
}

function hasCardPayment(shop?: ShopListing | null): boolean {
  if (!shop || !Array.isArray(shop.paymentMethods)) return false;
  return shop.paymentMethods.some((m) =>
    ['visa', 'mastercard', 'amex', 'apple_pay', 'google_pay', 'credit_card', 'cmi', 'card'].includes(String(m).toLowerCase())
  );
}

interface ShopCompareModalProps {
  defaultCity?: string;
}

export const ShopCompareModal: React.FC<ShopCompareModalProps> = ({ defaultCity = 'marrakech' }) => {
  const { items, isModalOpen, closeCompareModal, removeCompare, toggleCompare, clearCompare } =
    useShopCompareStore();
  const { lang, navigateLang } = useLangPath();
  const copy = COMPARE_COPY[lang] || COMPARE_COPY.en;
  const uiCopy = useMemo(() => getPlaceUiCopy(lang), [lang]);

  const [cityShopsByCity, setCityShopsByCity] = useState<Record<string, ShopListing[]>>({});

  const shopFitSelectedBubbles = useShopFitStore((s) => s.selectedBubbles);
  const shopFitQuickCheckMode = useShopFitStore((s) => s.quickCheckMode);
  const shopFitAnswers = useShopFitStore((s) => s.answers);
  const shopFitCompletedAt = useShopFitStore((s) => s.completedAt);

  const hasFitProfile = useMemo(
    () => hasActiveShopFitProfile({ answers: shopFitAnswers, completedAt: shopFitCompletedAt }),
    [shopFitAnswers, shopFitCompletedAt]
  );

  const fitProfileInput = useMemo(
    () =>
      getShopFitProfileInput({
        selectedBubbles: shopFitSelectedBubbles,
        quickCheckMode: shopFitQuickCheckMode,
        answers: shopFitAnswers,
      }),
    [shopFitSelectedBubbles, shopFitQuickCheckMode, shopFitAnswers]
  );

  useEffect(() => {
    if (!isModalOpen) return;
    let active = true;
    const citiesNeeded = Array.from(
      new Set([
        defaultCity.toLowerCase(),
        ...items.map((i) => String(i.city || defaultCity).toLowerCase()),
      ])
    );

    Promise.all(
      citiesNeeded.map(async (c) => ({
        city: c,
        list: ((await loadCityListings(c, 'shopping').catch(() => [])) || []) as ShopListing[],
      }))
    ).then((results) => {
      if (!active) return;
      const next: Record<string, ShopListing[]> = {};
      for (const r of results) {
        next[r.city] = r.list;
      }
      setCityShopsByCity(next);
    });

    return () => {
      active = false;
    };
  }, [isModalOpen, items, defaultCity]);

  const detailById = useMemo(() => {
    const map: Record<string, ShopListing> = {};
    for (const list of Object.values(cityShopsByCity)) {
      for (const entry of list) {
        if (entry?.id) map[String(entry.id)] = entry;
      }
    }
    return map;
  }, [cityShopsByCity]);

  const activeColumns = useMemo(
    () =>
      items.map((item) => {
        const detail = detailById[item.id];
        const fit =
          detail && hasFitProfile
            ? evaluateShopFit(detail, fitProfileInput, { includeAlternatives: false })
            : null;
        return { item, detail, fit };
      }),
    [items, detailById, hasFitProfile, fitProfileInput]
  );

  const suggestionCity = String(items[0]?.city || defaultCity || 'marrakech').toLowerCase();
  const suggestionPool = useMemo(() => {
    const list = cityShopsByCity[suggestionCity] || [];
    const selectedSet = new Set(items.map((i) => i.id));
    return list
      .filter((s) => s?.id && !selectedSet.has(String(s.id)))
      .slice(0, 6);
  }, [cityShopsByCity, suggestionCity, items]);

  if (!isModalOpen) return null;

  return (
    <AnimatePresence>
      <div
        className="fixed inset-0 z-[100] bg-stone-950/60 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6"
        onClick={closeCompareModal}
        role="dialog"
        aria-modal="true"
        aria-label={copy.title}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 10 }}
          transition={{ duration: 0.18 }}
          onClick={(e) => e.stopPropagation()}
          className="bg-[#FAF7F2] border border-[#DFD3C1] rounded-[28px] shadow-2xl w-full max-w-4xl max-h-[88vh] flex flex-col overflow-hidden text-[#1F241D]"
        >
          {/* Modal Header */}
          <div className="px-5 py-4 sm:px-7 sm:py-5 border-b border-[#E6DCCB] bg-[#FFFDF9] flex items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-10 h-10 rounded-2xl bg-[#FAF3EA] border border-[#E6DCCB] flex items-center justify-center text-[#C85A32] shrink-0">
                <Scale className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <h2 className="font-serif text-lg sm:text-xl font-bold text-[#173042] truncate">
                  {copy.title}
                </h2>
                <p className="text-xs text-[#615B52] line-clamp-1">{copy.subtitle}</p>
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              {items.length > 0 && (
                <button
                  type="button"
                  onClick={clearCompare}
                  className="px-3 py-1.5 rounded-xl text-xs font-bold text-[#C85A32] hover:bg-[#FAF3EA] border border-transparent hover:border-[#E6DCCB] transition-colors cursor-pointer"
                >
                  {copy.clearAll}
                </button>
              )}
              <button
                type="button"
                onClick={closeCompareModal}
                aria-label="Close"
                className="w-9 h-9 rounded-full bg-white border border-[#E6DCCB] hover:border-[#173042] flex items-center justify-center text-[#615B52] hover:text-[#173042] transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Modal Body */}
          <div className="flex-1 overflow-y-auto p-5 sm:p-7 space-y-6">
            {activeColumns.length === 0 ? (
              <div className="rounded-2xl bg-white border border-[#E6DCCB] p-6 text-center space-y-2">
                <Scale className="w-8 h-8 text-[#C9A84C] mx-auto" />
                <p className="text-sm text-[#4C4339] max-w-md mx-auto">{copy.emptyState}</p>
              </div>
            ) : (
              <div className="bg-white border border-[#DFD3C1] rounded-2xl overflow-x-auto shadow-2xs">
                <table className="w-full text-start border-collapse min-w-[540px] text-xs sm:text-sm">
                  <thead>
                    <tr className="border-b border-[#E6DCCB] bg-[#FAF6EE]">
                      <th className="py-3 px-4 text-start font-bold text-[#615B52] w-36 sm:w-44" />
                      {activeColumns.map(({ item, detail }) => {
                        const url = detail
                          ? getListingUrl(detail)
                          : `/finder/${item.city}/${item.id}`;
                        const cityDisplay = localizeCityName(item.city, item.city, lang);
                        return (
                          <th key={item.id} className="py-3 px-4 text-start align-top min-w-[165px]">
                            <div className="flex items-start justify-between gap-2">
                              <div className="min-w-0">
                                <div className="text-[10px] font-bold uppercase tracking-wider text-[#8C6218]">
                                  {cityDisplay}
                                </div>
                                <div className="font-serif text-sm sm:text-base font-bold text-[#173042] leading-snug line-clamp-2">
                                  {detail?.name || item.name}
                                </div>
                              </div>
                              <button
                                type="button"
                                onClick={() => removeCompare(item.id)}
                                aria-label={copy.remove}
                                title={copy.remove}
                                className="p-1 text-stone-400 hover:text-red-600 rounded-lg transition-colors cursor-pointer shrink-0"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                            {url && (
                              <button
                                type="button"
                                onClick={() => {
                                  closeCompareModal();
                                  navigateLang(url);
                                }}
                                className="mt-2 inline-flex items-center gap-1 text-[11px] font-bold text-[#C85A32] hover:underline cursor-pointer"
                              >
                                <span>{copy.viewShop}</span>
                                <ExternalLink className="w-3 h-3" />
                              </button>
                            )}
                          </th>
                        );
                      })}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#EFE7DA]">
                    {hasFitProfile && (
                      <tr>
                        <td className="py-3 px-4 font-semibold text-[#615B52]">
                          <span className="inline-flex items-center gap-1.5">
                            <Sparkles className="w-3.5 h-3.5 text-[#1F5A3B]" />
                            {copy.rowFit}
                          </span>
                        </td>
                        {activeColumns.map(({ item, fit }) => (
                          <td key={item.id} className="py-3 px-4 font-bold text-[#1F5A3B] tabular-nums">
                            {fit && fit.confirmedCount > 0 ? `${fit.matchPercent}%` : '—'}
                          </td>
                        ))}
                      </tr>
                    )}
                    <tr>
                      <td className="py-3 px-4 font-semibold text-[#615B52]">{copy.rowDomain}</td>
                      {activeColumns.map(({ item, detail }) => {
                        const domain = detail ? getShopDomain(detail) : 'artisan';
                        return (
                          <td key={item.id} className="py-3 px-4 font-medium text-[#173042]">
                            {uiCopy.shop.domains[domain]}
                          </td>
                        );
                      })}
                    </tr>
                    <tr>
                      <td className="py-3 px-4 font-semibold text-[#615B52]">{copy.rowPricing}</td>
                      {activeColumns.map(({ item, detail }) => {
                        const pKey = String(detail?.pricingModel || 'fixed').toLowerCase() as keyof typeof uiCopy.shop.pricingModels;
                        const pLabel = detail?.pricingModel ? uiCopy.shop.pricingModels[pKey] || detail.pricingModel : '—';
                        const rawLevel = String(detail?.priceLevel || '').toLowerCase();
                        const levelKey = (rawLevel === 'mid-range' ? 'midRange' : rawLevel) as keyof typeof uiCopy.shop.priceLevels;
                        const levelLabel = detail?.priceLevel ? uiCopy.shop.priceLevels[levelKey] : '';
                        return (
                          <td key={item.id} className="py-3 px-4 font-semibold text-[#173042]">
                            {pLabel}
                            {levelLabel ? ` · ${levelLabel}` : ''}
                          </td>
                        );
                      })}
                    </tr>
                    <tr>
                      <td className="py-3 px-4 font-semibold text-[#615B52]">
                        <span className="inline-flex items-center gap-1.5">
                          <CreditCard className="w-3.5 h-3.5 text-[#5E6D3B]" />
                          {copy.rowCards}
                        </span>
                      </td>
                      {activeColumns.map(({ item, detail }) => (
                        <td key={item.id} className="py-3 px-4 font-medium">
                          {hasCardPayment(detail) ? (
                            <span className="text-[#1F5A3B] font-bold">{copy.yes}</span>
                          ) : (
                            <span className="text-[#71685F]">{copy.no}</span>
                          )}
                        </td>
                      ))}
                    </tr>
                    <tr>
                      <td className="py-3 px-4 font-semibold text-[#615B52]">
                        <span className="inline-flex items-center gap-1.5">
                          <Luggage className="w-3.5 h-3.5 text-[#0E7490]" />
                          {copy.rowCarryOn}
                        </span>
                      </td>
                      {activeColumns.map(({ item, detail }) => (
                        <td key={item.id} className="py-3 px-4 font-medium">
                          {isCarryOnFriendly(detail) ? copy.carryOnReady : copy.fragilePack}
                        </td>
                      ))}
                    </tr>
                    <tr>
                      <td className="py-3 px-4 font-semibold text-[#615B52]">
                        <span className="inline-flex items-center gap-1.5">
                          <Truck className="w-3.5 h-3.5 text-[#C85A32]" />
                          {copy.rowShipping}
                        </span>
                      </td>
                      {activeColumns.map(({ item, detail }) => (
                        <td key={item.id} className="py-3 px-4 font-medium">
                          {detail?.shipping?.international
                            ? `${copy.worldwide}${detail.shipping.partner ? ` (${detail.shipping.partner.toUpperCase()})` : ''}`
                            : detail?.shipping?.available
                              ? copy.domestic
                              : '—'}
                        </td>
                      ))}
                    </tr>
                    <tr>
                      <td className="py-3 px-4 font-semibold text-[#615B52]">
                        <span className="inline-flex items-center gap-1.5">
                          <ShieldCheck className="w-3.5 h-3.5 text-[#1F5A3B]" />
                          {copy.rowSeals}
                        </span>
                      </td>
                      {activeColumns.map(({ item, detail }) => {
                        const domain = detail ? getShopDomain(detail) : 'artisan';
                        const seals =
                          domain !== 'essentials' && Array.isArray(detail?.authenticitySeals)
                            ? detail.authenticitySeals
                            : [];
                        return (
                          <td key={item.id} className="py-3 px-4 font-medium">
                            {seals.length > 0
                              ? seals.map((s) => uiCopy.shop.seals[s]?.name || s).join(', ')
                              : '—'}
                          </td>
                        );
                      })}
                    </tr>
                    <tr>
                      <td className="py-3 px-4 font-semibold text-[#615B52]">
                        <span className="inline-flex items-center gap-1.5">
                          <Hammer className="w-3.5 h-3.5 text-[#B77431]" />
                          {copy.rowWorkshop}
                        </span>
                      </td>
                      {activeColumns.map(({ item, detail }) => (
                        <td key={item.id} className="py-3 px-4 font-medium">
                          {detail?.workshopVisitable ? copy.yes : '—'}
                        </td>
                      ))}
                    </tr>
                  </tbody>
                </table>
              </div>
            )}

            {/* Quick City Suggestions to add 2nd / 3rd shop effortlessly */}
            {items.length < 3 && suggestionPool.length > 0 && (
              <div className="space-y-2.5">
                <div>
                  <h3 className="text-xs font-bold uppercase tracking-wider text-[#173042]">
                    {copy.addMoreTitle}
                  </h3>
                  <p className="text-xs text-[#615B52] mt-0.5">{copy.addMoreSubtitle}</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                  {suggestionPool.map((candidate) => {
                    const isPicked = items.some((x) => x.id === String(candidate.id));
                    const domain = getShopDomain(candidate);
                    return (
                      <button
                        key={String(candidate.id)}
                        type="button"
                        onClick={() =>
                          toggleCompare({
                            id: String(candidate.id),
                            city: String(candidate.city || suggestionCity).toLowerCase(),
                            name: String(candidate.name),
                          })
                        }
                        className={`p-3 rounded-xl border text-start transition-all cursor-pointer flex items-center justify-between gap-2 ${
                          isPicked
                            ? 'bg-[#EEF5F0] border-[#1F5A3B] text-[#173042]'
                            : 'bg-white border-[#E6DCCB] hover:border-[#C85A32]'
                        }`}
                      >
                        <div className="min-w-0">
                          <div className="text-[10px] font-bold uppercase tracking-wider text-[#8C6218] truncate">
                            {uiCopy.shop.domains[domain]}
                          </div>
                          <div className="text-xs font-bold text-[#173042] truncate">
                            {candidate.name}
                          </div>
                        </div>
                        <span
                          className={`inline-flex items-center gap-1 px-2 py-1 rounded-lg text-[10px] font-bold shrink-0 ${
                            isPicked
                              ? 'bg-[#1F5A3B] text-white'
                              : 'bg-[#FAF3EA] text-[#C85A32] border border-[#E6DCCB]'
                          }`}
                        >
                          {isPicked ? <Check className="w-3 h-3" /> : <Plus className="w-3 h-3" />}
                          <span>{isPicked ? copy.addedBtn : copy.addBtn}</span>
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

interface ShopCompareFloatingBarProps {
  defaultCity?: string;
}

export const ShopCompareFloatingBar: React.FC<ShopCompareFloatingBarProps> = ({ defaultCity }) => {
  const { items, openCompareModal, clearCompare } = useShopCompareStore();
  const { lang } = useLangPath();
  const copy = COMPARE_COPY[lang] || COMPARE_COPY.en;

  if (items.length === 0) return null;

  return (
    <>
      <div className="fixed bottom-4 inset-x-0 z-40 px-4 flex justify-center pointer-events-none">
        <div className="pointer-events-auto max-w-xl w-full bg-[#173042] text-white rounded-2xl shadow-xl border border-white/15 px-4 py-2.5 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <span className="w-8 h-8 rounded-xl bg-white/10 flex items-center justify-center shrink-0">
              <Scale className="w-4 h-4 text-[#F5D782]" />
            </span>
            <div className="min-w-0">
              <div className="text-xs font-bold truncate">
                {items.map((i) => i.name).join(' vs ')}
              </div>
              <div className="text-[10.5px] text-white/75">{copy.barLabel(items.length)}</div>
            </div>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={openCompareModal}
              className="px-3 py-1.5 rounded-xl bg-[#C85A32] hover:bg-[#B24B26] text-white text-xs font-bold cursor-pointer transition-colors whitespace-nowrap"
            >
              {items.length >= 2 ? copy.compareNow : copy.needOneMore}
            </button>
            <button
              type="button"
              onClick={clearCompare}
              aria-label={copy.clearAll}
              className="p-1.5 rounded-xl text-white/70 hover:text-white hover:bg-white/10 cursor-pointer transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      <ShopCompareModal defaultCity={defaultCity} />
    </>
  );
};
