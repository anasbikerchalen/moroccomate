/**
 * Canonical shop data types — re-exported from src/listings/types.ts so there is
 * a single source of truth across raw city files, controllers, UI, and Fit Check.
 */
export type {
  CityId,
  ShopDomain,
  PricingModel,
  ShopType,
  AuthenticitySeal,
  PriceLevel,
  PaymentMethod,
  ShopOpeningHours,
  ShopCoordinates,
  ShopShippingInfo,
  ShopProductPriceEstimate,
  ShopHaggleGuide,
  ShopReviewItem,
  ShopWorryEntry,
  ShopListing,
} from '../listings/types';

import type { PriceLevel, PricingModel, ShopDomain, ShopType } from '../listings/types';

export interface ShopQueryFilters {
  city?: string;
  category?: string;
  shopDomain?: ShopDomain;
  type?: ShopType;
  priceLevel?: PriceLevel;
  pricingModel?: PricingModel;
  isVerified?: boolean;
  workshopVisitable?: boolean;
  isLocalFavorite?: boolean;
  search?: string;
  minRating?: number;
}
