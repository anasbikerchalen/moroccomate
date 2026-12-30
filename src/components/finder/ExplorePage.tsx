import { motion, AnimatePresence } from 'motion/react';
import { X, Search, Sparkles, Compass, Heart } from 'lucide-react';
import { useExploreStore } from '../../state/exploreStore';
import { useSavedStore } from '../../state/savedStore';
import { useParams, useNavigate, useLocation } from 'react-router-dom';
import { useEffect, useMemo, useRef, useState, lazy, Suspense } from 'react';
import { SEO } from '../ui/SEO';
import { cityMap } from '../../data/cities';
import { useParameterStore } from '../../state/parameterStore';
import { getSubCategoryQuestions, CATEGORY_QUESTIONS } from '../../data/explore/questions';
import { ExploreCategory, ThingsToDoSubCategory } from '../../types';
import { getCachedCityListings, loadCityListings } from '../../listings/asyncLoader';
import { prefetchResultPage } from '../../utils/prefetch';
import type { ExploreView } from '../../state/exploreStore';
import { useTranslation } from 'react-i18next';
import { useLangPath } from '../../utils/localeRouting';
import LanguageSwitcher from '../ui/LanguageSwitcher';
import { CATEGORY_LABELS_I18N, type BrowseSegment } from '../../data/seo/i18nSeo';
import { getSearchIntent } from '../../data/seo/searchIntents';
import { buildBrowseSeo, buildFinderHubSeo, buildSearchIntentSeo } from '../../data/seo/seoEngine';

// Lazy-load finder views so browse-first navigation never downloads CategoryQuiz + 60+ images, and vice versa
const CategoryQuiz = lazy(() => import('./CategoryQuiz'));
const CategoryListing = lazy(() => import('./CategoryListing'));
const ResultPage = lazy(() => import('./ResultPage'));
const DetailView = lazy(() => import('./DetailView'));
const SubCategorySplash = lazy(() => import('./SubCategorySplash'));
const SportDualPath = lazy(() => import('./SportDualPath'));
const EatCuratedView = lazy(() => import('./EatCuratedView'));
const SleepCuratedView = lazy(() => import('./SleepCuratedView'));
const ThingsCuratedView = lazy(() => import('./ThingsCuratedView'));
const ShoppingCategoryPage = lazy(() => import('./ShoppingCategoryPage'));
const FreeScrollView = lazy(() => import('./FreeScrollView'));
const FavoritesDrawer = lazy(() => import('./FavoritesDrawer'));

function FinderViewSkeleton() {
  return (
    <div className="w-full max-w-6xl mx-auto py-8 px-4 space-y-4 animate-pulse" aria-busy="true">
      <div className="h-10 w-56 rounded-2xl bg-[#EAE1D3]" />
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <div className="h-44 rounded-2xl bg-[#EFE8DC]" />
        <div className="h-44 rounded-2xl bg-[#EFE8DC]" />
        <div className="h-44 rounded-2xl bg-[#EFE8DC] hidden lg:block" />
      </div>
    </div>
  );
}

// Screens that can appear in the URL as ?view=... (shareable, refresh-safe, Back-friendly)
const VIEW_PARAM_VALUES: string[] = [
  'quiz', 'results', 'subcategory', 'sport-path', 'listing', 'detail',
  'free-scroll', 'curated-eat', 'curated-sleep', 'curated-things', 'shopping-categories', 'hub'
];

interface ExplorePageProps {
  onClose: () => void;
}

/**
 * HUB: Finder (Results)
 * Job: Browse listings for Eat, Sleep, and Things-to-do.
 * Warning: Consumes parameters from useParameterStore.
 */
