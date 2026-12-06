import { useState, useMemo, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useExploreStore } from '../../state/exploreStore';
import { useParameterStore } from '../../state/parameterStore';
import { useSavedStore } from '../../state/savedStore';
import { getCachedCityListings, loadCityListings } from '../../listings/asyncLoader';
import { buildCitySlugMap, buildPlaceUrl, normalizePlaceCategory } from '../../listings/placeConstants';
import {
  Star,
  Check,
  Sparkles,
  MapPin,
  X,
  ChevronDown,
  User,
  Bookmark,
  ChevronRight,
  Clock,
  Utensils,
  Home,
  ShoppingBag,
  ExternalLink,
  Shield,
  Navigation,
  SlidersHorizontal,
  Filter,
  Search
} from 'lucide-react';
import { getListingLiveStatus } from '../../utils/timeEngine';
import FilterPanel from './modals/FilterPanel';
import { ARCHETYPE_METADATA } from '../../data/explore/archetypes';
import { getTagForOptionId, getQuizWeightForQuestionId, QUIZ_STOP_WORDS, getAllQuizQuestions, getQuizOptionLabel, type QuizQuestion } from '../../data/explore/questions';
import { THINGS_QUIZ_FILTERS, evaluateThingsQuizAnswer } from '../../data/explore/thingsQuiz';
import {
  FOOD_TREE_OPTION_IDS,
  evaluateFoodQuizAnswer
} from '../../data/explore/foodQuiz';
import {
  SLEEP_TREE_OPTION_IDS,
  matchesSleepQuizAnswer
} from '../../data/explore/sleepQuiz';
import {
  SHOP_TREE_OPTION_IDS,
  matchesShopQuizAnswer
} from '../../data/explore/shopQuiz';
import {
  BRANCH_ROOT_IDS,
  getFollowUpIdsForRoot,
  getTierForScore,
  partitionWithSmartRelaxation
} from '../../engine/quizMatchEngine';
import { trackEvent } from '../../utils/analytics';
import { cn } from '../../utils/cn';
import { useNavigate, useParams, useLocation } from 'react-router-dom';
import { SEO } from '../ui/SEO';
import { getSearchIntent, getCityPopularIntents, doesListingMatchIntent } from '../../data/seo/searchIntents';
import { buildBrowseSeo, buildSearchIntentSeo } from '../../data/seo/seoEngine';
import type { BrowseSegment } from '../../data/seo/i18nSeo';
import PeopleSearchForBar from './PeopleSearchForBar';
import { TAG_REGISTRY } from '../../listings/things/tags';
import { cityMap } from '../../data/cities';
import LocationPicker from './LocationPicker';
import { getAreasByCityBase } from '../../data/tourismAreas';
import { haversineM, extractListingCoords } from '../../engine/proximityEngine';
import foodHeroBg from '../../assets/images/botanical_food_flat_1791668271591.webp';
import shopHeroBg from '../../assets/images/finder/category_shop_matte_1786297097622.webp';
import stayHeroBg from '../../assets/images/finder/category_stays_matte_1786297074546.webp';
import thingsHeroBg from '../../assets/images/finder/category_things_matte_1786297086778.webp';
import defaultHeroBg from '../../assets/images/finder/finder_hero_matte_1786297047661.webp';
import { useTranslation } from 'react-i18next';
import { useLangPath } from '../../utils/localeRouting';
import { translateQuizQuestion } from '../../data/explore/quizTranslations';
import { evaluateStayFit } from '../../engine/stayFitEngine';
import { getStayFitUiCopy } from '../../data/stayFitI18n';
import {
  getStayFitProfileInput,
  hasActiveStayFitProfile,
  useStayFitStore,
} from '../../state/stayFitStore';
import { getStayPrice, getStayPriceMad } from '../../engine/stayAdapter';
import { formatStayDualPrice } from '../../utils/stayAffiliate';
import { getPlaceUiCopy } from '../../data/placeUiI18n';

const getHeroImage = (cat: string | null) => {
  if (cat === 'food' || cat === 'eat') return foodHeroBg;
  if (cat === 'sleep') return stayHeroBg;
  if (cat === 'shopping') return shopHeroBg;
  if (cat === 'things-to-do' || cat === 'things') return thingsHeroBg;
  return defaultHeroBg;
};

// Chip styles for real open-status colors (from the opening-hours engine)
const STATUS_CHIP_STYLES: Record<string, string> = {
  emerald: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  amber: 'bg-amber-50 text-amber-700 border-amber-200',
  blue: 'bg-blue-50 text-blue-700 border-blue-200',
  purple: 'bg-purple-50 text-purple-700 border-purple-200',
  red: 'bg-red-50 text-red-700 border-red-200',
  stone: 'bg-stone-100 text-stone-600 border-stone-200'
};

// Price fields are mixed types across listing categories: shops use string
// priceLevel ('budget' | 'mid-range' | 'premium' | 'luxury') while others use a
// numeric priceMultiplier. Normalize both to a comparable rank so price sorting
// never produces NaN / garbage order.
const priceRank = (v: any): number => {
  if (typeof v === 'number' && isFinite(v)) return v;
  if (typeof v === 'string') {
    const map: Record<string, number> = { 'budget': 1, 'mid-range': 2, 'mid': 2, 'premium': 3, 'luxury': 4 };
    return map[v.trim().toLowerCase()] ?? 2;
  }
  return 2;
};

// Real "open right now" check using the unified opening-hours engine
const isItemOpenNow = (item: any): boolean => {
  try {
    const status = getListingLiveStatus(item);
    if (!status) return false;
    const s = status.status;
    return s === 'open' || s === 'closes_soon' || s === 'ramadan_day' || s === 'ramadan_night';
  } catch {
    return false;
  }
};

