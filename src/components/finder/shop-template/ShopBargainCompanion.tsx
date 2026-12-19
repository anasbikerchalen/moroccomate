import React, { useMemo, useState } from 'react';
import { Calculator, Check, Copy, Handshake, MessageCircle } from 'lucide-react';
import type { ShopDomain } from '../../../listings/types';
import type { ShopPriceGuideItem, ShopPricing } from '../../../types/shop';
import { useAppLanguage, type AppLanguage } from '../../../utils/localeRouting';
import { getPlaceUiCopy } from '../../../data/placeUiI18n';

interface ShopBargainCompanionProps {
  shopDomain: ShopDomain;
  pricing?: ShopPricing;
  priceGuide?: ShopPriceGuideItem[];
}

const BARGAIN_CALC_COPY: Record<
  AppLanguage,
  {
    calcTitle: string;
    sellerQuoteLabel: string;
    presetsLabel: string;
    openingOfferLabel: string;
    fairTargetLabel: string;
    roundNote: string;
    tapToCopy: string;
    copied: string;
  }
> = {
  en: {
    calcTitle: 'Fair-Offer Calculator',
    sellerQuoteLabel: 'Seller asking price (MAD)',
    presetsLabel: 'Quick examples',
    openingOfferLabel: 'Polite opening offer',
    fairTargetLabel: 'Expected fair walk-away',
    roundNote: 'Rounded to nearest 10 MAD · smile and walk gently if above target',
    tapToCopy: 'Tap phrase to copy',
    copied: 'Copied',
  },
  fr: {
    calcTitle: 'Calculateur d’offre juste',
    sellerQuoteLabel: 'Prix annoncé par le vendeur (MAD)',
    presetsLabel: 'Exemples rapides',
    openingOfferLabel: 'Première offre courtoise',
    fairTargetLabel: 'Cible d’accord équitable',
    roundNote: 'Arrondi aux 10 MAD · restez souriant et sans pression',
    tapToCopy: 'Appuyez pour copier',
    copied: 'Copié',
  },
  es: {
    calcTitle: 'Calculadora de oferta justa',
    sellerQuoteLabel: 'Precio inicial del vendedor (MAD)',
    presetsLabel: 'Ejemplos rápidos',
    openingOfferLabel: 'Primera oferta amable',
    fairTargetLabel: 'Rango justo esperado',
    roundNote: 'Redondeado a 10 MAD · sonríe y decide con calma',
    tapToCopy: 'Toca para copiar',
    copied: 'Copiado',
  },
  de: {
    calcTitle: 'Fairer-Preis-Rechner',
    sellerQuoteLabel: 'Erstgebot des Händlers (MAD)',
    presetsLabel: 'Schnellbeispiele',
    openingOfferLabel: 'Höfliches Erstgebot',
    fairTargetLabel: 'Fairer Zielbereich',
    roundNote: 'Auf 10 MAD gerundet · freundlich bleiben und ruhig vergleichen',
    tapToCopy: 'Zum Kopieren tippen',
    copied: 'Kopiert',
  },
  ar: {
    calcTitle: 'حاسبة السعر العادل',
    sellerQuoteLabel: 'السعر المطلوب من البائع (درهم)',
    presetsLabel: 'أمثلة سريعة',
    openingOfferLabel: 'عرض افتتاحي لطيف',
    fairTargetLabel: 'النطاق العادل المتوقع',
    roundNote: 'مقرّب لأقرب 10 دراهم · بابتسامة ودون ضغط',
    tapToCopy: 'اضغط لنسخ العبارة',
    copied: 'تم النسخ',
  },
};

const QUICK_QUOTES_MAD = [150, 400, 900];

function roundToTen(value: number): number {
  return Math.max(10, Math.round(value / 10) * 10);
}

function parseCounterBounds(
  pricingType: ShopPricing['pricing_type'],
  rawExpected?: string
): { lowRatio: number; highRatio: number } {
  const fallback =
    pricingType === 'mixed'
      ? { lowRatio: 0.7, highRatio: 0.85 }
      : { lowRatio: 0.5, highRatio: 0.65 };

  if (!rawExpected) return fallback;
  const nums = rawExpected.match(/\d{2,3}/g);
  if (!nums || nums.length === 0) return fallback;

  const parsed = nums
    .map((n) => Number(n))
    .filter((n) => Number.isFinite(n) && n >= 20 && n <= 98);
  if (parsed.length === 0) return fallback;

  const minPct = Math.min(...parsed);
  const maxPct = parsed.length > 1 ? Math.max(...parsed) : Math.min(95, minPct + 15);
  return {
    lowRatio: minPct / 100,
    highRatio: maxPct / 100,
  };
}

