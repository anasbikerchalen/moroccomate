import test from 'node:test';
import assert from 'node:assert/strict';
import {
  DISH_PICKER_CITIES,
  detectCityInDishQuery,
  getDishSuggestions,
  resolveDishPickerCityById,
} from './dishDictionary';

test('getDishSuggestions supports aliases, variants, and city stripping', () => {
  const defaultList = getDishSuggestions('');
  assert.ok(defaultList.length > 0);
  assert.equal(defaultList[0].dishSlug, 'tagine');

  const tajineHits = getDishSuggestions('tajin');
  assert.ok(tajineHits.some((item) => item.dishSlug === 'tagine'));

  const keftaHits = getDishSuggestions('kefta');
  assert.equal(keftaHits[0].variantHint, 'kefta');

  const chickenWithCity = getDishSuggestions('chicken agadir');
  assert.equal(chickenWithCity[0].variantHint, 'chicken');

  const couscousHits = getDishSuggestions('cousc');
  assert.equal(couscousHits[0].dishSlug, 'couscous');
  assert.equal(couscousHits[0].isLiveCatalog, false);
});

test('detectCityInDishQuery detects explicit cities without breaking dish text', () => {
  const agadirQuery = detectCityInDishQuery('chicken tagine in agadir');
  assert.equal(agadirQuery.city?.finderSlug, 'agadir');
  assert.equal(agadirQuery.city?.isLive, true);
  assert.equal(agadirQuery.dishPart, 'chicken tagine');

  const marrakechQuery = detectCityInDishQuery('tagine marrakech');
  assert.equal(marrakechQuery.city?.finderSlug, 'marrakech');
  assert.equal(marrakechQuery.city?.isLive, true);
  assert.equal(marrakechQuery.dishPart, 'tagine');

  const dishOnly = detectCityInDishQuery('kefta tagine');
  assert.equal(dishOnly.city, null);
  assert.equal(dishOnly.dishPart, 'kefta tagine');
});

test('DISH_PICKER_CITIES marks Agadir and Marrakech live right now and maps tanger alias', () => {
  assert.equal(DISH_PICKER_CITIES[0].finderSlug, 'agadir');
  assert.equal(DISH_PICKER_CITIES[0].isLive, true);
  assert.equal(DISH_PICKER_CITIES[1].finderSlug, 'marrakech');
  assert.equal(DISH_PICKER_CITIES[1].isLive, true);
  assert.equal(DISH_PICKER_CITIES[1].spotCount, 46);
  assert.ok(DISH_PICKER_CITIES.slice(2).every((city) => city.isLive === false));

  const tangier = resolveDishPickerCityById('tanger');
  assert.equal(tangier?.finderSlug, 'tangier');
  assert.equal(tangier?.name, 'Tangier');
});
