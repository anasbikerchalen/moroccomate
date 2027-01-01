import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {
  buildPlaceSeo,
  buildThingsSeo,
  buildHomeSeo,
  buildBrowseSeo,
  buildDishFinderSeo,
  buildSearchIntentSeo,
  buildBlogArticleSeo,
  buildMoveAroundSeo,
  resolveGeoMeta,
  hasListingMenu,
  hasListingReviews,
  extractReviewSchemaEntries,
} from './seoEngine';
import { getSearchIntent } from './searchIntents';

const sampleMenu = {
  currency: 'MAD',
  sections: [
    {
      id: 'mains',
      title: 'Mains',
      items: [{ id: 'dish-1', name: 'Lamb Tagine', price: 140 }],
    },
  ],
};

const sampleReviewsData = {
  sources: [{ source: 'Google Maps', rating: 4.8, reviewCount: 120 }],
  reviews: [
    {
      author: 'Sarah M.',
      text: 'Wonderful atmosphere, tender tagine, and attentive hospitality throughout dinner.',
      postedDate: '2026-09-10',
      source: 'Google Maps',
      rating: 5,
    },
    {
      author: 'Youssef K.',
      text: 'Fresh mint tea and very fair prices for the neighborhood.',
      postedDate: '2026-09-01',
      source: 'Tripadvisor',
      rating: 5,
    },
  ],
};

test('Food listing with NEITHER menu NOR reviews excludes Menu and Reviews from title and description', () => {
  const seo = buildPlaceSeo({
    listing: {
      name: 'Cafe Atlas',
      description: 'Sunny corner cafe in Gueliz.',
      reviewsData: { sources: [], reviews: [] },
      menu: { sections: [] },
    },
    category: 'food',
    cityKey: 'marrakech',
    cityLabel: 'Marrakech',
    slug: 'cafe-atlas',
    lang: 'en',
  });

  assert.equal(hasListingMenu({ menu: { sections: [] } }), false);
  assert.equal(hasListingReviews({ reviewsData: { sources: [], reviews: [] } }), false);
  assert.equal(/menu/i.test(seo.title), false);
  assert.equal(/review/i.test(seo.title), false);
  assert.equal(/menu/i.test(seo.description), false);
  assert.equal(/review/i.test(seo.description), false);
  assert.equal(seo.jsonLd?.review, undefined);
});

test('Food listing with menu ONLY includes Menu but NOT Reviews in title', () => {
  const seo = buildPlaceSeo({
    listing: {
      name: 'Cafe Atlas',
      description: 'Sunny corner cafe in Gueliz.',
      menu: sampleMenu,
      reviewsData: { sources: [], reviews: [] },
    },
    category: 'food',
    cityKey: 'marrakech',
    cityLabel: 'Marrakech',
    slug: 'cafe-atlas',
    lang: 'en',
  });

  assert.equal(/menu/i.test(seo.title), true);
  assert.equal(/review/i.test(seo.title), false);
  assert.equal(seo.jsonLd?.review, undefined);
  assert.ok(seo.jsonLd?.hasMenu);
});

test('Food listing with reviews ONLY includes Reviews but NOT Menu in title', () => {
  const seo = buildPlaceSeo({
    listing: {
      name: 'Cafe Atlas',
      description: 'Sunny corner cafe in Gueliz.',
      reviewsData: sampleReviewsData,
    },
    category: 'food',
    cityKey: 'marrakech',
    cityLabel: 'Marrakech',
    slug: 'cafe-atlas',
    lang: 'en',
  });

  assert.equal(/review/i.test(seo.title), true);
  assert.equal(/menu/i.test(seo.title), false);
  assert.ok(Array.isArray(seo.jsonLd?.review));
  assert.equal(seo.jsonLd?.review.length, 2);
});

