import React, { useMemo, useState } from 'react';
import * as Tabs from '@radix-ui/react-tabs';
import {
  CURRENCY_LIST,
  TIPPING_SCENARIOS,
  calculateTipRange,
  parseFlexibleNumber,
  type SupportedCurrency,
} from '../../data/tools/toolsData';
import { useMoroccoRates } from '../../data/tools/useMoroccoRates';
import { useLangPath } from '../../utils/localeRouting';
import { TOOLS_UI_I18N } from '../../data/tools/toolsUiI18n';

export const TippingCalculatorTool: React.FC = () => {
  const { lang } = useLangPath();
  const ui = TOOLS_UI_I18N[lang];
  const { getMadPerUnit, isCurrencyLive } = useMoroccoRates();

  const [selectedId, setSelectedId] = useState<string>('restaurant');
  const [currency, setCurrency] = useState<SupportedCurrency>('EUR');
  const [inputText, setInputText] = useState<string>('250');

  const scenario = useMemo(
    () => TIPPING_SCENARIOS.find((s) => s.id === selectedId) ?? TIPPING_SCENARIOS[0],
    [selectedId]
  );

  const locScenario = ui.scenarios[scenario.id] ?? {
    label: scenario.label,
    note: scenario.note,
    phraseMeaning: scenario.phraseMeaning,
  };

  const curr = useMemo(
    () => CURRENCY_LIST.find((c) => c.code === currency) ?? CURRENCY_LIST[0],
    [currency]
  );

  const madPerUnit = getMadPerUnit(currency);
  const liveBadge = isCurrencyLive(currency);

  const handleSelectScenario = (id: string) => {
    setSelectedId(id);
    const next = TIPPING_SCENARIOS.find((s) => s.id === id);
    if (next) setInputText(String(next.defaultAmount));
  };

  const parsedValue = Math.max(1, parseFlexibleNumber(inputText) || scenario.defaultAmount);
  const result = useMemo(
    () => calculateTipRange(scenario, parsedValue),
    [scenario, parsedValue]
  );

  return (
    <div className="space-y-7">
      <section className="rounded-2xl border border-[#DFD2BC] bg-[#FFFDF9] p-4 sm:p-6 space-y-5 shadow-[0_4px_18px_rgba(80,55,35,0.04)]">
        <div className="flex flex-wrap items-end justify-between gap-3 pb-3.5 border-b border-[#EFE7D9]">
          <div>
            <h2 className="font-display text-xl sm:text-2xl font-semibold text-[#173042]">
              {ui.chooseService}
            </h2>
            <p className="text-[11px] font-medium text-[#6A5E52]">
              {liveBadge ? ui.liveRateLabel : ui.fallbackRateLabel}: 1 {currency} ≈{' '}
              <span className="tabular-nums">{madPerUnit.toFixed(2)} MAD</span>
            </p>
          </div>
          <Tabs.Root value={currency} onValueChange={(v) => setCurrency(v as SupportedCurrency)}>
            <Tabs.List
              aria-label={ui.referenceCurrency}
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

        <Tabs.Root value={selectedId} onValueChange={handleSelectScenario}>
          <Tabs.List
            aria-label={ui.tippingScenarioAria}
            className="grid grid-cols-2 sm:grid-cols-3 gap-2"
          >
            {TIPPING_SCENARIOS.map((s) => {
              const label = ui.scenarios[s.id]?.label ?? s.label;
              return (
                <Tabs.Trigger
                  key={s.id}
                  value={s.id}
                  className="rounded-xl border border-[#DFD2BC] bg-[#FAF6F0] px-3 py-2 text-start text-xs sm:text-sm font-semibold text-[#173042] hover:border-[#C85A32] data-[state=active]:bg-[#173042] data-[state=active]:border-[#173042] data-[state=active]:text-white transition-colors cursor-pointer"
                >
                  {label}
                </Tabs.Trigger>
              );
            })}
          </Tabs.List>
        </Tabs.Root>

        {scenario.mode !== 'flat' && (
          <div className="max-w-xs">
            <label
              htmlFor="tip-input"
              className="block text-[11px] font-bold uppercase tracking-[0.12em] text-[#8E5B37] mb-1"
            >
              {scenario.mode === 'bill' ? ui.totalBillMad : ui.numberOfDays}
            </label>
            <input
              id="tip-input"
              type="text"
              inputMode="decimal"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder={String(scenario.defaultAmount)}
              className="w-full min-h-[44px] border-b-2 border-[#173042]/30 bg-[#FAF6F0] px-3 py-1.5 text-xl font-semibold text-[#173042] tabular-nums focus:border-[#C85A32] focus:outline-none"
            />
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 border-t border-[#EFE7D9] pt-4 items-stretch">
          <div className="md:col-span-7 rounded-xl border-b-2 border-[#C85A32] bg-[#FDF0EA] p-4 sm:p-5">
            <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#9E4222]">
              {ui.suggestedTip} · {locScenario.label}
            </p>
            <p className="mt-1 font-display text-3xl sm:text-4xl font-semibold text-[#173042] tabular-nums leading-tight">
              {result.lowMad === result.highMad
                ? `${result.lowMad} MAD`
                : `${result.lowMad}–${result.highMad} MAD`}
            </p>
            <p className="mt-1 text-sm text-[#5E5448] tabular-nums">
              ≈ {curr.symbol}
              {(result.lowMad / madPerUnit).toFixed(2)}
              {result.lowMad !== result.highMad
                ? ` – ${curr.symbol}${(result.highMad / madPerUnit).toFixed(2)}`
                : ''}{' '}
              {currency}
            </p>
            <p className="mt-2.5 text-sm text-[#173042] leading-snug">{locScenario.note}</p>
          </div>
          <div className="md:col-span-5 rounded-xl border border-[#DFD2BC] bg-[#FAF6F0] p-4 sm:p-5 flex flex-col justify-center">
            <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#8E5B37]">
              {ui.sayThankYou}
            </p>
            <p className="mt-1.5 font-display text-2xl font-semibold text-[#173042]">
              “{scenario.phraseDarija}”
            </p>
            <p className="mt-1 text-xs text-[#5E5448]">{locScenario.phraseMeaning}</p>
          </div>
        </div>
      </section>

      <section className="space-y-3">
        <h2 className="font-display text-xl sm:text-2xl font-semibold text-[#173042]">
          {ui.quickReferenceTable}
        </h2>
        <div className="overflow-x-auto rounded-2xl border border-[#DFD2BC] bg-[#FFFDF9]">
          <table className="w-full text-start text-sm">
            <thead>
              <tr className="border-b border-[#DFD2BC] bg-[#FAF3EA] text-[11px] font-bold uppercase tracking-[0.12em] text-[#8E5B37]">
                <th className="px-4 py-3 text-start">{ui.colService}</th>
                <th className="px-4 py-3 text-start">{ui.colTypicalTip}</th>
                <th className="px-4 py-3 text-start">{ui.colEtiquette}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EFE7D9]">
              {TIPPING_SCENARIOS.map((s) => {
                const rowLoc = ui.scenarios[s.id] ?? { label: s.label, note: s.note };
                return (
                  <tr key={s.id}>
                    <td className="px-4 py-2.5 font-semibold text-[#173042] whitespace-nowrap">
                      {rowLoc.label}
                    </td>
                    <td className="px-4 py-2.5 font-bold text-[#C85A32] tabular-nums whitespace-nowrap">
                      {s.mode === 'bill'
                        ? `${Math.round((s.lowPct ?? 0.08) * 100)}–${Math.round((s.highPct ?? 0.1) * 100)}% ${ui.ofBillSuffix}`
                        : s.mode === 'per-day'
                          ? `${s.lowMad}–${s.highMad} MAD ${ui.perDaySuffix}`
                          : `${s.lowMad}–${s.highMad} MAD`}
                    </td>
                    <td className="px-4 py-2.5 text-xs text-[#5E5448]">{rowLoc.note}</td>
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
