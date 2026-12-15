import test from 'node:test';
import assert from 'node:assert/strict';
import { agadirSleep } from '../listings/sleep/agadir.sleep';
import { fesSleep } from '../listings/sleep/fes.sleep';
import { taghazoutSleep } from '../listings/sleep/taghazout.sleep';
import { tangierSleep } from '../listings/sleep/tangier.sleep';
import { getListings } from '../listings';
import { adaptToStayListing } from '../engine/stayAdapter';
import {
  buildBookingComSearchUrl,
  getStayAffiliateBookingUrl,
  isOtaBookingUrl,
} from './stayAffiliate';

test('all 41 agadirSleep listings have valid booking.com affiliateLinks', () => {
  assert.equal(agadirSleep.length, 41);

  for (const item of agadirSleep) {
    const url = item.affiliateLinks?.bookingCom;
    assert.ok(url, `Missing affiliateLinks.bookingCom on ${item.id} (${item.name})`);
    assert.ok(
      url.startsWith('https://www.booking.com/'),
      `Invalid Booking.com domain on ${item.id}: ${url}`
    );
    assert.ok(
      !url.includes('/goto?url=') && !url.includes('google.com/search'),
      `Unwanted redirect URL on ${item.id}: ${url}`
    );
    assert.equal(isOtaBookingUrl(url), true);
  }
});

test('taghazoutSleep verified booking.com links are valid direct hotel pages or clean searches', () => {
  assert.equal(taghazoutSleep.length, 32);

  let directPropertyCount = 0;
  for (const item of taghazoutSleep) {
    const explicit = item.affiliateLinks?.bookingCom;
    if (explicit) {
      assert.ok(
        explicit.startsWith('https://www.booking.com/'),
        `Invalid Booking.com URL on ${item.id}: ${explicit}`
      );
      if (explicit.includes('/hotel/ma/')) {
        directPropertyCount += 1;
      }
    }

    const adapted = adaptToStayListing(item, 'en');
    const resolved = getStayAffiliateBookingUrl(item, adapted, {
      checkin: '2026-12-20',
      checkout: '2026-12-24',
      adults: 2,
      rooms: 1,
    });

    assert.ok(resolved.startsWith('https://www.booking.com/'));
    assert.ok(resolved.includes('checkin=2026-12-20'));
    assert.ok(resolved.includes('checkout=2026-12-24'));
    assert.ok(resolved.includes('group_adults=2'));
    assert.ok(resolved.includes('no_rooms=1'));
  }

  assert.equal(directPropertyCount, 23);
});

test('every (agadir, stay) listing resolves to a Stay22-monetizable Booking.com URL', () => {
  const allAgadirStay = getListings('agadir', 'sleep');
  assert.equal(allAgadirStay.length, 85);

  for (const item of allAgadirStay) {
    const adapted = adaptToStayListing(item, 'en');
    const resolved = getStayAffiliateBookingUrl(item, adapted);
    assert.ok(
      resolved.startsWith('https://www.booking.com/'),
      `Expected booking.com URL for ${item.id}, got ${resolved}`
    );
  }
});

test('all 28 fesSleep listings have valid booking.com affiliateLinks and resolve for Stay22', () => {
  assert.equal(fesSleep.length, 28);

  for (const item of fesSleep) {
    const url = item.affiliateLinks?.bookingCom;
    assert.ok(url, `Missing affiliateLinks.bookingCom on ${item.id} (${item.name})`);
    assert.ok(
      url.startsWith('https://www.booking.com/hotel/ma/'),
      `Invalid Booking.com property URL on ${item.id}: ${url}`
    );
    assert.ok(
      !url.includes('/goto?url=') && !url.includes('google.com/search'),
      `Unwanted redirect URL on ${item.id}: ${url}`
    );
    assert.equal(isOtaBookingUrl(url), true);

    const adapted = adaptToStayListing(item, 'en');
    const resolved = getStayAffiliateBookingUrl(item, adapted, {
      checkin: '2026-12-20',
      checkout: '2026-12-24',
      adults: 2,
      rooms: 1,
    });

    assert.ok(resolved.startsWith('https://www.booking.com/hotel/ma/'));
    assert.ok(resolved.includes('checkin=2026-12-20'));
    assert.ok(resolved.includes('checkout=2026-12-24'));
    assert.ok(resolved.includes('group_adults=2'));
    assert.ok(resolved.includes('no_rooms=1'));
  }
});

test('all 30 tangierSleep listings have valid booking.com affiliateLinks (24 direct + 6 clean searches) and resolve for Stay22', () => {
  assert.equal(tangierSleep.length, 30);

  let directPropertyCount = 0;
  for (const item of tangierSleep) {
    const url = item.affiliateLinks?.bookingCom;
    assert.ok(url, `Missing affiliateLinks.bookingCom on ${item.id} (${item.name})`);
    assert.ok(
      url.startsWith('https://www.booking.com/'),
      `Invalid Booking.com domain on ${item.id}: ${url}`
    );
    assert.ok(
      !url.includes('/goto?url=') && !url.includes('google.com/search'),
      `Unwanted redirect URL on ${item.id}: ${url}`
    );
    assert.equal(isOtaBookingUrl(url), true);
    if (url.includes('/hotel/ma/')) {
      directPropertyCount += 1;
    }

    const adapted = adaptToStayListing(item, 'en');
    const resolved = getStayAffiliateBookingUrl(item, adapted, {
      checkin: '2026-12-20',
      checkout: '2026-12-24',
      adults: 2,
      rooms: 1,
    });

    assert.ok(resolved.startsWith('https://www.booking.com/'));
    assert.ok(resolved.includes('checkin=2026-12-20'));
    assert.ok(resolved.includes('checkout=2026-12-24'));
    assert.ok(resolved.includes('group_adults=2'));
    assert.ok(resolved.includes('no_rooms=1'));
  }

  assert.equal(directPropertyCount, 24);
});

test('buildBookingComSearchUrl constructs encoded property search fallback', () => {
  const url = buildBookingComSearchUrl('SunDesk', 'Taghazout', {
    checkin: '2026-12-21',
    adults: 1,
  });
  assert.ok(url.startsWith('https://www.booking.com/searchresults.html?ss='));
  assert.ok(url.includes('SunDesk'));
  assert.ok(url.includes('checkin=2026-12-21'));
  assert.ok(url.includes('group_adults=1'));
});
