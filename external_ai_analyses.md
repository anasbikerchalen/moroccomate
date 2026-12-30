This is honestly **one of the strongest features you could build for `moroccanmate.com`.**

Right now, TripAdvisor, Google Maps, and Moroccan competitors (`Noma`, `MaJourneys`, `Restaurant Guru`) mostly force users to search by *cuisine* (`Italian`, `Seafood`, `Moroccan`) or *price*. Searching directly by **exact dish + city** (*“burrata” + “Agadir”*, *“tanjia” + “Marrakech”*, *“oysters” + “Casablanca”*) solves a real craving AND unlocks a massive **long-tail SEO goldmine** that almost nobody in Morocco owns cleanly.

Here is how to build it so it **wins users and rankings**—without triggering Google thin-content penalties.

---

## 1. The Big SEO Opportunity — And the #1 Trap to Avoid

### Why Google will love it:
Travelers and locals *already* search dish-first:
* *“where to eat burrata in Agadir”*
* *“best pigeon pastilla in Fes”*
* *“tanjia Marrakech price”*
* *“fresh oysters Casablanca”*
* *“San Sebastian cheesecake Casablanca”*
* *“vegan tagine Marrakech”*

Plus, **you already collect dish-level menu data**—reusing it turns every venue menu you verify into a new searchable discovery page.

### The #1 Trap: **Auto-indexing every dish × city combination**
Given the thin/0-dish pages we already caught on `moroccanmate.com`, **do NOT let Google index every filter URL automatically** (like `/errachidia/food/burrata` with 0–1 result). Creating thousands of empty or 1-result pages triggers **index bloat / doorway page penalties** and drags down your whole domain.

### The Clean Rule:
| Matches Found (Verified Menus) | Indexing Rule | What Users See |
|---|---|---|
| **0 results** | **`noindex, follow`** (search filter URL) | Smart fallback (similar dishes / cuisine in same city + nearby city) |
| **1–2 restaurants** | **`noindex, follow`** | Exact matches + nearby/related dishes so no dead end |
| **≥ 3–4 verified restaurants** (with real MAD prices + unique intro) | **`index, follow`** + clean URL + add to `sitemap.xml` | Full SEO landing page (e.g., `/agadir/food/burrata`) |

*(Keep filters like `?dish=burrata&city=agadir` non-indexed, and only promote popular dishes with strong coverage into clean SEO URLs.)*

---

## 2. How to Make the Result Page 10× Better Than Competitors

Don’t just return a plain list of restaurant names. For *“burrata in Agadir”*, show **dish-first comparison cards**:

1. **Exact Menu Line + MAD Price (Side by Side)**
   * **Restaurant Name** · Neighborhood (e.g., *Marina*, *Founty*, *Talborjt*)
   * **Exact dish name:** *“Burrata di Bufala with heirloom tomatoes & pesto”* — **`125 MAD`**
   * **Tags:** `Starter` · `Vegetarian` · `Dine-in` · `Alcohol served / Dry`
   * **Button:** `See full menu & prices →` *(internal link straight to the canonical venue page)*

2. **Auto-Calculated Local Price Benchmark at the Top**
   > *“Burrata in Agadir: **85 MAD** (lowest) to **160 MAD** (fine dining) — average **118 MAD** across 6 verified menus.”*
   * This is **original, structured data** Google loves—and travelers immediately see what’s fair vs. overpriced!

3. **Keep Only 3–4 Killer Secondary Filters**
   * **Dietary:** `Halal`, `Vegetarian`, `Vegan`, `Gluten-Free`, `Alcohol-Free Venue`
   * **Role:** `Starter`, `Main`, `Dessert`, `Breakfast`, `Street Food`
   * **Practical:** `Open Now`, `Late Night`, `Delivery (Glovo)`, `Friday Only` *(huge for **couscous**!)*

4. **Clickable "Craving Chips" Under the Search Bar**
   Tourists don’t always know what to type. Show popular dishes per city right underneath:
   * **Agadir:** `Burrata` · `Grilled Sardines` · `Sea Bass` · `Amlou Breakfast` · `Tajine` · `Sushi` · `Prawns`
   * **Casablanca:** `Oysters` · `Rfissa` · `Couscous` · `Koshary` · `San Sebastian` · `Foie Gras` · `Ramen`
   * **Marrakech:** `Tanjia` · `Pastilla` · `Vegan Tagine` · `Harira` · `Tiramisu` · `Brunch Eggs`
   * **Fes:** `Camel Burger` · `Pastilla` · `Seffa` · `Bissara` · `Zaalouk`
   * **Tangier:** `Paella` · `Grilled Fish` · `Tapas` · `Caliente` · `Bocadillo`

