import React from 'react';
import { ShopListing } from '../../../types/shop';
import type { ReviewSource } from '../../../types/reviews';
import { ShopProductsSection } from './ShopProductsSection';
import { ShopPriceGuideSection } from './ShopPriceGuideSection';
import { ShopHighlightsSection } from './ShopHighlightsSection';
import { ShopNearbySection } from './ShopNearbySection';
import {
  ShopHoursShippingStrip,
  ShopPricingPaymentLedger,
} from './ShopLogisticsBroadsheet';
import PlaceReviewsSection from '../../reviews/PlaceReviewsSection';
import WorriesSection from '../../worries/WorriesSection';
import PlaceFAQSection from '../../common/PlaceFAQSection';
import { buildPlaceFaqs, type FaqEntry } from '../../../data/seo/faqEngine';
import { useAppLanguage } from '../../../utils/localeRouting';
import { getPlaceUiCopy } from '../../../data/placeUiI18n';
import { hasVerifiedReviews, hasVerifiedWorries } from '../listingNavUtils';
import { StaggeredCamelSection } from '../StaggeredCamelSection';

interface ShopTemplateViewProps {
  shop: ShopListing;
  faqs?: FaqEntry[];
  externalSelectedSource?: ReviewSource | null;
  onSelectedSourceChange?: (source: ReviewSource | null) => void;
}

export const ShopTemplateView: React.FC<ShopTemplateViewProps> = ({
  shop,
  faqs,
  externalSelectedSource,
  onSelectedSourceChange,
}) => {
  const lang = useAppLanguage();
  const ui = getPlaceUiCopy(lang);
  const v = shop.visibility || {};
  const shopReviewsData = shop.reviewsData || (shop as any).reviews;
  const resolvedFaqs =
    faqs && faqs.length > 0
      ? faqs
      : buildPlaceFaqs({ listing: shop, category: 'shopping', cityLabel: shop.city, lang });

  const hasNearby =
    v.show_nearby !== false &&
    Array.isArray(shop.nearby_places) &&
    shop.nearby_places.length > 0;
  const hasPricingOrPayment = Boolean(
    (v.show_pricing !== false && shop.pricing) ||
      (v.show_payment !== false && shop.payment)
  );
  const hasHoursStripData = Boolean(
    (v.show_opening_hours !== false &&
      shop.opening_hours &&
      Array.isArray(shop.opening_hours.schedule) &&
      shop.opening_hours.schedule.length > 0) ||
      (v.show_languages !== false && Array.isArray(shop.languages) && shop.languages.length > 0) ||
      (v.show_shipping !== false && shop.shipping && shop.shipping.available)
  );

  return (
    <div className="space-y-8 pb-10">
      {/* 1. "Things You're Worried About!" — strictly rendered when verified shop worries exist */}
      {v.show_worries !== false && hasVerifiedWorries(shop.worries) && shop.worries && (
        <div id="shop-worries-section">
          <WorriesSection
            worries={shop.worries}
            title="Things You're Worried About!"
            subtitle="Honest answers to what usually worries shoppers — checked and verified, never guessed."
          />
        </div>
      )}

      {/* 2. Row 1: "What you'll find" (Left) + "Why visit?" (Right) */}
      <div id="shop-items-section" className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-stretch">
        <div className="lg:col-span-7">
          {v.show_products !== false && (
            <ShopProductsSection categories={shop.product_categories} />
          )}
        </div>
        <div className="lg:col-span-5">
          {v.show_highlights !== false && (
            <ShopHighlightsSection highlights={shop.highlights} />
          )}
        </div>
      </div>

      {/* 2b. Typical items & verified MAD price guide (Unboxed Atelier Ledger) */}
      {v.show_price_guide !== false && shop.price_guide && shop.price_guide.length > 0 && (
        <div id="shop-price-guide-section">
          <ShopPriceGuideSection items={shop.price_guide} />
        </div>
      )}

      {/* 3. Row 2: "Around the shop" (Full Width) + Staggered "Pricing & Payment" Ledger */}
      {(hasNearby || hasPricingOrPayment) && (
        <div id="shop-nearby-pay-section" className="space-y-9">
          {hasNearby && (
            <ShopNearbySection
              shopName={shop.name}
              nearbyPlaces={shop.nearby_places}
            />
          )}

          {hasPricingOrPayment && (
            <StaggeredCamelSection
              id="shop-pricing-section"
              align="right"
              topic="shopping"
              guideLabel={ui.sectionGuides.shopPricing}
              tone="terracotta"
            >
              <ShopPricingPaymentLedger
                pricing={v.show_pricing !== false ? shop.pricing : undefined}
                payment={v.show_payment !== false ? shop.payment : undefined}
              />
            </StaggeredCamelSection>
          )}
        </div>
      )}

      {/* 4. Row 3 & 4: Staggered Opening Hours, Spoken Languages & Shipping Broadsheet */}
      {hasHoursStripData && (
        <StaggeredCamelSection
          id="shop-hours-section"
          align="left"
          topic="schedule"
          guideLabel={ui.sectionGuides.shopHours}
          tone="olive"
        >
          <ShopHoursShippingStrip
            openingHours={shop.opening_hours}
            languages={shop.languages}
            shipping={shop.shipping}
            showOpeningHours={v.show_opening_hours !== false}
            showLanguages={v.show_languages !== false}
            showShipping={v.show_shipping !== false}
          />
        </StaggeredCamelSection>
      )}

      {/* 5b. Frequently Asked Questions */}
      {v.show_faq !== false && resolvedFaqs.length > 0 && (
        <div id="shop-faq-section">
          <PlaceFAQSection
            faqs={resolvedFaqs}
            placeName={shop.name}
            subtitle="Verified answers on pricing policy, payment methods, shipping, and craft authenticity"
          />
        </div>
      )}

      {/* 6. Multi-platform Traveler Reviews & Community Intelligence */}
      {v.show_reviews !== false && hasVerifiedReviews(shopReviewsData) && (
        <div id="shop-reviews-section">
          <PlaceReviewsSection
            reviewsData={shopReviewsData}
            placeName={shop.name}
            category="shopping"
            externalSelectedSource={externalSelectedSource}
            onSelectedSourceChange={onSelectedSourceChange}
          />
        </div>
      )}
    </div>
  );
};
