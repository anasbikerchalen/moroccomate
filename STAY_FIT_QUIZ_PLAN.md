# Moroccan Mate — "Is This Stay Right For Me?" Interactive Fit Quiz & Decision Assistant Plan

**Status:** Implemented & Verified (Phases 1–4 Complete)  
**Scope:** Stay Listings (`/place/:city/sleep/:slug` & `StayDetailView`)  
**Source Requirements:** `/user_questions.md` (all 16 traveler decision journeys)  
**Key Constraint:** **Zero bulk edits to the 25 existing `src/listings/sleep/*.sleep.ts` files (~495 stays).** All scoring, inference, and alternative ranking run dynamically at read time against existing structured fields (`pricePerNight`, `lifestyle`, `trustScores`, `logistics`, `roomFeatures`, `roomTypes`, `amenities`, `paymentMethods`, `languagesSpoken`, `freeCancellation`, `taxesIncluded`, `hiddenFeesNotice`, `pros`, `cons`, `childPolicy`, `cancellationPolicy`, `neighborhoodDistances`).

---

## Product Decisions Locked In

| Decision | Choice | Rationale |
|---|---|---|
| **Presentation Container** | **Full-screen / Slide-over Modal** | Keeps user anchored on the listing page without losing scroll position; spacious enough for 3–5 questions per screen and a rich side-by-side results view. |
| **Step 1 Selection Mode** | **Pick 1+ Topic Bubbles OR 1-tap "Quick Full Check (Top 10 Essentials)"** | Ultra-fast (10–20 sec) for users with 1–3 specific worries, while giving undecided visitors an instant one-click full assessment. |
| **Budget Matching Logic** | **Normalized Dual-Signal (`lifestyle` + `pricePerNight` brackets + `taxesIncluded`/`value`)** | Existing `.sleep.ts` files store `pricePerNight` in ~15–450 EUR/USD-scale units paired with `lifestyle` (`lean` / `balanced` / `premium`). Dual-signal matching avoids false mismatches while displaying clear EUR + approx. MAD equivalents. |
| **Missing / Property-Specific Policies** | **Honest "Unconfirmed — Ask Host" + 1-Tap Pre-Filled WhatsApp Message** | Sensitive or unverified Morocco details (e.g., unmarried Moroccan couples ID policy, heated pool status, exact shuttle price) are never guessed; users can verify them in one tap. |

---

## Experience Architecture (3-Step Flow)

### Entry Point (High Priority on `StayDetailView.tsx` & `ListingHeroHeader.tsx`)
- Prominent, high-visibility action card/button at the top of the Stay page:
  - **Before quiz:** *"Is this stay right for you?"* · *"Get your personal match %, hidden trade-offs & better alternatives in [City] (20s)"*
  - **After quiz (saved profile):** Live badge showing **`[XX]% Match for You`** + *"View your breakdown"* / *"Edit my answers"*.

### Step 1 — "What matters most for this stay?" (Circle Image + Label Bubbles)
User selects 1 or more visual circle-image bubbles (or taps *"Quick Full Check"*):

| Bubble ID | Label | Questions Mapped From `user_questions.md` | Existing Data Signals Used |
|---|---|---|---|
| `budget` | **Budget & Hidden Fees** | Nightly budget, breakfast/taxes included, value for money | `lifestyle`, `pricePerNight`, `taxesIncluded`, `hiddenFeesNotice`, `hasBreakfast`, `kidsStayFree`, `trustScores.value` |
| `location` | **Location & Getting Around** | Medina vs modern/beach, quiet vs lively, walkability, parking, airport/station | `locationFeel`, `nearMedina`, `nearBeach`, `neighborhoodDistances`, `logistics.parking`, `logistics.airportTransfer`, `trustScores.location` |
| `rooms` | **Rooms & Sleep Comfort** | Who's traveling, bed setup, private bathroom, AC/heating, quiet/soundproof, view/balcony | `groupTypes`, `roomTypes`, `roomFeatures`, `hasAC`, `hasHeating`, `hasEnsuite`, `crowdLevel`, `cons` |
| `facilities` | **Facilities & Wellness** | Pool (heated/indoor), hammam/spa, gym, rooftop, elevator, reliable Wi-Fi | `hasPool`, `hasRooftop`, `hasGym`, `hasElevator`, `hasLaundryService`, `hasRoomService`, `amenities`, `reviewHighlights.nomad` |
| `food` | **Food & Dining** | Breakfast included, on-site restaurant/bar, halal/vegetarian/dietary flexibility | `hasBreakfast`, `hasRestaurant`, `hasBar`, `servesAlcohol`, `menu`, `foodStyles`, `amenities` |
| `trust` | **Cleanliness, Safety & Reviews** | Cleanliness standard, solo/family safety, noise complaints, verified multi-platform rating | `safetyLevel`, `trustScores` (`cleanliness`, `safety`, `staff`, `comfort`), multi-platform ratings, `pros`, `cons` |
| `booking` | **Booking, Payment & Check-in** | Free cancellation, cash vs card, late check-in / 24h desk, luggage storage | `freeCancellation`, `cancellationPolicy`, `paymentMethods`, `logistics.checkIn`, `logistics.checkOut`, `logistics.luggageStorage` |
| `morocco_locals` | **Moroccan Locals & Families** | Family suitability, kids stay free, weekend/holiday fit, Moroccan food, couple/ID policy notice | `groupTypes`, `kidsStayFree`, `childPolicy`, `type`, `languagesSpoken`, `paymentMethods` |
| `accessibility` | **Accessibility, Work & Pets** | Wheelchair access, elevator, remote-work desk/Wi-Fi, pet-friendly | `isWheelchairAccessible`, `accessibilityDetails`, `hasElevator`, `petFriendly`, `roomFeatures` (`workspace`), `reviewHighlights.business` / `.nomad` |
| `tourists_extras` | **Language & Tours** | English/French/Spanish/German staff, airport pickup, excursions/surf/desert | `languagesSpoken`, `logistics.airportTransfer`, `amenities`, `description`, `tip` |

