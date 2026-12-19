/**
 * Lightweight GA4 funnel instrumentation helper.
 * Safe in SSR/prerender and when analytics consent is denied.
 */

export type FunnelEventName =
  | 'quiz_start'
  | 'quiz_step_answer'
  | 'quiz_step_skip'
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
  | 'affiliate_click';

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
