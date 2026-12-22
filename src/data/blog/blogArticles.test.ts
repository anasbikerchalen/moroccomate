import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { getAllBlogArticles, getBlogArticleBySlug, getLocalizedArticleContent } from './index';
import { resolveBlogPlace } from './placeResolver';
import { resolveBlogPublicImagePath } from './imagePaths';
import { buildBlogArticleSeo } from '../seo/seoEngine';
import { SUPPORTED_LANGS } from '../../utils/localeRouting';

const REQUIRED_AGADIR_SLUGS = [
  'best-restaurants-in-agadir',
  'best-restaurants-in-agadir-marina',
  'best-restaurants-in-agadir-bay',
  'best-beachfront-restaurants-in-agadir',
  'best-restaurants-in-agadir-with-sea-views',
  'best-traditional-moroccan-restaurants-in-agadir',
  'best-seafood-restaurants-in-agadir-for-fresh-fish',
] as const;

const WEB_ONLY_MUST_HAVES = [
  'Dar Tajine',
  'Restaurant Mima Kitchen',
  'Le Nil Bleu',
  'LOV Restaurant Lounge',
  'Zanzibar Restaurant',
  'Ma Poêle Smoke House',
  'Restaurant Bêcheur',
] as const;

test('All 5 requested Agadir restaurant blog guides exist with full 5-language translations and web-sourced restaurant coverage', () => {
  for (const slug of REQUIRED_AGADIR_SLUGS) {
    const article = getBlogArticleBySlug(slug);
    assert.ok(article, `Missing Agadir blog article: ${slug}`);
    assert.equal(article.cityId, 'agadir');
    assert.equal(article.desk, 'food');
    assert.ok(Array.isArray(article.featuredRestaurants) && article.featuredRestaurants.length >= 6);

    for (const lang of SUPPORTED_LANGS) {
      const loc = article.translations[lang];
      assert.ok(loc, `Missing ${lang} translation for ${slug}`);
      assert.ok(loc.title.trim().length > 10, `Title too short for ${slug} [${lang}]`);
      assert.ok(loc.deck.trim().length > 30, `Deck too short for ${slug} [${lang}]`);
      assert.ok(Array.isArray(loc.seoKeywords) && loc.seoKeywords.length >= 3, `Missing seoKeywords for ${slug} [${lang}]`);
      assert.ok(Array.isArray(loc.faqs) && loc.faqs.length >= 3, `Missing FAQs for ${slug} [${lang}]`);
      for (const faq of loc.faqs) {
        assert.ok(faq.question.trim().length > 5 && faq.answer.trim().length > 20, `Invalid FAQ entry for ${slug} [${lang}]`);
      }
    }
  }

  const agadir15 = getBlogArticleBySlug('best-restaurants-in-agadir');
  assert.ok(agadir15);
  assert.equal(agadir15.featuredRestaurants?.length, 15, 'Top Agadir guide must feature 15 web-sourced restaurants');
  for (const requiredName of WEB_ONLY_MUST_HAVES) {
    assert.equal(
      agadir15.featuredRestaurants?.includes(requiredName),
      true,
      `Expected web-sourced restaurant "${requiredName}" in best-restaurants-in-agadir`
    );
  }
});