---

## 3. Morocco-Specific Details Most Devs Miss

1. **Multilingual Alias / Typo Dictionary (Essential!)**
   Build one backend dictionary so every spelling maps to the same canonical dish:
   * `tagine` ↔ `tajine` ↔ `طاجين`
   * `pastilla` ↔ `bastilla` ↔ `b'stilla` ↔ `بسطيلة`
   * `tanjia` ↔ `tangia` ↔ `طنجية`
   * `couscous` ↔ `kouskous` ↔ `كسكس`
   * `prawns` ↔ `shrimp` ↔ `gambas` ↔ `crevettes`
   * `sea bass` ↔ `loup bar` ↔ `bar` ↔ `درعي`
   * `burrata` ↔ `buratta` ↔ `بوراتا`
   * `san sebastian` ↔ `burnt basque cheesecake` ↔ `tarta de queso`

2. **Avoid False Keyword Matches**
   Don’t match a dish blindly by substring search across descriptions! Only tag dishes from **structured menu items**—otherwise searching `butter` matches *"butternut soup"* or `chicken` matches *"cooked with chicken stock"* on vegetarian searches.

3. **Tag Dish-Specific Timing & Seasonality**
   In Morocco, availability matters as much as price:
   * **`Fridays only`** (classic couscous spots)
   * **`Morning only`** (*bissara*, *sfenj*, *harcha*, *baghrir*)
   * **`Ramadan seasonal`** (*chebakia*, *sellou*, special *harira*)
   * **`Market / by weight`** (*Port de Pêche* grilled fish — show `~MAD/kg` + grill fee instead of a misleading single dish price)

4. **Sort Smartly**
   Let users sort results by: **`Best Match`**, **`Lowest Price`**, **`Highest Rated`**, or **`Closest Neighborhood`**—and **automatically exclude** closed/unverified venues!

5. **Fix Your Price Data First!**
   Before launching dish-price comparisons, fix bugs like the **10×–16× multiplier error** we caught on Casablanca recommendation cards (`~16,200 MAD/person`) and unverified/0-dish pages—dish-level search puts bad numbers right next to good ones, making errors impossible to hide.

---

## 4. Two High-ROI Bonus Ideas

1. **Zero-Result Analytics = Free Content Roadmap**
   Log every user search that returns **0–1 results** (e.g., *“matcha Agadir”*, *“ramen Marrakech”*, *“pho Casablanca”*, *“bissara Tangier”*). Every month, send your editorial team to verify the **top 10 most-searched missing dishes** and add them first. Real demand drives your menu verification—no guessing!

2. **Two-Way Internal Linking Flywheel**
   * On every **venue menu**, make major dish tags clickable → link directly to `/agadir/food/burrata` or `/casablanca/food/oysters`.
   * On every **dish result page**, link each card straight to the canonical restaurant page + related guides (*“See all 12 Best Seafood Restaurants in Agadir”*).
   * That creates a super clean topical web across **Dishes ↔ Venues ↔ City Guides**.

---

## 5. Practical Rollout Plan

* **Phase 1 (Launch cleanly):** Build the interactive **Dish + City Finder** (`noindex` on dynamic search URLs) with alias matching, exact dish line + MAD price cards, and smart fallbacks for 0-result queries. Start logging every search term.
* **Phase 2 (SEO expansion):** Hand-pick the **top 20–30 Morocco dish × city combos** where you already have **≥ 4 verified menus with real MAD prices** (like *Burrata Agadir*, *Seafood Agadir*, *Oysters Casablanca*, *Pastilla Fes*, *Tanjia Marrakech*, *Paella Tangier*, *Koshary Casablanca*). Give each a clean static URL, short local intro + price benchmark, FAQ schema, and add them to your sitemap.
* **Phase 3 (Community trust):** Add a tiny **`“Report wrong price / dish removed”`** button on each dish card—one click keeps your menus fresher than Google Maps and TripAdvisor combined.