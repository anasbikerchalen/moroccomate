import test from 'node:test';
import assert from 'node:assert/strict';
import { listingsRegistry } from '../index';
import {
  hasListingTranslations,
  localizeListing,
  LISTING_TRANSLATIONS,
} from './index';
import { resolveEatWorries } from '../../utils/eatWorriesResolver';
import { adaptToStayListing, getStayOwnerAnswer } from '../../engine/stayAdapter';
import { buildPlaceFaqs } from '../../data/seo/faqEngine';
import { NON_DEFAULT_LANGS } from '../../utils/localeRouting';

test('agadir-eat has complete fr/es/de/ar translations for all 58 listings', () => {
  const listings = listingsRegistry['agadir-eat'] || [];
  assert.equal(listings.length, 58);

  const missing: string[] = [];
  for (const item of listings) {
    const id = String(item.id);
    if (!hasListingTranslations(id)) {
      missing.push(id);
      continue;
    }
    for (const lang of NON_DEFAULT_LANGS) {
      const tr = LISTING_TRANSLATIONS[id]?.[lang];
      assert.ok(tr, `Missing ${lang} entry for ${id}`);
      assert.ok(
        tr.description && tr.description.trim().length > 15,
        `Empty description for ${id} (${lang})`
      );
      assert.ok(
        tr.tip && tr.tip.trim().length > 10,
        `Empty tip for ${id} (${lang})`
      );
      assert.ok(
        Array.isArray(tr.pros) && tr.pros.length > 0,
        `Missing pros for ${id} (${lang})`
      );
      assert.ok(
        Array.isArray(tr.cons) && tr.cons.length > 0,
        `Missing cons for ${id} (${lang})`
      );
    }
  }

  assert.deepEqual(missing, []);
});

test('localizeListing overlays translated fields while preserving images, tones, and English fallback', () => {
  const listings = listingsRegistry['agadir-eat'] || [];
  const amsterdam = listings.find((l) => l.id === 'e-agadir-amsterdam-luxury');
  assert.ok(amsterdam, 'e-agadir-amsterdam-luxury exists');

  // English returns the exact reference untouched
  assert.equal(localizeListing(amsterdam, 'en'), amsterdam);

  // Untranslated ID falls back gracefully to original object
  const fake = { id: 'e-unknown-city-foo', description: 'English copy' };
  assert.equal(localizeListing(fake, 'fr'), fake);

  for (const lang of NON_DEFAULT_LANGS) {
    const localized = localizeListing(amsterdam, lang);
    assert.notEqual(localized.description, amsterdam.description);
    assert.notEqual(localized.tip, amsterdam.tip);
    assert.equal(localized._localizedLang, lang);
    assert.equal(localized.name, amsterdam.name);
    assert.equal(localized.pricePerPerson, amsterdam.pricePerPerson);

    // Worries preserve tone, tagColor, image, icon while translating text
    const origWorries = resolveEatWorries(amsterdam.worries || amsterdam.ui?.worries);
    const locWorries = resolveEatWorries(localized.worries || localized.ui?.worries);
    assert.ok(origWorries && locWorries);
    assert.equal(locWorries.length, origWorries.length);
    for (let i = 0; i < origWorries.length; i++) {
      assert.equal(locWorries[i].id, origWorries[i].id);
      assert.equal(locWorries[i].tone, origWorries[i].tone);
      assert.equal(locWorries[i].tagColor, origWorries[i].tagColor);
      assert.equal(locWorries[i].image, origWorries[i].image);
      assert.notEqual(locWorries[i].description, origWorries[i].description);
    }

    // FAQs render in target language
    const faqs = buildPlaceFaqs({
      listing: localized,
      category: 'food',
      cityLabel: 'Agadir',
      lang,
    });
    assert.ok(faqs.length > 0);
    assert.notEqual(faqs[0].question, amsterdam.faqs?.[0]?.question);
  }
});

