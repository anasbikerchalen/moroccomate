import type { TagRule } from '../data/controllers/types';

export function getShopDomain(listing: any): 'artisan' | 'essentials' {
  if (listing?.shopDomain === 'essentials' || listing?.shopDomain === 'artisan') {
    return listing.shopDomain;
  }
  const type = String(listing?.type || '').toLowerCase();
  return type === 'pharmacy' || type === 'supermarket' ? 'essentials' : 'artisan';
}

export const SHOP_TAG_RULES: TagRule[] = [
  { tag: 'fixed-price', condition: (l) => l?.pricingModel === 'fixed' },
  { tag: 'market-price', condition: (l) => l?.pricingModel === 'market_price' },
  { tag: 'verified', condition: (l) => !!l?.isVerified },
  { tag: 'wheelchair-accessible', condition: (l) => !!l?.isWheelchairAccessible },
  { tag: 'delivery', condition: (l) => !!l?.hasDelivery },
  { tag: 'local-favorite', condition: (l) => !!l?.isLocalFavorite },
  { tag: 'workshop', condition: (l) => !!l?.workshopVisitable },
  { tag: 'supermarket', condition: (l) => l?.type === 'supermarket' },
  { tag: 'pharmacy', condition: (l) => l?.type === 'pharmacy' },
  { tag: 'essentials', condition: (l) => getShopDomain(l) === 'essentials' },
  { tag: 'artisan', condition: (l) => getShopDomain(l) === 'artisan' },
  { tag: 'cooperative', condition: (l) => l?.type === 'cooperative' },
  { tag: 'souk', condition: (l) => l?.type === 'souk_stall' },
  { tag: 'boutique', condition: (l) => l?.type === 'boutique' },
  { tag: 'designer-atelier', condition: (l) => l?.type === 'designer_atelier' },
  { tag: 'concept-store', condition: (l) => l?.type === 'concept_store' },
  { tag: 'shipping-available', condition: (l) => !!l?.shipping?.available },
  {
    tag: 'cards-accepted',
    condition: (l) =>
      Array.isArray(l?.paymentMethods) &&
      l.paymentMethods.some((m: string) =>
        ['visa', 'mastercard', 'amex', 'apple_pay', 'google_pay'].includes(String(m).toLowerCase())
      ),
  },
  {
    tag: 'no-pressure',
    condition: (l) => l?.pricingModel === 'fixed' || !!l?.hasNoPressure || !!l?.isLocalFavorite,
  },
  { tag: 'hidden-gem', condition: (l) => !!l?.isHiddenGem },
];

export const SHOP_EXTRA_TAG_RULES: TagRule[] = [
  {
    tag: 'no-haggling',
    condition: (l) => l?.pricingModel === 'fixed' && (l?.authenticitySeals || []).length > 0,
  },
];

export function enrichShopTags(listing: any): any {
  if (!listing) return listing;
  const raw = Array.isArray(listing.tags) ? listing.tags : [];
  const shopDomain = getShopDomain(listing);
  const derived = [...SHOP_TAG_RULES, ...SHOP_EXTRA_TAG_RULES]
    .filter((rule) => {
      try {
        return rule.condition(listing);
      } catch {
        return false;
      }
    })
    .map((rule) => rule.tag);
  if (listing.shopDomain === shopDomain && derived.every((t) => raw.includes(t))) {
    return listing;
  }
  return {
    ...listing,
    shopDomain,
    tags: [...new Set([...raw, ...derived])],
  };
}