test('Every PlaceRef across all blog articles and languages resolves without fallback', () => {
  const articles = getAllBlogArticles();
  assert.ok(articles.length >= 11);

  for (const article of articles) {
    for (const lang of SUPPORTED_LANGS) {
      for (const ref of article.linkedPlaces) {
        const resolved = resolveBlogPlace(ref, lang);
        assert.equal(
          resolved.isFallback,
          false,
          `Unresolved linkedPlace (${ref.kind}:${ref.city}:${ref.slug}) in ${article.slug} [${lang}]`
        );
      }

      const loc = getLocalizedArticleContent(article, lang);
      for (const block of loc.blocks) {
        if (block.type === 'place-dispatch') {
          const resolved = resolveBlogPlace(block.ref, lang);
          assert.equal(
            resolved.isFallback,
            false,
            `Unresolved place-dispatch (${block.ref.kind}:${block.ref.city}:${block.ref.slug}) in ${article.slug} [${lang}]`
          );
        } else if (block.type === 'subheading' && block.ref) {
          const resolved = resolveBlogPlace(block.ref, lang);
          assert.equal(
            resolved.isFallback,
            false,
            `Unresolved subheading ref (${block.ref.kind}:${block.ref.city}:${block.ref.slug}) in ${article.slug} [${lang}]`
          );
        } else if (block.type === 'comparison-table') {
          for (const row of block.rows) {
            for (const cell of row.cells) {
              if (typeof cell !== 'string' && cell.ref) {
                const resolved = resolveBlogPlace(cell.ref, lang);
                assert.equal(
                  resolved.isFallback,
                  false,
                  `Unresolved comparison-table ref (${cell.ref.kind}:${cell.ref.city}:${cell.ref.slug}) in ${article.slug} [${lang}]`
                );
              }
            }
          }
        } else if (block.type === 'paragraph') {
          for (const seg of block.segments) {
            if (seg.type === 'place') {
              const resolved = resolveBlogPlace(seg.ref, lang);
              assert.equal(
                resolved.isFallback,
                false,
                `Unresolved inline place (${seg.ref.kind}:${seg.ref.city}:${seg.ref.slug}) in ${article.slug} [${lang}]`
              );
            } else if (seg.type === 'blog') {
              assert.ok(
                getBlogArticleBySlug(seg.slug),
                `Broken inline blog link (${seg.slug}) in ${article.slug} [${lang}]`
              );
            }
          }
        } else if (block.type === 'bullet-list') {
          for (const item of block.items) {
            for (const seg of item.segments) {
              if (seg.type === 'place') {
                const resolved = resolveBlogPlace(seg.ref, lang);
                assert.equal(
                  resolved.isFallback,
                  false,
                  `Unresolved bullet-list place (${seg.ref.kind}:${seg.ref.city}:${seg.ref.slug}) in ${article.slug} [${lang}]`
                );
              } else if (seg.type === 'blog') {
                assert.ok(
                  getBlogArticleBySlug(seg.slug),
                  `Broken bullet-list blog link (${seg.slug}) in ${article.slug} [${lang}]`
                );
              }
            }
          }
        }
      }
    }
  }
});

const EXPECTED_AGADIR_SUBHEADINGS: Record<(typeof REQUIRED_AGADIR_SLUGS)[number], number> = {
  'best-restaurants-in-agadir': 15,
  'best-restaurants-in-agadir-marina': 6,
  'best-restaurants-in-agadir-bay': 10,
  'best-beachfront-restaurants-in-agadir': 9,
  'best-restaurants-in-agadir-with-sea-views': 8,
  'best-traditional-moroccan-restaurants-in-agadir': 12,
  'best-seafood-restaurants-in-agadir-for-fresh-fish': 12,
};

