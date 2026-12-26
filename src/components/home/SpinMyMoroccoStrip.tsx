import { useState, useMemo, useRef, useEffect, useCallback } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { cities } from '../../data/cities';
import { CITY_SEARCH_INTENTS, getSearchIntent } from '../../data/seo/searchIntents';
import { scoreListingForIntent } from '../../data/seo/intentGuideHelpers';
import { loadCityListings } from '../../listings/asyncLoader';
import { getEatPriceMetrics } from '../../utils/eatPrice';
import { getStayPriceMad } from '../../engine/stayAdapter';
import { slugify } from '../../utils/slugify';
import { useLangPath } from '../../utils/localeRouting';
import { LocalizedLink } from '../ui/LocalizedLink';
import { trackEvent } from '../../utils/analytics';

// Custom studio-rendered antique brass & zellige hardware slices (WebP w/ alpha)
import railTopImg from '../../assets/images/spinner_rail_top.webp';
import railBottomImg from '../../assets/images/spinner_rail_bottom.webp';
import railLeftImg from '../../assets/images/spinner_rail_left.webp';
import railRightImg from '../../assets/images/spinner_rail_right.webp';
import zelligeDividerImg from '../../assets/images/spinner_zellige_divider.webp';
import leverArmImg from '../../assets/images/spinner_lever_arm.webp';
import padlockClosedImg from '../../assets/images/spinner_padlock_closed.webp';
import padlockOpenImg from '../../assets/images/spinner_padlock_open.webp';
import nameplateBrassImg from '../../assets/images/spinner_nameplate_brass.webp';
import ticketSealImg from '../../assets/images/spinner_ticket_seal.webp';

// Existing brand artwork reused inside the Category drum & dispensed pass
import catFoodImg from '../../assets/images/home/home_category_food_circle.webp';
import catSleepImg from '../../assets/images/home/home_category_sleep_circle.webp';
import catThingsImg from '../../assets/images/home/home_category_things_circle.webp';
import catShoppingImg from '../../assets/images/home/home_category_shopping_circle.webp';
import camelHoursCostImg from '../../assets/images/camel_guide_hours_cost.png';

type SpinCategory = 'food' | 'sleep' | 'things-to-do' | 'shopping';
type SpinPhase = 'idle' | 'pulling' | 'spinning' | 'dispensing' | 'stamped';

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

