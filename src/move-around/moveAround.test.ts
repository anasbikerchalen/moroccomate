import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {
  NEIGHBORHOOD_ROUTES,
  getNeighborhoodsForCity,
  findNeighborhoodRoute,
  resolveMoveAroundForPlace,
  getIndexableRoutesForCity,
  findRouteEntryBySlug,
  buildMoveAroundRouteRichContent,
} from './index';
import { MARRAKECH_COMPLETION_ROUTES } from './data/marrakech.completion.data';
import { AGADIR_ROUTES } from './data/agadir.data';

test('Marrakech neighborhoods list has 24 canonical quarters plus 2 transport hubs without apostrophe duplicates', () => {
  const neighborhoods = getNeighborhoodsForCity('marrakech');
  assert.equal(neighborhoods.length, 26);
  assert.ok(neighborhoods.includes('Jemaa el-Fna'));
  assert.ok(neighborhoods.includes('Guéliz'));
  assert.ok(neighborhoods.includes('M’hamid'));
  assert.ok(neighborhoods.includes('Menara Airport (RAK)'));
  assert.ok(neighborhoods.includes('Marrakech Train Station (Gare ONCF)'));
  assert.equal(neighborhoods.includes("M'hamid"), false);
});

test('NEIGHBORHOOD_ROUTES contains all 326 Marrakech and 153 Agadir routes with unique IDs and valid options', () => {
  assert.equal(NEIGHBORHOOD_ROUTES.length, 479);
  const seenIds = new Set<string>();
  for (const route of NEIGHBORHOOD_ROUTES) {
    assert.ok(!seenIds.has(route.id), `Duplicate route ID: ${route.id}`);
    seenIds.add(route.id);
    assert.ok(route.options.length > 0, `Route ${route.id} has no options`);
  }
});

test('Newly imported cross-neighborhood Marrakech pairs resolve bidirectionally', () => {
  const samplePairs: Array<[string, string]> = [
    ['Mouassine', 'Guéliz'],
    ['Mellah', 'Hivernage'],
    ['Kasbah', 'Majorelle'],
    ['Bab Doukkala', 'Targa'],
    ['Riad Laarous', 'Daoudiate'],
    ['Kaat Benahid', 'Palmeraie'],
    ['Guéliz', 'Hivernage'],
    ['Hivernage', 'Azli'],
    ['Majorelle', 'Hay Hassani'],
  ];

  for (const [from, to] of samplePairs) {
    const forward = findNeighborhoodRoute('marrakech', from, to);
    const reverse = findNeighborhoodRoute('marrakech', to, from);
    assert.ok(forward, `Expected route for ${from} -> ${to}`);
    assert.ok(reverse, `Expected bidirectional route for ${to} -> ${from}`);
    assert.equal(forward?.id, reverse?.id);

    const resolved = resolveMoveAroundForPlace(
      { cityId: 'marrakech', cityName: 'Marrakech', neighborhood: from },
      {
        placeId: `${from}->${to}`,
        placeName: to,
        category: 'eats',
        cityId: 'marrakech',
        cityName: 'Marrakech',
        neighborhood: to,
      }
    );
    assert.equal(resolved.isEmptyDraft, false);
    assert.ok(resolved.options.length > 0);
  }
});

