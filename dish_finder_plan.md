# Moroccan Mate — Dish Finder ("Craving + City") Master Plan

> **Status:** Approved Planning Blueprint (Implementation not started yet — use this file as the single guide when building Phase 1, Phase 2, and Phase 3).
> **Rollout Cities (Phase 1):** **Agadir**, **Marrakech**, **Casablanca**
> **Design Vibe:** Glovo-inspired ultra-scannable clarity — oversized cards, big buttons, bold food icons, crystal-clear MAD price badges, zero clutter ("simple enough for anyone to scan in 2 seconds").

---

## 1. Product Vision & User Entry Flows

Most travel sites only search by *restaurant cuisine* (`Moroccan`, `Italian`, `Seafood`). Dish Finder lets travelers and locals search **by exact craving + city** (e.g., *Burrata in Agadir*, *Tanjia in Marrakech*, *Oysters in Casablanca*) and immediately compare **exact dish lines, verified MAD prices, neighborhoods, and timing rules** side by side.

### Entry Point A — Homepage ("Food & Dining" Split Search Upgrade)
* **File Targets:** `src/pages/HomePage.tsx`, `src/components/home/HomeSearchBar.tsx`
* **Current Behavior:** Clicking **Food & Dining** (`categoryId === 'food'`) either navigates to `/finder/:city/food` (if city is set) or pulses `cityBarRef` waiting for a city.
* **New Upgraded Behavior:**
  1. When the user clicks the **Food & Dining** card (or selects `Food & Dining` as the active focus), the search bar smoothly expands from `max-w-[680px]` into a **Split Food Search Bar** (desktop `sm:`/`md:`):
     * **Left Zone (~60% — Warm Cream `#FFFDF9`):** Normal **Places & Cities Search** (`Search city, restaurant, or neighborhood...`) plus quick City pill selector (`Agadir`, `Marrakech`, `Casablanca`, or `All Cities`).
     * **Right Zone (~40% — Warm Saffron/Terracotta Accent `#C85A32` / `#B77431`):** Dedicated **Dish Craving Finder** (`Craving a dish? e.g. Burrata, Tanjia...`) with a big friendly **"Find Dish"** button and food icon.
  2. **Mobile (`< 640px`) Layout:** Never squeeze 60/40 side-by-side inside a narrow mobile bar. Stack vertically with generous touch targets:
     * Top: Places & City search (`min-h-[52px]`).
     * Bottom: Full-width colored **"Search by Dish + Price"** zone (`min-h-[52px]`).
  3. **Craving Chips Strip Directly Underneath:** Whenever **Food & Dining** is active, show 1-tap giant emoji/icon craving chips tied to the selected city (e.g., Agadir: `🧀 Burrata`, `🐟 Grilled Sardines`, `🦐 Prawns`, `🍯 Amlou Breakfast`, `🍲 Tajine`, `🐟 Sea Bass`). Clicking any chip jumps straight to Dish Finder results for that dish + city!
  4. **Smart UX Polish (Improvement over raw 60/40):**
     * Clicking **Food & Dining** can pre-highlight the Dish Zone subtly for 1 second so users immediately notice the new superpower without blocking them from picking a city/restaurant on the left.

### Entry Point B — Result Page (`ResultPage.tsx` & `ResultsSidebar.tsx`)
* **File Targets:** `src/components/finder/ResultPage.tsx`, `src/components/finder/ResultsSidebar.tsx`
* **New Behavior when `activeCategory === 'food'`:**
  * Just like `shopping` already renders a dedicated Shop Focus bar, `food` gets:
    1. **Top Dish Craving Strip** above the grid in `ResultPage.tsx`: search input (`Find a dish like Tanjia, Burrata, Oysters...`) + clickable city craving chips + toggle between **Places View** and **Dish Price Cards View**.
    2. **Sidebar Dish Filters** inside `ResultsSidebar.tsx`:
       * **Dish Keyword Filter** (with typo/alias matching)
       * **Max Price Slider / Quick Pills** (`Under 60 MAD`, `Under 120 MAD`, `Under 200 MAD`, `All Prices`)
       * **Distance / Neighborhood** (reusing existing geolocation distance sorting + neighborhood pills)
       * **Dietary & Venue Policy** (`Halal`, `Vegetarian`, `Vegan`, `Gluten-Free`, `Alcohol-Free Venue`)
       * **Meal Role & Morocco Timing** (`Breakfast / Morning`, `Lunch & Dinner`, `Street Food`, `Fridays Only`, `Open Now`)

