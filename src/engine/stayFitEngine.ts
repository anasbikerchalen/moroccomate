/**
 * Stay Fit Calculation & Decision Assistant Engine
 * --------------------------------------------------------------------------
 * Evaluates any SleepListing against a traveler's selected priority bubbles
 * and answers in real time — WITHOUT mutating the 25 city *.sleep.ts files.
 *
 * Key principles:
 * 1. Skipped / unanswered questions never penalize or inflate the score.
 * 2. Missing or unverified Morocco-specific policies are surfaced honestly
 *    as "Ask host / Unconfirmed" + bundled into a 1-tap WhatsApp message.
 * 3. Must-have dealbreakers weigh 2.2x and cap misleadingly high percentages.
 * 4. Runs the exact same user answers across all stays in the same city to
 *    surface higher-scoring alternatives with a side-by-side comparison.
 */

import type {
  StayFitAlternative,
  StayFitAnswer,
  StayFitBubbleId,
  StayFitBullet,
  StayFitComparisonCell,
  StayFitDimensionScore,
  StayFitEvaluation,
  StayFitProfileInput,
  StayFitUnconfirmedItem,
  StayFitVerdictTier,
} from '../types/stayFit';
import {
  BUBBLE_BY_ID,
  QUESTION_BY_ID,
  STAY_FIT_BUBBLES,
} from '../data/stayFitQuestions';
import { adaptToStayListing, getStayPrice, getStayPriceMad } from './stayAdapter';
import { getStayAffiliateBookingUrl } from '../utils/stayAffiliate';
import { slugify } from '../utils/slugify';
import { buildCitySlugMap, buildPlaceUrl } from '../listings/placeConstants';

interface QuestionEvalResult {
  questionId: string;
  bubbleId: StayFitBubbleId;
  status: 'match' | 'warning' | 'mismatch' | 'unconfirmed';
  score: number | null; // 0..1, null when unconfirmed
  title: string;
  detail: string;
  evidence?: string;
  unconfirmed?: StayFitUnconfirmedItem;
}

// ── Helpers to read real fields consistently ─────────────────────────────

function toLowerJoined(values: unknown): string {
  if (!Array.isArray(values)) return String(values || '').toLowerCase();
  return values.map((v) => String(v || '')).join(' ').toLowerCase();
}

function getListingHaystack(listing: any): string {
  const faqText = Array.isArray(listing?.faqs)
    ? listing.faqs.map((f: any) => `${f?.question || ''} ${f?.answer || ''}`).join(' ')
    : '';
  return [
    listing?.name,
    listing?.type,
    listing?.neighborhood,
    listing?.description,
    listing?.locationSummary,
    listing?.neighborhoodOverview,
    listing?.customStory,
    listing?.tip,
    listing?.cancellationPolicy,
    listing?.childPolicy,
    listing?.hiddenFeesNotice,
    listing?.accessibilityDetails,
    listing?.logistics?.parking,
    listing?.logistics?.airportTransfer,
    listing?.logistics?.luggageStorage,
    listing?.logistics?.checkIn,
    faqText,
    toLowerJoined(listing?.amenities),
    toLowerJoined(listing?.vibeTags),
    toLowerJoined(listing?.tags),
    toLowerJoined(listing?.roomFeatures),
    toLowerJoined(listing?.dietaryOptions),
    toLowerJoined(listing?.pros),
    toLowerJoined(listing?.cons),
    listing?.reviewHighlights?.solo,
    listing?.reviewHighlights?.couples,
    listing?.reviewHighlights?.families,
    listing?.reviewHighlights?.business,
    listing?.reviewHighlights?.nomad,
  ]
    .filter(Boolean)
    .join(' ')
    .toLowerCase();
}

function getCompositeRating(listing: any): { rating: number | null; reviewCount: number } {
  const ratings: number[] = [];
  const counts: number[] = [];
  const pairs: [unknown, unknown][] = [
    [listing?.googleRating, listing?.googleReviewCount],
    [listing?.bookingRating, listing?.bookingReviewCount],
    [listing?.tripadvisorRating, listing?.tripadvisorReviewCount],
    [listing?.hotelguruRating, listing?.hotelguruReviewCount],
    [listing?.rating, listing?.reviewCount],
  ];
  for (const [r, c] of pairs) {
    if (typeof r === 'number' && r > 0 && r <= 5) ratings.push(r);
    if (typeof c === 'number' && c > 0) counts.push(c);
  }
  const sources = listing?.reviewsData?.sources;
  if (Array.isArray(sources)) {
    for (const s of sources) {
      if (typeof s?.rating === 'number' && s.rating > 0 && s.rating <= 5) {
        ratings.push(s.rating);
      }
      if (typeof s?.reviewCount === 'number' && s.reviewCount > 0) {
        counts.push(s.reviewCount);
      }
    }
  }
  const avg = ratings.length
    ? Number((ratings.reduce((a, b) => a + b, 0) / ratings.length).toFixed(2))
    : null;
  const maxCount = counts.length ? Math.max(...counts) : 0;
  return { rating: avg, reviewCount: maxCount };
}

function inferLifestyleTier(listing: any): 'lean' | 'balanced' | 'premium' {
  const raw = String(listing?.lifestyle || '').toLowerCase();
  if (raw === 'lean' || raw === 'balanced' || raw === 'premium') return raw;
  const price = getStayPrice(listing);
  if (price > 0 && price <= 65) return 'lean';
  if (price >= 165) return 'premium';
  return 'balanced';
}

function formatPriceBadge(listing: any): string {
  const pEur = getStayPrice(listing);
  const pMad = getStayPriceMad(listing);
  const tier = inferLifestyleTier(listing);
  const tierLabel = tier === 'lean' ? 'Budget' : tier === 'premium' ? 'Luxury' : 'Mid-range';
  if (pMad <= 0) return tierLabel;
  const approxMad = Math.round(pMad / 50) * 50;
  return pEur > 0
    ? `${tierLabel} (~€${pEur} / ~${approxMad.toLocaleString('en-US')} MAD)`
    : `${tierLabel} (~${approxMad.toLocaleString('en-US')} MAD)`;
}

function hasWifiConfirmed(listing: any, haystack: string): boolean {
  return (
    listing?.hasWorkspace === true ||
    /wi-?fi|internet|co-?working|workspace/i.test(haystack) ||
    Boolean(listing?.reviewHighlights?.business) ||
    Boolean(listing?.reviewHighlights?.nomad)
  );
}

function hasPoolConfirmed(listing: any, haystack: string): boolean {
  return Boolean(listing?.hasPool) || /\b(pool|swim-up|piscine|plunge)\b/i.test(haystack);
}

function hasHammamOrSpa(haystack: string): boolean {
  return /\b(hammam|spa|thalasso|massage|sauna|steam bath)\b/i.test(haystack);
}

function isDesertOrRiad(listing: any): boolean {
  const t = String(listing?.type || '').toLowerCase();
  return t === 'riad' || t === 'dar' || t === 'kasbah';
}

function parseGroupMatch(listing: any, target: string): boolean {
  const groups: string[] = Array.isArray(listing?.groupTypes)
    ? listing.groupTypes.map((g: unknown) => String(g).toLowerCase())
    : [];
  if (target === 'solo') return groups.some((g) => g.includes('solo'));
  if (target === 'couple') return groups.some((g) => g.includes('couple'));
  if (target === 'family_kids') {
    return (
      groups.some((g) => g.includes('famil') || g.includes('kids')) ||
      Boolean(listing?.kidsStayFree)
    );
  }
  if (target === 'friends_group') return groups.some((g) => g.includes('friend'));
  if (target === 'large_group') {
    return (
      groups.some((g) => g.includes('large') || g.includes('group')) ||
      String(listing?.type || '').toLowerCase() === 'villa'
    );
  }
  return false;
}

function getWalkingMinutesToBeachOrCenter(listing: any): {
  beachWalkMin: number | null;
  centerWalkMin: number | null;
} {
  const distances = Array.isArray(listing?.neighborhoodDistances)
    ? listing.neighborhoodDistances
    : [];
  let beachWalkMin: number | null = null;
  let centerWalkMin: number | null = null;

  for (const d of distances) {
    const label = String(d?.label || '').toLowerCase();
    const timeStr = String(d?.time || '');
    const m = timeStr.match(/(\d+)\s*min\s*walk/i);
    const walkMin = m ? Number(m[1]) : null;
    if (label.includes('beach') || label.includes('marina') || label.includes('ocean')) {
      if (walkMin !== null) beachWalkMin = walkMin;
    }
    if (label.includes('center') || label.includes('centre') || label.includes('medina') || label.includes('square')) {
      if (walkMin !== null) centerWalkMin = walkMin;
    }
  }
  return { beachWalkMin, centerWalkMin };
}

function hasAirportTransferConfirmed(listing: any, haystack: string): boolean | null {
  if (listing?.hasAirportTransfer === true) return true;
  if (listing?.hasAirportTransfer === false) return false;
  const t = String(listing?.logistics?.airportTransfer || '').trim();
  if (t) {
    if (/^(no|none|not available|unavailable)/i.test(t)) return false;
    return true;
  }
  if (/airport[- ]?(shuttle|transfer|pickup|pick-up)/i.test(haystack)) return true;
  return null;
}

