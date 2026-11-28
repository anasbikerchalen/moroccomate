/**
 * Curated Stay Fit Question Bank & Priority Bubbles
 * Distilled from all 16 traveler decision journeys in /user_questions.md.
 * Pure data module (no Vite asset imports) so both UI and node:test can import cleanly.
 */

import type {
  StayFitBubble,
  StayFitBubbleId,
  StayFitQuestion,
} from '../types/stayFit';

export const STAY_FIT_BUBBLES: StayFitBubble[] = [
  {
    id: 'budget',
    title: 'Budget & Hidden Fees',
    shortLabel: 'Budget',
    subtitle: 'Nightly rate, city taxes, breakfast value',
    imageKey: 'budget',
    accentColor: '#C85A32',
    questionIds: ['budget_tier', 'budget_all_in', 'budget_value'],
  },
  {
    id: 'location',
    title: 'Location & Getting Around',
    shortLabel: 'Location',
    subtitle: 'Medina, beach, walkability, parking & transit',
    imageKey: 'location',
    accentColor: '#1F5A3B',
    questionIds: ['loc_setting', 'loc_walkable', 'loc_parking', 'loc_transport'],
  },
  {
    id: 'rooms',
    title: 'Rooms & Sleep Comfort',
    shortLabel: 'Rooms',
    subtitle: 'Beds, AC/heating, quiet sleep, private bath, views',
    imageKey: 'rooms',
    accentColor: '#8B5E3C',
    questionIds: ['room_party', 'room_climate', 'room_noise', 'room_features'],
  },
  {
    id: 'facilities',
    title: 'Facilities & Wellness',
    shortLabel: 'Facilities',
    subtitle: 'Pool, hammam/spa, gym, elevator, rooftop, Wi-Fi',
    imageKey: 'facilities',
    accentColor: '#0E7490',
    questionIds: ['fac_water_relax', 'fac_practical', 'fac_wifi'],
  },
  {
    id: 'food',
    title: 'Food & Dining',
    shortLabel: 'Food',
    subtitle: 'Breakfast, on-site restaurant, halal & dietary needs',
    imageKey: 'food',
    accentColor: '#D97706',
    questionIds: ['food_breakfast', 'food_dining', 'food_dietary'],
  },
  {
    id: 'trust',
    title: 'Cleanliness, Safety & Reviews',
    shortLabel: 'Trust',
    subtitle: 'Cleanliness bar, solo/family safety, guest ratings',
    imageKey: 'trust',
    accentColor: '#059669',
    questionIds: ['trust_cleanliness', 'trust_safety', 'trust_rating'],
  },
  {
    id: 'booking',
    title: 'Booking, Payment & Check-in',
    shortLabel: 'Booking',
    subtitle: 'Free cancellation, cash/card, late arrival, luggage',
    imageKey: 'booking',
    accentColor: '#4338CA',
    questionIds: ['book_cancel', 'book_payment', 'book_checkin'],
  },
  {
    id: 'morocco_locals',
    title: 'Moroccan Locals & Families',
    shortLabel: 'Morocco Locals',
    subtitle: 'Family welcome, kids free, weekend & couple policy',
    imageKey: 'morocco_locals',
    accentColor: '#9F1239',
    questionIds: ['local_couple_family', 'local_kids', 'local_holidays'],
  },
  {
    id: 'accessibility',
    title: 'Accessibility, Work & Pets',
    shortLabel: 'Access & Work',
    subtitle: 'Wheelchair/elevator access, desk setup, pet policy',
    imageKey: 'accessibility',
    accentColor: '#0F766E',
    questionIds: ['acc_mobility', 'acc_workspace', 'acc_pets'],
  },
  {
    id: 'tourists_extras',
    title: 'Language & Excursions',
    shortLabel: 'Tourists & Extras',
    subtitle: 'Staff languages, airport pickup, guided tours',
    imageKey: 'tourists_extras',
    accentColor: '#7C3AED',
    questionIds: ['tour_language', 'tour_transfers', 'tour_excursions'],
  },
];