### Step 2 — Rapid Multi-Question Screens (3–5 Questions Per Screen)
- Dynamically compiles **only** the questions for the bubbles the user picked (capped cleanly at **3–5 questions per screen**, e.g. 1–3 screens total).
- **Every question includes:**
  - Crisp, tap-friendly option pills (single-select or multi-select where appropriate).
  - Optional **"Must-have"** toggle on key constraints (boosts weight + flags dealbreakers clearly).
  - **`Skip / Don't know`** button/pill on every question so users never get stuck.
- Top progress bar + *"Back"* / *"Next (3 left)"* / *"See My Match %"* footer.

### Step 3 — The "OMG" Result Dashboard
1. **Animated Match Gauge (`0–100%`) + Verdict Headline:**
   - Computed strictly over answered (non-skipped) questions.
   - Tiered badge: *Strong Match (85%+)*, *Good With Trade-offs (65–84%)*, *Mixed Fit (45–64%)*, *Mismatch (<45%)*.
2. **Dimension Score Strip:** Mini score bars for each bubble the user picked.
3. **"Green Lights" vs "Watch Out" Breakdown:**
   - Explicit evidence-backed bullets explaining *why* it scored high or lost points (e.g., *"Taxes not included: City tax of 28.60 MAD/person/night"* or *"Quiet beachfront zone · Safety trust 9.3/10"*).
4. **Unconfirmed / Ask Property Card (Pre-filled WhatsApp Concierge):**
   - Lists any high-priority user questions not explicitly confirmed in the data (e.g., heated pool, unmarried couple ID rules, halal/vegan special request, shuttle cost).
   - **1-tap "Verify on WhatsApp"** button (when `contactWhatsApp` exists) or **"Copy Questions to Ask Host"** button.
