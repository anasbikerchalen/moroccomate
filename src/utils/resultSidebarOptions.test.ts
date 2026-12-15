import test from 'node:test';
import assert from 'node:assert/strict';
import {
  countActiveResultControls,
  formatListingTypeDisplay,
  getSidebarQuickFilters,
  isSidebarQuickFilterActive,
  normalizeResultCategory,
} from './resultSidebarOptions';

test('normalizeResultCategory maps aliases across all 4 categories', () => {
  assert.equal(normalizeResultCategory('eat'), 'food');
  assert.equal(normalizeResultCategory('food'), 'food');
  assert.equal(normalizeResultCategory('stay'), 'sleep');
  assert.equal(normalizeResultCategory('sleep'), 'sleep');
  assert.equal(normalizeResultCategory('shop'), 'shopping');
  assert.equal(normalizeResultCategory('shopping'), 'shopping');
  assert.equal(normalizeResultCategory('things-to-do'), 'things-to-do');
  assert.equal(normalizeResultCategory('things'), 'things-to-do');
});

test('getSidebarQuickFilters provides compact, non-empty category-tailored options', () => {
  const categories = ['food', 'sleep', 'things-to-do', 'shopping'] as const;
  for (const cat of categories) {
    const opts = getSidebarQuickFilters(cat);
    assert.ok(opts.length >= 5 && opts.length <= 7, `Unexpected option count for ${cat}: ${opts.length}`);
    const ids = new Set(opts.map((o) => o.id));
    assert.equal(ids.size, opts.length, `Duplicate option ids in ${cat}`);
  }
  assert.ok(getSidebarQuickFilters('sleep').some((o) => o.filterKey === 'hasPool'));
  assert.ok(getSidebarQuickFilters('food').some((o) => o.filterKey === 'isHalal'));
  assert.ok(getSidebarQuickFilters('shopping').some((o) => o.filterKey === 'isFixedPrice'));
  assert.ok(getSidebarQuickFilters('things-to-do').some((o) => o.vibeTag === 'guided'));
});

test('isSidebarQuickFilterActive detects both boolean flags and vibe tags', () => {
  const foodOpts = getSidebarQuickFilters('food');
  const halalOpt = foodOpts.find((o) => o.id === 'halal')!;
  const rooftopOpt = foodOpts.find((o) => o.id === 'rooftop')!;

  assert.equal(isSidebarQuickFilterActive(halalOpt, { isHalal: true, vibes: [] }), true);
  assert.equal(isSidebarQuickFilterActive(halalOpt, { isHalal: false, vibes: [] }), false);
  assert.equal(isSidebarQuickFilterActive(rooftopOpt, { vibes: ['rooftop'] }), true);
  assert.equal(isSidebarQuickFilterActive(rooftopOpt, { vibes: ['quiet'] }), false);
});

test('countActiveResultControls sums manual filters, quiz answers, and active intent', () => {
  assert.equal(countActiveResultControls({ activeFilterCount: 2, quizAnswerCount: 3, hasActiveIntent: true }), 6);
  assert.equal(countActiveResultControls({ activeFilterCount: 0, quizAnswerCount: 0, hasActiveIntent: false }), 0);
});

test('formatListingTypeDisplay replaces underscores and hyphens cleanly', () => {
  assert.equal(formatListingTypeDisplay('souk_stall', 'Shop'), 'souk stall');
  assert.equal(formatListingTypeDisplay('fine-dining', 'Dining Spot'), 'fine dining');
  assert.equal(formatListingTypeDisplay('', 'Attraction'), 'Attraction');
});
