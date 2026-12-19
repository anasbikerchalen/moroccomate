import React from 'react';
import { ShopListing } from '../../../types/shop';
import type { ReviewSource } from '../../../types/reviews';
import { ShopProductsSection } from './ShopProductsSection';
import { ShopPriceGuideSection } from './ShopPriceGuideSection';
import { ShopHighlightsSection } from './ShopHighlightsSection';
import { ShopNearbySection } from './ShopNearbySection';
import { ShopWayfinderSection } from './ShopWayfinderSection';
import { ShopMakerAuthSection } from './ShopMakerAuthSection';
import { ShopBargainCompanion } from './ShopBargainCompanion';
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

  const isEssentials = shop.shop_domain === 'essentials';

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

  const hasWayfinder = v.show_wayfinder !== false && Boolean(shop.medina_nav);
  const hasMakerAuth = Boolean(
    (v.show_seals !== false &&
      !isEssentials &&
      Array.isArray(shop.authenticity_seals) &&
      shop.authenticity_seals.length > 0) ||
      (v.show_maker_story !== false && shop.maker_details)
  );

  const hasProducts =
    v.show_products !== false &&
    Array.isArray(shop.product_categories) &&
    shop.product_categories.length > 0;
  const hasHighlights =
    v.show_highlights !== false &&
    Array.isArray(shop.highlights) &&
    shop.highlights.length > 0;

  return (
    <div className="space-y-8 pb-10">
      {/* 1. "Things You're Worried About!" — strictly rendered when verified shop worries exist */}
      {v.show_worries !== false && hasVerifiedWorries(shop.worries) && shop.worries && (
        <div id="shop-worries-section">
          <WorriesSection
            worries={shop.worries}
            title={ui.shop.sections.worriesTitle}
            subtitle={ui.shop.sections.worriesSubtitle}
          />
        </div>
      )}

      {/* 2. Row 1: "What you'll find" (Left) + "Why visit?" (Right) */}
      {(hasProducts || hasHighlights) && (
        <div id="shop-items-section" className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
          {hasProducts && (
            <div className={hasHighlights ? 'lg:col-span-7' : 'lg:col-span-12'}>
              <ShopProductsSection
                categories={shop.product_categories}
                shopDomain={shop.shop_domain}
              />
            </div>
          )}
          {hasHighlights && (
            <div className={hasProducts ? 'lg:col-span-5' : 'lg:col-span-12'}>
              <ShopHighlightsSection highlights={shop.highlights} />
            </div>
          )}
        </div>
      )}

      {/* 2b. Medina Door-Finder & Physical Landmarks */}
      {hasWayfinder && (
        <div id="shop-wayfinder-section">
          <ShopWayfinderSection medinaNav={shop.medina_nav} />
        </div>
      )}

      {/* 2c. Typical items & verified MAD price guide (Unboxed Atelier Ledger) */}
      {v.show_price_guide !== false && shop.price_guide && shop.price_guide.length > 0 && (
        <div id="shop-price-guide-section">
          <ShopPriceGuideSection items={shop.price_guide} />
        </div>
      )}

      {/* 2d. Fair-Price & Bargain Companion (only for negotiable / mixed / market craft shops) */}
      <ShopBargainCompanion
        shopDomain={shop.shop_domain}
        pricing={shop.pricing}
        priceGuide={shop.price_guide}
      />

      {/* 2e. Authenticity Seals & Maker Story */}
      {hasMakerAuth && (
        <div id="shop-maker-auth-section">
          <ShopMakerAuthSection
            shopDomain={shop.shop_domain}
            seals={shop.authenticity_seals}
            makerDetails={shop.maker_details}
          />
        </div>
      )}

      {/* 3. Row 2: "Around the shop" (Full Width) + Staggered "Pricing & Payment" Ledger */}
      {(hasNearby || hasPricingOrPayment) && (
        <div id="shop-nearby-pay-section" className="space-y-9">
          {hasNearby && (
            <ShopNearbySection
              shopName={shop.name}
              nearbyPlaces={shop.nearby_places}
              originCoords={
                Number.isFinite(shop.latitude) && Number.isFinite(shop.longitude)
                  ? { lat: shop.latitude, lng: shop.longitude }
                  : undefined
              }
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

      {/* 4. Row 3 & 4: Full-Width Opening Hours, Spoken Languages & Shipping Broadsheet */}
      {hasHoursStripData && (
        <section id="shop-hours-section">
          <ShopHoursShippingStrip
            shopDomain={shop.shop_domain}
            openingHours={shop.opening_hours}
            languages={shop.languages}
            shipping={shop.shipping}
            showOpeningHours={v.show_opening_hours !== false}
            showLanguages={v.show_languages !== false}
            showShipping={v.show_shipping !== false}
          />
        </section>
      )}

      {/* 5b. Frequently Asked Questions */}
      {v.show_faq !== false && resolvedFaqs.length > 0 && (
        <div id="shop-faq-section">
          <PlaceFAQSection
            faqs={resolvedFaqs}
            placeName={shop.name}
            subtitle={
              isEssentials
                ? ui.shop.sections.faqSubtitleEssentials
                : ui.shop.sections.faqSubtitleArtisan
            }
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
