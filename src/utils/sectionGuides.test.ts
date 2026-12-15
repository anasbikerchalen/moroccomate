import test from 'node:test';
import assert from 'node:assert/strict';
import {
  MAX_GUIDE_BUBBLE_CHARS,
  getStaggeredGridLayout,
  normalizeGuideBubbleText,
  shouldMirrorGuideCamel,
} from './sectionGuides';
import { getPlaceUiCopy } from '../data/placeUiI18n';
import type { AppLanguage } from './localeRouting';

const LOCALES: AppLanguage[] = ['en', 'fr', 'es', 'de', 'ar'];

test('normalizeGuideBubbleText cleans whitespace and respects concise bubble length', () => {
  assert.equal(normalizeGuideBubbleText('  Check   parking   first.  '), 'Check parking first.');
  assert.equal(normalizeGuideBubbleText(''), '');
  const longText = 'A'.repeat(MAX_GUIDE_BUBBLE_CHARS + 20);
  const clamped = normalizeGuideBubbleText(longText);
  assert.equal(clamped.length, MAX_GUIDE_BUBBLE_CHARS);
  assert.ok(clamped.endsWith('…'));
});

test('shouldMirrorGuideCamel ensures every camel always points toward its card', () => {
  assert.equal(shouldMirrorGuideCamel('directions', 'right'), false);
  assert.equal(shouldMirrorGuideCamel('directions', 'left'), true);
  assert.equal(shouldMirrorGuideCamel('hoursCost', 'left'), false);
  assert.equal(shouldMirrorGuideCamel('hoursCost', 'right'), true);
  assert.equal(shouldMirrorGuideCamel('comfort', 'right'), false);
  assert.equal(shouldMirrorGuideCamel('policies', 'left'), false);
  assert.equal(shouldMirrorGuideCamel('shopping', 'right'), false);
  assert.equal(shouldMirrorGuideCamel('schedule', 'left'), false);
});

test('getStaggeredGridLayout flips desktop grid order between right and left', () => {
  const rightLayout = getStaggeredGridLayout('right');
  assert.equal(rightLayout.guideColClass, 'lg:col-span-3 lg:order-1');
  assert.equal(rightLayout.contentColClass, 'lg:col-span-9 lg:order-2');

  const leftLayout = getStaggeredGridLayout('left');
  assert.equal(leftLayout.contentColClass, 'lg:col-span-9 lg:order-1');
  assert.equal(leftLayout.guideColClass, 'lg:col-span-3 lg:order-2');
});

test('all sectionGuides descriptions across all 5 languages are helpful guidance bubbles', () => {
  for (const lang of LOCALES) {
    const ui = getPlaceUiCopy(lang);
    const entries = Object.entries(ui.sectionGuides);
    assert.ok(entries.length >= 10, `Expected sectionGuides entries for ${lang}`);

    for (const [key, value] of entries) {
      const normalized = normalizeGuideBubbleText(value);
      assert.ok(
        normalized.length >= 20 && normalized.length <= MAX_GUIDE_BUBBLE_CHARS,
        `[${lang}.${key}] "${value}" length ${normalized.length} out of bounds`
      );
    }
  }
});
