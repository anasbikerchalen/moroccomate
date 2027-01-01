import React, { lazy } from 'react';
import { extractLangFromPath } from './utils/localeRouting';

type ModuleWithDefault<T extends React.ComponentType<any>> = { default: T };

interface PreloadableRoute<T extends React.ComponentType<any>> {
  Component: React.ComponentType<React.ComponentProps<T>>;
  preload: () => Promise<void>;
}

/**
 * Creates a lazy route component that can be preloaded before React mounts.
 * Once resolved, Component renders the loaded module synchronously (skipping
 * any Suspense fallback flash on initial hydration over pre-rendered HTML).
 * Preserves retry + stale-chunk reload recovery from the previous lazyWithRetry.
 */
function createPreloadableLazy<T extends React.ComponentType<any>>(
  factory: () => Promise<ModuleWithDefault<T>>
): PreloadableRoute<T> {
  let resolved: T | null = null;
  let pending: Promise<ModuleWithDefault<T>> | null = null;

  const loadWithRetry = async (): Promise<ModuleWithDefault<T>> => {
    const reloadKey = 'chunk_reload_' + window.location.pathname;
    try {
      const mod = await factory();
      resolved = mod.default;
      try {
        sessionStorage.removeItem(reloadKey);
      } catch {
        // ignore storage errors
      }
      return mod;
    } catch (error) {
      console.warn('Dynamic chunk import failed, retrying...', error);
      try {
        await new Promise((resolve) => setTimeout(resolve, 600));
        const mod = await factory();
        resolved = mod.default;
        try {
          sessionStorage.removeItem(reloadKey);
        } catch {
          // ignore storage errors
        }
        return mod;
      } catch (retryError) {
        try {
          const lastReload = Number(sessionStorage.getItem(reloadKey) || '0');
          if (!lastReload || Date.now() - lastReload > 10000) {
            sessionStorage.setItem(reloadKey, String(Date.now()));
            window.location.reload();
          }
        } catch {
          window.location.reload();
        }
        throw retryError;
      }
    }
  };

  const getPromise = () => {
    if (!pending) {
      pending = loadWithRetry().catch((err) => {
        pending = null;
        throw err;
      });
    }
    return pending;
  };

  const LazyInner = lazy(getPromise);

  const Component: React.ComponentType<React.ComponentProps<T>> = (props) => {
    if (resolved) {
      return React.createElement(resolved, props);
    }
    return React.createElement(LazyInner as React.ComponentType<any>, props);
  };

  return {
    Component,
    preload: async () => {
      if (resolved) return;
      await getPromise();
    },
  };
}

export const ExplorePageRoute = createPreloadableLazy(() => import('./components/finder/ExplorePage'));
export const ThingsListingPageRoute = createPreloadableLazy(() => import('./pages/ThingsListingPage'));
export const PlaceListingPageRoute = createPreloadableLazy(() => import('./pages/PlaceListingPage'));
export const PlaceMenuPageRoute = createPreloadableLazy(() => import('./pages/PlaceMenuPage'));
export const NearMePageRoute = createPreloadableLazy(() => import('./components/finder/NearMePage'));
export const DishFinderPageRoute = createPreloadableLazy(() => import('./pages/DishFinderPage'));
export const BlogIndexPageRoute = createPreloadableLazy(() => import('./pages/BlogIndexPage'));
export const BlogArticlePageRoute = createPreloadableLazy(() => import('./pages/BlogArticlePage'));
export const AboutPageRoute = createPreloadableLazy(() => import('./pages/AboutPage'));
export const ContactPageRoute = createPreloadableLazy(() => import('./pages/ContactPage'));
export const PrivacyPolicyPageRoute = createPreloadableLazy(() => import('./pages/PrivacyPolicyPage'));
export const TermsPageRoute = createPreloadableLazy(() => import('./pages/TermsPage'));
export const SitemapPageRoute = createPreloadableLazy(() => import('./pages/SitemapPage'));
export const MoveAroundPageRoute = createPreloadableLazy(() => import('./pages/MoveAroundPage'));
export const ToolsHubPageRoute = createPreloadableLazy(() => import('./pages/ToolsHubPage'));
export const ToolDetailPageRoute = createPreloadableLazy(() => import('./pages/ToolDetailPage'));
export const CompareStaysPageRoute = createPreloadableLazy(() => import('./pages/CompareStaysPage'));

/**
 * Matches the current browser pathname (ignoring locale prefixes) and preloads
 * that page's chunk before React replaces the pre-rendered HTML.
 */
export function preloadRouteForPath(rawPathname: string): Promise<void> {
  const { basePath } = extractLangFromPath(rawPathname || '/');
  const p = basePath.replace(/\/+$/, '') || '/';

  if (p === '/') return Promise.resolve();
  if (p.startsWith('/finder/')) return ExplorePageRoute.preload();
  if (p === '/near-me' || p.startsWith('/near-me/') || p.endsWith('/near-me')) return NearMePageRoute.preload();
  if (/^\/place\/[^/]+\/(food|eat|sleep|stay)\/[^/]+\/menu$/.test(p)) return PlaceMenuPageRoute.preload();
  if (p.startsWith('/place/')) return PlaceListingPageRoute.preload();
  if (p.startsWith('/things/')) return ThingsListingPageRoute.preload();
  if (p === '/dishes' || p.startsWith('/dishes/')) return DishFinderPageRoute.preload();
  if (p === '/blog') return BlogIndexPageRoute.preload();
  if (p.startsWith('/blog/')) return BlogArticlePageRoute.preload();
  if (p === '/about') return AboutPageRoute.preload();
  if (p === '/contact') return ContactPageRoute.preload();
  if (p === '/privacy' || p === '/privacy-policy') return PrivacyPolicyPageRoute.preload();
  if (p === '/terms' || p === '/terms-of-use') return TermsPageRoute.preload();
  if (p === '/sitemap') return SitemapPageRoute.preload();
  if (p === '/move-around' || p.startsWith('/move-around/')) return MoveAroundPageRoute.preload();
  if (p === '/tools') return ToolsHubPageRoute.preload();
  if (p.startsWith('/tools/')) return ToolDetailPageRoute.preload();
  if (p === '/compare-stays') return CompareStaysPageRoute.preload();

  return Promise.resolve();
}