5. **"Better Matches for You in [City]" (Automatic City-Wide Ranking):**
   - Scores every listing in `getSleepListingsByCity(city)` against the exact same quiz answers.
   - Highlights up to **3 higher-scoring (or top-matching) alternatives** with:
     - Their `% Match` badge + why they beat or rival the current stay.
     - **Side-by-side mini comparison** (Current Stay vs #1 Better Match across the user's selected dimensions).
     - Direct **"View Stay"** link + Stay22 **"Check Rates"** link.
6. **Saved Profile Memory:**
   - Stored in Zustand (`stayFitStore.ts`) with `localStorage` persistence so browsing other stays in the same city immediately displays their personal `% Match` badge without retaking the quiz.

---

## Implementation Plan & Task Tracker

### Phase 1 — Question Bank, Domain Types & Fit Calculation Engine
- [x] **T1.1 — Define Stay Fit Types & Bubble Taxonomy** (`src/types/stayFit.ts`)
  - Create TypeScript interfaces for `StayFitBubbleId`, `StayFitBubble`, `StayFitQuestion`, `StayFitOption`, `StayFitAnswer`, `StayFitEvaluation`, `StayFitBullet`, `StayFitAlternative`, and `StayFitUnconfirmedItem`.
- [x] **T1.2 — Author Curated Question Bank Mapped to `user_questions.md`** (`src/data/stayFitQuestions.ts`)
  - Build the 10 visual priority bubbles (mapped to verified image assets in `src/assets/images/quizzes/...`) and ~32 high-signal questions distilled from all 16 sections of `user_questions.md`.
  - Include the **"Quick Full Check (Top 10 Essentials)"** preset question IDs, `allowMustHave` flags, and `defaultScreenSize` grouping (3–5 questions per screen).
- [x] **T1.3 — Build Read-Time Inference & Scoring Engine** (`src/engine/stayFitEngine.ts`)
  - Implement non-mutating evaluators per question using existing `SleepListing` + `adaptToStayListing()` fields + safe keyword inference (`amenities`, `vibeTags`, `roomFeatures`, `pros`, `cons`, `childPolicy`, `cancellationPolicy`, `reviewHighlights`).
  - Implement normalized dual-signal budget matcher (`lifestyle` + `pricePerNight` + `taxesIncluded`).
  - Implement city-wide alternative finder (`rankCityAlternativesForFit`) returning top 3 better/rival stays + side-by-side comparison matrix + pre-filled WhatsApp/clipboard verification prompt for unconfirmed items.
- [x] **T1.4 — Unit Tests for Fit Engine** (`src/engine/stayFitEngine.test.ts`)
  - Verify skipped questions don't skew score, `mustHave` dealbreakers penalize properly, missing fields produce `unconfirmed` items (never fake positives), and city alternatives rank higher-fitting properties first.

### Phase 2 — Persistent State & Multi-Language Copy (EN / FR / AR / ES / DE)
- [x] **T2.1 — Create Persistent Fit Profile Store** (`src/state/stayFitStore.ts`)
  - Zustand store with `persist` storing `selectedBubbles`, `answers` (including `skipped` and `mustHave`), `quickCheckMode`, and helper selectors (`hasCompletedProfile`, `clearProfile`).
- [x] **T2.2 — Add i18n Copy & Translations** (`src/data/stayFitI18n.ts`)
  - Provide complete UI labels, bubble titles/subtitles, questions, options, verdicts, and WhatsApp prompt templates in `en`, `fr`, `ar` (RTL-safe), `es`, and `de`.

### Phase 3 — High-Priority CTA & Full-Screen / Slide-Over Modal UI
- [x] **T3.1 — Build Priority Entry Banner / Button** (`src/components/finder/stay/StayFitTriggerCard.tsx`)
  - High-priority editorial card/CTA for `StayDetailView`: displays engaging prompt before completion, or live **`[XX]% Match for You`** + top green light / watch-out preview once the user has answered.
- [x] **T3.2 — Build Step 1: Circle-Image Priority Bubbles Selector** (`src/components/finder/stay/StayFitBubbleStep.tsx`)
  - Responsive grid of circle-image + text bubble choices, multi-select state, *"Quick Full Check"* preset button, and smooth selection feedback.
- [x] **T3.3 — Build Step 2: Fast 3–5 Questions Per Screen Flow** (`src/components/finder/stay/StayFitQuizStep.tsx`)
  - Renders 3–5 questions together per screen with progress indicator, tap pills, optional `Must-have` toggle, and explicit `Skip / Don't know` control on every question.
- [x] **T3.4 — Build Step 3: Match Verdict, Trade-Offs, WhatsApp Verify & Better Alternatives** (`src/components/finder/stay/StayFitResultStep.tsx`)
  - Animated percentage ring/gauge, dimension breakdown, Green Lights vs Watch Outs, Unconfirmed Items + 1-tap WhatsApp/Copy host verifier, and City Better Alternatives with side-by-side comparison + direct navigation / Stay22 booking link.
- [x] **T3.5 — Build Slide-Over / Full-Screen Modal Container** (`src/components/finder/stay/StayFitModal.tsx`)
  - Accessible full-screen / slide-over drawer (`Escape` to close, backdrop click, body scroll lock, RTL support, smooth step transitions, mobile & desktop responsive).

### Phase 4 — Integration & Verification
- [x] **T4.1 — Integrate into `StayDetailView.tsx`** (`src/components/finder/StayDetailView.tsx`)
  - Mount `StayFitTriggerCard` prominently right above/at the top of the stay detail body (plus quick-jump tab in `ListingSectionNavigator`) and connect `StayFitModal` with current `item`, `stay`, and city listings.
  - Ensure clicking a "Better Alternative" smoothly navigates to that stay's detail route (supporting localized routing via `useLangPath`).
- [x] **T4.2 — Optional Result Badge on Stay Cards (If Profile Exists)** (`src/components/finder/ResultPage.tsx` & `src/components/finder/CategoryListing.tsx`)
  - Surface a subtle `[XX]% Match for You` badge on sleep city cards when `stayFitStore` has an active profile.
- [x] **T4.3 — Automated & Visual Verification**
  - Run `npx tsx --test src/engine/stayFitEngine.test.ts` (5/5 passing), `compile_applet`, and `lint_applet` (`tsc --noEmit`).

---

## Live Progress Summary

| Phase | Tasks | Completed | Status |
|---|---|---|---|
| Phase 1 — Types, Questions & Engine | 4 | 4 / 4 | `Completed` |
| Phase 2 — State & i18n | 2 | 2 / 2 | `Completed` |
| Phase 3 — UI & Modal Flow | 5 | 5 / 5 | `Completed` |
| Phase 4 — Integration & QA | 3 | 3 / 3 | `Completed` |
| **Total** | **14** | **14 / 14** | **100%** |
