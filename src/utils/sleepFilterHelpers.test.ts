import test from 'node:test';
import assert from 'node:assert/strict';
import {
  getStayNightlyMad,
  getUnifiedItemRating,
  matchesStayBudgetTier,
  matchesStayFamilyFriendly,
  matchesStayHiddenGem,
  matchesStayWorkspace,
} from './sleepFilterHelpers';
import { agadirSleep } from '../listings/sleep/agadir.sleep';
import { marrakechSleep } from '../listings/sleep/marrakech.sleep';

test('sleep budget tiers partition real stays by MAD/night without overlap', () => {
  const stays = [...agadirSleep, ...marrakechSleep];
  for (const s of stays) {
    const mad = getStayNightlyMad(s);
    if (mad > 0) {
      const matched = ['price-budget', 'price-mid', 'price-premium'].filter((tier) =>
        matchesStayBudgetTier(s, tier)
      );
      assert.equal(matched.length, 1, `Stay ${s.id} (${mad} MAD) matched ${matched.join(',')}`);
    }
  }
  assert.ok(stays.some((s) => matchesStayBudgetTier(s, 'price-budget')));
  assert.ok(stays.some((s) => matchesStayBudgetTier(s, 'price-mid')));
  assert.ok(stays.some((s) => matchesStayBudgetTier(s, 'price-premium')));
});

test('family, workspace, and hidden gem helpers match real stay fields', () => {
  const familyMock = { id: 'f1', kidsStayFree: true, groupTypes: ['family'] };
  assert.equal(matchesStayFamilyFriendly(familyMock), true);
  assert.equal(matchesStayFamilyFriendly({ id: 'f2', kidsStayFree: false, groupTypes: ['solo'] }), false);

  assert.equal(matchesStayWorkspace({ id: 'w1', hasWorkspace: true }), true);
  assert.equal(matchesStayWorkspace({ id: 'w2', hasWorkspace: false, roomFeatures: ['workspace'] }), true);
  assert.equal(matchesStayWorkspace({ id: 'w3', hasWorkspace: false, amenities: ['wifi'] }), false);

  assert.equal(matchesStayHiddenGem({ id: 'h1', isHiddenGem: true }), true);
  assert.equal(matchesStayHiddenGem({ id: 'h2', isHiddenGem: false }), false);
});

test('unified item rating falls back cleanly to Booking.com and Tripadvisor', () => {
  assert.equal(getUnifiedItemRating({ googleRating: 4.5, bookingRating: 4.2 }), 4.5);
  assert.equal(getUnifiedItemRating({ bookingRating: 4.4 }), 4.4);
  assert.equal(getUnifiedItemRating({ tripadvisorRating: 4.1 }), 4.1);
  assert.equal(getUnifiedItemRating({}), 0);
});
