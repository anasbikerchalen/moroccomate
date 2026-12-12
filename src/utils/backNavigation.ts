import type { NavigateOptions } from 'react-router-dom';

const NAV_TRAIL_KEY = 'mm_nav_trail_v1';
const MAX_TRAIL_ITEMS = 15;

let inMemoryTrail: string[] = [];

function readTrail(): string[] {
  if (typeof window === 'undefined') return inMemoryTrail;
  try {
    const raw = window.sessionStorage.getItem(NAV_TRAIL_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        inMemoryTrail = parsed.filter((entry): entry is string => typeof entry === 'string');
      }
    }
  } catch {
    // Ignore sessionStorage restrictions
  }
  return inMemoryTrail;
}

function writeTrail(trail: string[]): void {
  inMemoryTrail = trail.slice(-MAX_TRAIL_ITEMS);
  if (typeof window === 'undefined') return;
  try {
    window.sessionStorage.setItem(NAV_TRAIL_KEY, JSON.stringify(inMemoryTrail));
  } catch {
    // Ignore sessionStorage restrictions
  }
}

/**
 * Records in-app route visits so Back navigation knows whether a real
 * previous internal screen exists (independent of iframe/browser history quirks).
 */
export function recordAppRoute(fullPath: string): void {
  if (!fullPath) return;
  const trail = readTrail();
  if (trail[trail.length - 1] === fullPath) return;
  writeTrail([...trail, fullPath]);
}

export function getPreviousAppRoute(currentFullPath: string): string | null {
  const trail = readTrail();
  for (let i = trail.length - 2; i >= 0; i--) {
    const candidate = trail[i];
    if (candidate && candidate !== currentFullPath) {
      return candidate;
    }
  }
  return null;
}

export interface SafeBackParams {
  fallbackPath: string;
  navigateLang: (to: string | number, options?: NavigateOptions) => void;
  onPendingChange?: (pending: boolean) => void;
}

/**
 * Executes instant, fail-safe Back navigation:
 * 1. If the user has genuine in-app history (`idx > 0` and same-origin/SPA trail), triggers `navigateLang(-1)`.
 * 2. Arms a 240ms watchdog so if the browser/iframe ignores `history.go(-1)`, it falls back immediately to `fallbackPath`.
 * 3. If there is no safe in-app history, navigates straight to `fallbackPath` without waiting.
 */
export function performSafeBack({
  fallbackPath,
  navigateLang,
  onPendingChange,
}: SafeBackParams): () => void {
  if (typeof window === 'undefined') {
    navigateLang(fallbackPath);
    return () => {};
  }

  onPendingChange?.(true);

  const startUrl = window.location.pathname + window.location.search;
  const historyIdx =
    window.history.state && typeof window.history.state.idx === 'number'
      ? window.history.state.idx
      : 0;
  const prevTrailRoute = getPreviousAppRoute(startUrl);
  const hasInternalReferrer =
    typeof document !== 'undefined' &&
    Boolean(document.referrer) &&
    document.referrer.includes(window.location.host);

  const canUseHistoryBack = historyIdx > 0 && (Boolean(prevTrailRoute) || hasInternalReferrer);

  if (!canUseHistoryBack) {
    navigateLang(prevTrailRoute || fallbackPath);
    const resetId = window.setTimeout(() => onPendingChange?.(false), 600);
    return () => window.clearTimeout(resetId);
  }

  let settled = false;
  let fallbackTimer = 0;

  const cleanup = () => {
    if (settled) return;
    settled = true;
    window.clearTimeout(fallbackTimer);
    window.removeEventListener('popstate', onPopState);
    onPendingChange?.(false);
  };

  const onPopState = () => {
    window.clearTimeout(fallbackTimer);
    window.removeEventListener('popstate', onPopState);
    settled = true;
    window.setTimeout(() => onPendingChange?.(false), 120);
  };

  window.addEventListener('popstate', onPopState, { once: true });

  fallbackTimer = window.setTimeout(() => {
    const currentUrl = window.location.pathname + window.location.search;
    if (!settled && currentUrl === startUrl) {
      cleanup();
      navigateLang(prevTrailRoute || fallbackPath, { replace: true });
    } else {
      cleanup();
    }
  }, 240);

  navigateLang(-1);
  return cleanup;
}