test('Food listing with BOTH menu and reviews includes Menu & Reviews and Review JSON-LD', () => {
  const seo = buildPlaceSeo({
    listing: {
      name: 'Cafe Atlas',
      description: 'Sunny corner cafe in Gueliz.',
      menu: sampleMenu,
      reviewsData: sampleReviewsData,
    },
    category: 'food',
    cityKey: 'marrakech',
    cityLabel: 'Marrakech',
    slug: 'cafe-atlas',
    lang: 'en',
  });

  assert.equal(/menu/i.test(seo.title), true);
  assert.equal(/review/i.test(seo.title), true);
  assert.ok(Array.isArray(seo.jsonLd?.review));
  assert.equal(seo.jsonLd?.review[0]['@type'], 'Review');
  assert.equal(seo.jsonLd?.review[0].author.name, 'Sarah M.');
});

test('Sleep, Shopping, and Things listings include Reviews in title ONLY when reviews are populated', () => {
  const stayNoReviews = buildPlaceSeo({
    listing: { name: 'Riad Jasmine', reviewsData: { sources: [], reviews: [] } },
    category: 'sleep',
    cityKey: 'fes',
    cityLabel: 'Fès',
    slug: 'riad-jasmine',
    lang: 'en',
  });
  assert.equal(/review/i.test(stayNoReviews.title), false);

  const stayWithReviews = buildPlaceSeo({
    listing: { name: 'Riad Jasmine', reviewsData: sampleReviewsData },
    category: 'sleep',
    cityKey: 'fes',
    cityLabel: 'Fès',
    slug: 'riad-jasmine',
    lang: 'en',
  });
  assert.equal(/review/i.test(stayWithReviews.title), true);
  assert.ok(Array.isArray(stayWithReviews.jsonLd?.review));

  const shopNoReviews = buildPlaceSeo({
    listing: { name: 'Souk Pottery', reviewsData: { sources: [], reviews: [] } },
    category: 'shopping',
    cityKey: 'fes',
    cityLabel: 'Fès',
    slug: 'souk-pottery',
    lang: 'en',
  });
  assert.equal(/review/i.test(shopNoReviews.title), false);

  const thingNoReviews = buildThingsSeo({
    activity: { name: 'Hammam Ritual', slug: 'hammam-ritual', reviewsData: { sources: [], reviews: [] } },
    cityKey: 'agadir',
    cityLabel: 'Agadir',
    lang: 'en',
  });
  assert.equal(/review/i.test(thingNoReviews.title), false);

  const thingWithReviews = buildThingsSeo({
    activity: { name: 'Hammam Ritual', slug: 'hammam-ritual', reviewsData: sampleReviewsData },
    cityKey: 'agadir',
    cityLabel: 'Agadir',
    lang: 'en',
  });
  assert.equal(/review/i.test(thingWithReviews.title), true);
  assert.equal(extractReviewSchemaEntries({ reviewsData: sampleReviewsData }).length, 2);
});

test('prerendered pages keep SEO HTML visible pre-hydration without mm-js hiding and gate aggregateRating on real reviews', () => {
  const indexHtml = fs.readFileSync(path.resolve(process.cwd(), 'index.html'), 'utf8');
  const prerenderScript = fs.readFileSync(
    path.resolve(process.cwd(), 'scripts/prerender-places.ts'),
    'utf8'
  );

  assert.equal(indexHtml.includes("document.documentElement.classList.add('mm-js')"), false);
  assert.equal(indexHtml.includes('html.mm-js .mm-prerender-seo'), false);
  assert.equal(prerenderScript.includes('class="mm-prerender-splash"'), false);
  assert.ok(prerenderScript.includes('class="mm-prerender-seo"'));

  const noReviewPlace = buildPlaceSeo({
    listing: { name: 'Test Café', rating: 4.8, reviewCount: 120 },
    category: 'food',
    cityKey: 'agadir',
    cityLabel: 'Agadir',
    slug: 'test-cafe',
    lang: 'en',
  });
  assert.equal(noReviewPlace.jsonLd?.aggregateRating, undefined);

  const withReviewPlace = buildPlaceSeo({
    listing: { name: 'Test Café', rating: 4.8, reviewCount: 120, reviewsData: sampleReviewsData },
    category: 'food',
    cityKey: 'agadir',
    cityLabel: 'Agadir',
    slug: 'test-cafe',
    lang: 'en',
  });
  assert.ok(withReviewPlace.jsonLd?.aggregateRating);
  assert.ok(Array.isArray(withReviewPlace.jsonLd?.review) && withReviewPlace.jsonLd.review.length > 0);
});