test('All 5 Agadir guides follow scannable H2/H3 structure with comparison tables, quick facts, and valid anchor IDs across all languages', () => {
  for (const slug of REQUIRED_AGADIR_SLUGS) {
    const article = getBlogArticleBySlug(slug);
    assert.ok(article, `Missing Agadir article: ${slug}`);

    for (const lang of SUPPORTED_LANGS) {
      const loc = getLocalizedArticleContent(article, lang);
      const headings = loc.blocks.filter((b) => b.type === 'heading');
      const subheadings = loc.blocks.filter((b) => b.type === 'subheading');
      const quickFacts = loc.blocks.filter((b) => b.type === 'quick-facts');
      const tables = loc.blocks.filter((b) => b.type === 'comparison-table');
      const jumpNavs = loc.blocks.filter((b) => b.type === 'jump-nav');
      const bullets = loc.blocks.filter((b) => b.type === 'bullet-list');

      assert.ok(headings.length >= 4, `Expected >= 4 H2 headings in ${slug} [${lang}]`);
      assert.equal(
        subheadings.length,
        EXPECTED_AGADIR_SUBHEADINGS[slug],
        `Expected ${EXPECTED_AGADIR_SUBHEADINGS[slug]} H3 restaurant headings in ${slug} [${lang}], got ${subheadings.length}`
      );
      assert.equal(
        quickFacts.length,
        subheadings.length,
        `Expected quick-facts count (${quickFacts.length}) to match subheadings (${subheadings.length}) in ${slug} [${lang}]`
      );
      assert.ok(tables.length >= 1, `Missing comparison-table in ${slug} [${lang}]`);
      assert.ok(jumpNavs.length >= 1, `Missing jump-nav in ${slug} [${lang}]`);
      assert.ok(bullets.length >= 1, `Missing bullet-list in ${slug} [${lang}]`);

      const validIds = new Set<string>([
        ...headings.map((h) => h.id),
        ...subheadings.map((s) => s.id),
      ]);

      for (const nav of jumpNavs) {
        assert.ok(
          nav.items.length <= 8,
          `Expected concise section-level jump-nav (<= 8 pills) in ${slug} [${lang}], got ${nav.items.length}`
        );
        for (const item of nav.items) {
          assert.ok(
            validIds.has(item.targetId),
            `Broken jump-nav targetId "${item.targetId}" in ${slug} [${lang}]`
          );
        }
      }

      const dispatches = loc.blocks.filter((b) => b.type === 'place-dispatch');
      assert.equal(
        dispatches.length,
        article.linkedPlaces.length,
        `Expected each linkedPlace (${article.linkedPlaces.length}) to render as its own attached card in ${slug} [${lang}], got ${dispatches.length}`
      );
      loc.blocks.forEach((block, idx) => {
        if (block.type === 'place-dispatch') {
          assert.equal(block.compact, true, `Expected compact venue card in ${slug} [${lang}]`);
          const prevFacts = loc.blocks[idx - 1];
          const prevPara = loc.blocks[idx - 2];
          const prevSubheading = loc.blocks[idx - 3];
          assert.equal(
            prevFacts?.type === 'quick-facts' &&
              prevPara?.type === 'paragraph' &&
              prevSubheading?.type === 'subheading',
            true,
            `Orphaned place-dispatch (${block.ref.slug}) not attached under matching restaurant H3 in ${slug} [${lang}]`
          );
        }
      });

      for (const table of tables) {
        for (const row of table.rows) {
          for (const cell of row.cells) {
            if (typeof cell !== 'string' && cell.targetId) {
              assert.ok(
                validIds.has(cell.targetId),
                `Broken comparison-table targetId "${cell.targetId}" in ${slug} [${lang}]`
              );
            }
          }
        }
      }
    }
  }
});

