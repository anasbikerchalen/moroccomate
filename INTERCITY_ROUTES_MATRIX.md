# Intercity Routes Matrix — Move Around Morocco

Tracking list for upgrading **Between Cities** (`src/move-around/intercityData.ts`) from **one main option per pair** to **all real travel options** with **MAD prices**, **station notes**, **luggage rules**, and **spam/scam warnings**.

## Progress Tracker

| Metric | Count | Share |
| --- | --- | --- |
| **Total unique two-way pairs (`13` hubs)** | **78** | **100%** |
| `[x]` **Complete** (all options + scam/spam warnings + sources in app) | **5** | **6%** |
| `[~]` **Partial** (1 main option only in `intercityData.ts`) | **24** | **31%** |
| `[ ]` **Not started** (generic transfer fallback only) | **49** | **63%** |

### Pack Log
| Pack | Pairs | Date | Status | Scope Verified |
| --- | --- | --- | --- | --- |
| **Pack 1** | `01–05` (Al Boraq & core ONCF trunk) | `2026-12-27` | `[x]` Done | Official sites (`oncf-voyages.ma`, `ctm.ma`, `supratours.ma`, `adm.co.ma`) + Reddit/travel reports |
| **Pack 2** | `06–10` (ONCF north & imperial line) | — | `[ ]` Next | Pending |

### Current Status Summary
- **Total hubs:** `13` (`Casablanca`, `Marrakech`, `Rabat`, `Tangier`, `Fès`, `Meknès`, `Agadir`, `Essaouira`, `Taghazout`, `Chefchaouen`, `Ouarzazate`, `Merzouga`, `Zagora`)
- **Total unique two-way pairs:** `78` (`13 × 12 / 2`)
- **Tracker rule:** Every time a pack is finished, flip those pairs to `[x]`, update the counts above, log the pack date & sources, and add full details under **Completed Packs**.

### Status Key
- `[ ]` Not started — currently falls back to a short generic transfer message
- `[~]` Partial — has **1 main option** in `intercityData.ts`, still needs **all options + prices + scam/spam warnings + sources**
- `[x]` Complete — all real options, prices, station notes, luggage fees, scam/spam warnings, and sources added (in this doc **and** in `src/move-around/intercityData.ts`)

---

## What Needs to Be Added for Each Pair

### 1. All Realistic Travel Options (`options[]`)
Check and include every option that actually works for that pair:
- **Al Boraq** (high-speed rail)
- **ONCF Train** (Atlas / Intercity / TNR / overnight couchette)
- **CTM Coach** (official AC coach)
- **Supratours Coach** (ONCF-linked coach)
- **Regional / Gare Routière Bus** (cheaper local coach lines — e.g. Ghazala, Globus, local lines)
- **City / Coastal Bus** (where applicable — e.g. ALSA L32 Agadir ↔ Taghazout)
- **Shared Grand Taxi** (per-seat price, leaves when full)
- **Private Grand Taxi / Private Transfer** (whole-car price, door-to-door)
- **Rental Car** (approx. drive time, toll/fuel/mountain notes)
- **Domestic Flight** (where realistic — e.g. Royal Air Maroc / Air Arabia via CMN, RAK, AGA, FEZ, TNG, OZZ)
- **Organized Tour** (desert routes — e.g. 2-day Zagora or 3-day Merzouga tours)