test('SEO.tsx does not inject SVG logo or delete Helmet data-rh tags, and prerender uses data-mm-prerender', () => {
  const seoComponent = fs.readFileSync(
    path.resolve(process.cwd(), 'src/components/ui/SEO.tsx'),
    'utf8'
  );
  const indexHtml = fs.readFileSync(path.resolve(process.cwd(), 'index.html'), 'utf8');
  const prerenderScript = fs.readFileSync(
    path.resolve(process.cwd(), 'scripts/prerender-places.ts'),
    'utf8'
  );

  assert.equal(seoComponent.includes('favicon.svg'), false);
  assert.equal(seoComponent.includes('meta[data-rh="true"]'), false);
  assert.ok(seoComponent.includes('[data-mm-static="true"], [data-mm-prerender="true"]'));
  assert.ok(indexHtml.includes('data-mm-static="true"'));
  assert.ok(prerenderScript.includes('data-mm-prerender="true"'));
});

test('Home, BlogArticle, and MoveAround schemas use raster logo, typed mentions, and speakable specs', () => {
  const home = buildHomeSeo('en');
  assert.equal(home.jsonLd?.['@type'], 'WebSite');
  assert.equal(home.jsonLd?.publisher?.['@type'], 'Organization');
  assert.match(String(home.jsonLd?.publisher?.logo?.url || ''), /logo192\.png$/);
  assert.equal(home.jsonLd?.potentialAction?.['@type'], 'SearchAction');
  assert.equal(
    home.jsonLd?.potentialAction?.target?.urlTemplate,
    'https://www.moroccanmate.com/?q={search_term_string}'
  );
  assert.ok(home.title.length <= 60);
  assert.match(home.title, /Morocco Food, Stays, Shops & Things to Do/i);

  const homeFr = buildHomeSeo('fr');
  assert.equal(
    homeFr.jsonLd?.potentialAction?.target?.urlTemplate,
    'https://www.moroccanmate.com/fr?q={search_term_string}'
  );
  assert.ok(homeFr.title.length <= 60);

  const marrakechFood = buildBrowseSeo({
    cityLabel: 'Marrakech',
    cityKey: 'marrakech',
    segment: 'food',
    lang: 'en',
  });
  assert.equal(marrakechFood.h1, 'Best Restaurants in Marrakech');
  assert.match(marrakechFood.title, /^Best Restaurants in Marrakech/i);
  assert.ok(marrakechFood.title.length <= 60);

  const marrakechSleepFr = buildBrowseSeo({
    cityLabel: 'Marrakech',
    cityKey: 'marrakech',
    segment: 'sleep',
    lang: 'fr',
  });
  assert.equal(marrakechSleepFr.h1, 'Meilleurs riads et hôtels à Marrakech');
  assert.ok(marrakechSleepFr.title.length <= 60);

  const blog = buildBlogArticleSeo({
    slug: 'test-guide',
    heroImageKey: 'marrakech-courtyard',
    publishedAt: '2026-05-01',
    seoTitle: 'Test Guide',
    seoDescription: 'Test Marrakech guide description for schema validation.',
    title: 'Test Guide',
    authorName: 'Moroccan Mate',
    lang: 'en',
    aboutCity: 'Marrakech',
    mentions: [
      { name: 'La Mamounia', url: '/place/marrakech/sleep/la-mamounia', type: 'Hotel' },
      { name: 'Le Jardin', url: '/place/marrakech/food/le-jardin', type: 'Restaurant' },
    ],
  });
  assert.equal(blog.jsonLd?.mentions?.[0]?.['@type'], 'Hotel');
  assert.equal(blog.jsonLd?.mentions?.[1]?.['@type'], 'Restaurant');
  assert.equal(blog.jsonLd?.speakable?.['@type'], 'SpeakableSpecification');
  assert.match(String(blog.image), /\/images\/blog\/marrakech-courtyard\.webp$/);

  const moveAround = buildMoveAroundSeo();
  assert.equal(moveAround.canonical, '/move-around');
  assert.ok(moveAround.title.length >= 30 && moveAround.title.length <= 60);
  assert.ok(moveAround.description.length >= 120 && moveAround.description.length <= 155);
  assert.match(moveAround.title, /Morocco/i);
  assert.equal(moveAround.jsonLd?.['@type'], 'WebApplication');
  assert.equal(moveAround.jsonLd?.about?.['@type'], 'Country');
  assert.equal(moveAround.jsonLd?.about?.name, 'Morocco');
  assert.ok(Array.isArray(moveAround.faq) && moveAround.faq.length >= 4);

  const moveAroundMarrakech = buildMoveAroundSeo('marrakech');
  assert.equal(moveAroundMarrakech.canonical, '/move-around/marrakech');
  assert.ok(moveAroundMarrakech.title.length >= 30 && moveAroundMarrakech.title.length <= 60);
  assert.ok(moveAroundMarrakech.description.length >= 120 && moveAroundMarrakech.description.length <= 155);
  assert.match(moveAroundMarrakech.title, /Marrakech/i);
  assert.equal(moveAroundMarrakech.jsonLd?.['@type'], 'WebApplication');
  assert.equal(moveAroundMarrakech.jsonLd?.about?.['@type'], 'City');
  assert.equal(moveAroundMarrakech.jsonLd?.about?.name, 'Marrakech');
  assert.ok(Array.isArray(moveAroundMarrakech.faq) && moveAroundMarrakech.faq.length >= 4);
});