### Entry Point C — Dedicated Dish Finder Page (`/dishes` & `/dishes/:city/:dishSlug?`)
* **File Targets:** `src/App.tsx`, new `src/pages/DishFinderPage.tsx`
* Supports all 5 localized route prefixes (`/`, `/fr`, `/es`, `/de`, `/ar`) via `NON_DEFAULT_LANGS`.
* Clean full-screen Glovo-style craving discovery experience for direct links, craving chips, and (in Phase 3) indexed dish SEO hubs.

---

## 2. Visual & UX Design Spec ("Glovo-Style High-Clarity")

Avoid dark themes, tiny muted text, or crowded AI-dashboard widgets. Follow **Moroccan Mate's warm editorial daylight palette** paired with **extra-large, kid-friendly scannability**:

* **Palette (Consistent with `HomePage.tsx`):**
  * Page Canvas: `#FFFDF9` / `#F8F4EC`
  * Card Surface: `#FFFFFF` on `#F5EFE6` borders (`border-[#E4DCD0]`)
  * Primary Action / Selected Dish Pill: Warm Terracotta `#C85A32` (hover `#B34B26`) with crisp white text
  * Accent / Verified / Best Value Badge: Moroccan Olive `#5E6D3B` or Warm Gold `#D97706`
  * Dark Ink: `#1F2421` (high contrast >= 7:1 on light surfaces)
* **Sizing & Rhythm Rules:**
  * Minimum button/chip height: **`min-h-[48px]`**, `rounded-2xl` or `rounded-full` for 1-tap craving chips, `rounded-3xl` for venue-dish cards.
  * **No dense wall of text** on result cards—limit each card to **4 instant-scan zones**:
    1. **Header:** Venue Photo Thumbnail (clean rounded square) + **Restaurant Name** + **Neighborhood** + **Distance** (if geolocation active) + **Verified Star Rating**.
    2. **Hero Dish Line + Giant Price Badge:**
       * Exact menu dish name in bold `text-lg md:text-xl` (e.g., *"Burrata di Bufala with heirloom tomatoes & pesto"*).
       * Oversized high-contrast right-side **MAD Price Pill** (`125 MAD` or `~140 MAD/kg`) so eyes lock onto price in < 0.5 seconds.
    3. **3–4 Scannable Attribute Chips (Max):**
       * Dish Role (`Starter`, `Main`, `Dessert`, `Breakfast`, `Street Food`)
       * Dietary/Alcohol (`Vegetarian`, `Halal`, `Alcohol-Free` / `Licensed`)
       * Morocco Timing Warning if special (`Fridays Only`, `Morning Only`, `Market / By Weight`)
    4. **Clear Primary Action Row:**
       * If linked to a Moroccan Mate listing (`linkedSlug` present): Big olive/terracotta button **`See Full Menu & Place →`** (`/place/:city/food/:slug`).
       * If unlinked standalone entry (Phase 1 fast-gathered data): **`Google Maps Directions ↗`** + subtle **`Menu Preview`** badge (`Full guide coming soon`).
* **Top Price Benchmark Banner (Signature Feature):**
  > *"Burrata in Agadir: **85 MAD** (lowest) to **160 MAD** (fine dining) — average **118 MAD** across 6 verified menus."*
  * Auto-calculated directly from matching verified entries (never hard-coded).
  * Shows `Lowest`, `Average`, `Highest` MAD in 3 oversized mini-tiles on mobile/desktop.
* **Sort Controls (Big Segmented Pills):**
  * `Best Match` | `Lowest Price` | `Highest Rated` | `Closest to Me`
  * Automatically deprioritizes or excludes closed / unverified venues when `Open Now` is active.
* **Smart Fallback on 0–2 Results (No Dead Ends):**
  * Show friendly empty/low-match card: *"Only 1 verified spot serves [Dish] in [City] right now"* → immediately show **Similar Dishes in [Same City]** + **Nearby Cities Serving [Dish]** (plus silent zero-result search logging for editorial expansion).