export default function ResultPage() {
  const { setView, pushView, activeCategory, setActiveItem, setOmitGoogleImage, setModalOpen, addExploredCategory, filters, setFilter, quizAnswers, archetype, secondaryArchetype, activeSubCategory, sportIntent, setQuizAnswer, clearCategoryProfile, context } = useExploreStore();
  const { city, neighborhood, setCity } = useParameterStore();
  
  const { param1, param2, param3 } = useParams<{ param1?: string; param2?: string; param3?: string }>();
  const location = useLocation();
  const { t } = useTranslation();
  const { lang, lp, navigateLang } = useLangPath();

  const activeFeatureSlug = useMemo(() => {
    const params = new URLSearchParams(location.search);
    return param3 || params.get('feature') || params.get('intent') || params.get('tag') || null;
  }, [param3, location.search]);

  const activeSearchIntent = useMemo(() => {
    if (!activeFeatureSlug) return null;
    return getSearchIntent(activeCategory || 'sleep', activeFeatureSlug, lang);
  }, [activeFeatureSlug, activeCategory, lang]);

  const popularIntents = useMemo(() => {
    return getCityPopularIntents(city || 'agadir', activeCategory || 'sleep', lang);
  }, [city, activeCategory, lang]);

  const handleSelectIntent = (intentSlug: string | null) => {
    const currentCity = (city || 'agadir').toLowerCase();
    const currentCat = activeCategory || 'sleep';

    if (!intentSlug || intentSlug === activeFeatureSlug) {
      navigateLang(`/finder/${currentCity}/${currentCat}`);
    } else {
      navigateLang(`/finder/${currentCity}/${currentCat}/${intentSlug}`);
    }
  };

  const currentCityName = useMemo(() => {
    return city ? (cityMap[city]?.name || city) : 'Marrakech';
  }, [city]);

  const { toggleBookmark, isBookmarked } = useSavedStore();
  const navigate = useNavigate();

  const stayFitSelectedBubbles = useStayFitStore((s) => s.selectedBubbles);
  const stayFitQuickCheckMode = useStayFitStore((s) => s.quickCheckMode);
  const stayFitAnswers = useStayFitStore((s) => s.answers);
  const stayFitCompletedAt = useStayFitStore((s) => s.completedAt);

  const hasStayFitProfile = useMemo(
    () =>
      activeCategory === 'sleep' &&
      hasActiveStayFitProfile({
        answers: stayFitAnswers,
        completedAt: stayFitCompletedAt,
      }),
    [activeCategory, stayFitAnswers, stayFitCompletedAt]
  );

  const stayFitProfileInput = useMemo(
    () =>
      getStayFitProfileInput({
        selectedBubbles: stayFitSelectedBubbles,
        quickCheckMode: stayFitQuickCheckMode,
        answers: stayFitAnswers,
      }),
    [stayFitSelectedBubbles, stayFitQuickCheckMode, stayFitAnswers]
  );

  const stayFitCopy = useMemo(() => getStayFitUiCopy(lang), [lang]);
  
  const [visibleCount, setVisibleCount] = useState(5);
  const [showFilters, setShowFilters] = useState(false);
  const [showLocationModal, setShowLocationModal] = useState(false);
  const hasActiveQuizAnswers = useMemo(
    () =>
      Object.values(quizAnswers).some((val) =>
        Array.isArray(val) ? val.length > 0 : Boolean(val)
      ),
    [quizAnswers]
  );

  const [sortBy, setSortBy] = useState<'match' | 'smart' | 'rating' | 'verified' | 'price_low' | 'price_high' | 'distance'>(() => {
    if (filters.sortBy === 'distance') return 'distance';
    if (hasActiveQuizAnswers || hasStayFitProfile) return 'match';
    return 'smart';
  });
  const [expandedWhyId, setExpandedWhyId] = useState<string | null>(null);
  const [editingQuestionId, setEditingQuestionId] = useState<string | null>(null);
  const [showActiveDetails, setShowActiveDetails] = useState(false);

  useEffect(() => {
    if (filters.sortBy === 'distance') {
      setSortBy('distance');
    } else if ((hasActiveQuizAnswers || hasStayFitProfile) && sortBy === 'smart') {
      setSortBy('match');
    } else if (!hasActiveQuizAnswers && !hasStayFitProfile && sortBy === 'match') {
      setSortBy('smart');
    }
  }, [filters.sortBy, hasActiveQuizAnswers, hasStayFitProfile]);

  // Hide the header close icon while any popup is open — only ONE close icon visible at a time
  useEffect(() => {
    setModalOpen(showLocationModal || showFilters);
  }, [showLocationModal, showFilters, setModalOpen]);

  // Reset pagination when category, city, or filters change
  useEffect(() => {
    setVisibleCount(5);
  }, [activeCategory, city, neighborhood, filters, quizAnswers, sortBy]);

  const nonTouristicAreas = useMemo(() => {
    return new Set(
      getAreasByCityBase(city || 'marrakech')
        .filter(a => a.tourismStatus === 'Non-touristic')
        .map(a => a.areaVillage.toLowerCase())
    );
  }, [city]);

  const handleEditVibe = (questionId?: string) => {
    const urlParams = new URLSearchParams(window.location.search);
    urlParams.delete('start');
    const target = activeCategory === 'things-to-do' && !activeSubCategory ? 'subcategory' : 'quiz';
    urlParams.set('view', target);
    setView(target as any);
    navigate(`${window.location.pathname}?${urlParams.toString()}`);
  };

  useEffect(() => {
    if (activeCategory) addExploredCategory(activeCategory);
  }, [activeCategory, addExploredCategory]);

  const focusMap: Record<string, string> = {
    'food': 'eat', 'things-to-do': 'things', 'experiences': 'things', 'sleep': 'sleep', 'cities': 'things', 'shopping': 'shopping'
  };
  const focusKey = focusMap[activeCategory || 'cities'] || 'things';
  const targetCityKey = (city || 'marrakech').toLowerCase();

  const [loadedCityListings, setLoadedCityListings] = useState<any[]>(
    () => getCachedCityListings(targetCityKey, focusKey) ?? []
  );
  const [isLoadingListings, setIsLoadingListings] = useState<boolean>(
    () => getCachedCityListings(targetCityKey, focusKey) === null
  );

  useEffect(() => {
    const cached = getCachedCityListings(targetCityKey, focusKey);
    if (cached !== null) {
      setLoadedCityListings(cached);
      setIsLoadingListings(false);
      return;
    }
    let cancelled = false;
    setIsLoadingListings(true);
    loadCityListings(targetCityKey, focusKey)
      .then((items) => {
        if (!cancelled) {
          setLoadedCityListings(items);
          setIsLoadingListings(false);
        }
      })
      .catch(() => {
        if (!cancelled) {
          setLoadedCityListings([]);
          setIsLoadingListings(false);
        }
      });
    return () => {
      cancelled = true;
    };
  }, [targetCityKey, focusKey]);

  const citySlugMap = useMemo(
    () => buildCitySlugMap(loadedCityListings, targetCityKey),
    [loadedCityListings, targetCityKey]
  );

  const realListings = useMemo(() => {
    let listings = loadedCityListings;

    if (neighborhood) {
      const selectedHood = String(neighborhood).toLowerCase().trim();
      listings = listings.filter(item => {
        const itemHood = String(item.neighborhood || '').toLowerCase().trim();
        const cityName = String(cityMap[item.city]?.name || '').toLowerCase().trim();
        return itemHood === selectedHood || 
               cityName === selectedHood ||
               itemHood.includes(selectedHood) ||
               selectedHood.includes(itemHood);
      });
    }

    // Filter by high-intent search feature if selected from URL or tag bar
    if (activeSearchIntent) {
      const intentFiltered = listings.filter(item => doesListingMatchIntent(item, activeSearchIntent));
      if (intentFiltered.length > 0) {
        listings = intentFiltered;
      }
    }

    if (activeCategory === 'things-to-do' && activeSubCategory) {
      listings = listings.filter(item => {
        const tags = (item.tags || []).concat(item.vibeTags || []).map((t: string) => t.toLowerCase());
        const desc = (item.description || '').toLowerCase();
        const title = (item.name || item.title || '').toLowerCase();
        const matchesText = (keywords: string[]) => 
          keywords.some(kw => tags.includes(kw) || desc.includes(kw) || title.includes(kw));

        if (activeSubCategory === 'culture') {
          return matchesText(['culture', 'heritage', 'museum', 'palace', 'history', 'architecture', 'monument', 'historical', 'art']);
        }
        if (activeSubCategory === 'wellness') {
          return matchesText(['wellness', 'spa', 'hammam', 'massage', 'yoga', 'relaxation', 'retreat', 'bath']);
        }
        if (activeSubCategory === 'desert-nature') {
          return matchesText(['desert', 'nature', 'camel', 'dunes', 'oasis', 'gorge', 'valley', 'stargazing', 'camp']);
        }
        if (activeSubCategory === 'photography') {
          return matchesText(['photography', 'viewpoint', 'scenic', 'views', 'instagram', 'photo', 'art', 'craft']);
        }
        if (activeSubCategory === 'social') {
          return matchesText(['social', 'nightlife', 'market', 'lounge', 'music', 'live', 'cooking', 'souk', 'bar', 'drink']);
        }
        if (activeSubCategory === 'sport') {
          const isPracticalItem = matchesText(['gym', 'fitness', 'pool', 'swimming', 'workout', 'yoga', 'movement', 'running', 'combat', 'sports', 'facility']);
          const isExperienceItem = matchesText(['surf', 'kitesurf', 'hiking', 'trekking', 'climbing', 'quad', 'buggy', 'adventure', 'excursion', 'riding']);
          
          if (sportIntent === 'practical') {
            return isPracticalItem;
          } else if (sportIntent === 'experience') {
            return isExperienceItem;
          }
          return isPracticalItem || isExperienceItem;
        }
        return true;
      });
    }

    return listings;
  }, [loadedCityListings, neighborhood, activeCategory, activeSubCategory, sportIntent, nonTouristicAreas, activeSearchIntent]);

  const recommendations = useMemo(() => {
    // Minimum Rating (hard filter) — hides places below the chosen rating,
    // so the slider in the filter panel actually does what it promises
    const minRating = filters.rating || 0;
    let base = minRating > 0
      ? realListings.filter(item => ((item as any).googleRating || (item as any).rating || 0) >= minRating)
      : realListings;
    // Open Now (hard filter): travelers in-country RIGHT NOW need places currently open
    if (filters.isOpenNow) {
      base = base.filter(isItemOpenNow);
    }
    const scored = base.map(item => {
      let matchScore = 0;
      let totalCriteria = 0;
      // Why-this-matched transparency: pretty labels of quiz answers this place matched on
      const matchedTags: string[] = [];
      const missedTags: string[] = [];

      if (archetype) {
        totalCriteria += 2;
        if (item.archetypeAffinity?.includes(archetype)) {
          matchScore += 2;
        } else if (secondaryArchetype && item.archetypeAffinity?.includes(secondaryArchetype)) {
          matchScore += 1;
        }
      }

      if (filters.hasPool) { totalCriteria++; if (item.hasPool) matchScore++; }
      if (filters.isVegetarian) { totalCriteria++; if ((item as any).isVegetarianFriendly) matchScore++; }
      if (filters.isHalal) { totalCriteria++; if ((item as any).isHalal) matchScore++; }
      if (filters.isVerified) { totalCriteria++; if ((item as any).isVerified) matchScore++; }
      if (filters.isFixedPrice) { totalCriteria++; if ((item as any).pricingModel === 'fixed') matchScore++; }
      if (filters.isNoHassle) {
        totalCriteria++;
        // Data-driven "low pressure" signal: fixed-price shops never haggle-hassle.
        // Replaces the old hardcoded 2-shop ID list so every city qualifies.
        if ((item as any).pricingModel === 'fixed') matchScore++;
      }

      // Must-Have Features that were previously stored but never used
      if (filters.servesAlcohol) {
        totalCriteria++;
        if ((item as any).servesAlcohol) matchScore++;
      }
      if (filters.hasAC) {
        totalCriteria++;
        if ((item as any).hasAC) matchScore++;
      }
      if (filters.isKidFriendly) {
        totalCriteria++;
        const kidOk = (item as any).isKidFriendly
          || (Array.isArray(item.vibeTags) && item.vibeTags.some((v: string) => v.toLowerCase().includes('family')));
        if (kidOk) matchScore++;
      }
      if (filters.isWheelchairAccessible) {
        totalCriteria++;
        const accessOk = (item as any).isWheelchairAccessible
          || (Array.isArray(item.vibeTags) && item.vibeTags.some((v: string) => v.toLowerCase().includes('step-free')));
        if (accessOk) matchScore++;
      }
      if (filters.isWorkshop) {
        totalCriteria++;
        const workshopOk = (Array.isArray(item.tags) && item.tags.some((t: string) => t.toLowerCase().includes('workshop')))
          || (Array.isArray((item as any).experienceTypes) && (item as any).experienceTypes.some((t: any) => String(t).toLowerCase().includes('workshop')));
        if (workshopOk) matchScore++;
      }
      if (filters.isLocalFav) {
        totalCriteria++;
        const localFavOk = (Array.isArray(item.tags) && item.tags.some((t: string) => t.toLowerCase().includes('local-favorite')))
          || (Array.isArray(item.vibeTags) && item.vibeTags.some((v: string) => v.toLowerCase().includes('local favorite')));
        if (localFavOk) matchScore++;
      }
      
      if (filters.vibes?.length > 0) {
        // Case-insensitive, word-based matching across all real data fields
        // (tags, vibeTags, amenities, foodStyles, experienceTypes, mealTypes, cuisine)
        const escapeRe = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
        filters.vibes.forEach(vibe => {
          totalCriteria++;
          const v = String(vibe).toLowerCase().replace('a/c', 'ac').replace(/-/g, ' ');
          const words = v.split(' ').filter(Boolean);
          const pool = [
            ...(Array.isArray(item.vibeTags) ? item.vibeTags : []),
            ...(Array.isArray(item.tags) ? item.tags : []),
            ...(Array.isArray((item as any).bestDishes) ? (item as any).bestDishes : []),
            ...(Array.isArray((item as any).amenities) ? (item as any).amenities : []),
            ...(Array.isArray((item as any).foodStyles) ? (item as any).foodStyles : []),
            ...(Array.isArray((item as any).experienceTypes) ? (item as any).experienceTypes : []),
            ...(Array.isArray((item as any).mealTypes) ? (item as any).mealTypes : []),
            ...(Array.isArray((item as any).cuisine) ? (item as any).cuisine : []),
            ...((item as any).hasRooftop ? ['rooftop'] : []),
            String((item as any).locationSummary || ''),
            String(item.neighborhood || ''),
            item.name, item.title, item.type, (item as any).business,
          ].filter(Boolean).map((t: any) => t.toString().toLowerCase());
          const matched = words.length > 0 && words.every(w =>
            pool.some(t => t === w || new RegExp(`\\b${escapeRe(w)}\\b`).test(t))
          );
          if (matched) matchScore++;
        });
      }

      Object.entries(quizAnswers).forEach(([questionId, answerValue]) => {
        if (!answerValue || (Array.isArray(answerValue) && answerValue.length === 0)) return;
        
        const answers = Array.isArray(answerValue) ? answerValue : [answerValue];
        // Weighted scoring tiers (declared on each question in questions.ts):
        // hard = non-negotiable (gains 3, penalizes 2 on a confirmed miss),
        // strong = 2x signal, soft = 1x normal weight (default)
        const weightTier = getQuizWeightForQuestionId(questionId);
        const weightGain = weightTier === 'hard' ? 3 : weightTier === 'strong' ? 2 : 1;
        const missPenalty = weightTier === 'hard' ? -2 : 0;
        
        answers.forEach(answerId => {
            if (!answerId) return;
            totalCriteria += weightGain;

            // Decision-tree answers (Things To Do & Food & Drink) score against
            // their structured filter evaluators
            if (FOOD_TREE_OPTION_IDS.has(String(answerId))) {
              const foodResult = evaluateFoodQuizAnswer(item, String(answerId));
              if (foodResult === 'match') {
                matchScore += weightGain;
                matchedTags.push(getQuizOptionLabel(questionId, answerId, lang));
              } else if (foodResult === 'miss') {
                matchScore += missPenalty;
                missedTags.push(getQuizOptionLabel(questionId, answerId, lang));
              } else {
                totalCriteria -= weightGain;
              }
              return;
            }
            if (THINGS_QUIZ_FILTERS[String(answerId)]) {
              const treeResult = evaluateThingsQuizAnswer(item, String(answerId));
              if (treeResult === 'match') {
                matchScore += weightGain;
                matchedTags.push(getQuizOptionLabel(questionId, answerId, lang));
              } else if (treeResult === 'miss') {
                matchScore += missPenalty;
                missedTags.push(getQuizOptionLabel(questionId, answerId, lang));
              } else {
                // Neutral: the listing data cannot confirm or deny - not counted
                totalCriteria -= weightGain;
              }
              return;
            }
            if (SLEEP_TREE_OPTION_IDS.has(String(answerId))) {
              if (matchesSleepQuizAnswer(item, String(answerId))) {
                matchScore += weightGain;
                matchedTags.push(getQuizOptionLabel(questionId, answerId, lang));
              } else {
                matchScore += missPenalty;
                missedTags.push(getQuizOptionLabel(questionId, answerId, lang));
              }
              return;
            }
            if (SHOP_TREE_OPTION_IDS.has(String(answerId))) {
              if (matchesShopQuizAnswer(item, String(answerId))) {
                matchScore += weightGain;
                matchedTags.push(getQuizOptionLabel(questionId, answerId, lang));
              } else {
                matchScore += missPenalty;
                missedTags.push(getQuizOptionLabel(questionId, answerId, lang));
              }
              return;
            }
            if (questionId === 'base-lifestyle' || questionId === 'ft-style') {
               const tag = getTagForOptionId(answerId);
               // Shops store spending style as the structured priceLevel (canonical shop
               // schema), so quiz budget answers now actually personalize shop rankings
               if ((item as any).priceLevel) {
                 const priceMap: Record<string, string[]> = {
                   'lean': ['budget'],
                   'balanced': ['mid-range'],
                   'premium': ['premium', 'luxury']
                 };
                 const spendMatch = priceMap[tag]?.includes((item as any).priceLevel);
                 if (spendMatch) {
                   matchScore += weightGain;
                   matchedTags.push(getQuizOptionLabel(questionId, answerId, lang));
                 } else {
                   matchScore += missPenalty;
                   missedTags.push(getQuizOptionLabel(questionId, answerId, lang));
                 }
               } else if (item.lifestyle) {
                 const lifeMatch = (item.lifestyle as any).includes(tag);
                 if (lifeMatch) {
                   matchScore += weightGain;
                   matchedTags.push(getQuizOptionLabel(questionId, answerId, lang));
                 } else {
                   matchScore += missPenalty;
                   missedTags.push(getQuizOptionLabel(questionId, answerId, lang));
                 }
               }
               return;
            }
            if (questionId === 'base-group') {
               const tag = getTagForOptionId(answerId);
               if (item.groupTypes?.includes(tag as any)) {
                 matchScore += weightGain;
                 matchedTags.push(getQuizOptionLabel(questionId, answerId, lang));
               }
               return;
            }
            if (questionId === 'food-diet') {
               // Dietary needs are non-negotiable: real boolean fields first, text
               // fallback second. Only penalize when the data confirms a miss.
               const dietId = String(answerId).toLowerCase();
               const dietBool: Record<string, string> = { 'halal': 'isHalal', 'vegetarian': 'isVegetarianFriendly', 'alcohol': 'servesAlcohol' };
               const boolKey = dietBool[dietId];
               const dietValue = boolKey ? (item as any)[boolKey] : undefined;
               const dietMatch = dietValue === true
                 || (Array.isArray(item.vibeTags) && item.vibeTags.some((v: string) => v.toLowerCase().includes(dietId)));
               if (dietMatch) {
                 matchScore += weightGain;
                 matchedTags.push(getQuizOptionLabel(questionId, answerId, lang));
               } else if (dietValue === false) {
                 matchScore += missPenalty;
                 missedTags.push(getQuizOptionLabel(questionId, answerId, lang));
               }
               return;
            }
            if (questionId === 'food-cuisine') {
               const cuisineId = String(answerId).toLowerCase();
               // Structured cuisineTags first (canonical schema), then foodStyles as fallback
               const structuredCuisine = Array.isArray((item as any).cuisineTags)
                 ? (item as any).cuisineTags.map((s: any) => String(s).toLowerCase())
                 : null;
               if (structuredCuisine) {
                 if (structuredCuisine.includes(cuisineId)) {
                   matchScore += weightGain;
                   matchedTags.push(getQuizOptionLabel(questionId, answerId, lang));
                 }
                 return;
               }
               const foodStylesArr = Array.isArray((item as any).foodStyles) ? (item as any).foodStyles.map((s: any) => String(s).toLowerCase()) : [];
               let cuisineMatch = false;
               if (cuisineId === 'moroccan-traditional') {
                 cuisineMatch = foodStylesArr.includes('moroccan') || foodStylesArr.includes('berber');
               } else if (cuisineId === 'international') {
                 cuisineMatch = foodStylesArr.some((s: string) => ['international', 'italian', 'french', 'spanish', 'european', 'asian', 'pizza', 'fusion'].includes(s));
               } else if (cuisineId === 'cafe-pastry') {
                 cuisineMatch = foodStylesArr.some((s: string) => ['cafe', 'bakery', 'patisserie'].includes(s));
               } else if (cuisineId === 'seafood') {
                 cuisineMatch = foodStylesArr.includes('seafood');
               }
               if (cuisineMatch) {
                 matchScore += weightGain;
                 matchedTags.push(getQuizOptionLabel(questionId, answerId, lang));
               }
               return;
            }
            if (questionId === 'sleep-location') {
               // Location feel: match against the real location data on stay listings.
               // Structured locationFeel tag first (canonical schema), then real
               // location fields (nearMedina/locationSummary/neighborhood) as fallback.
               const locId = String(answerId).toLowerCase();
               const structuredFeel = (item as any).locationFeel ? String((item as any).locationFeel).toLowerCase() : null;
               const locSummary = String((item as any).locationSummary || '').toLowerCase();
               const hood = String((item as any).neighborhood || '').toLowerCase();
               let locMatch = false;
               if (structuredFeel) {
                 locMatch = structuredFeel === locId;
               } else {
                 const isMedinaPlace = (item as any).nearMedina === true || locSummary.includes('medina') || hood.includes('medina');
                 const isNaturePlace = ['countryside', 'nature', 'desert', 'mountain', 'oasis', 'agricultural'].some(k => locSummary.includes(k));
                 if (locId.includes('medina')) locMatch = isMedinaPlace;
                 else if (locId === 'countryside' || locId.includes('nature')) locMatch = isNaturePlace;
                 else if (locId === 'ville-nouvelle') locMatch = !isMedinaPlace && !isNaturePlace;
               }
               if (locMatch) {
                 matchScore += weightGain;
                 matchedTags.push(getQuizOptionLabel(questionId, answerId, lang));
               }
               return;
            }

             if (questionId === 'dish-filter') {
               const dishQuery = String(answerId).toLowerCase();
               const dishes = Array.isArray((item as any).bestDishes) ? (item as any).bestDishes.map((d: any) => String(d).toLowerCase()) : [];
               const foodStyles = Array.isArray((item as any).foodStyles) ? (item as any).foodStyles.map((f: any) => String(f).toLowerCase()) : [];
               const desc = String(item.description || '').toLowerCase();
               const name = String(item.name || '').toLowerCase();
               
               // Match against dish name or keywords (e.g. "Tanjia", "Sardines", "Pastilla", "Tagine")
               const queryKeywords = dishQuery.split(/[\s,&-]+/).filter(w => w.length >= 4);
               const matchesKeyword = queryKeywords.some(kw => 
                 dishes.some((d: string) => d.includes(kw)) ||
                 foodStyles.some((f: string) => f.includes(kw)) ||
                 desc.includes(kw) ||
                 name.includes(kw)
               );
               const exactMatch = dishes.some((d: string) => d.includes(dishQuery) || dishQuery.includes(d))
                 || foodStyles.some((f: string) => f.includes(dishQuery) || dishQuery.includes(f))
                 || desc.includes(dishQuery);

               if (matchesKeyword || exactMatch) {
                 matchScore += weightGain * 2;
                 matchedTags.push(`${answerId}`);
               }
               return;
             }

            const tagMap: Record<string, string> = {
              'relaxed': 'relaxed-energy',
              'moderate': 'moderate-energy',
              'active': 'active-energy',
            };

            const answerTag = getTagForOptionId(answerId);
            const targetTag = tagMap[answerTag] || answerTag;
            
            if (item.tags?.includes(targetTag) || item.archetypeAffinity?.includes(targetTag)) {
              matchScore += weightGain;
              matchedTags.push(getQuizOptionLabel(questionId, answerId, lang));
            } else {
              const vibeTags = Array.isArray(item.vibeTags) ? item.vibeTags : [];
              const foodStyles = Array.isArray((item as any).foodStyles) ? (item as any).foodStyles : [];
              const bestDishes = Array.isArray((item as any).bestDishes) ? (item as any).bestDishes : [];
              const experienceTypes = Array.isArray((item as any).experienceTypes) ? (item as any).experienceTypes : [];
              const mealTypes = Array.isArray((item as any).mealTypes) ? (item as any).mealTypes : [];
              const amenities = Array.isArray((item as any).amenities) ? (item as any).amenities : [];

              const searchableText = [
                item.name, item.title, item.description, item.type, item.category, (item as any).cuisine,
                String((item as any).neighborhood || ''), String((item as any).locationSummary || ''),
                ...vibeTags, ...foodStyles, ...bestDishes, ...experienceTypes, ...mealTypes, ...amenities
              ].filter(Boolean).map((t: any) => t.toString().toLowerCase());
              
              const answerParts = answerId.toString().toLowerCase().split('-')
                .filter((part: string) => part.length >= 4 && !QUIZ_STOP_WORDS.has(part));
              const hasMatch = answerParts.length > 0
                ? answerParts.some((part: string) => searchableText.some((text: string) => text.includes(part)))
                : searchableText.some((text: string) => text.includes(answerId.toString().toLowerCase()));
              if (hasMatch) {
                matchScore += weightGain;
                matchedTags.push(getQuizOptionLabel(questionId, answerId, lang));
              }
            }
        });
      });

      // Clamp so hard-filter penalties can never push the score below 0
      const matchPercentage = totalCriteria > 0
        ? Math.max(0, Math.min(100, Math.round((matchScore / totalCriteria) * 100)))
        : 100;
      
      let openBoost = 0;
      const boostStatus = getListingLiveStatus(item);
      if (boostStatus) {
        const statusVal = boostStatus.status;
        if (statusVal === 'open' || statusVal === 'ramadan_day' || statusVal === 'ramadan_night') {
          openBoost = 20;
        } else if (statusVal === 'closes_soon') {
          openBoost = 10;
        } else if (statusVal === 'closed' || statusVal === 'friday_prayer' || statusVal === 'holiday') {
          openBoost = -10;
        } else {
          openBoost = 0;
        }
      } else {
        // Unknown opening hours rank between closed and confirmed-open,
        // so "open now" places stay ahead of places with no hours data
        openBoost = 5;
      }

      const sortedScore = matchPercentage + openBoost;
      return { ...item, matchPercentage, sortedScore, matchReasons: matchedTags.slice(0, 4), matchMisses: missedTags.slice(0, 2) };
    });

    const hasUserGps = Boolean(context?.userLocation?.coordinates);
    const referenceCoords =
      context?.userLocation?.coordinates ||
      (city && cityMap[city] && typeof cityMap[city].lat === 'number' && typeof cityMap[city].lon === 'number'
        ? [cityMap[city].lat, cityMap[city].lon]
        : null);

    const scoredWithDistance = scored.map((item: any) => {
      let distanceM: number | null = null;
      const itemCoords = extractListingCoords(item);
      if (referenceCoords && itemCoords) {
        distanceM = haversineM(
          { lat: referenceCoords[0], lng: referenceCoords[1] },
          itemCoords
        );
      }
      return {
        ...item,
        distanceM,
        distanceOrigin: hasUserGps ? ('gps' as const) : ('center' as const),
      };
    });

    if (sortBy === 'match') {
      return [...scoredWithDistance].sort((a: any, b: any) => {
        if (activeCategory === 'sleep' && hasStayFitProfile) {
          const fitA = evaluateStayFit(a, stayFitProfileInput, { includeAlternatives: false });
          const fitB = evaluateStayFit(b, stayFitProfileInput, { includeAlternatives: false });
          const scoreA = fitA.confirmedCount > 0 ? fitA.matchPercent : (a.matchPercentage ?? 0);
          const scoreB = fitB.confirmedCount > 0 ? fitB.matchPercent : (b.matchPercentage ?? 0);
          if (scoreB !== scoreA) return scoreB - scoreA;
        }
        const pctDiff = (b.matchPercentage ?? 0) - (a.matchPercentage ?? 0);
        if (pctDiff !== 0) return pctDiff;
        return b.sortedScore - a.sortedScore;
      });
    } else if (sortBy === 'distance') {
      return [...scoredWithDistance].sort((a: any, b: any) => {
        if (a.distanceM !== null && b.distanceM !== null) return a.distanceM - b.distanceM;
        if (a.distanceM !== null) return -1;
        if (b.distanceM !== null) return 1;
        return b.sortedScore - a.sortedScore;
      });
    } else if (sortBy === 'rating') {
      return [...scoredWithDistance].sort((a, b) => ((b as any).googleRating || (b as any).rating || 0) - ((a as any).googleRating || (a as any).rating || 0));
    } else if (sortBy === 'verified') {
      return [...scoredWithDistance].sort((a, b) => ((b as any).isVerified ? 1 : 0) - ((a as any).isVerified ? 1 : 0));
    } else if (sortBy === 'price_low') {
      return [...scoredWithDistance].sort((a: any, b: any) => {
        const pA = a.priceMultiplier !== undefined ? priceRank(a.priceMultiplier) : priceRank(a.priceLevel);
        const pB = b.priceMultiplier !== undefined ? priceRank(b.priceMultiplier) : priceRank(b.priceLevel);
        return pA - pB;
      });
    } else if (sortBy === 'price_high') {
      return [...scoredWithDistance].sort((a: any, b: any) => {
        const pA = a.priceMultiplier !== undefined ? priceRank(a.priceMultiplier) : priceRank(a.priceLevel);
        const pB = b.priceMultiplier !== undefined ? priceRank(b.priceMultiplier) : priceRank(b.priceLevel);
        return pB - pA;
      });
    }

    return scoredWithDistance.sort((a, b) => b.sortedScore - a.sortedScore);
  }, [realListings, filters, quizAnswers, archetype, secondaryArchetype, sortBy, context, city, lang, activeCategory, hasStayFitProfile, stayFitProfileInput]);

  // Smart closest-match relaxation when strict quiz answers yield < 3 exact matches
  const relaxationInfo = useMemo(() => {
    if (!hasActiveQuizAnswers || recommendations.length === 0) return null;
    return partitionWithSmartRelaxation(recommendations, quizAnswers, lang, 3);
  }, [hasActiveQuizAnswers, recommendations, quizAnswers, lang]);

  useEffect(() => {
    if (relaxationInfo?.shouldShowClosest && relaxationInfo.relaxedCriterion) {
      trackEvent('zero_match_relaxed', {
        category: activeCategory || 'unknown',
        city: city || 'marrakech',
        exact_count: relaxationInfo.exact.length,
        closest_count: relaxationInfo.closest.length,
        relaxed_question_id: relaxationInfo.relaxedCriterion.questionId,
      });
    }
  }, [
    relaxationInfo?.shouldShowClosest,
    relaxationInfo?.exact.length,
    relaxationInfo?.closest.length,
    relaxationInfo?.relaxedCriterion?.questionId,
    activeCategory,
    city,
  ]);

  // Per-answer quick edit: every quiz answer as an editable pill, so adjusting
  // one answer never requires retaking the whole quiz
  const quizAnswerPills = useMemo(() => {
    const pills: { questionId: string; label: string; question: QuizQuestion; onRemove: () => void }[] = [];
    const allQuestions = getAllQuizQuestions();
    Object.entries(quizAnswers).forEach(([questionId, answerValue]) => {
      if (!answerValue || (Array.isArray(answerValue) && answerValue.length === 0)) return;
      const rawQuestion = allQuestions.find(q => q.id === questionId);
      if (!rawQuestion) return;
      const question = translateQuizQuestion(rawQuestion, lang);
      const ids = Array.isArray(answerValue) ? answerValue : [answerValue];
      const labels = ids.map((id: any) => getQuizOptionLabel(questionId, String(id), lang)).join(' + ');
      pills.push({
        questionId,
        label: labels,
        question,
        onRemove: () => {
          // Decision-tree: removing a Root answer also drops old branch follow-ups
          if (BRANCH_ROOT_IDS.has(questionId)) {
            const cleaned = { ...quizAnswers };
            getFollowUpIdsForRoot(questionId).forEach(id => delete cleaned[id]);
            useExploreStore.setState({ quizAnswers: cleaned });
          }
          setQuizAnswer(questionId, Array.isArray(answerValue) ? [] : null);
          trackEvent('quiz_quick_edit', {
            category: activeCategory || 'unknown',
            question_id: questionId,
            action: 'remove',
          });
          // Also clear auto-filters that came from this answer
          if (questionId === 'base-group') setFilter('isKidFriendly', false);
          if (questionId === 'food-diet') setFilter('isHalal', false);
        },
      });
    });
    return pills;
  }, [quizAnswers, setQuizAnswer, setFilter, lang, activeCategory]);

  const handleViewDetails = async (itemId: string, itemIdx?: number) => {
    setOmitGoogleImage((itemIdx !== undefined ? itemIdx : 0) >= 5);
    setActiveItem(itemId);
    // Things To Do opens the dedicated named page (/things/:city/:slug)
    if (activeCategory === 'things-to-do') {
      const loadedItem = loadedCityListings.find((entry) => String(entry?.id) === String(itemId));
      let activitySlug = loadedItem?.slug;
      if (!activitySlug) {
        const mod = await import('../../things-to-do');
        activitySlug = mod.getActivityById(itemId)?.slug || itemId;
      }
      navigateLang(`/things/${targetCityKey}/${activitySlug}`);
      return;
    }
    // Eat / Sleep / Shopping open their own name-based place page
    // (/place/:city/:category/:place-name) — shareable + indexable
    const placeCategory = normalizePlaceCategory(activeCategory);
    if (placeCategory) {
      const slugEntry = citySlugMap.get(String(itemId));
      if (slugEntry) {
        navigateLang(buildPlaceUrl(slugEntry.city || targetCityKey, placeCategory, slugEntry.slug));
        return;
      }
      const mod = await import('../../listings/placeRoutes');
      const placeUrl = mod.getPlaceUrlById(placeCategory, itemId);
      if (placeUrl) {
        navigateLang(placeUrl);
        return;
      }
    }
    // Fallback: legacy in-app detail view
    pushView('detail');
    navigateLang(`/finder/${targetCityKey}/${itemId}`);
  };

  // Every active filter as a removable pill — powers the tile preview AND the pill row,
  // so no active filter can ever be invisible once the filter window closes
  const activeFilterPills = useMemo(() => {
    const pills: { key: string; label: string; onRemove: () => void }[] = [];
    if (filters.isVegetarian) pills.push({ key: 'isVegetarian', label: `🥗 ${t('results.filterChips.vegetarian', { defaultValue: 'Vegetarian' })}`, onRemove: () => setFilter('isVegetarian', false) });
    if (filters.isHalal) pills.push({ key: 'isHalal', label: `🌙 ${t('results.filterChips.halal', { defaultValue: 'Halal' })}`, onRemove: () => setFilter('isHalal', false) });
    if (filters.servesAlcohol) pills.push({ key: 'servesAlcohol', label: `🍷 ${t('results.filterChips.servesAlcohol', { defaultValue: 'Serves Alcohol' })}`, onRemove: () => setFilter('servesAlcohol', false) });
    if (filters.hasPool) pills.push({ key: 'hasPool', label: `🏊 ${t('results.filterChips.pool', { defaultValue: 'Pool' })}`, onRemove: () => setFilter('hasPool', false) });
    if (filters.hasAC) pills.push({ key: 'hasAC', label: `❄️ ${t('results.filterChips.ac', { defaultValue: 'A/C' })}`, onRemove: () => setFilter('hasAC', false) });
    if (filters.isVerified) pills.push({ key: 'isVerified', label: `🛡️ ${t('results.filterChips.verified', { defaultValue: 'Verified' })}`, onRemove: () => setFilter('isVerified', false) });
    if (filters.isFixedPrice) pills.push({ key: 'isFixedPrice', label: `🏷️ ${t('results.filterChips.fixedPrice', { defaultValue: 'Fixed Price' })}`, onRemove: () => setFilter('isFixedPrice', false) });
    if (filters.isNoHassle) pills.push({ key: 'isNoHassle', label: `😌 ${t('results.filterChips.lowPressure', { defaultValue: 'Low Pressure' })}`, onRemove: () => setFilter('isNoHassle', false) });
    if (filters.isKidFriendly) pills.push({ key: 'isKidFriendly', label: `👶 ${t('results.filterChips.kidFriendly', { defaultValue: 'Kid Friendly' })}`, onRemove: () => setFilter('isKidFriendly', false) });
    if (filters.isWheelchairAccessible) pills.push({ key: 'isWheelchairAccessible', label: `♿ ${t('results.filterChips.accessible', { defaultValue: 'Accessible' })}`, onRemove: () => setFilter('isWheelchairAccessible', false) });
    if (filters.isOpenNow) pills.push({ key: 'isOpenNow', label: `🕐 ${t('results.filterChips.openNow', { defaultValue: 'Open Now' })}`, onRemove: () => setFilter('isOpenNow', false) });
    if (filters.rating > 0) pills.push({ key: 'rating', label: `⭐ ${filters.rating}★+`, onRemove: () => setFilter('rating', 0) });
    (filters.vibes || []).forEach((vibe: string) => {
      const tagInfo = TAG_REGISTRY[vibe];
      pills.push({
        key: `vibe-${vibe}`,
        label: `${tagInfo?.icon ? tagInfo.icon + ' ' : ''}${tagInfo?.label || vibe.replace(/-/g, ' ')}`,
        onRemove: () => setFilter('vibes', (filters.vibes || []).filter((v: string) => v !== vibe)),
      });
    });
    return pills;
  }, [filters, setFilter, t]);

  const clearAllFilters = () => {
    setFilter('isOpenNow', false);
    setFilter('vibes', []);
    setFilter('rating', 0);
    setFilter('isVegetarian', false);
    setFilter('isHalal', false);
    setFilter('servesAlcohol', false);
    setFilter('hasPool', false);
    setFilter('hasAC', false);
    setFilter('isVerified', false);
    setFilter('isFixedPrice', false);
    setFilter('isNoHassle', false);
    setFilter('isKidFriendly', false);
    setFilter('isWheelchairAccessible', false);
    if (activeCategory) {
      clearCategoryProfile(activeCategory);
      trackEvent('quiz_profile_reset', { category: activeCategory, city: city || 'marrakech' });
    } else {
      useExploreStore.setState({ quizAnswers: {} });
    }
  };

  if (isLoadingListings) return (
    <div className="py-12 px-4 sm:px-6 max-w-5xl mx-auto space-y-6 animate-pulse">
      <div className="h-36 rounded-3xl bg-[#F2E9DA]/80 border border-[#E9E1D4]" />
      <div className="space-y-4">
        {[0, 1, 2].map((skeletonIdx) => (
          <div
            key={skeletonIdx}
            className="h-48 rounded-2xl bg-[#FAF6EE] border border-[#E9E1D4]"
          />
        ))}
      </div>
    </div>
  );

  const isCityDataEmpty = realListings.length === 0 && !filters.hasPool && !filters.isVegetarian && !filters.isHalal && !filters.isVerified;

  if (isCityDataEmpty) return (
    <div className="py-20 px-6 max-w-5xl mx-auto space-y-12">
      <div className="mb-8">
        <LocationPicker />
      </div>
      
      <div className="p-20 text-center text-stone-500 bg-white rounded-[40px] border border-stone-100 shadow-sm">
        <Sparkles className="w-12 h-12 mx-auto mb-4 opacity-20" />
        <h3 className="text-xl font-bold text-stone-900 mb-2">{t('results.curatingCity', { city: (city || '').replace('_', ' ') })}</h3>
        <p className="mb-8">{t('results.curatingDesc')}</p>
        <button 
          onClick={() => {
            setCity('marrakech');
            const cat = activeCategory || 'sleep';
            navigateLang(`/finder/marrakech/${cat}${location.search}`);
          }} 
          className="px-6 py-3 bg-[#C2613C] text-white rounded-xl font-bold uppercase tracking-widest text-[10px] hover:bg-[#C2613C]/90 cursor-pointer"
        >
          {t('results.exploreMarrakech')}
        </button>
      </div>
    </div>
  );

  if (recommendations.length === 0) return (
    <div className="py-20 px-6 max-w-5xl mx-auto space-y-12">
      <div className="mb-8">
        <LocationPicker />
      </div>
      
      <div className="p-20 text-center text-stone-500 bg-white rounded-[40px] border border-stone-100 shadow-sm">
        <Sparkles className="w-12 h-12 mx-auto mb-4 opacity-20" />
        <h3 className="text-xl font-bold text-stone-900 mb-2">{t('results.noMatchesTitle')}</h3>
        <p className="mb-8">{t('results.noMatchesDesc')}</p>
        <button onClick={() => handleEditVibe()} className="px-6 py-3 bg-stone-900 text-white rounded-xl font-bold uppercase tracking-widest text-[10px]">
          {t('results.editVibeChoices')}
        </button>
      </div>
    </div>
  );

  const resultSeoBundle = useMemo(() => {
    const cityKey = (city || 'marrakech').toLowerCase();
    const c = (activeCategory || 'sleep').toLowerCase();
    const segment: BrowseSegment =
      c === 'food' || c === 'eat'
        ? 'food'
        : c === 'sleep' || c === 'stay'
          ? 'sleep'
          : c === 'shopping' || c === 'shop'
            ? 'shopping'
            : 'things-to-do';

    if (activeSearchIntent) {
      return buildSearchIntentSeo({
        intent: activeSearchIntent,
        cityLabel: currentCityName,
        cityKey,
        category: segment,
        lang,
      });
    }
    return buildBrowseSeo({
      cityLabel: currentCityName,
      cityKey,
      segment,
      lang,
    });
  }, [activeSearchIntent, currentCityName, city, activeCategory, lang]);

  const hasQueryDuplicateParams = useMemo(() => {
    const sp = new URLSearchParams(location.search);
    return (
      sp.has('start') ||
      sp.has('view') ||
      sp.has('dish') ||
      sp.has('souvenir') ||
      sp.has('feature') ||
      sp.has('intent') ||
      sp.has('tag')
    );
  }, [location.search]);

  return (
    <div className="bg-[#FAF7F2] min-h-screen pb-16 font-sans text-stone-800">
      <SEO
        title={resultSeoBundle.title}
        description={resultSeoBundle.description}
        canonical={resultSeoBundle.canonical}
        schemaType={resultSeoBundle.schemaType}
        schemaData={resultSeoBundle.schemaData}
        noIndex={hasQueryDuplicateParams}
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 pb-8">

        {/* ─── Compact Header Zone ─────────────────────────────── */}
        <div className="flex items-center gap-4 mb-3">
          <div className="w-14 h-14 rounded-2xl overflow-hidden shrink-0 border border-[#EAE1D3] shadow-sm">
            <img src={getHeroImage(activeCategory)} alt="" className="w-full h-full object-cover" loading="eager" {...({ fetchPriority: 'high' } as any)} />
          </div>
          <div className="min-w-0">
            <h1 className="font-serif text-xl sm:text-2xl text-stone-900 tracking-tight leading-tight truncate">
              {activeSearchIntent ? (
                <span>{activeSearchIntent.headerTitle(currentCityName)}</span>
              ) : (
                <span>{t('results.placesFoundIn')} <span className="text-[#C2613C]">{currentCityName}</span></span>
              )}
            </h1>
            <p className="text-stone-500 text-xs font-medium mt-0.5">
              {activeSearchIntent ? (
                <span>{t('results.handpickedFor')} <strong className="text-stone-700">{activeSearchIntent.label}</strong> · <span className="font-bold text-stone-700">{t('results.placesCount', { count: recommendations.length })}</span></span>
              ) : (
                <span>{t('results.handpickedFromQuiz')} · <span className="font-bold text-stone-700">{t('results.placesCount', { count: recommendations.length })}</span></span>
              )}
            </p>
          </div>
        </div>

        {/* ─── "People Also Search For" Tag Bar (Scrollable via touch & mouse drag with arrow) ─── */}
        <PeopleSearchForBar
          popularIntents={popularIntents}
          activeFeatureSlug={activeFeatureSlug}
          onSelectIntent={handleSelectIntent}
        />

        {/* Preferences Control Strip Bar */}
        <div className="relative z-30 mx-4 md:mx-8 mt-5 mb-6 bg-white/95 backdrop-blur-md rounded-2xl p-2 border border-[#E7DFD3] shadow-md flex flex-col md:flex-row items-center justify-between gap-3">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 w-full md:flex-1 relative">
              {/* City Selector Tile */}
              <button
                type="button"
                onClick={() => {
                  setShowLocationModal(!showLocationModal);
                }}
                className="flex items-center gap-3 px-3 py-2 rounded-xl hover:bg-[#FAF7F2] transition-colors cursor-pointer border border-transparent hover:border-[#E8E0D2] text-left w-full"
              >
                <div className="w-8 h-8 rounded-full bg-[#FAF3EA] flex items-center justify-center shrink-0 text-[#C2613C]">
                  <MapPin className="w-4 h-4" />
                </div>
                <div className="text-left min-w-0 flex-1">
                  <div className="text-[10px] font-bold uppercase tracking-wider text-stone-400">{t('results.cityLabel')}</div>
                  <div className="font-bold text-stone-900 text-sm flex items-center justify-between gap-1 truncate">
                    <span className="truncate">{currentCityName}</span>
                    <ChevronDown className={cn("w-3.5 h-3.5 text-stone-400 shrink-0 transition-transform", showLocationModal && "rotate-180")} />
                  </div>
                </div>
              </button>

              {/* Filters Tile (Animated Catchy Pulse) */}
              <button
                type="button"
                onClick={() => {
                  setShowFilters(true);
                  setShowLocationModal(false);
                }}
                className={cn(
                  "relative flex items-center gap-3 px-3 py-2 rounded-xl transition-all cursor-pointer text-left w-full border",
                  showFilters
                    ? "bg-[#FAF3EA] border-[#C2613C]/40 shadow-sm"
                    : "bg-white hover:bg-[#FAF7F2] border-amber-300/60 shadow-xs catchy-filter-pulse hover:border-[#C2613C]"
                )}
              >
                <div className="relative w-8 h-8 rounded-full bg-gradient-to-br from-[#FAF3EA] to-[#F5E6D3] flex items-center justify-center shrink-0 text-[#C2613C] shadow-2xs">
                  <SlidersHorizontal className="w-4 h-4" />
                  {/* Catchy animated amber ping badge */}
                  <span className="absolute -top-0.5 -right-0.5 flex h-2.5 w-2.5">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-amber-500 ring-1 ring-white"></span>
                  </span>
                </div>
                <div className="text-left min-w-0 flex-1">
                  <div className="flex items-center gap-1.5">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-amber-700">{t('results.moreFilters')}</span>
                    <span className="text-[9px] font-extrabold uppercase px-1.5 py-0.2 text-amber-800 bg-amber-100/90 rounded-full">
                      {t('results.customize')}
                    </span>
                  </div>
                  <div className="font-bold text-stone-900 text-sm flex items-center gap-2">
                    <span>{t('results.priceRatingsAmenities')}</span>
                    {(activeFilterPills.length + quizAnswerPills.length) > 0 && (
                      <span className="text-[10px] font-extrabold bg-[#C2613C] text-white px-2 py-0.5 rounded-full leading-none">
                        {t('results.activeCount', { count: activeFilterPills.length + quizAnswerPills.length })}
                      </span>
                    )}
                  </div>
                </div>
                <ChevronDown className={cn("w-3.5 h-3.5 text-stone-400 shrink-0 transition-transform", showFilters && "rotate-180")} />
              </button>
            </div>

            {/* Sort (moved into the control row) */}
            <div className="w-full md:w-auto shrink-0 flex items-center gap-2 text-xs text-stone-600 bg-[#FAF7F2] border border-[#E5DDD0] rounded-xl px-4 py-2.5">
              <span className="text-stone-400 font-medium">{t('results.sortLabel')}</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className="font-bold text-stone-900 bg-transparent outline-none cursor-pointer"
              >
                {(hasActiveQuizAnswers || hasStayFitProfile) && (
                  <option value="match">{t('results.sortBestMatch', { defaultValue: 'Best Match' })}</option>
                )}
                <option value="smart">{t('results.sortSmart')}</option>
                <option value="distance">{t('results.sortDistance')}</option>
                <option value="rating">{t('results.sortRating')}</option>
                <option value="verified">{t('results.sortVerified')}</option>
                <option value="price_low">{t('results.sortPriceLow')}</option>
                <option value="price_high">{t('results.sortPriceHigh')}</option>
              </select>
            </div>
          </div>

        {/* Inline Persistent Profile Quick-Edit Bar (visible whenever quiz answers exist) */}
        {quizAnswerPills.length > 0 && (
          <div className="mx-4 md:mx-8 -mt-3 mb-4 bg-white/95 backdrop-blur-sm border border-[#E5D7C6] rounded-2xl p-3 sm:p-3.5 shadow-2xs space-y-2.5">
            <div className="flex items-center justify-between gap-2 flex-wrap text-xs">
              <div className="flex items-center gap-2 text-stone-700">
                <Sparkles className="w-3.5 h-3.5 text-[#C2613C] shrink-0" />
                <span className="font-bold text-stone-900 tabular-nums">
                  {t('results.exactSummary', {
                    exact: relaxationInfo ? relaxationInfo.exact.length : recommendations.length,
                    total: recommendations.length,
                    defaultValue: `${relaxationInfo ? relaxationInfo.exact.length : recommendations.length} of ${recommendations.length} exact matches`,
                  })}
                </span>
              </div>
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => handleEditVibe()}
                  className="font-bold text-[#C2613C] hover:text-[#A84926] transition-colors cursor-pointer min-h-[32px] px-1.5"
                >
                  {t('results.editQuiz', { defaultValue: 'Edit quiz' })}
                </button>
                <span className="text-stone-300" aria-hidden="true">·</span>
                <button
                  type="button"
                  onClick={() => {
                    if (activeCategory) {
                      clearCategoryProfile(activeCategory);
                      trackEvent('quiz_profile_reset', { category: activeCategory, city: city || 'marrakech' });
                    } else {
                      useExploreStore.setState({ quizAnswers: {} });
                    }
                    setEditingQuestionId(null);
                  }}
                  className="font-semibold text-stone-500 hover:text-[#C2613C] transition-colors cursor-pointer min-h-[32px] px-1"
                >
                  {t('results.resetProfile', { defaultValue: 'Reset' })}
                </button>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {quizAnswerPills.map((pill) => (
                <div key={pill.questionId} className="relative">
                  <div
                    onClick={() => setEditingQuestionId(editingQuestionId === pill.questionId ? null : pill.questionId)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setEditingQuestionId(editingQuestionId === pill.questionId ? null : pill.questionId);
                      }
                    }}
                    className={cn(
                      "px-3 py-1.5 bg-[#FAF3EA] border rounded-full text-xs font-bold text-stone-800 inline-flex items-center gap-1.5 cursor-pointer transition-all min-h-[36px]",
                      editingQuestionId === pill.questionId
                        ? "border-[#C2613C] ring-1 ring-[#C2613C]/30"
                        : "border-[#D9CCA8] hover:border-[#C2613C]"
                    )}
                    title={t('results.clickToEditAnswer')}
                  >
                    <span>{pill.label}</span>
                    <ChevronDown className={cn("w-3 h-3 text-stone-400 transition-transform", editingQuestionId === pill.questionId && "rotate-180")} />
                    <button
                      type="button"
                      onClick={(e) => { e.stopPropagation(); pill.onRemove(); }}
                      className="hover:text-[#C2613C] p-0.5 cursor-pointer text-stone-400 ms-0.5"
                      aria-label={`Remove ${pill.label}`}
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </div>

                  {/* Mini-selector: switch this answer and instantly re-score */}
                  <AnimatePresence>
                    {editingQuestionId === pill.questionId && (
                      <motion.div
                        initial={{ opacity: 0, y: -4 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -4 }}
                        onClick={(e) => e.stopPropagation()}
                        className="absolute top-full start-0 mt-1.5 z-40 bg-white rounded-xl shadow-xl border border-[#E7DFD3] p-2 min-w-[230px] max-w-[290px] space-y-1"
                      >
                        <div className="text-[10px] font-black uppercase tracking-wider text-stone-400 px-2 pb-1">{pill.question.question}</div>
                        {pill.question.options.map(opt => {
                          const currentValue = quizAnswers[pill.questionId];
                          const currentIds = Array.isArray(currentValue) ? currentValue : [currentValue];
                          const isSelected = pill.question.multiSelect
                            ? (currentIds || []).includes(opt.id)
                            : currentValue === opt.id;
                          return (
                            <button
                              key={opt.id}
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                if (pill.question.multiSelect) {
                                  const arr = Array.isArray(currentValue) ? [...currentValue] : [];
                                  const next = arr.includes(opt.id) ? arr.filter(v => v !== opt.id) : [...arr, opt.id];
                                  setQuizAnswer(pill.questionId, next);
                                } else {
                                  // Decision-tree: switching a Root drops old branch answers
                                  if (BRANCH_ROOT_IDS.has(pill.questionId) && quizAnswers[pill.questionId] !== opt.id) {
                                    const cleaned = { ...quizAnswers };
                                    getFollowUpIdsForRoot(pill.questionId).forEach(id => delete cleaned[id]);
                                    useExploreStore.setState({ quizAnswers: cleaned });
                                  }
                                  setQuizAnswer(pill.questionId, opt.id);
                                  setEditingQuestionId(null);
                                }
                                trackEvent('quiz_quick_edit', {
                                  category: activeCategory || 'unknown',
                                  question_id: pill.questionId,
                                  action: 'change',
                                  option_id: opt.id,
                                });
                              }}
                              className={cn(
                                "w-full text-start px-3 py-2 rounded-lg text-xs font-bold transition-all flex items-center gap-2 cursor-pointer",
                                isSelected ? "bg-[#C2613C] text-white" : "text-stone-700 hover:bg-[#FAF3EA]"
                              )}
                            >
                              {opt.icon && <span>{opt.icon}</span>}
                              <span className="flex-1">{opt.label}</span>
                              {isSelected && <Check className="w-3.5 h-3.5 shrink-0" />}
                            </button>
                          );
                        })}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Smart Closest-Match Relaxation Banner when strict answers yield < 3 exact matches */}
        {relaxationInfo?.shouldShowClosest && relaxationInfo.relaxedCriterion && (
          <div className="mx-4 md:mx-8 mb-5 px-4 py-3 bg-[#FAF5EC] border border-[#E5D4BA] rounded-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-stone-700">
            <div className="space-y-0.5 min-w-0">
              <div className="font-bold text-stone-900">
                {t('results.closestMatchesHeading', {
                  exact: relaxationInfo.exact.length,
                  defaultValue:
                    relaxationInfo.exact.length === 0
                      ? 'Showing your closest matches'
                      : `Showing ${relaxationInfo.exact.length} exact + closest matches`,
                })}
              </div>
              <p className="text-stone-600 leading-snug">
                {t('results.relaxedNotice', {
                  label: relaxationInfo.relaxedCriterion.label,
                  defaultValue: `Relaxed “${relaxationInfo.relaxedCriterion.label}” first so you still see strong options ranked by % match.`,
                })}
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                const targetId = relaxationInfo.relaxedCriterion!.questionId;
                const val = quizAnswers[targetId];
                if (BRANCH_ROOT_IDS.has(targetId)) {
                  const cleaned = { ...quizAnswers };
                  getFollowUpIdsForRoot(targetId).forEach(id => delete cleaned[id]);
                  useExploreStore.setState({ quizAnswers: cleaned });
                }
                setQuizAnswer(targetId, Array.isArray(val) ? [] : null);
                trackEvent('quiz_quick_edit', {
                  category: activeCategory || 'unknown',
                  question_id: targetId,
                  action: 'relax_remove',
                });
              }}
              className="shrink-0 min-h-[38px] px-3.5 py-2 rounded-full bg-white hover:bg-[#FAF3F0] border border-[#D8C3A5] hover:border-[#C2613C] text-stone-800 hover:text-[#C2613C] font-bold text-xs transition-colors cursor-pointer self-start sm:self-center"
            >
              {t('results.removeConstraint', {
                label: relaxationInfo.relaxedCriterion.label,
                defaultValue: `Remove “${relaxationInfo.relaxedCriterion.label}”`,
              })}
            </button>
          </div>
        )}

        {/* Compact Collapsible Manual Filters Bar (Only when manual filters exist) */}
        {activeFilterPills.length > 0 && (
          <div className="mx-4 md:mx-8 -mt-1 mb-5">
            <div className="flex items-center justify-between text-xs px-3.5 py-2 bg-white/90 backdrop-blur-sm border border-[#E7DFD3] rounded-xl text-stone-600 shadow-2xs">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="inline-flex items-center gap-1.5 font-bold text-stone-800">
                  <Filter className="w-3.5 h-3.5 text-[#C2613C]" />
                  <span>{t('results.activeCriteriaApplied', { count: activeFilterPills.length })}</span>
                </span>
                <span className="text-stone-300 hidden sm:inline">·</span>
                <button
                  type="button"
                  onClick={() => setShowActiveDetails(!showActiveDetails)}
                  className="font-bold text-[#C2613C] hover:text-[#A84926] flex items-center gap-1 cursor-pointer transition-colors"
                >
                  <span>{showActiveDetails ? t('results.hideTags') : t('results.showTags')}</span>
                  <ChevronDown className={cn("w-3 h-3 transition-transform duration-200", showActiveDetails && "rotate-180")} />
                </button>
              </div>

              <button
                type="button"
                onClick={clearAllFilters}
                className="font-bold text-stone-400 hover:text-[#C2613C] transition-colors cursor-pointer text-[11px] shrink-0 ms-2"
              >
                {t('results.clearAll')}
              </button>
            </div>

            <AnimatePresence>
              {showActiveDetails && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.2 }}
                  className="overflow-hidden mt-2"
                >
                  <div className="flex flex-wrap items-center gap-2 p-3 bg-white/95 backdrop-blur-sm rounded-2xl border border-[#EADBCE] shadow-2xs">
                    {activeFilterPills.map((pill) => (
                      <span
                        key={pill.key}
                        className="px-2.5 py-1 bg-white border border-[#E2D4C2] rounded-full text-xs font-medium text-stone-800 flex items-center gap-1.5 shadow-2xs"
                      >
                        <span>{pill.label}</span>
                        <button
                          type="button"
                          onClick={pill.onRemove}
                          className="hover:text-[#C2613C] p-0.5 cursor-pointer text-stone-400"
                          aria-label={`Remove ${pill.label}`}
                        >
                          <X className="w-3 h-3" />
                        </button>
                      </span>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        )}

        {/* Listings Grid */}
        <div className="space-y-4">
          {recommendations.slice(0, visibleCount).map((item, idx) => {
            const isTopPick = idx === 0;

            // Real stored data for this card: live open status & safety level
            let liveStatus: ReturnType<typeof getListingLiveStatus> = null;
            try {
              liveStatus = getListingLiveStatus(item);
            } catch {
              liveStatus = null;
            }

            // Clean numeric % Match badge — ONLY shown when the user has an active quiz profile
            const matchPct = (item as any).matchPercentage as number | undefined;
            const matchTier = typeof matchPct === 'number' ? getTierForScore(matchPct) : 'low';
            const matchBadge = hasActiveQuizAnswers && typeof matchPct === 'number' && matchPct >= 45
              ? matchTier === 'strong'
                ? {
                    pct: matchPct,
                    tierLabel: t('results.tierStrong', { defaultValue: 'Strong' }),
                    cls: 'bg-[#1F5A3B]/10 text-[#1F5A3B] border-[#1F5A3B]/25',
                  }
                : matchTier === 'good'
                  ? {
                      pct: matchPct,
                      tierLabel: t('results.tierGood', { defaultValue: 'Good' }),
                      cls: 'bg-[#C9A84C]/12 text-[#7A5E14] border-[#C9A84C]/35',
                    }
                  : {
                      pct: matchPct,
                      tierLabel: t('results.tierClose', { defaultValue: 'Close' }),
                      cls: 'bg-amber-50 text-amber-800 border-amber-200',
                    }
              : null;

            const personalStayFit = hasStayFitProfile
              ? evaluateStayFit(item, stayFitProfileInput, { includeAlternatives: false })
              : null;

            const rawCardHref = (() => {
              if (activeCategory === 'things-to-do') {
                const activitySlug = (item as any).slug || item.id;
                return `/things/${targetCityKey}/${activitySlug}`;
              }
              const placeCategory = normalizePlaceCategory(activeCategory);
              if (placeCategory) {
                const slugEntry = citySlugMap.get(String(item.id));
                if (slugEntry) {
                  return buildPlaceUrl(slugEntry.city || targetCityKey, placeCategory, slugEntry.slug);
                }
              }
              return `/finder/${targetCityKey}/${item.id}`;
            })();
            const cardHref = lp(rawCardHref);

            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.04, duration: 0.3 }}
                onClick={() => handleViewDetails(item.id, idx)}
                className="group bg-[#FAF6EE] hover:bg-white border border-[#E9E1D4] hover:border-[#D9CCA8] rounded-2xl p-4 sm:p-5 shadow-2xs hover:shadow-md transition-all duration-300 cursor-pointer overflow-hidden"
              >
                <div className="flex flex-col md:flex-row gap-5 items-stretch">
                  {/* Left Column: Architectural & Decision Snapshot Card (reserved slot for future Places photos) */}
                  <div className="w-full md:w-[300px] lg:w-[320px] shrink-0 relative rounded-xl overflow-hidden bg-gradient-to-br from-[#F7F1E5] via-[#F2E9DA] to-[#EAE0CD] border border-[#E2D4C2] flex flex-col justify-between p-4 sm:p-5 min-h-[184px]">
                    {/* Subtle Moroccan zellige dot grid & architectural arch motif */}
                    <div className="absolute inset-0 bg-[radial-gradient(#C9A84C_0.55px,transparent_0.55px)] [background-size:18px_18px] opacity-15 pointer-events-none" />
                    <svg
                      viewBox="0 0 220 120"
                      className="pointer-events-none absolute -bottom-2 right-0 w-40 h-24 opacity-[0.12] text-[#8C6A3B]"
                      fill="none"
                      aria-hidden="true"
                    >
                      <path
                        d="M35 120 V68 Q35 28 75 20 Q115 28 115 68 V120 M125 120 V74 Q125 44 155 38 Q185 44 185 74 V120"
                        stroke="currentColor"
                        strokeWidth="2.5"
                      />
                    </svg>

                    {(() => {
                      const uiCopy = getPlaceUiCopy(lang);
                      if (activeCategory === 'sleep') {
                        const rawEur = getStayPrice(item);
                        const cleanMad = rawEur > 0 ? getStayPriceMad(rawEur) : 0;
                        const { primaryMad, secondaryEur } = formatStayDualPrice(rawEur, cleanMad);
                        const typeKey = String(item.type || '').toLowerCase();
                        const typeLabel = uiCopy.stay.propertyTypes[typeKey] || uiCopy.stay.defaultStayType;
                        const snapshotPerks = [
                          item.freeCancellation ? uiCopy.stay.chips.freeCancellation : null,
                          item.hasBreakfast ? uiCopy.stay.chips.breakfastIncluded : null,
                          item.hasPool ? uiCopy.stay.chips.swimmingPool : null,
                          item.nearBeach ? uiCopy.stay.nearby.categories.beach : null,
                        ].filter((x): x is string => Boolean(x)).slice(0, 3);

                        return (
                          <>
                            <div className="relative z-10 flex items-center justify-between gap-2">
                              <span className="inline-flex items-center gap-1.5 rounded-lg bg-white/90 border border-[#DCCCB4] px-2.5 py-1 text-[11px] font-bold text-[#173042] shadow-2xs">
                                <Home className="w-3.5 h-3.5 text-[#C85A32]" />
                                <span>{typeLabel}</span>
                              </span>
                              {item.neighborhood && (
                                <span className="text-[11px] font-semibold text-[#6F5E4D] truncate max-w-[140px]">
                                  {item.neighborhood}
                                </span>
                              )}
                            </div>

                            <div className="relative z-10 my-3">
                              {primaryMad ? (
                                <div>
                                  <div className="flex items-baseline gap-1.5">
                                    <span className="text-2xl font-extrabold text-[#142333] tabular-nums tracking-tight">
                                      {primaryMad}
                                    </span>
                                    {secondaryEur && (
                                      <span className="text-xs font-semibold text-[#6B5E50] tabular-nums">
                                        ({secondaryEur})
                                      </span>
                                    )}
                                  </div>
                                  <span className="text-[11px] font-medium text-[#726252]">
                                    {uiCopy.stay.booking.estimatedNightly}
                                  </span>
                                </div>
                              ) : (
                                <div className="text-sm font-bold text-[#142333]">
                                  {typeLabel} · {item.neighborhood || currentCityName}
                                </div>
                              )}
                            </div>

                            <div className="relative z-10 flex flex-wrap gap-1.5">
                              {snapshotPerks.length > 0 ? (
                                snapshotPerks.map((perk) => (
                                  <span
                                    key={perk}
                                    className="inline-flex items-center gap-1 rounded-md bg-white/85 border border-[#DFD2BC] px-2 py-0.5 text-[11px] font-semibold text-[#2E4032]"
                                  >
                                    <Check className="w-3 h-3 text-[#1F5A3B]" />
                                    <span>{perk}</span>
                                  </span>
                                ))
                              ) : (
                                <span className="inline-flex items-center gap-1 rounded-md bg-white/85 border border-[#DFD2BC] px-2 py-0.5 text-[11px] font-semibold text-[#5C4E3E]">
                                  <MapPin className="w-3 h-3 text-[#C85A32]" />
                                  <span>{item.neighborhood || currentCityName}</span>
                                </span>
                              )}
                            </div>
                          </>
                        );
                      }

                      const fallbackLabel =
                        activeCategory === 'food'
                          ? t('results.fallbackTypeFood')
                          : activeCategory === 'shopping'
                            ? t('results.fallbackTypeShopping')
                            : t('results.fallbackTypeThings');
                      const typeDisplay = (item.type || item.primaryCuisine || fallbackLabel)
                        .toString()
                        .replace(/-/g, ' ');

                      return (
                        <>
                          <div className="relative z-10 flex items-center justify-between gap-2">
                            <span className="inline-flex items-center gap-1.5 rounded-lg bg-white/90 border border-[#DCCCB4] px-2.5 py-1 text-[11px] font-bold text-[#173042] capitalize shadow-2xs">
                              {activeCategory === 'food' ? (
                                <Utensils className="w-3.5 h-3.5 text-[#C2613C]" />
                              ) : activeCategory === 'shopping' ? (
                                <ShoppingBag className="w-3.5 h-3.5 text-[#C9A84C]" />
                              ) : (
                                <MapPin className="w-3.5 h-3.5 text-[#C2613C]" />
                              )}
                              <span>{typeDisplay}</span>
                            </span>
                          </div>

                          <div className="relative z-10 my-3">
                            <span className="block text-[11px] font-bold text-[#7A6855] uppercase tracking-wider">
                              {item.neighborhood || currentCityName}
                            </span>
                            {item.priceRange && (
                              <span className="mt-1 block text-base font-bold text-[#142333] tabular-nums">
                                {item.priceRange}
                              </span>
                            )}
                          </div>

                          <div className="relative z-10 flex items-center justify-between text-[11px] font-semibold text-[#5C4E3E]">
                            <span className="inline-flex items-center gap-1">
                              <MapPin className="w-3 h-3 text-[#C85A32]" />
                              <span>{currentCityName}</span>
                            </span>
                          </div>
                        </>
                      );
                    })()}
                  </div>

                  {/* Right Column: Content */}
                  <div className="flex-1 flex flex-col justify-between min-w-0 py-0.5">
                    <div>
                      {/* Title & Actions Row */}
                      <div className="flex items-start justify-between gap-3 mb-1.5">
                        <h3 className="font-serif text-2xl font-normal text-stone-900 group-hover:text-[#C2613C] transition-colors leading-snug truncate">
                          <a
                            href={cardHref}
                            onClick={(e) => {
                              e.preventDefault();
                              e.stopPropagation();
                              handleViewDetails(item.id, idx);
                            }}
                            className="hover:underline focus:outline-hidden text-stone-900 group-hover:text-[#C2613C] transition-colors"
                          >
                            {item.name || item.title}
                          </a>
                        </h3>

                        <div className="flex items-center gap-2 shrink-0">
                          {/* Top Pick Badge */}
                          {isTopPick && (
                            <div className="px-2.5 py-1 bg-[#D99A30] text-white rounded-md text-[10px] font-black uppercase tracking-wider flex items-center gap-1 shadow-sm shrink-0">
                              <Star className="w-3 h-3 fill-current" />
                              <span>{t('results.topPick')}</span>
                            </div>
                          )}
                          {/* Rating Badge — only when a real rating exists */}
                          {(item.googleRating || item.rating) ? (
                            <div className="flex items-center gap-1 bg-[#FAF2E1] border border-[#E8DAAA] px-2.5 py-1 rounded-full text-stone-800 text-xs font-bold">
                              <Star className="w-3.5 h-3.5 text-[#D99A30] fill-current" />
                              <span>{item.googleRating || item.rating}</span>
                              {item.reviewCount ? (
                                <span className="text-stone-500 font-medium">· {item.reviewCount >= 1000 ? `${(item.reviewCount / 1000).toFixed(1)}k` : item.reviewCount}</span>
                              ) : null}
                            </div>
                          ) : null}

                          {/* Bookmark Button */}
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              toggleBookmark({
                                id: item.id,
                                type: focusKey,
                                name: item.name || item.title,
                                city: city || 'marrakech',
                                category: activeCategory || 'things'
                              });
                            }}
                            className={cn(
                              "w-8 h-8 rounded-full flex items-center justify-center transition-colors border border-transparent hover:border-[#E0D5C3] cursor-pointer",
                              isBookmarked(item.id) ? "text-[#C2613C] bg-red-50/50" : "text-stone-400 hover:text-stone-700 hover:bg-stone-100/60"
                            )}
                          >
                            <Bookmark className={cn("w-4 h-4", isBookmarked(item.id) && "fill-current")} />
                          </button>
                        </div>
                      </div>

                      {/* Location & Trust Row — real stored data only */}
                      <div className="flex items-center flex-wrap gap-x-2 gap-y-1.5 text-[11px] font-bold text-stone-500 uppercase tracking-wider mb-3">
                        {personalStayFit && personalStayFit.confirmedCount > 0 && (
                          <span
                            className={cn(
                              "inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[10px] font-bold normal-case tracking-normal border tabular-nums",
                              personalStayFit.verdictTier === 'excellent' || personalStayFit.verdictTier === 'good'
                                ? "bg-[#1F5A3B]/10 text-[#1F5A3B] border-[#1F5A3B]/25"
                                : personalStayFit.verdictTier === 'mixed'
                                  ? "bg-amber-50 text-amber-800 border-amber-200"
                                  : "bg-rose-50 text-rose-800 border-rose-200"
                            )}
                          >
                            {stayFitCopy.trigger.badgeMatch(personalStayFit.matchPercent)}
                          </span>
                        )}
                        {!(personalStayFit && personalStayFit.confirmedCount > 0) && matchBadge && (
                          <span className={cn("inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[10px] font-bold normal-case tracking-normal border tabular-nums", matchBadge.cls)}>
                            {t('results.matchPercentLabel', {
                              pct: matchBadge.pct,
                              defaultValue: `${matchBadge.pct}% match`,
                            })} · {matchBadge.tierLabel}
                          </span>
                        )}
                        <MapPin className="w-3.5 h-3.5 text-stone-400 shrink-0" />
                        <span>{(item.neighborhood || t('results.defaultNeighborhood')).toUpperCase()}</span>
                        {(item as any).distanceM !== null && (item as any).distanceM !== undefined && (
                          <span
                            title={
                              (item as any).distanceOrigin === 'gps'
                                ? t('results.distanceGpsTooltip', { defaultValue: 'Straight-line distance from your location' })
                                : t('results.distanceCenterTooltip', { defaultValue: 'Straight-line distance from city center' })
                            }
                            className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold normal-case tracking-normal border bg-[#FAF3F0] text-[#C86D51] border-[#C86D51]/30"
                          >
                            <Navigation className="w-2.5 h-2.5 fill-current" />
                            {(item as any).distanceOrigin === 'gps'
                              ? (item as any).distanceM < 1000
                                ? t('results.metersAway', { meters: Math.round((item as any).distanceM) })
                                : t('results.kmAway', { km: ((item as any).distanceM / 1000).toFixed(1) })
                              : (item as any).distanceM < 200
                                ? t('results.cityCenter')
                                : (item as any).distanceM < 1000
                                  ? t('results.metersFromCenter', { meters: Math.round((item as any).distanceM) })
                                  : t('results.kmFromCenter', { km: ((item as any).distanceM / 1000).toFixed(1) })}
                          </span>
                        )}
                        {liveStatus && liveStatus.status !== 'unknown' && (
                          <span className={cn("inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold normal-case tracking-normal border", STATUS_CHIP_STYLES[liveStatus.color] || STATUS_CHIP_STYLES.stone)}>
                            <Clock className="w-3 h-3" />
                            {liveStatus.label}
                          </span>
                        )}
                        {/* Safety level badge when explicitly set */}
                        {item.safetyLevel ? (
                          <span className={cn("inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold normal-case tracking-normal border", item.safetyLevel >= 4 ? "bg-emerald-50 text-emerald-700 border-emerald-200" : item.safetyLevel === 3 ? "bg-amber-50 text-amber-700 border-amber-200" : "bg-red-50 text-red-700 border-red-200")}>
                            <Shield className="w-3 h-3" />
                            {t('results.safetyScore', { score: item.safetyLevel })}
                          </span>
                        ) : null}
                      </div>

                      {/* Description */}
                      <p className="text-stone-600 text-sm leading-relaxed line-clamp-2 mb-4 font-sans">
                        {item.description}
                      </p>

                      {/* Why this matched - expandable transparency */}
                      {((item as any).matchReasons?.length || 0) > 0 && (
                        <div className="mb-4">
                          <button
                            onClick={(e) => { e.stopPropagation(); setExpandedWhyId(expandedWhyId === item.id ? null : item.id); }}
                            className="text-[11px] font-bold text-[#C2613C] hover:text-[#A34E2F] transition-colors flex items-center gap-1 cursor-pointer"
                          >
                            <Sparkles className="w-3 h-3" />
                            {t('results.whyMatched')}
                            <ChevronDown className={cn("w-3 h-3 transition-transform", expandedWhyId === item.id && "rotate-180")} />
                          </button>
                          <AnimatePresence>
                            {expandedWhyId === item.id && (
                              <motion.div
                                initial={{ opacity: 0, height: 0 }}
                                animate={{ opacity: 1, height: 'auto' }}
                                exit={{ opacity: 0, height: 0 }}
                                className="overflow-hidden"
                              >
                                <div className="mt-2 flex flex-wrap gap-1.5">
                                  {((item as any).matchReasons as string[]).map((r: string) => (
                                    <span key={r} className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
                                      ✓ {r}
                                    </span>
                                  ))}
                                  {(((item as any).matchMisses || []) as string[]).map((r: string) => (
                                    <span key={'miss-' + r} className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-stone-100 text-stone-500 border border-stone-200">
                                      ✗ {r}
                                    </span>
                                  ))}
                                </div>
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </div>
                      )}
                    </div>

                    {/* Card Footer: Category Tags & Navigation Circle */}
                    <div className="flex items-center justify-between gap-3 pt-2 border-t border-[#EFE8DC]/80">
                      <div className="flex flex-wrap gap-1.5">
                        {/* Default Category Chip */}
                        <span className="px-3 py-1 bg-[#F1E8DB] text-stone-800 rounded-full text-xs font-medium border border-[#E3D8C6]">
                          {activeCategory === 'food'
                            ? t('home.categories.food.title')
                            : activeCategory === 'sleep'
                              ? t('home.categories.sleep.title')
                              : activeCategory === 'shopping'
                                ? t('home.categories.shopping.title')
                                : t('home.categories.things-to-do.title')}
                        </span>

                        {/* Additional Tags */}
                        {((item.tags || item.vibeTags || []) as string[]).filter(Boolean).slice(0, 2).map((tagId: string) => {
                          const tag = TAG_REGISTRY[tagId];
                          const label = tag?.label || tagId?.replace?.('-', ' ') || '';
                          return (
                            <span
                              key={tagId}
                              className="px-3 py-1 bg-[#F1E8DB] text-stone-800 rounded-full text-xs font-medium border border-[#E3D8C6] capitalize"
                            >
                              {label}
                            </span>
                          );
                        })}
                      </div>

                      {/* Directions + Detail Navigation */}
                      <div className="flex items-center gap-2 shrink-0">
                        <a
                          href={item.googleMapsUrl || `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${item.name || item.title} ${currentCityName} Morocco`)}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white hover:bg-[#C2613C] text-stone-700 hover:text-white text-[11px] font-bold border border-[#E2D6C4] hover:border-[#C2613C] transition-all cursor-pointer"
                        >
                          <Navigation className="w-3.5 h-3.5" />
                          <span>{t('results.directions')}</span>
                        </a>
                        <div className="w-8 h-8 rounded-full bg-[#FAF3EA] group-hover:bg-[#C2613C] border border-[#E2D6C4] group-hover:border-[#C2613C] flex items-center justify-center transition-all">
                          <ChevronRight className="w-4 h-4 text-stone-500 group-hover:text-white transition-colors" />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Show More 5 Button */}
        {visibleCount < recommendations.length && (
          <div className="mt-8 flex flex-col items-center justify-center gap-2">
            <button
              onClick={() => setVisibleCount(prev => prev + 5)}
              className="px-8 py-3.5 bg-white border border-[#E0D5C3] hover:border-[#C2613C] text-stone-800 hover:text-[#C2613C] rounded-2xl font-bold text-sm uppercase tracking-wider transition-all shadow-sm hover:shadow-md flex items-center gap-2.5 cursor-pointer group"
            >
              <span>{t('results.showMorePlaces')}</span>
              <ChevronDown className="w-4 h-4 text-stone-500 group-hover:text-[#C2613C] transition-transform group-hover:translate-y-0.5" />
            </button>
            <p className="text-xs text-stone-500 font-medium">
              {t('results.showingCountOf', { shown: Math.min(visibleCount, recommendations.length), total: recommendations.length })}
            </p>
          </div>
        )}

        {/* Quiz Re-engagement — small quiet link */}
        <div className="mt-12 flex justify-center">
          <button
            onClick={() => handleEditVibe()}
            className="inline-flex items-center gap-2 text-sm font-semibold text-stone-500 hover:text-[#C2613C] transition-colors cursor-pointer"
          >
            <Sparkles className="w-4 h-4" />
            <span>{t('results.retakeQuiz')}</span>
          </button>
        </div>
      </div>

      {/* Location Picker Modal */}
      <AnimatePresence>
        {showLocationModal && (
          <div 
            className="fixed inset-0 bg-stone-900/60 backdrop-blur-xs z-[100] overflow-y-auto"
            onClick={() => setShowLocationModal(false)}
          >
            <div className="min-h-full flex justify-center p-4">
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                onClick={(e) => e.stopPropagation()}
                className="my-auto bg-white w-full max-w-xl rounded-3xl shadow-2xl p-6 border border-stone-100"
              >
                <div className="flex items-center justify-between mb-4 pb-3 border-b border-stone-100">
                  <div className="flex items-center gap-2 text-stone-900 font-bold font-serif text-lg">
                    <MapPin className="w-5 h-5 text-[#C2613C]" />
                    <span>{t('results.chooseDestinationCity')}</span>
                  </div>
                  <button 
                    onClick={() => setShowLocationModal(false)} 
                    className="w-8 h-8 rounded-full bg-stone-100 hover:bg-stone-200 flex items-center justify-center text-stone-500 cursor-pointer transition-colors"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <LocationPicker onAreaSelect={() => setShowLocationModal(false)} />
              </motion.div>
            </div>
          </div>
        )}
      </AnimatePresence>

      {/* Filter Modal */}
      <AnimatePresence>
        {showFilters && (
          <FilterPanel
            category={focusKey}
            filters={filters}
            items={recommendations}
            onChange={(newFilters) => {
              Object.entries(newFilters).forEach(([k, v]) => setFilter(k as any, v));
            }}
            onClose={() => setShowFilters(false)}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
