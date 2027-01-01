import { getStayPrice, getStayPriceMad } from '../engine/stayAdapter';

export type StayBudgetTierId = 'price-budget' | 'price-mid' | 'price-premium';

/** Returns estimated nightly price in MAD (0 when unknown). */
export function getStayNightlyMad(item: any): number {
  const eur = getStayPrice(item);
  if (!(eur > 0)) return 0;
  const mad = getStayPriceMad(eur, item?.city);
  return Number.isFinite(mad) && mad > 0 ? Math.round(mad) : 0;
}

/** Unified 5-point rating across Google, generic rating, Booking.com, and Tripadvisor. */
export function getUnifiedItemRating(item: any): number {
  if (!item) return 0;
  const candidates = [
    item.googleRating,
    item.rating,
    item.bookingRating,
    item.tripadvisorRating,
  ];
  for (const c of candidates) {
    const n = Number(c);
    if (Number.isFinite(n) && n > 0 && n <= 5) return n;
  }
  return 0;
}

/** Real MAD/night budget buckets for Morocco stays. */
export function matchesStayBudgetTier(item: any, tierId: string): boolean {
  const mad = getStayNightlyMad(item);
  if (!(mad > 0)) return false;
  if (tierId === 'price-budget') return mad < 800;
  if (tierId === 'price-mid') return mad >= 800 && mad <= 1800;
  if (tierId === 'price-premium') return mad > 1800;
  return false;
}

/** Checks real family/kid-friendly stay signals instead of missing isKidFriendly field. */
export function matchesStayFamilyFriendly(item: any): boolean {
  if (!item) return false;
  if (item.isKidFriendly === true || item.kidsStayFree === true) return true;
  const groupTypes = Array.isArray(item.groupTypes) ? item.groupTypes : [];
  if (groupTypes.some((g: any) => /famil|kid/i.test(String(g)))) return true;
  const vibeTags = Array.isArray(item.vibeTags) ? item.vibeTags : [];
  if (vibeTags.some((v: any) => /famil|kid/i.test(String(v)))) return true;
  const tags = Array.isArray(item.tags) ? item.tags : [];
  return tags.some((t: any) => /famil|kid/i.test(String(t)));
}

/** Matches stays with verified workspace or coworking facilities (consistent count & filter). */
export function matchesStayWorkspace(item: any): boolean {
  if (!item) return false;
  if (item.hasWorkspace === true) return true;
  const roomFeatures = Array.isArray(item.roomFeatures) ? item.roomFeatures : [];
  if (roomFeatures.some((f: any) => /workspace|desk/i.test(String(f)))) return true;
  const pool = [
    ...(Array.isArray(item.tags) ? item.tags : []),
    ...(Array.isArray(item.vibeTags) ? item.vibeTags : []),
    ...(Array.isArray(item.amenities) ? item.amenities : []),
  ];
  return pool.some((t: any) => /cowork|workspace/i.test(String(t)));
}

/** Matches hidden-gem stays using real isHiddenGem flag or tags. */
export function matchesStayHiddenGem(item: any): boolean {
  if (!item) return false;
  if (item.isHiddenGem === true) return true;
  const pool = [
    ...(Array.isArray(item.tags) ? item.tags : []),
    ...(Array.isArray(item.vibeTags) ? item.vibeTags : []),
  ];
  return pool.some((t: any) => /hidden-?gem|off-the-beaten-path/i.test(String(t)));
}

export function isStayCardPaymentAccepted(item: any): boolean {
  const methods = Array.isArray(item?.paymentMethods) ? item.paymentMethods : [];
  if (
    methods.some((m: any) =>
      ['visa', 'mastercard', 'amex', 'apple_pay', 'google_pay', 'credit_card', 'cmi', 'card'].includes(
        String(m).toLowerCase()
      )
    )
  ) {
    return true;
  }
  const tags = Array.isArray(item?.tags) ? item.tags : [];
  return tags.some((t: any) => String(t).toLowerCase() === 'cards-accepted');
}
