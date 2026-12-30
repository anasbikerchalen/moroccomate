import test from 'node:test';
import assert from 'node:assert/strict';
import { localizePath, localizeNavPath, isRouteLocalizedInLang } from './localeRouting';

test('localizePath always adds non-English prefix while localizeNavPath keeps untranslated place and things routes at EN root', () => {
  assert.equal(localizePath('/things/dakhla/kitesurfing-lagoon', 'fr'), '/fr/things/dakhla/kitesurfing-lagoon');
  assert.equal(localizeNavPath('/things/dakhla/kitesurfing-lagoon', 'fr'), '/things/dakhla/kitesurfing-lagoon');
  assert.equal(localizeNavPath('/things/marrakech/bahia-palace', 'ar'), '/things/marrakech/bahia-palace');
  assert.equal(localizeNavPath('/things/marrakech/near-me', 'fr'), '/fr/things/marrakech/near-me');

  // Untranslated place + menu links drop the non-EN prefix so crawlers never hit SPA soft-404s
  assert.equal(localizeNavPath('/place/dakhla/sleep/dakhla-attitude', 'fr'), '/place/dakhla/sleep/dakhla-attitude');
  assert.equal(localizeNavPath('/place/marrakech/food/le-jardin', 'es'), '/place/marrakech/food/le-jardin');
  assert.equal(localizeNavPath('/place/marrakech/food/le-jardin/menu', 'de'), '/place/marrakech/food/le-jardin/menu');
  assert.equal(localizeNavPath('/place/fes/shopping/art-naji', 'ar'), '/place/fes/shopping/art-naji');

  // Translated place + menu links keep the active locale prefix
  assert.equal(localizeNavPath('/place/agadir/food/cafe-atlas', 'fr'), '/fr/place/agadir/food/cafe-atlas');
  assert.equal(localizeNavPath('/place/agadir/food/cafe-atlas/menu', 'fr'), '/fr/place/agadir/food/cafe-atlas/menu');
  assert.equal(localizeNavPath('/place/marrakech/sleep/la-mamounia', 'de'), '/de/place/marrakech/sleep/la-mamounia');
  assert.equal(localizeNavPath('/place/tangier/sleep/el-minzah', 'ar'), '/ar/place/tangier/sleep/el-minzah');

  // Category/intent/blog routes keep the active locale prefix
  assert.equal(localizeNavPath('/finder/dakhla/sleep/kitesurf-hotels', 'fr'), '/fr/finder/dakhla/sleep/kitesurf-hotels');
  assert.equal(localizeNavPath('/blog/best-restaurants-in-agadir', 'es'), '/es/blog/best-restaurants-in-agadir');
  assert.equal(isRouteLocalizedInLang('/place/dakhla/sleep/foo', 'fr'), false);
  assert.equal(isRouteLocalizedInLang('/place/agadir/sleep/foo', 'fr'), true);

  // Dish finder routes remain at canonical English root until localized
  assert.equal(localizeNavPath('/dishes', 'fr'), '/dishes');
  assert.equal(localizeNavPath('/dishes/agadir/tagine', 'ar'), '/dishes/agadir/tagine');
  assert.equal(isRouteLocalizedInLang('/dishes', 'fr'), false);
  assert.equal(isRouteLocalizedInLang('/dishes/agadir/tagine', 'es'), false);
});
