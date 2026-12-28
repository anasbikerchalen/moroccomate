import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import * as Tabs from '@radix-ui/react-tabs';
import { ArrowRight, Check } from '@phosphor-icons/react';
import {
  HAGGLE_CATEGORIES,
  calculateHaggleOffer,
  parseFlexibleNumber,
  type MarketType,
} from '../../data/tools/toolsData';
import { useLangPath } from '../../utils/localeRouting';
import { TOOLS_UI_I18N } from '../../data/tools/toolsUiI18n';

export const HaggleCalculatorTool: React.FC = () => {
  const { lang } = useLangPath();
  const ui = TOOLS_UI_I18N[lang];

  const [categoryId, setCategoryId] = useState<string>('leather');
  const [askingPrice, setAskingPrice] = useState<string>(
    String(HAGGLE_CATEGORIES[0].defaultAskingMad)
  );
  const [marketType, setMarketType] = useState<MarketType>('tourist-souk');

  const category = useMemo(
    () => HAGGLE_CATEGORIES.find((c) => c.id === categoryId) ?? HAGGLE_CATEGORIES[0],
    [categoryId]
  );

  const locCat = ui.haggleCategories[category.id] ?? {
    label: category.label,
    typicalFairMad: category.typicalFairMad,
    tip: category.tip,
  };

  const handleCategoryChange = (nextId: string) => {
    setCategoryId(nextId);
    const next = HAGGLE_CATEGORIES.find((c) => c.id === nextId);
    if (next) {
      setAskingPrice(String(next.defaultAskingMad));
    }
  };

  const numericAsk = Math.max(1, parseFlexibleNumber(askingPrice) || category.defaultAskingMad);
  const pricing = useMemo(
    () => calculateHaggleOffer(numericAsk, category, marketType),
    [numericAsk, category, marketType]
  );

  const marketMessage =
    marketType === 'cooperative'
      ? ui.cooperativeMsg
      : marketType === 'tourist-souk'
        ? ui.touristSoukMsg
        : ui.localSoukMsg;

  return (
    <div className="space-y-7">
      <section className="rounded-2xl border border-[#DFD2BC] bg-[#FFFDF9] p-4 sm:p-6 space-y-5 shadow-[0_4px_18px_rgba(80,55,35,0.04)]">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 pb-3.5 border-b border-[#EFE7D9]">
          <h2 className="font-display text-xl sm:text-2xl font-semibold text-[#173042]">
            {ui.calculateCounterOffer}
          </h2>
          <Tabs.Root value={marketType} onValueChange={(v) => setMarketType(v as MarketType)}>
            <Tabs.List
              aria-label={ui.marketTypeAria}
              className="flex flex-wrap items-center gap-1 rounded-lg bg-[#FAF3EA] p-1 border border-[#E5D9C5]"
            >
              <Tabs.Trigger
                value="tourist-souk"
                className="px-2.5 py-1.5 text-xs font-bold rounded-md text-[#5E5448] data-[state=active]:bg-[#173042] data-[state=active]:text-white transition-colors whitespace-nowrap cursor-pointer"
              >
                {ui.touristSouk}
              </Tabs.Trigger>
              <Tabs.Trigger
                value="local-souk"
                className="px-2.5 py-1.5 text-xs font-bold rounded-md text-[#5E5448] data-[state=active]:bg-[#173042] data-[state=active]:text-white transition-colors whitespace-nowrap cursor-pointer"
              >
                {ui.localMarket}
              </Tabs.Trigger>
              <Tabs.Trigger
                value="cooperative"
                className="px-2.5 py-1.5 text-xs font-bold rounded-md text-[#5E5448] data-[state=active]:bg-[#173042] data-[state=active]:text-white transition-colors whitespace-nowrap cursor-pointer"
              >
                {ui.cooperative}
              </Tabs.Trigger>
            </Tabs.List>
          </Tabs.Root>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label
              htmlFor="haggle-cat"
              className="block text-[11px] font-bold uppercase tracking-[0.12em] text-[#8E5B37] mb-1"
            >
              {ui.itemType}
            </label>
            <select
              id="haggle-cat"
              value={categoryId}
              onChange={(e) => handleCategoryChange(e.target.value)}
              className="w-full min-h-[44px] border-b-2 border-[#173042]/30 bg-[#FAF6F0] px-3 py-1.5 text-sm font-bold text-[#173042] focus:border-[#C85A32] focus:outline-none cursor-pointer"
            >
              {HAGGLE_CATEGORIES.map((c) => (
                <option key={c.id} value={c.id}>
                  {ui.haggleCategories[c.id]?.label ?? c.label}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label
              htmlFor="haggle-ask"
              className="block text-[11px] font-bold uppercase tracking-[0.12em] text-[#8E5B37] mb-1"
            >
              {ui.askingPriceLabel}
            </label>
            <input
              id="haggle-ask"
              type="text"
              inputMode="decimal"
              value={askingPrice}
              onChange={(e) => setAskingPrice(e.target.value)}
              placeholder={String(category.defaultAskingMad)}
              className="w-full min-h-[44px] border-b-2 border-[#173042]/30 bg-[#FAF6F0] px-3 py-1.5 text-xl font-semibold text-[#173042] tabular-nums focus:border-[#C85A32] focus:outline-none"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
          <div className="rounded-xl border-b-2 border-[#C85A32] bg-[#FDF0EA] p-4 sm:p-5">
            <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#9E4222]">
              {pricing.isFixedPrice ? ui.postedFairPrice : ui.politeOpeningOffer}
            </p>
            <p className="mt-1 font-display text-3xl font-semibold text-[#173042] tabular-nums">
              {pricing.opening} MAD
            </p>
            <p className="mt-1.5 text-xs text-[#5E5448]">
              {pricing.isFixedPrice ? (
                ui.fixedPriceNoHaggle
              ) : (
                <>
                  {ui.sayPrefix}{' '}
                  <strong className="text-[#173042]">
                    “Bzzaf, n-qdar na3tik {pricing.opening} dirham?”
                  </strong>
                </>
              )}
            </p>
          </div>
          <div className="rounded-xl border border-[#DFD2BC] bg-[#FAF6F0] p-4 sm:p-5">
            <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#8E5B37]">
              {ui.fairFinalPrice}
            </p>
            <p className="mt-1 font-display text-3xl font-semibold text-[#173042] tabular-nums">
              {pricing.isFixedPrice || pricing.fairLow === pricing.fairHigh
                ? `${pricing.fairLow} MAD`
                : `${pricing.fairLow}–${pricing.fairHigh} MAD`}
            </p>
            <p className="mt-1.5 text-xs text-[#5E5448]">{marketMessage}</p>
          </div>
        </div>

        <p className="border-t border-[#EFE7D9] pt-3.5 text-sm text-[#173042]">
          <strong className="text-[#8E5B37]">{ui.marketBenchmark}</strong> {locCat.typicalFairMad} —{' '}
          <span className="text-[#5E5448]">{locCat.tip}</span>
        </p>
      </section>

      {/* Real Argan Oil Quick Check */}
      <section className="space-y-3.5">
        <h2 className="font-display text-xl sm:text-2xl font-semibold text-[#173042]">
          {ui.arganHeading}
        </h2>
        <div className="divide-y divide-[#DFD2BC] rounded-2xl border border-[#DFD2BC] bg-[#FFFDF9]">
          {ui.arganItems.map((item) => (
            <div key={item.title} className="flex items-start gap-3 px-5 py-3.5">
              <Check weight="bold" className="w-4 h-4 text-[#C85A32] shrink-0 mt-1" />
              <div>
                <p className="text-sm font-semibold text-[#173042]">{item.title}</p>
                <p className="text-xs text-[#5E5448] leading-relaxed mt-0.5">{item.detail}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="flex flex-wrap items-center gap-4 text-sm">
          <Link
            to="/place/agadir/shopping/cooperative-forestiere-tighanimine-argan-souss"
            className="inline-flex items-center gap-1.5 font-semibold text-[#C85A32] hover:text-[#9E4222] hover:underline underline-offset-4"
          >
            <span>Coopérative Tighanimine Argan Souss</span>
            <ArrowRight weight="bold" className="w-3.5 h-3.5 rtl:rotate-180" />
          </Link>
          <span className="text-[#D6CEBE]" aria-hidden="true">
            ·
          </span>
          <Link
            to="/things/agadir/souk-el-had"
            className="inline-flex items-center gap-1.5 font-semibold text-[#173042] hover:text-[#C85A32] hover:underline underline-offset-4"
          >
            <span>Souk El Had (Tue–Sun, ~09:00–21:00)</span>
            <ArrowRight weight="bold" className="w-3.5 h-3.5 rtl:rotate-180" />
          </Link>
        </div>
      </section>
    </div>
  );
};
