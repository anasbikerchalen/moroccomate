import test from 'node:test';
import assert from 'node:assert/strict';
import {
  SHOPPING_SEARCH_INTENTS,
  doesListingMatchIntent,
  getCityPopularIntents,
  getSearchIntent,
} from './searchIntents';
import { buildPlaceFaqs } from './faqEngine';
import type { AppLanguage } from '../../utils/localeRouting';
import type { ShopListing } from '../../listings/types';

const RUG_COOP: ShopListing = {
  id: 'intent-test-rug',
  city: 'marrakech',
  category: 'shopping',
  name: 'High Atlas Berber Rug Collective',
  type: 'cooperative',
  shopDomain: 'artisan',
  neighborhood: 'Medina',
  googleMapsUrl: 'https://maps.google.com/?q=Berber+Rug+Marrakech',
  address: 'Medina, Marrakech',
  description: 'Ethical women-woven Berber rugs with fixed pricing, live loom weaving, and DHL shipping.',
  priceLevel: 'mid-range',
  pricingModel: 'fixed',
  workshopVisitable: true,
  isVerified: true,
  productCategories: ['rugs', 'kilim', 'textiles'],
  paymentMethods: ['cash', 'visa'],
  openingHours: [{ day: 'Monday', hours: '09:00 - 18:30' }],
  languagesSpoken: ['en', 'fr'],
  shipping: { available: true, international: true, partner: 'dhl' },
  tags: ['rugs', 'fixed-price', 'workshop', 'international-shipping'],
};

const GUELIZ_SUPERMARKET: ShopListing = {
  id: 'intent-test-supermarket',
  city: 'marrakech',
  category: 'shopping',
  name: 'Marjane Market Gueliz',
  type: 'supermarket',
  shopDomain: 'essentials',
  neighborhood: 'Gueliz',
  googleMapsUrl: 'https://maps.google.com/?q=Marjane+Market+Gueliz',
  address: 'Gueliz, Marrakech',
  description: 'Supermarket for water, groceries, snacks, and SIM top-ups.',
  priceLevel: 'budget',
  pricingModel: 'fixed',
  isVerified: true,
  productCategories: ['groceries', 'water', 'snacks'],
  paymentMethods: ['cash', 'visa', 'cmi'],
  openingHours: [{ day: 'Monday', hours: '08:30 - 22:30' }],
  languagesSpoken: ['fr', 'ar'],
  tags: ['supermarket', 'fixed-price'],
};

test('SHOPPING_SEARCH_INTENTS includes all 9 curated intents and localized resolution works', () => {
  const expectedSlugs = [
    'fixed-price-shops',
    'live-workshops',
    'berber-rugs',
    'leather-babouches',
    'argan-cooperatives',
    'ceramics-pottery',
    'spices-apothecary',
    'worldwide-shipping',
    'everyday-essentials',
  ];

  for (const slug of expectedSlugs) {
    assert.ok(SHOPPING_SEARCH_INTENTS[slug], `Missing shopping intent: ${slug}`);
    for (const lang of ['en', 'fr', 'es', 'de', 'ar'] as AppLanguage[]) {
      const intent = getSearchIntent('shopping', slug, lang);
      assert.ok(intent, `getSearchIntent returned null for ${slug} in ${lang}`);
      assert.ok(intent.label.length > 0);
      assert.ok(intent.seoTitle('Marrakech').length > 0);
      assert.ok(intent.headerTitle('Marrakech').length > 0);
    }
  }

  const cityIntents = getCityPopularIntents('marrakech', 'shopping', 'fr');
  assert.ok(cityIntents.length >= 4);
});

test('doesListingMatchIntent cleanly isolates everyday-essentials from artisan craft intents', () => {
  assert.equal(
    doesListingMatchIntent(GUELIZ_SUPERMARKET, SHOPPING_SEARCH_INTENTS['everyday-essentials']),
    true
  );
  assert.equal(
    doesListingMatchIntent(GUELIZ_SUPERMARKET, SHOPPING_SEARCH_INTENTS['fixed-price-shops']),
    false,
    'Supermarkets must stay out of fixed-price artisan boutiques'
  );
  assert.equal(
    doesListingMatchIntent(RUG_COOP, SHOPPING_SEARCH_INTENTS['everyday-essentials']),
    false,
    'Artisan cooperatives must not appear under everyday-essentials'
  );
  assert.equal(doesListingMatchIntent(RUG_COOP, SHOPPING_SEARCH_INTENTS['berber-rugs']), true);
  assert.equal(doesListingMatchIntent(RUG_COOP, SHOPPING_SEARCH_INTENTS['live-workshops']), true);
  assert.equal(doesListingMatchIntent(RUG_COOP, SHOPPING_SEARCH_INTENTS['worldwide-shipping']), true);
});

test('buildPlaceFaqs generates clean 5-language shopping FAQs without stay/food pricing units', () => {
  const languages: AppLanguage[] = ['en', 'fr', 'es', 'de', 'ar'];

  for (const lang of languages) {
    const artisanFaqs = buildPlaceFaqs({
      listing: RUG_COOP,
      category: 'shopping',
      cityLabel: 'Marrakech',
      lang,
    });
    assert.ok(artisanFaqs.length >= 3, `Expected >= 3 FAQs for artisan in ${lang}`);

    const essentialsFaqs = buildPlaceFaqs({
      listing: GUELIZ_SUPERMARKET,
      category: 'shopping',
      cityLabel: 'Marrakech',
      lang,
    });
    assert.ok(essentialsFaqs.length >= 2, `Expected >= 2 FAQs for essentials in ${lang}`);

    const combinedText = [...artisanFaqs, ...essentialsFaqs]
      .map((f) => `${f.question} ${f.answer}`)
      .join(' ');
    assert.equal(/MAD\s*\/\s*(night|nuit|noche|Nacht|person|personne|persona)/i.test(combinedText), false);
  }
});
