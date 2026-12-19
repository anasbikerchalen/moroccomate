/**
 * Shop Fit Calculation & Decision Assistant Engine
 * --------------------------------------------------------------------------
 * Evaluates any ShopListing against a traveler's selected priority bubbles
 * and answers in real time — WITHOUT mutating src/listings/shop/*.shop.ts files.
 *
 * Key rules:
 * 1. Skipped / unanswered questions never penalize or inflate the score.
 * 2. Missing details (e.g., CMI support, exact courier rates, 100ml sizes)
 *    are flagged transparently as "Ask shop / Unconfirmed" + bundled into
 *    a 1-tap WhatsApp/copy message.
 * 3. Must-have dealbreakers weigh 2.2x and cap total score at 68% when failed.
 * 4. Same-domain alternative matching: artisan shops only compare against
 *    artisan shops; essentials stores only compare against essentials stores.
 */

import type {
  ShopFitAlternative,
  ShopFitAnswer,
  ShopFitBubbleId,
  ShopFitBullet,
  ShopFitComparisonCell,
  ShopFitDimensionScore,
  ShopFitEvaluation,
  ShopFitProfileInput,
  ShopFitUnconfirmedItem,
  ShopFitVerdictTier,
} from '../types/shopFit';
import {
  SHOP_FIT_BUBBLES,
  SHOP_FIT_BUBBLE_BY_ID,
  SHOP_FIT_QUESTION_BY_ID,
} from '../data/shopFitQuestions';
import { getShopDomain } from './shopTagRules';
import { buildCitySlugMap, buildPlaceUrl } from '../listings/placeConstants';
import { getListingRating } from '../listings/utils';
import { slugify } from '../utils/slugify';

interface QuestionEvalResult {
  questionId: string;
  bubbleId: ShopFitBubbleId;
  status: 'match' | 'warning' | 'mismatch' | 'unconfirmed';
  score: number | null;
  title: string;
  detail: string;
  evidence?: string;
  unconfirmed?: ShopFitUnconfirmedItem;
}

function getShopHaystack(listing: any): string {
  const soldText = Array.isArray(listing?.whatTheySell)
    ? listing.whatTheySell
        .map((w: any) => `${w?.name || ''} ${w?.craftNote || ''} ${w?.category || ''}`)
        .join(' ')
    : '';
  const faqText = Array.isArray(listing?.faqs)
    ? listing.faqs.map((f: any) => `${f?.question || ''} ${f?.answer || ''}`).join(' ')
    : '';

  return [
    listing?.name,
    listing?.type,
    listing?.category,
    listing?.neighborhood,
    listing?.description,
    listing?.tip,
    listing?.craftOrigin,
    listing?.makerStory,
    soldText,
    faqText,
    ...(Array.isArray(listing?.productCategories) ? listing.productCategories : []),
    ...(Array.isArray(listing?.tags) ? listing.tags : []),
    ...(Array.isArray(listing?.vibeTags) ? listing.vibeTags : []),
    ...(Array.isArray(listing?.authenticitySeals) ? listing.authenticitySeals : []),
  ]
    .filter(Boolean)
    .join(' ')
    .toLowerCase();
}

function getPaymentSet(listing: any): Set<string> {
  const raw = Array.isArray(listing?.paymentMethods) ? listing.paymentMethods : [];
  const set = new Set<string>();
  for (const m of raw) {
    const val = String(m || '').toLowerCase();
    if (val.includes('cash')) set.add('cash');
    if (
      val.includes('visa') ||
      val.includes('mastercard') ||
      val.includes('amex') ||
      val.includes('card') ||
      val.includes('apple_pay') ||
      val.includes('google_pay')
    ) {
      set.add('card');
    }
    if (val.includes('cmi')) set.add('cmi');
  }
  return set;
}

function getBudgetRank(level: unknown): number {
  const s = String(level || '').toLowerCase();
  if (s === 'budget') return 0;
  if (s === 'mid-range') return 1;
  if (s === 'premium' || s === 'luxury') return 2;
  return 1;
}