export default function ExplorePage({ onClose }: ExplorePageProps) {
  const { 
    view, 
    setView, 
    pushView, 
    popView, 
    history, 
    setActiveCategory, 
    setActiveSubCategory,
    setSportIntent,
    setSportFacilityType,
    setSportExperienceType,
    setActiveItem, 
    setQuizAnswer, 
    activeCategory, 
    quizAnswers,
    activeSubCategory,
    sportIntent
  } = useExploreStore();
  
  const modalOpen = useExploreStore((state) => state.modalOpen);
  const bookmarks = useSavedStore((state) => state.bookmarks);
  const [favoritesOpen, setFavoritesOpen] = useState(false);
  const { param1, param2, param3 } = useParams<{ param1?: string; param2?: string; param3?: string }>();
  const navigate = useNavigate();
  const location = useLocation();
  const { t } = useTranslation();
  const { lang, navigateLang } = useLangPath();
  
  // Keep the URL in sync with the current screen (quiz, results, ...) so
  // refreshing or sharing restores the same screen and browser Back works
  const pendingUrlSync = useRef<ExploreView | null>(null);
  const changeView = (next: ExploreView, pushHistory = false) => {
    pendingUrlSync.current = next;
    if (pushHistory) pushView(next);
    else setView(next);
  };

  useEffect(() => {
    if (!pendingUrlSync.current || pendingUrlSync.current !== view) return;
    const params = new URLSearchParams(location.search);
    if (view === 'results') {
      params.delete('view');
    } else {
      params.set('view', view);
    }
    params.delete('start');
    const queryString = params.toString();
    navigate(`${location.pathname}${queryString ? `?${queryString}` : ''}`, { replace: false });
    pendingUrlSync.current = null;
  }, [view, location.pathname, location.search, navigate]);

  const hasRef = useMemo(() => new URLSearchParams(location.search).get('ref'), [location.search]);
  const cityId = useParameterStore((state) => state.city);
  // Sync URL params with store
  useEffect(() => {
    window.scrollTo(0, 0);
    const params = new URLSearchParams(location.search);

    // A ?view= marker in the URL is authoritative (refresh / share / browser Back):
    // restore that exact screen instead of re-deriving it
    const viewParam = params.get('view');
    if (viewParam && VIEW_PARAM_VALUES.includes(viewParam)) {
      // Sync city from URL on refresh / shared link (e.g., /finder/fes/sleep?view=quiz)
      if (param1) {
        const lowerCity = param1.toLowerCase();
        if (cityMap[lowerCity] && useParameterStore.getState().city !== lowerCity) {
          useParameterStore.getState().setCity(lowerCity);
        }
      }
      // Sync the category from the URL without wiping saved quiz answers
      const urlCategory = (param2 || param1 || '').toLowerCase();
      const mapped: any =
        urlCategory === 'food' || urlCategory === 'eat' ? 'food' :
        urlCategory === 'sleep' || urlCategory === 'stay' ? 'sleep' :
        urlCategory === 'shopping' || urlCategory === 'shop' ? 'shopping' :
        urlCategory === 'things' || urlCategory === 'things-to-do' ? 'things-to-do' :
        null;
      if (mapped && useExploreStore.getState().activeCategory !== mapped) {
        useExploreStore.getState().setActiveCategory(mapped);
      }
      if (useExploreStore.getState().view !== viewParam) {
        setView(viewParam as any);
      }
      return;
    }

    const mode = params.get('mode');

    const ensureQuizView = () => { 
      if (view !== 'quiz' && view !== 'results') setView('quiz'); 
    };

    if (mode === 'free-scroll') {
      let targetCategory: any = 'things-to-do';
      if (param2) {
        const lower = param2.toLowerCase();
        if (lower === 'food' || lower === 'eat') targetCategory = 'food';
        else if (lower === 'sleep' || lower === 'stay') targetCategory = 'sleep';
        else if (lower === 'shopping' || lower === 'shop') targetCategory = 'shopping';
        else targetCategory = 'things-to-do';
      }
      if (useExploreStore.getState().activeCategory !== targetCategory) {
        setActiveCategory(targetCategory);
      }

      // Free scroll is exclusive to Things to Do
      if (targetCategory === 'things-to-do') {
        setView('free-scroll');
      } else {
        // Eats, Stays, and Shops use the curated Quiz flow
        setView('quiz');
      }
      return;
    }

    if (param1) {
      if (param1.toLowerCase() === 'gems') {
        navigateLang(`/finder/${cityId || 'marrakech'}/things-to-do`, { replace: true });
        return;
      }
      
      const isCityId = !!cityMap[param1.toLowerCase()];
      
      if (isCityId) {
        useParameterStore.getState().setCity(param1);
        
        if (param2) {
          const isListingId = !['food', 'eat', 'sleep', 'stay', 'things-to-do', 'things', 'experiences', 'cities', 'shopping', 'shop', 'photos'].includes(param2.toLowerCase());
          
          if (isListingId) {
            let categoryId: any = 'things-to-do';
            const lowerId = param2.toLowerCase();
            if (lowerId.startsWith('sh-') || lowerId.includes('shop')) {
              categoryId = 'shopping';
            } else if (lowerId.includes('sleep') || lowerId.includes('-sleep')) {
              categoryId = 'sleep';
            } else if (lowerId.includes('eat') || lowerId.includes('food') || lowerId.includes('-eat')) {
              categoryId = 'food';
            }
            
            if (useExploreStore.getState().activeCategory !== categoryId) {
              setActiveCategory(categoryId);
            }
            // Named place/things URLs are canonical — redirect old id-based
            // links to the new pages (loaded dynamically so quiz route stays tiny)
            if (categoryId === 'things-to-do') {
              import('../../things-to-do')
                .then(({ getActivityById }) => {
                  const activitySlug = getActivityById(param2)?.slug || param2;
                  navigateLang(`/things/${param1.toLowerCase()}/${activitySlug}`, { replace: true });
                })
                .catch(() => {
                  navigateLang(`/things/${param1.toLowerCase()}/${param2}`, { replace: true });
                });
              return;
            }
            setActiveItem(param2);
            setView('detail');
            import('../../listings/placeRoutes')
              .then(({ normalizePlaceCategory, getPlaceUrlById }) => {
                const placeCategory = normalizePlaceCategory(categoryId);
                const placeUrl = placeCategory ? getPlaceUrlById(placeCategory, param2) : null;
                if (placeUrl) {
                  navigateLang(placeUrl, { replace: true });
                }
              })
              .catch(() => {
                // Keep detail view fallback
              });
          } else {
            const categoryId = param2.toLowerCase();
            if (categoryId === 'gems') {
              navigateLang(`/finder/${param1.toLowerCase()}/things-to-do`, { replace: true });
              return;
            }
            
            // Map category names to store categoryIds
            let targetCategory: any = categoryId;
            if (categoryId === 'food' || categoryId === 'eat') {
              targetCategory = 'food';
            } else if (categoryId === 'shopping' || categoryId === 'shop') {
              targetCategory = 'shopping';
            } else if (categoryId === 'things' || categoryId === 'things-to-do') {
              targetCategory = 'things-to-do';
            } else if (categoryId === 'stay' || categoryId === 'sleep') {
              targetCategory = 'sleep';
            }
            if (useExploreStore.getState().activeCategory !== targetCategory) {
              setActiveCategory(targetCategory);
            }
            
            const featureParam = param3 || params.get('feature') || params.get('tag') || params.get('intent');
            const selectedDish = params.get('dish') || (targetCategory === 'food' ? param3 : null);
            const selectedSouvenir = params.get('souvenir') || (targetCategory === 'shopping' ? param3 : null);
            const selectedAttraction = params.get('attraction');
            const isStartQuiz = params.get('start') === 'quiz';

            if (targetCategory === 'food') {
              if (selectedDish || featureParam) {
                if (selectedDish) setQuizAnswer('dish-filter', selectedDish);
                setView('results');
              } else if (isStartQuiz) {
                setView('quiz');
              } else {
                setView('results');
              }
            } else if (targetCategory === 'sleep') {
              if (featureParam) {
                setView('results');
              } else if (isStartQuiz) {
                setView('quiz');
              } else {
                setView('results');
              }
            } else if (targetCategory === 'things-to-do') {
              if (selectedAttraction) {
                setActiveItem(selectedAttraction);
                setView('detail');
              } else if (featureParam) {
                setView('results');
              } else {
                const subParam = (params.get('sub') || param3) as ThingsToDoSubCategory | null;
                if (subParam && ['culture', 'wellness', 'desert-nature', 'photography', 'social', 'sport'].includes(subParam)) {
                  setActiveSubCategory(subParam);
                  if (subParam === 'sport') {
                    setView('sport-path');
                  } else {
                    setQuizAnswer('interests', subParam === 'culture' ? 'culture' : subParam === 'wellness' ? 'slow' : subParam === 'desert-nature' ? 'adventure' : subParam === 'photography' ? 'photography-interest' : subParam === 'social' ? 'social' : 'adventure');
                    setView(isStartQuiz ? 'quiz' : 'results');
                  }
                } else if (isStartQuiz) {
                  setView('quiz');
                } else {
                  setView('results');
                }
              }
            } else if (targetCategory === 'shopping') {
              if (selectedSouvenir || featureParam) {
                if (selectedSouvenir) {
                  const s = selectedSouvenir.toLowerCase();
                  if (/(ceramic|pottery|rug|carpet|wood|brass|antique|lantern|zellige)/.test(s)) {
                    setQuizAnswer('shop-intent', 'shop-branch-crafts');
                  } else if (/(leather|babouche|shoe|bag|jewelry|silver|caftan|apparel)/.test(s)) {
                    setQuizAnswer('shop-intent', 'shop-branch-fashion');
                  } else if (/(workshop|souk|market)/.test(s)) {
                    setQuizAnswer('shop-intent', 'shop-branch-workshops');
                  } else {
                    setQuizAnswer('shop-intent', 'shop-branch-gifts');
                  }
                }
                setView('results');
              } else if (isStartQuiz) {
                setView('quiz');
              } else {
                setView('results');
              }
            } else {
              setView(isStartQuiz ? 'quiz' : 'results');
            }
          }
        } else {
          setView('results'); // City view
        }
      } else {
        // Handle /finder/:category
        const categoryId = param1.toLowerCase();
        if (useExploreStore.getState().activeCategory !== categoryId) {
          setActiveCategory(categoryId as any);
        }
        
        if (categoryId === 'things-to-do') {
          const subParam = params.get('sub') as ThingsToDoSubCategory | null;
          if (subParam) {
            setActiveSubCategory(subParam);
            if (subParam === 'sport') {
              setView('sport-path');
            } else {
              setView('quiz');
            }
          } else {
            setView('subcategory');
          }
        } else {
          if (view === 'hub') {
            ensureQuizView();
          } else if (param2) {
            setActiveItem(param2);
            setView('detail');
          } else {
            setView('listing');
          }
        }
      }
    } else if (!mode && location.pathname.includes('/explore')) {
       const newPath = location.pathname.replace('/explore', '/finder');
       navigate(newPath + location.search, { replace: true });
    }
  }, [param1, param2, param3, setActiveCategory, setActiveSubCategory, setSportIntent, setSportFacilityType, setSportExperienceType, setView, setQuizAnswer, setActiveItem, location.pathname, location.search, navigate, navigateLang]);

  // Keep URL in sync ONLY when the user actively changes cityId inside the UI
  // (never bounce away when navigating/returning to a /finder/:city/... URL)
  const prevStoreCityRef = useRef(cityId);
  useEffect(() => {
    const prevStoreCity = prevStoreCityRef.current;
    prevStoreCityRef.current = cityId;
    if (!cityId || !param1 || prevStoreCity === cityId) return;
    const currentParamCity = param1.toLowerCase();
    const storeCity = cityId.toLowerCase();
    if (storeCity !== currentParamCity && cityMap[storeCity] && cityMap[currentParamCity]) {
      const catSegment = param2 || activeCategory || 'sleep';
      navigateLang(`/finder/${storeCity}/${catSegment}${location.search}`, { replace: false });
    }
  }, [cityId, param1, param2, activeCategory, location.search, navigateLang]);

  const handleBack = () => {
    if (history.length > 0) {
      popView();
      // Align the URL with the restored screen (in-app back)
      const restored = useExploreStore.getState().view;
      const backParams = new URLSearchParams(location.search);
      if (VIEW_PARAM_VALUES.includes(restored) && backParams.get('view') !== restored) {
        backParams.set('view', restored);
        navigate(`${location.pathname}?${backParams.toString()}`, { replace: true });
      }
    } else {
      // No in-app history: this standalone flow always starts at the homepage,
      // so never fall back to the old finder hub
      navigateLang('/');
    }
  };

  const activeQuestions = useMemo(() => {
    if (activeCategory === 'things-to-do') {
      return getSubCategoryQuestions(activeSubCategory, sportIntent);
    }
    return activeCategory ? CATEGORY_QUESTIONS[activeCategory as Exclude<ExploreCategory, 'photos'>] || [] : [];
  }, [activeCategory, activeSubCategory, sportIntent]);

  const focusMap: Record<string, string> = {
    'food': 'eat', 'things-to-do': 'things', 'experiences': 'things', 'sleep': 'sleep', 'cities': 'things', 'shopping': 'shopping'
  };
  const focusKey = focusMap[activeCategory || 'cities'] || 'things';
  const targetCity = cityId || 'marrakech';

  // Per-city async listings loader: only downloads the chosen city + category chunk (~40-120 KB)
  const [realListings, setRealListings] = useState<any[]>(
    () => getCachedCityListings(targetCity, focusKey) || []
  );

  useEffect(() => {
    let cancelled = false;
    const cached = getCachedCityListings(targetCity, focusKey);
    if (cached) {
      setRealListings(cached);
      return;
    }
    loadCityListings(targetCity, focusKey).then((items) => {
      if (!cancelled) setRealListings(items);
    });
    return () => {
      cancelled = true;
    };
  }, [targetCity, focusKey]);

  // While the traveler answers quiz questions, quietly prefetch ResultPage in the background
  useEffect(() => {
    if (view !== 'quiz') return;
    const win = window as any;
    if (typeof win.requestIdleCallback === 'function') {
      const id = win.requestIdleCallback(() => prefetchResultPage(), { timeout: 1500 });
      return () => win.cancelIdleCallback?.(id);
    }
    const tId = window.setTimeout(() => prefetchResultPage(), 600);
    return () => window.clearTimeout(tId);
  }, [view]);

  // Look up the active item ONLY when rendering legacy detail view
  const { activeItemId } = useExploreStore();
  const [activeItem, setActiveItemObj] = useState<any>(null);

  useEffect(() => {
    if (view !== 'detail' || !activeItemId) {
      setActiveItemObj(null);
      return;
    }
    const localHit = realListings.find((l: any) => l.id === activeItemId);
    if (localHit) {
      setActiveItemObj(localHit);
      return;
    }
    let cancelled = false;
    import('../../listings')
      .then(({ listingsRegistry }) => {
        if (cancelled) return;
        for (const list of Object.values(listingsRegistry)) {
          const found = list.find((l: any) => l.id === activeItemId);
          if (found) {
            setActiveItemObj(found);
            return;
          }
        }
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, [view, activeItemId, realListings]);

  // Things To Do uses the dedicated listing page (/things/:city/:slug).
  // Any flow that requests a things detail view is redirected there,
  // so every entry point (quiz results, shared URLs, ?attraction=...) lands on the new page.
  useEffect(() => {
    if (view === 'detail' && activeCategory === 'things-to-do' && activeItemId) {
      import('../../things-to-do')
        .then(({ getActivityById }) => {
          const activitySlug = getActivityById(activeItemId)?.slug || activeItemId;
          navigateLang(`/things/${cityId || 'marrakech'}/${activitySlug}`, { replace: true });
        })
        .catch(() => {
          navigateLang(`/things/${cityId || 'marrakech'}/${activeItemId}`, { replace: true });
        });
    }
  }, [view, activeCategory, activeItemId, cityId, navigateLang]);

  const displayCategory = (param1 || activeCategory || '').toString();
  const urlCityId = param1 && cityMap[param1.toLowerCase()] ? param1.toLowerCase() : null;
  const resolvedCityId = urlCityId || cityId || '';
  // Include the city name in the page title so search results read
  // "Food in Marrakech" instead of a generic "Food"
  const cityLabel = resolvedCityId ? (cityMap[resolvedCityId]?.name || resolvedCityId) : '';
  const normalizedSegment: BrowseSegment | null = useMemo(() => {
    const c = (param2 || activeCategory || param1 || '').toString().toLowerCase();
    if (c === 'food' || c === 'eat') return 'food';
    if (c === 'sleep' || c === 'stay') return 'sleep';
    if (c === 'shopping' || c === 'shop') return 'shopping';
    if (c === 'things-to-do' || c === 'things') return 'things-to-do';
    return null;
  }, [activeCategory, param2, param1]);

  const localizedCategoryName = normalizedSegment
    ? CATEGORY_LABELS_I18N[lang][normalizedSegment]
    : (displayCategory ? displayCategory.replace('-', ' ') : '');

  const seoBundle = useMemo(() => {
    if (normalizedSegment) {
      const rawCityKey = (resolvedCityId || 'marrakech').toLowerCase();
      const canonicalCityKey = rawCityKey === 'tanger' ? 'tangier' : rawCityKey;
      const intent = param3 ? getSearchIntent(normalizedSegment, param3.toLowerCase(), lang) : undefined;
      if (intent) {
        return buildSearchIntentSeo({
          intent,
          cityLabel: cityLabel || 'Morocco',
          cityKey: canonicalCityKey,
          category: normalizedSegment,
          lang,
        });
      }
      return buildBrowseSeo({
        cityLabel: cityLabel || 'Morocco',
        cityKey: canonicalCityKey,
        segment: normalizedSegment,
        lang,
      });
    }
    return buildFinderHubSeo(lang);
  }, [normalizedSegment, cityLabel, resolvedCityId, param3, lang]);

  const isQuizOrParamView = useMemo(() => {
    const sp = new URLSearchParams(location.search);
    return (
      view === 'quiz' ||
      view === 'subcategory' ||
      view === 'sport-path' ||
      sp.get('start') === 'quiz' ||
      sp.get('view') === 'quiz'
    );
  }, [view, location.search]);

  // Prevent cold-load blank frame while useEffect synchronizes store view from URL
  const effectiveView: ExploreView = useMemo(() => {
    if (view && view !== 'hub') return view;
    const sp = new URLSearchParams(location.search);
    const vp = sp.get('view') as ExploreView | null;
    if (vp && VIEW_PARAM_VALUES.includes(vp)) return vp;
    if (sp.get('mode') === 'free-scroll') return 'free-scroll';
    if (sp.get('start') === 'quiz') return 'quiz';
    if (param1 && !cityMap[param1.toLowerCase()] && param1.toLowerCase() === 'things-to-do') {
      return sp.get('sub') ? (sp.get('sub') === 'sport' ? 'sport-path' : 'quiz') : 'subcategory';
    }
    return 'results';
  }, [view, location.search, param1]);

  const effectiveCategory = useMemo(() => {
    if (activeCategory) return activeCategory;
    const urlCat = (param2 || param1 || '').toLowerCase();
    if (urlCat === 'food' || urlCat === 'eat') return 'food';
    if (urlCat === 'sleep' || urlCat === 'stay') return 'sleep';
    if (urlCat === 'shopping' || urlCat === 'shop') return 'shopping';
    if (urlCat === 'things' || urlCat === 'things-to-do') return 'things-to-do';
    return null;
  }, [activeCategory, param1, param2]);

  const effectiveQuestions = useMemo(() => {
    if (activeQuestions.length > 0) return activeQuestions;
    if (effectiveCategory === 'things-to-do') {
      return getSubCategoryQuestions(activeSubCategory, sportIntent);
    }
    return effectiveCategory ? CATEGORY_QUESTIONS[effectiveCategory as Exclude<ExploreCategory, 'photos'>] || [] : [];
  }, [activeQuestions, effectiveCategory, activeSubCategory, sportIntent]);

  if (view === 'free-scroll') {
    return (
      <Suspense fallback={<FinderViewSkeleton />}>
        <FreeScrollView
          initialCategory={activeCategory || 'stay'}
          initialCity={cityId || 'marrakech'}
          onSelectListing={async (item) => {
            try {
              const { getListingUrl } = await import('../../listings/placeRoutes');
              navigateLang(getListingUrl(item) || `/things/${item.city || cityId || 'marrakech'}/${item.id}`);
            } catch {
              navigateLang(`/things/${item.city || cityId || 'marrakech'}/${item.id}`);
            }
          }}
          onSwitchToQuiz={(cat) => {
            setActiveCategory(cat as any);
            setView('quiz');
            navigateLang(`/finder/${cityId || 'marrakech'}/${cat}?start=quiz`);
          }}
          onClose={() => {
            navigateLang(`/finder?city=${cityId || 'marrakech'}`);
          }}
        />
      </Suspense>
    );
  }

  return (
    <div className="min-h-screen bg-[#FAF7F2] font-sans relative">
      <SEO 
        title={seoBundle.title}
        description={seoBundle.description}
        canonical={seoBundle.canonical}
        schemaType={seoBundle.schemaType}
        schemaData={seoBundle.schemaData}
        breadcrumbs={seoBundle.breadcrumbs}
        noIndex={isQuizOrParamView}
      />
      
      {/* Background Texture */}
      <div className="fixed inset-0 opacity-[0.03] pointer-events-none bg-[url('/textures/paper-grain.svg')] bg-repeat" />

      {/* Header */}
      <header className="px-4 sm:px-6 md:px-10 py-2.5 bg-white/40 backdrop-blur-md flex items-center justify-between relative z-40 border-b border-stone-100">
        <div className="flex items-center gap-3">
          <button 
            onClick={handleBack}
            className="w-10 h-10 rounded-xl bg-stone-50 flex items-center justify-center text-stone-500 hover:text-stone-900 hover:bg-stone-100 transition-all cursor-pointer font-bold"
            title={t('finder.goBack')}
            aria-label={t('finder.goBack')}
          >
            <span className="inline-block rtl:rotate-180" aria-hidden="true">←</span>
          </button>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-stone-900 rounded-xl flex items-center justify-center text-white text-lg shadow-sm">
              <Search className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-display text-lg text-stone-900 tracking-tight">{t('finder.title')}</h2>
              <p className="text-[9px] font-black uppercase tracking-[0.2em] text-[#C9A84C]">
                {localizedCategoryName
                  ? t('finder.categoryFinder', { category: localizedCategoryName })
                  : t('finder.personalizedSelection')}
              </p>
            </div>
          </div>
        </div>
        
        <div className="flex items-center gap-2">
          <LanguageSwitcher compact />

          {/* Near Me shortcut button */}
          <button
            onClick={() => {
              const catKey = String(activeCategory || '');
              const currentCat = (catKey === 'food' || catKey === 'eat') ? 'eat' :
                catKey === 'sleep' ? 'sleep' :
                (catKey === 'shopping' || catKey === 'shop') ? 'shop' : 'things';
              const currentCity = (cityId || 'marrakech').toLowerCase();
              navigateLang(`/${currentCat}/${currentCity}/near-me`);
            }}
            className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white hover:bg-stone-50 text-stone-700 hover:text-stone-900 border border-stone-200 text-xs font-semibold transition-all cursor-pointer shadow-2xs group"
            title={t('finder.browseNearMe')}
          >
            <Compass className="w-3.5 h-3.5 text-[#C2613C] transition-transform group-hover:rotate-45" />
            <span>{t('common.nearMe')}</span>
          </button>

          {/* Saved & Shop Compare Drawer button */}
          <button
            type="button"
            onClick={() => setFavoritesOpen(true)}
            className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-xl bg-white hover:bg-[#FAF3EA] text-stone-700 hover:text-stone-900 border border-stone-200 text-xs font-semibold transition-all cursor-pointer shadow-2xs"
            title={t('common.viewSaved')}
            aria-label={t('common.viewSaved')}
          >
            <Heart
              className={`w-3.5 h-3.5 ${bookmarks.length > 0 ? 'text-[#C85A32] fill-[#C85A32]' : 'text-stone-500'}`}
            />
            <span className="hidden md:inline">{t('common.saved')}</span>
            {bookmarks.length > 0 && (
              <span className="bg-[#5E6D3B] text-white text-[10px] font-bold px-1.5 py-0.2 rounded-full leading-none tabular-nums">
                {bookmarks.length}
              </span>
            )}
          </button>

          {/* Hidden while any popup is open — only ONE close icon visible at a time */}
          {!modalOpen && (
            <button 
              onClick={onClose}
              className="w-10 h-10 bg-stone-100 hover:bg-stone-200 text-stone-500 hover:text-stone-900 rounded-xl transition-all flex items-center justify-center cursor-pointer"
              title={t('finder.closeFinder')}
              aria-label={t('finder.closeFinder')}
            >
              <X className="w-5 h-5" />
            </button>
          )}
        </div>
      </header>

      {/* Content */}
      <main
        className={
          effectiveView === 'results'
            ? 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-2 pb-8 relative z-30'
            : 'max-w-7xl mx-auto p-4 md:p-8 pt-4 md:pt-6 relative z-30'
        }
      >
        <AnimatePresence initial={false}>
          <motion.div
            key={effectiveView + (displayCategory || '')}
            initial={false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.14 }}
          >
            <Suspense fallback={<FinderViewSkeleton />}>
              {effectiveView === 'subcategory' && (
                <SubCategorySplash
                  city={cityId || 'marrakech'}
                  onSelect={(sub) => {
                    setActiveSubCategory(sub);
                    if (sub === 'sport') {
                      changeView('sport-path');
                    } else {
                      // Pre-fill interests question with selection if standard things quiz uses it
                      setQuizAnswer('interests', sub === 'culture' ? 'culture' : sub === 'wellness' ? 'slow' : sub === 'desert-nature' ? 'adventure' : sub === 'photography' ? 'photography-interest' : sub === 'social' ? 'social' : 'adventure');
                      changeView('quiz');
                    }
                  }}
                  onBrowseAll={() => {
                    setActiveSubCategory(null);
                    changeView('quiz');
                  }}
                  onBack={handleBack}
                />
              )}

              {effectiveView === 'sport-path' && (
                <SportDualPath
                  city={cityId || 'marrakech'}
                  onQuickFilter={(type) => {
                    setSportIntent('practical');
                    setSportFacilityType(type);
                    setQuizAnswer('sport-facility-needs', [type]);
                    changeView('quiz');
                  }}
                  onFindNearby={() => {
                    setSportIntent('practical');
                    changeView('quiz');
                  }}
                  onBookExperience={() => {
                    setSportIntent('experience');
                    changeView('quiz');
                  }}
                  onBack={() => {
                    changeView('subcategory');
                  }}
                />
              )}

              {effectiveView === 'curated-eat' && (
                <div className="bg-white/80 backdrop-blur-md border border-stone-200/60 rounded-[32px] p-6 md:p-12 shadow-sm relative overflow-hidden">
                  <EatCuratedView
                    cityId={cityId || 'marrakech'}
                    onSelectDish={(_id, name) => {
                      setQuizAnswer('dish-filter', name);
                      changeView('results', true);
                    }}
                    onSkipToQuiz={() => changeView('quiz', true)}
                    onBack={handleBack}
                  />
                </div>
              )}

              {effectiveView === 'curated-sleep' && (
                <div className="bg-white/80 backdrop-blur-md border border-stone-200/60 rounded-[32px] p-6 md:p-12 shadow-sm relative overflow-hidden">
                  <SleepCuratedView
                    cityId={cityId || 'marrakech'}
                    onSelectCohort={(_cohort, style) => {
                      setQuizAnswer('stay-style', style);
                      changeView('results', true);
                    }}
                    onSkipToQuiz={() => changeView('quiz', true)}
                  />
                </div>
              )}

              {effectiveView === 'curated-things' && (
                <div className="bg-white/80 backdrop-blur-md border border-stone-200/60 rounded-[32px] p-6 md:p-12 shadow-sm relative overflow-hidden">
                  <ThingsCuratedView
                    cityId={cityId || 'marrakech'}
                    onSelectActivity={(_id, name) => {
                      setQuizAnswer('interests', name);
                      changeView('results', true);
                    }}
                    onSkipToQuiz={() => changeView('quiz', true)}
                  />
                </div>
              )}

              {effectiveView === 'shopping-categories' && (
                <div className="bg-white/80 backdrop-blur-md border border-stone-200/60 rounded-[32px] p-6 md:p-12 shadow-sm relative overflow-hidden">
                  <ShoppingCategoryPage
                    onSelectDomain={(domain) => {
                      useExploreStore.getState().setFilter('shopDomain', domain);
                      changeView('results', true);
                    }}
                    onSelectCategory={(catId) => {
                      if (catId === 'fashion-accessories') {
                        setQuizAnswer('shop-intent', 'shop-branch-fashion');
                      } else if (catId === 'home-lifestyle') {
                        setQuizAnswer('shop-intent', 'shop-branch-crafts');
                      } else if (catId === 'health-beauty') {
                        setQuizAnswer('shop-intent', 'shop-branch-gifts');
                        setQuizAnswer('shop-gifts-focus', 'shop-item-argan');
                      } else if (catId === 'food-beverage') {
                        setQuizAnswer('shop-intent', 'shop-branch-gifts');
                        setQuizAnswer('shop-gifts-focus', 'shop-item-spices');
                      } else if (catId === 'electronics-gadgets') {
                        setQuizAnswer('shop-intent', 'shop-branch-workshops');
                        setQuizAnswer('shop-workshop-vibe', 'shop-exp-essentials');
                      } else {
                        setQuizAnswer('shop-intent', 'shop-branch-gifts');
                      }
                      changeView('results', true);
                    }}
                    onSelectSubTag={(tag) => {
                      const t = tag.toLowerCase();
                      if (t === 'leather') {
                        setQuizAnswer('shop-intent', 'shop-branch-fashion');
                        setQuizAnswer('shop-fashion-focus', 'shop-item-leather');
                      } else if (t === 'spices') {
                        setQuizAnswer('shop-intent', 'shop-branch-gifts');
                        setQuizAnswer('shop-gifts-focus', 'shop-item-spices');
                      } else if (t === 'pottery' || t === 'ceramics') {
                        setQuizAnswer('shop-intent', 'shop-branch-crafts');
                        setQuizAnswer('shop-crafts-focus', 'shop-item-ceramics');
                      } else if (t === 'carpet' || t === 'rugs') {
                        setQuizAnswer('shop-intent', 'shop-branch-crafts');
                        setQuizAnswer('shop-crafts-focus', 'shop-item-rugs');
                      } else {
                        setQuizAnswer('shop-intent', 'shop-branch-gifts');
                      }
                      changeView('results', true);
                    }}
                    onSkipToQuiz={() => changeView('quiz', true)}
                  />
                </div>
              )}

              {effectiveView === 'quiz' && effectiveCategory && (
                <div className="bg-white/60 backdrop-blur-md border border-stone-200/60 rounded-[32px] p-4 sm:p-6 md:p-10 shadow-sm relative overflow-hidden">
                  {/* Subtle design element: elegant pattern or glow */}
                  <div className="absolute top-0 right-0 w-64 h-64 bg-stone-100 rounded-full blur-3xl -z-10 opacity-30" />
                  
                  <CategoryQuiz 
                    questions={effectiveQuestions}
                    listings={realListings}
                    categoryId={effectiveCategory}
                    onBack={handleBack}
                    onComplete={(answers) => {
                      if (Object.keys(answers).length === 0) {
                        // Skip clicked: clear category profile and manual filters
                        useExploreStore.getState().clearCategoryProfile(effectiveCategory);
                        useExploreStore.getState().resetFilters();
                      } else {
                        // Complete clicked: persist answers into category profile
                        useExploreStore.getState().saveCategoryProfile(effectiveCategory, answers);
                      }
                      // Go to results with a real URL + history entry (refresh-safe, Back-friendly)
                      changeView('results', true);
                    }}
                  />
                </div>
              )}

              {effectiveView === 'results' && <ResultPage />}
              
              {effectiveView === 'listing' && <CategoryListing />}

              {effectiveView === 'detail' && <DetailView item={activeItem} onBack={handleBack} />}
            </Suspense>
          </motion.div>
        </AnimatePresence>
      </main>

      {favoritesOpen && (
        <Suspense fallback={null}>
          <FavoritesDrawer isOpen={favoritesOpen} onClose={() => setFavoritesOpen(false)} />
        </Suspense>
      )}
    </div>
  );
}