test('Marrakech Airport and Train Station hub routes resolve bidirectionally with fare check and driver card', () => {
  const hubPairs: Array<[string, string]> = [
    ['Menara Airport (RAK)', 'Jemaa el-Fna'],
    ['Menara Airport (RAK)', 'Palmeraie'],
    ['Marrakech Train Station (Gare ONCF)', 'Guéliz'],
    ['Marrakech Train Station (Gare ONCF)', 'M’hamid'],
    ['Menara Airport (RAK)', 'Marrakech Train Station (Gare ONCF)'],
  ];

  for (const [from, to] of hubPairs) {
    const forward = findNeighborhoodRoute('marrakech', from, to);
    const reverse = findNeighborhoodRoute('marrakech', to, from);
    assert.ok(forward, `Expected hub route for ${from} -> ${to}`);
    assert.ok(reverse, `Expected reverse hub route for ${to} -> ${from}`);
    assert.equal(forward?.id, reverse?.id);
    assert.equal(forward?.isHubRoute, true);

    const resolved = resolveMoveAroundForPlace(
      { cityId: 'marrakech', cityName: 'Marrakech', neighborhood: from },
      {
        placeId: `${from}->${to}`,
        placeName: to,
        category: 'stays',
        cityId: 'marrakech',
        cityName: 'Marrakech',
        neighborhood: to,
      }
    );
    assert.equal(resolved.isEmptyDraft, false);
    assert.ok(resolved.options.length > 0);
    assert.ok(resolved.taxiFareCheck, `Expected taxiFareCheck for ${from} -> ${to}`);
    assert.ok(resolved.driverCard, `Expected driverCard for ${from} -> ${to}`);
  }
});

test('All 276 Marrakech neighborhood pairs and 49 hub pairs resolve bidirectionally', () => {
  const txt = fs.readFileSync('src/move-around/NEIGHBORHOOD_PAIRS_TO_COPY.txt', 'utf8');
  const pairs: Array<[string, string]> = [];
  let inMarrakech = false;
  for (const raw of txt.split(/\r?\n/)) {
    const line = raw.trim();
    if (line.startsWith('===')) {
      inMarrakech = line.includes('cityId: marrakech');
      continue;
    }
    if (!inMarrakech) continue;
    const match = line.match(/^\d+\.\s+(.+?)\s*<->\s*(.+)$/);
    if (match) pairs.push([match[1].trim(), match[2].trim()]);
  }

  assert.equal(pairs.length, 325);
  for (const [from, to] of pairs) {
    const fwd = findNeighborhoodRoute('marrakech', from, to);
    const rev = findNeighborhoodRoute('marrakech', to, from);
    assert.ok(fwd, `Missing forward route for ${from} -> ${to}`);
    assert.ok(rev, `Missing reverse route for ${to} -> ${from}`);
    assert.equal(fwd.id, rev.id);
  }
});

test('All 96 new Marrakech completion routes include Fair Price Checker, Driver Card, night fares, and group/luggage tags', () => {
  assert.equal(MARRAKECH_COMPLETION_ROUTES.length, 96);
  for (const route of MARRAKECH_COMPLETION_ROUTES) {
    assert.ok(route.taxiFareCheck, `Missing taxiFareCheck on ${route.id}`);
    assert.ok(
      route.taxiFareCheck.nightFairMinMad >= route.taxiFareCheck.dayFairMinMad,
      `Night fair min < day fair min on ${route.id}`
    );
    assert.ok(
      route.taxiFareCheck.nightFairMaxMad >= route.taxiFareCheck.dayFairMaxMad,
      `Night fair max < day fair max on ${route.id}`
    );
    assert.ok(route.driverCard?.destinationFrench, `Missing French driverCard on ${route.id}`);
    assert.ok(route.driverCard?.destinationArabic, `Missing Arabic driverCard on ${route.id}`);
    assert.ok(route.categoryNotes?.stays && route.categoryNotes?.eats, `Missing categoryNotes on ${route.id}`);
    for (const opt of route.options) {
      assert.equal(typeof opt.maxPassengers, 'number', `Missing maxPassengers on ${opt.id}`);
      assert.ok(opt.luggageFit, `Missing luggageFit on ${opt.id}`);
      assert.equal(typeof opt.recommendedForGroups, 'boolean', `Missing recommendedForGroups on ${opt.id}`);
      assert.equal(typeof opt.price.nightMin, 'number', `Missing nightMin on ${opt.id}`);
      assert.equal(typeof opt.price.nightMax, 'number', `Missing nightMax on ${opt.id}`);
      assert.equal(typeof opt.price.nightSurchargePercent, 'number', `Missing nightSurchargePercent on ${opt.id}`);
    }
  }
});