---

## 3. Separated Dish-Price Data Architecture (`src/data/dishes/`)

To gather data rapidly without waiting to build full 30-item menus for every restaurant in Morocco, Dish Finder uses a **decoupled dish-spot registry** first, with optional 1-field linking to `src/listings/eat/*.eat.ts` listings whenever they exist.

### Proposed Folder Structure
```text
src/data/dishes/
├── types.ts                # DishSpot, CanonicalDishDef, PriceUnit, TimingTag schemas
├── dishDictionary.ts       # Multilingual alias + typo dictionary + starter craving chips per city
├── agadir.dishes.ts        # Phase 1 curated + menu-extracted dish spots for Agadir
├── marrakech.dishes.ts     # Phase 1 curated + menu-extracted dish spots for Marrakech
├── casablanca.dishes.ts    # Phase 1 curated + menu-extracted dish spots for Casablanca
└── dishSearchEngine.ts     # Alias matching, price benchmark math, filters, & optional linking resolver
```

### TypeScript Schema (`types.ts`)
```ts
export type Phase1DishCityId = 'agadir' | 'marrakech' | 'casablanca'; // expandable to 'fes' | 'tangier' etc.

export type DishRole = 'starter' | 'main' | 'dessert' | 'breakfast' | 'street-food';

export type DishDietaryTag = 'halal' | 'vegetarian' | 'vegan' | 'gluten-free';

export type VenueAlcoholPolicy = 'dry' | 'licensed' | 'unknown';

export type DishTimingTag =
  | 'always'
  | 'fridays-only'
  | 'morning-only'
  | 'ramadan-seasonal'
  | 'market-weight';

export type DishPriceSpec =
  | { kind: 'fixed'; mad: number }
  | { kind: 'range'; minMad: number; maxMad: number }
  | { kind: 'per-kg'; madPerKg: number; grillFeeMad?: number };

export interface DishSpot {
  id: string;                      // e.g. 'agadir-burrata-pure-passion'
  dishSlug: string;                // canonical slug, e.g. 'burrata'
  cityId: Phase1DishCityId | string;
  venueName: string;
  neighborhood: string;            // e.g. 'Marina', 'Founty', 'Gueliz', 'Maarif'
  exactMenuLine: string;           // Exact dish name as served
  exactMenuLineFr?: string;        // Optional localized dish lines
  exactMenuLineAr?: string;
  price: DishPriceSpec;
  role: DishRole;
  dietaryTags: DishDietaryTag[];
  alcoholPolicy: VenueAlcoholPolicy;
  timingTag: DishTimingTag;
  deliveryAvailable?: boolean;     // e.g. Glovo badge
  openHoursLabel?: string;         // e.g. '12:00 – 23:30'
  lat?: number;                    // Enables "Closest to Me" distance sort even before full listing exists
  lng?: number;
  googleRating?: number;           // Real Google rating only (never fabricated)
  mapsUrl?: string;                // Fallback Google Maps link for unlinked venues
  photoUrl?: string;               // Optional venue/dish thumbnail
  // Gradual Future Linking to Moroccan Mate Listings & Full Menus:
  linkedPlaceId?: string;          // Matches listing.id in src/listings/eat/*.eat.ts
  linkedSlug?: string;             // Enables direct button -> /place/:city/food/:slug
  hasFullMenuPage?: boolean;       // Enables direct button -> /place/:city/food/:slug/menu
  isVerified: boolean;
  lastChecked: string;             // YYYY-MM-DD verification date
}
```

