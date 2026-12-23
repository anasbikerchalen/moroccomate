import { useState, useMemo, useRef, useEffect } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import {
  Dices,
  Lock,
  Unlock,
  ArrowRight,
  MapPin,
  UtensilsCrossed,
  BedDouble,
  Compass,
  ShoppingBag,
  Tag,
} from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { cities } from '../../data/cities';
import { CITY_SEARCH_INTENTS, getSearchIntent } from '../../data/seo/searchIntents';
import { scoreListingForIntent } from '../../data/seo/intentGuideHelpers';
import { loadCityListings } from '../../listings/asyncLoader';
import { getEatPriceMetrics } from '../../utils/eatPrice';
import { slugify } from '../../utils/slugify';
import { useLangPath } from '../../utils/localeRouting';
import { LocalizedLink } from '../ui/LocalizedLink';
import { trackEvent } from '../../utils/analytics';
import camelHoursCostImg from '../../assets/images/camel_guide_hours_cost.png';

type SpinCategory = 'food' | 'sleep' | 'things-to-do' | 'shopping';

interface SpinCityOption {
  id: string;
  slug: string;
  name: string;
}

interface SpinVibeOption {
  slug: string;
  label: string;
  isIntentRoute: boolean;
  matchTags: string[];
}

interface MatchedPick {
  id: string;
  name: string;
  subtitle: string;
  priceLabel: string | null;
  url: string | null;
}

interface SpinResult {
  spinNumber: number;
  city: SpinCityOption;
  category: SpinCategory;
  vibe: SpinVibeOption;
  finderUrl: string;
  quizUrl: string;
}

interface SpinMyMoroccoStripProps {
  selectedCityId?: string;
  onLaunchFinder: (cityId: string, categoryId: SpinCategory, startMode?: 'browse' | 'quiz') => void;
}

const SPIN_CITY_IDS = [
  'marrakech',
  'fes',
  'essaouira',
  'agadir',
  'casablanca',
  'tanger',
  'chefchaouen',
  'taghazout',
  'merzouga',
  'dakhla',
] as const;

const SPIN_CATEGORIES: SpinCategory[] = ['food', 'sleep', 'things-to-do', 'shopping'];

const FALLBACK_VIBE_SLUGS = ['top-picks', 'hidden-gems', 'first-time', 'local-favorites'] as const;

const CATEGORY_ICON: Record<SpinCategory, typeof UtensilsCrossed> = {
  food: UtensilsCrossed,
  sleep: BedDouble,
  'things-to-do': Compass,
  shopping: ShoppingBag,
};

function toSlug(cityId: string): string {
  const lower = cityId.toLowerCase();
  return lower === 'tanger' ? 'tangier' : lower;
}

function pickDifferent<T>(items: T[], current: T, getKey: (item: T) => string): T {
  if (items.length <= 1) return items[0];
  const curKey = getKey(current);
  const candidates = items.filter((item) => getKey(item) !== curKey);
  const pool = candidates.length > 0 ? candidates : items;
  return pool[Math.floor(Math.random() * pool.length)];
}

function pickNext<T>(items: T[], current: T, getKey: (item: T) => string): T {
  if (items.length <= 1) return items[0];
  const idx = items.findIndex((item) => getKey(item) === getKey(current));
  return items[(idx + 1) % items.length];
}