test('All 325 Marrakech Move Around route pages have unique slugs, reverse redirects, and complete SEO content', () => {
  const entries = getIndexableRoutesForCity('marrakech');
  assert.equal(entries.length, 325);
  const seenSlugs = new Set<string>();
  const seenPaths = new Set<string>();

  for (const entry of entries) {
    assert.ok(!seenSlugs.has(entry.routeSlug), `Duplicate slug: ${entry.routeSlug}`);
    assert.ok(!seenPaths.has(entry.path), `Duplicate path: ${entry.path}`);
    seenSlugs.add(entry.routeSlug);
    seenPaths.add(entry.path);

    const fwd = findRouteEntryBySlug('marrakech', entry.routeSlug);
    const rev = findRouteEntryBySlug('marrakech', entry.reverseSlug);
    assert.ok(fwd && !fwd.isReverse, `Forward slug failed for ${entry.routeSlug}`);
    assert.ok(rev && rev.isReverse, `Reverse slug failed for ${entry.reverseSlug}`);
    assert.equal(fwd.entry.path, rev.entry.path);

    const content = buildMoveAroundRouteRichContent(entry, 'Marrakech');
    assert.ok(content.title.length >= 25 && content.title.length <= 60, `Title length ${content.title.length} for ${content.canonicalPath}: ${content.title}`);
    assert.ok(content.description.length >= 80 && content.description.length <= 156, `Description length ${content.description.length} for ${content.canonicalPath}: ${content.description}`);
    assert.ok(content.comparisonRows.length > 0, `No comparison rows for ${content.canonicalPath}`);
    assert.ok(content.faq.length >= 2, `Expected >= 2 FAQs for ${content.canonicalPath}`);
    assert.ok(content.relatedRoutes.length > 0, `Expected related routes for ${content.canonicalPath}`);
  }

  const indexableEntries = entries.filter((e) => e.indexable);
  const nonIndexableEntries = entries.filter((e) => !e.indexable);
  assert.equal(indexableEntries.length, 85);
  assert.equal(nonIndexableEntries.length, 240);
  const completionIds = new Set(MARRAKECH_COMPLETION_ROUTES.map((r) => r.id));
  assert.equal(
    indexableEntries.filter((e) => completionIds.has(e.route.id)).length,
    0,
    'No template-generated completion route should be indexed by default'
  );
});

test('Agadir neighborhoods list has 16 quarters plus 2 hubs and all 153 pairs resolve bidirectionally', () => {
  const neighborhoods = getNeighborhoodsForCity('agadir');
  assert.equal(neighborhoods.length, 18);
  assert.ok(neighborhoods.includes('Secteur Balnéaire'));
  assert.ok(neighborhoods.includes('Marina Agadir'));
  assert.ok(neighborhoods.includes('Agadir Al Massira Airport (AGA)'));
  assert.ok(neighborhoods.includes('Agadir Bus Station (Gare Routière / Al Massira)'));

  const txt = fs.readFileSync('src/move-around/AGADIR_NEIGHBORHOOD_PAIRS.txt', 'utf8');
  const pairs: Array<[string, string]> = [];
  for (const raw of txt.split(/\r?\n/)) {
    const match = raw.trim().match(/^\d+\.\s+(.+?)\s*<->\s*(.+)$/);
    if (match) pairs.push([match[1].trim(), match[2].trim()]);
  }

  assert.equal(pairs.length, 153);
  assert.equal(AGADIR_ROUTES.length, 153);

  for (const [from, to] of pairs) {
    const fwd = findNeighborhoodRoute('agadir', from, to);
    const rev = findNeighborhoodRoute('agadir', to, from);
    assert.ok(fwd, `Missing forward Agadir route for ${from} -> ${to}`);
    assert.ok(rev, `Missing reverse Agadir route for ${to} -> ${from}`);
    assert.equal(fwd.id, rev.id);
  }
});