### Connecting Separated Data to Existing Listings & Menus
1. **Immediate Phase 1 Speed:** We can add a new restaurant dish price in **10 seconds** (1 object in `agadir.dishes.ts`, `marrakech.dishes.ts`, or `casablanca.dishes.ts`) without creating a full venue file, SEO JSON, or 15 photos first.
2. **Pre-Seeding From What We Already Own:** Our codebase already has strong structured menu coverage in the 3 Phase 1 cities:
   * **Agadir:** `60` eat venues, `30` with full menu sections, **`473` priced menu items**
   * **Casablanca:** `21` eat venues, `17` with full menu sections, **`237` priced menu items**
   * **Marrakech:** `35` eat venues, `15` with full menu sections, **`189` priced menu items**
   * *Strategy:* Build a lightweight script/extractor to export candidate dish rows from those **899 existing priced items** directly into `agadir.dishes.ts`, `casablanca.dishes.ts`, and `marrakech.dishes.ts` with `linkedPlaceId` + `linkedSlug` already filled in—then top up missing popular cravings with new separated entries!
3. **Runtime Resolution:** When `linkedSlug` is set, `dishSearchEngine.ts` automatically enriches the card with the live listing's verified rating, coordinates, photo, and `/place/:city/food/:slug` URL from `src/listings/eat/`. When `linkedSlug` is omitted, the card renders cleanly from the separated `DishSpot` entry alone.
4. **Two-Way Linking Flywheel:** On `/place/:city/food/:slug`, major menu dishes can also link back to `/dishes/:city/:dishSlug` once Phase 2/3 pages launch.

### Multilingual Typo / Alias Dictionary (`dishDictionary.ts`)
Never rely on naive substring matching across random descriptions (which wrongly matches `"butter"` → `"butternut soup"` or `"chicken"` → `"chicken stock"`). Match strictly against canonical `dishSlug` + structured `exactMenuLine` aliases:
* `tagine` ↔ `tajine` ↔ `طاجين`
* `pastilla` ↔ `bastilla` ↔ `b'stilla` ↔ `بسطيلة`
* `tanjia` ↔ `tangia` ↔ `طنجية`
* `couscous` ↔ `kouskous` ↔ `كسكس`
* `prawns` ↔ `shrimp` ↔ `gambas` ↔ `crevettes` ↔ `قمرون`
* `sea-bass` ↔ `loup bar` ↔ `bar` ↔ `درعي`
* `burrata` ↔ `buratta` ↔ `بوراتا`
* `san-sebastian` ↔ `burnt basque cheesecake` ↔ `tarta de queso`
* `amlou` ↔ `أملو`
* `oysters` ↔ `huîtres` ↔ `محار`
* `rfissa` ↔ `رفيسة`
* `harira` ↔ `حريرة`

---

## 4. Phase 1 Starter Cities & Cravings Matrix

Launch tightly with **Agadir, Marrakech, and Casablanca** so every chip has rich, accurate MAD prices from day one:

| City | Priority Craving Chips (Phase 1) | Already Available Menu Items to Leverage | Key Local Nuances to Tag |
|---|---|---|---|
| **Agadir** | `Burrata`, `Grilled Sardines`, `Sea Bass`, `Prawns`, `Amlou Breakfast`, `Tajine`, `Sushi` | **473** priced items across **30** menus | Port de Pêche / market fish **`~MAD/kg`** + grill fee (`market-weight`), Marina vs. Talborjt vs. Founty price spread |
| **Marrakech** | `Tanjia`, `Pastilla`, `Vegan Tagine`, `Harira`, `Brunch Eggs`, `Tiramisu` | **189** priced items across **15** menus | Medina vs. Gueliz pricing, `Alcohol-Free` vs. licensed rooftop venues, `Morning Only` breakfast spots |
| **Casablanca** | `Oysters`, `Rfissa`, `Couscous`, `Koshary`, `San Sebastian Cheesecake`, `Foie Gras`, `Ramen` | **237** priced items across **17** menus | **`Fridays Only`** couscous/rfissa spots, Maarif/Ain Diab/Gauthier neighborhoods, pastry & specialty items |

*(Expansion in Phase 2+: **Fes** (`Camel Burger`, `Pastilla`, `Seffa`, `Bissara`, `Zaalouk`) and **Tangier** (`Paella`, `Grilled Fish`, `Tapas`, `Caliente`, `Bocadillo`) follow the exact same template.)*

---

## 5. Step-by-Step Build Roadmap (Files & Components Map)

When ready to implement, build in this clean order:

