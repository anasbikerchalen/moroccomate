import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import * as Accordion from '@radix-ui/react-accordion';
import { Link2, RotateCcw, Check, ChevronDown, ArrowRight, Sparkles } from 'lucide-react';
import { SEO } from '../components/ui/SEO';
import { LocalizedLink } from '../components/ui/LocalizedLink';
import { LanguageSwitcher } from '../components/ui/LanguageSwitcher';
import { SiteFooter } from '../components/layout/SiteFooter';
import { StayCompareBoard } from '../components/compare/StayCompareBoard';
import { useLangPath } from '../utils/localeRouting';
import { loadAllSleepListings, loadCityListings } from '../listings/asyncLoader';
import {
  CURATED_STARTER_PAIRS,
  DEFAULT_CRITERIA_IDS,
  MAX_COMPARE_STAYS,
  parseCompareParams,
  serializeCompareParams,
  type StayStarterPair,
} from '../data/stayCompare/stayCompareCatalog';
import { STAY_COMPARE_I18N } from '../data/stayCompare/stayCompareI18n';
import { BASE_URL } from '../data/seo/seoEngine';
import logoImg from '../assets/images/logo.png';

export default function CompareStaysPage() {
  const { lang } = useLangPath();
  const copy = STAY_COMPARE_I18N[lang];
  const [searchParams, setSearchParams] = useSearchParams();

  const initialParsed = useMemo(() => parseCompareParams(searchParams.toString()), []);

  const [stays, setStays] = useState<Array<any | null>>([null, null]);
  const [activeCriteriaIds, setActiveCriteriaIds] = useState<string[]>(
    initialParsed.criteriaIds.length > 0 ? initialParsed.criteriaIds : [...DEFAULT_CRITERIA_IDS]
  );
  const [defaultCityKey, setDefaultCityKey] = useState<string>('agadir');
  const [cityStays, setCityStays] = useState<any[]>([]);
  const [allStays, setAllStays] = useState<any[] | null>(null);
  const [loadingAll, setLoadingAll] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);
  const [openFaqValues, setOpenFaqValues] = useState<string[]>(['faq-0']);
  const [hydratedParams, setHydratedParams] = useState(initialParsed.stayIds.length === 0);

  const ensureAllStays = useCallback((): Promise<any[]> => {
    if (allStays) return Promise.resolve(allStays);
    setLoadingAll(true);
    return loadAllSleepListings()
      .then((list) => {
        setAllStays(list);
        return list;
      })
      .catch(() => {
        setAllStays([]);
        return [];
      })
      .finally(() => setLoadingAll(false));
  }, [allStays]);

  // Preload starter default city (Agadir) for instant same-city browsing
  useEffect(() => {
    let cancelled = false;
    loadCityListings(defaultCityKey, 'sleep')
      .then((list) => {
        if (!cancelled) setCityStays(list);
      })
      .catch(() => {
        if (!cancelled) setCityStays([]);
      });
    return () => {
      cancelled = true;
    };
  }, [defaultCityKey]);

  // Hydrate shared ?stays=id1,id2,id3 links once
  useEffect(() => {
    if (hydratedParams) return;
    let cancelled = false;
    ensureAllStays().then((list) => {
      if (cancelled) return;
      const byId = new Map<string, any>();
      for (const s of list) {
        if (s?.id) byId.set(String(s.id), s);
      }
      const matched = initialParsed.stayIds
        .map((id) => byId.get(id) || null)
        .filter(Boolean)
        .slice(0, MAX_COMPARE_STAYS);
      if (matched.length > 0) {
        const padded: Array<any | null> = [...matched];
        while (padded.length < 2) padded.push(null);
        setStays(padded);
        const firstCity = String(matched[0]?.city || '').toLowerCase();
        if (firstCity) setDefaultCityKey(firstCity);
      }
      setHydratedParams(true);
    });
    return () => {
      cancelled = true;
    };
  }, [hydratedParams, ensureAllStays, initialParsed.stayIds]);

  // Sync URL query params cleanly (canonical ALWAYS strips query params!)
  useEffect(() => {
    if (!hydratedParams) return;
    const qs = serializeCompareParams(
      stays.map((s) => s?.id),
      activeCriteriaIds
    );
    const next = new URLSearchParams(qs);
    if (next.toString() !== searchParams.toString()) {
      setSearchParams(next, { replace: true });
    }
  }, [stays, activeCriteriaIds, hydratedParams, searchParams, setSearchParams]);

  const handleLoadStarter = async (starter: StayStarterPair) => {
    setDefaultCityKey(starter.cityKey);
    const list = await loadCityListings(starter.cityKey, 'sleep').catch(() => []);
    setCityStays(list);
    const byId = new Map<string, any>();
    for (const s of list) {
      if (s?.id) byId.set(String(s.id), s);
    }
    const pair = starter.stayIds.map((id) => byId.get(id) || null);
    if (pair.some(Boolean)) {
      setStays(pair);
      document.getElementById('compare-workspace')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      return;
    }
    const fullList = await ensureAllStays();
    const fullMap = new Map(fullList.map((s) => [String(s.id), s]));
    setStays(starter.stayIds.map((id) => fullMap.get(id) || null));
  };

  const handleReset = () => {
    setStays([null, null]);
    setActiveCriteriaIds([...DEFAULT_CRITERIA_IDS]);
  };

  const handleCopyShareLink = async () => {
    if (typeof window === 'undefined') return;
    const url = window.location.href;
    try {
      await navigator.clipboard.writeText(url);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = url;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
    }
    setCopiedLink(true);
    window.setTimeout(() => setCopiedLink(false), 2000);
  };

  const hasAnyStay = stays.some(Boolean);

  const schemaData = useMemo(
    () => ({
      '@context': 'https://schema.org',
      '@type': 'WebApplication',
      name: copy.heroH1,
      description: copy.seoDescription,
      applicationCategory: 'TravelApplication',
      operatingSystem: 'Web',
      url: `${BASE_URL}/compare-stays`,
      offers: {
        '@type': 'Offer',
        price: '0',
        priceCurrency: 'MAD',
      },
    }),
    [copy.heroH1, copy.seoDescription]
  );

  return (
    <div className="min-h-screen bg-[#F5EFE6] text-[#1F241D] font-sans">
      <SEO
        title={copy.seoTitle}
        description={copy.seoDescription}
        canonical={`${BASE_URL}/compare-stays`}
        breadcrumbs={[
          { name: 'Home', item: '/' },
          { name: copy.navLabel, item: '/compare-stays' },
        ]}
        schemaType="WebApplication"
        schemaData={schemaData}
        faq={copy.faqs}
      />

      {/* Sticky olive/sand header */}
      <header className="sticky top-0 z-40 border-b border-[#E6DCCB] bg-[#FFFDF9]/95 backdrop-blur-md">
        <div className="mx-auto flex h-14 max-w-[1200px] items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2.5 min-w-0">
            <LocalizedLink to="/" className="flex items-center gap-2 whitespace-nowrap shrink-0">
              <img src={logoImg} alt="Moroccan Mate logo" className="h-7 w-7 object-contain" />
              <span className="font-display text-base sm:text-lg font-bold text-[#1F241D]">
                Moroccan Mate
              </span>
            </LocalizedLink>
            <span className="hidden sm:inline text-[#D6CEBE]" aria-hidden="true">
              /
            </span>
            <span className="hidden sm:inline text-xs font-bold uppercase tracking-[0.12em] text-[#5E6D3B] whitespace-nowrap">
              {copy.navLabel}
            </span>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <LocalizedLink
              to="/finder/marrakech/sleep"
              className="hidden md:inline-flex min-h-[34px] items-center px-3 py-1 rounded-xl border border-[#E6DCCB] hover:border-[#5E6D3B] text-xs font-semibold text-[#1F241D] transition-colors whitespace-nowrap"
            >
              Marrakech
            </LocalizedLink>
            <LocalizedLink
              to="/finder/agadir/sleep"
              className="hidden md:inline-flex min-h-[34px] items-center px-3 py-1 rounded-xl border border-[#E6DCCB] hover:border-[#5E6D3B] text-xs font-semibold text-[#1F241D] transition-colors whitespace-nowrap"
            >
              Agadir
            </LocalizedLink>
            <LanguageSwitcher compact />
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-[1200px] px-4 py-8 sm:px-6 sm:py-10 lg:px-8 space-y-12">
        {/* Editorial Hero */}
        <section className="flex flex-col md:flex-row md:items-end justify-between gap-5 pb-6 border-b border-[#E0D4C1]">
          <div className="space-y-2.5 max-w-2xl">
            <p className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#5E6D3B]">
              {copy.heroKicker}
            </p>
            <h1
              className="font-display text-3xl sm:text-4xl lg:text-[42px] font-bold text-[#1F241D] tracking-tight leading-[1.12]"
              style={{ textWrap: 'balance' }}
            >
              {copy.heroH1}
            </h1>
            <p className="text-sm sm:text-base text-[#4A433A] leading-relaxed">
              {copy.heroSubtitle}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={handleCopyShareLink}
              className="inline-flex min-h-[42px] items-center gap-2 rounded-xl border-[1.5px] border-[#D9CCB7] bg-[#FFFDF9] hover:border-[#5E6D3B] px-4 py-2 text-xs sm:text-sm font-bold text-[#1F241D] transition-colors cursor-pointer whitespace-nowrap"
            >
              {copiedLink ? (
                <Check className="w-4 h-4 text-[#5E6D3B]" />
              ) : (
                <Link2 className="w-4 h-4 text-[#5E6D3B]" />
              )}
              <span>{copiedLink ? copy.linkCopied : copy.copyShareLink}</span>
            </button>

            {hasAnyStay && (
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex min-h-[42px] items-center gap-1.5 rounded-xl border border-[#D9CCB7] bg-transparent hover:bg-[#FFFDF9] px-3.5 py-2 text-xs sm:text-sm font-semibold text-[#615B52] hover:text-[#1F241D] transition-colors cursor-pointer whitespace-nowrap"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>{copy.resetAll}</span>
              </button>
            )}
          </div>
        </section>

        {/* Interactive Comparison Workspace */}
        <section id="compare-workspace" aria-label={copy.heroH1} className="space-y-6">
          <StayCompareBoard
            lang={lang}
            stays={stays}
            onChangeStays={setStays}
            activeCriteriaIds={activeCriteriaIds}
            onChangeCriteriaIds={setActiveCriteriaIds}
            defaultCityKey={defaultCityKey}
            cityStays={cityStays}
            allStays={allStays}
            loadingAll={loadingAll}
            onRequestAllStays={ensureAllStays}
            placement="compare_hub"
          />

          {/* Quick starter city comparisons */}
          <div className="rounded-2xl border border-[#E6DCCB] bg-[#FAF7F2] p-5 space-y-3">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h2 className="font-serif text-lg sm:text-xl font-bold text-[#1F241D] flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-[#5E6D3B]" />
                <span>{copy.startersHeading}</span>
              </h2>
              <p className="text-xs text-[#615B52]">{copy.startersSubtitle}</p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
              {CURATED_STARTER_PAIRS.map((starter) => (
                <button
                  key={starter.id}
                  type="button"
                  onClick={() => handleLoadStarter(starter)}
                  className="group flex items-center justify-between gap-2 rounded-xl border border-[#DFD2BC] bg-[#FFFDF9] hover:border-[#5E6D3B] px-4 py-3 text-start text-xs sm:text-sm font-bold text-[#1F241D] transition-colors cursor-pointer"
                >
                  <span className="truncate">{starter.label[lang]}</span>
                  <ArrowRight className="w-4 h-4 text-[#5E6D3B] shrink-0 transition-transform group-hover:translate-x-0.5 rtl:rotate-180" />
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Evergreen "How to Choose" Comparison Guide */}
        <section aria-labelledby="compare-guide-heading" className="space-y-5 pt-4 border-t border-[#E0D4C1]">
          <div className="space-y-1 max-w-2xl">
            <h2
              id="compare-guide-heading"
              className="font-display text-2xl sm:text-3xl font-bold text-[#1F241D]"
            >
              {copy.guideHeading}
            </h2>
            <p className="text-sm text-[#615B52]">{copy.guideSubtitle}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {copy.guideCards.map((card) => (
              <article
                key={card.title}
                className="rounded-2xl border-[1.5px] border-[#DFD2BC] bg-[#FFFDF9] p-6 shadow-[0_10px_24px_-14px_rgba(45,36,24,0.12)] space-y-2"
              >
                <p className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#5E6D3B]">
                  {card.kicker}
                </p>
                <h3 className="font-serif text-xl font-bold text-[#1F241D]">{card.title}</h3>
                <p className="text-sm text-[#4A433A] leading-relaxed">{card.body}</p>
              </article>
            ))}
          </div>
        </section>

        {/* DOM-mounted SEO FAQ Accordion */}
        <section aria-labelledby="compare-faq-heading" className="space-y-5 pt-4 border-t border-[#E0D4C1]">
          <div className="space-y-1">
            <h2
              id="compare-faq-heading"
              className="font-display text-2xl sm:text-3xl font-bold text-[#1F241D]"
            >
              {copy.faqHeading}
            </h2>
            <p className="text-sm text-[#615B52]">{copy.faqSubtitle}</p>
          </div>

          <Accordion.Root
            type="multiple"
            value={openFaqValues}
            onValueChange={setOpenFaqValues}
            className="rounded-2xl border-[1.5px] border-[#DFD2BC] bg-[#FFFDF9] px-5 sm:px-6 divide-y divide-[#EFE7DA] shadow-[0_10px_24px_-14px_rgba(45,36,24,0.10)]"
          >
            {copy.faqs.map((faq, idx) => (
              <Accordion.Item key={faq.question} value={`faq-${idx}`}>
                <Accordion.Header>
                  <Accordion.Trigger className="group flex w-full items-center justify-between gap-4 py-4 text-start cursor-pointer focus:outline-none">
                    <span className="font-serif text-sm sm:text-base font-bold text-[#1F241D] group-hover:text-[#5E6D3B] transition-colors">
                      {faq.question}
                    </span>
                    <ChevronDown className="w-4 h-4 text-[#615B52] shrink-0 transition-transform duration-200 group-data-[state=open]:rotate-180 group-data-[state=open]:text-[#5E6D3B]" />
                  </Accordion.Trigger>
                </Accordion.Header>
                <Accordion.Content
                  forceMount
                  className="overflow-hidden text-sm text-[#4A433A] leading-relaxed data-[state=closed]:hidden pb-4"
                >
                  {faq.answer}
                </Accordion.Content>
              </Accordion.Item>
            ))}
          </Accordion.Root>
        </section>

        <SiteFooter />
      </main>
    </div>
  );
}
