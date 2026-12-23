import test from 'node:test';
import assert from 'node:assert/strict';
import {
  NEIGHBORHOOD_ROUTES,
  getNeighborhoodsForCity,
  findNeighborhoodRoute,
  resolveMoveAroundForPlace,
} from './index';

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

test('NEIGHBORHOOD_ROUTES contains all 230 researched Marrakech routes with unique IDs and valid options', () => {
  assert.equal(NEIGHBORHOOD_ROUTES.length, 230);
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
