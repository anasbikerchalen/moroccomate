import React, { useMemo, useState } from 'react';
import {
  ShieldCheck,
  Sparkles,
  Map,
  CheckSquare,
  Clock,
  HelpCircle,
  MessageSquareText,
} from 'lucide-react';
import type { ActivityListing } from '../../things-to-do';
import { getCityLabel } from '../../things-to-do';
import { ActivityHeader } from './ActivityHeader';
import { ActivityExperiencesSection } from './ActivityExperiencesSection';
import { ActivityHighlightsSection } from './ActivityHighlightsSection';
import { ActivityNearbySection } from './ActivityNearbySection';
import {
  ActivityPracticalSummary,
  ActivityBookingAndScheduleStrip,
} from './ActivityLogisticsBroadsheet';
import { ActivityIncludedSection } from './ActivityIncludedSection';
import { ActivityExcludedSection } from './ActivityExcludedSection';
import { ActivityWhatToBringSection } from './ActivityWhatToBringSection';
import { ActivityMeetingPointBanner } from './ActivityMeetingPointBanner';
import { ActivityReviewsSection } from './ActivityReviewsSection';
import PlaceReviewsSection from '../reviews/PlaceReviewsSection';
import WorriesSection from '../worries/WorriesSection';
import PlaceFAQSection from '../common/PlaceFAQSection';
import { buildPlaceFaqs } from '../../data/seo/faqEngine';
import { useAppLanguage } from '../../utils/localeRouting';
import { getPlaceUiCopy } from '../../data/placeUiI18n';
import ListingSectionNavigator, { type ListingNavigatorItem } from '../finder/ListingSectionNavigator';
import { hasVerifiedReviews, hasVerifiedWorries } from '../finder/listingNavUtils';
import { type ReviewSource } from '../../types/reviews';
import { StaggeredCamelSection } from '../finder/StaggeredCamelSection';
interface ActivityTemplateViewProps {
  activity: ActivityListing;
}

/**
 * The complete Things To Do listing page — one reusable, data-driven
 * activity template. A cooking class, desert trip, surf lesson or museum
 * visit all render from this same structure without changing the design.
 *
 * Conditional rendering: sections without data never show (no empty boxes).
 */