function evaluateQuestion(
  listing: any,
  answer: ShopFitAnswer,
  haystack: string
): QuestionEvalResult {
  const qId = answer.questionId;
  const qMeta = SHOP_FIT_QUESTION_BY_ID[qId];
  const bubbleId: ShopFitBubbleId = qMeta?.bubbleId || 'pricing';
  const sel = answer.selectedOptionIds || [];
  const first = sel[0] || '';
  const domain = getShopDomain(listing);
  const pricingModel = String(listing?.pricingModel || 'fixed').toLowerCase();

  // 1. PRICING STYLE
  if (qId === 'shop_price_style') {
    const isFixed = pricingModel === 'fixed';
    const isNoPressure = Boolean(listing?.hasNoPressure) || isFixed || Boolean(listing?.isLocalFavorite);
    const isCoop =
      String(listing?.type || '').toLowerCase() === 'cooperative' ||
      (Array.isArray(listing?.authenticitySeals) && listing.authenticitySeals.length > 0);
    const isNegotiable = pricingModel === 'negotiable' || pricingModel === 'mixed';

    if (first === 'strict_fixed') {
      if (isFixed) {
        return {
          questionId: qId,
          bubbleId,
          status: 'match',
          score: 1,
          title: 'Confirmed fixed-price shop',
          detail: listing?.hasNoPressure
            ? 'Clear labeled prices with a relaxed, no-pressure environment.'
            : 'Listed with transparent fixed pricing.',
        };
      }
      if (pricingModel === 'mixed') {
        return {
          questionId: qId,
          bubbleId,
          status: 'warning',
          score: 0.45,
          title: 'Mixed pricing (some items negotiable)',
          detail: 'Partly tagged, though bespoke or multi-item deals may invite bargaining.',
        };
      }
      return {
        questionId: qId,
        bubbleId,
        status: 'mismatch',
        score: 0.15,
        title: isNegotiable ? 'Negotiation expected here' : 'Market pricing varies',
        detail: 'Traditional souk bargaining is expected rather than fixed labels.',
      };
    }

    if (first === 'cooperative_fair') {
      if (isCoop) {
        return {
          questionId: qId,
          bubbleId,
          status: 'match',
          score: 1,
          title: 'Cooperative / certified fair-trade model',
          detail:
            (listing?.authenticitySeals || []).join(', ') ||
            'Cooperative guild structure supports makers directly.',
        };
      }
      return {
        questionId: qId,
        bubbleId,
        status: isFixed ? 'warning' : 'mismatch',
        score: isFixed ? 0.55 : 0.25,
        title: isFixed ? 'Fixed-price boutique (not a cooperative)' : 'Independent market stall',
        detail: 'No official artisan cooperative designation listed.',
      };
    }

    // friendly_bargain
    return {
      questionId: qId,
      bubbleId,
      status: isNegotiable ? 'match' : isNoPressure ? 'warning' : 'match',
      score: isNegotiable ? 1 : 0.7,
      title: isNegotiable ? 'Classic souk negotiation vibe' : 'Fixed-price setting (minimal bargaining)',
      detail: isNegotiable
        ? 'Room for polite negotiation — bundle items for fair discounts.'
        : 'Prices are generally posted upfront with little negotiation.',
    };
  }

  // 2. BUDGET TIER
  if (qId === 'shop_budget_tier') {
    const shopTier = String(listing?.priceLevel || 'mid-range').toLowerCase();
    if (first === 'flexible') {
      return {
        questionId: qId,
        bubbleId,
        status: 'match',
        score: 1,
        title: `Listed tier: ${shopTier}`,
        detail: 'Aligns with quality-first flexible shopping.',
      };
    }
    const targetRank = getBudgetRank(first);
    const actualRank = getBudgetRank(shopTier);
    if (actualRank === targetRank) {
      return {
        questionId: qId,
        bubbleId,
        status: 'match',
        score: 1,
        title: `Matches your ${shopTier} budget tier`,
        detail: 'Pricing bracket aligns directly with what you want to spend.',
      };
    }
    if (actualRank < targetRank) {
      return {
        questionId: qId,
        bubbleId,
        status: 'match',
        score: 0.9,
        title: `More affordable (${shopTier}) than your target`,
        detail: 'Offers budget headroom compared to higher-end showrooms.',
      };
    }
    const diff = actualRank - targetRank;
    return {
      questionId: qId,
      bubbleId,
      status: diff >= 2 ? 'mismatch' : 'warning',
      score: diff >= 2 ? 0.15 : 0.45,
      title: `Higher price tier (${shopTier}) than selected`,
      detail: 'Expect heirloom/designer pricing rather than entry-level souvenirs.',
    };
  }

  // 3. CRAFT FOCUS
  if (qId === 'shop_focus_goal') {
    if (sel.includes('any_craft') || sel.length === 0) {
      return {
        questionId: qId,
        bubbleId,
        status: 'match',
        score: 1,
        title: domain === 'essentials' ? 'Practical travel essentials stop' : 'Open-ended craft browsing',
        detail: (listing?.productCategories || []).slice(0, 3).join(', ') || 'Verified local store.',
      };
    }
    if (domain === 'essentials') {
      return {
        questionId: qId,
        bubbleId,
        status: 'mismatch',
        score: 0.15,
        title: 'Everyday essentials store (no artisan crafts)',
        detail: 'Supermarkets and pharmacies stock daily needs rather than Moroccan crafts.',
      };
    }

    const matchPatterns: Record<string, RegExp> = {
      rugs_textiles: /\b(carpet|rug|kilim|textile|weav|wool|beni ourain|azilal)\b/i,
      ceramics_decor: /\b(ceramic|pottery|zellige|brass|lantern|lamp|tagine|bowl|plate)\b/i,
      leather_fashion: /\b(leather|babouche|slipper|bag|pouf|belt|kaftan|caftan|apparel|fashion)\b/i,
      argan_spices: /\b(argan|spice|saffron|herb|ras el hanout|cosmetic|black soap|rose water|tea)\b/i,
      jewelry_wood: /\b(silver|jewelry|jewellery|amber|thuya|wood|marquetry|souvenir|keepsake)\b/i,
    };

    const hits = sel.filter((opt) => matchPatterns[opt]?.test(haystack));
    const ratio = hits.length / sel.length;
    return {
      questionId: qId,
      bubbleId,
      status: ratio >= 0.6 ? 'match' : ratio > 0 ? 'warning' : 'mismatch',
      score: ratio,
      title:
        ratio >= 0.6
          ? 'Stocks your requested craft categories'
          : ratio > 0
            ? 'Partial match for requested crafts'
            : 'Focuses on different crafts than selected',
      detail:
        (listing?.productCategories || []).slice(0, 3).join(' · ') ||
        'See item list for full product breakdown.',
    };
  }

  // 4. AUTHENTICITY
  if (qId === 'shop_authenticity') {
    const seals: string[] = Array.isArray(listing?.authenticitySeals) ? listing.authenticitySeals : [];
    const hasOrigin = Boolean(listing?.craftOrigin);
    if (first === 'casual') {
      return {
        questionId: qId,
        bubbleId,
        status: 'match',
        score: 1,
        title: 'Relaxed authenticity requirement',
        detail: seals.length ? `Bonus seals: ${seals.join(', ')}.` : 'Good for casual souvenir browsing.',
      };
    }
    if (first === 'verified_seals') {
      if (domain === 'essentials') {
        return {
          questionId: qId,
          bubbleId,
          status: 'warning',
          score: 0.6,
          title: 'Licensed retail / pharmacy',
          detail: 'Everyday consumer products rather than sealed artisan heritage pieces.',
        };
      }
      if (seals.length > 0 && listing?.isVerified) {
        return {
          questionId: qId,
          bubbleId,
          status: 'match',
          score: 1,
          title: 'Authenticity seals & verified status',
          detail: `Carries ${seals.join(', ')}${hasOrigin ? ` · Origin: ${listing.craftOrigin}` : ''}.`,
        };
      }
      if (listing?.isVerified || hasOrigin) {
        return {
          questionId: qId,
          bubbleId,
          status: 'warning',
          score: 0.6,
          title: 'Verified shop without formal seal listed',
          detail: hasOrigin ? `Origin noted: ${listing.craftOrigin}.` : 'Ask about origin/certification in shop.',
        };
      }
      return {
        questionId: qId,
        bubbleId,
        status: 'mismatch',
        score: 0.2,
        title: 'No formal authenticity seal listed',
        detail: 'Ask for origin details or lab seals if buying pure argan, saffron, or handwoven wool.',
      };
    }
    return {
      questionId: qId,
      bubbleId,
      status: listing?.isVerified || listing?.isLocalFavorite ? 'match' : 'warning',
      score: listing?.isVerified || listing?.isLocalFavorite ? 1 : 0.65,
      title: listing?.isLocalFavorite ? 'Trusted local favorite' : 'Curated directory listing',
      detail: hasOrigin ? `Origin: ${listing.craftOrigin}.` : 'Vetted neighborhood stop.',
    };
  }

  // 5. PACKING & SHIPPING
  if (qId === 'shop_packing_shipping') {
    const canShip = Boolean(listing?.shipping?.available);
    const intlShip = Boolean(listing?.shipping?.international);
    const hasCarryOnSafeItems =
      Array.isArray(listing?.whatTheySell) && listing.whatTheySell.some((w: any) => w?.carryOnSafe === true);
    const heavyFragileOnly =
      Array.isArray(listing?.whatTheySell) &&
      listing.whatTheySell.length > 0 &&
      listing.whatTheySell.every((w: any) => w?.carryOnSafe === false || w?.fragile === true);

    if (first === 'worldwide_shipping') {
      if (intlShip || (canShip && /dhl|fedex|worldwide|international|ups|aramex/i.test(JSON.stringify(listing?.shipping || {})))) {
        return {
          questionId: qId,
          bubbleId,
          status: 'match',
          score: 1,
          title: 'International courier shipping available',
          detail: listing?.shipping?.methods?.join(', ') || 'Ships abroad safely.',
        };
      }
      if (canShip) {
        return {
          questionId: qId,
          bubbleId,
          status: 'unconfirmed',
          score: null,
          title: 'Domestic shipping noted — confirm international courier rates',
          detail: 'Shipping is available, but overseas rates/carriers need direct confirmation.',
          unconfirmed: {
            questionId: qId,
            bubbleId,
            label: 'International courier & customs fees',
            promptQuestion: 'Do you ship internationally via DHL/FedEx, and roughly how much is shipping + packaging?',
            reason: 'Shipping is marked available without exact overseas rate details.',
          },
        };
      }
      return {
        questionId: qId,
        bubbleId,
        status: 'mismatch',
        score: 0.15,
        title: 'No international shipping listed',
        detail: 'Plan to pack items in your own luggage or arrange a separate courier.',
      };
    }

    if (first === 'carry_on_only') {
      if (hasCarryOnSafeItems) {
        return {
          questionId: qId,
          bubbleId,
          status: 'match',
          score: 1,
          title: 'Has carry-on safe items in stock',
          detail: 'Easy to slip into cabin luggage without checked-bag worries.',
        };
      }
      if (heavyFragileOnly) {
        return {
          questionId: qId,
          bubbleId,
          status: 'mismatch',
          score: 0.25,
          title: 'Mostly oversized or fragile pieces',
          detail: 'Consider checking luggage or using international shipping.',
        };
      }
      return {
        questionId: qId,
        bubbleId,
        status: 'warning',
        score: 0.7,
        title: 'Compact souvenirs available',
        detail: 'Check bottle sizes (≤100 ml for liquids) if traveling carry-on only.',
      };
    }

    // local_delivery
    if (listing?.hasDelivery || canShip) {
      return {
        questionId: qId,
        bubbleId,
        status: 'match',
        score: 1,
        title: 'Hotel / local delivery supported',
        detail: 'Store supports delivery within the city or to your riad.',
      };
    }
    return {
      questionId: qId,
      bubbleId,
      status: 'unconfirmed',
      score: null,
      title: 'Hotel drop-off unconfirmed',
      detail: 'Ask the shop if they can drop bulky items at your riad/hotel.',
      unconfirmed: {
        questionId: qId,
        bubbleId,
        label: 'Same-day hotel drop-off',
        promptQuestion: 'Can you deliver purchases directly to my riad/hotel later today?',
        reason: 'Local hotel delivery is not explicitly stated.',
      },
    };
  }

  // 6. FRAGILITY & TSA LIQUIDS
  if (qId === 'shop_fragility_check') {
    if (sel.includes('none') || sel.length === 0) {
      return { questionId: qId, bubbleId, status: 'match', score: 1, title: 'No packing limits', detail: 'Full checked-baggage freedom.' };
    }
    const sold = Array.isArray(listing?.whatTheySell) ? listing.whatTheySell : [];
    if (sel.includes('tsa_liquids') && /\b(argan|oil|rose water|cosmetic|perfume)\b/i.test(haystack)) {
      const hasExplicit100ml = /\b(50ml|50 ml|100ml|100 ml|travel size|cabin size)\b/i.test(haystack);
      if (hasExplicit100ml) {
        return { questionId: qId, bubbleId, status: 'match', score: 1, title: 'Cabin-friendly ≤100 ml bottles available', detail: 'Mentioned travel-friendly bottle volumes.' };
      }
      return {
        questionId: qId,
        bubbleId,
        status: 'unconfirmed',
        score: null,
        title: 'Check 100 ml cabin bottle sizes',
        detail: 'Liquids/oils over 100 ml cannot go in carry-on airport security.',
        unconfirmed: {
          questionId: qId,
          bubbleId,
          label: '100 ml flight-safe bottles',
          promptQuestion: 'Do you sell argan oil / rose water in sealed 50 ml or 100 ml bottles for cabin luggage?',
          reason: 'Bottle volumes are not explicitly broken down.',
        },
      };
    }
    if (sel.includes('protective_wrap') && sold.some((w: any) => w?.fragile)) {
      return {
        questionId: qId,
        bubbleId,
        status: listing?.shipping?.available ? 'match' : 'warning',
        score: listing?.shipping?.available ? 0.9 : 0.65,
        title: listing?.shipping?.available ? 'Protective packing & shipping offered' : 'Fragile pieces — ask for bubble wrap',
        detail: 'Inspect rim glaze and ask for double corrugated box wrapping.',
      };
    }
    return {
      questionId: qId,
      bubbleId,
      status: 'match',
      score: 1,
      title: 'Easy items to pack',
      detail: 'No special airline liquid or fragile ceramic risks flagged.',
    };
  }

  // 7. LIVE WORKSHOPS
  if (qId === 'shop_workshop_visit') {
    const hasWorkshop = Boolean(listing?.workshopVisitable) || /\b(workshop|atelier|loom|kiln|live demo)\b/i.test(haystack);
    if (first === 'quick_shop') {
      return { questionId: qId, bubbleId, status: 'match', score: 1, title: 'Efficient shopping focus', detail: 'No workshop stop required.' };
    }
    if (first === 'must_workshop') {
      if (domain === 'essentials') {
        return { questionId: qId, bubbleId, status: 'mismatch', score: 0.1, title: 'Practical retail store (no artisan workshop)', detail: 'Supermarkets and pharmacies do not host craft demos.' };
      }
      return {
        questionId: qId,
        bubbleId,
        status: hasWorkshop ? 'match' : 'mismatch',
        score: hasWorkshop ? 1 : 0.2,
        title: hasWorkshop ? 'Live workshop experience on-site' : 'Retail showroom (no live workshop listed)',
        detail: listing?.makerStory || (hasWorkshop ? 'Watch artisans work directly inside the studio.' : 'Finished pieces on display without live making.'),
      };
    }
    return {
      questionId: qId,
      bubbleId,
      status: hasWorkshop || Boolean(listing?.craftOrigin) ? 'match' : 'warning',
      score: hasWorkshop ? 1 : listing?.craftOrigin ? 0.85 : 0.6,
      title: hasWorkshop ? 'Includes live workshop' : listing?.craftOrigin ? `Origin shared: ${listing.craftOrigin}` : 'Retail storefront',
      detail: listing?.makerStory || 'Curated local address.',
    };
  }

  // 8. PAYMENT METHOD
  if (qId === 'shop_payment_method') {
    const methods = getPaymentSet(listing);
    if (first === 'card_tap') {
      if (methods.has('card')) {
        return { questionId: qId, bubbleId, status: 'match', score: 1, title: 'International cards accepted', detail: 'Supports Visa/Mastercard/contactless without ATM trips.' };
      }
      return {
        questionId: qId,
        bubbleId,
        status: 'mismatch',
        score: 0.2,
        title: 'Cash-preferred or card terminal unconfirmed',
        detail: 'Bring Moroccan Dirhams (MAD) or confirm card acceptance before shopping.',
      };
    }
    if (first === 'cmi_bank') {
      if (methods.has('cmi')) {
        return { questionId: qId, bubbleId, status: 'match', score: 1, title: 'Moroccan CMI card supported', detail: 'Accepts domestic Moroccan bank cards.' };
      }
      return {
        questionId: qId,
        bubbleId,
        status: 'unconfirmed',
        score: null,
        title: 'Moroccan CMI card support not confirmed',
        detail: 'Check whether their POS terminal accepts domestic CMI cards.',
        unconfirmed: {
          questionId: qId,
          bubbleId,
          label: 'Moroccan CMI bank card payment',
          promptQuestion: 'Do you accept Moroccan CMI cards on your payment terminal?',
          reason: 'Card network breakdown does not explicitly mention CMI.',
        },
      };
    }
    // cash_mad
    return {
      questionId: qId,
      bubbleId,
      status: 'match',
      score: 1,
      title: 'Cash in Dirhams (MAD) welcome',
      detail: 'All Moroccan shops accept MAD cash.',
    };
  }

  // 9. RECEIPTS
  if (qId === 'shop_receipts') {
    if (first === 'casual_ok') {
      return { questionId: qId, bubbleId, status: 'match', score: 1, title: 'Payment formalities flexible', detail: 'No formal receipt required.' };
    }
    const established =
      ['boutique', 'cooperative', 'concept_store', 'mall_store', 'supermarket', 'pharmacy', 'designer_atelier'].includes(
        String(listing?.type || '').toLowerCase()
      ) || getPaymentSet(listing).has('card');
    return {
      questionId: qId,
      bubbleId,
      status: established ? 'match' : 'warning',
      score: established ? 1 : 0.45,
      title: established ? 'Established shop with standard receipts' : 'Traditional market stall (cash receipts may be informal)',
      detail: established ? 'Formal storefront pricing and receipts.' : 'Confirm final price & ask for a stamped card if claiming warranty/shipping.',
    };
  }

  // 10. DISTRICT
  if (qId === 'shop_district') {
    if (first === 'flexible_area') {
      return { questionId: qId, bubbleId, status: 'match', score: 1, title: `Located in ${listing?.neighborhood || listing?.city}`, detail: 'Location flexible.' };
    }
    const inMedina = Boolean(listing?.medinaNavigation) || /\b(medina|souk|jemaa|bab|kasbah|marrakech el-bali|fes el-bali|mellah)\b/i.test(haystack);
    if (first === 'medina_souk') {
      return {
        questionId: qId,
        bubbleId,
        status: inMedina ? 'match' : 'warning',
        score: inMedina ? 1 : 0.4,
        title: inMedina ? 'Inside historic Medina / souk district' : `Modern district (${listing?.neighborhood || 'outside Medina'})`,
        detail: listing?.neighborhood || 'Verified shop zone.',
      };
    }
    return {
      questionId: qId,
      bubbleId,
      status: !inMedina ? 'match' : 'warning',
      score: !inMedina ? 1 : 0.4,
      title: !inMedina ? 'Modern accessible district' : `Inside Medina alleys (${listing?.neighborhood || 'Medina'})`,
      detail: !inMedina ? 'Easy car/taxi drop-off.' : 'Expect pedestrian alleys — check Medinawayfinder landmarks.',
    };
  }

  // 11. TIMING
  if (qId === 'shop_timing') {
    if (first === 'standard_day') {
      return { questionId: qId, bubbleId, status: 'match', score: 1, title: 'Daytime shopping hours compatible', detail: 'Check today’s live status in the hero header.' };
    }
    if (first === 'friday_visit') {
      const fri = String(listing?.fridayHours || '');
      if (fri) {
        return {
          questionId: qId,
          bubbleId,
          status: /closed|12:30|13:|14:|prayer/i.test(fri) ? 'warning' : 'match',
          score: /closed|12:30|13:|14:|prayer/i.test(fri) ? 0.65 : 1,
          title: 'Friday hours published',
          detail: fri,
        };
      }
      return {
        questionId: qId,
        bubbleId,
        status: 'warning',
        score: 0.65,
        title: 'Watch for Friday midday prayer break (~12:30–14:30)',
        detail: 'Many artisan workshops pause briefly on Friday afternoons; malls & chains usually stay open.',
      };
    }
    // evening_visit
    const hoursText = Array.isArray(listing?.openingHours)
      ? listing.openingHours.map((h: any) => String(h?.hours || '')).join(' ')
      : '';
    const staysLate = /\b(20:|21:|22:|23:|8:|9:|10:)\b/.test(hoursText);
    return {
      questionId: qId,
      bubbleId,
      status: staysLate ? 'match' : hoursText ? 'warning' : 'match',
      score: staysLate ? 1 : hoursText ? 0.5 : 0.75,
      title: staysLate ? 'Stays open for evening browsing' : 'Check evening closing time',
      detail: hoursText ? 'Verify closing time in Weekly Schedule before heading over after 19:00.' : 'Evening hours not indexed.',
    };
  }

  // 12. EVERYDAY ESSENTIALS
  if (qId === 'shop_essentials_need') {
    if (first === 'either_fine') {
      return {
        questionId: qId,
        bubbleId,
        status: 'match',
        score: 1,
        title: domain === 'essentials' ? 'Everyday essentials store' : 'Artisan & craft shopping stop',
        detail: 'Fits either practical errands or souvenir browsing.',
      };
    }
    if (first === 'essentials_required') {
      return {
        questionId: qId,
        bubbleId,
        status: domain === 'essentials' ? 'match' : 'mismatch',
        score: domain === 'essentials' ? 1 : 0.1,
        title: domain === 'essentials' ? 'Supermarket / Pharmacy / Travel essentials' : 'Craft boutique (not an essentials store)',
        detail: domain === 'essentials'
          ? 'Stocked for groceries, toiletries, bottled water, or pharmacy needs.'
          : 'Switch to Everyday Essentials mode for groceries and pharmacies.',
      };
    }
    // crafts_only
    return {
      questionId: qId,
      bubbleId,
      status: domain === 'artisan' ? 'match' : 'mismatch',
      score: domain === 'artisan' ? 1 : 0.1,
      title: domain === 'artisan' ? 'Authentic crafts, boutiques & souks' : 'Everyday Supermarket / Pharmacy',
      detail: domain === 'artisan'
        ? 'Focused on Moroccan craft, gifts, and local makers.'
        : 'Practical errand stop rather than artisan souvenir shopping.',
    };
  }

  // 13. ACCESSIBILITY
  if (qId === 'shop_accessibility') {
    if (first === 'steps_ok') {
      return { questionId: qId, bubbleId, status: 'match', score: 1, title: 'Entrance steps flexible', detail: 'Standard shop layout compatible.' };
    }
    if (listing?.isWheelchairAccessible === true) {
      return { questionId: qId, bubbleId, status: 'match', score: 1, title: 'Wheelchair / step-free accessible confirmed', detail: 'Ground-floor friendly entrance.' };
    }
    if (listing?.isWheelchairAccessible === false) {
      return { questionId: qId, bubbleId, status: 'mismatch', score: 0.15, title: 'Not step-free (stairs or narrow threshold)', detail: 'Traditional alley threshold or upper showroom floors.' };
    }
    return {
      questionId: qId,
      bubbleId,
      status: 'unconfirmed',
      score: null,
      title: 'Step-free access not explicitly confirmed',
      detail: 'Confirm threshold width or ground-floor display before visiting.',
      unconfirmed: {
        questionId: qId,
        bubbleId,
        label: 'Ground-floor / step-free entrance',
        promptQuestion: 'Is your main showroom ground-floor with step-free wheelchair/stroller access?',
        reason: 'Accessibility flag is not explicitly set on this listing.',
      },
    };
  }

  // 14. LANGUAGES
  if (qId === 'shop_language') {
    if (sel.length === 0) {
      return { questionId: qId, bubbleId, status: 'match', score: 1, title: 'Language flexible', detail: 'Arabic & French widely spoken.' };
    }
    const spoken: string[] = Array.isArray(listing?.languagesSpoken)
      ? listing.languagesSpoken.map((l: unknown) => String(l).toLowerCase())
      : ['arabic', 'french'];
    const hits = sel.filter((l) => spoken.some((s) => s.includes(l)));
    const ratio = hits.length / sel.length;
    return {
      questionId: qId,
      bubbleId,
      status: ratio >= 0.5 ? 'match' : 'warning',
      score: ratio > 0 ? ratio : 0.45,
      title: hits.length > 0 ? `Speaks ${hits.join(', ')}` : 'Preferred language not confirmed',
      detail: `Listed languages: ${spoken.join(', ')}.`,
    };
  }

  return {
    questionId: qId,
    bubbleId,
    status: 'match',
    score: 0.85,
    title: 'Aligned preference',
    detail: 'Checked against shop listing profile.',
  };
}

