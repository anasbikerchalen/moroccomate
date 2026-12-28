import React, { useMemo, useState } from 'react';
import * as Tabs from '@radix-ui/react-tabs';
import { ArrowsLeftRight } from '@phosphor-icons/react';
import {
  CASH_VS_CARD_ROWS,
  CURRENCY_LIST,
  calculateAtmFees,
  calculateDirhamConversion,
  formatMadAmount,
  parseFlexibleNumber,
  type SupportedCurrency,
} from '../../data/tools/toolsData';
import { useMoroccoRates } from '../../data/tools/useMoroccoRates';
import { useLangPath } from '../../utils/localeRouting';
import { TOOLS_UI_I18N } from '../../data/tools/toolsUiI18n';

export const DirhamConverterTool: React.FC = () => {
  const { lang } = useLangPath();
  const ui = TOOLS_UI_I18N[lang];
  const { rateDate, getMadPerUnit, isCurrencyLive } = useMoroccoRates();

  const [currency, setCurrency] = useState<SupportedCurrency>('EUR');
  const [direction, setDirection] = useState<'to-mad' | 'from-mad'>('to-mad');
  const [amountInput, setAmountInput] = useState<string>('100');
  const [atmWithdrawalMad, setAtmWithdrawalMad] = useState<number>(2000);
  const [localAtmFeeMad, setLocalAtmFeeMad] = useState<number>(35);
  const [homeCardFeePct, setHomeCardFeePct] = useState<number>(0);

  const currentCurrency = useMemo(
    () => CURRENCY_LIST.find((c) => c.code === currency) ?? CURRENCY_LIST[0],
    [currency]
  );

  const madPerUnit = getMadPerUnit(currency);
  const isLive = isCurrencyLive(currency);

  const numericAmount = Math.max(0, parseFlexibleNumber(amountInput));
  const convertedValue = calculateDirhamConversion(numericAmount, madPerUnit, direction);

  const atmAnalysis = useMemo(
    () => calculateAtmFees(atmWithdrawalMad, localAtmFeeMad, homeCardFeePct, madPerUnit),
    [atmWithdrawalMad, localAtmFeeMad, homeCardFeePct, madPerUnit]
  );

  return (
    <div className="space-y-7">
      {/* Main Converter */}
      <section className="rounded-2xl border border-[#DFD2BC] bg-[#FFFDF9] p-4 sm:p-6 space-y-5 shadow-[0_4px_18px_rgba(80,55,35,0.04)]">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 pb-3.5 border-b border-[#EFE7D9]">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#8E5B37]">
              {isLive ? ui.liveRateLabel : ui.fallbackRateLabel}
              {isLive && rateDate ? ` · ${rateDate}` : ''}
            </p>
            <h2 className="mt-0.5 font-display text-2xl font-semibold text-[#173042]">
              1 {currency} ≈ <span className="tabular-nums">{madPerUnit.toFixed(2)} MAD</span>
            </h2>
          </div>

          <Tabs.Root value={currency} onValueChange={(v) => setCurrency(v as SupportedCurrency)}>
            <Tabs.List
              aria-label={ui.selectCurrencyLabel}
              className="flex flex-wrap items-center gap-1 rounded-lg bg-[#FAF3EA] p-1 border border-[#E5D9C5]"
            >
              {CURRENCY_LIST.map((c) => (
                <Tabs.Trigger
                  key={c.code}
                  value={c.code}
                  className="px-2.5 py-1.5 text-xs font-bold rounded-md text-[#5E5448] data-[state=active]:bg-[#173042] data-[state=active]:text-white transition-colors whitespace-nowrap cursor-pointer"
                >
                  {c.code}
                </Tabs.Trigger>
              ))}
            </Tabs.List>
          </Tabs.Root>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-3.5 items-end">
          <div className="md:col-span-5">
            <label
              htmlFor="fx-amount"
              className="block text-[11px] font-bold uppercase tracking-[0.12em] text-[#8E5B37] mb-1"
            >
              {ui.amountLabel} ({direction === 'to-mad' ? currency : 'MAD'})
            </label>
            <input
              id="fx-amount"
              type="text"
              inputMode="decimal"
              value={amountInput}
              onChange={(e) => setAmountInput(e.target.value)}
              placeholder="100"
              className="w-full min-h-[48px] border-b-2 border-[#173042]/30 bg-[#FAF6F0] px-3 py-2 text-2xl font-semibold text-[#173042] tabular-nums focus:border-[#C85A32] focus:outline-none"
            />
          </div>

          <div className="md:col-span-2 flex justify-center">
            <button
              type="button"
              onClick={() => setDirection((d) => (d === 'to-mad' ? 'from-mad' : 'to-mad'))}
              aria-label={ui.swapDirectionLabel}
              className="inline-flex h-11 w-full md:w-11 items-center justify-center rounded-full border border-[#DFD2BC] bg-[#FAF6F0] text-[#C85A32] hover:bg-[#FDF0EA] hover:border-[#C85A32] transition-colors cursor-pointer"
            >
              <ArrowsLeftRight weight="bold" className="h-4 w-4" />
            </button>
          </div>

          <div className="md:col-span-5 rounded-xl border-b-2 border-[#C85A32] bg-[#FDF0EA] px-4 py-2">
            <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#9E4222]">
              {direction === 'to-mad' ? ui.moroccanDirhams : currency}
            </p>
            <p className="font-display text-3xl font-semibold text-[#173042] tabular-nums leading-tight">
              {direction === 'to-mad'
                ? formatMadAmount(convertedValue)
                : `${currentCurrency.symbol}${convertedValue.toFixed(2)}`}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 text-xs">
          <span className="text-[#8E5B37] font-semibold">{ui.quickValues}</span>
          {[20, 50, 100, 200, 500].map((amt) => (
            <button
              key={amt}
              type="button"
              onClick={() => setAmountInput(String(amt))}
              className="rounded-lg border border-[#DFD2BC] bg-[#FAF6F0] px-3 py-1 font-semibold text-[#173042] tabular-nums hover:border-[#C85A32] hover:text-[#C85A32] transition-colors cursor-pointer"
            >
              {direction === 'to-mad' ? `${amt} ${currency}` : `${amt} MAD`}
            </button>
          ))}
        </div>
      </section>

      {/* ATM Fee Calculator */}
      <section className="space-y-4 pt-2 border-t border-[#DFD2BC]">
        <h2 className="pt-3 font-display text-xl sm:text-2xl font-semibold text-[#173042]">
          {ui.atmHeading}
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 rounded-2xl border border-[#DFD2BC] bg-[#FFFDF9] p-4 sm:p-5">
          <div>
            <label
              htmlFor="atm-size"
              className="block text-[11px] font-bold uppercase tracking-[0.12em] text-[#8E5B37] mb-1"
            >
              {ui.withdrawalSize}
            </label>
            <select
              id="atm-size"
              value={atmWithdrawalMad}
              onChange={(e) => setAtmWithdrawalMad(Number(e.target.value))}
              className="w-full min-h-[40px] border-b border-[#173042]/30 bg-transparent py-1 text-sm font-bold text-[#173042] tabular-nums focus:border-[#C85A32] focus:outline-none cursor-pointer"
            >
              <option value={500}>500 MAD</option>
              <option value={1000}>1,000 MAD</option>
              <option value={2000}>2,000 MAD ({ui.commonCapSuffix})</option>
              <option value={3000}>3,000 MAD</option>
              <option value={4000}>4,000 MAD</option>
            </select>
          </div>
          <div>
            <label
              htmlFor="atm-local-fee"
              className="block text-[11px] font-bold uppercase tracking-[0.12em] text-[#8E5B37] mb-1"
            >
              {ui.moroccanAtmFee}
            </label>
            <select
              id="atm-local-fee"
              value={localAtmFeeMad}
              onChange={(e) => setLocalAtmFeeMad(Number(e.target.value))}
              className="w-full min-h-[40px] border-b border-[#173042]/30 bg-transparent py-1 text-sm font-bold text-[#173042] tabular-nums focus:border-[#C85A32] focus:outline-none cursor-pointer"
            >
              <option value={0}>0 MAD</option>
              <option value={25}>25 MAD</option>
              <option value={30}>30 MAD</option>
              <option value={35}>35 MAD ({ui.mostCommonSuffix})</option>
            </select>
          </div>
          <div>
            <label
              htmlFor="atm-home-fee"
              className="block text-[11px] font-bold uppercase tracking-[0.12em] text-[#8E5B37] mb-1"
            >
              {ui.yourBankFxFee}
            </label>
            <select
              id="atm-home-fee"
              value={homeCardFeePct}
              onChange={(e) => setHomeCardFeePct(Number(e.target.value))}
              className="w-full min-h-[40px] border-b border-[#173042]/30 bg-transparent py-1 text-sm font-bold text-[#173042] tabular-nums focus:border-[#C85A32] focus:outline-none cursor-pointer"
            >
              <option value={0}>0% ({ui.travelCardSuffix})</option>
              <option value={1}>1%</option>
              <option value={2}>2%</option>
              <option value={3}>3%</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 border-y border-[#DFD2BC] py-4">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#8E5B37]">
              {ui.totalFeePct}
            </p>
            <p className="mt-0.5 font-display text-2xl font-semibold text-[#173042] tabular-nums">
              {atmAnalysis.totalEffectivePct.toFixed(1)}%
            </p>
            <p className="text-xs text-[#5E5448] tabular-nums">
              ≈ {currentCurrency.symbol}
              {atmAnalysis.feeForeign.toFixed(2)} {ui.lostToFees}
            </p>
          </div>
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#8E5B37]">
              {ui.realCost} ({currency})
            </p>
            <p className="mt-0.5 font-display text-2xl font-semibold text-[#173042] tabular-nums">
              {currentCurrency.symbol}
              {atmAnalysis.totalCostForeign.toFixed(2)}
            </p>
            <p className="text-xs text-[#5E5448] tabular-nums">
              {atmWithdrawalMad.toLocaleString('en-US')} MAD {ui.forCash}
            </p>
          </div>
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#C85A32]">
              {ui.ifAcceptDcc}
            </p>
            <p className="mt-0.5 font-display text-2xl font-semibold text-[#C85A32] tabular-nums">
              +{currentCurrency.symbol}
              {atmAnalysis.dccTrapForeign.toFixed(2)}
            </p>
            <p className="text-xs text-[#5E5448]">{ui.dccAlwaysMad}</p>
          </div>
        </div>

        <div className="divide-y divide-[#DFD2BC]">
          {ui.atmNotes.map((tip) => (
            <div
              key={tip.bank}
              className="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-1.5"
            >
              <div>
                <p className="text-sm font-semibold text-[#173042]">{tip.bank}</p>
                <p className="text-xs text-[#5E5448]">{tip.note}</p>
              </div>
              <span className="text-xs font-bold text-[#8E5B37] tabular-nums whitespace-nowrap shrink-0">
                {tip.typicalFeeMad}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* Cash vs Card Quick Table */}
      <section className="space-y-3">
        <h2 className="font-display text-xl sm:text-2xl font-semibold text-[#173042]">
          {ui.cashVsCardHeading}
        </h2>
        <div className="overflow-x-auto rounded-2xl border border-[#DFD2BC] bg-[#FFFDF9]">
          <table className="w-full text-start text-sm">
            <thead>
              <tr className="border-b border-[#DFD2BC] bg-[#FAF3EA] text-[11px] font-bold uppercase tracking-[0.12em] text-[#8E5B37]">
                <th className="px-4 py-3 text-start">{ui.colWhere}</th>
                <th className="px-4 py-3 text-start">{ui.colPayment}</th>
                <th className="px-4 py-3 text-start">{ui.colTypicalCost}</th>
                <th className="px-4 py-3 text-start">{ui.colNote}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EFE7D9]">
              {CASH_VS_CARD_ROWS.map((row, idx) => {
                const locRow = ui.cashVsCard[idx] ?? { placeType: row.placeType, note: row.note };
                return (
                  <tr key={row.placeType}>
                    <td className="px-4 py-2.5 font-semibold text-[#173042] whitespace-nowrap">
                      {locRow.placeType}
                    </td>
                    <td className="px-4 py-2.5 whitespace-nowrap text-xs font-bold text-[#C85A32]">
                      {row.payment === 'cash-only'
                        ? ui.paymentCashOnly
                        : row.payment === 'cash-preferred'
                          ? ui.paymentCashPreferred
                          : ui.paymentCardOk}
                    </td>
                    <td className="px-4 py-2.5 tabular-nums text-[#173042] whitespace-nowrap">
                      {row.typicalRangeMad}
                    </td>
                    <td className="px-4 py-2.5 text-xs text-[#5E5448]">{locRow.note}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
};
