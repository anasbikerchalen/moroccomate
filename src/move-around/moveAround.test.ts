import test from 'node:test';
import assert from 'node:assert/strict';
import {
  NEIGHBORHOOD_ROUTES,
  getNeighborhoodsForCity,
  findNeighborhoodRoute,
  resolveMoveAroundForPlace,
} from './index';

test('Marrakech neighborhoods list has exactly 24 canonical quarters without apostrophe duplicates', () => {
  const neighborhoods = getNeighborhoodsForCity('marrakech');
  assert.equal(neighborhoods.length, 24);
  assert.ok(neighborhoods.includes('Jemaa el-Fna'));
  assert.ok(neighborhoods.includes('Guéliz'));
  assert.ok(neighborhoods.includes('M’hamid'));
  assert.equal(neighborhoods.includes("M'hamid"), false);
});

test('NEIGHBORHOOD_ROUTES contains all 181 researched Marrakech routes with unique IDs and valid options', () => {
  assert.equal(NEIGHBORHOOD_ROUTES.length, 181);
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
