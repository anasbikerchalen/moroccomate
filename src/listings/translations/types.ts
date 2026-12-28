import type { AppLanguage } from '../../utils/localeRouting';

export type NonDefaultListingLang = Exclude<AppLanguage, 'en'>;

export interface TranslatableWorryOverride {
  id: string;
  title?: string;
  tag?: string;
  description?: string;
}

export interface TranslatableFaqOverride {
  question: string;
  answer: string;
}

export interface TranslatableEditorialPart {
  heading?: string;
  title?: string;
  body: string;
}

export interface TranslatableStayLogisticsOverride {
  checkIn?: string;
  checkOut?: string;
  luggageStorage?: string;
  parking?: string;
  airportTransfer?: string;
}

export interface TranslatableRoomTypeOverride {
  name?: string;
  view?: string;
  beds?: string;
  urgentText?: string;
}

export interface TranslatableNeighborhoodDistanceOverride {
  label?: string;
  distance?: string;
  time?: string;
}

export interface TranslatableReviewHighlightsOverride {
  solo?: string;
  couples?: string;
  families?: string;
  business?: string;
  nomad?: string;
}

export interface TranslatableMenuItemOverride {
  id: string;
  name?: string;
  description?: string;
  portionNotes?: string;
}

export interface TranslatableMenuSectionOverride {
  id: string;
  title?: string;
  description?: string;
  items?: TranslatableMenuItemOverride[];
}

export interface TranslatableMenuOverride {
  lastUpdated?: string;
  sections?: TranslatableMenuSectionOverride[];
}

export interface TranslatableShopPriceItemOverride {
  item?: string;
  range?: string;
  priceEstimate?: string;
  unit?: string;
}

export interface ListingLocaleOverride {
  description?: string;
  short_description?: string;
  tip?: string;
  pros?: string[];
  cons?: string[];
  bestTimeToVisit?: string;
  seasonalHoursNote?: string;
  customStory?: string;
  branchNote?: string;
  quickFacts?: { label: string; value: string }[];
  editorialGuide?: TranslatableEditorialPart[];
  knowBeforeYouGo?: string[];
  faqs?: TranslatableFaqOverride[];
  worries?: TranslatableWorryOverride[];
  // Shared / Stay fields
  highlights?: string[];
  goodToKnow?: string[];
  includedItems?: string[];
  requirements?: string[];
  houseRules?: string[];
  ownerAnswer?: string;
  locationSummary?: string;
  neighborhoodOverview?: string;
  hiddenFeesNotice?: string;
  availabilityText?: string;
  cancellationPolicy?: string;
  childPolicy?: string;
  foodStyles?: string[];
  bestDishes?: string[];
  logistics?: TranslatableStayLogisticsOverride;
  roomTypes?: TranslatableRoomTypeOverride[];
  neighborhoodDistances?: TranslatableNeighborhoodDistanceOverride[];
  reviewHighlights?: TranslatableReviewHighlightsOverride;
  menu?: TranslatableMenuOverride;
  // Shop-specific translatable fields
  productCategories?: string[];
  whatTheySell?: TranslatableShopPriceItemOverride[];
  navSteps?: string[];
  landmark?: string;
  distanceText?: string;
  returnPolicy?: string;
  atmosphere?: string;
  history?: string;
  ownerBio?: string;
  fridayHours?: string;
  ramadanHours?: string;
  reviewSummary?: string;
  shippingDetails?: string;
  haggleNote?: string;
}

export type CityCategoryLangTranslations = Record<string, ListingLocaleOverride>;

export type ListingTranslationRecord = Partial<
  Record<NonDefaultListingLang, ListingLocaleOverride>
>;
