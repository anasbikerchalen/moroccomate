# Site-Wide SEO Audit: `moroccanmate.com`

**Audit Date:** December 28, 2026  
**Scope:** Whole website across **31 Moroccan hubs**, English + localized (`/fr/`, `/es/`, `/de/`, `/ar/`), Restaurants, Hotels/Riads, Attractions, Shopping, Blog (**51 guides**), and Legal/Core pages.

---

## Executive Snapshot

`moroccanmate.com` has a genuinely impressive foundation—31 city hubs, 51 travel blog guides, practical Morocco-specific filters (halal, alcohol policy, Ramadan service, local scams/touts), and strong UX concepts like the *Traveler Passport*, *Personal Fit Check*, and *MAD menu guides*.

**However, programmatic scaling introduced systemic bugs across the entire site that are actively destroying Google trust, click-through rates, and rankings.** These aren't minor tweaks—several are math, mapping, and template errors visible directly in Google's search index across Agadir, Taghazout, Essaouira, Marrakech, Ouzoud, Meknès, Ourika, and Saïdia.

---

## 🚨 The 5 Top Critical Fixes to Do RIGHT NOW

### 1. Fix the Site-Wide Price, Currency & Rating Corruption *(P0 — Emergency)*
Your pricing and rating conversion logic is visibly broken in **five different ways** across the live index. This destroys user trust instantly and makes Google treat your data as unreliable/auto-generated.

| Bug Type | Exact Evidence Observed in Live Google Index | Apparent Root Cause |
| :--- | :--- | :--- |
| **Hotels inflated `×10.8` (MAD treated as EUR!)** | • *Fairmont Taghazout Bay*: **`~36,720 MAD (~€3,400)/night`** *(3,400 × 10.8)*<br>• *Pickalbatros White Beach*: **`~33,480 MAD (~€3,100)/night`** *(3,100 × 10.8)*<br>• *Hyatt Regency Taghazout*: **`~30,240 MAD (~€2,800)/night`** *(2,800 × 10.8)*<br>• *Hilton Taghazout Bay*: **`~28,080 MAD (~€2,600)/night`** *(2,600 × 10.8)*<br>• *Radisson Blu Surf Village*: **`~17,820 MAD (~€1,650)`** *(1,650 × 10.8)* & **`~25,920 MAD`**<br>• *World of Waves Boutique*: **`~13,500 MAD (~€1,250)`** *(1,250 × 10.8)* & **`~17,820 MAD`**<br>• *Hostel The Endless House*: **`~3,890 MAD (~€360)/night`** *(360 × 10.8)* | Pipeline treats already-MAD nightly values as EUR and multiplies by `10.8`. |
| **EUR printed as MAD (10× too cheap)** | • *Agadir Beach Club* (AR listing): **`115 MAD/night`** vs Spanish page **`1,240 MAD/noche`** *(115 × 10.8 = 1,242)* | Missing currency conversion on listing header template. |
| **Restaurant cross-links `÷10` / truncated** | • Recommendation cards show *Amsterdam Luxury*: **`~38 MAD`** *(vs `~340`)*, *Pure Passion*: **`~32 MAD`** *(vs `~360`)*, *Les Blancs*: **`~22 MAD`** *(vs `~310`)* | Separate card component parsing/dividing prices incorrectly. |
| **Hotel unit leaked onto restaurants** | • Spanish restaurant hubs (*rooftops*, *halal fine dining*) print **`Desde 340 MAD/noche`**, **`Desde 360 MAD/noche`**, **`Desde 110 MAD/noche`** (*"per night"*) | Shared category card template hardcoded `/noche` instead of `/persona`. |
| **Star ratings exceeding 5.0** | • Taghazout `"More Where to Sleep"` cards show *Pickalbatros* **`☆ 6.4`**, *Fairmont* **`☆ 6.3`**, *Hyatt / Hilton / Radisson* **`☆ 6.1`**, *Riu Tikida* **`☆ 6`** *(vs `4.5–4.8` elsewhere)* | Broken rating scale/math on that recommendation component. |