function getParkingType(listing: any, haystack: string): 'free_onsite' | 'nearby_or_paid' | 'none' | 'unknown' {
  const p = String(listing?.logistics?.parking || '').toLowerCase();
  if (p) {
    if (/free\s*(on-?site|private|valet)|private parking included/i.test(p)) return 'free_onsite';
    if (/none|no parking|not available/i.test(p)) return 'none';
    if (/public|nearby|paid|street|valet|parking/i.test(p)) return 'nearby_or_paid';
  }
  if (listing?.hasParking || /\bfree parking\b/i.test(haystack)) return 'free_onsite';
  if (/\bparking\b/i.test(haystack)) return 'nearby_or_paid';
  return 'unknown';
}

function getPaymentMethodsNormalized(listing: any): Set<string> {
  const raw = Array.isArray(listing?.paymentMethods) ? listing.paymentMethods : [];
  const set = new Set<string>();
  for (const item of raw) {
    const m = String(item || '').toLowerCase();
    if (m.includes('cash')) set.add('cash');
    if (m.includes('card') || m.includes('visa') || m.includes('master') || m.includes('amex')) {
      set.add('card');
    }
    if (m.includes('cmi')) set.add('cmi');
    if (m.includes('apple') || m.includes('google') || m.includes('mobile')) set.add('mobile');
    if (m.includes('bank')) set.add('bank');
  }
  if (listing?.acceptsCmiCard === true) set.add('cmi');
  return set;
}

// ── Per-Question Evaluators ──────────────────────────────────────────────