test('All 153 Agadir routes include Fair Price Checker, French/Darija Driver Card, night fares, group tags, and obey AGA Airport rules', () => {
  for (const route of AGADIR_ROUTES) {
    assert.ok(route.taxiFareCheck, `Missing taxiFareCheck on ${route.id}`);
    assert.ok(
      route.taxiFareCheck.nightFairMinMad >= route.taxiFareCheck.dayFairMinMad,
      `Night fair min < day fair min on ${route.id}`
    );
    assert.ok(
      route.taxiFareCheck.nightFairMaxMad >= route.taxiFareCheck.dayFairMaxMad,
      `Night fair max < day fair max on ${route.id}`
    );
    assert.ok(route.driverCard?.destinationFrench, `Missing French driverCard on ${route.id}`);
    assert.ok(route.driverCard?.destinationArabic, `Missing Arabic driverCard on ${route.id}`);
    assert.ok(route.categoryNotes?.stays && route.categoryNotes?.eats, `Missing categoryNotes on ${route.id}`);

    const isAirport =
      route.fromNeighborhood.includes('(AGA)') || route.toNeighborhood.includes('(AGA)');
    if (isAirport) {
      assert.equal(route.isHubRoute, true, `Expected isHubRoute on airport route ${route.id}`);
      assert.equal(route.hubType, 'airport', `Expected hubType='airport' on ${route.id}`);
      assert.equal(
        route.options.some((o) => o.mode === 'petit-taxi'),
        false,
        `Orange petit taxi must NOT appear as an AGA Airport pickup option on ${route.id}`
      );
      assert.ok(
        route.options.some((o) => o.mode === 'grand-taxi'),
        `Expected official grand taxi on AGA Airport route ${route.id}`
      );
      assert.ok(
        route.options.some((o) => o.mode === 'shuttle'),
        `Expected AE Aerobus shuttle on AGA Airport route ${route.id}`
      );
    }

    for (const opt of route.options) {
      assert.equal(typeof opt.maxPassengers, 'number', `Missing maxPassengers on ${opt.id}`);
      assert.ok(opt.luggageFit, `Missing luggageFit on ${opt.id}`);
      assert.equal(typeof opt.recommendedForGroups, 'boolean', `Missing recommendedForGroups on ${opt.id}`);
      assert.equal(typeof opt.price.nightMin, 'number', `Missing nightMin on ${opt.id}`);
      assert.equal(typeof opt.price.nightMax, 'number', `Missing nightMax on ${opt.id}`);
      assert.equal(typeof opt.price.nightSurchargePercent, 'number', `Missing nightSurchargePercent on ${opt.id}`);
    }
  }
});