function computeVerdictTier(
  matchPercent: number,
  confirmedCount: number,
  hasDealbreakerMismatch: boolean
): ShopFitVerdictTier {
  if (confirmedCount === 0) return 'insufficient';
  if (hasDealbreakerMismatch) return 'mismatch';
  if (matchPercent >= 82) return 'excellent';
  if (matchPercent >= 64) return 'good';
  if (matchPercent >= 44) return 'mixed';
  return 'mismatch';
}

function buildWhatsappPrompt(shopName: string, unconfirmed: ShopFitUnconfirmedItem[]): string {
  if (!unconfirmed.length) {
    return `Salam! I saw ${shopName} on Moroccan Mate and would love to check your opening hours before stopping by today.`;
  }
  const lines = unconfirmed.map((u, i) => `${i + 1}. ${u.promptQuestion}`);
  return `Salam! I am planning to visit ${shopName} (found via Moroccan Mate) and wanted to quickly confirm:\n${lines.join('\n')}\nShukran!`;
}

export function evaluateShopFit(
  listing: any,
  profile: ShopFitProfileInput,
  options?: {
    cityListings?: any[];
    includeAlternatives?: boolean;
    alternativeLimit?: number;
  }
): ShopFitEvaluation {
  const haystack = getShopHaystack(listing);
  const shopDomain = getShopDomain(listing);
  const shopName = String(listing?.name || listing?.title || 'Shop');
  const city = String(listing?.city || 'Morocco');

  const answers = profile?.answers || {};
  const dimBuckets = new Map<
    ShopFitBubbleId,
    { answered: number; confirmed: number; weightSum: number; scoreSum: number }
  >();
  for (const b of SHOP_FIT_BUBBLES) {
    dimBuckets.set(b.id, { answered: 0, confirmed: 0, weightSum: 0, scoreSum: 0 });
  }

  let answeredCount = 0;
  let confirmedCount = 0;
  let skippedCount = 0;
  let hasDealbreakerMismatch = false;
  let totalWeight = 0;
  let weightedScoreSum = 0;

  const greenLights: ShopFitBullet[] = [];
  const watchOuts: ShopFitBullet[] = [];
  const unconfirmedItems: ShopFitUnconfirmedItem[] = [];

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
        id: `sb-${evalRes.questionId}`,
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

    const bullet: ShopFitBullet = {
      id: `sb-${evalRes.questionId}`,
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

  const statusOrder: Record<ShopFitBullet['status'], number> = {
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
  if (hasDealbreakerMismatch && rawPercent > 68) {
    rawPercent = 68;
  }
  const matchPercent = Math.max(0, Math.min(100, rawPercent));

  const dimensionScores: ShopFitDimensionScore[] = SHOP_FIT_BUBBLES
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
  const whatsappPrompt = buildWhatsappPrompt(shopName, unconfirmedItems);

  const includeAlternatives = options?.includeAlternatives !== false;
  const cityListings = options?.cityListings || [];
  const betterAlternatives =
    includeAlternatives && cityListings.length > 0 && confirmedCount > 0
      ? rankCityShopAlternativesForFit(
          listing,
          cityListings,
          profile,
          { matchPercent, dimensionScores },
          options?.alternativeLimit ?? 3
        )
      : [];

  return {
    shopId: String(listing?.id || ''),
    shopName,
    shopDomain,
    city,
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

function summarizeDimensionForShop(
  listing: any,
  bubbleId: ShopFitBubbleId
): string {
  switch (bubbleId) {
    case 'pricing': {
      const pm = listing?.pricingModel === 'fixed' ? 'Fixed price' : listing?.pricingModel === 'mixed' ? 'Mixed' : 'Negotiable';
      return `${pm} · ${listing?.priceLevel || 'mid-range'}`;
    }
    case 'craft': {
      const seals = Array.isArray(listing?.authenticitySeals) ? listing.authenticitySeals.slice(0, 2) : [];
      if (seals.length) return seals.join(', ');
      return (listing?.productCategories || []).slice(0, 2).join(', ') || 'Curated crafts';
    }
    case 'luggage':
      return listing?.shipping?.international
        ? 'Intl courier shipping'
        : listing?.shipping?.available
          ? 'Shipping available'
          : 'In-store pickup';
    case 'workshop':
      return listing?.workshopVisitable ? 'Live workshop' : 'Retail gallery';
    case 'payment':
      return getPaymentSet(listing).has('card') ? 'Cards & cash' : 'Cash preferred';
    case 'location':
      return String(listing?.neighborhood || listing?.city || 'City center');
    case 'essentials':
      return getShopDomain(listing) === 'essentials' ? 'Everyday essentials' : 'Artisan shop';
    case 'access':
      return listing?.isWheelchairAccessible ? 'Step-free access' : 'Check entrance';
  }
}

export function rankCityShopAlternativesForFit(
  currentListing: any,
  cityListings: any[],
  profile: ShopFitProfileInput,
  currentBaseEval?: { matchPercent: number; dimensionScores: ShopFitDimensionScore[] },
  limit = 3
): ShopFitAlternative[] {
  const baseEval =
    currentBaseEval ||
    evaluateShopFit(currentListing, profile, { includeAlternatives: false });

  const currentId = String(currentListing?.id || '');
  const currentDomain = getShopDomain(currentListing);
  const currentScoreMap = new Map<ShopFitBubbleId, number | null>(
    baseEval.dimensionScores.map((d) => [d.bubbleId, d.score])
  );

  // Respect essentials vs artisan domain isolation unless essentials question explicitly asked for crafts
  const sameDomainPool = cityListings.filter(
    (c) => c && String(c.id || '') !== currentId && getShopDomain(c) === currentDomain
  );
  const candidatePool = sameDomainPool.length > 0 ? sameDomainPool : cityListings.filter((c) => c && String(c.id || '') !== currentId);

  const scored: Array<{
    listing: any;
    evalResult: ShopFitEvaluation;
    rating: number | null;
    reviewCount: number;
  }> = [];

  for (const candidate of candidatePool) {
    const evalResult = evaluateShopFit(candidate, profile, { includeAlternatives: false });
    const stats = getListingRating(candidate);
    scored.push({
      listing: candidate,
      evalResult,
      rating: stats?.averageRating ?? null,
      reviewCount: stats?.totalReviews ?? 0,
    });
  }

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
  const cityKey = String(currentListing?.city || '').toLowerCase();
  const slugMap = buildCitySlugMap(cityListings, cityKey);

  return pool.slice(0, limit).map(({ listing, evalResult, rating, reviewCount }) => {
    const itemCity = String(listing?.city || cityKey || 'marrakech').toLowerCase();
    const idStr = String(listing?.id || '');
    const resolvedSlug =
      (idStr ? slugMap.get(idStr)?.slug : undefined) ||
      slugify(String(listing?.name || idStr));
    const placeUrl = buildPlaceUrl(itemCity, 'shopping', resolvedSlug);

    const comparison: ShopFitComparisonCell[] = compareDims.map((dim) => {
      const altDim = evalResult.dimensionScores.find((d) => d.bubbleId === dim.bubbleId);
      const curScore = currentScoreMap.get(dim.bubbleId) ?? null;
      const altScore = altDim?.score ?? null;
      let winner: ShopFitComparisonCell['winner'] = 'tie';
      if (altScore !== null && curScore !== null) {
        if (altScore > curScore) winner = 'alternative';
        else if (curScore > altScore) winner = 'current';
      }
      return {
        bubbleId: dim.bubbleId,
        label: SHOP_FIT_BUBBLE_BY_ID[dim.bubbleId]?.shortLabel || dim.label,
        currentSummary: summarizeDimensionForShop(currentListing, dim.bubbleId),
        alternativeSummary: summarizeDimensionForShop(listing, dim.bubbleId),
        winner,
      };
    });

    const topReasons = evalResult.greenLights
      .slice(0, 3)
      .map((g) => g.title);

    return {
      id: idStr,
      city: itemCity,
      slug: resolvedSlug,
      placeUrl,
      name: String(listing?.name || listing?.title || 'Shop'),
      type: String(listing?.type || 'boutique'),
      shopDomain: getShopDomain(listing),
      neighborhood: String(listing?.neighborhood || ''),
      priceLevel: String(listing?.priceLevel || 'mid-range'),
      pricingModel: String(listing?.pricingModel || 'fixed'),
      rating,
      reviewCount,
      matchPercent: evalResult.matchPercent,
      deltaPercent: evalResult.matchPercent - baseEval.matchPercent,
      topReasons,
      comparison,
      listing,
    };
  });
}
