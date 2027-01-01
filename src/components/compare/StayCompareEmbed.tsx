import React, { useCallback, useEffect, useState } from 'react';
import { Columns3 } from 'lucide-react';
import type { AppLanguage } from '../../utils/localeRouting';
import { loadAllSleepListings, loadCityListings } from '../../listings/asyncLoader';
import { DEFAULT_CRITERIA_IDS } from '../../data/stayCompare/stayCompareCatalog';
import { STAY_COMPARE_I18N } from '../../data/stayCompare/stayCompareI18n';
import { StayCompareBoard } from './StayCompareBoard';

interface StayCompareEmbedProps {
  item: any;
  lang: AppLanguage;
}

export const StayCompareEmbed: React.FC<StayCompareEmbedProps> = ({ item, lang }) => {
  const copy = STAY_COMPARE_I18N[lang];
  const cityKey = String(item?.city || '').toLowerCase();

  const [stays, setStays] = useState<Array<any | null>>([item, null]);
  const [activeCriteriaIds, setActiveCriteriaIds] = useState<string[]>([...DEFAULT_CRITERIA_IDS]);
  const [cityStays, setCityStays] = useState<any[]>([]);
  const [allStays, setAllStays] = useState<any[] | null>(null);
  const [loadingAll, setLoadingAll] = useState(false);

  // Sync Column 1 whenever the user navigates to a different stay page
  useEffect(() => {
    setStays((prev) => {
      const others = prev.slice(1).filter((s) => !s || String(s.id) !== String(item?.id));
      return [item, ...(others.length > 0 ? others : [null])].slice(0, 3);
    });
  }, [item]);

  // Load only the current city's sleep listings immediately
  useEffect(() => {
    if (!cityKey) return;
    let cancelled = false;
    loadCityListings(cityKey, 'sleep')
      .then((list) => {
        if (!cancelled) setCityStays(list);
      })
      .catch(() => {
        if (!cancelled) setCityStays([]);
      });
    return () => {
      cancelled = true;
    };
  }, [cityKey]);

  const handleRequestAllStays = useCallback(() => {
    if (allStays || loadingAll) return;
    setLoadingAll(true);
    loadAllSleepListings()
      .then((list) => setAllStays(list))
      .catch(() => setAllStays([]))
      .finally(() => setLoadingAll(false));
  }, [allStays, loadingAll]);

  return (
    <section
      id="stay-compare-section"
      aria-labelledby="stay-compare-heading"
      className="scroll-mt-28 border-t border-[#E6DCCB] pt-8 space-y-5"
    >
      <div className="space-y-1.5 max-w-2xl">
        <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.16em] text-[#5E6D3B]">
          <Columns3 className="w-4 h-4 text-[#5E6D3B]" />
          <span>{copy.embedKicker}</span>
        </div>
        <h2
          id="stay-compare-heading"
          className="font-serif text-2xl sm:text-3xl font-bold text-[#1F241D] tracking-tight"
        >
          {copy.embedHeading}
        </h2>
        <p className="text-xs sm:text-sm text-[#615B52] leading-relaxed">
          {copy.embedSubtitle}
        </p>
      </div>

      <StayCompareBoard
        lang={lang}
        stays={stays}
        onChangeStays={setStays}
        activeCriteriaIds={activeCriteriaIds}
        onChangeCriteriaIds={setActiveCriteriaIds}
        defaultCityKey={cityKey}
        cityStays={cityStays}
        allStays={allStays}
        loadingAll={loadingAll}
        onRequestAllStays={handleRequestAllStays}
        lockedFirstSlot
        placement="compare_embed"
        showOpenHubLink
      />
    </section>
  );
};