test('All 153 Agadir route pages have unique slugs, reverse redirects, valid SEO lengths, and 48 indexed / 105 noindex split', () => {
  const entries = getIndexableRoutesForCity('agadir');
  assert.equal(entries.length, 153);
  const seenSlugs = new Set<string>();
  const seenPaths = new Set<string>();

  for (const entry of entries) {
    assert.ok(!seenSlugs.has(entry.routeSlug), `Duplicate Agadir slug: ${entry.routeSlug}`);
    assert.ok(!seenPaths.has(entry.path), `Duplicate Agadir path: ${entry.path}`);
    seenSlugs.add(entry.routeSlug);
    seenPaths.add(entry.path);

    const fwd = findRouteEntryBySlug('agadir', entry.routeSlug);
    const rev = findRouteEntryBySlug('agadir', entry.reverseSlug);
    assert.ok(fwd && !fwd.isReverse, `Forward slug failed for ${entry.routeSlug}`);
    assert.ok(rev && rev.isReverse, `Reverse slug failed for ${entry.reverseSlug}`);
    assert.equal(fwd.entry.path, rev.entry.path);

    const content = buildMoveAroundRouteRichContent(entry, 'Agadir');
    assert.ok(
      content.title.length >= 25 && content.title.length <= 60,
      `Title length ${content.title.length} for ${content.canonicalPath}: ${content.title}`
    );
    assert.ok(
      content.description.length >= 80 && content.description.length <= 156,
      `Description length ${content.description.length} for ${content.canonicalPath}: ${content.description}`
    );
    assert.ok(content.comparisonRows.length > 0, `No comparison rows for ${content.canonicalPath}`);
    assert.ok(content.faq.length >= 2, `Expected >= 2 FAQs for ${content.canonicalPath}`);
    assert.ok(
      content.faq.every((f) => !f.answer.toLowerCase().includes('beige')),
      `Agadir FAQ must not mention beige taxis: ${content.canonicalPath}`
    );
    assert.ok(content.relatedRoutes.length > 0, `Expected related routes for ${content.canonicalPath}`);
  }

  const indexableEntries = entries.filter((e) => e.indexable);
  const nonIndexableEntries = entries.filter((e) => !e.indexable);
  assert.equal(indexableEntries.length, 48);
  assert.equal(nonIndexableEntries.length, 105);
  assert.equal(indexableEntries.filter((e) => e.route.isHubRoute).length, 33);
  assert.equal(indexableEntries.filter((e) => !e.route.isHubRoute).length, 15);
});

test('Show to Driver card always points to the selected destination on both forward and reverse routes', () => {
  // Exact user-reported case: Agadir Hay Mohammadi -> Talborjt
  const agReversed = resolveMoveAroundForPlace(
    { cityId: 'agadir', cityName: 'Agadir', neighborhood: 'Hay Mohammadi' },
    {
      placeId: 'agadir:Talborjt',
      placeName: 'Talborjt',
      category: 'stays',
      cityId: 'agadir',
      cityName: 'Agadir',
      neighborhood: 'Talborjt',
    }
  );
  assert.ok(agReversed.driverCard?.destinationFrench.includes('Talborjt'));
  assert.equal(agReversed.driverCard?.destinationArabic, 'تالبرجت');
  assert.equal(
    agReversed.driverCard?.destinationFrench.toLowerCase().includes('hay mohammadi'),
    false
  );

  // Verify every single Agadir route in reverse points to the true destination
  for (const route of AGADIR_ROUTES) {
    const rev = resolveMoveAroundForPlace(
      { cityId: 'agadir', cityName: 'Agadir', neighborhood: route.toNeighborhood },
      {
        placeId: `agadir:${route.fromNeighborhood}`,
        placeName: route.fromNeighborhood,
        category: 'stays',
        cityId: 'agadir',
        cityName: 'Agadir',
        neighborhood: route.fromNeighborhood,
      }
    );
    assert.ok(rev.driverCard, `Missing reversed driverCard for ${route.id}`);
    assert.notEqual(
      rev.driverCard.destinationArabic,
      route.driverCard?.destinationArabic,
      `Reversed driverCard still points to origin on ${route.id}`
    );
  }

  // Verify Marrakech reverse hub route points to the true destination too
  const mkReversed = resolveMoveAroundForPlace(
    { cityId: 'marrakech', cityName: 'Marrakech', neighborhood: 'Guéliz' },
    {
      placeId: 'marrakech:Menara Airport (RAK)',
      placeName: 'Menara Airport (RAK)',
      category: 'stays',
      cityId: 'marrakech',
      cityName: 'Marrakech',
      neighborhood: 'Menara Airport (RAK)',
    }
  );
  assert.ok(mkReversed.driverCard?.destinationArabic.includes('مطار'));
  assert.equal(
    mkReversed.driverCard?.destinationFrench.toLowerCase().includes('guéliz'),
    false
  );
});
