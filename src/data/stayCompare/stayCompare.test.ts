import test from 'node:test';
import assert from 'node:assert/strict';
import {
  COMPARE_CRITERIA_MAP,
  CURATED_STARTER_PAIRS,
  DEFAULT_CRITERIA_IDS,
  MAX_COMPARE_STAYS,
  OPTIONAL_CRITERIA_IDS,
  getBestValueIndices,
  getCompareStayBookingUrl,
  parseCompareParams,
  serializeCompareParams,
} from './stayCompareCatalog';
import { STAY_COMPARE_I18N } from './stayCompareI18n';
import { SUPPORTED_LANGS } from '../../utils/localeRouting';
import { agadirSleep } from '../../listings/sleep/agadir.sleep';
import { marrakechSleep } from '../../listings/sleep/marrakech.sleep';
import { tangierSleep } from '../../listings/sleep/tangier.sleep';
import { fesSleep } from '../../listings/sleep/fes.sleep';
import { essaouiraSleep } from '../../listings/sleep/essaouira.sleep';

test('default and optional criteria catalog contains 6 default and 15 optional rows', () => {
  assert.equal(DEFAULT_CRITERIA_IDS.length, 6);
  assert.equal(OPTIONAL_CRITERIA_IDS.length, 15);
  for (const id of [...DEFAULT_CRITERIA_IDS, ...OPTIONAL_CRITERIA_IDS]) {
    assert.ok(COMPARE_CRITERIA_MAP[id], `Missing criterion definition: ${id}`);
  }
});

test('unconfirmed booleans and check-directly policies never fabricate No', () => {
  const copy = STAY_COMPARE_I18N.en;
  const unconfirmed = {
    id: 'test-1',
    name: 'Test Stay',
    city: 'agadir',
    hasHeatedPool: null,
    hasAirportTransfer: null,
    servesAlcohol: undefined,
    coupleIdPolicy: 'check-directly',
  };
  assert.equal(COMPARE_CRITERIA_MAP.heated_pool.format(unconfirmed, 'en', copy).display, 'Ask host');
  assert.equal(COMPARE_CRITERIA_MAP.airport_transfer.format(unconfirmed, 'en', copy).display, 'Ask host');
  assert.equal(COMPARE_CRITERIA_MAP.serves_alcohol.format(unconfirmed, 'en', copy).display, 'Ask host');
  assert.equal(COMPARE_CRITERIA_MAP.couple_policy.format(unconfirmed, 'en', copy).display, 'Ask host');
});

test('best-value highlight picks lowest price and highest rating only when distinct', () => {
  const cheapGood = { id: 'a', city: 'agadir', pricePerNight: 120, googleRating: 4.8 };
  const priceyMid = { id: 'b', city: 'agadir', pricePerNight: 280, googleRating: 4.2 };
  assert.deepEqual([...getBestValueIndices([cheapGood, priceyMid], 'price')], [0]);
  assert.deepEqual([...getBestValueIndices([cheapGood, priceyMid], 'rating')], [0]);
  assert.deepEqual([...getBestValueIndices([cheapGood, null], 'price')], []);
  assert.deepEqual([...getBestValueIndices([cheapGood, { ...cheapGood, id: 'c' }], 'price')], []);
});

test('URL param parser deduplicates, caps at 3 stays, and drops unknown rows', () => {
  const parsed = parseCompareParams(
    '?stays=a-sleep-1,a-sleep-1,a-sleep-2,a-sleep-3,a-sleep-4&rows=heated_pool,fake_row,couple_policy'
  );
  assert.equal(parsed.stayIds.length, MAX_COMPARE_STAYS);
  assert.deepEqual(parsed.stayIds, ['a-sleep-1', 'a-sleep-2', 'a-sleep-3']);
  assert.deepEqual(parsed.criteriaIds, [
    ...DEFAULT_CRITERIA_IDS,
    'heated_pool',
    'couple_policy',
  ]);
  assert.equal(
    serializeCompareParams(['a-sleep-1', 'a-sleep-2'], [...DEFAULT_CRITERIA_IDS, 'heated_pool']),
    '?stays=a-sleep-1%2Ca-sleep-2&rows=heated_pool'
  );
});

test('Stay22 booking URL resolver outputs valid Booking.com link with no manual aid', () => {
  const url = getCompareStayBookingUrl(agadirSleep[0]);
  assert.match(url, /^https:\/\/www\.booking\.com\//i);
  assert.equal(/[?&]aid=/i.test(url), false);
});

test('all curated starter pair stay IDs exist in real listing arrays', () => {
  const byCity: Record<string, Set<string>> = {
    agadir: new Set(agadirSleep.map((x: any) => String(x.id))),
    marrakech: new Set(marrakechSleep.map((x: any) => String(x.id))),
    tangier: new Set(tangierSleep.map((x: any) => String(x.id))),
    fes: new Set(fesSleep.map((x: any) => String(x.id))),
    essaouira: new Set(essaouiraSleep.map((x: any) => String(x.id))),
  };
  for (const pair of CURATED_STARTER_PAIRS) {
    for (const id of pair.stayIds) {
      assert.ok(byCity[pair.cityKey]?.has(id), `Starter ID ${id} missing from ${pair.cityKey}`);
    }
  }
});

test('all 5 languages satisfy SEO title/description length caps and complete criteria labels', () => {
  for (const lang of SUPPORTED_LANGS) {
    const copy = STAY_COMPARE_I18N[lang];
    assert.ok(copy.seoTitle.length <= 60, `${lang} seoTitle too long (${copy.seoTitle.length})`);
    assert.ok(
      copy.seoDescription.length <= 155,
      `${lang} seoDescription too long (${copy.seoDescription.length})`
    );
    for (const id of [...DEFAULT_CRITERIA_IDS, ...OPTIONAL_CRITERIA_IDS]) {
      assert.ok(copy.criteria[id], `Missing ${lang} label for criterion ${id}`);
    }
    assert.ok(copy.faqs.length >= 4, `Expected >= 4 FAQs for ${lang}`);
  }
});
