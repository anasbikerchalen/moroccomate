/**
 * Lightweight GA4 funnel instrumentation helper.
 * Safe in SSR/prerender and when analytics consent is denied.
 */

export type FunnelEventName =
  | 'quiz_start'
  | 'quiz_step_answer'
  | 'quiz_step_skip'
  | 'quiz_skip_all'
  | 'quiz_surprise_me'
  | 'quiz_shortcut_pick'
  | 'quiz_complete'
  | 'quiz_quick_edit'
  | 'quiz_profile_reset'
  | 'zero_match_relaxed'
  | 'stay_fit_open'
  | 'stay_fit_complete'
  | 'shop_fit_open'
  | 'shop_fit_complete'
  | 'affiliate_click'
  | 'view_search_results'
  | 'select_search_result'
  | 'ui_click'
  | 'city_select'
  | 'category_select';

/**
 * Normalizes a search query and skips anything that looks like personal info
 * (email addresses, URLs, or long phone/number strings) before sending to GA4.
 */
export function sanitizeSearchTerm(raw: string): string | null {
  const cleaned = raw.trim().replace(/\s+/g, ' ').toLowerCase().slice(0, 80);
  if (cleaned.length < 2) return null;
  if (cleaned.includes('@') || cleaned.includes('http://') || cleaned.includes('https://')) {
    return null;
  }
  if (/\d{7,}/.test(cleaned.replace(/[\s\-().+]/g, ''))) {
    return null;
  }
  return cleaned;
}

export function trackEvent(
  eventName: FunnelEventName,
  params?: Record<string, string | number | boolean | undefined>
): void {
  if (typeof window === 'undefined') return;
  const gtagFn = (window as unknown as { gtag?: (...args: unknown[]) => void }).gtag;
  if (typeof gtagFn !== 'function') return;
  try {
    const clean: Record<string, string | number | boolean> = {};
    if (params) {
      for (const [k, v] of Object.entries(params)) {
        if (v !== undefined) clean[k] = v;
      }
    }
    gtagFn('event', eventName, clean);
  } catch {
    // Ignore analytics transport errors
  }
}

export function trackSearchQuery(
  rawQuery: string,
  resultsCount: number,
  searchSource: string
): void {
  const searchTerm = sanitizeSearchTerm(rawQuery);
  if (!searchTerm) return;
  trackEvent('view_search_results', {
    search_term: searchTerm,
    results_count: resultsCount,
    search_source: searchSource,
  });
}
