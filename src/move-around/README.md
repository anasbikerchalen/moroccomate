# Move Around / Transport Module (Standalone Draft)

This folder is an isolated schema and data structure for the upcoming **Transport / Move Around** feature.
It is **not connected** to the website UI yet.

## Folder Structure

- `schema.ts` — Core TypeScript interfaces for:
  - Place context (`eats`, `stays`, `things-to-do`, `shops`) + neighborhood & drop-off details
  - User origin context (`cityId`, `neighborhood`, optional arrival hub)
  - Transport options, prices (`MAD`), duration, pickup/dropoff, guides, and advices
  - City transport profiles, neighborhood-to-neighborhood routes, and city-to-city routes
- `data/cities.data.ts` — General transport rules per city *(empty — ready to fill)*
- `data/neighborhoodRoutes.data.ts` — Neighborhood-to-neighborhood routes & zones inside each city *(empty — ready to fill)*
- `data/cityToCityRoutes.data.ts` — City-to-city routes with options, prices, guides, and advices *(empty — ready to fill)*
- `data/placeCtaPresets.data.ts` — Default CTA labels per place category (`"How to get here"`, `"How to go there"`, `"Get me here"`)
- `resolver.ts` — Pure lookup & resolution helper (`resolveMoveAroundForPlace(origin, destination)`) that inspects user city/neighborhood and target place city/neighborhood
- `index.ts` — Module exports

## How We Will Fill It

1. Provide info for a city (e.g. Marrakech taxi rules, ride apps, hubs) -> goes into `data/cities.data.ts`
2. Provide neighborhood-to-neighborhood routes -> goes into `data/neighborhoodRoutes.data.ts`
3. Provide city-to-city routes -> goes into `data/cityToCityRoutes.data.ts`
4. When ready, we will connect `resolveMoveAroundForPlace` to the Eats, Stays, Things to Do, and Shops UI pages.
