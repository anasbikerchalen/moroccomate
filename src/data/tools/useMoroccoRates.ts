import { useEffect, useState } from 'react';
import { CURRENCY_LIST, type SupportedCurrency } from './toolsData';

const CACHE_KEY = 'mm_mad_fx_rates_v1';
const CACHE_TTL_MS = 6 * 60 * 60 * 1000;

interface CachedRatesPayload {
  fetchedAt: number;
  rateDate: string | null;
  rates: Partial<Record<SupportedCurrency, number>>;
}

function readCachedRates(): CachedRatesPayload | null {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return null;
    const raw = window.localStorage.getItem(CACHE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as CachedRatesPayload;
    if (!parsed || typeof parsed.fetchedAt !== 'number' || !parsed.rates) return null;
    if (Date.now() - parsed.fetchedAt > CACHE_TTL_MS) return null;
    return parsed;
  } catch {
    return null;
  }
}

function writeCachedRates(payload: CachedRatesPayload): void {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return;
    window.localStorage.setItem(CACHE_KEY, JSON.stringify(payload));
  } catch {
    // Ignore storage quota or privacy mode errors
  }
}

export interface MoroccoRatesState {
  liveRates: Partial<Record<SupportedCurrency, number>> | null;
  rateDate: string | null;
  getMadPerUnit: (currency: SupportedCurrency) => number;
  isCurrencyLive: (currency: SupportedCurrency) => boolean;
}

/**
 * Shared live mid-market FX hook for MAD across all Morocco money calculators.
 * Caches API responses for 6 hours in localStorage and falls back cleanly offline.
 */
export function useMoroccoRates(): MoroccoRatesState {
  const [liveRates, setLiveRates] = useState<Partial<Record<SupportedCurrency, number>> | null>(
    () => readCachedRates()?.rates ?? null
  );
  const [rateDate, setRateDate] = useState<string | null>(
    () => readCachedRates()?.rateDate ?? null
  );

  useEffect(() => {
    const cached = readCachedRates();
    if (cached) {
      setLiveRates(cached.rates);
      setRateDate(cached.rateDate);
      return;
    }

    let active = true;
    const controller = new AbortController();

    async function fetchRates() {
      try {
        const res = await fetch('https://open.er-api.com/v6/latest/MAD', {
          signal: controller.signal,
        });
        if (!res.ok) return;
        const data = await res.json();
        if (!active || !data || data.result !== 'success' || !data.rates) return;
        const computed: Partial<Record<SupportedCurrency, number>> = {};
        for (const c of CURRENCY_LIST) {
          const perMad = Number(data.rates[c.code]);
          if (perMad > 0) computed[c.code] = 1 / perMad;
        }
        if (Object.keys(computed).length > 0) {
          const nextDate =
            typeof data.time_last_update_utc === 'string'
              ? data.time_last_update_utc.slice(0, 16)
              : null;
          setLiveRates(computed);
          setRateDate(nextDate);
          writeCachedRates({
            fetchedAt: Date.now(),
            rateDate: nextDate,
            rates: computed,
          });
        }
      } catch {
        // Offline fallback rates remain clearly labeled
      }
    }

    fetchRates();
    return () => {
      active = false;
      controller.abort();
    };
  }, []);

  const getMadPerUnit = (currency: SupportedCurrency): number => {
    const live = liveRates?.[currency];
    if (typeof live === 'number' && live > 0) return live;
    const info = CURRENCY_LIST.find((c) => c.code === currency) ?? CURRENCY_LIST[0];
    return info.fallbackMadPerUnit;
  };

  const isCurrencyLive = (currency: SupportedCurrency): boolean => {
    const live = liveRates?.[currency];
    return typeof live === 'number' && live > 0;
  };

  return { liveRates, rateDate, getMadPerUnit, isCurrencyLive };
}