function evaluateQuestion(
  listing: any,
  answer: StayFitAnswer,
  haystack: string
): QuestionEvalResult {
  const qId = answer.questionId;
  const qMeta = QUESTION_BY_ID[qId];
  const bubbleId: StayFitBubbleId = qMeta?.bubbleId || 'trust';
  const sel = answer.selectedOptionIds || [];
  const first = sel[0] || '';

  // 1. BUDGET
  if (qId === 'budget_tier') {
    const tier = inferLifestyleTier(listing);
    const priceLabel = formatPriceBadge(listing);
    if (first === 'flexible') {
      const valueScore = Number(listing?.trustScores?.value || 0);
      return {
        questionId: qId,
        bubbleId,
        status: valueScore > 0 && valueScore < 7.5 ? 'warning' : 'match',
        score: valueScore > 0 && valueScore < 7.5 ? 0.65 : 1,
        title: `Rate & comfort tier: ${priceLabel}`,
        detail:
          valueScore > 0
            ? `Guest value-for-money score is ${valueScore}/10.`
            : 'Fits flexible budget preferences.',
      };
    }
    if (first === tier) {
      return {
        questionId: qId,
        bubbleId,
        status: 'match',
        score: 1,
        title: `Matches your ${first} budget`,
        detail: `Listed in the ${priceLabel} bracket.`,
      };
    }
    const order = { lean: 0, balanced: 1, premium: 2 } as const;
    const targetIdx = order[first as keyof typeof order] ?? 1;
    const actualIdx = order[tier];
    if (actualIdx < targetIdx) {
      return {
        questionId: qId,
        bubbleId,
        status: 'match',
        score: 0.88,
        title: `Under your budget (${priceLabel})`,
        detail: `More affordable than your target tier — leaves room in your trip budget.`,
      };
    }
    const diff = actualIdx - targetIdx;
    return {
      questionId: qId,
      bubbleId,
      status: diff >= 2 ? 'mismatch' : 'warning',
      score: diff >= 2 ? 0.1 : 0.4,
      title: `Above your target budget (${priceLabel})`,
      detail: `This ${listing?.type || 'stay'} sits in a higher price bracket than your selection.`,
    };
  }

  if (qId === 'budget_all_in') {
    const included = listing?.taxesIncluded;
    const notice = String(listing?.hiddenFeesNotice || '').trim();
    if (first === 'no_preference') {
      return {
        questionId: qId,
        bubbleId,
        status: 'match',
        score: 1,
        title: 'Tax preference flexible',
        detail: notice || (included ? 'Taxes included in base rate.' : 'Standard Morocco municipal tourist tax applies.'),
      };
    }
    if (included === true && !notice) {
      return {
        questionId: qId,
        bubbleId,
        status: 'match',
        score: 1,
        title: 'Taxes & fees included',
        detail: 'No extra city tax surprises reported on this listing.',
      };
    }
    if (first === 'strict_all_in') {
      return {
        questionId: qId,
        bubbleId,
        status: 'mismatch',
        score: 0.2,
        title: 'Extra local taxes not included',
        detail: notice || 'Tourist/city tax is typically added separately at check-in.',
      };
    }
    return {
      questionId: qId,
      bubbleId,
      status: notice ? 'match' : 'warning',
      score: notice ? 0.85 : 0.6,
      title: notice ? 'Extra fees clearly disclosed' : 'Check tourist tax before paying',
      detail: notice || 'Confirm whether municipal city tax (~15–30 MAD/night) is included.',
    };
  }

  if (qId === 'budget_value') {
    const checks: { ok: boolean; label: string }[] = [];
    if (sel.includes('breakfast_included')) {
      checks.push({ ok: Boolean(listing?.hasBreakfast), label: listing?.hasBreakfast ? 'Breakfast available/included' : 'Breakfast not included by default' });
    }
    if (sel.includes('kids_free')) {
      checks.push({ ok: Boolean(listing?.kidsStayFree), label: listing?.kidsStayFree ? 'Kids stay free policy' : 'Kids stay free not offered' });
    }
    if (sel.includes('best_review_value')) {
      const val = Number(listing?.trustScores?.value || 0);
      checks.push({ ok: val >= 8.3, label: val ? `Value score ${val}/10` : 'Value score average' });
    }
    const passed = checks.filter((c) => c.ok).length;
    const score = checks.length ? passed / checks.length : 1;
    return {
      questionId: qId,
      bubbleId,
      status: score >= 0.75 ? 'match' : score >= 0.4 ? 'warning' : 'mismatch',
      score,
      title: score >= 0.75 ? 'Strong value perks' : 'Mixed value perks',
      detail: checks.map((c) => c.label).join(' · ') || 'No specific perks requested.',
    };
  }

  // 2. LOCATION
  if (qId === 'loc_setting') {
    const feel = String(listing?.locationFeel || '').toLowerCase();
    const nearMedina = Boolean(listing?.nearMedina) || feel === 'medina-heart';
    const nearBeach = Boolean(listing?.nearBeach) || /beach|ocean|marina|seafront|promenade/i.test(haystack);
    const inModern = feel === 'ville-nouvelle' || /ville nouvelle|city center|gueliz|agdal|gauthier|maarif|secteur touristique/i.test(haystack);
    const inNature = feel === 'countryside' || /countryside|palmeraie|mountain|desert|valley|oasis|garden/i.test(haystack);

    const map: Record<string, { ok: boolean; actual: string }> = {
      medina_heart: { ok: nearMedina, actual: nearMedina ? 'Located inside/near the historic Medina' : `Situated in ${listing?.neighborhood || 'a modern/outer area'} (outside Medina)` },
      beachfront: { ok: nearBeach, actual: nearBeach ? 'Near the beach / waterfront' : `Inland location (${listing?.neighborhood || listing?.city})` },
      modern_center: { ok: inModern, actual: inModern ? `Modern city district (${listing?.neighborhood || 'Ville Nouvelle'})` : `Located in ${listing?.neighborhood || 'Medina/rural zone'}` },
      quiet_nature: { ok: inNature, actual: inNature ? `Peaceful countryside/nature setting (${listing?.neighborhood})` : `Urban neighborhood (${listing?.neighborhood})` },
    };
    const res = map[first] || { ok: true, actual: listing?.neighborhood || 'Verified area' };
    return {
      questionId: qId,
      bubbleId,
      status: res.ok ? 'match' : 'mismatch',
      score: res.ok ? 1 : 0.15,
      title: res.ok ? 'Ideal neighborhood setting' : 'Different area vibe than requested',
      detail: res.actual,
    };
  }

  if (qId === 'loc_walkable') {
    const locScore = Number(listing?.trustScores?.location || 0);
    const { beachWalkMin, centerWalkMin } = getWalkingMinutesToBeachOrCenter(listing);
    const hasWalkableDistance =
      (beachWalkMin !== null && beachWalkMin <= 15) ||
      (centerWalkMin !== null && centerWalkMin <= 15) ||
      Boolean(listing?.nearMedina) ||
      Boolean(listing?.nearBeach) ||
      locScore >= 8.8;

    if (first === 'very_walkable') {
      return {
        questionId: qId,
        bubbleId,
        status: hasWalkableDistance ? 'match' : locScore >= 7.8 ? 'warning' : 'mismatch',
        score: hasWalkableDistance ? 1 : locScore >= 7.8 ? 0.55 : 0.25,
        title: hasWalkableDistance ? 'Walkable to key sights' : 'May need taxis for main sights',
        detail: listing?.neighborhoodOverview || `Location rating ${locScore || '—'}/10 in ${listing?.neighborhood}.`,
      };
    }
    return {
      questionId: qId,
      bubbleId,
      status: 'match',
      score: 0.95,
      title: first === 'car_driver' ? 'Accessible by car/driver' : 'Easy taxi reach',
      detail: `Located in ${listing?.neighborhood || listing?.city}.`,
    };
  }

  if (qId === 'loc_parking') {
    if (first === 'no_car') {
      return {
        questionId: qId,
        bubbleId,
        status: 'match',
        score: 1,
        title: 'No parking needed',
        detail: 'Car-free stay.',
      };
    }
    const pType = getParkingType(listing, haystack);
    const pText = listing?.logistics?.parking;
    if (first === 'free_onsite') {
      if (pType === 'free_onsite') {
        return { questionId: qId, bubbleId, status: 'match', score: 1, title: 'Free on-site parking confirmed', detail: pText || 'Private/on-site parking available.' };
      }
      if (pType === 'nearby_or_paid') {
        return { questionId: qId, bubbleId, status: 'warning', score: 0.45, title: 'Only nearby/public parking', detail: pText || 'No private on-site lot confirmed.' };
      }
      if (pType === 'none') {
        return { questionId: qId, bubbleId, status: 'mismatch', score: 0.1, title: 'No parking available', detail: pText || 'Pedestrian-only access.' };
      }
      return {
        questionId: qId,
        bubbleId,
        status: 'unconfirmed',
        score: null,
        title: 'On-site parking not confirmed',
        detail: 'Verify if free private parking is available at the property.',
        unconfirmed: {
          questionId: qId,
          bubbleId,
          label: 'Free on-site parking',
          promptQuestion: 'Do you have free on-site parking available for guests?',
          reason: 'Parking terms are not explicitly listed.',
        },
      };
    }
    // any_parking
    if (pType === 'free_onsite' || pType === 'nearby_or_paid') {
      return { questionId: qId, bubbleId, status: 'match', score: 1, title: 'Parking accessible nearby', detail: pText || 'Parking available.' };
    }
    if (pType === 'none') {
      return { questionId: qId, bubbleId, status: 'mismatch', score: 0.2, title: 'No parking available', detail: pText || 'Car access is restricted.' };
    }
    return {
      questionId: qId,
      bubbleId,
      status: 'warning',
      score: 0.55,
      title: 'Parking details unclear',
      detail: 'Ask the property for the nearest guarded lot (especially inside medinas).',
    };
  }

  if (qId === 'loc_transport') {
    if (first === 'not_needed') {
      return { questionId: qId, bubbleId, status: 'match', score: 1, title: 'Transit proximity flexible', detail: 'No specific hub required.' };
    }
    if (first === 'airport_transfer') {
      const hasTransfer = hasAirportTransferConfirmed(listing, haystack);
      if (hasTransfer === true) {
        return { questionId: qId, bubbleId, status: 'match', score: 1, title: 'Airport transfer available', detail: listing?.logistics?.airportTransfer || 'Property offers airport shuttle/transfer.' };
      }
      if (hasTransfer === false) {
        return { questionId: qId, bubbleId, status: 'mismatch', score: 0.25, title: 'No airport transfer listed', detail: 'You will need a taxi or private driver from the airport.' };
      }
      return {
        questionId: qId,
        bubbleId,
        status: 'unconfirmed',
        score: null,
        title: 'Airport shuttle not confirmed',
        detail: 'Ask the host if they arrange airport pickup and the fee.',
        unconfirmed: {
          questionId: qId,
          bubbleId,
          label: 'Airport shuttle availability & cost',
          promptQuestion: 'Can you arrange airport pickup, and how much does it cost?',
          reason: 'Airport transfer details are missing.',
        },
      };
    }
    // near_station
    const nearStation = /\b(train station|gare|ctm|supratours|bus station|tram)\b/i.test(haystack);
    return {
      questionId: qId,
      bubbleId,
      status: nearStation ? 'match' : 'warning',
      score: nearStation ? 1 : 0.55,
      title: nearStation ? 'Near train/bus connections' : 'Station distance not listed',
      detail: nearStation ? 'Mentioned near rail or coach hub.' : `Located in ${listing?.neighborhood} — check taxi time to the station.`,
    };
  }

  // 3. ROOMS & SLEEP COMFORT
  if (qId === 'room_party') {
    const ok = parseGroupMatch(listing, first);
    return {
      questionId: qId,
      bubbleId,
      status: ok ? 'match' : 'warning',
      score: ok ? 1 : 0.4,
      title: ok ? `Welcomes your group type` : 'Group suitability not highlighted',
      detail: ok
        ? `Listed as suitable for ${first.replace('_', ' ')} stays.`
        : `Property lists: ${(listing?.groupTypes || []).join(', ') || 'general guests'}.`,
    };
  }

  if (qId === 'room_climate') {
    const checks: { ok: boolean; label: string }[] = [];
    if (sel.includes('ac_required')) {
      const ac = Boolean(listing?.hasAC) || /\b(ac|air conditioning|climate)\b/i.test(haystack);
      checks.push({ ok: ac, label: ac ? 'A/C confirmed' : 'No A/C confirmed' });
    }
    if (sel.includes('heating_required')) {
      const heat = Boolean(listing?.hasHeating) || /\b(heating|fireplace|heater)\b/i.test(haystack);
      checks.push({ ok: heat, label: heat ? 'Heating confirmed' : 'Heating not confirmed' });
    }
    if (sel.includes('private_bath')) {
      const ensuite = listing?.hasEnsuite !== undefined ? Boolean(listing.hasEnsuite) : String(listing?.type || '').toLowerCase() !== 'hostel';
      checks.push({ ok: ensuite, label: ensuite ? 'Private en-suite bathroom' : 'Shared bathroom style' });
    }
    const passed = checks.filter((c) => c.ok).length;
    const score = checks.length ? passed / checks.length : 1;
    return {
      questionId: qId,
      bubbleId,
      status: score === 1 ? 'match' : score >= 0.5 ? 'warning' : 'mismatch',
      score,
      title: score === 1 ? 'Room climate & bath essentials met' : 'Missing some room essentials',
      detail: checks.map((c) => c.label).join(' · ') || 'No specific essentials selected.',
    };
  }

  if (qId === 'room_noise') {
    const hasSoundproof = /\b(soundproof|double[- ]glaz|quiet|tranquil|serene|peaceful)\b/i.test(haystack);
    const hasNoiseWarning = /\b(noise|noisy|loud|nightclub|street noise|lively|busy street|bustling)\b/i.test(
      toLowerJoined(listing?.cons) + ' ' + String(listing?.neighborhoodOverview || '')
    );
    const nearMosque = Boolean(listing?.nearMosque);

    if (first === 'very_quiet') {
      if (hasSoundproof && !hasNoiseWarning) {
        return { questionId: qId, bubbleId, status: 'match', score: 1, title: 'Quiet / soundproof sleep environment', detail: 'Features soundproofing or tranquil setting.' };
      }
      if (hasNoiseWarning) {
        return { questionId: qId, bubbleId, status: 'mismatch', score: 0.2, title: 'Potential noise warning', detail: 'Guest notes or area profile mention street/venue noise.' };
      }
      if (nearMosque && isDesertOrRiad(listing)) {
        return { questionId: qId, bubbleId, status: 'warning', score: 0.55, title: 'Close to mosque / medina life', detail: 'Authentic medina setting — light sleepers may hear dawn call to prayer.' };
      }
      return { questionId: qId, bubbleId, status: 'warning', score: 0.7, title: 'Soundproofing not explicitly noted', detail: 'Request a courtyard-facing room away from the street.' };
    }
    return {
      questionId: qId,
      bubbleId,
      status: 'match',
      score: 1,
      title: 'Noise tolerance matches property',
      detail: hasNoiseWarning ? 'Lively surroundings noted.' : 'Comfortable ambiance.',
    };
  }

  if (qId === 'room_features') {
    const roomStr = [
      toLowerJoined(listing?.roomFeatures),
      ...(Array.isArray(listing?.roomTypes) ? listing.roomTypes.map((r: any) => `${r?.name || ''} ${r?.view || ''} ${r?.size || ''}`) : []),
      haystack,
    ]
      .join(' ')
      .toLowerCase();

    const checks: { ok: boolean; label: string }[] = [];
    if (sel.includes('sea_mountain_view')) {
      const ok = /\b(sea[- ]view|ocean[- ]view|mountain[- ]view|atlas|dune|desert[- ]view|panoramic)\b/i.test(roomStr);
      checks.push({ ok, label: ok ? 'Scenic sea/mountain/desert view' : 'Scenic view not confirmed' });
    }
    if (sel.includes('balcony_terrace')) {
      const ok = /\b(balcony|terrace|private-balcony|patio-access)\b/i.test(roomStr) || Boolean(listing?.hasRooftop);
      checks.push({ ok, label: ok ? 'Balcony or terrace access' : 'Private balcony not listed' });
    }
    if (sel.includes('courtyard_patio')) {
      const ok = /\b(courtyard|patio)\b/i.test(roomStr) || isDesertOrRiad(listing);
      checks.push({ ok, label: ok ? 'Traditional courtyard/patio' : 'Modern layout (no central patio)' });
    }
    if (sel.includes('spacious_suite')) {
      const ok = /\b(suite|spacious|villa|apartment|family room|junior suite)\b/i.test(roomStr);
      checks.push({ ok, label: ok ? 'Suites / spacious rooms available' : 'Standard room sizing' });
    }
    const passed = checks.filter((c) => c.ok).length;
    const score = checks.length ? passed / checks.length : 1;
    return {
      questionId: qId,
      bubbleId,
      status: score >= 0.75 ? 'match' : score > 0 ? 'warning' : 'mismatch',
      score,
      title: score >= 0.75 ? 'Room perks match your style' : 'Some room perks unavailable',
      detail: checks.map((c) => c.label).join(' · ') || 'No specific perks chosen.',
    };
  }

  // 4. FACILITIES & WELLNESS
  if (qId === 'fac_water_relax') {
    const hasPool = hasPoolConfirmed(listing, haystack);
    const hasHeatedIndoor =
      listing?.hasHeatedPool === true ||
      /\b(heated[- ]?pool|indoor[- ]?pool|heated\s+swimming|pool\s+(?:is\s+)?heated|piscine\s+chauff[ée]e)\b/i.test(haystack);
    const explicitlyUnheated = listing?.hasHeatedPool === false;
    const hasSpa = hasHammamOrSpa(haystack);
    const hasRooftopOrGarden = Boolean(listing?.hasRooftop) || /\b(rooftop|terrace|garden|lush garden)\b/i.test(haystack);

    const scores: number[] = [];
    const notes: string[] = [];
    let unconfirmedItem: StayFitUnconfirmedItem | undefined;

    if (sel.includes('pool_any')) {
      scores.push(hasPool ? 1 : 0);
      notes.push(hasPool ? 'Swimming pool on-site' : 'No swimming pool');
    }
    if (sel.includes('heated_indoor_pool')) {
      if (hasHeatedIndoor) {
        scores.push(1);
        notes.push('Heated / indoor pool confirmed');
      } else if (explicitlyUnheated) {
        scores.push(0);
        notes.push(hasPool ? 'Pool is not heated / indoor' : 'No heated pool on-site');
      } else if (hasPool) {
        notes.push('Has a pool (heating not confirmed)');
        unconfirmedItem = {
          questionId: qId,
          bubbleId,
          label: 'Heated or indoor pool',
          promptQuestion: 'Is your swimming pool heated or indoor during my travel dates?',
          reason: 'Pool exists, but heating/seasonality is not specified.',
        };
      } else {
        scores.push(0);
        notes.push('No pool on-site');
      }
    }
    if (sel.includes('hammam_spa')) {
      scores.push(hasSpa ? 1 : 0.15);
      notes.push(hasSpa ? 'Hammam / spa available' : 'No on-site spa/hammam listed');
    }
    if (sel.includes('rooftop_garden')) {
      scores.push(hasRooftopOrGarden ? 1 : 0.25);
      notes.push(hasRooftopOrGarden ? 'Rooftop or garden space' : 'No rooftop/garden listed');
    }

    if (scores.length === 0 && unconfirmedItem) {
      return {
        questionId: qId,
        bubbleId,
        status: 'unconfirmed',
        score: null,
        title: 'Pool heating unconfirmed',
        detail: notes.join(' · '),
        unconfirmed: unconfirmedItem,
      };
    }
    const avg = scores.length ? scores.reduce((a, b) => a + b, 0) / scores.length : 1;
    return {
      questionId: qId,
      bubbleId,
      status: avg >= 0.75 ? 'match' : avg >= 0.4 ? 'warning' : 'mismatch',
      score: avg,
      title: avg >= 0.75 ? 'Leisure & wellness match' : 'Missing requested wellness features',
      detail: notes.join(' · ') || 'No leisure features requested.',
      unconfirmed: unconfirmedItem,
    };
  }

  if (qId === 'fac_practical') {
    const checks: { ok: boolean; label: string }[] = [];
    if (sel.includes('gym')) {
      const ok = Boolean(listing?.hasGym) || /\b(gym|fitness)\b/i.test(haystack);
      checks.push({ ok, label: ok ? 'Gym / fitness center' : 'No gym' });
    }
    if (sel.includes('elevator')) {
      const ok = Boolean(listing?.hasElevator) || /\belevator|lift\b/i.test(haystack);
      checks.push({ ok, label: ok ? 'Elevator available' : 'No elevator (stairs)' });
    }
    if (sel.includes('laundry')) {
      const ok = Boolean(listing?.hasLaundryService) || /\blaundry\b/i.test(haystack);
      checks.push({ ok, label: ok ? 'Laundry service' : 'No laundry listed' });
    }
    if (sel.includes('room_service')) {
      const ok = Boolean(listing?.hasRoomService) || /\broom[- ]service\b/i.test(haystack);
      checks.push({ ok, label: ok ? 'Room service' : 'No room service listed' });
    }
    const passed = checks.filter((c) => c.ok).length;
    const score = checks.length ? passed / checks.length : 1;
    return {
      questionId: qId,
      bubbleId,
      status: score >= 0.75 ? 'match' : score > 0 ? 'warning' : 'mismatch',
      score,
      title: score >= 0.75 ? 'Practical facilities ready' : 'Missing practical facilities',
      detail: checks.map((c) => c.label).join(' · ') || 'No specific facilities selected.',
    };
  }

  if (qId === 'fac_wifi') {
    if (first === 'disconnect') {
      return { questionId: qId, bubbleId, status: 'match', score: 1, title: 'Wi-Fi not critical', detail: 'Enjoy unplugging.' };
    }
    const wifi = hasWifiConfirmed(listing, haystack);
    const fastWifi =
      listing?.hasWorkspace === true ||
      /\b(fast wi-?fi|fiber|co-?working|workspace|remote work)\b/i.test(haystack) ||
      Boolean(listing?.reviewHighlights?.business);
    if (first === 'work_video_calls') {
      return {
        questionId: qId,
        bubbleId,
        status: fastWifi ? 'match' : listing?.hasWorkspace === false ? 'mismatch' : wifi ? 'warning' : 'mismatch',
        score: fastWifi ? 1 : listing?.hasWorkspace === false ? 0.35 : wifi ? 0.6 : 0.1,
        title: fastWifi ? 'Work-grade Wi-Fi highlighted' : listing?.hasWorkspace === false ? 'No dedicated workspace confirmed' : wifi ? 'Wi-Fi present (speed not verified)' : 'Wi-Fi not confirmed',
        detail: listing?.reviewHighlights?.business || listing?.reviewHighlights?.nomad || (wifi ? 'Standard property Wi-Fi listed.' : 'Ask host about Wi-Fi coverage in rooms.'),
      };
    }
    return {
      questionId: qId,
      bubbleId,
      status: wifi ? 'match' : 'warning',
      score: wifi ? 1 : 0.4,
      title: wifi ? 'Free Wi-Fi available' : 'Wi-Fi unconfirmed',
      detail: wifi ? 'Covers common areas and rooms.' : 'Check Wi-Fi availability before booking.',
    };
  }

  // 5. FOOD & DINING
  if (qId === 'food_breakfast') {
    const hasB = Boolean(listing?.hasBreakfast) || /\bbreakfast\b/i.test(haystack);
    if (first === 'eat_outside') {
      return { questionId: qId, bubbleId, status: 'match', score: 1, title: 'Flexible on breakfast', detail: hasB ? 'Breakfast is also available on-site.' : 'Plenty of local cafés nearby.' };
    }
    return {
      questionId: qId,
      bubbleId,
      status: hasB ? 'match' : first === 'included_morning' ? 'mismatch' : 'warning',
      score: hasB ? 1 : first === 'included_morning' ? 0.15 : 0.5,
      title: hasB ? 'Breakfast offered' : 'Breakfast not included/confirmed',
      detail: hasB ? 'Traditional Moroccan or continental breakfast available.' : 'Plan to grab breakfast at nearby cafés.',
    };
  }

  if (qId === 'food_dining') {
    const hasRest = Boolean(listing?.hasRestaurant) || /\brestaurant|dining\b/i.test(haystack);
    const hasBar = Boolean(listing?.hasBar) || Boolean(listing?.servesAlcohol) || /\b(bar|nightclub|cocktail|lounge)\b/i.test(haystack);
    const checks: { ok: boolean; label: string }[] = [];

    if (sel.includes('onsite_restaurant')) {
      checks.push({ ok: hasRest, label: hasRest ? 'On-site restaurant' : 'No on-site restaurant' });
    }
    if (sel.includes('halal_local_focus')) {
      // In Morocco, traditional riads/hotels serve halal Moroccan food unless explicitly non-halal
      checks.push({ ok: true, label: 'Halal & Moroccan cuisine standard in Morocco' });
    }
    if (sel.includes('bar_alcohol_ok')) {
      checks.push({ ok: hasBar, label: hasBar ? 'On-site bar / drinks' : 'Dry property (no bar listed)' });
    }
    if (sel.includes('dry_family_focus')) {
      const noClub = !/\bnightclub\b/i.test(haystack) && !hasBar;
      checks.push({ ok: noClub, label: noClub ? 'No bar/nightclub (family calm)' : 'Has on-site bar or nightlife' });
    }
    const passed = checks.filter((c) => c.ok).length;
    const score = checks.length ? passed / checks.length : 1;
    return {
      questionId: qId,
      bubbleId,
      status: score >= 0.75 ? 'match' : score >= 0.4 ? 'warning' : 'mismatch',
      score,
      title: score >= 0.75 ? 'Dining setup fits your vibe' : 'Dining/bar vibe differs',
      detail: checks.map((c) => c.label).join(' · ') || 'No dining preferences set.',
    };
  }

  if (qId === 'food_dietary') {
    if (sel.includes('none') || sel.length === 0) {
      return { questionId: qId, bubbleId, status: 'match', score: 1, title: 'No dietary constraints', detail: 'Standard Moroccan & international options.' };
    }
    const menuText = JSON.stringify(listing?.menu || '').toLowerCase();
    const dietArr: string[] = Array.isArray(listing?.dietaryOptions)
      ? listing.dietaryOptions.map((d: unknown) => String(d).toLowerCase())
      : [];
    const needsVeg = sel.includes('vegetarian_vegan');
    const needsGf = sel.includes('gluten_free');
    const needsKids = sel.includes('kids_meals');
    const hasVeg =
      dietArr.includes('vegetarian') ||
      dietArr.includes('vegan') ||
      /\b(vegetarian|vegan|plant[- ]based)\b/i.test(haystack + ' ' + menuText);
    const hasGf =
      dietArr.includes('gluten-free') ||
      /\b(gluten[- ]free)\b/i.test(haystack + ' ' + menuText);

    if ((needsVeg && !hasVeg) || (needsGf && !hasGf)) {
      return {
        questionId: qId,
        bubbleId,
        status: 'unconfirmed',
        score: null,
        title: 'Special dietary options not confirmed',
        detail: 'Listing/menu does not explicitly confirm vegan or gluten-free preparation.',
        unconfirmed: {
          questionId: qId,
          bubbleId,
          label: 'Dietary accommodation (vegetarian/vegan/gluten-free)',
          promptQuestion: 'Can your kitchen accommodate vegetarian/vegan or gluten-free meals?',
          reason: 'Dietary tags are not confirmed on the listing.',
        },
      };
    }
    return {
      questionId: qId,
      bubbleId,
      status: needsKids && !listing?.hasRestaurant ? 'warning' : 'match',
      score: needsKids && !listing?.hasRestaurant ? 0.65 : 1,
      title: 'Dietary needs supported',
      detail: 'Confirmed options available on-site.',
    };
  }

  // 6. CLEANLINESS, SAFETY & REVIEWS
  if (qId === 'trust_cleanliness') {
    const clean = Number(listing?.trustScores?.cleanliness || 0);
    const { rating } = getCompositeRating(listing);
    const effective = clean || (rating ? rating * 2 : 0);
    if (first === 'budget_basic') {
      return { questionId: qId, bubbleId, status: 'match', score: 1, title: 'Cleanliness standard met', detail: effective ? `Cleanliness trust score: ${effective.toFixed(1)}/10.` : 'Standard cleanliness.' };
    }
    const threshold = first === 'spotless_9plus' ? 9.0 : 8.0;
    if (effective >= threshold) {
      return { questionId: qId, bubbleId, status: 'match', score: 1, title: `High cleanliness (${effective.toFixed(1)}/10)`, detail: `Meets your ${threshold}+ cleanliness bar.` };
    }
    if (effective >= threshold - 0.8) {
      return { questionId: qId, bubbleId, status: 'warning', score: 0.55, title: `Cleanliness near target (${effective.toFixed(1)}/10)`, detail: `Slightly below your ${threshold}+ preference.` };
    }
    return {
      questionId: qId,
      bubbleId,
      status: effective > 0 ? 'mismatch' : 'warning',
      score: effective > 0 ? 0.2 : 0.5,
      title: effective > 0 ? `Below cleanliness bar (${effective.toFixed(1)}/10)` : 'Cleanliness score unavailable',
      detail: 'Check recent guest reviews before booking.',
    };
  }

  if (qId === 'trust_safety') {
    const safetyLvl = Number(listing?.safetyLevel || 0);
    const safetyTrust = Number(listing?.trustScores?.safety || 0);
    const soloHighlight = listing?.reviewHighlights?.solo;
    if (first === 'standard_safe') {
      return { questionId: qId, bubbleId, status: 'match', score: 1, title: `Safety level ${safetyLvl || 4}/5`, detail: safetyTrust ? `Guest safety score ${safetyTrust}/10.` : 'Standard safe zone.' };
    }
    const strongSafe = safetyLvl >= 4 && (safetyTrust === 0 || safetyTrust >= 8.5);
    return {
      questionId: qId,
      bubbleId,
      status: strongSafe ? 'match' : safetyLvl >= 3 ? 'warning' : 'mismatch',
      score: strongSafe ? 1 : safetyLvl >= 3 ? 0.55 : 0.15,
      title: strongSafe ? `Strong safety profile (${safetyLvl}/5 · ${safetyTrust || 9}/10)` : 'Verify neighborhood night comfort',
      detail: first === 'solo_female_safe' && soloHighlight ? soloHighlight : (listing?.neighborhoodOverview || `Safety rated ${safetyLvl}/5.`),
    };
  }

  if (qId === 'trust_rating') {
    const { rating, reviewCount } = getCompositeRating(listing);
    if (first === 'hidden_gem_ok') {
      return { questionId: qId, bubbleId, status: 'match', score: 1, title: rating ? `Rated ${rating}★ (${reviewCount.toLocaleString()} reviews)` : 'Hidden gem / newer listing', detail: 'Open to boutique & hidden-gem finds.' };
    }
    const min = first === 'top_rated_45' ? 4.5 : 4.0;
    if (!rating) {
      return { questionId: qId, bubbleId, status: 'warning', score: 0.5, title: 'Review score not indexed', detail: 'Check live OTA ratings before booking.' };
    }
    return {
      questionId: qId,
      bubbleId,
      status: rating >= min ? 'match' : rating >= min - 0.25 ? 'warning' : 'mismatch',
      score: rating >= min ? 1 : rating >= min - 0.25 ? 0.55 : 0.2,
      title: rating >= min ? `Meets rating bar (${rating}★)` : `Rated ${rating}★ (below ${min}★)`,
      detail: `Across ${reviewCount.toLocaleString()} verified guest reviews.`,
    };
  }

  // 7. BOOKING, PAYMENT & CHECK-IN
  if (qId === 'book_cancel') {
    const free = Boolean(listing?.freeCancellation);
    const policy = String(listing?.cancellationPolicy || '');
    if (first === 'non_refundable_ok') {
      return { questionId: qId, bubbleId, status: 'match', score: 1, title: 'Cancellation terms flexible', detail: policy || (free ? 'Free cancellation also offered.' : 'Standard rates apply.') };
    }
    return {
      questionId: qId,
      bubbleId,
      status: free ? 'match' : first === 'free_cancel' ? 'mismatch' : 'warning',
      score: free ? 1 : first === 'free_cancel' ? 0.15 : 0.5,
      title: free ? 'Free cancellation offered' : 'Strict or non-refundable policy',
      detail: policy || (free ? 'Cancel free before the property deadline.' : 'Check exact cancellation deadline on OTA before confirming.'),
    };
  }

  if (qId === 'book_payment') {
    const methods = getPaymentMethodsNormalized(listing);
    const notes: string[] = [];
    const scores: number[] = [];
    let unconfirmedItem: StayFitUnconfirmedItem | undefined;

    if (sel.includes('card_international')) {
      const ok = methods.has('card');
      scores.push(ok ? 1 : 0.2);
      notes.push(ok ? 'International cards accepted' : 'Card payment not listed');
    }
    if (sel.includes('cash_mad')) {
      const ok = methods.has('cash');
      scores.push(ok ? 1 : 0.3);
      notes.push(ok ? 'MAD cash accepted' : 'Cash preference unclear');
    }
    if (sel.includes('cmi_moroccan_card')) {
      if (listing?.acceptsCmiCard === true || methods.has('cmi')) {
        scores.push(1);
        notes.push('CMI Moroccan card confirmed');
      } else if (listing?.acceptsCmiCard === false) {
        scores.push(0.15);
        notes.push('Moroccan CMI card not accepted — bring Visa/Mastercard or cash');
      } else {
        notes.push('Moroccan CMI card support not confirmed');
        unconfirmedItem = {
          questionId: qId,
          bubbleId,
          label: 'Moroccan CMI bank card payment',
          promptQuestion: 'Do you accept Moroccan CMI bank cards at check-in or online?',
          reason: 'Listings list Visa/Mastercard generally without specifying CMI.',
        };
      }
    }
    if (sel.includes('pay_at_hotel')) {
      const ok = methods.has('cash') || Boolean(listing?.freeCancellation);
      scores.push(ok ? 0.85 : 0.45);
      notes.push(ok ? 'Pay-at-property likely available (confirm rate type)' : 'Prepayment may be required');
    }

    if (scores.length === 0 && unconfirmedItem) {
      return { questionId: qId, bubbleId, status: 'unconfirmed', score: null, title: 'CMI card support unconfirmed', detail: notes.join(' · '), unconfirmed: unconfirmedItem };
    }
    const avg = scores.length ? scores.reduce((a, b) => a + b, 0) / scores.length : 1;
    return {
      questionId: qId,
      bubbleId,
      status: avg >= 0.75 ? 'match' : avg >= 0.4 ? 'warning' : 'mismatch',
      score: avg,
      title: avg >= 0.75 ? 'Payment methods match' : 'Verify payment method',
      detail: notes.join(' · ') || 'Standard payment options.',
      unconfirmed: unconfirmedItem,
    };
  }

  if (qId === 'book_checkin') {
    if (sel.includes('standard_hours') || sel.length === 0) {
      return { questionId: qId, bubbleId, status: 'match', score: 1, title: 'Check-in hours compatible', detail: `Check-in: ${listing?.logistics?.checkIn || '14:00–22:00'}.` };
    }
    const scores: number[] = [];
    const notes: string[] = [];
    if (sel.includes('late_night_24h')) {
      const checkIn = String(listing?.logistics?.checkIn || '');
      const explicit24 = listing?.has24hReception;
      const has24h =
        explicit24 === true ||
        (explicit24 !== false &&
          (/24|23:59|00:00|24-hour|24h/i.test(checkIn + ' ' + haystack) ||
            String(listing?.type || '').toLowerCase() === 'hotel'));
      scores.push(has24h ? 1 : 0.45);
      notes.push(has24h ? `Late arrival supported (${checkIn || '24h desk'})` : `Check-in closes around ${checkIn || '22:00'} — notify host`);
    }
    if (sel.includes('early_luggage')) {
      const lug = String(listing?.logistics?.luggageStorage || '');
      const ok = Boolean(lug) && !/none|no|not/i.test(lug);
      scores.push(ok ? 1 : 0.35);
      notes.push(ok ? `Luggage storage: ${lug}` : 'Luggage storage not confirmed');
    }
    const avg = scores.length ? scores.reduce((a, b) => a + b, 0) / scores.length : 1;
    return {
      questionId: qId,
      bubbleId,
      status: avg >= 0.75 ? 'match' : 'warning',
      score: avg,
      title: avg >= 0.75 ? 'Arrival & luggage ready' : 'Coordinate arrival timing',
      detail: notes.join(' · '),
    };
  }

  // 8. MOROCCAN LOCALS & FAMILIES
  if (qId === 'local_couple_family') {
    if (first === 'unmarried_couple_check') {
      const policy = listing?.coupleIdPolicy;
      if (policy === 'all-welcome-id-required') {
        return {
          questionId: qId,
          bubbleId,
          status: 'match',
          score: 1,
          title: 'All couples welcome with standard valid ID',
          detail: 'Property policy confirms standard passport/ID check-in for couples.',
        };
      }
      if (policy === 'marriage-cert-for-moroccans') {
        return {
          questionId: qId,
          bubbleId,
          status: 'mismatch',
          score: 0.15,
          title: 'Marriage certificate required for Moroccan couples',
          detail:
            listing?.reviewHighlights?.couples ||
            'Property policy requires an official marriage certificate for Moroccan/mixed citizens sharing a room.',
        };
      }
      return {
        questionId: qId,
        bubbleId,
        status: 'unconfirmed',
        score: null,
        title: 'Moroccan couple ID policy must be verified directly',
        detail: 'Moroccan hospitality regulations & property policies for unmarried Moroccan couples vary — always confirm directly with the property.',
        unconfirmed: {
          questionId: qId,
          bubbleId,
          label: 'Check-in documentation & couple policy',
          promptQuestion: 'What ID documents are required at check-in for a Moroccan couple?',
          reason: 'Property-specific local ID policies are not publicly standardized.',
        },
      };
    }
    if (first === 'moroccan_family') {
      const fam = parseGroupMatch(listing, 'family_kids');
      const quiet = !/\bnightclub\b/i.test(haystack);
      return {
        questionId: qId,
        bubbleId,
        status: fam && quiet ? 'match' : fam ? 'warning' : 'mismatch',
        score: fam && quiet ? 1 : fam ? 0.65 : 0.25,
        title: fam ? 'Welcoming for Moroccan families' : 'More tailored to couples/solo travelers',
        detail: listing?.childPolicy || (fam ? 'Family-friendly rooms & atmosphere.' : 'Check room bedding for families.'),
      };
    }
    if (first === 'friends_weekend') {
      const ok = parseGroupMatch(listing, 'friends_group');
      return {
        questionId: qId,
        bubbleId,
        status: ok ? 'match' : 'warning',
        score: ok ? 1 : 0.55,
        title: ok ? 'Great for a friends weekend' : 'Verify group booking rules',
        detail: ok ? 'Friends & group stays welcome.' : 'Confirm multi-guest rules if booking as a group of friends.',
      };
    }
    return {
      questionId: qId,
      bubbleId,
      status: 'match',
      score: 0.95,
      title: 'Suitable for married couples',
      detail: 'Bring national ID (CIN) or marriage certificate as standard in Morocco.',
    };
  }

  if (qId === 'local_kids') {
    if (first === 'no_kids') {
      const adultsOnly = /\badults[- ]only\b/i.test(haystack);
      return {
        questionId: qId,
        bubbleId,
        status: adultsOnly ? 'match' : 'warning',
        score: adultsOnly ? 1 : 0.7,
        title: adultsOnly ? 'Adults-only atmosphere' : 'Family-friendly property (kids welcome)',
        detail: adultsOnly ? 'Quiet adult-oriented retreat.' : 'Families with children also stay here.',
      };
    }
    if (first === 'kids_stay_free') {
      const ok = Boolean(listing?.kidsStayFree) || /free under/i.test(String(listing?.childPolicy || ''));
      return {
        questionId: qId,
        bubbleId,
        status: ok ? 'match' : 'warning',
        score: ok ? 1 : 0.45,
        title: ok ? 'Kids stay free policy' : 'Extra child charges may apply',
        detail: listing?.childPolicy || (ok ? 'Children stay free per age limit.' : 'Verify extra bed / child pricing.'),
      };
    }
    const famPool = parseGroupMatch(listing, 'family_kids') && hasPoolConfirmed(listing, haystack);
    return {
      questionId: qId,
      bubbleId,
      status: famPool ? 'match' : parseGroupMatch(listing, 'family_kids') ? 'warning' : 'mismatch',
      score: famPool ? 1 : parseGroupMatch(listing, 'family_kids') ? 0.6 : 0.25,
      title: famPool ? 'Family rooms + pool available' : 'Limited family leisure setup',
      detail: listing?.reviewHighlights?.families || listing?.childPolicy || 'Check family suite availability.',
    };
  }

  if (qId === 'local_holidays') {
    if (sel.includes('ramadan_eid_offers')) {
      return {
        questionId: qId,
        bubbleId,
        status: 'unconfirmed',
        score: null,
        title: 'Ramadan / Eid / resident packages vary seasonally',
        detail: 'Ask the property directly for current Moroccan resident or holiday promotions.',
        unconfirmed: {
          questionId: qId,
          bubbleId,
          label: 'Ramadan / Eid / Moroccan resident offers',
          promptQuestion: 'Do you have special Moroccan resident, Ramadan, or Eid holiday rates for my dates?',
          reason: 'Seasonal holiday promotions change dynamically.',
        },
      };
    }
    const quiet = !/\bnightclub\b/i.test(haystack);
    return {
      questionId: qId,
      bubbleId,
      status: quiet ? 'match' : 'warning',
      score: quiet ? 0.95 : 0.55,
      title: quiet ? 'Good fit for calm weekend / family trips' : 'Lively resort/nightlife vibe',
      detail: listing?.neighborhoodOverview || `Located in ${listing?.neighborhood}.`,
    };
  }

  // 9. ACCESSIBILITY, WORK & PETS
  if (qId === 'acc_mobility') {
    if (first === 'stairs_ok') {
      return { questionId: qId, bubbleId, status: 'match', score: 1, title: 'Stairs are not an issue', detail: 'Full range of riads & hotels work.' };
    }
    if (first === 'wheelchair_step_free') {
      const ok = Boolean(listing?.isWheelchairAccessible);
      return {
        questionId: qId,
        bubbleId,
        status: ok ? 'match' : 'mismatch',
        score: ok ? 1 : 0.1,
        title: ok ? 'Wheelchair accessible confirmed' : 'Not marked wheelchair accessible',
        detail: listing?.accessibilityDetails || (ok ? 'Step-free access / adapted rooms available.' : 'Traditional riads and multi-floor stays often have stairs.'),
      };
    }
    // elevator_needed
    const hasEl = Boolean(listing?.hasElevator) || /\belevator|lift\b/i.test(haystack);
    return {
      questionId: qId,
      bubbleId,
      status: hasEl ? 'match' : 'mismatch',
      score: hasEl ? 1 : 0.15,
      title: hasEl ? 'Elevator available' : 'No elevator on property',
      detail: hasEl ? 'Easy floor access without heavy stairs.' : 'Ask for a ground-floor room if stairs are difficult.',
    };
  }

  if (qId === 'acc_workspace') {
    if (first === 'not_working') {
      return { questionId: qId, bubbleId, status: 'match', score: 1, title: 'Pure leisure stay', detail: 'No workspace needed.' };
    }
    const explicitWorkspace = listing?.hasWorkspace;
    const hasDesk =
      explicitWorkspace === true ||
      (explicitWorkspace !== false &&
        (/\b(workspace|desk|co-?working)\b/i.test(haystack) ||
          Boolean(listing?.reviewHighlights?.nomad) ||
          Boolean(listing?.reviewHighlights?.business)));
    const wifi = hasWifiConfirmed(listing, haystack);
    if (first === 'quiet_desk_wifi') {
      return {
        questionId: qId,
        bubbleId,
        status: hasDesk && wifi ? 'match' : explicitWorkspace === false ? 'mismatch' : wifi ? 'warning' : 'mismatch',
        score: hasDesk && wifi ? 1 : explicitWorkspace === false ? (wifi ? 0.35 : 0.1) : wifi ? 0.55 : 0.15,
        title: hasDesk ? 'Remote-work friendly setup' : 'Dedicated desk not confirmed',
        detail: listing?.reviewHighlights?.nomad || listing?.reviewHighlights?.business || 'Confirm desk & Wi-Fi strength in your room.',
      };
    }
    return {
      questionId: qId,
      bubbleId,
      status: wifi ? 'match' : 'warning',
      score: wifi ? 1 : 0.45,
      title: wifi ? 'Suitable for light laptop use' : 'Wi-Fi not confirmed',
      detail: wifi ? 'Wi-Fi available.' : 'Check Wi-Fi before arrival.',
    };
  }

  if (qId === 'acc_pets') {
    if (first === 'no_pets') {
      return { questionId: qId, bubbleId, status: 'match', score: 1, title: 'No pets traveling', detail: 'Standard policy applies.' };
    }
    const ok = Boolean(listing?.petFriendly) || /\bpet[- ]friendly|pets allowed\b/i.test(haystack);
    return {
      questionId: qId,
      bubbleId,
      status: ok ? 'match' : 'mismatch',
      score: ok ? 1 : 0.1,
      title: ok ? 'Pet-friendly stay' : 'Pets not allowed / not confirmed',
      detail: ok ? 'Pets welcomed (check size/fee rules).' : 'Most Moroccan riads & hotels do not allow pets.',
    };
  }

  // 10. LANGUAGE & EXCURSIONS
  if (qId === 'tour_language') {
    const langs = new Set<string>(
      (Array.isArray(listing?.languagesSpoken) ? listing.languagesSpoken : []).map((l: unknown) =>
        String(l).toLowerCase()
      )
    );
    const checks: { ok: boolean; label: string }[] = [];
    for (const target of sel) {
      const matched = Array.from(langs).some((l) => l.includes(target));
      const pretty = target.charAt(0).toUpperCase() + target.slice(1);
      checks.push({ ok: matched, label: matched ? `${pretty} spoken` : `${pretty} not listed` });
    }
    const passed = checks.filter((c) => c.ok).length;
    const score = checks.length ? passed / checks.length : 1;
    return {
      questionId: qId,
      bubbleId,
      status: score >= 0.75 ? 'match' : score > 0 ? 'warning' : 'mismatch',
      score,
      title: score >= 0.75 ? 'Staff speak your language' : 'Language match partial',
      detail: checks.map((c) => c.label).join(' · ') || `Languages: ${(listing?.languagesSpoken || []).join(', ')}`,
    };
  }

  if (qId === 'tour_transfers') {
    if (first === 'self_transport') {
      return { questionId: qId, bubbleId, status: 'match', score: 1, title: 'Self-arranged transport', detail: 'No hotel transfer needed.' };
    }
    const hasTransfer = hasAirportTransferConfirmed(listing, haystack);
    if (hasTransfer === true) {
      return {
        questionId: qId,
        bubbleId,
        status: 'match',
        score: 1,
        title: 'Airport / city transfer available',
        detail: listing?.logistics?.airportTransfer || 'Property arranges airport pickup on request.',
      };
    }
    return {
      questionId: qId,
      bubbleId,
      status: 'unconfirmed',
      score: null,
      title: 'Transfer arrangement & fee unconfirmed',
      detail: 'Ask the host for pickup pricing and intercity transfer options.',
      unconfirmed: {
        questionId: qId,
        bubbleId,
        label: 'Airport pickup & transfer rates',
        promptQuestion: 'Can you arrange airport pickup or city transfers, and what is the price?',
        reason: 'Transfer availability or pricing is not specified.',
      },
    };
  }

  if (qId === 'tour_excursions') {
    if (first === 'self_planned') {
      return { questionId: qId, bubbleId, status: 'match', score: 1, title: 'Self-planned activities', detail: 'No tour desk required.' };
    }
    const hasExcursions = /\b(excursion|tour|concierge|surf|desert|camel|cooking class|guide)\b/i.test(haystack);
    if (first === 'excursions_desert_surf') {
      return {
        questionId: qId,
        bubbleId,
        status: hasExcursions ? 'match' : 'warning',
        score: hasExcursions ? 1 : 0.6,
        title: hasExcursions ? 'Tours & local experiences highlighted' : 'Ask reception about local tours',
        detail: hasExcursions ? 'Property highlights excursions/concierge planning.' : 'Most Moroccan riads & hotels can arrange day trips on request.',
      };
    }
    const loc = Number(listing?.trustScores?.location || 0);
    return {
      questionId: qId,
      bubbleId,
      status: loc >= 8.5 || listing?.nearMedina || listing?.nearBeach ? 'match' : 'warning',
      score: loc >= 8.5 || listing?.nearMedina || listing?.nearBeach ? 1 : 0.6,
      title: 'Sightseeing convenience',
      detail: listing?.neighborhoodOverview || `Location rating ${loc || '—'}/10.`,
    };
  }

  // Fallback
  return {
    questionId: qId,
    bubbleId,
    status: 'match',
    score: 0.8,
    title: 'Checked',
    detail: 'Evaluated against listing profile.',
  };
}