export const STAY_FIT_QUESTIONS: StayFitQuestion[] = [
  // ── 1. BUDGET & HIDDEN FEES ───────────────────────────────────
  {
    id: 'budget_tier',
    bubbleId: 'budget',
    question: 'What nightly budget feels comfortable for your stay?',
    helperText: 'Matches against property comfort tier & typical nightly rates (approx. MAD & EUR).',
    allowMustHave: true,
    isEssential: true,
    options: [
      { id: 'lean', label: 'Budget / Lean', sub: '~200–650 MAD (€20–65 / night)' },
      { id: 'balanced', label: 'Mid-Range / Balanced', sub: '~650–1,600 MAD (€65–160 / night)' },
      { id: 'premium', label: 'Luxury / Splurge', sub: '1,600+ MAD (€160+ / night)' },
      { id: 'flexible', label: 'Flexible if value is great' },
    ],
  },
  {
    id: 'budget_all_in',
    bubbleId: 'budget',
    question: 'How do you feel about city taxes or extra fees at check-in?',
    options: [
      { id: 'strict_all_in', label: 'Prefer taxes included', sub: 'Avoid surprise city tax or resort fees' },
      { id: 'warn_extra_fees', label: 'Okay if clearly disclosed upfront' },
      { id: 'no_preference', label: 'Not a concern' },
    ],
  },
  {
    id: 'budget_value',
    bubbleId: 'budget',
    question: 'Which money-saving perks matter most to you?',
    multiSelect: true,
    options: [
      { id: 'breakfast_included', label: 'Breakfast included in rate' },
      { id: 'kids_free', label: 'Kids stay free' },
      { id: 'best_review_value', label: 'High value-for-money guest score' },
    ],
  },

  // ── 2. LOCATION & GETTING AROUND ──────────────────────────────
  {
    id: 'loc_setting',
    bubbleId: 'location',
    question: 'Which setting fits your trip best?',
    allowMustHave: true,
    isEssential: true,
    options: [
      { id: 'medina_heart', label: 'Inside / Steps from Medina', sub: 'Historic alleys, souks & traditional riads' },
      { id: 'beachfront', label: 'Near the Beach / Marina', sub: 'Ocean breeze, promenade & seaside walks' },
      { id: 'modern_center', label: 'Modern City Center', sub: 'Wide streets, cafés, easy car & taxi access' },
      { id: 'quiet_nature', label: 'Countryside / Quiet Retreat', sub: 'Gardens, palms, mountains or desert calm' },
    ],
  },
  {
    id: 'loc_walkable',
    bubbleId: 'location',
    question: 'Do you want to walk to attractions and restaurants?',
    options: [
      { id: 'very_walkable', label: 'Yes, walkable is essential', sub: 'Prefer places within a 10–15 min walk' },
      { id: 'taxi_ok', label: 'Short taxi rides are totally fine' },
      { id: 'car_driver', label: 'We have a car or private driver' },
    ],
  },
  {
    id: 'loc_parking',
    bubbleId: 'location',
    question: 'Will you need parking for a rental or personal car?',
    allowMustHave: true,
    options: [
      { id: 'free_onsite', label: 'Free on-site / private parking' },
      { id: 'any_parking', label: 'Nearby public or paid parking is fine' },
      { id: 'no_car', label: 'No car — not needed' },
    ],
  },
  {
    id: 'loc_transport',
    bubbleId: 'location',
    question: 'Do you need easy airport or train/bus station access?',
    options: [
      { id: 'airport_transfer', label: 'Airport shuttle or quick airport access' },
      { id: 'near_station', label: 'Close to train or bus station' },
      { id: 'not_needed', label: 'Not a priority' },
    ],
  },

  // ── 3. ROOMS & SLEEP COMFORT ──────────────────────────────────
  {
    id: 'room_party',
    bubbleId: 'rooms',
    question: 'Who are you booking this stay for?',
    isEssential: true,
    options: [
      { id: 'solo', label: 'Solo traveler' },
      { id: 'couple', label: 'Couple' },
      { id: 'family_kids', label: 'Family with children' },
      { id: 'friends_group', label: 'Friends / Small group' },
      { id: 'large_group', label: 'Large group (5+)' },
    ],
  },
  {
    id: 'room_climate',
    bubbleId: 'rooms',
    question: 'Which room essentials are non-negotiable for you?',
    multiSelect: true,
    allowMustHave: true,
    isEssential: true,
    options: [
      { id: 'ac_required', label: 'Air conditioning (A/C)' },
      { id: 'heating_required', label: 'Heating (winter/mountain nights)' },
      { id: 'private_bath', label: 'Private en-suite bathroom' },
    ],
  },
  {
    id: 'room_noise',
    bubbleId: 'rooms',
    question: 'How sensitive are you to street, medina, or call-to-prayer noise?',
    allowMustHave: true,
    isEssential: true,
    options: [
      { id: 'very_quiet', label: 'Light sleeper — need quiet or soundproof rooms' },
      { id: 'moderate_ok', label: 'Normal city ambiance is okay' },
      { id: 'lively_fine', label: 'Love lively energy, noise doesn’t bother me' },
    ],
  },
  {
    id: 'room_features',
    bubbleId: 'rooms',
    question: 'Any specific room views or layout perks you want?',
    multiSelect: true,
    options: [
      { id: 'sea_mountain_view', label: 'Sea, mountain, or desert view' },
      { id: 'balcony_terrace', label: 'Private balcony or terrace' },
      { id: 'courtyard_patio', label: 'Traditional courtyard / patio access' },
      { id: 'spacious_suite', label: 'Extra spacious / family room setup' },
    ],
  },

  // ── 4. FACILITIES & WELLNESS ──────────────────────────────────
  {
    id: 'fac_water_relax',
    bubbleId: 'facilities',
    question: 'Which relaxation or leisure features do you want on-site?',
    multiSelect: true,
    allowMustHave: true,
    isEssential: true,
    options: [
      { id: 'pool_any', label: 'Swimming pool' },
      { id: 'heated_indoor_pool', label: 'Heated or indoor pool' },
      { id: 'hammam_spa', label: 'Traditional Moroccan hammam or spa' },
      { id: 'rooftop_garden', label: 'Rooftop terrace or garden' },
    ],
  },
  {
    id: 'fac_practical',
    bubbleId: 'facilities',
    question: 'Which daily hotel conveniences do you expect?',
    multiSelect: true,
    options: [
      { id: 'gym', label: 'Fitness center / Gym' },
      { id: 'elevator', label: 'Elevator (no heavy stairs)' },
      { id: 'laundry', label: 'Laundry service' },
      { id: 'room_service', label: 'Room service' },
    ],
  },
  {
    id: 'fac_wifi',
    bubbleId: 'facilities',
    question: 'How important is fast, reliable Wi-Fi in your room?',
    allowMustHave: true,
    options: [
      { id: 'work_video_calls', label: 'Essential — working / video calls' },
      { id: 'casual_browsing', label: 'Important for maps & social media' },
      { id: 'disconnect', label: 'Happy to disconnect' },
    ],
  },

  // ── 5. FOOD & DINING ──────────────────────────────────────────
  {
    id: 'food_breakfast',
    bubbleId: 'food',
    question: 'How important is breakfast at the hotel?',
    allowMustHave: true,
    isEssential: true,
    options: [
      { id: 'included_morning', label: 'Breakfast must be available / included' },
      { id: 'available_onsite', label: 'Nice to have on-site' },
      { id: 'eat_outside', label: 'Happy eating out at local cafés' },
    ],
  },
  {
    id: 'food_dining',
    bubbleId: 'food',
    question: 'What on-site dining or drink setup fits you best?',
    multiSelect: true,
    options: [
      { id: 'onsite_restaurant', label: 'On-site restaurant for lunch/dinner' },
      { id: 'halal_local_focus', label: 'Halal & authentic Moroccan cuisine' },
      { id: 'bar_alcohol_ok', label: 'On-site bar / drinks available' },
      { id: 'dry_family_focus', label: 'Quiet family vibe (prefer no bar/nightclub)' },
    ],
  },
  {
    id: 'food_dietary',
    bubbleId: 'food',
    question: 'Do you have special dietary requirements?',
    multiSelect: true,
    options: [
      { id: 'vegetarian_vegan', label: 'Vegetarian or Vegan options' },
      { id: 'gluten_free', label: 'Gluten-free / allergy requests' },
      { id: 'kids_meals', label: 'Kid-friendly meals' },
      { id: 'none', label: 'No special dietary needs', exclusive: true },
    ],
  },

  // ── 6. CLEANLINESS, SAFETY & REVIEWS ──────────────────────────
  {
    id: 'trust_cleanliness',
    bubbleId: 'trust',
    question: 'What is your cleanliness & comfort expectation?',
    allowMustHave: true,
    isEssential: true,
    options: [
      { id: 'spotless_9plus', label: 'Spotless (9.0+ cleanliness standard)' },
      { id: 'solid_8plus', label: 'Clean & well-maintained (8.0+)' },
      { id: 'budget_basic', label: 'Simple & functional is fine' },
    ],
  },
  {
    id: 'trust_safety',
    bubbleId: 'trust',
    question: 'What safety level do you need for your trip?',
    allowMustHave: true,
    isEssential: true,
    options: [
      { id: 'solo_female_safe', label: 'Extra high — traveling solo / female solo' },
      { id: 'family_safe_high', label: 'High — safe quiet neighborhood for family' },
      { id: 'standard_safe', label: 'Standard traveler caution is fine' },
    ],
  },
  {
    id: 'trust_rating',
    bubbleId: 'trust',
    question: 'How strict are you about traveler review scores?',
    options: [
      { id: 'top_rated_45', label: 'Only 4.5★+ top-rated properties' },
      { id: 'solid_40', label: '4.0★+ well-reviewed stays' },
      { id: 'hidden_gem_ok', label: 'Open to newer / hidden-gem stays' },
    ],
  },

  // ── 7. BOOKING, PAYMENT & CHECK-IN ────────────────────────────
  {
    id: 'book_cancel',
    bubbleId: 'booking',
    question: 'Do you need free cancellation in case plans change?',
    allowMustHave: true,
    isEssential: true,
    options: [
      { id: 'free_cancel', label: 'Yes — free cancellation is a must' },
      { id: 'flexible_dates', label: 'Prefer flexible terms if possible' },
      { id: 'non_refundable_ok', label: 'Locked-in dates, non-refundable is okay' },
    ],
  },
  {
    id: 'book_payment',
    bubbleId: 'booking',
    question: 'How do you plan to pay?',
    multiSelect: true,
    options: [
      { id: 'card_international', label: 'International credit/debit card (Visa/Mastercard)' },
      { id: 'cash_mad', label: 'Cash in Moroccan Dirhams (MAD)' },
      { id: 'cmi_moroccan_card', label: 'Moroccan CMI bank card' },
      { id: 'pay_at_hotel', label: 'Pay at the property (no full prepayment)' },
    ],
  },
  {
    id: 'book_checkin',
    bubbleId: 'booking',
    question: 'Do you have special arrival or check-out needs?',
    multiSelect: true,
    options: [
      { id: 'late_night_24h', label: 'Late-night arrival / 24h reception' },
      { id: 'early_luggage', label: 'Luggage storage before check-in / after check-out' },
      { id: 'standard_hours', label: 'Standard daytime check-in is fine', exclusive: true },
    ],
  },

  // ── 8. MOROCCAN LOCALS & FAMILIES ─────────────────────────────
  {
    id: 'local_couple_family',
    bubbleId: 'morocco_locals',
    question: 'Which domestic / local traveler situation applies to you?',
    options: [
      { id: 'moroccan_family', label: 'Moroccan family stay' },
      { id: 'moroccan_married_couple', label: 'Moroccan married couple (standard ID/documents)' },
      { id: 'unmarried_couple_check', label: 'Moroccan unmarried couple (need policy check)' },
      { id: 'friends_weekend', label: 'Moroccan group of friends getaway' },
    ],
  },
  {
    id: 'local_kids',
    bubbleId: 'morocco_locals',
    question: 'Traveling with children or extended family?',
    options: [
      { id: 'kids_stay_free', label: 'Need kids-stay-free or child-friendly policy' },
      { id: 'family_rooms_pool', label: 'Family rooms & pool / private family space' },
      { id: 'no_kids', label: 'Adults only / no children' },
    ],
  },
  {
    id: 'local_holidays',
    bubbleId: 'morocco_locals',
    question: 'Planning for a local weekend, Eid, Ramadan, or summer trip?',
    multiSelect: true,
    options: [
      { id: 'weekend_getaway', label: 'Short 1–2 night weekend getaway' },
      { id: 'ramadan_eid_offers', label: 'Ramadan / Eid / resident holiday package' },
      { id: 'quiet_family_spaces', label: 'Private & respectful family environment' },
    ],
  },

  // ── 9. ACCESSIBILITY, WORK & PETS ─────────────────────────────
  {
    id: 'acc_mobility',
    bubbleId: 'accessibility',
    question: 'Do you need step-free or wheelchair-accessible rooms?',
    allowMustHave: true,
    options: [
      { id: 'wheelchair_step_free', label: 'Wheelchair accessible / ground-floor step-free' },
      { id: 'elevator_needed', label: 'Elevator required (avoid steep riad stairs)' },
      { id: 'stairs_ok', label: 'Stairs are completely fine' },
    ],
  },
  {
    id: 'acc_workspace',
    bubbleId: 'accessibility',
    question: 'Will you be working remotely during your stay?',
    options: [
      { id: 'quiet_desk_wifi', label: 'Yes — need quiet workspace & strong Wi-Fi' },
      { id: 'casual_laptop', label: 'Light email checking only' },
      { id: 'not_working', label: 'Pure vacation — no work' },
    ],
  },
  {
    id: 'acc_pets',
    bubbleId: 'accessibility',
    question: 'Are you traveling with a pet?',
    allowMustHave: true,
    options: [
      { id: 'pet_friendly_required', label: 'Yes — must be pet-friendly' },
      { id: 'no_pets', label: 'No pets' },
    ],
  },

  // ── 10. LANGUAGE & EXCURSIONS ─────────────────────────────────
  {
    id: 'tour_language',
    bubbleId: 'tourists_extras',
    question: 'Which staff languages help you feel most comfortable?',
    multiSelect: true,
    options: [
      { id: 'english', label: 'English' },
      { id: 'french', label: 'French' },
      { id: 'spanish', label: 'Spanish' },
      { id: 'german', label: 'German' },
      { id: 'arabic', label: 'Arabic / Darija' },
    ],
  },
  {
    id: 'tour_transfers',
    bubbleId: 'tourists_extras',
    question: 'Do you want the property to arrange airport pickup or city transfers?',
    options: [
      { id: 'airport_pickup_needed', label: 'Yes — airport pickup or intercity transfer' },
      { id: 'self_transport', label: 'No — I will arrange my own transport' },
    ],
  },
  {
    id: 'tour_excursions',
    bubbleId: 'tourists_extras',
    question: 'Do you want excursions, surf, desert trips, or guided tours arranged?',
    options: [
      { id: 'excursions_desert_surf', label: 'Yes — desert, surf, or guided experiences' },
      { id: 'walkable_sights', label: 'Just easy access to major sights' },
      { id: 'self_planned', label: 'I’ll book activities separately' },
    ],
  },
];