export function SpinMyMoroccoStrip({ selectedCityId, onLaunchFinder }: SpinMyMoroccoStripProps) {
  const { t } = useTranslation();
  const { lang, lp } = useLangPath();
  const prefersReducedMotion = useReducedMotion();

  const cityOptions = useMemo<SpinCityOption[]>(() => {
    const cityMap = new Map<string, any>();
    for (const c of cities as any[]) {
      cityMap.set(c.id.toLowerCase(), c);
    }
    return SPIN_CITY_IDS.map((id) => {
      const found = cityMap.get(id);
      return {
        id,
        slug: toSlug(id),
        name: found?.name || (id === 'tanger' ? 'Tangier' : id.charAt(0).toUpperCase() + id.slice(1)),
      };
    });
  }, []);

  const getVibesFor = (citySlug: string, category: SpinCategory): SpinVibeOption[] => {
    const intentSlugs = CITY_SEARCH_INTENTS[citySlug]?.[category];
    if (Array.isArray(intentSlugs) && intentSlugs.length > 0) {
      const mapped = intentSlugs
        .map((slug) => {
          const intent = getSearchIntent(category, slug, lang);
          if (!intent) return null;
          return {
            slug: intent.slug,
            label: intent.label,
            isIntentRoute: true,
            matchTags: intent.matchTags || [],
          };
        })
        .filter((v): v is SpinVibeOption => v !== null);
      if (mapped.length > 0) return mapped;
    }
    return FALLBACK_VIBE_SLUGS.map((slug) => ({
      slug,
      label: t(`home.spinner.vibeFallback.${slug}`),
      isIntentRoute: false,
      matchTags: [],
    }));
  };

  const initialCity = useMemo(() => {
    if (selectedCityId) {
      const match = cityOptions.find((c) => c.id === selectedCityId.toLowerCase());
      if (match) return match;
    }
    return cityOptions[0];
  }, [cityOptions, selectedCityId]);

  const [city, setCity] = useState<SpinCityOption>(initialCity);
  const [category, setCategory] = useState<SpinCategory>('food');
  const [vibeSlug, setVibeSlug] = useState<string>(() => {
    const initialVibes = getVibesFor(initialCity.slug, 'food');
    return initialVibes[0]?.slug || 'top-picks';
  });

  const [lockedCity, setLockedCity] = useState(false);
  const [lockedCategory, setLockedCategory] = useState(false);
  const [lockedVibe, setLockedVibe] = useState(false);

  const [isSpinning, setIsSpinning] = useState(false);
  const [spinCount, setSpinCount] = useState(0);
  const [result, setResult] = useState<SpinResult | null>(null);
  const [picks, setPicks] = useState<MatchedPick[]>([]);
  const [isLoadingPicks, setIsLoadingPicks] = useState(false);
  const [rollTick, setRollTick] = useState(0);

  const spinTimerRef = useRef<number | null>(null);
  const fetchSeqRef = useRef(0);

  // Sync unlocked City reel if the user picks a featured city in the hero bar
  useEffect(() => {
    if (!selectedCityId || lockedCity) return;
    const match = cityOptions.find((c) => c.id === selectedCityId.toLowerCase());
    if (match && match.id !== city.id) {
      setCity(match);
      const nextVibes = getVibesFor(match.slug, category);
      if (!nextVibes.some((v) => v.slug === vibeSlug)) {
        setVibeSlug(nextVibes[0].slug);
      }
    }
  }, [selectedCityId, lockedCity, cityOptions, city.id, category, vibeSlug]);

  useEffect(() => {
    return () => {
      if (spinTimerRef.current !== null) {
        window.clearTimeout(spinTimerRef.current);
      }
    };
  }, []);

  const currentVibes = useMemo(
    () => getVibesFor(city.slug, category),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [city.slug, category, lang, t]
  );

  const activeVibe = useMemo<SpinVibeOption>(() => {
    return currentVibes.find((v) => v.slug === vibeSlug) || currentVibes[0];
  }, [currentVibes, vibeSlug]);

  const formatPickPrice = (item: any, cat: SpinCategory): string | null => {
    if (cat === 'food') {
      const metrics = getEatPriceMetrics(item);
      if (metrics.minPersonMad > 0 && metrics.maxPersonMad > 0) {
        return `${metrics.minPersonMad}–${metrics.maxPersonMad} ${t('home.spinner.perPerson')}`;
      }
      return null;
    }
    if (cat === 'sleep') {
      const nightly = Number(item?.pricePerNight ?? 0);
      if (Number.isFinite(nightly) && nightly > 0) {
        return `${Math.round(nightly).toLocaleString()} ${t('home.spinner.perNight')}`;
      }
      return null;
    }
    if (cat === 'things-to-do') {
      const pricing = item?.pricing;
      if (pricing?.is_free) return t('home.spinner.freeEntry');
      const adult = Number(pricing?.adult_price ?? pricing?.min_price ?? 0);
      if (Number.isFinite(adult) && adult > 0) {
        return `${Math.round(adult).toLocaleString()} ${t('home.spinner.madSuffix')}`;
      }
      return null;
    }
    // Shopping intentionally omits nightly/per-person suffixes
    return null;
  };

  const resolvePickUrl = (item: any, citySlug: string, cat: SpinCategory): string | null => {
    const rawSlug = String(item?.slug || '').trim();
    const slug = rawSlug || slugify(String(item?.name || item?.title || ''));
    if (!slug) return null;
    if (cat === 'things-to-do') {
      const itemCity = String(item?.city || citySlug).toLowerCase();
      return `/things/${toSlug(itemCity)}/${slug}`;
    }
    return `/place/${toSlug(citySlug)}/${cat}/${slug}`;
  };

  const loadMatchedPicks = async (targetCity: SpinCityOption, targetCat: SpinCategory, targetVibe: SpinVibeOption) => {
    const seq = ++fetchSeqRef.current;
    setIsLoadingPicks(true);
    try {
      const listings = await loadCityListings(targetCity.slug, targetCat);
      if (fetchSeqRef.current !== seq) return;

      const valid = (Array.isArray(listings) ? listings : []).filter((item) => {
        const title = String(item?.name || item?.title || '').trim();
        return title.length > 0;
      });

      const ranked = targetVibe.isIntentRoute
        ? [...valid].sort(
            (a, b) =>
              scoreListingForIntent(b, targetVibe.slug, targetVibe.matchTags) -
              scoreListingForIntent(a, targetVibe.slug, targetVibe.matchTags)
          )
        : [...valid].sort(() => Math.random() - 0.5);

      const topThree = ranked.slice(0, 3).map((item, idx) => {
        const name = String(item?.name || item?.title || '').trim();
        const neighborhood = String(item?.neighborhood || item?.location?.neighborhood || '').trim();
        const kind = String(item?.activity_type || item?.type || '').trim();
        const subtitle = neighborhood || kind || targetCity.name;
        return {
          id: String(item?.id || `${targetCity.slug}-${targetCat}-${idx}`),
          name,
          subtitle,
          priceLabel: formatPickPrice(item, targetCat),
          url: resolvePickUrl(item, targetCity.slug, targetCat),
        };
      });

      setPicks(topThree);
    } catch {
      if (fetchSeqRef.current === seq) {
        setPicks([]);
      }
    } finally {
      if (fetchSeqRef.current === seq) {
        setIsLoadingPicks(false);
      }
    }
  };

  const applySpinOutcome = (
    nextCity: SpinCityOption,
    nextCategory: SpinCategory,
    nextVibe: SpinVibeOption,
    nextCount: number
  ) => {
    const finderUrl = nextVibe.isIntentRoute
      ? `/finder/${nextCity.slug}/${nextCategory}/${nextVibe.slug}`
      : `/finder/${nextCity.slug}/${nextCategory}`;
    const quizUrl = `/finder/${nextCity.slug}/${nextCategory}?start=quiz`;

    setCity(nextCity);
    setCategory(nextCategory);
    setVibeSlug(nextVibe.slug);
    setSpinCount(nextCount);
    setResult({
      spinNumber: nextCount,
      city: nextCity,
      category: nextCategory,
      vibe: nextVibe,
      finderUrl,
      quizUrl,
    });
    setRollTick((n) => n + 1);

    trackEvent('category_select', {
      source: 'spin_my_morocco',
      city_id: nextCity.slug,
      category_id: nextCategory,
      vibe_slug: nextVibe.slug,
      spin_number: nextCount,
    });

    void loadMatchedPicks(nextCity, nextCategory, nextVibe);
  };

  const handleSpin = () => {
    if (isSpinning) return;

    const nextCity = lockedCity ? city : pickDifferent(cityOptions, city, (c) => c.id);
    const nextCategory = lockedCategory
      ? category
      : pickDifferent(SPIN_CATEGORIES, category, (c) => c);

    const candidateVibes = getVibesFor(nextCity.slug, nextCategory);
    let nextVibe: SpinVibeOption;
    if (lockedVibe && candidateVibes.some((v) => v.slug === activeVibe.slug)) {
      nextVibe = candidateVibes.find((v) => v.slug === activeVibe.slug) || candidateVibes[0];
    } else {
      nextVibe = pickDifferent(candidateVibes, activeVibe, (v) => v.slug);
    }

    const nextCount = spinCount + 1;

    if (prefersReducedMotion) {
      applySpinOutcome(nextCity, nextCategory, nextVibe, nextCount);
      return;
    }

    setIsSpinning(true);
    setRollTick((n) => n + 1);

    let step = 0;
    const tickRoll = () => {
      step += 1;
      if (step < 3) {
        if (!lockedCity) setCity(pickDifferent(cityOptions, city, (c) => c.id));
        if (!lockedCategory) setCategory(pickDifferent(SPIN_CATEGORIES, category, (c) => c));
        setRollTick((n) => n + 1);
        spinTimerRef.current = window.setTimeout(tickRoll, 110);
      } else {
        setIsSpinning(false);
        applySpinOutcome(nextCity, nextCategory, nextVibe, nextCount);
      }
    };
    spinTimerRef.current = window.setTimeout(tickRoll, 110);
  };

  const handleCycleCity = () => {
    if (isSpinning || lockedCity) return;
    const next = pickNext(cityOptions, city, (c) => c.id);
    setCity(next);
    const nextVibes = getVibesFor(next.slug, category);
    if (!nextVibes.some((v) => v.slug === vibeSlug)) {
      setVibeSlug(nextVibes[0].slug);
    }
    setRollTick((n) => n + 1);
  };

  const handleCycleCategory = () => {
    if (isSpinning || lockedCategory) return;
    const next = pickNext(SPIN_CATEGORIES, category, (c) => c);
    setCategory(next);
    const nextVibes = getVibesFor(city.slug, next);
    if (!nextVibes.some((v) => v.slug === vibeSlug)) {
      setVibeSlug(nextVibes[0].slug);
    }
    setRollTick((n) => n + 1);
  };

  const handleCycleVibe = () => {
    if (isSpinning || lockedVibe) return;
    const next = pickNext(currentVibes, activeVibe, (v) => v.slug);
    setVibeSlug(next.slug);
    setRollTick((n) => n + 1);
  };

  const ActiveCatIcon = CATEGORY_ICON[category];
  const ResultCatIcon = result ? CATEGORY_ICON[result.category] : ActiveCatIcon;

  return (
    <section
      aria-labelledby="spin-morocco-heading"
      data-testid="spin-my-morocco-strip"
      className="pt-2 pb-8"
    >
      <div className="mm-tactile-card p-4 sm:p-5 md:p-6">
        {/* Compact Header Row */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
          <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5">
            <h2
              id="spin-morocco-heading"
              className="font-display text-lg sm:text-xl font-semibold text-[#1F241D]"
            >
              {t('home.spinner.kicker')}
            </h2>
            <span className="font-sans text-xs sm:text-[13px] text-[#615B52]">
              {t('home.spinner.subtitle')}
            </span>
          </div>
          {spinCount > 0 && (
            <span className="font-sans text-xs font-semibold text-[#B77431] tabular-nums whitespace-nowrap shrink-0">
              {t('home.spinner.spinCount', { count: spinCount })}
            </span>
          )}
        </div>

        {/* Horizontal 3-Slot Reel Bar + Olive CTA */}
        <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-[1fr_1fr_1.2fr_auto] gap-2.5 sm:gap-3 items-stretch">
          {/* Reel 1: City */}
          <div
            className={`relative rounded-2xl border px-3.5 py-2.5 flex flex-col justify-between transition-colors ${
              lockedCity
                ? 'bg-[#EEF2E6] border-[#5E6D3B]/55'
                : 'bg-[#FAF7F2] border-[#E6DCCB] hover:border-[#C9A84C]'
            }`}
          >
            <div className="flex items-center justify-between gap-2">
              <span className="font-sans text-[10px] font-bold uppercase tracking-[0.16em] text-[#615B52]">
                {t('home.spinner.slotCity')}
              </span>
              <button
                type="button"
                onClick={() => setLockedCity((v) => !v)}
                aria-pressed={lockedCity}
                aria-label={
                  lockedCity
                    ? t('home.spinner.unlockSlot', { slot: t('home.spinner.slotCity') })
                    : t('home.spinner.lockSlot', { slot: t('home.spinner.slotCity') })
                }
                className={`w-7 h-7 rounded-xl inline-flex items-center justify-center transition-colors cursor-pointer shrink-0 ${
                  lockedCity
                    ? 'bg-[#5E6D3B] text-white'
                    : 'text-[#615B52] hover:bg-[#EFE7DA] hover:text-[#1F241D]'
                }`}
              >
                {lockedCity ? <Lock className="w-3.5 h-3.5" /> : <Unlock className="w-3.5 h-3.5" />}
              </button>
            </div>
            <button
              type="button"
              onClick={handleCycleCity}
              disabled={lockedCity}
              className={`mt-1 flex items-center gap-2 text-start overflow-hidden min-h-[28px] ${
                lockedCity ? 'cursor-default' : 'cursor-pointer'
              }`}
            >
              <MapPin className="w-4 h-4 text-[#5E6D3B] shrink-0" aria-hidden="true" />
              <div className="relative flex-1 min-w-0 overflow-hidden h-[24px]">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span
                    key={`city-${city.id}-${lockedCity ? 'locked' : rollTick}`}
                    initial={prefersReducedMotion || lockedCity ? false : { opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={prefersReducedMotion || lockedCity ? { opacity: 0 } : { opacity: 0, y: -12 }}
                    transition={{ duration: isSpinning ? 0.08 : 0.2, ease: [0.16, 1, 0.3, 1] }}
                    className="block font-display text-[17px] font-semibold leading-[24px] text-[#1F241D] truncate"
                  >
                    {city.name}
                  </motion.span>
                </AnimatePresence>
              </div>
            </button>
          </div>

          {/* Reel 2: Category */}
          <div
            className={`relative rounded-2xl border px-3.5 py-2.5 flex flex-col justify-between transition-colors ${
              lockedCategory
                ? 'bg-[#EEF2E6] border-[#5E6D3B]/55'
                : 'bg-[#FAF7F2] border-[#E6DCCB] hover:border-[#C9A84C]'
            }`}
          >
            <div className="flex items-center justify-between gap-2">
              <span className="font-sans text-[10px] font-bold uppercase tracking-[0.16em] text-[#615B52]">
                {t('home.spinner.slotCategory')}
              </span>
              <button
                type="button"
                onClick={() => setLockedCategory((v) => !v)}
                aria-pressed={lockedCategory}
                aria-label={
                  lockedCategory
                    ? t('home.spinner.unlockSlot', { slot: t('home.spinner.slotCategory') })
                    : t('home.spinner.lockSlot', { slot: t('home.spinner.slotCategory') })
                }
                className={`w-7 h-7 rounded-xl inline-flex items-center justify-center transition-colors cursor-pointer shrink-0 ${
                  lockedCategory
                    ? 'bg-[#5E6D3B] text-white'
                    : 'text-[#615B52] hover:bg-[#EFE7DA] hover:text-[#1F241D]'
                }`}
              >
                {lockedCategory ? <Lock className="w-3.5 h-3.5" /> : <Unlock className="w-3.5 h-3.5" />}
              </button>
            </div>
            <button
              type="button"
              onClick={handleCycleCategory}
              disabled={lockedCategory}
              className={`mt-1 flex items-center gap-2 text-start overflow-hidden min-h-[28px] ${
                lockedCategory ? 'cursor-default' : 'cursor-pointer'
              }`}
            >
              <ActiveCatIcon className="w-4 h-4 text-[#B77431] shrink-0" aria-hidden="true" />
              <div className="relative flex-1 min-w-0 overflow-hidden h-[24px]">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span
                    key={`cat-${category}-${lockedCategory ? 'locked' : rollTick}`}
                    initial={prefersReducedMotion || lockedCategory ? false : { opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={prefersReducedMotion || lockedCategory ? { opacity: 0 } : { opacity: 0, y: -12 }}
                    transition={{ duration: isSpinning ? 0.08 : 0.2, ease: [0.16, 1, 0.3, 1] }}
                    className="block font-display text-[17px] font-semibold leading-[24px] text-[#1F241D] truncate"
                  >
                    {t(`home.categories.${category}.title`)}
                  </motion.span>
                </AnimatePresence>
              </div>
            </button>
          </div>

          {/* Reel 3: Vibe */}
          <div
            className={`relative rounded-2xl border px-3.5 py-2.5 flex flex-col justify-between transition-colors ${
              lockedVibe
                ? 'bg-[#EEF2E6] border-[#5E6D3B]/55'
                : 'bg-[#FAF7F2] border-[#E6DCCB] hover:border-[#C9A84C]'
            }`}
          >
            <div className="flex items-center justify-between gap-2">
              <span className="font-sans text-[10px] font-bold uppercase tracking-[0.16em] text-[#615B52]">
                {t('home.spinner.slotVibe')}
              </span>
              <button
                type="button"
                onClick={() => setLockedVibe((v) => !v)}
                aria-pressed={lockedVibe}
                aria-label={
                  lockedVibe
                    ? t('home.spinner.unlockSlot', { slot: t('home.spinner.slotVibe') })
                    : t('home.spinner.lockSlot', { slot: t('home.spinner.slotVibe') })
                }
                className={`w-7 h-7 rounded-xl inline-flex items-center justify-center transition-colors cursor-pointer shrink-0 ${
                  lockedVibe
                    ? 'bg-[#5E6D3B] text-white'
                    : 'text-[#615B52] hover:bg-[#EFE7DA] hover:text-[#1F241D]'
                }`}
              >
                {lockedVibe ? <Lock className="w-3.5 h-3.5" /> : <Unlock className="w-3.5 h-3.5" />}
              </button>
            </div>
            <button
              type="button"
              onClick={handleCycleVibe}
              disabled={lockedVibe}
              className={`mt-1 flex items-center gap-2 text-start overflow-hidden min-h-[28px] ${
                lockedVibe ? 'cursor-default' : 'cursor-pointer'
              }`}
            >
              <Tag className="w-4 h-4 text-[#C9A84C] shrink-0" aria-hidden="true" />
              <div className="relative flex-1 min-w-0 overflow-hidden h-[24px]">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span
                    key={`vibe-${activeVibe.slug}-${lockedVibe ? 'locked' : rollTick}`}
                    initial={prefersReducedMotion || lockedVibe ? false : { opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={prefersReducedMotion || lockedVibe ? { opacity: 0 } : { opacity: 0, y: -12 }}
                    transition={{ duration: isSpinning ? 0.08 : 0.2, ease: [0.16, 1, 0.3, 1] }}
                    className="block font-display text-[17px] font-semibold leading-[24px] text-[#1F241D] truncate"
                  >
                    {activeVibe.label}
                  </motion.span>
                </AnimatePresence>
              </div>
            </button>
          </div>

          {/* Primary Spin CTA */}
          <button
            type="button"
            onClick={handleSpin}
            disabled={isSpinning}
            data-testid="spin-my-morocco-btn"
            className="mm-btn-olive sm:col-span-3 lg:col-span-1 rounded-2xl px-6 py-3.5 font-sans text-sm font-semibold inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-90 min-h-[48px]"
          >
            <Dices
              className={`w-4 h-4 shrink-0 ${
                isSpinning && !prefersReducedMotion ? 'animate-spin' : ''
              }`}
              aria-hidden="true"
            />
            <span>
              {isSpinning
                ? t('home.spinner.spinning')
                : spinCount > 0
                  ? t('home.spinner.spinAgain')
                  : t('home.spinner.spinCta')}
            </span>
          </button>
        </div>

        {/* Quiet Idle Tip OR Printed Notched Recommendation Pass */}
        <AnimatePresence mode="wait" initial={false}>
          {!result ? (
            <motion.p
              key="idle-hint"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="mt-3 font-sans text-xs text-[#615B52] text-center sm:text-start"
            >
              {t('home.spinner.hintIdle')}
            </motion.p>
          ) : (
            <motion.div
              key={`pass-${result.spinNumber}`}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 12, scale: 0.985 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
              transition={{ type: 'spring', stiffness: 380, damping: 28 }}
              data-testid="spin-printed-pass"
              className="mt-4 relative mm-pass-card overflow-visible bg-[#FAF4E9]/70 border-[#E3D5BE]"
            >
              {/* Main Ticket Body */}
              <div className="p-4 sm:p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4 relative">
                <div className="min-w-0 flex-1 sm:pe-20 lg:pe-4">
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 font-sans text-[11px] text-[#615B52]">
                    <span className="font-bold uppercase tracking-[0.14em] text-[#B77431]">
                      {t('home.spinner.passKicker')}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="font-semibold text-[#1F241D]">{result.city.name}</span>
                    <span aria-hidden="true">·</span>
                    <span>{t(`home.categories.${result.category}.title`)}</span>
                  </div>

                  <h3 className="mt-1 font-display text-xl sm:text-[22px] font-semibold leading-snug text-[#1F241D] flex items-center gap-2">
                    <ResultCatIcon className="w-5 h-5 text-[#5E6D3B] shrink-0" aria-hidden="true" />
                    <span className="truncate">
                      {result.vibe.label} · {result.city.name}
                    </span>
                  </h3>

                  {/* Real Matched Local Picks */}
                  <div className="mt-2.5 flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-x-4 gap-y-1.5 text-xs font-sans">
                    {isLoadingPicks ? (
                      <span className="text-[#615B52]">{t('home.spinner.loadingSpots')}</span>
                    ) : picks.length > 0 ? (
                      <>
                        <span className="text-[#615B52] font-medium shrink-0">
                          {t('home.spinner.realPicksLabel')}
                        </span>
                        {picks.map((pick) =>
                          pick.url ? (
                            <LocalizedLink
                              key={pick.id}
                              to={pick.url}
                              className="group/pick inline-flex items-baseline gap-1.5 text-[#1F241D] hover:text-[#5E6D3B] transition-colors min-w-0"
                            >
                              <span className="font-semibold underline decoration-[#C9A84C]/60 underline-offset-2 group-hover/pick:decoration-[#5E6D3B] truncate max-w-[200px]">
                                {pick.name}
                              </span>
                              {pick.priceLabel && (
                                <span className="text-[#615B52] tabular-nums whitespace-nowrap">
                                  ({pick.priceLabel})
                                </span>
                              )}
                            </LocalizedLink>
                          ) : (
                            <span key={pick.id} className="inline-flex items-baseline gap-1.5 text-[#1F241D] min-w-0">
                              <span className="font-semibold truncate max-w-[200px]">{pick.name}</span>
                              {pick.priceLabel && (
                                <span className="text-[#615B52] tabular-nums whitespace-nowrap">
                                  ({pick.priceLabel})
                                </span>
                              )}
                            </span>
                          )
                        )}
                      </>
                    ) : null}
                  </div>
                </div>

                {/* Tiny Winking 3D Camel Stamp */}
                <img
                  src={camelHoursCostImg}
                  alt=""
                  aria-hidden="true"
                  referrerPolicy="no-referrer"
                  className="hidden sm:block lg:hidden pointer-events-none select-none absolute -top-5 end-3 w-[68px] h-auto object-contain drop-shadow-[0_6px_12px_rgba(68,52,34,0.18)] rtl:-scale-x-100"
                />

                {/* Right-side Ticket Action Stub (Desktop) */}
                <div className="flex flex-wrap sm:flex-nowrap items-center gap-2.5 shrink-0">
                  <a
                    href={lp(result.finderUrl)}
                    onClick={(e) => {
                      if (!result.vibe.isIntentRoute) {
                        e.preventDefault();
                        onLaunchFinder(result.city.id, result.category, 'browse');
                      }
                    }}
                    className="mm-btn-olive inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-2xl font-sans text-xs font-semibold whitespace-nowrap shrink-0 min-h-[40px]"
                  >
                    <span>{t('home.spinner.passCta')}</span>
                    <ArrowRight className="w-3.5 h-3.5 rtl:rotate-180" aria-hidden="true" />
                  </a>
                  <a
                    href={lp(result.quizUrl)}
                    onClick={(e) => {
                      e.preventDefault();
                      onLaunchFinder(result.city.id, result.category, 'quiz');
                    }}
                    className="mm-btn-sand inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-2xl font-sans text-xs font-semibold whitespace-nowrap shrink-0 min-h-[40px]"
                  >
                    <span>{t('home.spinner.passQuizCta')}</span>
                  </a>
                </div>
              </div>

              {/* Dashed Notched Tear Line */}
              <div
                aria-hidden="true"
                className="relative h-0 border-t border-dashed border-[#D9C7AB] mx-4"
              >
                <span className="absolute -left-6 -top-2 w-4 h-4 rounded-full bg-[#FFFDF9] border-r border-[#E3D5BE]" />
                <span className="absolute -right-6 -top-2 w-4 h-4 rounded-full bg-[#FFFDF9] border-l border-[#E3D5BE]" />
              </div>

              {/* Tiny Bottom Pass Footer */}
              <div className="px-4 sm:px-5 py-2 flex items-center justify-between text-[11px] font-sans text-[#615B52]">
                <span className="truncate">
                  {result.city.name} · {t(`home.categories.${result.category}.title`)} · {result.vibe.label}
                </span>
                <span className="tabular-nums font-semibold text-[#5E6D3B] whitespace-nowrap shrink-0 ms-3">
                  {t('home.spinner.spinCount', { count: result.spinNumber })}
                </span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}

export default SpinMyMoroccoStrip;