test('resolveGeoMeta resolves specific place/city coordinates rather than static center-Morocco fallback', () => {
  const fes = resolveGeoMeta({ cityKey: 'fes' });
  assert.equal(fes.placename, 'Fès, Morocco');
  assert.ok(Math.abs(fes.lat - 34.0181) < 0.01);

  const tangierPlace = resolveGeoMeta({
    coords: { lat: 35.788, lng: -5.812 },
    cityKey: 'tangier',
  });
  assert.equal(tangierPlace.lat, 35.788);
  assert.equal(tangierPlace.lng, -5.812);
  assert.equal(tangierPlace.placename, 'Tanger, Morocco');

  const moveAroundHubGeo = resolveGeoMeta({ path: '/move-around', cityName: 'Morocco' });
  assert.equal(moveAroundHubGeo.placename, 'Morocco');
  assert.equal(moveAroundHubGeo.lat, 31.7917);

  const moveAroundCityGeo = resolveGeoMeta({ path: '/move-around/marrakech' });
  assert.equal(moveAroundCityGeo.placename, 'Marrakech, Morocco');
  assert.ok(Math.abs(moveAroundCityGeo.lat - 31.6295) < 0.05);

  const country = resolveGeoMeta({ path: '/' });
  assert.equal(country.placename, 'Morocco');
  assert.equal(country.lat, 31.7917);
});

test('robots.txt welcomes AI search bots and llms.txt avoids stale AI Studio or GitHub links', () => {
  const robots = fs.readFileSync(path.resolve(process.cwd(), 'public/robots.txt'), 'utf8');
  assert.ok(robots.includes('OAI-SearchBot'));
  assert.ok(robots.includes('PerplexityBot'));
  assert.ok(robots.includes('ClaudeBot'));
  assert.ok(robots.includes('Sitemap: https://www.moroccanmate.com/sitemap.xml'));

  const llmsPath = path.resolve(process.cwd(), 'public/llms.txt');
  if (fs.existsSync(llmsPath)) {
    const llms = fs.readFileSync(llmsPath, 'utf8');
    assert.equal(llms.includes('ai.studio'), false);
    assert.equal(llms.includes('github.com'), false);
    assert.ok(llms.includes('https://www.moroccanmate.com/'));
  }
});

