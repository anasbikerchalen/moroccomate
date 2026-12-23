# Moroccan Mate — Engineering & SEO Guardrails

Lessons learned from the December 2026 search-traffic drop and recovery. Every developer and AI coding agent working on this repository must follow these rules so past SEO regressions are never repeated.

---

## 1. Never Fake or Mass-Reset `<lastmod>` / `lastUpdated` Dates
* **Mistake made:** `scripts/generate-sitemap.ts` previously wrote `<lastmod>${today}</lastmod>` on all 4,400+ URLs on every build, alongside mass `lastUpdated` edits across untouched listing files (`2026-12-12`, `2026-01-01`). Combined with a large sitemap URL expansion, signaling that thousands of unchanged pages were all modified on the same day hurt search trust and impressions.
* **Rule:**
  * `scripts/generate-sitemap.ts` must **only** emit `<lastmod>` when a page has a real, verifiable `lastUpdated` or `publishedAt` (`YYYY-MM-DD` or `YYYY-MM`). Never fall back to today's date or a global `DEFAULT_CONTENT_LASTMOD`.
  * **Never** bulk-stamp `lastUpdated` across listing files you did not genuinely verify or update.

---

## 2. Never `noindex` Traffic-Bearing Pages to Hide Thinness — Differentiate & Enrich Them
* **Mistake made:** Overlapping `/finder/:city/:category/:intent` pages previously produced near-identical top-12 lists and bare skeletons, and Agadir restaurant blog posts risked competing against each other (`keyword cannibalization`).
* **Rule:**
  * Do **not** blanket-`noindex` `/finder/:city/:category/:intent` pages or blog articles that target real user search demand.
  * Enforce the minimum curated threshold (`>= 3` matching listings in `scripts/page-data.ts`) before generating/indexing an intent or category browse page.
  * Differentiate overlapping intents using intent-specific scoring (`scoreListingForIntent` in `src/data/seo/intentGuideHelpers.ts`), unique intro paragraphs, comparison tables, and data-derived FAQs in pre-rendered HTML (`scripts/prerender-places.ts`).
  * Within a city blog cluster (e.g., Agadir food guides), keep each article's target intent, featured place picks, and cross-links distinct (pillar ↔ supporting guides).
  * Only index `/place/:city/:category/:slug/menu` routes when genuine itemized menu sections exist (`hasListingMenu`).

---

## 3. Never Unmount or Clip Crawl-Critical Content in the DOM
* **Mistake made:**
  * Migrating accordions/tabs to Radix UI (`@radix-ui/react-accordion`, `@radix-ui/react-tabs`) unmounts collapsed panels by default, hiding FAQ answers and room/editorial details from initial HTML/rendering.
  * Pre-rendered HTML in `#root` was previously wrapped inside a clipping splash container (`height:100vh;overflow:hidden`).
* **Rule:**
  * For SEO-relevant Radix accordions and tabs (FAQs in `src/components/common/PlaceFAQSection.tsx`, room details, editorial highlights, menus), keep panels mounted in the DOM using `forceMount` + CSS visibility (`data-[state=closed]:hidden`) rather than unmounting them.
  * Never hide menu dishes behind client-only pagination where crawlers cannot read all sections.
  * Keep pre-rendered fallback HTML in `scripts/prerender-places.ts` unclipped inside `#root` (`min-height:100%`) so content is visible before hydration.

---

## 4. Keep Pricing Units, Languages, Canonicals & Schema Strictly Accurate
* **Category-aware pricing labels:** Sleep listings use `MAD/night`, Food listings use `MAD/person` ranges (`getEatPriceMetrics`), Things To Do use `MAD` or `Free Entry`, and Shopping omits nightly/per-person suffixes. Never render `MAD/night` on restaurant, activity, or shopping cards—especially in `scripts/prerender-places.ts`.
* **Language purity:** Serve each localized route (`/`, `/fr`, `/es`, `/de`, `/ar`) cleanly in its target language with reciprocal `hreflang` and self-referencing canonicals (`src/components/ui/SEO.tsx` & `scripts/prerender-places.ts`). Do not mix untranslated Arabic/French text onto default English URLs.
* **Verified structured data only:** Only emit `AggregateRating` JSON-LD when backed by actual review data (`hasListingReviews` + `ratingValue > 0 && reviewCount > 0`). Never fabricate ratings or reviews.
* **Preserve established URL paths:** Categories are `food`, `sleep`, `things-to-do`, and `shopping` (never `/stays`).

---

## 5. Pre-Push Verification Workflow
Before committing or deploying any SEO, listing, blog, or routing change:
1. Run `npm run sitemap` (also runs during `npm run build`) to regenerate `public/sitemap.xml` and `public/llms.txt` cleanly.
2. Spot-check `public/sitemap.xml` to confirm no global fake `<lastmod>` date was injected and URL counts look expected.
3. Run `npm run check` (`tsc --noEmit`, `check:i18n`, `npm test`, and `vite build`) so type-checking, i18n checks, unit tests, and pre-rendering stay green.

---

## 6. Communication Style
* When replying to the user in chat, use **B1 or B2 level English only** — keep sentences clear and simple, and avoid hard developer jargon or advanced English words.