// ── Verdict & WhatsApp Prompt Builders ───────────────────────────────────

function computeVerdictTier(
  matchPercent: number,
  confirmedCount: number,
  hasDealbreakerMismatch: boolean
): StayFitVerdictTier {
  if (confirmedCount === 0) return 'insufficient';
  if (hasDealbreakerMismatch && matchPercent < 70) return 'mismatch';
  if (matchPercent >= 84 && !hasDealbreakerMismatch) return 'excellent';
  if (matchPercent >= 66) return 'good';
  if (matchPercent >= 46) return 'mixed';
  return 'mismatch';
}

function buildWhatsappPrompt(stayName: string, unconfirmed: StayFitUnconfirmedItem[]): string {
  if (unconfirmed.length === 0) return '';
  const lines = unconfirmed.map((u, i) => `${i + 1}. ${u.promptQuestion}`);
  return `Hello ${stayName} team! I'm considering booking a stay with you and wanted to quickly confirm:\n${lines.join('\n')}\nThank you!`;
}

// ── Core Evaluation Function ─────────────────────────────────────────────

export function evaluateStayFit(
  listing: any,
  profile: StayFitProfileInput,
  options?: {
    cityListings?: any[];
    includeAlternatives?: boolean;
    alternativeLimit?: number;
  }
): StayFitEvaluation {
  const stay = adaptToStayListing(listing);
  const haystack = getListingHaystack(listing);
  const answers = profile?.answers || {};

  let totalWeight = 0;
  let weightedScoreSum = 0;
  let answeredCount = 0;
  let confirmedCount = 0;
  let skippedCount = 0;
  let hasDealbreakerMismatch = false;

  const greenLights: StayFitBullet[] = [];
  const watchOuts: StayFitBullet[] = [];
  const unconfirmedItems: StayFitUnconfirmedItem[] = [];

  const dimBuckets = new Map<
    StayFitBubbleId,
    { answered: number; confirmed: number; weightSum: number; scoreSum: number }
  >();

  for (const b of STAY_FIT_BUBBLES) {
    dimBuckets.set(b.id, { answered: 0, confirmed: 0, weightSum: 0, scoreSum: 0 });
  }

  for (const ans of Object.values(answers)) {
    if (!ans || !ans.questionId) continue;
    if (ans.skipped || !ans.selectedOptionIds || ans.selectedOptionIds.length === 0) {
      if (ans.skipped) skippedCount++;
      continue;
    }

    answeredCount++;
    const evalRes = evaluateQuestion(listing, ans, haystack);
    const bucket = dimBuckets.get(evalRes.bubbleId);
    if (bucket) bucket.answered++;

    if (evalRes.unconfirmed) {
      unconfirmedItems.push(evalRes.unconfirmed);
    }

    if (evalRes.status === 'unconfirmed' || evalRes.score === null) {
      watchOuts.push({
        id: `b-${evalRes.questionId}`,
        questionId: evalRes.questionId,
        bubbleId: evalRes.bubbleId,
        status: 'unconfirmed',
        title: evalRes.title,
        detail: evalRes.detail,
        isMustHave: Boolean(ans.mustHave),
      });
      continue;
    }

    confirmedCount++;
    const weight = ans.mustHave ? 2.2 : 1.0;
    totalWeight += weight;
    weightedScoreSum += evalRes.score * weight;

    if (bucket) {
      bucket.confirmed++;
      bucket.weightSum += weight;
      bucket.scoreSum += evalRes.score * weight;
    }

    if (ans.mustHave && evalRes.status === 'mismatch') {
      hasDealbreakerMismatch = true;
    }

    const bullet: StayFitBullet = {
      id: `b-${evalRes.questionId}`,
      questionId: evalRes.questionId,
      bubbleId: evalRes.bubbleId,
      status: evalRes.status,
      title: evalRes.title,
      detail: evalRes.detail,
      evidence: evalRes.evidence,
      isMustHave: Boolean(ans.mustHave),
    };

    if (evalRes.status === 'match') {
      greenLights.push(bullet);
    } else {
      watchOuts.push(bullet);
    }
  }

  // Sort watchOuts so Must-Have mismatches surface first, then other mismatches, warnings, unconfirmed
  const statusOrder: Record<StayFitBullet['status'], number> = {
    mismatch: 0,
    warning: 1,
    unconfirmed: 2,
    match: 3,
  };
  watchOuts.sort((a, b) => {
    if (a.isMustHave !== b.isMustHave) return a.isMustHave ? -1 : 1;
    return statusOrder[a.status] - statusOrder[b.status];
  });

  let rawPercent = totalWeight > 0 ? Math.round((weightedScoreSum / totalWeight) * 100) : 0;
  // A failed Must-Have dealbreaker cannot look like an 85%+ match
  if (hasDealbreakerMismatch && rawPercent > 68) {
    rawPercent = 68;
  }
  const matchPercent = Math.max(0, Math.min(100, rawPercent));

  const dimensionScores: StayFitDimensionScore[] = STAY_FIT_BUBBLES
    .filter((b) => {
      const bucket = dimBuckets.get(b.id);
      return (
        profile.selectedBubbles.includes(b.id) ||
        (bucket && bucket.answered > 0)
      );
    })
    .map((b) => {
      const bucket = dimBuckets.get(b.id)!;
      return {
        bubbleId: b.id,
        label: b.shortLabel,
        answeredCount: bucket.answered,
        confirmedCount: bucket.confirmed,
        score:
          bucket.weightSum > 0
            ? Math.round((bucket.scoreSum / bucket.weightSum) * 100)
            : null,
      };
    });

  const verdictTier = computeVerdictTier(
    matchPercent,
    confirmedCount,
    hasDealbreakerMismatch
  );
  const whatsappPrompt = buildWhatsappPrompt(stay.name, unconfirmedItems);

  const includeAlternatives = options?.includeAlternatives !== false;
  const cityListings = options?.cityListings || [];
  const betterAlternatives =
    includeAlternatives && cityListings.length > 0 && confirmedCount > 0
      ? rankCityAlternativesForFit(
          listing,
          cityListings,
          profile,
          { matchPercent, dimensionScores },
          options?.alternativeLimit ?? 3
        )
      : [];

  return {
    stayId: String(listing?.id || stay.id),
    stayName: stay.name,
    city: String(listing?.city || stay.location.city),
    matchPercent,
    verdictTier,
    answeredCount,
    confirmedCount,
    skippedCount,
    hasDealbreakerMismatch,
    dimensionScores,
    greenLights,
    watchOuts,
    unconfirmedItems,
    whatsappPrompt,
    betterAlternatives,
  };
}