test('agadir-sleep has complete fr/es/de/ar translations for all 41 stays and 7 menus', () => {
  const listings = listingsRegistry['agadir-sleep'] || [];
  assert.equal(listings.length, 41);

  const menuStayIds = new Set([
    'a-sleep-4',
    'a-sleep-6',
    'a-sleep-14',
    'a-sleep-21',
    'a-sleep-22',
    'a-sleep-23',
    'a-sleep-24',
  ]);

  const missing: string[] = [];
  for (const item of listings) {
    const id = String(item.id);
    if (!hasListingTranslations(id)) {
      missing.push(id);
      continue;
    }

    for (const lang of NON_DEFAULT_LANGS) {
      const tr = LISTING_TRANSLATIONS[id]?.[lang];
      assert.ok(tr, `Missing ${lang} entry for ${id}`);
      assert.ok(tr.description && tr.description.trim().length > 15, `Empty description for ${id} (${lang})`);
      assert.ok(tr.tip && tr.tip.trim().length > 10, `Empty tip for ${id} (${lang})`);
      assert.ok(tr.customStory && tr.customStory.trim().length > 15, `Empty customStory for ${id} (${lang})`);
      assert.ok(tr.locationSummary && tr.locationSummary.trim().length > 2, `Empty locationSummary for ${id} (${lang})`);
      assert.ok(tr.neighborhoodOverview && tr.neighborhoodOverview.trim().length > 10, `Empty neighborhoodOverview for ${id} (${lang})`);
      assert.ok(tr.cancellationPolicy && tr.cancellationPolicy.trim().length > 5, `Empty cancellationPolicy for ${id} (${lang})`);
      assert.ok(tr.childPolicy && tr.childPolicy.trim().length > 5, `Empty childPolicy for ${id} (${lang})`);
      assert.ok(Array.isArray(tr.pros) && tr.pros.length > 0, `Missing pros for ${id} (${lang})`);
      assert.ok(Array.isArray(tr.cons) && tr.cons.length > 0, `Missing cons for ${id} (${lang})`);
      assert.ok(tr.logistics?.checkIn && tr.logistics?.checkOut, `Missing logistics checkIn/Out for ${id} (${lang})`);
      assert.ok(tr.reviewHighlights && Object.keys(tr.reviewHighlights).length > 0, `Missing reviewHighlights for ${id} (${lang})`);

      const origRooms = Array.isArray(item.roomTypes) ? item.roomTypes : [];
      const trRooms = Array.isArray(tr.roomTypes) ? tr.roomTypes : [];
      assert.equal(trRooms.length, origRooms.length, `roomTypes length mismatch for ${id} (${lang})`);

      const origDistances = Array.isArray(item.neighborhoodDistances) ? item.neighborhoodDistances : [];
      const trDistances = Array.isArray(tr.neighborhoodDistances) ? tr.neighborhoodDistances : [];
      assert.equal(trDistances.length, origDistances.length, `neighborhoodDistances length mismatch for ${id} (${lang})`);

      if (menuStayIds.has(id)) {
        assert.ok(item.menu && tr.menu, `Missing menu translation for ${id} (${lang})`);
        const trSections = tr.menu.sections ?? [];
        assert.equal(
          trSections.length,
          item.menu.sections.length,
          `Menu sections count mismatch for ${id} (${lang})`
        );
        for (let s = 0; s < item.menu.sections.length; s++) {
          const origSec = item.menu.sections[s];
          const trSec = trSections[s]!;
          const trItems = trSec.items ?? [];
          assert.equal(trSec.id, origSec.id, `Menu section id mismatch for ${id} (${lang})`);
          assert.ok(trSec.title && trSec.title.trim().length > 0, `Empty menu section title for ${id} (${lang})`);
          assert.equal(trItems.length, origSec.items.length, `Menu items count mismatch in ${origSec.id} for ${id} (${lang})`);
          for (let k = 0; k < origSec.items.length; k++) {
            const trItem = trItems[k];
            assert.ok(trItem, `Missing menu item ${k} for ${id} (${lang})`);
            assert.equal(trItem.id, origSec.items[k].id, `Menu item id mismatch for ${id} (${lang})`);
            assert.ok((trItem.name ?? '').trim().length > 0, `Empty menu item name for ${id} (${lang})`);
          }
        }
      }
    }
  }

  assert.deepEqual(missing, []);
});