**Fix NOW:**
- Stop rendering converted values blindly — enforce a **single source of truth (`price_mad` integer)** + sanity validation checks in your build script (e.g., flag any hostel `> 1,500 MAD`, any restaurant meal `< 25` or `> 1,500`, any rating `> 5.0`).
- Fix the Spanish card label (`MAD/persona` for food, `MAD/noche` for stays).
- Unify rating sources across all card components (and fix `4.8` vs `4.5/5` mismatches).

---

### 2. Purge or `noindex` Unverified, Wrong-City & Fake-Fallback Pages *(P0 — Google Quality / Helpful Content Risk)*
On a brand-new domain (launched late 2026), indexing broken placeholder pages and factually wrong geo-data drags down **domain-wide quality signals** in Google's eyes.

**Site-wide evidence observed:**
- **Wrong-city & non-restaurant entities injected into live "Best of" hubs:**
  - *O'Bleu (Unverified)* — literally says `"located in Essaouira rather than Agadir Marina"`, `~0 MAD`, `00:00 – 00:00`, *"Open 24 Hours"* — yet appears on Agadir’s **Best Steakhouses**, **Best Seafood**, and **Best Rooftops** pages.
  - *Kounouz (Unverified)* — literally says `"an artisan and textile boutique, not a restaurant"` — yet indexed as an Agadir dining page.
  - *Kasbah Bab Ourika* (Ourika Valley) — indexed under **Ouzoud** claiming it’s a **`15 min` walk to Ouzoud Waterfalls** (it's ~3+ hours away).
- **Broken GPS / landmark distances across cities:**
  - *Madada Mogador* (inside Essaouira Medina) shows **`Essaouira Airport: 3 min`**, **`Essaouira Beach: 174 min`**, **`Essaouira Medina: 190 min`** (swapped coordinates).
  - *Salut Maroc!* (Essaouira) shows **`Essaouira Airport: 194 min`**.
- **Contradictory `"Verified Menu"` with 0 dishes everywhere:**
  - At least a dozen indexed restaurant pages (*Mezzo Mezzo*, *Paper Moon Taghazout*, *Le Z*, *Le Flore*, *Cote' Court*, *La Siciliana*, *Ma Poêle Smoke House*, *Dar Zitoune*, *Le Mauresque*, *Le Sensya*, *Restaurant Rafiq*, *Snack Founty*, *World of Waves*) display **`Verified Menu & Prices`** directly above **`All 0 dishes listed inline`** AND **`Digital Menu Pending Verification`**.
- **Copy-pasted generic riad fallback on 5-star resorts nationwide:**
  - *Hilton Taghazout Bay*, *Hyatt Regency Taghazout*, *The Yogi Surfer*, *Salut Maroc!*, *Tazart Lodge*, *Kasbah Bab Ourika*, *Madada Mogador*, *Radisson Blu Saïdia*, and *Riad Ryad Bahia* all print identical boilerplate: **`Wi-Fi not confirmed`**, **`Standard Double Room · Courtyard view`**, **`Traditional Moroccan breakfast · 08:00 – 10:30`**, **`Cash preferred`**, and **`Host available (on notice)`**.

FIND BETTER SOLUTION THAT THIS :**Fix NOW:**
- Immediately **remove or `noindex`** all `(Unverified)` pages, wrong-city entries, and `0 dishes` empty menu sections from the sitemap and internal category hubs.
- Change `"Verified Menu & Prices"` → hide the menu block completely (or label `"Menu Coming Soon"`) whenever `dishes.length === 0`.
- Remove fallback dummy text (`"Wi-Fi not confirmed"`, `"Standard Double Room"`, `"Cash preferred"`) on properties without verified room data — **never publish invented defaults on 5-star hotels**.
- Run an automated coordinate audit verifying every property's `city` and distance to its nearest landmark/airport (`> 60 min` walk or `< 5 min` airport mismatch = flag).

---

### 3. Fix Broken Multilingual SEO & Duplicate URL Cannibalization *(P0/P1)*
Publishing 5 languages (`EN`, `FR`, `ES`, `DE`, `AR`) multiplies your crawl surface by **5×** — when 4 of those languages are half-English, Google treats thousands of pages as low-quality thin/duplicate content.

**Site-wide evidence observed:**
- **English leakage across `/fr/`, `/es/`, `/de/`, and `/ar/`:** Almost every non-English listing and category page leaves core content in English—including venue descriptions, `"Traditional spaces"`, `"Room details"`, `"Wi-Fi not confirmed"`, `"Interactive radius graph"`, `"Operational Details"`, `"Open Now · Closes 01:30"`, `"Verified March 2026"`, and `"Digital Menu Pending Verification"`.
  - *Example:* `O'Bleu — Restaurant à Agadir` (FR), `Le Mauresque — Restaurante en Agadir` (ES), `Agadir Beach Club` (AR), `Hilton/Hyatt` (AR), `Meilleurs petits-déjeuners et brunchs à Marrakech` (FR), `Restaurantes de pescado y marisco en Agadir` (ES).
- **Truncated / typoed metadata:** German `<title>` cuts off mid-word (`Bewertun`), Spanish snippet cuts off brand name (`en Moroccan`).
- **Site-wide English URL cannibalization:** Restaurants generate **two competing English URLs** targeting nearly identical queries across multiple cities (not just Agadir):
  - *Agadir:* `Amsterdam Luxury Restaurant Agadir: Menu, Prices & Reviews` **+** `Amsterdam Luxury Restaurant Menu & Prices — Agadir`
  - *Marrakech:* `Restaurant Délices Ferkous Marrakech: Menu & Prices` **+** `Restaurant Délices Ferkous Menu & Prices — Marrakech` *(plus `/ar/` version)*

**Fix NOW:**
- **Temporarily `noindex` or pause indexing** non-English listing URLs where `< 80%` of the page body is actually translated—focus crawl budget on complete, clean English pages (plus fully translated high-value pages) until translations are complete.
- **Consolidate duplicate listing + menu URLs** (especially when dish count `< 20` or the main page already lists all dishes inline) via `301` redirect or strict canonicals, OR remove inline dishes from the main page so each URL has distinct search intent.
- Verify bidirectional `hreflang` + `x-default` tags in the rendered HTML across all active locales.

---

### 4. Replace Shared Generic Images & Clean Boilerplate Text Noise *(P1)*
Visual uniqueness and clean HTML text extraction matter hugely for Google Discover, Image Search, CTR, and avoiding "mass-templated site" signals.

**Site-wide evidence observed:**
- **One fallback image dominates almost the entire site's indexed `og:image` / hero:**
  - `.../assets/home/backgrounds/homepage_default_image.jpg` appears as the primary indexed image on dozens of hotels, restaurants, and hubs across Agadir, Taghazout, Marrakech, Essaouira, Ourika, Ouzoud, Saïdia, and Meknès.
  - `.../assets/hero_bg_eat_1797189313275-O8msHJeF.jpg` is reused across dozens of restaurant profiles (*Amsterdam Luxury*, *La Madrague*, *Mezzo Mezzo*, *Paper Moon*, *Le Flore*, *Plage Bleue*, *Délices Ferkous*).
  - Some listings (*Restaurant Rafiq*, *Hilton Taghazout Bay*, *Restaurant Yacht Club*) even expose **`favicon.svg`** or **`logo-*.png`** as their indexed image!
- **Accessibility / template spam injected into indexed text:** Every listing page injects `Rating camel 1. Rating camel 2. Rating camel 3. Rating camel 4. Rating camel 5.` repeatedly per review/card.
- **Missing DOM whitespace:** Concatenated strings appear site-wide (`Fine DiningHalal`, `01What are`, `Address19 Avenue`, `Check-in 14:00`, `Parking AccessPrivate`).

**Fix NOW:**
- Assign **unique, venue-specific high-res WebP images** (or remove generic `og:image` fallbacks where none exist so Google doesn't cluster hundreds of pages as identical template clones). Never expose `favicon.svg` as `og:image`.
- Replace the 5 repetitive `"Rating camel X"` alt attributes with `alt=""` on decorative icons and a single `aria-label="Rated 4.5 out of 5"` on the parent container.
- Add proper HTML whitespace/separators between badge spans, FAQ numbers, and key-value rows.

---

IGNORE / ### 5. Build Real Off-Page Authority & Entity Trust *(P1 — Mandatory to Break Top 10)*
Even after fixing bugs #1–#4, Google will **not** rank a brand-new solo-creator domain above *TripAdvisor*, *Booking.com*, *Restaurant Guru*, *Petit Futé*, or official sites without external authority signals.

**Site-wide evidence observed:**
- **0 indexed external backlinks or mentions:** `"moroccanmate.com" -site:moroccanmate.com` returns **0 Google results**.
- **0 indexed social / forum brand footprint:** Nothing indexed on Reddit, TripAdvisor, Instagram, Facebook, or LinkedIn.
- **Brand collision:** Searching `"moroccan mate"` returns **Tea Squared’s “Moroccan Mate” yerba mate tea**, not your travel site.
- **Young domain trust:** Legal/Privacy policy effective **Nov 23, 2026**; most guides published **Nov–Dec 2026**.

**Fix NOW (First 30–60 Days):**
1. **Claim & align brand social profiles** (`Instagram`, `TikTok`, `YouTube`, `LinkedIn`, `X`) using `"Moroccan Mate — Morocco Travel Guide"` bios and link them via `Organization` schema `sameAs`.
2. **Stop claiming `"Verified"` where data isn't verified** — add real editorial credibility (*About/Methodology* page showing *how* prices/hours are checked, named author/editor box on listings & guides, real original photos).
3. **Win your first 20–30 high-relevance local backlinks:** Reach out directly to featured Moroccan venues/riads/restaurants (offer a clean *"Featured on Moroccan Mate 2026"* badge/link), create **one linkable PR asset** (e.g., *"Morocco Travel Price Index 2026: Verified Meal & Taxi Costs Across 10 Cities"*), and share genuinely useful non-spam insights on Morocco travel communities & subreddits.
4. **Focus editorial energy on 3 winning cities first** (e.g., *Agadir/Taghazout*, *Marrakech*, *Essaouira*) instead of spreading a solo-creator budget thinly across 31 cities with unverified placeholders.

---

## Site-Wide Technical Checks to Run Internally Next

Because these require direct backend/crawler access (not visible in SERP snippets alone), verify these in **Google Search Console + Screaming Frog** immediately after Phase 1:
- [ ] **HTML Pre-rendering / Hydration:** Confirm Googlebot sees all main content, links, and schema without waiting on client-side JS.
- [ ] **Structured Data (`JSON-LD`):** Audit `Hotel`, `Restaurant`, `FAQPage`, `BreadcrumbList`, and `Organization` — ensure no `AggregateRating` markup violates Google's self-serving or third-party review policies.
- [ ] **XML Sitemap cleanliness:** Remove `noindex`, redirected, `Unverified`, and thin `0 dishes` URLs from `sitemap.xml`.
- [ ] **Affiliate link tagging:** Ensure Booking.com/partner links use `rel="sponsored nofollow"` consistently.

---

## Recommended Execution Order

1. **Today (Hours):** Fix the `×10.8` hotel price bug, `÷10` restaurant card bug, `115 MAD` Agadir Beach Club bug, `/noche` Spanish food bug, and `> 5.0` star rating bug.
2. **This Week (Days 1–5):** Remove/`noindex` all `(Unverified)` pages, `0 dishes` placeholders, wrong-city listings (*O'Bleu*, *Kounouz*, *Kasbah Bab Ourika*), and bogus default room copy (`Wi-Fi not confirmed`). Fix `"Rating camel"` alt spam & DOM spacing.
3. **Weeks 2–3:** Fix English-leakage on `/fr/`, `/es/`, `/de/`, `/ar/` (or `noindex` incomplete locales), consolidate duplicate listing/menu URLs, and roll out unique venue `og:image`s.
4. **Months 1–3:** Narrow quality focus to top cities, add real author/editorial verification proofs, and build external backlinks + social entity footprint.