### Step 1 — Data Layer & Search Engine (`src/data/dishes/`)
* Create `types.ts`, `dishDictionary.ts`, `agadir.dishes.ts`, `marrakech.dishes.ts`, `casablanca.dishes.ts`, `dishSearchEngine.ts`.
* Run a one-time helper script to seed verified dish rows from `src/listings/eat/{agadir,marrakech,casablanca}.eat.ts` menus, verify MAD units (`src/utils/eatPrice.ts` check—no `MAD/night` or 10× price bugs), and add initial standalone dishes for gaps.

### Step 2 — Homepage Split Search Bar (`HomePage.tsx` & `HomeSearchBar.tsx`)
* Add a clean Food Mode state triggered when clicking **Food & Dining** (`selectedCategory === 'food'`):
  * Desktop: 60% Place/City search + 40% warm terracotta Dish Craving Finder + 1-tap City Craving Chips row below.
  * Mobile: Stacked 2-row high-contrast bar (`Places` top / `Find a Dish` bottom).
* Preserve existing behavior for Sleep, Things To Do, and Shopping untouched.

### Step 3 — Dedicated Dish Finder & Result Page Filters (`DishFinderPage.tsx`, `ResultPage.tsx`, `ResultsSidebar.tsx`, `App.tsx`)
* Create `src/pages/DishFinderPage.tsx` with:
  * Top sticky Search + City Picker + Craving Chips bar
  * Auto-calculated **Price Benchmark Banner** (`Lowest / Average / Fine Dining MAD`)
  * 3–4 big pill filters (`Price`, `Neighborhood / Closest`, `Dietary & Dry/Licensed`, `Timing / Role`)
  * Glovo-style **Dish Comparison Cards** + Smart Fallback for 0–2 results
* Add Dish Craving Bar + Sidebar Dish Filters inside `ResultPage.tsx` & `ResultsSidebar.tsx` when `activeCategory === 'food'`.
* Register `/dishes` and `/dishes/:city/:dishSlug?` across all 5 languages in `src/App.tsx`.

### Step 4 — Translations (`src/i18n/`) & Verification
* Add all Dish Finder labels, craving chip titles, price benchmark templates, timing tags (`Fridays Only`, `Morning Only`, `Market / By Weight`), and dietary chips across `en`, `fr`, `es`, `de`, and `ar` (`npm run check:i18n` clean).
* Verify `npm run check` (`tsc --noEmit`, `check:i18n`, `npm test`, `vite build`) passes with zero regressions.

---

## 6. SEO, Quality & Safety Rules (`AGENTS.md` Guardrails)

1. **Zero Index Bloat (Phase 1 Strict Rule):**
   * Dynamic search queries (`/dishes?city=agadir&dish=burrata`, `/finder/agadir/food?dish=...`) MUST emit `<meta name="robots" content="noindex, follow">` in `SEO.tsx`.
   * Never auto-index 0–2 result combinations.
2. **Protect Existing 5,420 Indexed URLs:**
   * Do **not** alter or drop any existing `/finder/...`, `/place/...`, `/things/...`, or `/blog/...` URLs from `scripts/page-data.ts` or `public/sitemap.xml`.
3. **Phase 2/3 Curated SEO Promotion Threshold:**
   * Only promote a static dish hub (e.g., `/dishes/agadir/burrata`) into `scripts/page-data.ts` and `public/sitemap.xml` when it has:
     * **`>= 4` verified entries with real MAD prices**
     * A unique local intro + auto-calculated price benchmark + data-derived FAQ section (mounted with `forceMount` per `AGENTS.md`!)
     * Full `en/fr/es/de/ar` localized metadata & reciprocal `hreflang`.
4. **Accurate Units & Real Ratings Only:**
   * Use `MAD` or `~MAD/kg` (for Port de Pêche / market fish). Never show `MAD/night` on food cards.
   * Only display ratings / `AggregateRating` schema when backed by verified venue review data.
5. **Growth & Trust Flywheel (Phase 3):**
   * **Zero-Result Search Logging:** Track 0–1 result queries (`"matcha Agadir"`, `"ramen Marrakech"`) to guide which missing dishes/menus to verify next.
   * **1-Click Community Price Check:** Add a small `"Report wrong price / dish removed"` button on cards to keep menu prices fresher than Google Maps or TripAdvisor.
