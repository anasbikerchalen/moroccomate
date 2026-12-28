import test from 'node:test';
import assert from 'node:assert/strict';
import {
  HAGGLE_CATEGORIES,
  TIPPING_SCENARIOS,
  calculateAtmFees,
  calculateDirhamConversion,
  calculateHaggleOffer,
  calculateTipRange,
  formatMadAmount,
  parseFlexibleNumber,
} from './toolsData';
import { TOOL_DEFINITIONS } from './toolsCatalog';
import { TOOLS_UI_I18N } from './toolsUiI18n';
import { SUPPORTED_LANGS } from '../../utils/localeRouting';

test('parseFlexibleNumber handles dots, commas, whitespace, and empty strings', () => {
  assert.equal(parseFlexibleNumber('12,50'), 12.5);
  assert.equal(parseFlexibleNumber('1 250.75'), 1250.75);
  assert.equal(parseFlexibleNumber('   '), 0);
  assert.equal(parseFlexibleNumber('abc'), 0);
});

test('formatMadAmount preserves decimals for small amounts and rounds larger totals', () => {
  assert.equal(formatMadAmount(0), '0 MAD');
  assert.equal(formatMadAmount(9.95), '9.95 MAD');
  assert.equal(formatMadAmount(1075.4), '1,075 MAD');
});

test('calculateDirhamConversion converts accurately both ways', () => {
  assert.equal(calculateDirhamConversion(10, 10.75, 'to-mad'), 107.5);
  assert.equal(Math.round(calculateDirhamConversion(107.5, 10.75, 'from-mad')), 10);
});

test('calculateAtmFees calculates effective fee percentage and ~7% DCC markup', () => {
  const res = calculateAtmFees(2000, 35, 0, 10);
  assert.equal(Number(res.totalEffectivePct.toFixed(2)), 1.75);
  assert.equal(res.dccTrapMad, 140);
  assert.equal(res.dccTrapForeign, 14);
  assert.equal(res.feeForeign, 3.5);
});

test('calculateTipRange keeps small restaurant bills reasonable', () => {
  const restaurant = TIPPING_SCENARIOS.find((s) => s.id === 'restaurant')!;
  const smallBill = calculateTipRange(restaurant, 20);
  assert.ok(smallBill.highMad <= 5, `expected small bill tip <= 5 MAD, got ${smallBill.highMad}`);
  assert.ok(smallBill.lowMad >= 1);

  const normalBill = calculateTipRange(restaurant, 250);
  assert.equal(normalBill.lowMad, 20);
  assert.equal(normalBill.highMad, 25);

  const riad = TIPPING_SCENARIOS.find((s) => s.id === 'riad')!;
  const stay = calculateTipRange(riad, 4);
  assert.equal(stay.lowMad, 120);
  assert.equal(stay.highMad, 200);
});

test('calculateHaggleOffer marks cooperative fixed-price and never exceeds asking price', () => {
  const leather = HAGGLE_CATEGORIES.find((c) => c.id === 'leather')!;
  const coop = calculateHaggleOffer(400, leather, 'cooperative');
  assert.equal(coop.isFixedPrice, true);
  assert.equal(coop.opening, 400);
  assert.equal(coop.fairLow, 400);
  assert.equal(coop.fairHigh, 400);

  const smallLocal = calculateHaggleOffer(10, leather, 'local-souk');
  assert.equal(smallLocal.isFixedPrice, false);
  assert.ok(smallLocal.opening <= 10);
  assert.ok(smallLocal.fairLow <= 10);
  assert.ok(smallLocal.fairHigh <= 10);
});

test('TOOL_DEFINITIONS provide balanced FAQs and localized labels across all 5 languages', () => {
  for (const tool of TOOL_DEFINITIONS) {
    for (const lang of SUPPORTED_LANGS) {
      assert.equal(
        tool.meta[lang].faqs.length,
        2,
        `${tool.slug} (${lang}) should have 2 FAQs`
      );
      for (const rl of tool.relatedLinks) {
        assert.ok(
          rl.labels[lang] && rl.labels[lang].trim().length > 0,
          `Missing label for ${rl.to} in ${lang}`
        );
      }
      assert.ok(TOOLS_UI_I18N[lang].atmNotes.length === 3);
      assert.ok(TOOLS_UI_I18N[lang].arganItems.length === 4);
    }
  }
});