test('localizeListing and stayAdapter work across fr/es/de/ar for Agadir stays and menus', () => {
  const listings = listingsRegistry['agadir-sleep'] || [];
  const viewAgadir = listings.find((l) => l.id === 'a-sleep-4');
  const oceanStudio = listings.find((l) => l.id === 'a-sleep-28');
  assert.ok(viewAgadir, 'a-sleep-4 exists');
  assert.ok(oceanStudio, 'a-sleep-28 exists');

  assert.equal(localizeListing(viewAgadir, 'en'), viewAgadir);
  const enAdaptedStudio = adaptToStayListing(oceanStudio, 'en');

  for (const lang of NON_DEFAULT_LANGS) {
    const locMenuStay = localizeListing(viewAgadir, lang);
    assert.equal(locMenuStay._localizedLang, lang);
    assert.equal(locMenuStay.name, viewAgadir.name);
    assert.equal(locMenuStay.pricePerNight, viewAgadir.pricePerNight);
    assert.equal(locMenuStay.neighborhood, viewAgadir.neighborhood);
    assert.deepEqual(locMenuStay.coordinates, viewAgadir.coordinates);
    assert.notEqual(locMenuStay.description, viewAgadir.description);
    assert.equal(locMenuStay.menu._localizedLang, lang);
    assert.equal(locMenuStay.menu.sections[0].items[0].price, viewAgadir.menu.sections[0].items[0].price);
    assert.notEqual(locMenuStay.menu.sections[0].title, viewAgadir.menu.sections[0].title);

    const locRoomStay = localizeListing(oceanStudio, lang);
    const adapted = adaptToStayListing(locRoomStay, lang);
    assert.ok(adapted.room_details.room_name.length > 0);
    assert.equal(adapted.room_details.beds.length, enAdaptedStudio.room_details.beds.length);
    assert.equal(adapted.room_details.beds[0].bed_type, enAdaptedStudio.room_details.beds[0].bed_type);
    assert.equal(adapted.room_details.beds[0].quantity, enAdaptedStudio.room_details.beds[0].quantity);
    assert.equal(adapted.room_details.beds[1].quantity, enAdaptedStudio.room_details.beds[1].quantity);
    if (lang === 'es' || lang === 'de') {
      assert.ok(['Twin', 'Single'].includes(adapted.room_details.beds[1].bed_type));
    } else {
      assert.equal(adapted.room_details.beds[1].bed_type, enAdaptedStudio.room_details.beds[1].bed_type);
    }
    assert.notEqual(adapted.policies.cancellation.policy_summary, oceanStudio.cancellationPolicy);

    const ownerAnswer = getStayOwnerAnswer(locRoomStay, lang);
    assert.ok(ownerAnswer.length > 10);

    const faqs = buildPlaceFaqs({
      listing: locRoomStay,
      category: 'sleep',
      cityLabel: 'Agadir',
      lang,
    });
    assert.ok(faqs.length > 0);
  }
});

