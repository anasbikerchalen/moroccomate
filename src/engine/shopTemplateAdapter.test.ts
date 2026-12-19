import test from 'node:test';
import assert from 'node:assert/strict';
import { adaptToTemplateShop } from './shopTemplateAdapter';
import { enrichShopTags, getShopDomain } from './shopTagRules';
import { computeHeroRatingsAndAspects, extractHeroPlaceTypes, getHeroCategoryCopy } from '../utils/listingHeroAspects';
import type { AppLanguage } from '../utils/localeRouting';
import type { ShopListing } from '../listings/types';

const ARTISAN_SHOP_FIXTURE: ShopListing = {
  id: 'shop-adapter-artisan',
  city: 'fes',
  category: 'shopping',
  name: 'Ain Nokbi Zellige & Pottery Cooperative',
  type: 'cooperative',
  neighborhood: 'Medina',
  googleMapsUrl: 'https://maps.google.com/?q=Ain+Nokbi+Fes',
  address: 'Route Ain Nokbi, Medina, Fes',
  description: 'Historic kiln collective crafting hand-chiseled Fes zellige mosaics and cobalt platters.',
  priceLevel: 'mid-range',
  pricingModel: 'fixed',
  isVerified: true,
  hasNoPressure: true,
  workshopVisitable: true,
  productCategories: ['ceramics', 'zellige'],
  paymentMethods: ['cash', 'visa'],
  authenticitySeals: ['zellige_de_fes', 'label_artisanat'],
  shipping: { available: true, international: true, partner: 'dhl' },
  openingHours: [{ day: 'Monday', hours: '09:00 - 18:30' }],
  languagesSpoken: ['en', 'fr', 'ar'],
  tags: [],
};

const ESSENTIALS_SHOP_FIXTURE: ShopListing = {
  id: 'shop-adapter-pharmacy',
  city: 'agadir',
  category: 'shopping',
  name: 'Pharmacie Talborjt Centrale',
  type: 'pharmacy',
  neighborhood: 'Talborjt',
  googleMapsUrl: 'https://maps.google.com/?q=Pharmacie+Talborjt+Agadir',
  address: 'Boulevard Hassan II, Talborjt, Agadir',
  description: 'Licensed pharmacy stocking daily travel medicine, sunscreen, and baby essentials.',
  priceLevel: 'budget',
  pricingModel: 'fixed',
  isVerified: true,
  productCategories: ['pharmacy', 'sunscreen'],
  paymentMethods: ['cash', 'cmi', 'visa'],
  openingHours: [{ day: 'Monday', hours: '08:30 - 21:00' }],
  languagesSpoken: ['fr', 'ar'],
  authenticitySeals: ['label_artisanat'], // Even if accidentally present, essentials domain hides craft seals
  tags: [],
};

test('enrichShopTags derives domain and structured tags without mutating original object', () => {
  const enrichedArtisan = enrichShopTags(ARTISAN_SHOP_FIXTURE);
  assert.equal(getShopDomain(enrichedArtisan), 'artisan');
  assert.ok(enrichedArtisan.tags.includes('fixed-price'));
  assert.ok(enrichedArtisan.tags.includes('cards-accepted'));
  assert.ok(enrichedArtisan.tags.includes('workshop'));
  assert.ok(enrichedArtisan.tags.includes('artisan'));
  assert.ok(enrichedArtisan.tags.includes('shipping-available'));
  assert.equal((ARTISAN_SHOP_FIXTURE as any).shopDomain, undefined);

  const enrichedEssentials = enrichShopTags(ESSENTIALS_SHOP_FIXTURE);
  assert.equal(getShopDomain(enrichedEssentials), 'essentials');
  assert.ok(enrichedEssentials.tags.includes('essentials'));
  assert.ok(enrichedEssentials.tags.includes('pharmacy'));
});

test('adaptToTemplateShop isolates essentials stores and hides craft-only showcase sections', () => {
  const adaptedArtisan = adaptToTemplateShop(ARTISAN_SHOP_FIXTURE, 'en');
  assert.equal(adaptedArtisan.shop_domain, 'artisan');
  assert.equal(adaptedArtisan.visibility?.show_seals, true);
  assert.equal(adaptedArtisan.authenticity_seals?.length, 2);

  const adaptedEssentials = adaptToTemplateShop(ESSENTIALS_SHOP_FIXTURE, 'en');
  assert.equal(adaptedEssentials.shop_domain, 'essentials');
  assert.equal(adaptedEssentials.visibility?.show_seals, false);
  assert.equal(adaptedEssentials.visibility?.show_maker_story, false);
  assert.equal(adaptedEssentials.authenticity_seals, undefined);
});

test('adaptToTemplateShop localizes UI structures cleanly across all 5 languages', () => {
  const languages: AppLanguage[] = ['en', 'fr', 'es', 'de', 'ar'];
  for (const lang of languages) {
    const adapted = adaptToTemplateShop(ARTISAN_SHOP_FIXTURE, lang);
    assert.ok(adapted.shop_type.name.length > 0, `shop_type.name empty for ${lang}`);
    assert.ok(adapted.pricing.note.length > 0, `pricing.note empty for ${lang}`);
    assert.ok(
      Array.isArray(adapted.opening_hours.schedule) && adapted.opening_hours.schedule.length === 7,
      `opening hours missing for ${lang}`
    );
    assert.ok(adapted.opening_hours.schedule[0].day_label.length > 0);
  }
});

test('Batch 1 guards: preserves POI travel_mode, strips synthetic aspect scores, and uses essentials hero copy', () => {
  const agadirShop = adaptToTemplateShop(
    {
      ...ESSENTIALS_SHOP_FIXTURE,
      coordinates: { lat: 30.398, lng: -9.589 },
    },
    'en'
  );
  const airport = agadirShop.nearby_places.find((p) => p.name.toLowerCase().includes('airport'));
  if (airport) {
    assert.equal(airport.travel_mode, 'drive');
    assert.ok(typeof airport.travel_time_minutes === 'number' && airport.travel_time_minutes > 0);
  }

  const noReviewRating = computeHeroRatingsAndAspects({
    category: 'shop',
    listing: { ...ESSENTIALS_SHOP_FIXTURE, googleRating: 4.1, googleReviewCount: 540 },
    reviewsData: { sources: [], reviews: [] },
    lang: 'en',
  });
  assert.equal(noReviewRating.hasRatings, true);
  assert.equal(noReviewRating.aspects.length, 0);

  const essentialsHero = getHeroCategoryCopy('shop', 'en', { isEssentials: true });
  assert.equal(essentialsHero.placeTypeLabel, 'Store & Essentials');
});

test('Batch 2 guards: extractHeroPlaceTypes prioritizes productCategories without duplicating shop type badge', () => {
  const withProducts = extractHeroPlaceTypes({ category: 'shop', listing: ARTISAN_SHOP_FIXTURE });
  assert.deepEqual(withProducts, ['ceramics', 'zellige']);

  const withoutProducts = extractHeroPlaceTypes({
    category: 'shop',
    listing: { ...ARTISAN_SHOP_FIXTURE, productCategories: [] },
  });
  assert.deepEqual(withoutProducts, ['Cooperative']);
});