export const ShopBargainCompanion: React.FC<ShopBargainCompanionProps> = ({
  shopDomain,
  pricing,
  priceGuide,
}) => {
  const lang = useAppLanguage();
  const ui = getPlaceUiCopy(lang).shop.bargain;
  const calcCopy = BARGAIN_CALC_COPY[lang] || BARGAIN_CALC_COPY.en;

  const [askingPriceInput, setAskingPriceInput] = useState<string>('400');
  const [copiedPhraseIdx, setCopiedPhraseIdx] = useState<number | null>(null);

  const bounds = useMemo(
    () =>
      pricing
        ? parseCounterBounds(pricing.pricing_type, pricing.haggle_guide?.expectedCounterPct)
        : { lowRatio: 0.5, highRatio: 0.65 },
    [pricing]
  );

  if (shopDomain === 'essentials' || !pricing || pricing.pricing_type === 'fixed') {
    return null;
  }

  const guide = pricing.haggle_guide;
  const counterPct = guide?.expectedCounterPct || ui.defaultCounterPct;
  const etiquetteNote = guide?.note || ui.defaultEtiquette;
  const cleanPriceText = (val?: string) => {
    const trimmed = val?.trim();
    if (!trimmed) return '';
    const lower = trimmed.toLowerCase();
    return lower === 'not available' || lower === 'pending' || lower === 'n/a' ? '' : trimmed;
  };
  const sampleItems = Array.isArray(priceGuide)
    ? priceGuide
        .filter((item) => {
          const hasMad =
            (typeof item.minMad === 'number' && item.minMad > 0) ||
            (typeof item.maxMad === 'number' && item.maxMad > 0);
          return Boolean(cleanPriceText(item.priceEstimate) || hasMad || cleanPriceText(item.range));
        })
        .slice(0, 3)
    : [];

  const parsedQuote = Number(askingPriceInput);
  const validQuote = Number.isFinite(parsedQuote) && parsedQuote > 0 ? parsedQuote : 0;
  const fairLowMad = validQuote > 0 ? roundToTen(validQuote * bounds.lowRatio) : 0;
  const fairHighMad = validQuote > 0 ? roundToTen(validQuote * bounds.highRatio) : 0;
  const openingOfferMad =
    validQuote > 0
      ? roundToTen(Math.max(validQuote * Math.max(0.35, bounds.lowRatio - 0.1), 10))
      : 0;

  const handleCopyPhrase = (latin: string, idx: number) => {
    navigator.clipboard?.writeText(latin).catch(() => {});
    setCopiedPhraseIdx(idx);
    window.setTimeout(() => {
      setCopiedPhraseIdx((curr) => (curr === idx ? null : curr));
    }, 1600);
  };

  return (
    <section
      id="shop-bargain-section"
      className="border-y border-[#DFD2BC] py-6 space-y-5"
    >
      <div className="space-y-1">
        <div className="flex items-center gap-2.5">
          <Handshake className="w-5 h-5 text-[#C85A32] shrink-0" />
          <h2 className="font-serif text-xl sm:text-2xl font-bold text-[#173042]">
            {ui.title}
          </h2>
        </div>
        <p className="text-xs sm:text-sm text-[#615B52]">{ui.subtitle}</p>
      </div>

      {/* Counter-offer strategy metrics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 pt-3 border-t border-[#E5D9C5]">
        <div className="space-y-1">
          <div className="text-[11px] font-bold uppercase tracking-wider text-[#8E5B37]">
            {ui.counterTargetLabel}
          </div>
          <div className="font-display text-lg sm:text-xl font-bold text-[#1F4B34] tabular-nums">
            {counterPct}
          </div>
        </div>

        {guide?.typicalMarkup && (
          <div className="space-y-1">
            <div className="text-[11px] font-bold uppercase tracking-wider text-[#8E5B37]">
              {ui.typicalMarkupLabel}
            </div>
            <div className="font-display text-lg sm:text-xl font-semibold text-[#173042] tabular-nums">
              {guide.typicalMarkup}
            </div>
          </div>
        )}

        <div className={guide?.typicalMarkup ? 'space-y-1' : 'space-y-1 md:col-span-2'}>
          <div className="text-[11px] font-bold uppercase tracking-wider text-[#8E5B37]">
            {ui.etiquetteLabel}
          </div>
          <p className="text-xs sm:text-sm text-[#3F372E] leading-relaxed">
            {etiquetteNote}
          </p>
        </div>
      </div>

      {/* Interactive Fair-Offer Calculator */}
      <div className="rounded-2xl border border-[#DFD2BC] bg-[#FAF7F2] p-4 sm:p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#173042]">
            <Calculator className="w-4 h-4 text-[#C85A32] shrink-0" />
            <span>{calcCopy.calcTitle}</span>
          </div>
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-[11px] text-[#6A5E52] me-1">{calcCopy.presetsLabel}:</span>
            {QUICK_QUOTES_MAD.map((preset) => {
              const active = validQuote === preset;
              return (
                <button
                  key={preset}
                  type="button"
                  onClick={() => setAskingPriceInput(String(preset))}
                  className={
                    active
                      ? 'px-2.5 py-1 rounded-lg bg-[#173042] text-white text-xs font-bold tabular-nums cursor-pointer'
                      : 'px-2.5 py-1 rounded-lg bg-white border border-[#DFD2BC] text-[#173042] hover:border-[#C85A32] text-xs font-semibold tabular-nums cursor-pointer transition-colors'
                  }
                >
                  {preset} MAD
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 items-stretch">
          <label className="flex flex-col justify-between rounded-xl border border-[#DFD2BC] bg-white px-3.5 py-2.5">
            <span className="text-[11px] font-semibold text-[#6A5E52]">
              {calcCopy.sellerQuoteLabel}
            </span>
            <div className="mt-1 flex items-baseline gap-1.5">
              <input
                type="number"
                min={10}
                step={10}
                inputMode="numeric"
                value={askingPriceInput}
                onChange={(e) => setAskingPriceInput(e.target.value)}
                className="w-full bg-transparent text-lg font-extrabold text-[#173042] tabular-nums focus:outline-none"
              />
              <span className="text-xs font-bold text-[#8E5B37] shrink-0">MAD</span>
            </div>
          </label>

          <div className="rounded-xl border border-[#D4DEC2] bg-[#EEF2E6]/75 px-3.5 py-2.5 flex flex-col justify-between">
            <span className="text-[11px] font-semibold text-[#4B582E]">
              {calcCopy.openingOfferLabel}
            </span>
            <div className="mt-1 text-lg font-extrabold text-[#1F4B34] tabular-nums">
              {openingOfferMad > 0 ? `${openingOfferMad} MAD` : '—'}
            </div>
          </div>

          <div className="rounded-xl border border-[#E5D3B3] bg-[#FDF8ED] px-3.5 py-2.5 flex flex-col justify-between">
            <span className="text-[11px] font-semibold text-[#8C6218]">
              {calcCopy.fairTargetLabel}
            </span>
            <div className="mt-1 text-lg font-extrabold text-[#173042] tabular-nums">
              {fairLowMad > 0 ? `${fairLowMad}–${fairHighMad} MAD` : '—'}
            </div>
          </div>
        </div>

        <p className="text-[11px] text-[#6A5E52]">{calcCopy.roundNote}</p>
      </div>

      {/* Top item dirham benchmarks when available */}
      {sampleItems.length > 0 && (
        <div className="pt-3 border-t border-[#E5D9C5] space-y-2">
          <div className="text-xs font-bold uppercase tracking-wider text-[#6A5E52]">
            {ui.quickBenchmarksTitle}
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {sampleItems.map((item, idx) => {
              const hasMin = typeof item.minMad === 'number' && item.minMad > 0;
              const hasMax = typeof item.maxMad === 'number' && item.maxMad > 0;
              const priceLabel =
                cleanPriceText(item.priceEstimate) ||
                (hasMin && hasMax
                  ? `${item.minMad}–${item.maxMad} MAD`
                  : hasMin
                    ? `${item.minMad}+ MAD`
                    : cleanPriceText(item.range));
              return (
                <div
                  key={`${item.item}-${idx}`}
                  className="py-2 border-b sm:border-b-0 sm:border-e last:border-e-0 border-[#EFE7D9] pe-3"
                >
                  <div className="text-xs font-semibold text-[#173042]">{item.item}</div>
                  {priceLabel && (
                    <div className="text-sm font-bold text-[#8E5B37] tabular-nums mt-0.5">
                      {priceLabel}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Polite Moroccan Darija Phrases (tap to copy) */}
      <div className="pt-3 border-t border-[#E5D9C5] space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#173042]">
            <MessageCircle className="w-3.5 h-3.5 text-[#C85A32]" />
            <span>{ui.phrasesTitle}</span>
          </div>
          <span className="text-[11px] text-[#6A5E52]">{calcCopy.tapToCopy}</span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
          {ui.phrases.map((phrase, idx) => {
            const isCopied = copiedPhraseIdx === idx;
            return (
              <button
                key={idx}
                type="button"
                onClick={() => handleCopyPhrase(phrase.darijaLatin, idx)}
                className="text-start rounded-xl border border-[#E5D9C5] hover:border-[#C85A32] bg-[#FAF7F2]/80 hover:bg-white px-3.5 py-2.5 space-y-0.5 transition-colors cursor-pointer group"
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="text-sm font-bold text-[#173042] truncate" dir="ltr">
                    {phrase.darijaLatin}
                  </div>
                  {isCopied ? (
                    <span className="inline-flex items-center gap-1 text-[10px] font-bold text-emerald-700 shrink-0">
                      <Check className="w-3 h-3" />
                      {calcCopy.copied}
                    </span>
                  ) : (
                    <Copy className="w-3.5 h-3.5 text-stone-400 group-hover:text-[#C85A32] shrink-0 transition-colors" />
                  )}
                </div>
                <div className="text-xs font-semibold text-[#8E5B37]" dir="rtl">
                  {phrase.darijaArabic}
                </div>
                <div className="text-xs text-[#4C4339] pt-0.5">{phrase.meaning}</div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
};