test('Marrakech sleep translations cover registered stays across fr/es/de/ar with full Agadir parity', () => {
  const listings = listingsRegistry['marrakech-sleep'] || [];
  assert.equal(listings.length, 68);

  const translatedListings = listings.filter((item) => hasListingTranslations(String(item.id)));
  assert.equal(
    translatedListings.length,
    68,
    `Expected all 68 translated Marrakech stays, got ${translatedListings.length}`
  );

  for (const item of translatedListings) {
    const id = String(item.id);
    const enAdapted = adaptToStayListing(item, 'en');

    for (const lang of NON_DEFAULT_LANGS) {
      const tr = LISTING_TRANSLATIONS[id]?.[lang];
      assert.ok(tr, `Missing ${lang} entry for ${id}`);
      assert.ok(tr.description && tr.description.trim().length > 15, `Empty description for ${id} (${lang})`);
      assert.ok(tr.tip && tr.tip.trim().length > 10, `Empty tip for ${id} (${lang})`);
      assert.ok(tr.customStory && tr.customStory.trim().length > 15, `Empty customStory for ${id} (${lang})`);
      assert.ok(tr.locationSummary && tr.locationSummary.trim().length > 2, `Empty locationSummary for ${id} (${lang})`);
      assert.ok(tr.neighborhoodOverview && tr.neighborhoodOverview.trim().length > 10, `Empty neighborhoodOverview for ${id} (${lang})`);
      assert.ok(tr.cancellationPolicy && tr.cancellationPolicy.trim().length > 5, `Empty cancellationPolicy for ${id} (${lang})`);
      assert.ok(tr.childPolicy && tr.childPolicy.trim().length > 5, `Empty childPolicy for ${id} (${lang})`);
      assert.ok(Array.isArray(tr.pros) && tr.pros.length > 0, `Missing pros for ${id} (${lang})`);
      assert.ok(Array.isArray(tr.cons) && tr.cons.length > 0, `Missing cons for ${id} (${lang})`);
      assert.ok(tr.logistics?.checkIn && tr.logistics?.checkOut, `Missing logistics checkIn/Out for ${id} (${lang})`);
      if (item.logistics?.airportTransfer) {
        assert.ok(tr.logistics?.airportTransfer && tr.logistics.airportTransfer.trim().length > 3, `Missing airportTransfer for ${id} (${lang})`);
      }
      assert.ok(tr.reviewHighlights && Object.keys(tr.reviewHighlights).length > 0, `Missing reviewHighlights for ${id} (${lang})`);

      const origRooms = Array.isArray(item.roomTypes) ? item.roomTypes : [];
      const trRooms = Array.isArray(tr.roomTypes) ? tr.roomTypes : [];
      assert.equal(trRooms.length, origRooms.length, `roomTypes length mismatch for ${id} (${lang})`);

      const origDistances = Array.isArray(item.neighborhoodDistances) ? item.neighborhoodDistances : [];
      const trDistances = Array.isArray(tr.neighborhoodDistances) ? tr.neighborhoodDistances : [];
      assert.equal(trDistances.length, origDistances.length, `neighborhoodDistances length mismatch for ${id} (${lang})`);

      const localized = localizeListing(item, lang);
      assert.equal(localized.name, item.name);
      assert.equal(localized.address, item.address);
      assert.equal(localized.neighborhood, item.neighborhood);
      assert.equal(localized.pricePerNight, item.pricePerNight);

      const adapted = adaptToStayListing(localized, lang);
      assert.equal(
        adapted.room_details.beds.length,
        enAdapted.room_details.beds.length,
        `Bed count mismatch for ${id} (${lang}): ${JSON.stringify(adapted.room_details.beds)} vs ${JSON.stringify(enAdapted.room_details.beds)}`
      );
      assert.ok(getStayOwnerAnswer(localized, lang).length > 10);
      assert.ok(buildPlaceFaqs({ listing: localized, category: 'sleep', cityLabel: 'Marrakech', lang }).length > 0);
    }
  }
});