const CATEGORY_ART: Record<SpinCategory, string> = {
  food: catFoodImg,
  sleep: catSleepImg,
  'things-to-do': catThingsImg,
  shopping: catShoppingImg,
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

// Heights used by the cylindrical vertical reel strips (px)
const ITEM_HEIGHT = 74;
const WINDOW_HEIGHT = 136;

interface CylindricalDrumProps<T> {
  label: string;
  items: T[];
  activeKey: string;
  isLocked: boolean;
  isSpinning: boolean;
  reducedMotion: boolean;
  getKey: (item: T) => string;
  renderItem: (item: T, isCenter: boolean) => React.ReactNode;
  onCycle: () => void;
  lockAriaLabel: string;
  onToggleLock: () => void;
}

function CylindricalDrum<T>({
  label,
  items,
  activeKey,
  isLocked,
  isSpinning,
  reducedMotion,
  getKey,
  renderItem,
  onCycle,
  lockAriaLabel,
  onToggleLock,
}: CylindricalDrumProps<T>) {
  const activeIndex = Math.max(
    0,
    items.findIndex((item) => getKey(item) === activeKey)
  );
  const prevItem = items[(activeIndex - 1 + items.length) % items.length];
  const activeItem = items[activeIndex];
  const nextItem = items[(activeIndex + 1) % items.length];

  // Build a taller seamless strip when spinning so the drum physically rolls past multiple options
  const spinStrip = useMemo(() => {
    const repeats = items.length >= 4 ? 3 : 5;
    const list: T[] = [];
    for (let r = 0; r < repeats; r += 1) {
      list.push(...items);
    }
    return list;
  }, [items]);

  const activeOffset = (WINDOW_HEIGHT - ITEM_HEIGHT) / 2;
  const rollingDistance = Math.max(ITEM_HEIGHT * 4, (spinStrip.length - 2) * ITEM_HEIGHT);

  return (
    <div className="flex flex-col items-center gap-2 min-w-0 flex-1">
      {/* Tiny Brass Slot Header Label */}
      <div className="w-full px-1.5 flex items-center justify-center">
        <span className="font-sans text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.18em] text-[#FFF3D1] drop-shadow-[0_1px_1px_rgba(32,22,8,0.85)] truncate">
          {label}
        </span>
      </div>

      {/* Recessed Brass Bezel + Curved Cylindrical Glass Drum */}
      <div
        className={`relative w-full rounded-[16px] p-[5px] transition-shadow duration-200 ${
          isLocked
            ? 'shadow-[inset_0_2px_6px_rgba(24,16,5,0.65),0_0_0_2px_#EEF2E6,0_0_14px_rgba(94,109,59,0.55)]'
            : 'shadow-[inset_0_2px_6px_rgba(24,16,5,0.72),0_1px_0_rgba(255,235,175,0.45)]'
        }`}
        style={{
          background: isLocked
            ? 'linear-gradient(180deg, #4E5E2E 0%, #6D8044 50%, #3E4B23 100%)'
            : 'linear-gradient(180deg, #6E521C 0%, #C9A84C 22%, #8F6D29 52%, #E5C878 82%, #594115 100%)',
        }}
      >
        <button
          type="button"
          onClick={onCycle}
          disabled={isLocked || isSpinning}
          aria-label={label}
          className={`relative block w-full overflow-hidden rounded-[12px] text-center select-none ${
            isLocked || isSpinning ? 'cursor-default' : 'cursor-pointer group/drum'
          }`}
          style={{
            height: `${WINDOW_HEIGHT}px`,
            background:
              'linear-gradient(180deg, #D9CEB8 0%, #F7F1E5 22%, #FFFDF9 50%, #F7F1E5 78%, #D4C8AF 100%)',
            boxShadow:
              'inset 0 14px 18px -10px rgba(34,24,10,0.42), inset 0 -14px 18px -10px rgba(34,24,10,0.42)',
          }}
        >
          {/* Subtle Brass Side Pointer Notches */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute start-0 top-1/2 -translate-y-1/2 z-20 w-0 h-0 border-y-[5px] border-y-transparent border-s-[6px] border-s-[#B77431] rtl:border-s-0 rtl:border-e-[6px] rtl:border-e-[#B77431]"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute end-0 top-1/2 -translate-y-1/2 z-20 w-0 h-0 border-y-[5px] border-y-transparent border-e-[6px] border-e-[#B77431] rtl:border-e-0 rtl:border-s-[6px] rtl:border-s-[#B77431]"
          />

          {/* Subtle Center Selection Hairlines */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-2.5 top-1/2 -translate-y-1/2 h-[74px] border-y border-[#C9A84C]/35 z-10"
          />

          {/* Rolling Strip vs Settled Curved Drum Face */}
          {isSpinning && !reducedMotion ? (
            <motion.div
              key="rolling-strip"
              initial={{ y: 0 }}
              animate={{ y: -rollingDistance }}
              transition={{
                duration: 0.72,
                repeat: Infinity,
                ease: 'linear',
              }}
              className="will-change-transform blur-[0.7px]"
            >
              {spinStrip.map((item, idx) => (
                <div
                  key={`${getKey(item)}-${idx}`}
                  style={{ height: `${ITEM_HEIGHT}px` }}
                  className="flex items-center justify-center px-2.5"
                >
                  {renderItem(item, false)}
                </div>
              ))}
            </motion.div>
          ) : (
            <motion.div
              key={`settled-${activeKey}`}
              initial={reducedMotion || isLocked ? false : { y: -22, opacity: 0.85 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ type: 'spring', stiffness: 460, damping: 24, mass: 0.9 }}
              className="relative w-full h-full will-change-transform"
            >
              {/* Faint Neighbor Above */}
              <div
                aria-hidden="true"
                style={{ top: `${activeOffset - ITEM_HEIGHT + 12}px`, height: `${ITEM_HEIGHT}px` }}
                className="absolute inset-x-0 flex items-center justify-center px-2.5 opacity-30 scale-[0.84] pointer-events-none"
              >
                {renderItem(prevItem, false)}
              </div>

              {/* Active Center Face */}
              <div
                style={{ top: `${activeOffset}px`, height: `${ITEM_HEIGHT}px` }}
                className="absolute inset-x-0 flex items-center justify-center px-2.5 transition-transform duration-150 motion-safe:group-hover/drum:scale-[1.03]"
              >
                {renderItem(activeItem, true)}
              </div>

              {/* Faint Neighbor Below */}
              <div
                aria-hidden="true"
                style={{ top: `${activeOffset + ITEM_HEIGHT - 12}px`, height: `${ITEM_HEIGHT}px` }}
                className="absolute inset-x-0 flex items-center justify-center px-2.5 opacity-30 scale-[0.84] pointer-events-none"
              >
                {renderItem(nextItem, false)}
              </div>
            </motion.div>
          )}

          {/* Cylindrical Top/Bottom Shade Overlay */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-10"
            style={{
              background:
                'linear-gradient(180deg, rgba(40,28,12,0.28) 0%, rgba(40,28,12,0.03) 22%, rgba(255,255,255,0) 40%, rgba(255,255,255,0) 68%, rgba(40,28,12,0.28) 100%)',
            }}
          />

          {/* Curved Glass Specular Reflection Band */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-3 top-[14%] h-[18%] rounded-full bg-gradient-to-b from-white/55 to-white/0 z-10"
          />
        </button>
      </div>

      {/* Antique Brass Padlock Toggle Underneath Drum */}
      <button
        type="button"
        onClick={onToggleLock}
        aria-pressed={isLocked}
        aria-label={lockAriaLabel}
        className={`relative mt-0.5 w-11 h-11 rounded-full inline-flex items-center justify-center cursor-pointer transition-transform duration-150 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFF3D1] ${
          isLocked
            ? 'bg-[#EEF2E6]/95 ring-2 ring-[#C9A84C] shadow-[0_6px_14px_rgba(32,42,14,0.45)]'
            : 'bg-[#FFFDF9]/15 hover:bg-[#FFFDF9]/30 ring-1 ring-[#E8CF84]/45'
        }`}
      >
        <motion.img
          key={isLocked ? 'closed' : 'open'}
          src={isLocked ? padlockClosedImg : padlockOpenImg}
          alt=""
          aria-hidden="true"
          referrerPolicy="no-referrer"
          initial={reducedMotion ? false : { scale: 0.78, rotate: isLocked ? -10 : 12 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: 'spring', stiffness: 520, damping: 20 }}
          className="w-7 h-7 object-contain drop-shadow-[0_2px_4px_rgba(24,16,4,0.4)] select-none pointer-events-none"
        />
      </button>
    </div>
  );
}

export function SpinMyMoroccoStrip({ selectedCityId, onLaunchFinder }: SpinMyMoroccoStripProps) {
  const { t } = useTranslation();
  const { lang, lp } = useLangPath();
  const prefersReducedMotion = Boolean(useReducedMotion());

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

  const getVibesFor = useCallback(
    (citySlug: string, category: SpinCategory): SpinVibeOption[] => {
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
    },
    [lang, t]
  );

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

  const [phase, setPhase] = useState<SpinPhase>('idle');
  const [leverPulled, setLeverPulled] = useState(false);
  const [cityRolling, setCityRolling] = useState(false);
  const [categoryRolling, setCategoryRolling] = useState(false);
  const [vibeRolling, setVibeRolling] = useState(false);

  const [spinCount, setSpinCount] = useState(0);
  const [result, setResult] = useState<SpinResult | null>(null);
  const [picks, setPicks] = useState<MatchedPick[]>([]);
  const [isLoadingPicks, setIsLoadingPicks] = useState(false);
  const [stampSlammed, setStampSlammed] = useState(false);

  const timersRef = useRef<number[]>([]);
  const fetchSeqRef = useRef(0);

  const clearAllTimers = () => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  };

  const schedule = (fn: () => void, ms: number) => {
    const id = window.setTimeout(fn, ms);
    timersRef.current.push(id);
  };

  useEffect(() => {
    return () => {
      clearAllTimers();
    };
  }, []);

  // Sync unlocked City drum when user selects a featured city in the hero bar
  useEffect(() => {
    if (!selectedCityId || lockedCity || phase === 'spinning' || phase === 'pulling') return;
    const match = cityOptions.find((c) => c.id === selectedCityId.toLowerCase());
    if (match && match.id !== city.id) {
      setCity(match);
      const nextVibes = getVibesFor(match.slug, category);
      if (!nextVibes.some((v) => v.slug === vibeSlug)) {
        setVibeSlug(nextVibes[0].slug);
      }
    }
  }, [selectedCityId, lockedCity, cityOptions, city.id, category, vibeSlug, phase, getVibesFor]);

  const currentVibes = useMemo(
    () => getVibesFor(city.slug, category),
    [city.slug, category, getVibesFor]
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
      const nightlyMad = getStayPriceMad(item);
      if (Number.isFinite(nightlyMad) && nightlyMad > 0) {
        return `${nightlyMad.toLocaleString()} ${t('home.spinner.perNight')}`;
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

  const loadMatchedPicks = async (
    targetCity: SpinCityOption,
    targetCat: SpinCategory,
    targetVibe: SpinVibeOption
  ) => {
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
        return {
          id: String(item?.id || `${targetCity.slug}-${targetCat}-${idx}`),
          name,
          subtitle: neighborhood || kind || targetCity.name,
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

  const isBusy = phase === 'pulling' || phase === 'spinning';

  const handleSpin = () => {
    if (isBusy) return;
    clearAllTimers();

    const nextCity = lockedCity ? city : pickDifferent(cityOptions, city, (c) => c.id);
    const nextCategory = lockedCategory
      ? category
      : pickDifferent(SPIN_CATEGORIES, category, (c) => c);

    const candidateVibes = getVibesFor(nextCity.slug, nextCategory);
    const nextVibe =
      lockedVibe && candidateVibes.some((v) => v.slug === activeVibe.slug)
        ? candidateVibes.find((v) => v.slug === activeVibe.slug) || candidateVibes[0]
        : pickDifferent(candidateVibes, activeVibe, (v) => v.slug);

    const nextCount = spinCount + 1;
    const finderUrl = nextVibe.isIntentRoute
      ? `/finder/${nextCity.slug}/${nextCategory}/${nextVibe.slug}`
      : `/finder/${nextCity.slug}/${nextCategory}`;
    const quizUrl = `/finder/${nextCity.slug}/${nextCategory}?start=quiz`;

    trackEvent('category_select', {
      source: 'spin_my_morocco',
      city_id: nextCity.slug,
      category_id: nextCategory,
      vibe_slug: nextVibe.slug,
      spin_number: nextCount,
    });

    // Kick off lazy city listing lookup immediately so real spots are ready during the roll
    setPicks([]);
    void loadMatchedPicks(nextCity, nextCategory, nextVibe);

    if (prefersReducedMotion) {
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
      setStampSlammed(true);
      setPhase('stamped');
      return;
    }

    // Step 1: Pull lever down & retract previous stamp
    setStampSlammed(false);
    setResult(null);
    setPhase('pulling');
    setLeverPulled(true);

    // Release lever spring back & ignite all unlocked cylindrical drums
    schedule(() => {
      setLeverPulled(false);
      setPhase('spinning');
      if (!lockedCity) setCityRolling(true);
      if (!lockedCategory) setCategoryRolling(true);
      if (!lockedVibe) setVibeRolling(true);
    }, 180);

    // Staggered mechanical stop #1: City (~0.85s)
    schedule(() => {
      setCity(nextCity);
      setCityRolling(false);
    }, 860);

    // Staggered mechanical stop #2: Category (~1.35s)
    schedule(() => {
      setCategory(nextCategory);
      setCategoryRolling(false);
    }, 1360);

    // Staggered mechanical stop #3: Vibe (~1.90s) -> dispense boarding pass
    schedule(() => {
      setVibeSlug(nextVibe.slug);
      setVibeRolling(false);
      setSpinCount(nextCount);
      setResult({
        spinNumber: nextCount,
        city: nextCity,
        category: nextCategory,
        vibe: nextVibe,
        finderUrl,
        quizUrl,
      });
      setPhase('dispensing');
    }, 1900);

    // Physical stamp slam (~0.24s after pass lands)
    schedule(() => {
      setStampSlammed(true);
      setPhase('stamped');
    }, 2160);
  };

  const handleCycleCity = () => {
    if (isBusy || lockedCity) return;
    const next = pickNext(cityOptions, city, (c) => c.id);
    setCity(next);
    const nextVibes = getVibesFor(next.slug, category);
    if (!nextVibes.some((v) => v.slug === vibeSlug)) {
      setVibeSlug(nextVibes[0].slug);
    }
  };

  const handleCycleCategory = () => {
    if (isBusy || lockedCategory) return;
    const next = pickNext(SPIN_CATEGORIES, category, (c) => c);
    setCategory(next);
    const nextVibes = getVibesFor(city.slug, next);
    if (!nextVibes.some((v) => v.slug === vibeSlug)) {
      setVibeSlug(nextVibes[0].slug);
    }
  };

  const handleCycleVibe = () => {
    if (isBusy || lockedVibe) return;
    const next = pickNext(currentVibes, activeVibe, (v) => v.slug);
    setVibeSlug(next.slug);
  };

  return (
    <section
      aria-labelledby="spin-morocco-heading"
      data-testid="spin-my-morocco-strip"
      className="pt-4 pb-10"
    >
      {/* Centered Cabinet + Side Lever Stage */}
      <div className="relative mx-auto max-w-[980px] flex flex-col items-center">
        {/* Crown Ornate Brass & Olive Nameplate with Live Localized Text */}
        <div className="relative z-20 -mb-5 sm:-mb-6 w-[290px] sm:w-[360px] md:w-[400px] select-none drop-shadow-[0_10px_18px_rgba(40,28,12,0.28)]">
          <img
            src={nameplateBrassImg}
            alt=""
            aria-hidden="true"
            referrerPolicy="no-referrer"
            className="w-full h-auto block object-contain pointer-events-none"
          />
          <h2
            id="spin-morocco-heading"
            className="absolute inset-0 flex items-center justify-center px-8 font-display text-lg sm:text-xl md:text-[23px] font-semibold tracking-tight text-[#FAF3DF] drop-shadow-[0_2px_2px_rgba(20,26,8,0.65)] text-center leading-none whitespace-nowrap"
          >
            {t('home.spinner.kicker')}
          </h2>
        </div>

        {/* Subtitle Directly Below Crown Margin (Quiet & Clean) */}
        <div className="relative w-full md:pe-[92px] md:rtl:pe-0 md:rtl:ps-[92px]">
          {/* Real Sliced Brass & Zellige Ceramic Cabinet Frame */}
          <div className="relative w-full drop-shadow-[0_22px_34px_rgba(48,34,14,0.24)]">
            {/* Top Glazed Olive & Zellige Corner Rail */}
            <img
              src={railTopImg}
              alt=""
              aria-hidden="true"
              referrerPolicy="no-referrer"
              className="w-full h-[28px] sm:h-[34px] md:h-[38px] block object-fill select-none pointer-events-none"
            />

            {/* Middle Cabinet Body flanked by Real Left & Right Ceramic Rails */}
            <div className="relative flex items-stretch w-full">
              <img
                src={railLeftImg}
                alt=""
                aria-hidden="true"
                referrerPolicy="no-referrer"
                className="w-[18px] sm:w-[24px] md:w-[30px] shrink-0 object-fill select-none pointer-events-none"
              />

              {/* Burnished Hammered Brass Interior Backing Plate */}
              <div
                className="relative flex-1 min-w-0 px-2.5 sm:px-4 md:px-5 pt-5 sm:pt-6 pb-3 flex items-stretch gap-2 sm:gap-3"
                style={{
                  background:
                    'radial-gradient(ellipse at 50% 0%, #D4B463 0%, #A9863B 42%, #7D5E23 100%)',
                  boxShadow:
                    'inset 0 8px 18px rgba(32,20,4,0.45), inset 0 -6px 14px rgba(32,20,4,0.4)',
                }}
              >
                {/* Tiny decorative brass corner rivets */}
                <span aria-hidden="true" className="hidden sm:block absolute top-2 start-2 w-1.5 h-1.5 rounded-full bg-[#F5DE9B] shadow-[0_1px_1px_rgba(30,20,4,0.7)]" />
                <span aria-hidden="true" className="hidden sm:block absolute top-2 end-2 w-1.5 h-1.5 rounded-full bg-[#F5DE9B] shadow-[0_1px_1px_rgba(30,20,4,0.7)]" />

                {/* Drum 1: City */}
                <CylindricalDrum
                  label={t('home.spinner.slotCity')}
                  items={cityOptions}
                  activeKey={city.id}
                  isLocked={lockedCity}
                  isSpinning={cityRolling}
                  reducedMotion={prefersReducedMotion}
                  getKey={(c) => c.id}
                  onCycle={handleCycleCity}
                  lockAriaLabel={
                    lockedCity
                      ? t('home.spinner.unlockSlot', { slot: t('home.spinner.slotCity') })
                      : t('home.spinner.lockSlot', { slot: t('home.spinner.slotCity') })
                  }
                  onToggleLock={() => setLockedCity((v) => !v)}
                  renderItem={(item, isCenter) => (
                    <span
                      className={`font-display leading-tight text-[#1F241D] px-1 truncate max-w-full ${
                        isCenter ? 'text-[17px] sm:text-[21px] font-semibold' : 'text-[15px] sm:text-[17px] font-medium'
                      }`}
                    >
                      {item.name}
                    </span>
                  )}
                />

                {/* Authentic Cobalt & Emerald Zellige Divider Strip */}
                <img
                  src={zelligeDividerImg}
                  alt=""
                  aria-hidden="true"
                  referrerPolicy="no-referrer"
                  className="hidden sm:block w-[18px] md:w-[22px] shrink-0 object-fill rounded-[4px] shadow-[0_2px_6px_rgba(24,16,4,0.45)] select-none pointer-events-none"
                />

                {/* Drum 2: Category (reuses existing circular Moroccan art!) */}
                <CylindricalDrum
                  label={t('home.spinner.slotCategory')}
                  items={SPIN_CATEGORIES}
                  activeKey={category}
                  isLocked={lockedCategory}
                  isSpinning={categoryRolling}
                  reducedMotion={prefersReducedMotion}
                  getKey={(c) => c}
                  onCycle={handleCycleCategory}
                  lockAriaLabel={
                    lockedCategory
                      ? t('home.spinner.unlockSlot', { slot: t('home.spinner.slotCategory') })
                      : t('home.spinner.lockSlot', { slot: t('home.spinner.slotCategory') })
                  }
                  onToggleLock={() => setLockedCategory((v) => !v)}
                  renderItem={(cat, isCenter) => (
                    <div className="flex flex-col sm:flex-row items-center justify-center gap-1 sm:gap-2 min-w-0 max-w-full px-1">
                      <img
                        src={CATEGORY_ART[cat]}
                        alt=""
                        aria-hidden="true"
                        referrerPolicy="no-referrer"
                        className={`rounded-full object-cover ring-2 ring-[#C9A84C]/65 shrink-0 ${
                          isCenter ? 'w-8 h-8 sm:w-10 sm:h-10' : 'w-7 h-7 sm:w-8 sm:h-8'
                        }`}
                      />
                      <span
                        className={`font-display leading-tight text-[#1F241D] truncate max-w-full ${
                          isCenter ? 'text-[13px] sm:text-[17px] font-semibold' : 'text-[12px] sm:text-[15px] font-medium'
                        }`}
                      >
                        {t(`home.categories.${cat}.title`)}
                      </span>
                    </div>
                  )}
                />

                {/* Authentic Cobalt & Emerald Zellige Divider Strip */}
                <img
                  src={zelligeDividerImg}
                  alt=""
                  aria-hidden="true"
                  referrerPolicy="no-referrer"
                  className="hidden sm:block w-[18px] md:w-[22px] shrink-0 object-fill rounded-[4px] shadow-[0_2px_6px_rgba(24,16,4,0.45)] select-none pointer-events-none"
                />

                {/* Drum 3: Real Search-Intent Vibe */}
                <CylindricalDrum
                  label={t('home.spinner.slotVibe')}
                  items={currentVibes}
                  activeKey={activeVibe.slug}
                  isLocked={lockedVibe}
                  isSpinning={vibeRolling}
                  reducedMotion={prefersReducedMotion}
                  getKey={(v) => v.slug}
                  onCycle={handleCycleVibe}
                  lockAriaLabel={
                    lockedVibe
                      ? t('home.spinner.unlockSlot', { slot: t('home.spinner.slotVibe') })
                      : t('home.spinner.lockSlot', { slot: t('home.spinner.slotVibe') })
                  }
                  onToggleLock={() => setLockedVibe((v) => !v)}
                  renderItem={(vibe, isCenter) => (
                    <span
                      className={`font-display leading-snug text-[#1F241D] px-1 line-clamp-2 ${
                        isCenter ? 'text-[14px] sm:text-[18px] font-semibold' : 'text-[12px] sm:text-[15px] font-medium'
                      }`}
                    >
                      {vibe.label}
                    </span>
                  )}
                />
              </div>

              <img
                src={railRightImg}
                alt=""
                aria-hidden="true"
                referrerPolicy="no-referrer"
                className="w-[18px] sm:w-[24px] md:w-[30px] shrink-0 object-fill select-none pointer-events-none"
              />
            </div>

            {/* Bottom Glazed Olive & Zellige Corner Rail */}
            <img
              src={railBottomImg}
              alt=""
              aria-hidden="true"
              referrerPolicy="no-referrer"
              className="w-full h-[28px] sm:h-[34px] md:h-[38px] block object-fill select-none pointer-events-none"
            />

            {/* Recessed Brass Ticket Dispenser Slot */}
            <div
              aria-hidden="true"
              className="relative mx-auto w-[86%] sm:w-[78%] h-3.5 -mt-1.5 rounded-b-lg bg-[#2B2012] border-x-2 border-b-2 border-[#C9A84C]/80 shadow-[inset_0_4px_8px_rgba(0,0,0,0.85),0_4px_10px_rgba(40,28,12,0.22)] z-10"
            />
          </div>

          {/* Real Interactive Side-Mounted Brass Pull Lever (Desktop >= 768px) */}
          <button
            type="button"
            onClick={handleSpin}
            disabled={isBusy}
            aria-label={
              isBusy
                ? t('home.spinner.spinning')
                : spinCount > 0
                  ? t('home.spinner.spinAgain')
                  : t('home.spinner.spinCta')
            }
            title={spinCount > 0 ? t('home.spinner.spinAgain') : t('home.spinner.spinCta')}
            className="hidden md:flex flex-col items-center justify-end absolute top-[14%] bottom-[12%] end-[2px] w-[90px] z-20 cursor-pointer disabled:cursor-default group/lever focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C2613C] rounded-2xl"
            style={{ perspective: '600px' }}
          >
            {/* Dark side crank mount socket flush against cabinet */}
            <span
              aria-hidden="true"
              className="absolute start-[-6px] bottom-[10%] w-6 h-14 rounded-e-lg bg-gradient-to-b from-[#6B501C] via-[#C9A84C] to-[#4A3510] shadow-[inset_-2px_0_4px_rgba(0,0,0,0.45)]"
            />
            <motion.img
              src={leverArmImg}
              alt=""
              aria-hidden="true"
              referrerPolicy="no-referrer"
              animate={
                leverPulled && !prefersReducedMotion
                  ? { rotateX: 52, y: 26, scaleY: 0.72 }
                  : { rotateX: 0, y: 0, scaleY: 1 }
              }
              transition={
                leverPulled
                  ? { duration: 0.16, ease: [0.4, 0, 0.9, 0.6] }
                  : { type: 'spring', stiffness: 360, damping: 16 }
              }
              style={{ transformOrigin: '50% 88%' }}
              className="h-[192px] w-auto object-contain select-none pointer-events-none drop-shadow-[0_10px_14px_rgba(40,26,10,0.34)] transition-transform duration-150 motion-safe:group-hover/lever:-translate-y-1 rtl:-scale-x-100"
            />
            <span className="mt-1 font-sans text-[10px] font-bold uppercase tracking-[0.14em] text-[#9A4224] whitespace-nowrap">
              {isBusy
                ? t('home.spinner.spinning')
                : spinCount > 0
                  ? t('home.spinner.spinAgain')
                  : t('home.spinner.spinCta')}
            </span>
          </button>
        </div>

        {/* Tactile Terracotta Action Button (primary on mobile, secondary shortcut on desktop) */}
        <div className="mt-4 flex flex-wrap items-center justify-center gap-x-4 gap-y-2">
          <button
            type="button"
            onClick={handleSpin}
            disabled={isBusy}
            data-testid="spin-my-morocco-btn"
            className="inline-flex items-center justify-center gap-2 px-7 py-3 rounded-2xl font-sans text-sm font-semibold text-[#FFFDF9] cursor-pointer disabled:opacity-85 whitespace-nowrap min-h-[46px] transition-transform duration-150 active:scale-[0.97] motion-safe:hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A84C]"
            style={{
              background: 'linear-gradient(180deg, #CF6E47 0%, #B4502B 100%)',
              border: '2px solid #E2C16A',
              boxShadow:
                '0 10px 22px -6px rgba(140,56,24,0.48), inset 0 1px 0 rgba(255,235,215,0.45)',
            }}
          >
            <span>
              {isBusy
                ? t('home.spinner.spinning')
                : spinCount > 0
                  ? t('home.spinner.spinAgain')
                  : t('home.spinner.spinCta')}
            </span>
            <ArrowRight className="w-4 h-4 rtl:rotate-180" aria-hidden="true" />
          </button>

          {!result && (
            <p className="font-sans text-xs text-[#615B52] text-center max-w-md">
              {t('home.spinner.hintIdle')}
            </p>
          )}
          {spinCount > 0 && (
            <span className="font-sans text-xs font-semibold text-[#8A6D1F] tabular-nums">
              {t('home.spinner.spinCount', { count: spinCount })}
            </span>
          )}
        </div>

        {/* Dispensed Notched Cotton Boarding Pass + Physical Stamp Seal Slam */}
        <div className="w-full max-w-[820px] overflow-visible">
          <AnimatePresence mode="wait">
            {result && (
              <motion.div
                key={`pass-${result.spinNumber}`}
                initial={
                  prefersReducedMotion
                    ? { opacity: 1, y: 0 }
                    : { opacity: 0, y: -32, scaleY: 0.92 }
                }
                animate={{ opacity: 1, y: 0, scaleY: 1 }}
                exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -14 }}
                transition={{ type: 'spring', stiffness: 320, damping: 26 }}
                style={{ transformOrigin: '50% 0%' }}
                data-testid="spin-printed-pass"
                className="relative mt-5 mm-pass-card overflow-visible bg-[#FFFDF9] border-[#DEC9A6] shadow-[0_18px_36px_-12px_rgba(68,52,34,0.22)]"
              >
                {/* Ticket Main Content */}
                <div className="relative p-5 sm:p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div className="min-w-0 flex-1 md:pe-20">
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 font-sans text-[11px] text-[#615B52]">
                      <span className="font-bold uppercase tracking-[0.14em] text-[#B77431]">
                        {t('home.spinner.passKicker')}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="font-semibold text-[#1F241D]">{result.city.name}</span>
                      <span aria-hidden="true">·</span>
                      <span>{t(`home.categories.${result.category}.title`)}</span>
                    </div>

                    <h3 className="mt-1.5 font-display text-xl sm:text-[24px] font-semibold leading-snug text-[#1F241D] flex items-center gap-2.5">
                      <img
                        src={CATEGORY_ART[result.category]}
                        alt=""
                        aria-hidden="true"
                        referrerPolicy="no-referrer"
                        className="w-8 h-8 rounded-full object-cover ring-2 ring-[#C9A84C]/55 shrink-0"
                      />
                      <span className="truncate">
                        {result.vibe.label} · {result.city.name}
                      </span>
                    </h3>

                    {/* Real Matched Local Picks */}
                    <div className="mt-3 flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-x-4 gap-y-1.5 text-xs font-sans">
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
                                <span className="font-semibold underline decoration-[#C9A84C]/70 underline-offset-2 group-hover/pick:decoration-[#5E6D3B] truncate max-w-[210px]">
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
                                <span className="font-semibold truncate max-w-[210px]">{pick.name}</span>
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

                  {/* Direct Finder & Quiz Action Buttons */}
                  <div className="flex flex-wrap sm:flex-nowrap items-center gap-2.5 shrink-0 z-10">
                    <a
                      href={lp(result.finderUrl)}
                      onClick={(e) => {
                        if (!result.vibe.isIntentRoute) {
                          e.preventDefault();
                          onLaunchFinder(result.city.id, result.category, 'browse');
                        }
                      }}
                      className="mm-btn-olive inline-flex items-center justify-center gap-1.5 px-5 py-2.5 rounded-2xl font-sans text-xs font-semibold whitespace-nowrap shrink-0 min-h-[42px]"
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
                      className="mm-btn-sand inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-2xl font-sans text-xs font-semibold whitespace-nowrap shrink-0 min-h-[42px]"
                    >
                      <span>{t('home.spinner.passQuizCta')}</span>
                    </a>
                  </div>

                  {/* Embossed Brass & Terracotta Star Stamp Slam */}
                  {stampSlammed && (
                    <motion.img
                      key={`seal-${result.spinNumber}`}
                      src={ticketSealImg}
                      alt=""
                      aria-hidden="true"
                      referrerPolicy="no-referrer"
                      initial={
                        prefersReducedMotion
                          ? { opacity: 1, scale: 1, rotate: -12 }
                          : { opacity: 0, scale: 2.05, rotate: -26 }
                      }
                      animate={{ opacity: 0.96, scale: 1, rotate: -12 }}
                      transition={{ type: 'spring', stiffness: 520, damping: 20, mass: 0.8 }}
                      className="pointer-events-none select-none absolute -top-7 -end-4 sm:-top-8 sm:-end-6 w-[66px] sm:w-[82px] h-auto object-contain drop-shadow-[0_6px_12px_rgba(92,38,14,0.32)] z-20"
                    />
                  )}
                </div>

                {/* Dashed Notched Tear Line */}
                <div
                  aria-hidden="true"
                  className="relative h-0 border-t border-dashed border-[#D9C7AB] mx-4"
                >
                  <span className="absolute -left-6 -top-2 w-4 h-4 rounded-full bg-[#F5EFE6] border-r border-[#DEC9A6]" />
                  <span className="absolute -right-6 -top-2 w-4 h-4 rounded-full bg-[#F5EFE6] border-l border-[#DEC9A6]" />
                </div>

                {/* Quiet Footer Strip + Winking 3D Camel Peeking on Wide Screens */}
                <div className="relative px-5 sm:px-6 py-2.5 flex items-center justify-between text-[11px] font-sans text-[#615B52]">
                  <span className="truncate">
                    {result.city.name} · {t(`home.categories.${result.category}.title`)} · {result.vibe.label}
                  </span>
                  <span className="tabular-nums font-semibold text-[#5E6D3B] whitespace-nowrap shrink-0 ms-3">
                    {t('home.spinner.spinCount', { count: result.spinNumber })}
                  </span>
                  <img
                    src={camelHoursCostImg}
                    alt=""
                    aria-hidden="true"
                    referrerPolicy="no-referrer"
                    className="hidden lg:block pointer-events-none select-none absolute -bottom-2 -start-[78px] w-[72px] h-auto object-contain drop-shadow-[0_8px_14px_rgba(68,52,34,0.2)] rtl:-scale-x-100"
                  />
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

export default SpinMyMoroccoStrip;
