# Moroccan Mate — Stay Page UX, Trust & Stay22 Conversion Master Plan

**Goal:** Turn first-time Google Search visitors landing on any hotel, riad, resort, or hostel page (`/place/:city/sleep/:slug`) into confident, high-intent **Stay22** affiliate clicks—while keeping photos 100% free of external hotlinks until the **Google Places API** integration is ready.

---

## Executive Audit Summary (Based on Live Desktop & Mobile Walkthrough)

When a traveler searches Google for a Moroccan hotel (e.g. *Sofitel Agadir Thalassa Sea & Spa*, *Fairmont Taghazout Bay*, *La Mamounia*) and lands on Moroccan Mate today:

1. **Conversion is blocked by CTA cannibalization:** In the hero Action Card, a bright terracotta **"Direct Booking"** button (linking to the hotel's official website—unmonetized by Stay22) and a green **"Get Directions"** button sit *above* the dark navy Stay22-monetized **"Check Rates & Availability"** button.
2. **Pricing destroys immediate trust:** Nightly rates stored in EUR/USD (e.g. `245`, `425`, `850`) or decimal outliers (`1.5`, `2.5`) are rendered verbatim as **`MAD/night`** (`245 MAD/night` ≈ $24 USD for a 5-star Sofitel; `1.5 MAD/night` for desert hostels).
3. **490 of 491 sleep pages hide ratings & reviews:** Even though nearly every listing has `googleRating`, `tripadvisorRating`, `bookingRating`, and review counts in the data files, the hero rating card and review badge are completely hidden unless `reviewsData.sources` is populated.
4. **Rich decision-making data is sitting unused:** `description`, `pros`, `cons`, `tip`, `customStory`, `neighborhoodOverview`, `hiddenFeesNotice`, `trustScores`, `reviewHighlights`, and multi-item `roomTypes` exist in the data files but are never rendered on the page.
5. **No photos yet:** Only 1 of 491 stay listings has images. On `/finder/:city/sleep` cards, empty beige placeholders with *"See photos on Google Maps"* make the site look unfinished. (Intentional for now to avoid external hotlinks while Google Places API is planned for later.)

---

## Phase 1 — Fix Immediate Trust Breakers (Zero New APIs Needed)

### 1.1 Fix Currency & Nightly Rate Display
- **Problem:** `pricePerNight` values across the 491 sleep listings are mixed/unconverted (`245` displayed as `245 MAD/night`; `1.5` displayed as `1.5 MAD/night`).
- **Action:**
  - Audit and standardize `pricePerNight` currency across all `*.sleep.ts` files (or add a currency conversion/display helper so EUR values show both `~€245 / ~2,650 MAD per night`, or normalize every listing's `pricePerNight` to true MAD).
  - Add a sanity floor/check for broken values (`< 80 MAD` on hotels/riads or `< 40 MAD` on hostels) so a desert camp never displays `1.5 MAD/night`.
  - Update the FAQ price answer (`faqEngine.ts`) to match the corrected currency and display format.

### 1.2 Surface Star Ratings & Review Counts on ALL 491 Stay Pages
- **Problem:** 490/491 stay pages show zero ratings in the hero because `ListingHeroHeader` only reads `reviewsData.sources`.
- **Action:**
  - Build a lightweight fallback adapter in `stayAdapter.ts` that synthesizes a clean ratings summary from the listing's existing `googleRating`, `googleReviewCount`, `tripadvisorRating`, `tripadvisorReviewCount`, `bookingRating`, and `bookingReviewCount` fields whenever `reviewsData.sources` is not yet populated.
  - Result: Every hotel page immediately displays real multi-platform scores (e.g., `4.5 ★ · 10.7k reviews across Google, TripAdvisor & Booking`) right above the fold.

### 1.3 Fix Generic / Contradictory Copy on International Hotels vs. Riads
- **Problem:** Luxury resorts show riad boilerplate: *"Host available (on notice)"*, *"Cash preferred"*, *"Traditional spaces"*, and *"Standard Double Room · 1 × Double bed · Courtyard view · Sleeps 4 guests"*.
- **Action:**
  - Make **Policies** type-aware (`hotel` / `resort` → *"24-hour front desk"* instead of *"Host available (on notice)"*; only show *"Cash preferred"* when `credit_card` is not supported).
  - Fix **Room Details** fallback logic:
    - Do not show *"Sleeps 4 guests"* when beds = `1 × Double bed`. Derive max guests from the room's actual beds/type (2 guests for a Double/King room unless `family` room or extra beds exist).
    - Do not default beachfront resorts (`nearBeach: true` or `type === 'resort'`) to *"Courtyard view"*.
  - Fix **Wi-Fi Card**: Check `item.amenities` case-insensitively and `item.hasWifi` / `reviewHighlights.business` so properties like La Mamounia never display *"Wi-Fi not confirmed"*.
  - Rename *"Traditional spaces"* to *"Property highlights & spaces"* when `type` is `hotel` or `resort`.

---

## Phase 2 — Stay22 Conversion Architecture (Maximizing Affiliate Clicks)

Because you monetize stays with **Stay22 (`Let Me Allez` script, `lmaID: 6b06142f2308dc6c16d4850c`)**, every design choice in the booking flow must route high-intent clicks cleanly to Stay22-monetized OTA links—without confusing or leaking clicks to unmonetized buttons.

### 2.1 Fix the Action Hub CTA Hierarchy
- **Problem:** Currently, top-left is green **Get Directions**, top-right is bright terracotta **Direct Booking** (pointing to `officialWebsite`, which Stay22 does **not** monetize), and **Check Rates & Availability** (Stay22) is pushed underneath.
- **Action:**
  1. **Make Stay22 the #1 Hero CTA:** Place **"Check Live Rates & Availability"** (bright terracotta or warm gold-on-navy) at the very top full-width slot of the Action Card.
  2. **Remove the competing "Direct Booking" terracotta button:** Keep the property's official site strictly as a secondary **"Website"** link in the utility row below (unless the hotel explicitly has a custom direct-affiliate deal). That stops leaking your highest-intent clicks away from Stay22.
  3. **Demote "Get Directions":** A Google Search user researching a hotel from home wants prices and availability first, not driving directions. Move *Get Directions* to the secondary utility row alongside *Website*, *Call*, *WhatsApp*, and *Save*.
  4. **Add conversion micro-copy directly under the Stay22 CTA:**
     - Display dynamic reassurance pulled from real listing flags:
       `✓ Free cancellation available` · `✓ Breakfast included` · `Compare live prices on Booking.com`
     - Keep the concise affiliate disclosure cleanly styled below the utility actions.

### 2.2 Add an Interactive Check-in / Check-out & Guests Selector (Pre-Filled Stay22 Deep Links)
- **Problem:** Right now, clicking **"Check Rates & Availability"** on 490/491 hotels sends the user to a generic `booking.com/searchresults.html?ss=Hotel+City+Morocco` URL with **no dates and no guest count**. Users don't feel ready to click without entering dates, and generic search results have lower conversion.
- **Action:**
  - Add a compact, clean **Date & Guest Picker** inside the hero Action Card (defaulting to a sensible upcoming weekend or `"Select dates"` + `2 Adults · 1 Room`).
  - When the user picks Check-in, Check-out, and Guests:
    - Update the primary Stay22 CTA label dynamically: **`Check Live Rates (May 12 – May 15)`**.
    - Append `checkin=YYYY-MM-DD`, `checkout=YYYY-MM-DD`, `group_adults=N`, `no_rooms=1` to the Booking.com URL (Stay22's *Let Me Allez* preserves query parameters when rewriting outgoing `booking.com` links into tracked affiliate links).
  - **Bonus Stay22 Deep-Link Upgrade:** Over time (or via a batch script), populate direct `affiliateLinks.bookingCom` property URLs (e.g. `https://www.booking.com/hotel/ma/sofitel-agadir-thalassa-sea-spa.html`) instead of `/searchresults.html?ss=...` so users land straight on the exact hotel page with their dates pre-filled.

### 2.3 Add a Sticky Mobile & Scroll Booking Bar
- **Problem:** On mobile (`390px`), once a user scrolls down to read Amenities, Policies, and FAQs, there is **no booking button anywhere on screen**.
- **Action:**
  - Add a slim sticky bottom bar (appearing only after scrolling past the hero Action Card) showing:
    - Left: Hotel name + corrected nightly estimate (e.g., `From ~€245/night`)
    - Right: Terracotta **`Check Rates`** Stay22 CTA button.
  - Ensure the **Cookie Consent Banner** sits cleanly above or is compact enough not to cover the Action Card on first mobile paint.

### 2.4 Add Per-Room Stay22 "Check Rate" Buttons
- **Problem:** The *Room details* section only displays 1 generic room card with no price and no action button.
- **Action:**
  - Render all items in `listing.roomTypes` (364 of 491 listings already have `roomTypes`!).
  - Each room row displays: Room name, bed setup, size (`m²`), view, corrected indicative rate, and a compact **`Check rate →`** button linked to Stay22 (passing the user's selected dates).

### 2.5 Optional Stay22 Secondary Placements (High Intent, Non-Intrusive)
- **At the end of the Reviews / FAQ section:** Add a clean horizontal banner card (*"Ready to book [Hotel Name]? Check live availability & free cancellation options"*) with the Stay22 CTA—catching users who scrolled all the way down to validate trust before booking.
- **Optional Stay22 Map / Roam fallback:** If a user clicks "Compare nearby stays" or if a hotel is sold out on their dates, link to a Stay22 Allez/Roam map centered on the hotel's exact `{ lat, lng }` coordinates so you still capture the booking if they pick a neighboring riad/hotel.

---

## Phase 3 — Render Decision-Making Content You Already Have in Your Data

Almost everything a Google Search user needs to decide *yes, I want this hotel* already exists in `src/listings/sleep/*.ts`, untouched by the UI. Adding these sections requires **zero external APIs**:

1. **"About This Stay" Editorial Overview (`description` + `customStory`):**
   - Place a crisp 2–3 sentence summary right below the hero or at the top of the body so the user understands what makes the place special.
2. **Honest Pros & Cons Box (`pros` + `cons`) + City Tax Notice (`hiddenFeesNotice`):**
   - Travelers trust pages that show *both* strengths and trade-offs (e.g., *"Private beach access"* vs. *"Can feel large and resort-like"* + *"City tax: 28.60 MAD/person/night"*). High trust directly boosts Stay22 click-through rates.
3. **Trust Score Bars (`trustScores`):**
   - Render the 6-metric score grid already in your data (*Cleanliness, Location, Staff, Comfort, Safety, Value*) as clean visual bars next to the rating summary.
4. **"Best For" Traveler Insights (`reviewHighlights`):**
   - Show tabbed or pill-based takeaways for *Couples, Solo, Families, Business, Digital Nomads* so visitors immediately recognize themselves.
5. **Insider Tip Callout (`tip`) & Neighborhood Context (`neighborhoodOverview`):**
   - Display your curated local tip (e.g. spa pass, best room wing, quiet hours) in a warm editorial callout—this is Moroccan Mate's unique value over generic OTAs.

---

## Phase 4 — Photo Strategy Without External Hotlinks (Google Places API Later)

Because you strictly want **no external hotlinks** and plan to integrate the **Google Places API** later, split this into **Now (Zero-API Polish)** and **Later (Google Places API Pipeline)**:

### 4.1 Right Now (Before Google Places API Is Wired)
- **Fix the "Missing Image" look on `/finder/:city/sleep` cards and Stay hero:**
  - Remove or redesign the empty beige box that says *"See photos on Google Maps"*—that wording tells the user *"leave my website and go back to Google"*.
  - Instead, render an intentional **Architectural & Vibe Snapshot Card** (using your existing local Moroccan city/property-type illustrations or clean SVG architectural motifs + Trust Score pill + Top 3 highlights + Price/Rating badge), so the page looks 100% deliberate and complete even without photos.
  - Keep a clean **"View Official Gallery / Photos"** button only inside the secondary utility area or on the Stay22 preview, rather than front-and-center on every search card.
  - Design the Stay hero with a **reserved media/snapshot slot** so dropping in the Google Places photo gallery later requires zero layout refactoring.

### 4.2 Later (Google Places API Photo Integration — Safe, Cached & Low-Cost)
- **Important Google Places API Rules & Cost Protection:**
  - **Never expose your Google Maps/Places API key in client-side code**, and **never call the Google Places Photo endpoint dynamically on every page load** (at scale, 491 pages × thousands of visitors = huge API bills).
  - **Never store raw external hotlink URLs** directly in client bundles (Places Photo references expire and shouldn't be hotlinked directly from client-side keys).
- **Recommended Architecture (`googlePlaceId` → Server Proxy + Cache):**
  1. **Populate `googlePlaceId`:** Fill in the `// googlePlaceId: "PLACE_ID_HERE"` field already prepared in your `*.sleep.ts` files (via a one-time Places Text Search script).
  2. **Server-Side Fetch & Cache (`/api/place-photos` or Pre-Build Sync):**
     - Use the **Google Places API (New)** (`GET https://places.googleapis.com/v1/places/{placeId}?fields=photos,rating,userRatingCount` with `X-Goog-Api-Key` kept strictly in server env vars).
     - Fetch `4–6` photo names per property, download/optimize them to WebP/JPEG into your own static storage/CDN (or cache via server proxy with long TTL + periodic refresh to stay within Google's caching/attribution guidelines), and display the required **Google Places photographer attribution** subtly in the gallery corner.
  3. **UI Gallery Upgrade:**
     - Display a **1 large hero photo + 4-thumbnail bento mosaic** above the fold (with lightbox zoom & swipe on mobile).
     - Show the primary thumbnail on `/finder/:city/sleep` search cards.

---

## Phase 5 — Visual & UX Polish Bugs Found During Audit

1. **Fix Radar Map (`WalkingDistanceMap.tsx`) Label Collisions & Category Naming:**
   - Stagger radial angles/distances or shorten/stack pill labels dynamically so *"Agadir Bay &..."* and *"Agadir Oufla..."* never overlap on desktop or mobile.
   - Map `beach`, `airport`, `city`, `mosque`, and `marina` icons cleanly so *"What's nearby"* doesn't label beaches and airports as **`Other`**.
   - Ensure the travel time on the map pill and the list on the right use the exact same calculation (fixing La Mamounia's `11m walk` vs `15 min walk` discrepancy).
2. **Tame Gamification Noise on Direct Google Search Landings:**
   - Delay or suppress the *"MARRAKECH STAMP UNLOCKED"* toast on a user's very first landing page from external search (or only show it subtly after they click to explore a 2nd place), so first-time hotel shoppers stay focused on evaluating and booking the hotel.
3. **Mobile Cookie Banner Clearance:**
   - Make the initial consent banner more compact on `<640px` screens or add bottom padding so it doesn't obscure the Stay22 disclosure/utility row.

---

## Recommended Execution Order (Priority Roadmap)

| Priority | Task | Impact on Stay22 Clicks & User Satisfaction | Effort |
|---|---|---|---|
| **P0** | Fix `MAD/night` currency bug + sanity-check prices | Restores immediate credibility | Low |
| **P0** | Reorder Action Card CTAs: Stay22 **Check Live Rates** #1, remove competing **Direct Booking** terracotta CTA | Direct lift in Stay22 affiliate clicks | Low |
| **P0** | Surface existing `googleRating` / `tripadvisorRating` / `bookingRating` on all 491 stays | Adds instant social proof above the fold | Low |
| **P1** | Add interactive **Check-in / Check-out & Guests** picker feeding dates into Stay22 Booking.com links | Major conversion lift (pre-filled dates) | Medium |
| **P1** | Render unused listing data (*About, Pros/Cons, Trust Scores, Insider Tip, City Tax, Multi-Room list with per-room Check Rate CTAs*) | Answers all booking questions on-page | Medium |
| **P1** | Add sticky bottom booking bar on mobile + type-aware Policies/Room fallbacks | Captures mobile scrollers; removes riad boilerplate on resorts | Low–Medium |
| **P2** | Replace *"See photos on Google Maps"* placeholder cards with intentional Visual Snapshot cards (interim pre-API polish) | Stops sending users back to Google | Low–Medium |
| **P2** | Fix Walking Distance radar map label overlaps, `Other` category labels, and time mismatches | Cleaner visual polish | Low |
| **P3** | Populate `googlePlaceId` + build cached server-side **Google Places API** photo gallery pipeline | Solves the #1 missing user expectation (real photos) without hotlinks | High |