test('Casablanca sleep translations cover all 31 stays across fr/es/de/ar with full parity', () => {
  const listings = listingsRegistry['casablanca-sleep'] || [];
  assert.equal(listings.length, 31);

  const translatedListings = listings.filter((item) => hasListingTranslations(String(item.id)));
  assert.equal(
    translatedListings.length,
    31,
    `Expected all 31 translated Casablanca stays, got ${translatedListings.length}`
  );

  for (const item of translatedListings) {
    const id = String(item.id);
    const enAdapted = adaptToStayListing(item, 'en');

    for (const lang of NON_DEFAULT_LANGS) {
      const tr = LISTING_TRANSLATIONS[id]?.[lang];
      assert.ok(tr, `Missing ${lang} entry for ${id}`);
      assert.ok(tr.description && tr.description.trim().length > 15, `Empty description for ${id} (${lang})`);
      assert.ok(tr.tip && tr.tip.trim().length > 10, `Empty tip for ${id} (${lang})`);
      assert.ok(tr.customStory && tr.customStory.trim().length > 15, `Empty customStory for ${id} (${lang})`);
      assert.ok(tr.locationSummary && tr.locationSummary.trim().length > 2, `Empty locationSummary for ${id} (${lang})`);
      assert.ok(tr.neighborhoodOverview && tr.neighborhoodOverview.trim().length > 10, `Empty neighborhoodOverview for ${id} (${lang})`);
      assert.ok(tr.cancellationPolicy && tr.cancellationPolicy.trim().length > 5, `Empty cancellationPolicy for ${id} (${lang})`);
      assert.ok(tr.childPolicy && tr.childPolicy.trim().length > 5, `Empty childPolicy for ${id} (${lang})`);
      assert.ok(Array.isArray(tr.pros) && tr.pros.length > 0, `Missing pros for ${id} (${lang})`);
      assert.ok(Array.isArray(tr.cons) && tr.cons.length > 0, `Missing cons for ${id} (${lang})`);
      assert.ok(tr.logistics?.checkIn && tr.logistics?.checkOut, `Missing logistics checkIn/Out for ${id} (${lang})`);
      if (item.logistics?.airportTransfer) {
        assert.ok(tr.logistics?.airportTransfer && tr.logistics.airportTransfer.trim().length > 3, `Missing airportTransfer for ${id} (${lang})`);
      }
      assert.ok(tr.reviewHighlights && Object.keys(tr.reviewHighlights).length > 0, `Missing reviewHighlights for ${id} (${lang})`);

      const origRooms = Array.isArray(item.roomTypes) ? item.roomTypes : [];
      const trRooms = Array.isArray(tr.roomTypes) ? tr.roomTypes : [];
      assert.equal(trRooms.length, origRooms.length, `roomTypes length mismatch for ${id} (${lang})`);

      const origDistances = Array.isArray(item.neighborhoodDistances) ? item.neighborhoodDistances : [];
      const trDistances = Array.isArray(tr.neighborhoodDistances) ? tr.neighborhoodDistances : [];
      assert.equal(trDistances.length, origDistances.length, `neighborhoodDistances length mismatch for ${id} (${lang})`);

      const localized = localizeListing(item, lang);
      assert.equal(localized.name, item.name);
      assert.equal(localized.address, item.address);
      assert.equal(localized.neighborhood, item.neighborhood);
      assert.equal(localized.pricePerNight, item.pricePerNight);

      const adapted = adaptToStayListing(localized, lang);
      assert.equal(
        adapted.room_details.beds.length,
        enAdapted.room_details.beds.length,
        `Bed count mismatch for ${id} (${lang}): ${JSON.stringify(adapted.room_details.beds)} vs ${JSON.stringify(enAdapted.room_details.beds)}`
      );
      assert.ok(getStayOwnerAnswer(localized, lang).length > 10);
      assert.ok(buildPlaceFaqs({ listing: localized, category: 'sleep', cityLabel: 'Casablanca', lang }).length > 0);
    }
  }
});