### 2. Spam, Scam & Mistake Warnings (`warnings[]`)
Cover real risks travelers face on that specific route (direction-specific where needed):
- **Fake "bus/train is full or closed" touts** steering tourists to unofficial buses or taxis
- **Unofficial ticket resellers** outside Gare Routière or train stations
- **Per-seat vs. whole-car confusion** in Grand Taxis (confirm exact MAD total before loading bags)
- **Wrong station traps** (e.g. `Casa Port` vs. `Casa Voyageurs`, `Rabat Ville` vs. `Rabat Agdal`, separate CTM vs. Supratours offices in Marrakech & Essaouira)
- **Luggage / surfboard overcharging** (official CTM/Supratours tag fee vs. inflated cash demands)
- **Unofficial station/airport taxi quotes** (meter refusal, fixed inflated prices, night +50% confusion)
- **Fake guides / commission stops** near bus arrivals or desert tour stops
- **Road & driving warnings** (speed traps/checkpoints, Tizi n'Tichka / Rif winding roads, night driving)

---

## Group A — Already Listed With 1 Option Only (`29` pairs — `5` done, `24` left)

### Al Boraq High-Speed Rail (`2` — `2` done)
- `[x]` **01. Tangier ↔ Casablanca** — Upgraded in **Pack 1** (`2026-12-27`): 7 options + warnings + sources (see below)
- `[x]` **02. Tangier ↔ Rabat** — Upgraded in **Pack 1** (`2026-12-27`): 5 options + warnings + sources (see below)

### ONCF Intercity & Regional Trains (`11` — `3` done, `8` left)
- `[x]` **03. Casablanca ↔ Rabat** — Upgraded in **Pack 1** (`2026-12-27`): 5 options + warnings + sources (see below)
- `[x]` **04. Casablanca ↔ Marrakech** — Upgraded in **Pack 1** (`2026-12-27`): 6 options + warnings + sources (see below)
- `[x]` **05. Marrakech ↔ Rabat** — Upgraded in **Pack 1** (`2026-12-27`): 5 options + warnings + sources (see below)
- `[~]` **06. Marrakech ↔ Tangier** — Current: `ONCF Overnight / Transfer via Casa` (`5h 30m` / `9h 30m`, `240–450 MAD`) — Needs: direct night train vs Casa transfer, CTM/Supratours, flight, private transfer, couchette/ticket scams
- `[~]` **07. Marrakech ↔ Fès** — Current: `ONCF Direct / Via Casablanca` (`6h 40m–7h 10m`, `220–360 MAD`) — Needs: CTM/Supratours, domestic flight, private transfer, rental car, Fès station taxi/tout warnings
- `[~]` **08. Casablanca ↔ Fès** — Current: `ONCF Intercity Train` (`3h 50m–4h 05m`, `130–225 MAD`) — Needs: CTM/Supratours, Gare Routière bus, private transfer, rental car, flight, station warnings
- `[~]` **09. Rabat ↔ Fès** — Current: `ONCF Intercity Train` (`2h 40m–2h 55m`, `95–170 MAD`) — Needs: CTM, Gare Routière bus, shared/private Grand Taxi, rental car, station warnings
- `[~]` **10. Casablanca ↔ Meknès** — Current: `ONCF Intercity Train` (`3h 05m–3h 20m`, `110–185 MAD`) — Needs: CTM, Gare Routière bus, private transfer, rental car, `Meknès Ville` vs `El Amir Abdelkader` warnings
- `[~]` **11. Rabat ↔ Meknès** — Current: `ONCF Intercity Train` (`1h 55m–2h 10m`, `70–120 MAD`) — Needs: CTM, Gare Routière bus, shared/private Grand Taxi, rental car, station warnings
- `[~]` **12. Fès ↔ Meknès** — Current: `ONCF Train / Shared Grand Taxi` (`40–50 min`, `24–40 MAD`) — Needs: separate train vs Grand Taxi vs CTM vs Gare Routière bus vs private car/rental pricing & warnings
- `[~]` **13. Fès ↔ Tangier** — Current: `ONCF Train (Direct or via Kenitra)` (`4h 15m–5h 00m`, `140–245 MAD`) — Needs: Kenitra+Al Boraq combo, CTM/Supratours, Gare Routière bus, flight, private transfer, rental car

### CTM & Supratours Coaches (`14`)
- `[~]` **14. Marrakech ↔ Essaouira** — Current: `Supratours / CTM Bus` (`2h 45m–3h 00m`, `80–120 MAD`) — Needs: Gare Routière bus, shared/private Grand Taxi, rental car, day-tour scams, argan stop commissions, separate station warnings
- `[~]` **15. Marrakech ↔ Agadir** — Current: `CTM / Supratours Highway Bus` (`3h 15m–3h 45m`, `110–160 MAD`) — Needs: Gare Routière bus (Ghazala etc.), shared/private Grand Taxi, rental car (A3 tolls), flight, surfboard & tout warnings
- `[~]` **16. Casablanca ↔ Agadir** — Current: `CTM / Supratours Express Coach` (`6h 00m–6h 45m`, `190–260 MAD`) — Needs: domestic flight (CMN–AGA), Gare Routière bus, night coach, private transfer, rental car
- `[~]` **17. Casablanca ↔ Essaouira** — Current: `Supratours / CTM Coach` (`5h 30m–6h 15m`, `160–220 MAD`) — Needs: train+Supratours via Marrakech, Gare Routière bus, private transfer, rental car, flight
- `[~]` **18. Tangier ↔ Chefchaouen** — Current: `CTM Bus / Shared Grand Taxi` (`2h 15m–2h 45m`, `60–90 MAD`) — Needs: separate CTM vs Gare Routière bus vs shared/private Grand Taxi, rental car, uphill taxi & ticket-tout warnings
- `[~]` **19. Fès ↔ Chefchaouen** — Current: `CTM Coach` (`4h 00m–4h 30m`, `85–115 MAD`) — Needs: Gare Routière bus, shared/private Grand Taxi, rental car, Rif road warnings, unofficial taxi scams
- `[~]` **20. Rabat ↔ Chefchaouen** — Current: `CTM Coach` (`4h 30m–5h 00m`, `100–140 MAD`) — Needs: Gare Routière bus, train+bus via Kenitra/Souk El Arbaa or Tangier, private transfer, rental car
- `[~]` **21. Agadir ↔ Essaouira** — Current: `CTM / Supratours Coastal Bus` (`3h 15m`, `90–130 MAD`) — Needs: Gare Routière bus, shared/private Grand Taxi, rental car, Taghazout/Tamraght pickup notes, surfboard fees
- `[~]` **22. Marrakech ↔ Ouarzazate** — Current: `CTM / Supratours Atlas Coach` (`4h 00m–4h 30m`, `90–135 MAD`) — Needs: Gare Routière bus, shared/private Grand Taxi, rental car, flight, Tizi n'Tichka road & Aït Benhaddou tour scams
- `[~]` **23. Marrakech ↔ Merzouga** — Current: `Supratours Bus / 3-Day Tour` (`9h 30m–11h`, `240–320 MAD`) — Needs: separate 3-day shared vs private tour pricing, private transfer, rental car, flight to Errachidia/Ouarzazate, desert-tour & rug/carpet commission scams
- `[~]` **24. Fès ↔ Merzouga** — Current: `Supratours Overnight Bus / Tour` (`8h 30m–9h 30m`, `210–280 MAD`) — Needs: CTM/Gare Routière options, shared vs private tour, rental car, private transfer, arrival tout & camel/camp scam warnings
- `[~]` **25. Marrakech ↔ Zagora** — Current: `CTM Bus / 2-Day Tour` (`6h 30m–7h 30m`, `160–220 MAD`) — Needs: shared vs private 2-day tour, Gare Routière bus, shared/private Grand Taxi, rental car, Zagora vs Merzouga expectations
- `[~]` **26. Ouarzazate ↔ Merzouga** — Current: `Supratours Coach` (`5h 30m–6h 30m`, `140–190 MAD`) — Needs: local bus/shared Grand Taxi (multi-hop), private transfer, rental car, tour add-on options
- `[~]` **27. Ouarzazate ↔ Zagora** — Current: `CTM Bus / Shared Grand Taxi` (`2h 30m–3h 00m`, `55–85 MAD`) — Needs: separate CTM vs shared/private Grand Taxi vs rental car, Draa Valley road warnings

### Coastal Grand Taxi & Local Corridors (`2`)
- `[~]` **28. Agadir ↔ Taghazout** — Current: `Shared Grand Taxi / Bus L32` (`30–40 min`, `10–25 MAD` shared / `150–250 MAD` private) — Needs: ALSA L32 vs L33, shared vs private Grand Taxi, ride-hailing apps, surfboard rack fee & night-pricing scams
- `[~]` **29. Taghazout ↔ Essaouira** — Current: `Direct Coach Stop / Private Taxi` (`2h 45m–3h 15m`, `90–140 MAD` bus / `850–1,200 MAD` private) — Needs: Souk/coast highway pickup vs going back to Agadir, shared Grand Taxi option, rental car, surfboard & no-show bus scams

---

## Group B — Missing High-Demand Tourist Pairs (`17` pairs — Add Next)

- `[ ]` **30. Marrakech ↔ Meknès** — Rail (direct or via Casa), CTM, private transfer, rental car
- `[ ]` **31. Marrakech ↔ Taghazout** — Direct surf shuttle/bus, CTM/Supratours to Agadir + L32/taxi, private transfer, rental car
- `[ ]` **32. Marrakech ↔ Chefchaouen** — Train/Al Boraq + CTM/taxi (via Tangier/Rabat/Fès), overnight options, flight+bus, private transfer
- `[ ]` **33. Casablanca ↔ Taghazout** — CTM/Supratours to Agadir + L32/taxi, flight CMN–AGA + taxi, rental car, private transfer
- `[ ]` **34. Casablanca ↔ Chefchaouen** — CTM direct (limited), Al Boraq to Tangier + CTM/taxi, rental car, private transfer
- `[ ]` **35. Casablanca ↔ Ouarzazate** — Direct domestic flight (CMN–OZZ), train to Marrakech + coach, CTM, rental car
- `[ ]` **36. Rabat ↔ Agadir** — Direct/connecting flight, train to Marrakech + coach, direct CTM coach, rental car
- `[ ]` **37. Rabat ↔ Essaouira** — Train to Marrakech + Supratours/CTM, CTM/coach, rental car, private transfer
- `[ ]` **38. Tangier ↔ Meknès** — ONCF train (via Kenitra/Sidi Kacem), CTM/Gare Routière bus, private transfer, rental car
- `[ ]` **39. Meknès ↔ Chefchaouen** — CTM / Gare Routière bus, shared/private Grand Taxi, via Fès, rental car
- `[ ]` **40. Agadir ↔ Ouarzazate** — CTM / Gare Routière bus (via Taliouine/Taroudant), Grand Taxi hops, rental car, private transfer
- `[ ]` **41. Agadir ↔ Merzouga** — Coach/Grand Taxi via Ouarzazate, flight/tour, rental car, multi-day tour
- `[ ]` **42. Agadir ↔ Zagora** — Bus/Grand Taxi via Taliouine/Taznakht or Ouarzazate, rental car, private tour
- `[ ]` **43. Fès ↔ Agadir** — Domestic flight (if seasonal/via CMN), train to Marrakech + coach, overnight bus, rental car
- `[ ]` **44. Fès ↔ Essaouira** — Train to Marrakech + Supratours/CTM, CTM/bus, flight via CMN, private transfer
- `[ ]` **45. Fès ↔ Ouarzazate** — Coach/Supratours via Midelt & Errachidia, shared Grand Taxi hops, rental car, private transfer
- `[ ]` **46. Merzouga ↔ Zagora** — 4x4 desert track / private transfer, paved road via Rissani–Alnif–Tazarine, multi-hop bus/taxi, desert tour scam warnings

---

## Group C — Remaining Cross-Country & Multi-Leg Pairs (`32` pairs)

- `[ ]` **47. Casablanca ↔ Merzouga**
- `[ ]` **48. Casablanca ↔ Zagora**
- `[ ]` **49. Rabat ↔ Taghazout**
- `[ ]` **50. Rabat ↔ Ouarzazate**
- `[ ]` **51. Rabat ↔ Merzouga**
- `[ ]` **52. Rabat ↔ Zagora**
- `[ ]` **53. Tangier ↔ Agadir**
- `[ ]` **54. Tangier ↔ Essaouira**
- `[ ]` **55. Tangier ↔ Taghazout**
- `[ ]` **56. Tangier ↔ Ouarzazate**
- `[ ]` **57. Tangier ↔ Merzouga**
- `[ ]` **58. Tangier ↔ Zagora**
- `[ ]` **59. Fès ↔ Taghazout**
- `[ ]` **60. Fès ↔ Zagora**
- `[ ]` **61. Meknès ↔ Agadir**
- `[ ]` **62. Meknès ↔ Essaouira**
- `[ ]` **63. Meknès ↔ Taghazout**
- `[ ]` **64. Meknès ↔ Ouarzazate**
- `[ ]` **65. Meknès ↔ Merzouga**
- `[ ]` **66. Meknès ↔ Zagora**
- `[ ]` **67. Agadir ↔ Chefchaouen**
- `[ ]` **68. Essaouira ↔ Chefchaouen**
- `[ ]` **69. Essaouira ↔ Ouarzazate**
- `[ ]` **70. Essaouira ↔ Merzouga**
- `[ ]` **71. Essaouira ↔ Zagora**
- `[ ]` **72. Taghazout ↔ Chefchaouen**
- `[ ]` **73. Taghazout ↔ Ouarzazate**
- `[ ]` **74. Taghazout ↔ Merzouga**
- `[ ]` **75. Taghazout ↔ Zagora**
- `[ ]` **76. Chefchaouen ↔ Ouarzazate**
- `[ ]` **77. Chefchaouen ↔ Merzouga**
- `[ ]` **78. Chefchaouen ↔ Zagora**

---

## Completed Packs (Verified Research + Sources)

### Pack 1 — Core Rail Corridor (`01–05`, verified `2026-12-27`)

#### Sources Checked (Official + Community)
- **Official:** `oncf-voyages.ma` (Al Boraq "Yalla" promo from `89 MAD` 2nd / `129 MAD` 1st booked 7+ days ahead; dynamic standard pricing; Atlas promo from `49 MAD`), `ctm.ma` (CTM classes & luggage tag desk), `supratours.ma` (2 hand bags allowed + labeled hold bag small cash fee), `adm.co.ma` (Class 1 motorway tolls: Casa–Rabat `23–25 MAD`, Casa–Marrakech `80–89 MAD`, Rabat–Tangier `82–92 MAD`, Tangier–Casa `107–117 MAD`).
- **Community & Travel Reports:** Reddit (`r/Morocco`, `r/travel`) reports on taxi meter refusal outside `Tangier Ville`, `Casa Voyageurs`, and `Marrakech Station` ("taxi mafia" / "compteur cassé"), gentler taxi behavior at `Rabat Agdal`/`Rabat Ville`, severe tout/bag-grabbing/fake-cancellation warnings at `Ouled Ziane` (Casablanca), milder issues at `Kamra` (Rabat), and using `inDrive`/`Careem` ~50–100 m away from station exits.

---

#### 01. Tangier ↔ Casablanca
- **Best overall:** Al Boraq high-speed train (`2h 10m`)
- **Cheapest:** Yalla Al Boraq promo (`89 MAD`, 7+ days ahead) or CTM coach (`135–150+ MAD`)
- **Fastest (station-to-station):** Al Boraq (`2h 10m`); flight is ~55m air time but ~3h+ door-to-door with airports

| Mode / Operator | Duration | Price (MAD) | Departure / Arrival | Luggage & Notes |
| --- | --- | --- | --- | --- |
| **Al Boraq High-Speed Train** (ONCF) | `2h 10m` | `89 MAD` promo · `149–295 MAD` (2nd) · `229–300+ MAD` (1st) | `Tangier Ville ↔ Casa Voyageurs` (via Kenitra, Rabat Agdal) | Free racks at carriage ends; book 7+ days ahead for promo |
| **ONCF Classic / Night Train** | `4h 45m–5h 30m` | `110–185 MAD` | `Tangier Ville ↔ Casa Voyageurs` | Cheaper backup if Al Boraq peaks |
| **CTM Coach** | `5h–6h` | `135–150+ MAD` | `Tangier CTM ↔ Casa CTM (Zerkouni / central)` | Arrive 30m early; hold bag fee ~`5–20 MAD` cash |
| **Gare Routière / Regional Bus** | `5h 30m–6h 30m` | `90–130 MAD` | `Tangier Gare Routière ↔ Casa Ouled Ziane` | High tout pressure in Ouled Ziane |
| **Private Transfer / Grand Taxi** | `3h 30m–4h` | `1,800–2,500 MAD` (whole car) | Door-to-door | Only practical for groups or heavy bags |
| **Rental Car** (A5/A1 motorway) | `3h 30m–4h` | Toll `107–117 MAD` + fuel | ~340 km | Cash, card, or Jawaz tag at ADM tolls |
| **Domestic Flight** (Royal Air Maroc) | `55m–1h` (flight) | `~700–1,500 MAD` (`$70–$150`) | `TNG ↔ CMN` | CMN airport is ~45m outside Casa center |

**Warnings (Scams, Spam & Traps):**
- **Wrong Casablanca station:** Al Boraq uses **Casa Voyageurs** — **not** Casa Port.
- **Tangier Ville taxi queue:** Reddit travelers report drivers clustering outside the exit refusing the meter (`compteur cassé`). Walk 50–100 m past the main queue or use `inDrive`/`Careem`.
- **Ouled Ziane (Casa bus station):** Avoid random "helpers" grabbing bags or claiming buses are cancelled to steer you into unmarked private cars.

---

#### 02. Tangier ↔ Rabat
- **Best overall:** Al Boraq high-speed train (`1h 20m`)
- **Cheapest:** Yalla Al Boraq promo (`89 MAD`) or CTM/local bus (`~75–110 MAD`)
- **Fastest:** Al Boraq (`1h 20m`)

| Mode / Operator | Duration | Price (MAD) | Departure / Arrival | Luggage & Notes |
| --- | --- | --- | --- | --- |
| **Al Boraq High-Speed Train** (ONCF) | `1h 20m` | `89 MAD` promo · `110–230 MAD` (2nd) · `180–250 MAD` (1st) | `Tangier Ville ↔ Rabat Agdal` | Free overhead & end-of-car racks |
| **ONCF Classic Train** | `3h–3h 40m` | `90–145 MAD` | `Tangier Ville ↔ Rabat Ville / Agdal` | Stops at Rabat Ville closer to Medina |
| **CTM Coach** | `4h–4h 30m` | `95–135 MAD` | `Tangier CTM ↔ Rabat Kamra` | Check in hold bags 30m early (~`5–20 MAD`) |
| **Private Transfer / Whole Car** | `2h 45m–3h 15m` | `1,500–2,000 MAD` | Door-to-door | Convenient for families/late arrivals |
| **Rental Car** (A5 motorway) | `2h 45m–3h 15m` | Toll `82–92 MAD` + fuel | ~250 km | Smooth toll highway; speed checks exist |

**Warnings (Scams, Spam & Traps):**
- **Rabat station mix-up:** Al Boraq stops at **Rabat Agdal**, not Rabat Ville (~10m by tram or metered petit taxi to the Medina).
- **Taxi difference:** Rabat station taxis are generally more honest with the meter than Tangier Ville — still confirm *"Compteur, s'il vous plaît"* before loading bags.
- **Kamra bus station:** Ignore persistent touts offering "direct taxis" at the exit; walk straight to official booths or use the tram/app.

---

#### 03. Casablanca ↔ Rabat
- **Best overall:** ONCF TNR regional train (`55m–1h 05m`, every ~30m)
- **Cheapest:** CTM/local bus (`35–50 MAD`) or TNR 2nd class (`40–50 MAD`)
- **Fastest:** ONCF TNR / Al Boraq (`50m–1h`)

| Mode / Operator | Duration | Price (MAD) | Departure / Arrival | Luggage & Notes |
| --- | --- | --- | --- | --- |
| **ONCF TNR Regional Train** | `55m–1h 05m` | `40–50 MAD` (2nd) · `60–90 MAD` (1st) | `Casa Port / Casa Voyageurs ↔ Rabat Ville / Agdal` | Frequent trains all day (~every 30m) |
| **CTM Coach** | `1h–1h 15m` | `35–50 MAD` | `Casa CTM ↔ Rabat Kamra` | Useful if already near CTM terminal |
| **Shared Grand Taxi** | `1h–1h 15m` | `40–60 MAD` / seat · `300–400 MAD` whole car | Designated Grand Taxi ranks | Departs when all 6 passenger seats fill |
| **Private Transfer** | `1h–1h 30m` | `700–1,100 MAD` (sedan) · `1,000–1,300 MAD` (van) | Door-to-door | Only worth it with heavy bags or airport drop |
| **Rental Car** (A1 motorway) | `1h–1h 20m` | Toll `23–25 MAD` + fuel | ~90 km | Heavy rush-hour traffic entering Casa/Rabat |

**Warnings (Scams, Spam & Traps):**
- **Station selection:** **Rabat Ville** is closest to the Medina & Kasbah of the Udayas; **Rabat Agdal** is for Al Boraq & newer district.
- **Casa Voyageurs taxis:** Drivers outside the main doors often quote flat tourist fares (`80–100 MAD`) for short rides that cost `15–30 MAD` on the meter.
- **Grand Taxi seat clarity:** Always confirm if the quoted price is **per seat** (`40–60 MAD`) or for the **whole car** before stepping in.

---

#### 04. Casablanca ↔ Marrakech
- **Best overall:** ONCF Al Atlas direct train (`2h 40m`)
- **Cheapest:** Yalla Al Atlas promo (`49 MAD`, limited early-bird) or CTM (`95–130 MAD`)
- **Fastest:** ONCF Al Atlas train (`2h 40m`) or car (`~2h 30m`); flights take `55m` air time but airports add 2h+

| Mode / Operator | Duration | Price (MAD) | Departure / Arrival | Luggage & Notes |
| --- | --- | --- | --- | --- |
| **ONCF Al Atlas Direct Train** | `2h 40m–3h` | `49 MAD` promo · `95–150 MAD` (2nd) · `120–270 MAD` (1st) | `Casa Voyageurs ↔ Marrakech Station (Guéliz)` | Book 1st class for assigned seat on weekends |
| **CTM / Supratours Coach** | `3h–3h 30m` | `95–130 MAD` | `Casa CTM/Supratours ↔ Marrakech Guéliz / Al Azzouzia` | Hold bag fee ~`5–20 MAD` cash; keep claim tag |
| **Gare Routière / Local Bus** | `3h 30m–4h` | `75–100 MAD` | `Ouled Ziane ↔ Bab Doukkala / Al Azzouzia` | Most aggressive touts at Ouled Ziane |
| **Private Transfer** | `2h 30m–3h` | `1,100–1,400 MAD` (sedan) · `1,400–1,800 MAD` (van) | Door-to-door | Drops at nearest Medina gate (e.g. Koutoubia/Bab Doukkala) |
| **Rental Car** (A3 motorway) | `~2h 30m` | Toll `80–89 MAD` + fuel | ~240 km | Straight toll highway; radar checks common |
| **Domestic Flight** (Royal Air Maroc) | `55m` (flight) | `~850–1,200 MAD` (`$90–$120`) | `CMN ↔ RAK` | Usually slower door-to-door than the train |

**Warnings (Scams, Spam & Traps):**
- **Marrakech Station "taxi mafia":** Multiple Reddit reports warn drivers outside the station refuse meters, hide the meter, or claim night rates during daytime. Walk 50–100 m off the forecourt or book `inDrive`/`Careem`.
- **Ouled Ziane warnings:** Do **not** let strangers carry bags or claim buses stopped running to push you into private cars.
- **No Al Boraq yet:** High-speed rail ends at Casablanca; take the regular Al Atlas train from **Casa Voyageurs**.

---

#### 05. Marrakech ↔ Rabat
- **Best overall:** ONCF direct Al Atlas train (`3h 40m–3h 55m`)
- **Cheapest:** ONCF promo (`~89 MAD`) or standard 2nd class (`110–160 MAD`)
- **Fastest:** ONCF direct train (`3h 40m–3h 55m`)

| Mode / Operator | Duration | Price (MAD) | Departure / Arrival | Luggage & Notes |
| --- | --- | --- | --- | --- |
| **ONCF Direct Al Atlas Train** | `3h 40m–3h 55m` | `~89 MAD` promo · `110–160 MAD` (2nd) · `160–300 MAD` (1st) | `Marrakech Station ↔ Rabat Agdal / Rabat Ville` | No train change needed; reserve 1st class Fri–Sun |
| **CTM Coach** | `4h–4h 30m` | `150+ MAD` | `Marrakech CTM ↔ Rabat Kamra` | Check bags 30m early; hold fee ~`5–20 MAD` cash |
| **Gare Routière / Local Bus** | `4h 30m–5h` | `100–130 MAD` | `Al Azzouzia / Bab Doukkala ↔ Rabat Kamra` | Lower comfort; watch belongings at boarding |
| **Private Transfer** | `3h 30m–4h` | `1,500–2,200 MAD` (whole car) | Door-to-door | Useful only for groups or tight schedules |
| **Rental Car** (A3 + A1 motorways) | `3h 30m–4h` | Toll `105–115 MAD` + fuel | ~330 km | Smooth motorway past Casablanca |

**Warnings (Scams, Spam & Traps):**
- **Marrakech departure:** Watch for touts and non-metered taxis arriving at **Marrakech Station (Guéliz)**; agree on meter or use an app when heading to the station.
- **Rabat stop choice:** Get off at **Rabat Ville** for the Medina/Kasbah, or **Rabat Agdal** for modern Rabat & Al Boraq north.
- **Fake "sold out" claims:** Always check `oncf-voyages.ma` or `ctm.ma` directly instead of listening to street resellers outside stations.

---

## Template for Each Completed Pair

When you ask me to do a batch (for example: *"do pairs 6 to 10"*), I will fill this format for each pair before updating `src/move-around/intercityData.ts`:

```md
### [NN]. [City A] ↔ [City B]
- **Best overall:** ...
- **Cheapest:** ...
- **Fastest:** ...

#### Travel Options
| Mode / Operator | Duration | Price (MAD) | Departure / Arrival | Luggage & Surfboard | Booking | Notes |
| --- | --- | --- | --- | --- | --- | --- |
| ... | ... | ... | ... | ... | ... | ... |

#### Spam, Scam & Mistake Warnings
- **[Direction / Both ways]:** ...
- **Touts / tickets:** ...
- **Taxis on arrival:** ...
- **Pricing / luggage trap:** ...
```