// ── City-Wide Alternative Ranker & Side-by-Side Comparison ───────────────

function summarizeDimensionForStay(
  listing: any,
  bubbleId: StayFitBubbleId
): string {
  switch (bubbleId) {
    case 'budget':
      return formatPriceBadge(listing);
    case 'location':
      return listing?.nearMedina
        ? `Medina (${listing?.neighborhood})`
        : listing?.nearBeach
        ? `Near beach (${listing?.neighborhood})`
        : listing?.neighborhood || 'City area';
    case 'rooms': {
      const bits: string[] = [];
      if (listing?.hasAC) bits.push('A/C');
      if (listing?.hasEnsuite !== false) bits.push('Private bath');
      return bits.join(' · ') || 'Standard room';
    }
    case 'facilities': {
      const bits: string[] = [];
      if (listing?.hasPool) bits.push('Pool');
      if (listing?.hasRooftop) bits.push('Rooftop');
      if (listing?.hasGym) bits.push('Gym');
      return bits.join(' · ') || 'Basic amenities';
    }
    case 'food':
      return listing?.hasBreakfast
        ? listing?.hasRestaurant
          ? 'Breakfast + Restaurant'
          : 'Breakfast included'
        : listing?.hasRestaurant
        ? 'Restaurant only'
        : 'No on-site dining';
    case 'trust': {
      const { rating } = getCompositeRating(listing);
      const clean = listing?.trustScores?.cleanliness;
      return [rating ? `${rating}★` : null, clean ? `Clean ${clean}/10` : null]
        .filter(Boolean)
        .join(' · ') || 'Listed';
    }
    case 'booking':
      return listing?.freeCancellation ? 'Free cancellation' : 'Check cancellation terms';
    case 'morocco_locals':
      return listing?.kidsStayFree ? 'Kids stay free' : 'Confirm local policy';
    case 'accessibility':
      return listing?.isWheelchairAccessible
        ? 'Wheelchair accessible'
        : listing?.hasElevator
        ? 'Elevator'
        : 'Stairs likely';
    case 'tourists_extras':
      return Array.isArray(listing?.languagesSpoken) && listing.languagesSpoken.length
        ? listing.languagesSpoken.slice(0, 3).join(', ')
        : 'Arabic / French';
  }
}