test('All hero and inline figure images exist in public/images/blog/', () => {
  const articles = getAllBlogArticles();
  const publicDir = path.resolve(process.cwd(), 'public');

  for (const article of articles) {
    const heroRel = resolveBlogPublicImagePath(article.heroImageKey).replace(/^\//, '');
    const heroPath = path.join(publicDir, heroRel);
    assert.equal(fs.existsSync(heroPath), true, `Missing hero image file: ${heroPath}`);

    for (const lang of SUPPORTED_LANGS) {
      const loc = getLocalizedArticleContent(article, lang);
      for (const block of loc.blocks) {
        if (block.type === 'figure') {
          const figRel = resolveBlogPublicImagePath(block.imageKey).replace(/^\//, '');
          const figPath = path.join(publicDir, figRel);
          assert.equal(fs.existsSync(figPath), true, `Missing figure image file: ${figPath}`);
        }
      }
    }
  }
});

test('SEO metadata and JSON-LD schema stay within length and structured-data rules across all languages', () => {
  const articles = getAllBlogArticles();

  for (const article of articles) {
    for (const lang of SUPPORTED_LANGS) {
      const loc = getLocalizedArticleContent(article, lang);
      const mentions: Array<{ name: string; url?: string }> = [];
      const seen = new Set<string>();
      for (const ref of article.linkedPlaces) {
        const resolved = resolveBlogPlace(ref, lang);
        const key = resolved.name.trim().toLowerCase();
        if (!seen.has(key)) {
          seen.add(key);
          mentions.push({ name: resolved.name, url: resolved.url });
        }
      }
      for (const name of article.featuredRestaurants ?? []) {
        const key = name.trim().toLowerCase();
        if (key && !seen.has(key)) {
          seen.add(key);
          mentions.push({ name: name.trim() });
        }
      }

      const seo = buildBlogArticleSeo({
        slug: article.slug,
        heroImageKey: article.heroImageKey,
        publishedAt: article.publishedAt,
        seoTitle: loc.seoTitle,
        seoDescription: loc.seoDescription,
        title: loc.title,
        authorName: loc.authorName,
        lang,
        keywords: loc.seoKeywords,
        aboutCity: loc.kickerCityLabel,
        mentions,
        faqs: loc.faqs,
      });

      assert.ok(
        seo.title.length >= 20 && seo.title.length <= 60,
        `SEO title out of range (${seo.title.length}): "${seo.title}" for ${article.slug} [${lang}]`
      );
      assert.ok(
        seo.description.length >= 90 && seo.description.length <= 155,
        `SEO description out of range (${seo.description.length}): "${seo.description}" for ${article.slug} [${lang}]`
      );
      assert.equal(seo.jsonLd?.['@type'], 'BlogPosting');
      assert.ok(seo.jsonLd?.about?.name === loc.kickerCityLabel);

      if (REQUIRED_AGADIR_SLUGS.includes(article.slug as (typeof REQUIRED_AGADIR_SLUGS)[number])) {
        assert.ok(Array.isArray(seo.faq) && seo.faq.length >= 3, `Expected FAQ schema on ${article.slug} [${lang}]`);
        assert.ok(
          Array.isArray(seo.jsonLd?.mentions) && seo.jsonLd.mentions.length > 0,
          `Expected Restaurant mentions in JSON-LD on ${article.slug} [${lang}]`
        );
      }
      if (article.slug === 'best-restaurants-in-agadir') {
        assert.equal(seo.jsonLd?.mentions?.length, 15, 'Expected all 15 Agadir restaurants in JSON-LD mentions');
      }
    }
  }
});

const REQUIRED_MARRAKECH_SLUGS = [
  'best-rooftop-restaurants-in-marrakech',
  'best-vegetarian-restaurants-in-marrakech',
  'best-italian-restaurants-in-marrakech',
  'best-traditional-moroccan-restaurants-in-marrakech',
  'best-family-restaurants-in-marrakech',
  'best-dinner-restaurants-in-marrakech',
  'best-cheap-restaurants-in-marrakech',
] as const;

const EXPECTED_MARRAKECH_COUNTS: Record<
  (typeof REQUIRED_MARRAKECH_SLUGS)[number],
  { total: number; linked: number }
> = {
  'best-rooftop-restaurants-in-marrakech': { total: 9, linked: 5 },
  'best-vegetarian-restaurants-in-marrakech': { total: 8, linked: 4 },
  'best-italian-restaurants-in-marrakech': { total: 7, linked: 2 },
  'best-traditional-moroccan-restaurants-in-marrakech': { total: 9, linked: 6 },
  'best-family-restaurants-in-marrakech': { total: 7, linked: 5 },
  'best-dinner-restaurants-in-marrakech': { total: 9, linked: 6 },
  'best-cheap-restaurants-in-marrakech': { total: 8, linked: 3 },
};

test('All 7 Marrakech restaurant guides exist in 5 languages with web-sourced venues and listing cards only for on-site matches', () => {
  for (const slug of REQUIRED_MARRAKECH_SLUGS) {
    const article = getBlogArticleBySlug(slug);
    assert.ok(article, `Missing Marrakech blog article: ${slug}`);
    assert.equal(article.cityId, 'marrakech');
    assert.equal(article.desk, 'food');
    assert.equal(article.publishedAt, '2026-12-22');

    const expected = EXPECTED_MARRAKECH_COUNTS[slug];
    assert.equal(
      article.linkedPlaces.length,
      expected.linked,
      `Expected ${expected.linked} linked on-site places in ${slug}`
    );
    assert.equal(
      article.featuredRestaurants?.length,
      expected.total,
      `Expected ${expected.total} total web-sourced restaurants in ${slug}`
    );

    for (const lang of SUPPORTED_LANGS) {
      const loc = getLocalizedArticleContent(article, lang);
      assert.ok(loc.title.trim().length > 10, `Title too short for ${slug} [${lang}]`);
      assert.ok(loc.deck.trim().length > 30, `Deck too short for ${slug} [${lang}]`);
      assert.ok(Array.isArray(loc.seoKeywords) && loc.seoKeywords.length >= 4);
      assert.ok(Array.isArray(loc.faqs) && loc.faqs.length >= 3);

      const headings = loc.blocks.filter((b) => b.type === 'heading');
      const subheadings = loc.blocks.filter((b) => b.type === 'subheading');
      const quickFacts = loc.blocks.filter((b) => b.type === 'quick-facts');
      const dispatches = loc.blocks.filter((b) => b.type === 'place-dispatch');
      const tables = loc.blocks.filter((b) => b.type === 'comparison-table');
      const jumpNavs = loc.blocks.filter((b) => b.type === 'jump-nav');

      assert.ok(headings.length >= 5, `Expected >= 5 H2 headings in ${slug} [${lang}]`);
      assert.equal(subheadings.length, expected.total);
      assert.equal(quickFacts.length, expected.total);
      assert.equal(
        dispatches.length,
        expected.linked,
        `Expected ${expected.linked} dispatch cards (matching on-site venues only) in ${slug} [${lang}], got ${dispatches.length}`
      );
      assert.equal(tables.length, 1);
      assert.equal(jumpNavs.length, 1);

      const validIds = new Set<string>([
        ...headings.map((h) => h.id),
        ...subheadings.map((s) => s.id),
      ]);
      for (const nav of jumpNavs) {
        for (const item of nav.items) {
          assert.ok(validIds.has(item.targetId), `Broken jump-nav targetId "${item.targetId}" in ${slug} [${lang}]`);
        }
      }
      for (const table of tables) {
        for (const row of table.rows) {
          for (const cell of row.cells) {
            if (typeof cell !== 'string' && cell.targetId) {
              assert.ok(validIds.has(cell.targetId), `Broken table targetId "${cell.targetId}" in ${slug} [${lang}]`);
            }
          }
        }
      }
      loc.blocks.forEach((block, idx) => {
        if (block.type === 'place-dispatch') {
          assert.equal(block.compact, true);
          const prevFacts = loc.blocks[idx - 1];
          const prevPara = loc.blocks[idx - 2];
          const prevSubheading = loc.blocks[idx - 3];
          assert.equal(
            prevFacts?.type === 'quick-facts' &&
              prevPara?.type === 'paragraph' &&
              prevSubheading?.type === 'subheading',
            true,
            `Dispatch card (${block.ref.slug}) not properly attached under H3 in ${slug} [${lang}]`
          );
        }
      });

      const seo = buildBlogArticleSeo({
        slug: article.slug,
        heroImageKey: article.heroImageKey,
        publishedAt: article.publishedAt,
        seoTitle: loc.seoTitle,
        seoDescription: loc.seoDescription,
        title: loc.title,
        authorName: loc.authorName,
        lang,
        keywords: loc.seoKeywords,
        aboutCity: loc.kickerCityLabel,
        mentions: (article.featuredRestaurants ?? []).map((name) => ({ name })),
        faqs: loc.faqs,
      });
      assert.ok(Array.isArray(seo.faq) && seo.faq.length >= 3);
      assert.equal(seo.jsonLd?.mentions?.length, expected.total);
    }
  }
});