test('buildSearchIntentSeo emits 3-level localized breadcrumbs (Home -> City Browse -> Intent)', () => {
  const enIntent = getSearchIntent('sleep', 'kitesurf-hotels', 'en');
  assert.ok(enIntent, 'kitesurf-hotels intent exists');
  const enSeo = buildSearchIntentSeo({
    intent: enIntent,
    cityLabel: 'Dakhla',
    cityKey: 'dakhla',
    category: 'sleep',
    lang: 'en',
  });
  assert.equal(enSeo.breadcrumbs?.length, 3);
  assert.deepEqual(enSeo.breadcrumbs?.[0], { name: 'Home', item: '/' });
  assert.deepEqual(enSeo.breadcrumbs?.[1], {
    name: 'Best Riads & Hotels in Dakhla',
    item: '/finder/dakhla/sleep',
  });
  assert.equal(enSeo.breadcrumbs?.[2]?.item, '/finder/dakhla/sleep/kitesurf-hotels');

  const frIntent = getSearchIntent('sleep', 'kitesurf-hotels', 'fr');
  assert.ok(frIntent);
  const frSeo = buildSearchIntentSeo({
    intent: frIntent,
    cityLabel: 'Dakhla',
    cityKey: 'dakhla',
    category: 'sleep',
    lang: 'fr',
  });
  assert.equal(frSeo.breadcrumbs?.length, 3);
  assert.deepEqual(frSeo.breadcrumbs?.[0], { name: 'Accueil', item: '/' });
  assert.deepEqual(frSeo.breadcrumbs?.[1], {
    name: 'Meilleurs riads et hôtels à Dakhla',
    item: '/finder/dakhla/sleep',
  });
  assert.equal(frSeo.breadcrumbs?.[2]?.item, '/finder/dakhla/sleep/kitesurf-hotels');
});

test('buildDishFinderSeo emits distinct self-canonical metadata for /dishes hub and /dishes/agadir/tagine', () => {
  const hubSeo = buildDishFinderSeo({
    totalVenues: 41,
    lowestMad: 38,
    averageMad: 89,
    linkedWebsiteVenues: 16,
  });
  assert.equal(hubSeo.canonical, '/dishes');
  assert.ok(hubSeo.title.length <= 60);
  assert.ok(hubSeo.description.length <= 155);
  assert.equal(hubSeo.jsonLd?.['@type'], 'CollectionPage');
  assert.deepEqual(hubSeo.breadcrumbs, [
    { name: 'Home', item: '/' },
    { name: 'Dish Finder', item: '/dishes' },
  ]);

  const agadirSeo = buildDishFinderSeo({
    citySlug: 'agadir',
    dishSlug: 'tagine',
    totalVenues: 41,
    lowestMad: 38,
    averageMad: 89,
    linkedWebsiteVenues: 16,
  });
  assert.equal(agadirSeo.canonical, '/dishes/agadir/tagine');
  assert.ok(agadirSeo.title.length <= 60);
  assert.ok(agadirSeo.description.length <= 155);
  assert.equal(agadirSeo.jsonLd?.about?.name, 'Agadir');
  assert.ok(agadirSeo.faq && agadirSeo.faq.length >= 3);
  assert.equal(agadirSeo.breadcrumbs?.length, 3);

  const agadirDishGeo = resolveGeoMeta({ path: '/dishes/agadir/tagine' });
  assert.equal(agadirDishGeo.placename, 'Agadir, Morocco');
  assert.ok(Math.abs(agadirDishGeo.lat - 30.4278) < 0.05);

  const marrakechSeo = buildDishFinderSeo({
    citySlug: 'marrakech',
    dishSlug: 'tagine',
    totalVenues: 46,
    lowestMad: 30,
    averageMad: 84,
    linkedWebsiteVenues: 12,
  });
  assert.equal(marrakechSeo.canonical, '/dishes/marrakech/tagine');
  assert.ok(marrakechSeo.title.length <= 60);
  assert.ok(marrakechSeo.description.length <= 155);
  assert.equal(marrakechSeo.jsonLd?.about?.name, 'Marrakech');
  assert.ok(marrakechSeo.faq && marrakechSeo.faq.length >= 3);
  assert.equal(marrakechSeo.breadcrumbs?.length, 3);
});