export function rankCityAlternativesForFit(
  currentListing: any,
  cityListings: any[],
  profile: StayFitProfileInput,
  currentBaseEval?: { matchPercent: number; dimensionScores: StayFitDimensionScore[] },
  limit = 3
): StayFitAlternative[] {
  const baseEval =
    currentBaseEval ||
    evaluateStayFit(currentListing, profile, { includeAlternatives: false });

  const currentId = String(currentListing?.id || '');
  const currentScoreMap = new Map<StayFitBubbleId, number | null>(
    baseEval.dimensionScores.map((d) => [d.bubbleId, d.score])
  );

  const scored: Array<{
    listing: any;
    evalResult: StayFitEvaluation;
    rating: number | null;
    reviewCount: number;
  }> = [];

  for (const candidate of cityListings) {
    if (!candidate || String(candidate.id || '') === currentId) continue;
    const evalResult = evaluateStayFit(candidate, profile, {
      includeAlternatives: false,
    });
    const { rating, reviewCount } = getCompositeRating(candidate);
    scored.push({ listing: candidate, evalResult, rating, reviewCount });
  }

  // Prefer stays strictly beating current stay; if current is already top, show closest high-scoring rivals
  const strictlyBetter = scored.filter(
    (s) => s.evalResult.matchPercent > baseEval.matchPercent
  );
  const pool = strictlyBetter.length > 0 ? strictlyBetter : scored;

  pool.sort((a, b) => {
    if (b.evalResult.matchPercent !== a.evalResult.matchPercent) {
      return b.evalResult.matchPercent - a.evalResult.matchPercent;
    }
    const rA = a.rating ?? 0;
    const rB = b.rating ?? 0;
    if (rB !== rA) return rB - rA;
    return b.reviewCount - a.reviewCount;
  });

  const compareDims = baseEval.dimensionScores.slice(0, 4);
  const slugMap = buildCitySlugMap(cityListings, String(currentListing?.city || '').toLowerCase());

  return pool.slice(0, limit).map(({ listing, evalResult, rating, reviewCount }) => {
    const cityKey = String(listing?.city || currentListing?.city || '').toLowerCase();
    const idStr = String(listing?.id || '');
    const resolvedSlug =
      (idStr ? slugMap.get(idStr)?.slug : undefined) ||
      slugify(String(listing?.name || idStr));
    const placeUrl = buildPlaceUrl(cityKey, 'sleep', resolvedSlug);

    const adapted = adaptToStayListing(listing);
    const affiliateUrl = getStayAffiliateBookingUrl(listing, adapted);

    const comparison: StayFitComparisonCell[] = compareDims.map((dim) => {
      const altDim = evalResult.dimensionScores.find((d) => d.bubbleId === dim.bubbleId);
      const curScore = currentScoreMap.get(dim.bubbleId) ?? null;
      const altScore = altDim?.score ?? null;
      let winner: StayFitComparisonCell['winner'] = 'tie';
      if (altScore !== null && curScore !== null) {
        if (altScore > curScore) winner = 'alternative';
        else if (curScore > altScore) winner = 'current';
      }
      return {
        bubbleId: dim.bubbleId,
        label: BUBBLE_BY_ID[dim.bubbleId]?.shortLabel || dim.label,
        currentSummary: summarizeDimensionForStay(currentListing, dim.bubbleId),
        alternativeSummary: summarizeDimensionForStay(listing, dim.bubbleId),
        winner,
      };
    });

    const topReasons = evalResult.greenLights
      .slice(0, 3)
      .map((g) => g.title);

    return {
      id: idStr,
      city: cityKey,
      slug: resolvedSlug,
      placeUrl,
      name: String(listing?.name || 'Alternative Stay'),
      type: String(listing?.type || 'hotel'),
      neighborhood: String(listing?.neighborhood || ''),
      lifestyle: inferLifestyleTier(listing),
      pricePerNight: getStayPrice(listing),
      rating,
      reviewCount,
      matchPercent: evalResult.matchPercent,
      deltaPercent: evalResult.matchPercent - baseEval.matchPercent,
      topReasons,
      comparison,
      affiliateUrl,
      listing,
    };
  });
}
