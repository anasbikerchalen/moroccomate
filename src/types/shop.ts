/**
 * TypeScript Data Models for Morocco Finder Shops (UI Broadsheet & Adapter Schema)
 */

import type { PlaceReviewsData } from './reviews';
import type { WorryBoxData } from '../data/prototype/worriesPrototype';
import type { AuthenticitySeal, ShopDomain, ShopHaggleGuide } from '../listings/types';

export interface ShopPriceGuideItem {
  item: string;
  range?: string;
  priceEstimate?: string;
  minMad?: number;
  maxMad?: number;
  unit?: string;
  carryOnSafe?: boolean;
  fragile?: boolean;
}

// 1. Shop Type Definition
export interface ShopType {
  id: string;
  name: string;
  icon: string;
  description?: string;
}

// 2. Product Category (Reusable Library)
export interface ProductCategory {
  id: string;
  name: string;
  icon: string;
  description?: string;
  display_order?: number;
}

// 3. Shop Highlight (Reusable Library)
export interface ShopHighlight {
  id: string;
  name: string;
  icon: string;
  description: string;
  display_order?: number;
}

// 4. Nearby Place & Distance (Reusable Library)
export interface ShopNearbyPlace {
  id: string;
  name: string;
  category: 'landmark' | 'square' | 'souk' | 'transport' | 'cafe' | 'restaurant' | 'attraction';
  icon: string;
  latitude: number;
  longitude: number;
  walking_minutes: number;
  travel_mode?: 'walk' | 'drive';
  travel_time_minutes?: number;
  display_order: number;
}

// 5. Pricing Structure
export type ShopPricingType = 'fixed' | 'negotiable' | 'mixed' | 'market_price';

export interface ShopPricing {
  pricing_type: ShopPricingType;
  title?: string;
  note: string;
  price_level?: 'budget' | 'mid-range' | 'premium' | 'luxury';
  haggle_guide?: ShopHaggleGuide;
}

// 6. Payment Methods & Currency
export interface PaymentMethod {
  id: string;
  name: string;
  icon: 'cash' | 'credit-card' | 'contactless' | 'visa' | 'mastercard';
}

export interface ShopPayment {
  cash_currency: string;
  cards_accepted: boolean;
  methods: PaymentMethod[];
  custom_note?: string;
}

// 7. Opening Hours
export type DayOfWeek = 'monday' | 'tuesday' | 'wednesday' | 'thursday' | 'friday' | 'saturday' | 'sunday';

export interface ShopOpeningHourDay {
  day_of_week: DayOfWeek;
  day_label: string;
  short_label: string;
  is_closed: boolean;
  open_time: string; // e.g. "09:30"
  close_time: string; // e.g. "19:00"
  raw_hours?: string; // Preserves split hours like "09:00 - 12:30, 15:00 - 19:00"
}

export interface ShopOpeningHours {
  schedule: ShopOpeningHourDay[];
  timezone?: string;
  note?: string;
  friday_hours?: string;
  ramadan_hours?: string;
}

// 8. Languages
export interface Language {
  id: string;
  name: string;
  code?: string;
}

// 9. Shipping Structure
export type ShippingAvailability = 'none' | 'local' | 'international' | 'international_on_request';

export interface ShopShipping {
  available: boolean;
  international: boolean;
  on_request: boolean;
  partner?: 'dhl' | 'fedex' | 'la_poste' | 'shop_arranges';
  label: string;
  note?: string;
}

// 10. Medina Navigation & Door-Finding Details
export interface ShopMedinaNavigation {
  landmark?: string;
  distance_text?: string;
  what3words?: string;
  nav_steps: string[];
  nearby_landmarks?: string[];
}

// 11. Maker Story, Policies & Experience Details
export interface ShopMakerDetails {
  owner_name?: string;
  owner_bio?: string;
  established_year?: number;
  history?: string;
  return_policy?: string;
  tip?: string;
  atmosphere?: string;
  crowd_level?: 'quiet' | 'moderate' | 'busy';
  store_size?: 'boutique' | 'medium' | 'large' | 'department-store';
  best_time_to_visit?: string;
  has_no_pressure?: boolean;
  workshop_visitable?: boolean;
  whatsapp_number?: string;
}

// 12. Shop Media / Photos
export interface ShopMedia {
  id: string;
  file_url: string;
  media_type: 'hero' | 'gallery';
  display_order: number;
  alt_text: string;
}

// 13. Conditional Section Visibility Flags
export interface ShopSectionVisibility {
  show_worries?: boolean;
  show_wayfinder?: boolean;
  show_products?: boolean;
  show_price_guide?: boolean;
  show_highlights?: boolean;
  show_seals?: boolean;
  show_maker_story?: boolean;
  show_nearby?: boolean;
  show_pricing?: boolean;
  show_payment?: boolean;
  show_opening_hours?: boolean;
  show_languages?: boolean;
  show_shipping?: boolean;
  show_reviews?: boolean;
  show_faq?: boolean;
}

// 14. Main Complete Shop Model
export interface ShopListing {
  id: string;
  name: string;
  slug: string;
  shop_domain: ShopDomain;
  shop_type: ShopType;
  short_description: string;

  // Location
  city: string;
  neighborhood: string;
  address: string;
  latitude: number;
  longitude: number;
  directions_url: string;
  medina_nav?: ShopMedinaNavigation;

  // Media
  media: ShopMedia[];

  // Dynamic Relations
  product_categories: ProductCategory[];
  price_guide?: ShopPriceGuideItem[];
  highlights: ShopHighlight[];
  authenticity_seals?: AuthenticitySeal[];
  maker_details?: ShopMakerDetails;
  nearby_places: ShopNearbyPlace[];
  pricing: ShopPricing;
  payment: ShopPayment;
  opening_hours: ShopOpeningHours;
  languages: Language[];
  shipping: ShopShipping;
  worries?: WorryBoxData[] | null;

  // Reviews & Intelligence
  review_summary?: string;
  reviewsData?: PlaceReviewsData;
  faqs?: {
    question: string;
    answer: string;
  }[];

  // Publishing & CMS
  is_published: boolean;
  created_at: string;
  updated_at: string;
  visibility: ShopSectionVisibility;
}