test('Chefchaouen sleep translations cover all 30 stays across fr/es/de/ar with full parity', () => {
  const listings = listingsRegistry['chefchaouen-sleep'] || [];
  assert.equal(listings.length, 30);

  const translatedListings = listings.filter((item) => hasListingTranslations(String(item.id)));
  assert.equal(
    translatedListings.length,
    30,
    `Expected all 30 translated Chefchaouen stays, got ${translatedListings.length}`
  );

  for (const item of translatedListings) {
    const id = String(item.id);
    const enAdapted = adaptToStayListing(item, 'en');

    for (const lang of NON_DEFAULT_LANGS) {
      const tr = LISTING_TRANSLATIONS[id]?.[lang];
      assert.ok(tr, `Missing ${lang} entry for ${id}`);
      assert.ok(tr.description && tr.description.trim().length > 15, `Empty description for ${id} (${lang})`);
      assert.ok(tr.tip && tr.tip.trim().length > 10, `Empty tip for ${id} (${lang})`);
      assert.ok(tr.customStory && tr.customStory.trim().length > 15, `Empty customStory for ${id} (${lang})`);
      assert.ok(tr.locationSummary && tr.locationSummary.trim().length > 2, `Empty locationSummary for ${id} (${lang})`);
      assert.ok(tr.neighborhoodOverview && tr.neighborhoodOverview.trim().length > 10, `Empty neighborhoodOverview for ${id} (${lang})`);
      assert.ok(tr.cancellationPolicy && tr.cancellationPolicy.trim().length > 5, `Empty cancellationPolicy for ${id} (${lang})`);
      assert.ok(tr.childPolicy && tr.childPolicy.trim().length > 5, `Empty childPolicy for ${id} (${lang})`);
      assert.ok(Array.isArray(tr.pros) && tr.pros.length > 0, `Missing pros for ${id} (${lang})`);
      assert.ok(Array.isArray(tr.cons) && tr.cons.length > 0, `Missing cons for ${id} (${lang})`);
      assert.ok(tr.logistics?.checkIn && tr.logistics?.checkOut, `Missing logistics checkIn/Out for ${id} (${lang})`);
      if (item.logistics?.airportTransfer) {
        assert.ok(tr.logistics?.airportTransfer && tr.logistics.airportTransfer.trim().length > 3, `Missing airportTransfer for ${id} (${lang})`);
      }
      assert.ok(tr.reviewHighlights && Object.keys(tr.reviewHighlights).length > 0, `Missing reviewHighlights for ${id} (${lang})`);

      const origRooms = Array.isArray(item.roomTypes) ? item.roomTypes : [];
      const trRooms = Array.isArray(tr.roomTypes) ? tr.roomTypes : [];
      assert.equal(trRooms.length, origRooms.length, `roomTypes length mismatch for ${id} (${lang})`);

      const origDistances = Array.isArray(item.neighborhoodDistances) ? item.neighborhoodDistances : [];
      const trDistances = Array.isArray(tr.neighborhoodDistances) ? tr.neighborhoodDistances : [];
      assert.equal(trDistances.length, origDistances.length, `neighborhoodDistances length mismatch for ${id} (${lang})`);

      const localized = localizeListing(item, lang);
      assert.equal(localized.name, item.name);
      assert.equal(localized.address, item.address);
      assert.equal(localized.neighborhood, item.neighborhood);
      assert.equal(localized.pricePerNight, item.pricePerNight);

      const adapted = adaptToStayListing(localized, lang);
      assert.equal(
        adapted.room_details.beds.length,
        enAdapted.room_details.beds.length,
        `Bed count mismatch for ${id} (${lang}): ${JSON.stringify(adapted.room_details.beds)} vs ${JSON.stringify(enAdapted.room_details.beds)}`
      );
      assert.ok(getStayOwnerAnswer(localized, lang).length > 10);
      assert.ok(buildPlaceFaqs({ listing: localized, category: 'sleep', cityLabel: 'Chefchaouen', lang }).length > 0);
    }
  }
});