export const QUESTION_BY_ID: Record<string, StayFitQuestion> = Object.fromEntries(
  STAY_FIT_QUESTIONS.map((q) => [q.id, q])
);

export const BUBBLE_BY_ID: Record<StayFitBubbleId, StayFitBubble> = Object.fromEntries(
  STAY_FIT_BUBBLES.map((b) => [b.id, b])
) as Record<StayFitBubbleId, StayFitBubble>;

export const QUICK_FULL_CHECK_QUESTION_IDS: string[] = STAY_FIT_QUESTIONS
  .filter((q) => q.isEssential)
  .map((q) => q.id);

/**
 * Returns the ordered list of questions for the selected bubbles (or Quick Full Check preset).
 */
export function getQuestionsForSelection(
  selectedBubbles: StayFitBubbleId[],
  quickCheckMode = false
): StayFitQuestion[] {
  if (quickCheckMode) {
    return QUICK_FULL_CHECK_QUESTION_IDS
      .map((id) => QUESTION_BY_ID[id])
      .filter(Boolean);
  }

  const seen = new Set<string>();
  const result: StayFitQuestion[] = [];
  for (const bubbleId of selectedBubbles) {
    const bubble = BUBBLE_BY_ID[bubbleId];
    if (!bubble) continue;
    for (const qId of bubble.questionIds) {
      if (seen.has(qId)) continue;
      const q = QUESTION_BY_ID[qId];
      if (q) {
        seen.add(qId);
        result.push(q);
      }
    }
  }
  return result;
}

/**
 * Splits questions into fast screens of 3 to 5 questions each.
 * Avoids leaving a tiny 1-2 question orphan final screen when it can merge cleanly into <= 5.
 */
export function chunkQuestionsIntoScreens(
  questions: StayFitQuestion[],
  preferredPerScreen = 4
): StayFitQuestion[][] {
  if (questions.length === 0) return [];
  const clampedSize = Math.max(3, Math.min(5, preferredPerScreen));
  if (questions.length <= 5) return [questions];

  const screens: StayFitQuestion[][] = [];
  let idx = 0;

  while (idx < questions.length) {
    const remaining = questions.length - idx;
    if (remaining <= 5) {
      screens.push(questions.slice(idx));
      break;
    }
    // If taking `clampedSize` would leave only 1 or 2 questions at the end, take 3 instead
    // so the final screen has 3-4 questions instead of an awkward 1-question page.
    if (remaining - clampedSize > 0 && remaining - clampedSize < 3 && remaining >= 6) {
      screens.push(questions.slice(idx, idx + 3));
      idx += 3;
    } else {
      screens.push(questions.slice(idx, idx + clampedSize));
      idx += clampedSize;
    }
  }

  return screens;
}