export const ActivityTemplateView: React.FC<ActivityTemplateViewProps> = ({ activity }) => {
  const lang = useAppLanguage();
  const ui = useMemo(() => getPlaceUiCopy(lang), [lang]);
  const [selectedReviewSource, setSelectedReviewSource] = useState<ReviewSource | null>(null);
  const v = activity.visibility || {};
  const cityLabel = getCityLabel(activity.city);
  const activityFaqs = useMemo(
    () => buildPlaceFaqs({ listing: activity, category: 'things-to-do', cityLabel, lang }),
    [activity, cityLabel, lang]
  );

  const hasWorries = v.show_worries !== false && hasVerifiedWorries(activity.worries);
  const hasExperience =
    (v.show_experiences !== false && Array.isArray(activity.experiences) && activity.experiences.length > 0) ||
    (v.show_highlights !== false && Array.isArray(activity.highlights) && activity.highlights.length > 0);
  const hasPracticalSummary = Boolean(
    (v.show_pricing !== false && activity.pricing) ||
      (v.show_payment !== false &&
        activity.payment &&
        Array.isArray(activity.payment.methods) &&
        activity.payment.methods.length > 0) ||
      (v.show_duration !== false && activity.duration_minutes && activity.duration_minutes > 0) ||
      (v.show_group_size !== false && (activity.capacity || activity.suitability)) ||
      (v.show_languages !== false && Array.isArray(activity.languages) && activity.languages.length > 0)
  );
  const hasNearbyOrPrice =
    (v.show_nearby !== false && Array.isArray(activity.nearby_places) && activity.nearby_places.length > 0) ||
    hasPracticalSummary;
  const hasIncludedOrBring =
    (v.show_included !== false && Array.isArray(activity.included_items) && activity.included_items.length > 0) ||
    (v.show_excluded !== false && Array.isArray(activity.excluded_items) && activity.excluded_items.length > 0) ||
    (v.show_requirements !== false && Array.isArray(activity.requirements) && activity.requirements.length > 0);
  const hasSchedule =
    v.show_schedule !== false &&
    Boolean((activity.schedule?.slots && activity.schedule.slots.length > 0) || activity.schedule_text);
  const hasBooking =
    v.show_booking !== false &&
    Boolean(
      activity.booking &&
        (activity.booking.booking_required ||
          activity.booking.reservation_required ||
          activity.booking.instant_booking ||
          activity.booking.booking_url)
    );
  const hasCancellation =
    v.show_cancellation !== false &&
    Boolean(
      activity.cancellation &&
        (activity.cancellation.free_cancellation ||
          activity.cancellation.non_refundable ||
          activity.cancellation.deadline_hours ||
          activity.cancellation.cancellation_type)
    );
  const hasCoords = Boolean(
    activity.coordinates || (activity.latitude && activity.longitude)
  );
  const hasMeetingPoint =
    v.show_meeting_point !== false &&
    Boolean(activity.meeting_point || activity.address || activity.neighborhood || hasCoords);
  const hasScheduleOrMeeting = hasSchedule || hasBooking || hasCancellation || hasMeetingPoint;
  const hasReviews =
    v.show_reviews !== false &&
    (hasVerifiedReviews(activity.reviewsData) ||
      (Array.isArray(activity.reviews) && activity.reviews.length > 0));

  const navItems: ListingNavigatorItem[] = [
    {
      id: 'worries',
      label: 'Worries',
      targetId: 'activity-worries-section',
      icon: <ShieldCheck className="w-4 h-4" />,
      available: hasWorries,
    },
    {
      id: 'experience',
      label: 'Experience',
      targetId: 'activity-experience-section',
      icon: <Sparkles className="w-4 h-4" />,
      available: hasExperience,
    },
    {
      id: 'nearby-price',
      label: 'Map & Price',
      targetId: 'activity-nearby-price-section',
      icon: <Map className="w-4 h-4" />,
      available: hasNearbyOrPrice,
    },
    {
      id: 'included',
      label: 'Included',
      targetId: 'activity-included-section',
      icon: <CheckSquare className="w-4 h-4" />,
      available: hasIncludedOrBring,
    },
    {
      id: 'schedule',
      label: 'Hours & Meeting',
      targetId: hasSchedule || hasBooking || hasCancellation ? 'activity-schedule-section' : 'activity-meeting-section',
      icon: <Clock className="w-4 h-4" />,
      available: hasScheduleOrMeeting,
    },
    {
      id: 'faq',
      label: 'FAQ',
      targetId: 'activity-faq-section',
      icon: <HelpCircle className="w-4 h-4" />,
      available: v.show_faq !== false && activityFaqs.length > 0,
    },
    {
      id: 'reviews',
      label: 'Reviews',
      targetId: 'activity-reviews-section',
      icon: <MessageSquareText className="w-4 h-4" />,
      available: hasReviews,
    },
  ];

  return (
    <div className="w-full pb-10">
      {/* 1. Header: Unified editorial hero with skyline watermark */}
      <ActivityHeader
        activity={activity}
        activeReviewSource={selectedReviewSource}
        onSelectReviewSource={setSelectedReviewSource}
      />

      <div id="listing-details-start" className="scroll-mt-14" />

      {/* Sticky Section Navigator */}
      <ListingSectionNavigator items={navItems} />

      <div className="mx-auto w-full max-w-6xl px-4 pt-8 sm:px-6 lg:px-8 space-y-7">
        {/* 2. "Things You're Worried About!" — placed right under upper part of page */}
        {hasWorries && activity.worries && (
          <div id="activity-worries-section">
            <WorriesSection worries={activity.worries} />
          </div>
        )}

        {/* 3. Row 1: "What you'll experience" (Left) + "Why visit?" (Right) */}
      <div id="activity-experience-section" className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-stretch">
        <div className="lg:col-span-7">
          {v.show_experiences !== false && (
            <ActivityExperiencesSection experiences={activity.experiences} />
          )}
        </div>
        <div className="lg:col-span-5">
          {v.show_highlights !== false && <ActivityHighlightsSection highlights={activity.highlights} />}
        </div>
      </div>

      {/* 3. Row 2: "Around the experience" (Full Width) + Staggered "Logistics & Rates" */}
      {hasNearbyOrPrice && (
        <div id="activity-nearby-price-section" className="space-y-9">
          {v.show_nearby !== false && Array.isArray(activity.nearby_places) && activity.nearby_places.length > 0 && (
            <ActivityNearbySection
              activityName={activity.name}
              cityLabel={cityLabel}
              nearbyPlaces={activity.nearby_places}
            />
          )}

          {hasPracticalSummary && (
            <StaggeredCamelSection
              id="activity-rates-section"
              align="right"
              topic="hoursCost"
              guideLabel={ui.sectionGuides.thingsRates}
              tone="gold"
            >
              <ActivityPracticalSummary activity={activity} />
            </StaggeredCamelSection>
          )}
        </div>
      )}

      {/* 4. Row 4: Included / Not included / What to bring */}
      {hasIncludedOrBring && (
        <div id="activity-included-section" className="space-y-7">
          {v.show_included !== false && <ActivityIncludedSection includedItems={activity.included_items} />}
          {v.show_excluded !== false && <ActivityExcludedSection excludedItems={activity.excluded_items} />}
          {v.show_requirements !== false && <ActivityWhatToBringSection requirements={activity.requirements} />}
        </div>
      )}

      {/* 5. Row 5: Staggered Schedule / Booking / Cancellation Broadsheet Strip */}
      {(hasSchedule || hasBooking || hasCancellation) && (
        <StaggeredCamelSection
          id="activity-schedule-section"
          align="left"
          topic="schedule"
          guideLabel={ui.sectionGuides.thingsSchedule}
          tone="olive"
        >
          <ActivityBookingAndScheduleStrip activity={activity} />
        </StaggeredCamelSection>
      )}

      {/* 7. Meeting point (Full width) */}
      {hasMeetingPoint && (
        <div id="activity-meeting-section">
          <ActivityMeetingPointBanner activity={activity} />
        </div>
      )}

      {/* 7b. Frequently Asked Questions */}
      {v.show_faq !== false && activityFaqs.length > 0 && (
        <div id="activity-faq-section">
          <PlaceFAQSection
            faqs={activityFaqs}
            placeName={activity.name}
            subtitle="Essential visitor logistics, ticket pricing, inclusions, and meeting point details"
          />
        </div>
      )}

      {/* 8. Multi-platform Traveler Reviews & Community Intelligence */}
      {hasReviews && (
        <div id="activity-reviews-section">
          {hasVerifiedReviews(activity.reviewsData) ? (
            <PlaceReviewsSection
              reviewsData={activity.reviewsData}
              placeName={activity.name}
              category="things-to-do"
              externalSelectedSource={selectedReviewSource}
              onSelectedSourceChange={setSelectedReviewSource}
            />
          ) : (
            <ActivityReviewsSection reviews={activity.reviews} />
          )}
        </div>
      )}
      </div>
    </div>
  );
};