test('Fes sleep translations cover all 28 stays across fr/es/de/ar with full parity', () => {
  const listings = listingsRegistry['fes-sleep'] || [];
  assert.equal(listings.length, 28);

  const translatedListings = listings.filter((item) => hasListingTranslations(String(item.id)));
  assert.equal(
    translatedListings.length,
    28,
    `Expected all 28 translated Fes stays, got ${translatedListings.length}`
  );

  for (const item of translatedListings) {
    const id = String(item.id);
    const enAdapted = adaptToStayListing(item, 'en');

    for (const lang of NON_DEFAULT_LANGS) {
      const tr = LISTING_TRANSLATIONS[id]?.[lang];
      assert.ok(tr, `Missing ${lang} entry for ${id}`);
      assert.ok(tr.description && tr.description.trim().length > 15, `Empty description for ${id} (${lang})`);
      assert.ok(tr.tip && tr.tip.trim().length > 10, `Empty tip for ${id} (${lang})`);
      assert.ok(tr.customStory && tr.customStory.trim().length > 15, `Empty customStory for ${id} (${lang})`);
      assert.ok(tr.locationSummary && tr.locationSummary.trim().length > 2, `Empty locationSummary for ${id} (${lang})`);
      assert.ok(tr.neighborhoodOverview && tr.neighborhoodOverview.trim().length > 10, `Empty neighborhoodOverview for ${id} (${lang})`);
      assert.ok(tr.cancellationPolicy && tr.cancellationPolicy.trim().length > 5, `Empty cancellationPolicy for ${id} (${lang})`);
      assert.ok(tr.childPolicy && tr.childPolicy.trim().length > 5, `Empty childPolicy for ${id} (${lang})`);
      assert.ok(Array.isArray(tr.pros) && tr.pros.length > 0, `Missing pros for ${id} (${lang})`);
      assert.ok(Array.isArray(tr.cons) && tr.cons.length > 0, `Missing cons for ${id} (${lang})`);
      assert.ok(tr.logistics?.checkIn && tr.logistics?.checkOut, `Missing logistics checkIn/Out for ${id} (${lang})`);
      if (item.logistics?.airportTransfer) {
        assert.ok(tr.logistics?.airportTransfer && tr.logistics.airportTransfer.trim().length > 3, `Missing airportTransfer for ${id} (${lang})`);
      }
      assert.ok(tr.reviewHighlights && Object.keys(tr.reviewHighlights).length > 0, `Missing reviewHighlights for ${id} (${lang})`);

      const origRooms = Array.isArray(item.roomTypes) ? item.roomTypes : [];
      const trRooms = Array.isArray(tr.roomTypes) ? tr.roomTypes : [];
      assert.equal(trRooms.length, origRooms.length, `roomTypes length mismatch for ${id} (${lang})`);

      const origDistances = Array.isArray(item.neighborhoodDistances) ? item.neighborhoodDistances : [];
      const trDistances = Array.isArray(tr.neighborhoodDistances) ? tr.neighborhoodDistances : [];
      assert.equal(trDistances.length, origDistances.length, `neighborhoodDistances length mismatch for ${id} (${lang})`);

      const localized = localizeListing(item, lang);
      assert.equal(localized.name, item.name);
      assert.equal(localized.address, item.address);
      assert.equal(localized.neighborhood, item.neighborhood);
      assert.equal(localized.pricePerNight, item.pricePerNight);

      const adapted = adaptToStayListing(localized, lang);
      assert.equal(
        adapted.room_details.beds.length,
        enAdapted.room_details.beds.length,
        `Bed count mismatch for ${id} (${lang}): ${JSON.stringify(adapted.room_details.beds)} vs ${JSON.stringify(enAdapted.room_details.beds)}`
      );
      assert.ok(getStayOwnerAnswer(localized, lang).length > 10);
      assert.ok(buildPlaceFaqs({ listing: localized, category: 'sleep', cityLabel: 'Fes', lang }).length > 0);
    }
  }
});

test('Tangier sleep translations cover all 30 stays across fr/es/de/ar with full parity', () => {
  const listings = listingsRegistry['tangier-sleep'] || [];
  assert.equal(listings.length, 30);

  const translatedListings = listings.filter((item) => hasListingTranslations(String(item.id)));
  assert.equal(
    translatedListings.length,
    30,
    `Expected all 30 translated Tangier stays, got ${translatedListings.length}`
  );

  for (const item of translatedListings) {
    const id = String(item.id);
    const enAdapted = adaptToStayListing(item, 'en');

    for (const lang of NON_DEFAULT_LANGS) {
      const tr = LISTING_TRANSLATIONS[id]?.[lang];
      assert.ok(tr, `Missing ${lang} entry for ${id}`);
      assert.ok(tr.description && tr.description.trim().length > 15, `Empty description for ${id} (${lang})`);
      assert.ok(tr.tip && tr.tip.trim().length > 10, `Empty tip for ${id} (${lang})`);
      assert.ok(tr.customStory && tr.customStory.trim().length > 15, `Empty customStory for ${id} (${lang})`);
      assert.ok(tr.locationSummary && tr.locationSummary.trim().length > 2, `Empty locationSummary for ${id} (${lang})`);
      assert.ok(tr.neighborhoodOverview && tr.neighborhoodOverview.trim().length > 10, `Empty neighborhoodOverview for ${id} (${lang})`);
      assert.ok(tr.cancellationPolicy && tr.cancellationPolicy.trim().length > 5, `Empty cancellationPolicy for ${id} (${lang})`);
      assert.ok(tr.childPolicy && tr.childPolicy.trim().length > 5, `Empty childPolicy for ${id} (${lang})`);
      assert.ok(Array.isArray(tr.pros) && tr.pros.length > 0, `Missing pros for ${id} (${lang})`);
      assert.ok(Array.isArray(tr.cons) && tr.cons.length > 0, `Missing cons for ${id} (${lang})`);
      assert.ok(tr.logistics?.checkIn && tr.logistics?.checkOut, `Missing logistics checkIn/Out for ${id} (${lang})`);
      if (item.logistics?.airportTransfer) {
        assert.ok(tr.logistics?.airportTransfer && tr.logistics.airportTransfer.trim().length > 3, `Missing airportTransfer for ${id} (${lang})`);
      }
      assert.ok(tr.reviewHighlights && Object.keys(tr.reviewHighlights).length > 0, `Missing reviewHighlights for ${id} (${lang})`);

      const origRooms = Array.isArray(item.roomTypes) ? item.roomTypes : [];
      const trRooms = Array.isArray(tr.roomTypes) ? tr.roomTypes : [];
      assert.equal(trRooms.length, origRooms.length, `roomTypes length mismatch for ${id} (${lang})`);

      const origDistances = Array.isArray(item.neighborhoodDistances) ? item.neighborhoodDistances : [];
      const trDistances = Array.isArray(tr.neighborhoodDistances) ? tr.neighborhoodDistances : [];
      assert.equal(trDistances.length, origDistances.length, `neighborhoodDistances length mismatch for ${id} (${lang})`);

      const localized = localizeListing(item, lang);
      assert.equal(localized.name, item.name);
      assert.equal(localized.address, item.address);
      assert.equal(localized.neighborhood, item.neighborhood);
      assert.equal(localized.pricePerNight, item.pricePerNight);

      const adapted = adaptToStayListing(localized, lang);
      assert.equal(
        adapted.room_details.beds.length,
        enAdapted.room_details.beds.length,
        `Bed count mismatch for ${id} (${lang}): ${JSON.stringify(adapted.room_details.beds)} vs ${JSON.stringify(enAdapted.room_details.beds)}`
      );
      assert.ok(getStayOwnerAnswer(localized, lang).length > 10);
      assert.ok(buildPlaceFaqs({ listing: localized, category: 'sleep', cityLabel: 'Tangier', lang }).length > 0);
    }
  }
});

test('hasPlaceRouteTranslations matches hasListingTranslations across every registered place', async () => {
  const { getAllPlacePages } = await import('../placeRoutes');
  const { hasPlaceRouteTranslations } = await import('./availability');
  const pages = getAllPlacePages();
  assert.ok(pages.length > 0);
  for (const page of pages) {
    assert.equal(
      hasPlaceRouteTranslations(page.city, page.category),
      hasListingTranslations(page.listing?.id),
      `Translation availability drift for ${page.city}:${page.category}:${page.slug}`
    );
  }
});





