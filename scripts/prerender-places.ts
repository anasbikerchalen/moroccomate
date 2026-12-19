/**
 * =========================================================================
 * PRERENDER — generates a real HTML file for every indexable page
 * =========================================================================
 * Runs AFTER `vite build` and writes one static HTML file per URL (across
 * all 5 languages: EN, FR, ES, DE, AR), containing that page's own
 * optimized title (<= 60 chars), meta description (<= 155 chars), canonical,
 * hreflang alternates, social preview tags, JSON-LD structured data, and
 * crawlable semantic HTML body inside #root.
 *
 * Manual run (after a build):  npm run prerender
 */
import { readFileSync, writeFileSync, mkdirSync, copyFileSync } from 'fs';
import { resolve, dirname, join } from 'path';
import { collectAllPages, BASE_URL } from './page-data';
import { SUPPORTED_LANGS, LANG_META, localizePath, type AppLanguage } from '../src/utils/localeRouting';
import { HOME_SEO_I18N, PRERENDER_UI_I18N } from '../src/data/seo/i18nSeo';
import { resolveGeoMeta } from '../src/data/seo/seoEngine';
import { TRUST_PAGES_I18N } from '../src/data/trustPagesI18n';
import { resolveBlogPlace } from '../src/data/blog/placeResolver';
import { resolveBlogPublicImagePath } from '../src/data/blog/imagePaths';
import type { ArticleBlock, InlineSegment, PlaceRef } from '../src/data/blog/types';

const dist = resolve(process.cwd(), 'dist');
const template = readFileSync(join(dist, 'index.html'), 'utf8');

// Strip the generic head tags — each page gets its own
const stripped = template
  .replace(/<title>[\s\S]*?<\/title>/i, '')
  .replace(/<meta\s+name="description"[^>]*>/gi, '')
  .replace(/<link\s+rel="canonical"[^>]*>/gi, '')
  .replace(/<meta\s+property="og:[^>]*>/gi, '')
  .replace(/<meta\s+name="twitter:[^>]*>/gi, '');

const esc = (s: string) =>
  String(s)
    .replace(/&/g, '\u0026amp;')
    .replace(/</g, '\u0026lt;')
    .replace(/>/g, '\u0026gt;')
    .replace(/"/g, '\u0026quot;');
const jsonEsc = (s: string) => s.replace(/</g, '\\u003c').replace(/>/g, '\\u003e').replace(/&/g, '\\u0026');

function renderPlaceLink(ref: PlaceRef, label: string, lang: AppLanguage): string {
  const resolved = resolveBlogPlace(ref, lang);
  const href = localizePath(resolved.url, lang);
  return `<a href="${esc(href)}" style="color:#C85A32;text-decoration:underline;">${esc(label)}</a>`;
}

function renderInlineSegments(segments: InlineSegment[], lang: AppLanguage): string {
  return segments
    .map((seg) => {
      switch (seg.type) {
        case 'text':
          return esc(seg.text);
        case 'strong':
          return `<strong style="color:#173042;">${esc(seg.text)}</strong>`;
        case 'place':
          return renderPlaceLink(seg.ref, seg.label, lang);
        case 'blog':
          return `<a href="${esc(localizePath(`/blog/${seg.slug}`, lang))}" style="color:#C85A32;text-decoration:underline;">${esc(seg.label)}</a>`;
        case 'finder':
          return `<a href="${esc(localizePath(`/finder/${seg.city}/${seg.category}`, lang))}" style="color:#C85A32;text-decoration:underline;">${esc(seg.label)}</a>`;
        default:
          return '';
      }
    })
    .join('');
}

function renderArticleBlock(block: ArticleBlock, lang: AppLanguage): string {
  switch (block.type) {
    case 'paragraph':
      return `<p style="font-size:16px;line-height:1.75;color:#29231F;margin:0 0 18px;">${renderInlineSegments(block.segments, lang)}</p>`;
    case 'heading':
      return `<h2 id="${esc(block.id)}" style="font-size:24px;font-weight:700;color:#173042;margin:34px 0 12px;line-height:1.25;">${block.index ? `<span style="color:#C85A32;margin-inline-end:8px;font-size:14px;">${esc(block.index)}</span>` : ''}${esc(block.text)}</h2>`;
    case 'subheading': {
      const titleHtml = block.ref
        ? renderPlaceLink(block.ref, block.text, lang)
        : esc(block.text);
      return (
        `<h3 id="${esc(block.id)}" style="font-size:19px;font-weight:700;color:#173042;margin:26px 0 6px;line-height:1.3;">` +
        `${block.rank ? `<span style="color:#8A6D1F;margin-inline-end:6px;">${esc(block.rank)}</span>` : ''}${titleHtml}` +
        `</h3>` +
        (block.subtitle
          ? `<p style="font-size:13px;color:#71685F;margin:0 0 12px;">${esc(block.subtitle)}</p>`
          : '')
      );
    }
    case 'quick-facts':
      return (
        `<dl style="display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:12px;margin:20px 0;padding:16px;border:1px solid #E9D8C8;border-radius:12px;background:#FFFDF9;">` +
        block.items
          .map(
            (it) =>
              `<div><dt style="font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:0.06em;color:#71685F;">${esc(it.label)}</dt>` +
              `<dd style="margin:4px 0 0;font-size:14px;font-weight:600;color:#173042;">${esc(it.value)}</dd></div>`
          )
          .join('') +
        `</dl>`
      );
    case 'jump-nav':
      return (
        `<nav aria-label="${esc(block.title)}" style="margin:20px 0;padding:14px 16px;border:1px solid #E9D8C8;border-radius:12px;background:#FAF7F2;">` +
        `<p style="margin:0 0 8px;font-size:12px;font-weight:700;text-transform:uppercase;letter-spacing:0.06em;color:#71685F;">${esc(block.title)}</p>` +
        `<ul style="margin:0;padding:0;list-style:none;display:flex;flex-wrap:wrap;gap:10px;">` +
        block.items
          .map(
            (it) =>
              `<li><a href="#${esc(it.targetId)}" style="font-size:13px;color:#173042;text-decoration:underline;">${esc(it.label)}</a></li>`
          )
          .join('') +
        `</ul></nav>`
      );
    case 'comparison-table':
      return (
        `<div style="overflow-x:auto;margin:24px 0;">` +
        `<table style="width:100%;border-collapse:collapse;font-size:13px;background:#fff;border:1px solid #E9D8C8;">` +
        `<thead><tr style="background:#FAF3EA;">${block.columns
          .map(
            (col) =>
              `<th style="text-align:start;padding:10px 12px;border-bottom:1px solid #E9D8C8;color:#173042;font-weight:700;">${esc(col)}</th>`
          )
          .join('')}</tr></thead>` +
        `<tbody>${block.rows
          .map(
            (row) =>
              `<tr>${row.cells
                .map((cell) => {
                  if (typeof cell === 'string') {
                    return `<td style="padding:10px 12px;border-bottom:1px solid #F3ECE1;color:#29231F;">${esc(cell)}</td>`;
                  }
                  if (cell.ref) {
                    return `<td style="padding:10px 12px;border-bottom:1px solid #F3ECE1;font-weight:600;">${renderPlaceLink(cell.ref, cell.label, lang)}</td>`;
                  }
                  if (cell.targetId) {
                    return `<td style="padding:10px 12px;border-bottom:1px solid #F3ECE1;font-weight:600;"><a href="#${esc(cell.targetId)}" style="color:#173042;text-decoration:underline;">${esc(cell.label)}</a></td>`;
                  }
                  return `<td style="padding:10px 12px;border-bottom:1px solid #F3ECE1;color:#29231F;">${esc(cell.label)}</td>`;
                })
                .join('')}</tr>`
          )
          .join('')}</tbody>` +
        `</table></div>`
      );
    case 'bullet-list': {
      const tag = block.ordered ? 'ol' : 'ul';
      return (
        `<${tag} style="margin:0 0 20px;padding-inline-start:22px;color:#29231F;font-size:15px;line-height:1.7;">` +
        block.items
          .map(
            (item) =>
              `<li style="margin-bottom:8px;">${item.lead ? `<strong style="color:#173042;">${esc(item.lead)} </strong>` : ''}${renderInlineSegments(item.segments, lang)}</li>`
          )
          .join('') +
        `</${tag}>`
      );
    }
    case 'pullquote':
      return (
        `<blockquote style="margin:24px 0;padding:16px 20px;border-inline-start:3px solid #C85A32;background:#FFFDF9;font-size:17px;font-style:italic;line-height:1.6;color:#173042;">` +
        `<p style="margin:0;">${esc(block.quote)}</p>` +
        (block.attribution
          ? `<footer style="margin-top:8px;font-size:13px;font-style:normal;color:#71685F;">— <cite>${esc(block.attribution)}</cite></footer>`
          : '') +
        `</blockquote>`
      );
    case 'figure':
      return (
        `<figure style="margin:24px 0;border:1px solid #E9D8C8;border-radius:12px;overflow:hidden;background:#fff;">` +
        `<img src="${esc(resolveBlogPublicImagePath(block.imageKey))}" alt="${esc(block.caption)}" loading="lazy" style="width:100%;height:auto;display:block;" />` +
        `<figcaption style="padding:10px 14px;font-size:13px;color:#625950;">${block.figNumber ? `<strong>${esc(block.figNumber)}</strong> · ` : ''}${esc(block.caption)}</figcaption>` +
        `</figure>`
      );
    case 'place-dispatch': {
      const resolved = resolveBlogPlace(block.ref, lang);
      const href = localizePath(resolved.url, lang);
      return (
        `<aside style="margin:18px 0;padding:14px 16px;border:1px solid #E9D8C8;border-radius:12px;background:#FFFDF9;">` +
        `<div style="font-size:15px;font-weight:700;color:#173042;">` +
        `<a href="${esc(href)}" style="color:#173042;text-decoration:none;">${esc(resolved.name)}</a>` +
        `<span style="font-weight:400;font-size:13px;color:#71685F;"> · ${esc(resolved.neighborhood)}${resolved.rating ? ` · ★ ${resolved.rating}` : ''}${resolved.priceText ? ` · ${esc(resolved.priceText)}` : ''}</span>` +
        `</div>` +
        `<p style="margin:6px 0 0;font-size:14px;line-height:1.6;color:#374151;">${esc(block.note)}</p>` +
        `</aside>`
      );
    }
    case 'field-ledger':
      return (
        `<section style="margin:24px 0;padding:18px;border:1px solid ${block.tone === 'caution' ? '#C85A32' : '#E9D8C8'};border-radius:12px;background:#FFFDF9;">` +
        `<h3 style="margin:0 0 12px;font-size:14px;font-weight:700;text-transform:uppercase;letter-spacing:0.06em;color:${block.tone === 'caution' ? '#9E4222' : '#173042'};">${esc(block.title)}</h3>` +
        `<dl style="margin:0;display:grid;gap:10px;">` +
        block.rows
          .map(
            (r) =>
              `<div style="padding-bottom:8px;border-bottom:1px solid #F3ECE1;">` +
              `<dt style="font-size:13px;font-weight:700;color:#173042;">${esc(r.label)}: <span style="font-weight:600;color:#8A6D1F;">${esc(r.value)}</span></dt>` +
              (r.detail ? `<dd style="margin:3px 0 0;font-size:13px;line-height:1.5;color:#625950;">${esc(r.detail)}</dd>` : '') +
              `</div>`
          )
          .join('') +
        `</dl></section>`
      );
    default:
      return '';
  }
}

function renderTrustFooter(lang: AppLanguage): string {
  const f = TRUST_PAGES_I18N[lang].footer;
  return (
    `<footer style="margin-top:40px;padding-top:20px;border-top:1px solid #E9D8C8;display:flex;flex-wrap:wrap;justify-content:space-between;gap:12px;align-items:center;font-size:12px;color:#71685F;">` +
    `<div style="display:flex;flex-wrap:wrap;gap:14px;">` +
    `<a href="${esc(localizePath('/', lang))}" style="color:#173042;font-weight:700;text-decoration:none;">Moroccan Mate</a>` +
    `<a href="${esc(localizePath('/blog', lang))}" style="color:#71685F;text-decoration:none;">Blog</a>` +
    `<a href="${esc(localizePath('/about', lang))}" style="color:#71685F;text-decoration:none;">${esc(f.about)}</a>` +
    `<a href="${esc(localizePath('/contact', lang))}" style="color:#71685F;text-decoration:none;">${esc(f.contact)}</a>` +
    `<a href="${esc(localizePath('/privacy', lang))}" style="color:#71685F;text-decoration:none;">${esc(f.privacy)}</a>` +
    `<a href="${esc(localizePath('/terms', lang))}" style="color:#71685F;text-decoration:none;">${esc(f.terms)}</a>` +
    `</div>` +
    `<span>© ${new Date().getFullYear()} Moroccan Mate</span>` +
    `</footer>`
  );
}

const PLACE_SECTION_I18N: Record<
  AppLanguage,
  {
    story: string;
    neighborhood: string;
    pros: string;
    cons: string;
    worries: string;
    rooms: string;
    whoItSuits: string;
    fees: string;
    practical: string;
    products: string;
    howToFind: string;
  }
> = {
  en: {
    story: 'About This Place',
    neighborhood: 'Neighborhood & Location',
    pros: 'What Stands Out',
    cons: 'Keep in Mind',
    worries: 'Honest Traveler Checks',
    rooms: 'Room Types & Starting Rates',
    whoItSuits: 'Best For by Traveler Style',
    fees: 'Taxes & Extra Fees',
    practical: 'Practical Details',
    products: 'What You Can Find Here',
    howToFind: 'How to Find It',
  },
  fr: {
    story: 'À propos de ce lieu',
    neighborhood: 'Quartier et emplacement',
    pros: 'Points forts',
    cons: 'À noter',
    worries: 'Vérifications voyageurs',
    rooms: 'Types de chambres et tarifs',
    whoItSuits: 'Idéal selon votre profil',
    fees: 'Taxes et frais supplémentaires',
    practical: 'Informations pratiques',
    products: 'Ce que vous y trouverez',
    howToFind: 'Comment s’y rendre',
  },
  es: {
    story: 'Sobre este lugar',
    neighborhood: 'Barrio y ubicación',
    pros: 'Lo mejor',
    cons: 'A tener en cuenta',
    worries: 'Verificaciones para viajeros',
    rooms: 'Tipos de habitaciones y tarifas',
    whoItSuits: 'Ideal según tu estilo de viaje',
    fees: 'Impuestos y cargos adicionales',
    practical: 'Detalles prácticos',
    products: 'Qué puedes encontrar aquí',
    howToFind: 'Cómo llegar',
  },
  de: {
    story: 'Über diesen Ort',
    neighborhood: 'Viertel & Lage',
    pros: 'Besonders positiv',
    cons: 'Gut zu wissen',
    worries: 'Ehrliche Hinweise für Reisende',
    rooms: 'Zimmertypen & Richtpreise',
    whoItSuits: 'Passend für Reisetyp',
    fees: 'Steuern & Zusatzgebühren',
    practical: 'Praktische Details',
    products: 'Was es hier gibt',
    howToFind: 'Wegbeschreibung',
  },
  ar: {
    story: 'عن هذا المكان',
    neighborhood: 'الحي والموقع',
    pros: 'أبرز المميزات',
    cons: 'نقاط جديرة بالانتباه',
    worries: 'ملاحظات صادقة للمسافرين',
    rooms: 'أنواع الغرف والأسعار التقريبية',
    whoItSuits: 'مناسب حسب أسلوب سفرك',
    fees: 'الضرائب والرسوم الإضافية',
    practical: 'معلومات عملية',
    products: 'ماذا ستجد هنا',
    howToFind: 'كيفية الوصول',
  },
};

const pages = collectAllPages();

let count = 0;
for (const page of pages) {
  const lang = page.lang || 'en';
  const dir = LANG_META[lang].dir;
  const ui = PRERENDER_UI_I18N[lang];
  const homeUrl = localizePath('/', lang);
  const finderUrl = homeUrl;
  const url = `${BASE_URL}${page.path === '/' ? '/' : page.path}`;

  const hreflangLinks = page.hasLocalizedRoutes
    ? [
        ...SUPPORTED_LANGS.map(
          (l) => `<link rel="alternate" hreflang="${l}" href="${esc(`${BASE_URL}${localizePath(page.basePath, l)}`)}" data-mm-prerender="true" />`
        ),
        `<link rel="alternate" hreflang="x-default" href="${esc(`${BASE_URL}${localizePath(page.basePath, 'en')}`)}" data-mm-prerender="true" />`,
      ]
    : [];

  const ogLocaleAlternates = page.hasLocalizedRoutes
    ? SUPPORTED_LANGS.filter((l) => l !== lang).map(
        (l) => `<meta property="og:locale:alternate" content="${LANG_META[l].ogLocale}" data-mm-prerender="true" />`
      )
    : [];

  const breadcrumbJsonLd =
    page.breadcrumbs && page.breadcrumbs.length > 0
      ? {
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: page.breadcrumbs.map((b, i) => ({
            '@type': 'ListItem',
            position: i + 1,
            name: b.name,
            item: b.item.startsWith('http') ? b.item : `${BASE_URL}${localizePath(b.item, lang)}`,
          })),
        }
      : null;

  const isArticlePage =
    page.basePath.startsWith('/blog/') ||
    page.basePath.startsWith('/place/') ||
    page.basePath.startsWith('/things/');

  const jsonLdCoords =
    page.jsonLd?.geo &&
    Number.isFinite(Number(page.jsonLd.geo.latitude)) &&
    Number.isFinite(Number(page.jsonLd.geo.longitude))
      ? { lat: Number(page.jsonLd.geo.latitude), lng: Number(page.jsonLd.geo.longitude) }
      : undefined;

  const geoMeta = resolveGeoMeta({
    coords: jsonLdCoords,
    cityKey: page.meta?.citySlug,
    cityName: page.meta?.city,
    path: page.basePath,
  });

  const head = [
    `<title data-mm-prerender="true">${esc(page.title)}</title>`,
    `<meta name="description" content="${esc(page.description)}" data-mm-prerender="true" />`,
    `<link rel="canonical" href="${esc(url)}" data-mm-prerender="true" />`,
    ...hreflangLinks,
    `<meta name="geo.region" content="${esc(geoMeta.region)}" data-mm-prerender="true" />`,
    `<meta name="geo.placename" content="${esc(geoMeta.placename)}" data-mm-prerender="true" />`,
    `<meta name="geo.position" content="${geoMeta.lat};${geoMeta.lng}" data-mm-prerender="true" />`,
    `<meta name="ICBM" content="${geoMeta.lat}, ${geoMeta.lng}" data-mm-prerender="true" />`,
    `<meta property="og:type" content="${isArticlePage ? 'article' : 'website'}" data-mm-prerender="true" />`,
    `<meta property="og:site_name" content="Moroccan Mate" data-mm-prerender="true" />`,
    `<meta property="og:locale" content="${LANG_META[lang].ogLocale}" data-mm-prerender="true" />`,
    ...ogLocaleAlternates,
    `<meta property="og:title" content="${esc(page.title)}" data-mm-prerender="true" />`,
    `<meta property="og:description" content="${esc(page.description)}" data-mm-prerender="true" />`,
    `<meta property="og:image" content="${esc(page.image)}" data-mm-prerender="true" />`,
    `<meta property="og:url" content="${esc(url)}" data-mm-prerender="true" />`,
    ...(page.basePath.startsWith('/blog/') && page.meta?.blogArticle?.publishedAt
      ? [
          `<meta property="article:published_time" content="${esc(page.meta.blogArticle.publishedAt)}" data-mm-prerender="true" />`,
          ...(page.meta?.city
            ? [`<meta property="article:section" content="${esc(page.meta.city)}" data-mm-prerender="true" />`]
            : []),
        ]
      : []),
    `<meta name="twitter:card" content="summary_large_image" data-mm-prerender="true" />`,
    `<meta name="twitter:title" content="${esc(page.title)}" data-mm-prerender="true" />`,
    `<meta name="twitter:description" content="${esc(page.description)}" data-mm-prerender="true" />`,
    `<meta name="twitter:image" content="${esc(page.image)}" data-mm-prerender="true" />`,
    ...(page.jsonLd
      ? [`<script type="application/ld+json" data-mm-prerender="true">${jsonEsc(JSON.stringify(page.jsonLd))}</script>`]
      : []),
    ...(breadcrumbJsonLd
      ? [`<script type="application/ld+json" data-mm-prerender="true">${jsonEsc(JSON.stringify(breadcrumbJsonLd))}</script>`]
      : []),
    ...(page.faq && page.faq.length > 0
      ? [
          `<script type="application/ld+json" data-mm-prerender="true">${jsonEsc(
            JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'FAQPage',
              mainEntity: page.faq.map((f) => ({
                '@type': 'Question',
                name: f.question,
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: f.answer,
                },
              })),
            })
          )}</script>`,
        ]
      : []),
  ].join('\n    ');

  let rawBrowseUrl: string | null = null;
  if (page.basePath.startsWith('/place/')) {
    const parts = page.basePath.split('/'); // ['', 'place', city, category, slug, ...]
    rawBrowseUrl = `/finder/${parts[2]}/${parts[3]}`;
  } else if (page.basePath.startsWith('/things/')) {
    const parts = page.basePath.split('/'); // ['', 'things', city, slug]
    rawBrowseUrl = `/finder/${parts[2]}/things-to-do`;
  } else if (page.basePath.startsWith('/finder/')) {
    const parts = page.basePath.split('/'); // ['', 'finder', city, category, slug?]
    rawBrowseUrl = parts[4] ? `/finder/${parts[2]}/${parts[3]}` : `/finder`;
  }
  const browseUrl = rawBrowseUrl ? localizePath(rawBrowseUrl, lang) : null;

  const faqHtml =
    page.faq && page.faq.length > 0
      ? `<div style="margin-top:24px;border-top:1px solid #ddd;padding-top:16px;"><h2>${esc(ui.faqHeading)}</h2>${page.faq
          .map((f) => `<h3>${esc(f.question)}</h3><p>${esc(f.answer)}</p>`)
          .join('')}</div>`
      : '';

  const citySlug = esc((page.meta?.citySlug || page.meta?.city || 'marrakech').toLowerCase().replace(/\s+/g, '_'));
  const cityLabel = page.meta?.city || 'Morocco';

  const cityExploreLinks =
    `<section style="margin-top:36px;padding-top:24px;border-top:1px solid #E9D8C8;">` +
    `<h3 style="font-size:13px;font-weight:700;text-transform:uppercase;letter-spacing:0.08em;color:#71685F;margin-bottom:12px;">${esc(ui.exploreMoreIn)} ${esc(cityLabel)}</h3>` +
    `<div style="display:flex;flex-wrap:wrap;gap:10px;">` +
    `<a href="${esc(localizePath(`/finder/${citySlug}/food`, lang))}" style="padding:6px 14px;border-radius:20px;background:#FAF7F2;border:1px solid #E9D8C8;color:#29231F;font-size:12px;font-weight:600;text-decoration:none;">🍽️ ${esc(ui.foodInCity(cityLabel))}</a>` +
    `<a href="${esc(localizePath(`/finder/${citySlug}/sleep`, lang))}" style="padding:6px 14px;border-radius:20px;background:#FAF7F2;border:1px solid #E9D8C8;color:#29231F;font-size:12px;font-weight:600;text-decoration:none;">🛏️ ${esc(ui.staysInCity(cityLabel))}</a>` +
    `<a href="${esc(localizePath(`/finder/${citySlug}/things-to-do`, lang))}" style="padding:6px 14px;border-radius:20px;background:#FAF7F2;border:1px solid #E9D8C8;color:#29231F;font-size:12px;font-weight:600;text-decoration:none;">✨ ${esc(ui.thingsInCity(cityLabel))}</a>` +
    `<a href="${esc(localizePath(`/finder/${citySlug}/shopping`, lang))}" style="padding:6px 14px;border-radius:20px;background:#FAF7F2;border:1px solid #E9D8C8;color:#29231F;font-size:12px;font-weight:600;text-decoration:none;">🛍️ ${esc(ui.shoppingInCity(cityLabel))}</a>` +
    `</div>` +
    `</section>`;

  let preContent = '';
  if (page.basePath.startsWith('/blog/')) {
    const m = page.meta || {};
    const art = m.blogArticle;
    const bodyHtml =
      art && art.blocks.length > 0
        ? `<div style="margin:24px 0;">${art.blocks.map((b) => renderArticleBlock(b, lang)).join('')}</div>`
        : '';
    const heroHtml = art
      ? `<figure style="margin:20px 0 28px;border:1px solid #E9D8C8;border-radius:14px;overflow:hidden;background:#fff;">` +
        `<img src="${esc(art.heroImageUrl)}" alt="${esc(art.heroCaption || page.h1)}" style="width:100%;height:auto;display:block;" />` +
        (art.heroCaption
          ? `<figcaption style="padding:10px 14px;font-size:13px;color:#625950;">${esc(art.heroCaption)}</figcaption>`
          : '') +
        `</figure>`
      : '';
    const placesHtml =
      m.matchedPlaces && m.matchedPlaces.length > 0
        ? `<section style="margin:28px 0;padding-top:20px;border-top:1px solid #E9D8C8;"><h2 style="font-size:18px;font-weight:700;color:#173042;margin:0 0 12px;">${esc(cityLabel)}</h2><ul style="list-style:none;padding:0;margin:0;display:grid;gap:10px;">${m.matchedPlaces
            .map(
              (p) =>
                `<li style="padding:12px 14px;border:1px solid #e9e1d4;border-radius:12px;background:#fff;">` +
                `<a href="${esc(p.url)}" style="color:#173042;font-weight:700;font-size:15px;text-decoration:none;">${esc(p.name)}</a>` +
                `${p.neighborhood || p.rating ? `<p style="margin:4px 0 0;font-size:13px;color:#66757D;">${p.neighborhood ? esc(p.neighborhood) : ''}${p.rating ? ` · ★ ${p.rating}` : ''}</p>` : ''}` +
                `</li>`
            )
            .join('')}</ul></section>`
        : '';

    preContent =
      `<article dir="${dir}" style="max-width:840px;margin:32px auto;padding:0 20px 48px;font-family:system-ui,-apple-system,sans-serif;color:#29231F;">` +
      `<nav style="font-size:12px;color:#71685F;margin-bottom:16px;">` +
      `<a href="${esc(homeUrl)}" style="color:#71685F;">${esc(ui.home)}</a> / <a href="${esc(localizePath('/blog', lang))}" style="color:#71685F;">Blog</a> / <span>${esc(page.h1)}</span>` +
      `</nav>` +
      `<header style="margin-bottom:20px;">` +
      (art?.kickerCityLabel
        ? `<p style="margin:0 0 8px;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:0.1em;color:#C85A32;">${esc(art.kickerCityLabel)}</p>`
        : '') +
      `<h1 style="font-size:34px;color:#173042;margin:0 0 12px;line-height:1.2;">${esc(page.h1)}</h1>` +
      `<p style="font-size:18px;line-height:1.6;color:#555;margin:0 0 14px;">${esc(m.fullDescription || page.description)}</p>` +
      (art
        ? `<p style="font-size:13px;color:#71685F;margin:0;">${esc(art.authorName)} · ${esc(art.authorRole)} · <time datetime="${esc(art.publishedAt)}">${esc(art.publishedAt)}</time> · ${art.readTimeMinutes} min</p>`
        : '') +
      `</header>` +
      heroHtml +
      bodyHtml +
      placesHtml +
      faqHtml +
      cityExploreLinks +
      renderTrustFooter(lang) +
      `</article>`;
  } else if (page.basePath === '/blog' && page.meta?.blogIndexArticles) {
    const articlesHtml = page.meta.blogIndexArticles
      .map(
        (a) =>
          `<article style="padding:18px;border:1px solid #E9D8C8;border-radius:12px;background:#fff;">` +
          `<p style="margin:0 0 6px;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:0.08em;color:#C85A32;">${esc(a.cityLabel)} · <time datetime="${esc(a.publishedAt)}">${esc(a.publishedAt)}</time> · ${a.readTimeMinutes} min</p>` +
          `<h2 style="margin:0 0 8px;font-size:21px;line-height:1.3;"><a href="${esc(a.url)}" style="color:#173042;text-decoration:none;">${esc(a.title)}</a></h2>` +
          `<p style="margin:0;font-size:15px;line-height:1.6;color:#555;">${esc(a.deck)}</p>` +
          `</article>`
      )
      .join('');

    preContent =
      `<main dir="${dir}" style="max-width:880px;margin:32px auto;padding:0 20px 48px;font-family:system-ui,-apple-system,sans-serif;color:#29231F;">` +
      `<nav style="font-size:12px;color:#71685F;margin-bottom:16px;"><a href="${esc(homeUrl)}" style="color:#71685F;">${esc(ui.home)}</a> / <span>Blog</span></nav>` +
      `<h1 style="font-size:34px;color:#173042;margin:0 0 12px;line-height:1.2;">${esc(page.h1)}</h1>` +
      `<p style="font-size:16px;line-height:1.6;color:#555;margin:0 0 28px;">${esc(page.description)}</p>` +
      `<div style="display:grid;gap:16px;">${articlesHtml}</div>` +
      renderTrustFooter(lang) +
      `</main>`;
  } else if (page.meta?.trustPageKey) {
    const trustBundle = TRUST_PAGES_I18N[lang];
    const key = page.meta.trustPageKey;
    const renderSections = (sections: Array<{ id: string; title: string; paragraphs: string[]; bullets?: string[] }>) =>
      sections
        .map(
          (sec) =>
            `<section id="${esc(sec.id)}" style="padding:24px 0;border-bottom:1px solid #E9D8C8;">` +
            `<h2 style="font-size:22px;font-weight:700;color:#173042;margin:0 0 12px;">${esc(sec.title)}</h2>` +
            sec.paragraphs
              .map((p) => `<p style="font-size:15px;line-height:1.75;color:#29231F;margin:0 0 12px;">${esc(p)}</p>`)
              .join('') +
            (sec.bullets && sec.bullets.length > 0
              ? `<ul style="margin:8px 0 0;padding-inline-start:22px;font-size:15px;line-height:1.7;color:#625950;">${sec.bullets
                  .map((b) => `<li style="margin-bottom:6px;">${esc(b)}</li>`)
                  .join('')}</ul>`
              : '') +
            `</section>`
        )
        .join('');

    let bodyHtml = '';
    let kicker = '';
    let title = page.h1;
    let subtitle = page.description;
    let metaLine = '';

    if (key === 'about') {
      const c = trustBundle.about;
      kicker = c.kicker;
      title = c.title;
      subtitle = c.subtitle;
      metaLine = c.metaLine;
      const principlesHtml =
        `<section style="padding:24px 0;border-bottom:1px solid #E9D8C8;">` +
        `<h2 style="font-size:22px;font-weight:700;color:#173042;margin:0 0 14px;">${esc(c.principlesHeading)}</h2>` +
        `<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:14px;">` +
        c.principles
          .map(
            (p, idx) =>
              `<div style="padding:16px;border:1px solid #E9D8C8;border-radius:12px;background:#FFFDF9;">` +
              `<p style="margin:0 0 4px;font-size:11px;font-weight:700;color:#C85A32;">0${idx + 1}</p>` +
              `<h3 style="margin:0 0 6px;font-size:17px;color:#173042;">${esc(p.title)}</h3>` +
              `<p style="margin:0;font-size:14px;line-height:1.6;color:#625950;">${esc(p.body)}</p>` +
              `</div>`
          )
          .join('') +
        `</div></section>`;
      const ctaHtml =
        `<section style="margin-top:28px;padding:20px;border:1px solid #E9D8C8;border-radius:12px;background:#FFFDF9;">` +
        `<h2 style="margin:0 0 6px;font-size:20px;color:#173042;">${esc(c.ctaTitle)}</h2>` +
        `<p style="margin:0 0 12px;font-size:14px;color:#625950;">${esc(c.ctaBody)}</p>` +
        `<a href="${esc(localizePath('/contact', lang))}" style="color:#C85A32;font-weight:700;margin-inline-end:16px;">${esc(c.ctaPrimary)}</a>` +
        `<a href="${esc(localizePath('/blog', lang))}" style="color:#173042;font-weight:600;">${esc(c.ctaSecondary)}</a>` +
        `</section>`;
      bodyHtml = principlesHtml + renderSections(c.sections) + ctaHtml;
    } else if (key === 'contact') {
      const c = trustBundle.contact;
      kicker = c.kicker;
      title = c.title;
      subtitle = c.subtitle;
      metaLine = c.metaLine;
      bodyHtml =
        `<section style="padding:24px 0;border-bottom:1px solid #E9D8C8;">` +
        `<h2 style="font-size:20px;font-weight:700;color:#173042;margin:0 0 14px;">${esc(c.sidebarTitle)}</h2>` +
        `<dl style="margin:0;display:grid;gap:14px;">` +
        c.sidebarPoints
          .map(
            (pt) =>
              `<div style="padding:14px 16px;border:1px solid #E9D8C8;border-radius:12px;background:#FFFDF9;">` +
              `<dt style="font-size:15px;font-weight:700;color:#173042;">${esc(pt.label)}</dt>` +
              `<dd style="margin:4px 0 0;font-size:14px;line-height:1.6;color:#625950;">${esc(pt.detail)}</dd>` +
              `</div>`
          )
          .join('') +
        `</dl></section>` +
        `<section style="padding:24px 0;">` +
        `<h2 style="font-size:18px;font-weight:700;color:#173042;margin:0 0 10px;">${esc(c.form.topicLabel)}</h2>` +
        `<ul style="margin:0 0 16px;padding-inline-start:20px;font-size:14px;line-height:1.7;color:#29231F;">` +
        c.form.topics.map((t) => `<li>${esc(t)}</li>`).join('') +
        `</ul>` +
        `<p style="font-size:13px;color:#71685F;">${esc(c.privacyNotice)} <a href="${esc(localizePath('/privacy', lang))}" style="color:#C85A32;text-decoration:underline;">${esc(c.privacyLinkLabel)}</a>.</p>` +
        `</section>`;
    } else {
      const c = key === 'privacy' ? trustBundle.privacy : trustBundle.terms;
      kicker = c.kicker;
      title = c.title;
      subtitle = c.subtitle;
      metaLine = c.metaLine;
      bodyHtml = renderSections(c.sections);
    }

    preContent =
      `<main dir="${dir}" style="max-width:840px;margin:32px auto;padding:0 20px 48px;font-family:system-ui,-apple-system,sans-serif;color:#29231F;">` +
      `<nav style="font-size:12px;color:#71685F;margin-bottom:16px;"><a href="${esc(homeUrl)}" style="color:#71685F;">${esc(ui.home)}</a> / <span>${esc(title)}</span></nav>` +
      `<header style="padding-bottom:20px;border-bottom:1px solid #E9D8C8;">` +
      (kicker
        ? `<p style="margin:0 0 8px;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:0.12em;color:#C85A32;">${esc(kicker)}</p>`
        : '') +
      `<h1 style="font-size:34px;color:#173042;margin:0 0 10px;line-height:1.2;">${esc(title)}</h1>` +
      `<p style="font-size:17px;line-height:1.6;color:#555;margin:0 0 10px;">${esc(subtitle)}</p>` +
      (metaLine ? `<p style="font-size:12px;color:#71685F;margin:0;">${esc(metaLine)}</p>` : '') +
      `</header>` +
      bodyHtml +
      renderTrustFooter(lang) +
      `</main>`;
  } else if (page.meta?.matchedPlaces && page.meta.matchedPlaces.length > 0) {
    const matched = page.meta.matchedPlaces;
    const introParagraph = page.meta.intentIntro || page.description;
    const hasAnyPrice = matched.some((p) => typeof p.price === 'number' && p.price > 0);
    const intentCategory = page.meta?.category;
    const formatIntentPrice = (price?: number) => {
      if (!price || price <= 0) return '';
      if (intentCategory === 'sleep') return ui.fromPrice(price);
      if (intentCategory === 'food') return ui.avgPerson(price);
      return `${price} MAD`;
    };
    const hasTableDetails = matched.some((p) => p.neighborhood || p.rating || (hasAnyPrice && p.price) || (p.matchedTraits && p.matchedTraits.length > 0));
    const areaHeader = lang === 'fr' ? 'Quartier' : lang === 'es' ? 'Zona' : lang === 'de' ? 'Viertel' : lang === 'ar' ? 'الحي' : 'Area';
    const ratingHeader = lang === 'fr' ? 'Note' : lang === 'es' ? 'Valoración' : lang === 'de' ? 'Bewertung' : lang === 'ar' ? 'التقييم' : 'Rating';
    const comparisonTableHtml = hasTableDetails
      ? `<section style="margin:20px 0 28px;overflow-x:auto;">` +
        `<table style="width:100%;border-collapse:collapse;font-size:13px;background:#fff;border:1px solid #E9D8C8;border-radius:10px;">` +
        `<thead><tr style="background:#FAF3EA;text-align:left;color:#173042;">` +
        `<th style="padding:10px 12px;border-bottom:1px solid #E9D8C8;">${esc(page.h1)}</th>` +
        `<th style="padding:10px 12px;border-bottom:1px solid #E9D8C8;">${esc(areaHeader)}</th>` +
        `<th style="padding:10px 12px;border-bottom:1px solid #E9D8C8;">${esc(ratingHeader)}</th>` +
        (hasAnyPrice ? `<th style="padding:10px 12px;border-bottom:1px solid #E9D8C8;">MAD</th>` : '') +
        `</tr></thead><tbody>` +
        matched
          .slice(0, 10)
          .map(
            (p) =>
              `<tr>` +
              `<td style="padding:9px 12px;border-bottom:1px solid #F3ECE2;font-weight:600;"><a href="${esc(p.url)}" style="color:#173042;text-decoration:none;">${esc(p.name)}</a></td>` +
              `<td style="padding:9px 12px;border-bottom:1px solid #F3ECE2;color:#66757D;">${esc(p.neighborhood || cityLabel)}</td>` +
              `<td style="padding:9px 12px;border-bottom:1px solid #F3ECE2;color:#B45309;font-weight:600;">${p.rating ? `★ ${p.rating}` : '—'}</td>` +
              (hasAnyPrice ? `<td style="padding:9px 12px;border-bottom:1px solid #F3ECE2;color:#29231F;">${formatIntentPrice(p.price) ? esc(formatIntentPrice(p.price)) : '—'}</td>` : '') +
              `</tr>`
          )
          .join('') +
        `</tbody></table></section>`
      : '';

    const itemsHtml = matched
      .map((p) => {
        const prosHtml =
          p.pros && p.pros.length > 0
            ? `<ul style="margin:8px 0 0;padding-inline-start:18px;font-size:13px;color:#374151;line-height:1.5;">${p.pros
                .map((pro) => `<li>${esc(pro)}</li>`)
                .join('')}</ul>`
            : '';
        const traitsHtml =
          p.matchedTraits && p.matchedTraits.length > 0
            ? `<div style="margin-top:8px;display:flex;flex-wrap:wrap;gap:6px;">${p.matchedTraits
                .map(
                  (tr) =>
                    `<span style="display:inline-block;padding:2px 8px;border-radius:12px;background:#FAF3EA;border:1px solid #E9D8C8;font-size:11px;color:#5A4110;">${esc(tr)}</span>`
                )
                .join('')}</div>`
            : '';
        const formattedPrice = formatIntentPrice(p.price);
        return (
          `<li style="margin-bottom:16px;padding:16px;border:1px solid #e9e1d4;border-radius:12px;background:#fff;">` +
          `<h3 style="margin:0 0 6px;font-size:18px;"><a href="${esc(p.url)}" style="color:#173042;text-decoration:none;">${esc(p.name)}</a></h3>` +
          `<p style="margin:0;font-size:13px;color:#66757D;">${p.neighborhood ? esc(p.neighborhood) + ' · ' : ''}${p.rating ? '★ ' + p.rating + (p.reviewCount ? ` (${p.reviewCount})` : '') : ''}${formattedPrice ? ' · ' + esc(formattedPrice) : ''}</p>` +
          (p.summary ? `<p style="margin:8px 0 0;font-size:14px;line-height:1.55;color:#29231F;">${esc(p.summary)}</p>` : '') +
          prosHtml +
          traitsHtml +
          `<p style="margin:10px 0 0;"><a href="${esc(p.url)}" style="color:#C9A84C;font-weight:bold;font-size:13px;">${esc(ui.viewDetails)} &rarr;</a></p>` +
          `</li>`
        );
      })
      .join('');

    preContent =
      `<div dir="${dir}" style="max-width:860px;margin:32px auto;padding:0 20px;font-family:system-ui,-apple-system,sans-serif;color:#29231F;">` +
      `<nav style="font-size:12px;color:#71685F;margin-bottom:16px;">` +
      `<a href="${esc(homeUrl)}" style="color:#71685F;">${esc(ui.home)}</a> / <a href="${esc(browseUrl || finderUrl)}" style="color:#71685F;">${esc(cityLabel)}</a> / <span>${esc(page.h1)}</span>` +
      `</nav>` +
      `<h1 style="font-size:32px;color:#173042;margin:0 0 12px;line-height:1.2;">${esc(page.h1)}</h1>` +
      `<p style="font-size:16px;line-height:1.6;color:#44382C;margin:0 0 20px;">${esc(introParagraph)}</p>` +
      comparisonTableHtml +
      `<ul style="list-style:none;padding:0;margin:0;">${itemsHtml}</ul>` +
      faqHtml +
      `<div style="margin-top:32px;padding-top:20px;border-top:1px solid #e9e1d4;font-size:13px;">` +
      `<a href="${esc(browseUrl || finderUrl)}" style="color:#C9A84C;font-weight:bold;margin-right:16px;">${esc(ui.exploreMoreIn)} ${esc(cityLabel)}</a>` +
      `<a href="${esc(homeUrl)}" style="color:#71685F;">Moroccan Mate</a>` +
      `</div>` +
      renderTrustFooter(lang) +
      `</div>`;
  } else if (page.basePath.startsWith('/place/') && page.basePath.endsWith('/menu')) {
    const m = page.meta || {};
    const sectionsHtml =
      m.menuSections && m.menuSections.length > 0
        ? m.menuSections
            .map(
              (sec) =>
                `<section style="margin:24px 0;">` +
                `<h2 style="font-size:18px;font-weight:700;color:#173042;margin:0 0 6px;">${esc(sec.title)}</h2>` +
                (sec.description ? `<p style="font-size:13px;color:#71685F;margin:0 0 10px;">${esc(sec.description)}</p>` : '') +
                `<ul style="list-style:none;padding:0;margin:0;border:1px solid #E9D8C8;border-radius:12px;background:#fff;">` +
                sec.items
                  .map(
                    (it) =>
                      `<li style="display:flex;justify-content:space-between;gap:12px;padding:10px 14px;border-bottom:1px solid #F3ECE1;font-size:14px;">` +
                      `<div><span style="font-weight:600;color:#173042;">${esc(it.name)}</span>${it.description ? `<p style="margin:3px 0 0;font-size:12px;color:#66757D;">${esc(it.description)}</p>` : ''}</div>` +
                      `<strong style="color:#8A6D1F;white-space:nowrap;">${it.price > 0 ? `${it.price} MAD` : ''}</strong>` +
                      `</li>`
                  )
                  .join('') +
                `</ul></section>`
            )
            .join('')
        : '';

    const menuPhotosHtml =
      m.menuPhotos && m.menuPhotos.length > 0
        ? `<section style="margin:28px 0;" aria-label="Menu Photos"><h2 style="font-size:18px;font-weight:700;color:#173042;margin:0 0 12px;">Printed Menu Photos (${m.menuPhotos.length})</h2><div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:16px;">${m.menuPhotos
            .map(
              (p) =>
                `<figure style="margin:0;border:1px solid #E9D8C8;border-radius:12px;overflow:hidden;background:#fff;">` +
                `<img src="${esc(p.url)}" alt="${esc(p.alt)}"${p.title ? ` title="${esc(p.title)}"` : ''}${p.width ? ` width="${p.width}"` : ''}${p.height ? ` height="${p.height}"` : ''} loading="lazy" style="width:100%;height:auto;display:block;" />` +
                (p.caption ? `<figcaption style="padding:8px 12px;font-size:12px;color:#555;border-top:1px solid #F3ECE1;">${esc(p.caption)}</figcaption>` : '') +
                `</figure>`
            )
            .join('')}</div></section>`
        : '';

    preContent =
      `<div dir="${dir}" style="max-width:880px;margin:32px auto;padding:0 24px;font-family:system-ui,-apple-system,sans-serif;color:#29231F;">` +
      `<nav style="font-size:12px;color:#71685F;margin-bottom:20px;display:flex;flex-wrap:wrap;gap:6px;align-items:center;">` +
      `<a href="${esc(homeUrl)}" style="color:#71685F;text-decoration:none;">${esc(ui.home)}</a> <span>/</span> ` +
      `<a href="${esc(browseUrl || finderUrl)}" style="color:#71685F;text-decoration:none;">${esc(m.category || 'Food')} · ${esc(cityLabel)}</a> <span>/</span> ` +
      (m.placeUrl ? `<a href="${esc(m.placeUrl)}" style="color:#71685F;text-decoration:none;">${esc(ui.backToPlaceBtn)}</a> <span>/</span> ` : '') +
      `<span style="color:#29231F;font-weight:600;">${esc(page.h1)}</span>` +
      `</nav>` +
      `<header style="margin-bottom:20px;">` +
      `<span style="display:inline-block;padding:3px 10px;border-radius:12px;background:#FAF3EA;color:#C85A32;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:0.1em;margin-bottom:8px;">${esc(ui.menuHeading)} · ${esc(cityLabel)}</span>` +
      `<h1 style="font-size:32px;font-weight:800;color:#173042;margin:4px 0 10px;line-height:1.2;">${esc(page.h1)}</h1>` +
      `<div style="font-size:14px;color:#71685F;display:flex;flex-wrap:wrap;gap:12px;align-items:center;">` +
      (m.neighborhood ? `<span>📍 ${esc(m.neighborhood)}, ${esc(cityLabel)}</span>` : '') +
      (m.rating ? `<span style="font-weight:700;color:#B45309;">★ ${m.rating}${m.reviewCount ? ` (${m.reviewCount} ${esc(ui.reviewsWord)})` : ''}</span>` : '') +
      (m.priceRangeText ? `<span style="font-weight:700;color:#29231F;">💰 ${esc(m.priceRangeText)}</span>` : '') +
      (m.openingHours ? `<span>🕒 ${esc(m.openingHours)}</span>` : '') +
      `</div></header>` +
      `<p style="font-size:16px;line-height:1.65;color:#374151;border-top:1px solid #E9D8C8;padding-top:16px;">${esc(page.description)}</p>` +
      sectionsHtml +
      menuPhotosHtml +
      faqHtml +
      cityExploreLinks +
      `</div>`;
  } else if (page.basePath.startsWith('/place/')) {
    const m = page.meta || {};
    const amenitiesHtml =
      m.amenities && m.amenities.length > 0
        ? `<div style="margin:20px 0;"><h3 style="font-size:14px;font-weight:700;text-transform:uppercase;letter-spacing:0.05em;color:#71685F;margin-bottom:8px;">${esc(ui.amenitiesHeading)}</h3><div style="display:flex;flex-wrap:wrap;gap:8px;">${m.amenities
            .map((a) => `<span style="display:inline-block;padding:4px 10px;border-radius:20px;background:#FAF3EA;color:#8A6D1F;font-size:12px;border:1px solid #E8DAAA;">${esc(a)}</span>`)
            .join('')}</div></div>`
        : '';

    const cuisinesHtml =
      m.cuisines && m.cuisines.length > 0
        ? `<div style="margin:20px 0;"><h3 style="font-size:14px;font-weight:700;text-transform:uppercase;letter-spacing:0.05em;color:#71685F;margin-bottom:8px;">${esc(ui.cuisinesHeading)}</h3><div style="display:flex;flex-wrap:wrap;gap:8px;">${m.cuisines
            .map((c) => `<span style="display:inline-block;padding:4px 10px;border-radius:20px;background:#FAF3EA;color:#8A6D1F;font-size:12px;border:1px solid #E8DAAA;">${esc(c)}</span>`)
            .join('')}</div></div>`
        : '';

    const bestDishesHtml =
      m.bestDishes && m.bestDishes.length > 0
        ? `<div style="margin:20px 0;"><h3 style="font-size:14px;font-weight:700;text-transform:uppercase;letter-spacing:0.05em;color:#71685F;margin-bottom:8px;">${esc(ui.bestDishesHeading)}</h3><div style="display:flex;flex-wrap:wrap;gap:8px;">${m.bestDishes
            .map((d) => `<span style="display:inline-block;padding:4px 10px;border-radius:20px;background:#F5EDE4;color:#29231F;font-size:12px;border:1px solid #E2D4C2;">${esc(d)}</span>`)
            .join('')}</div></div>`
        : '';

    const tipHtml = m.tip
      ? `<div style="margin:20px 0;padding:14px 18px;border-radius:12px;background:#FFFDF9;border:1px solid #E9D8C8;"><h4 style="margin:0 0 4px;font-size:13px;font-weight:700;color:#8A6D1F;text-transform:uppercase;">${esc(ui.localTipHeading)}</h4><p style="margin:0;font-size:14px;color:#29231F;line-height:1.5;">${esc(m.tip)}</p></div>`
      : '';

    const editorialHtml =
      (m.editorialGuide && m.editorialGuide.length > 0) || (m.knowBeforeYouGo && m.knowBeforeYouGo.length > 0)
        ? `<section style="margin:24px 0;padding:20px;border:1px solid #E9D8C8;border-radius:14px;background:#fff;">` +
          `<h2 style="font-size:20px;font-weight:700;color:#173042;margin:0 0 14px;">${esc(ui.editorialHeading)}</h2>` +
          (m.editorialGuide && m.editorialGuide.length > 0
            ? m.editorialGuide
                .map(
                  (sub) =>
                    `<div style="margin-bottom:14px;"><h3 style="font-size:15px;font-weight:700;color:#173042;margin:0 0 4px;">${esc(sub.heading)}</h3><p style="margin:0;font-size:14px;line-height:1.6;color:#374151;">${esc(sub.body)}</p></div>`
                )
                .join('')
            : '') +
          (m.knowBeforeYouGo && m.knowBeforeYouGo.length > 0
            ? `<div style="margin-top:16px;padding-top:14px;border-top:1px solid #EFE6D8;"><h3 style="font-size:14px;font-weight:700;text-transform:uppercase;letter-spacing:0.05em;color:#8A6D1F;margin:0 0 8px;">${esc(ui.knowBeforeHeading)}</h3><ul style="margin:0;padding-left:18px;font-size:14px;color:#374151;line-height:1.6;">${m.knowBeforeYouGo
                .map((b) => `<li style="margin-bottom:4px;">${esc(b)}</li>`)
                .join('')}</ul></div>`
            : '') +
          `</section>`
        : '';

    const inlineMenuPhotosHtml =
      m.menuPhotos && m.menuPhotos.length > 0
        ? `<section style="margin:24px 0;" aria-label="Menu Photos"><h3 style="font-size:16px;font-weight:700;color:#173042;margin:0 0 10px;">Original Menu Photos (${m.menuPhotos.length})</h3><div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(180px,1fr));gap:12px;">${m.menuPhotos
            .map(
              (p) =>
                `<figure style="margin:0;border:1px solid #E9D8C8;border-radius:10px;overflow:hidden;background:#fff;">` +
                `<img src="${esc(p.url)}" alt="${esc(p.alt)}"${p.title ? ` title="${esc(p.title)}"` : ''}${p.width ? ` width="${p.width}"` : ''}${p.height ? ` height="${p.height}"` : ''} loading="lazy" style="width:100%;height:auto;display:block;" />` +
                (p.caption ? `<figcaption style="padding:6px 10px;font-size:11px;color:#555;border-top:1px solid #F3ECE1;">${esc(p.caption)}</figcaption>` : '') +
                `</figure>`
            )
            .join('')}</div></section>`
        : '';

    const inlineMenuHtml =
      (m.menuSections && m.menuSections.length > 0) || inlineMenuPhotosHtml
        ? `<section style="margin:28px 0;"><h2 style="font-size:22px;font-weight:700;color:#173042;margin:0 0 12px;">${esc(ui.menuHeading)}</h2>` +
          (m.menuSections || [])
            .map(
              (sec) =>
                `<details open style="margin-bottom:12px;border:1px solid #E9D8C8;border-radius:12px;background:#fff;">` +
                `<summary style="padding:12px 16px;font-size:16px;font-weight:700;color:#173042;cursor:pointer;">${esc(sec.title)}</summary>` +
                (sec.description ? `<p style="margin:0;padding:0 16px 8px;font-size:13px;color:#71685F;">${esc(sec.description)}</p>` : '') +
                `<ul style="list-style:none;padding:0;margin:0;border-top:1px solid #F3ECE1;">` +
                sec.items
                  .map(
                    (it) =>
                      `<li style="display:flex;justify-content:space-between;gap:12px;padding:10px 16px;border-bottom:1px solid #F7F1E8;font-size:14px;">` +
                      `<div><span style="font-weight:600;color:#173042;">${esc(it.name)}</span>${it.description ? `<p style="margin:2px 0 0;font-size:12px;color:#66757D;">${esc(it.description)}</p>` : ''}</div>` +
                      `<strong style="color:#8A6D1F;white-space:nowrap;">${it.price > 0 ? `${it.price} MAD` : ''}</strong>` +
                      `</li>`
                  )
                  .join('') +
                `</ul></details>`
            )
            .join('') +
          inlineMenuPhotosHtml +
          `</section>`
        : '';

    const nearbyHtml =
      m.nearbyDistances && m.nearbyDistances.length > 0
        ? `<section style="margin:24px 0;"><h3 style="font-size:15px;font-weight:700;color:#173042;margin:0 0 10px;">${esc(ui.nearbyHeading)}</h3><ul style="list-style:none;padding:0;margin:0;display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:10px;">${m.nearbyDistances
            .map(
              (n) =>
                `<li style="padding:10px 12px;border:1px solid #E9D8C8;border-radius:10px;background:#fff;font-size:13px;">` +
                `<strong style="color:#173042;display:block;">${esc(n.name)}</strong>` +
                `<span style="color:#8A6D1F;font-weight:600;">${esc(n.travelLabel)}${n.distanceText ? ` · ${esc(n.distanceText)}` : ''}</span>` +
                `</li>`
            )
            .join('')}</ul></section>`
        : '';

    const sampleReviewsHtml =
      m.sampleReviews && m.sampleReviews.length > 0
        ? `<section style="margin:24px 0;"><h2 style="font-size:20px;font-weight:700;color:#173042;margin:0 0 12px;">${esc(page.h1)} Reviews</h2><div style="display:grid;gap:10px;">${m.sampleReviews
            .map(
              (r) =>
                `<article style="padding:12px 14px;border:1px solid #E9D8C8;border-radius:10px;background:#fff;font-size:13px;">` +
                `<div style="font-weight:700;color:#173042;margin-bottom:4px;">${esc(r.author)} · ★ ${r.rating}</div>` +
                `<p style="margin:0;color:#374151;line-height:1.5;">${esc(r.text)}</p>` +
                `</article>`
            )
            .join('')}</div></section>`
        : '';

    const menuCtaHtml = m.menuUrl
      ? `<p style="margin:16px 0;"><a href="${esc(m.menuUrl)}" style="display:inline-block;padding:10px 18px;border-radius:10px;background:#173042;color:#fff;font-size:13px;font-weight:700;text-decoration:none;">${esc(ui.viewMenuBtn)} &rarr;</a></p>`
      : '';

    const secLbl = PLACE_SECTION_I18N[lang];

    const storyAndNeighborhoodHtml =
      m.customStory || m.neighborhoodOverview || m.locationSummary
        ? `<section style="margin:24px 0;padding:18px 20px;border:1px solid #E9D8C8;border-radius:14px;background:#fff;">` +
          (m.customStory
            ? `<h2 style="font-size:19px;font-weight:700;color:#173042;margin:0 0 8px;">${esc(secLbl.story)}</h2><p style="margin:0 0 ${m.neighborhoodOverview || m.locationSummary ? '16px' : '0'};font-size:15px;line-height:1.7;color:#374151;">${esc(m.customStory)}</p>`
            : '') +
          (m.neighborhoodOverview || m.locationSummary
            ? `<h3 style="font-size:16px;font-weight:700;color:#173042;margin:0 0 6px;">${esc(secLbl.neighborhood)}</h3>` +
              (m.locationSummary ? `<p style="margin:0 0 6px;font-size:13px;font-weight:600;color:#8A6D1F;">${esc(m.locationSummary)}</p>` : '') +
              (m.neighborhoodOverview ? `<p style="margin:0;font-size:14px;line-height:1.65;color:#374151;">${esc(m.neighborhoodOverview)}</p>` : '')
            : '') +
          `</section>`
        : '';

    const prosConsHtml =
      (m.pros && m.pros.length > 0) || (m.cons && m.cons.length > 0)
        ? `<section style="margin:24px 0;display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:14px;">` +
          (m.pros && m.pros.length > 0
            ? `<div style="padding:16px 18px;border:1px solid #D7E7DC;border-radius:12px;background:#F7FBF8;"><h2 style="margin:0 0 10px;font-size:14px;font-weight:700;text-transform:uppercase;letter-spacing:0.05em;color:#1F5C3A;">${esc(secLbl.pros)}</h2><ul style="margin:0;padding-inline-start:18px;font-size:14px;line-height:1.6;color:#29231F;">${m.pros
                .map((p) => `<li style="margin-bottom:6px;">${esc(p)}</li>`)
                .join('')}</ul></div>`
            : '') +
          (m.cons && m.cons.length > 0
            ? `<div style="padding:16px 18px;border:1px solid #EED8CC;border-radius:12px;background:#FFF9F5;"><h2 style="margin:0 0 10px;font-size:14px;font-weight:700;text-transform:uppercase;letter-spacing:0.05em;color:#9E4222;">${esc(secLbl.cons)}</h2><ul style="margin:0;padding-inline-start:18px;font-size:14px;line-height:1.6;color:#29231F;">${m.cons
                .map((c) => `<li style="margin-bottom:6px;">${esc(c)}</li>`)
                .join('')}</ul></div>`
            : '') +
          `</section>`
        : '';

    const worriesHtml =
      m.worries && m.worries.length > 0
        ? `<section style="margin:24px 0;"><h2 style="font-size:20px;font-weight:700;color:#173042;margin:0 0 12px;">${esc(secLbl.worries)}</h2><div style="display:grid;gap:10px;">${m.worries
            .map(
              (w) =>
                `<div style="padding:14px 16px;border:1px solid #E9D8C8;border-radius:12px;background:#FFFDF9;">` +
                `<div style="font-size:14px;font-weight:700;color:#173042;margin-bottom:4px;">${esc(w.title)}${w.tag ? ` <span style="font-size:12px;font-weight:600;color:#8A6D1F;">· ${esc(w.tag)}</span>` : ''}</div>` +
                `<p style="margin:0;font-size:14px;line-height:1.6;color:#374151;">${esc(w.description)}</p>` +
                `</div>`
            )
            .join('')}</div></section>`
        : '';

    const roomTypesHtml =
      m.roomTypes && m.roomTypes.length > 0
        ? `<section style="margin:24px 0;"><h2 style="font-size:20px;font-weight:700;color:#173042;margin:0 0 12px;">${esc(secLbl.rooms)}</h2><ul style="list-style:none;padding:0;margin:0;border:1px solid #E9D8C8;border-radius:12px;background:#fff;">${m.roomTypes
            .map((r) => {
              const metaParts = [r.beds, r.size, r.view].filter(Boolean).map((x) => esc(String(x)));
              return (
                `<li style="display:flex;justify-content:space-between;gap:12px;padding:12px 16px;border-bottom:1px solid #F3ECE1;font-size:14px;">` +
                `<div><strong style="color:#173042;">${esc(r.name)}</strong>${metaParts.length ? `<p style="margin:3px 0 0;font-size:12px;color:#66757D;">${metaParts.join(' · ')}</p>` : ''}</div>` +
                (r.priceMad ? `<strong style="color:#8A6D1F;white-space:nowrap;">${esc(ui.fromPrice(r.priceMad))}</strong>` : '') +
                `</li>`
              );
            })
            .join('')}</ul></section>`
        : '';

    const reviewHighlightsHtml =
      m.reviewHighlights && m.reviewHighlights.length > 0
        ? `<section style="margin:24px 0;"><h2 style="font-size:19px;font-weight:700;color:#173042;margin:0 0 12px;">${esc(secLbl.whoItSuits)}</h2><dl style="margin:0;display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:10px;">${m.reviewHighlights
            .map(
              (h) =>
                `<div style="padding:12px 14px;border:1px solid #E9D8C8;border-radius:10px;background:#FFFDF9;">` +
                `<dt style="font-size:12px;font-weight:700;text-transform:uppercase;letter-spacing:0.05em;color:#C85A32;">${esc(h.audience)}</dt>` +
                `<dd style="margin:4px 0 0;font-size:13px;line-height:1.55;color:#374151;">${esc(h.text)}</dd>` +
                `</div>`
            )
            .join('')}</dl></section>`
        : '';

    const hiddenFeesHtml = m.hiddenFeesNotice
      ? `<div style="margin:20px 0;padding:12px 16px;border-radius:10px;background:#FFF8EB;border:1px solid #EED9B0;font-size:13px;color:#5A4110;"><strong>${esc(secLbl.fees)}:</strong> ${esc(m.hiddenFeesNotice)}</div>`
      : '';

    const productsHtml =
      m.productCategories && m.productCategories.length > 0
        ? `<div style="margin:20px 0;"><h3 style="font-size:14px;font-weight:700;text-transform:uppercase;letter-spacing:0.05em;color:#71685F;margin-bottom:8px;">${esc(secLbl.products)}</h3><div style="display:flex;flex-wrap:wrap;gap:8px;">${m.productCategories
            .map((c) => `<span style="display:inline-block;padding:4px 10px;border-radius:20px;background:#FAF3EA;color:#29231F;font-size:12px;border:1px solid #E8DAAA;">${esc(c)}</span>`)
            .join('')}</div></div>`
        : '';

    const navStepsHtml =
      m.navSteps && m.navSteps.length > 0
        ? `<section style="margin:24px 0;"><h2 style="font-size:18px;font-weight:700;color:#173042;margin:0 0 10px;">${esc(secLbl.howToFind)}</h2><ol style="margin:0;padding-inline-start:20px;font-size:14px;line-height:1.65;color:#374151;">${m.navSteps
            .map((s) => `<li style="margin-bottom:6px;">${esc(s)}</li>`)
            .join('')}</ol></section>`
        : '';

    const practicalDetailsHtml =
      m.practicalDetails && m.practicalDetails.length > 0
        ? `<section style="margin:24px 0;padding:16px 18px;border:1px solid #E9D8C8;border-radius:12px;background:#fff;"><h2 style="font-size:16px;font-weight:700;color:#173042;margin:0 0 12px;">${esc(secLbl.practical)}</h2><dl style="margin:0;display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:10px;">${m.practicalDetails
            .map(
              (d) =>
                `<div><dt style="font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:0.05em;color:#71685F;">${esc(d.label)}</dt>` +
                `<dd style="margin:3px 0 0;font-size:13px;color:#29231F;line-height:1.5;">${esc(d.value)}</dd></div>`
            )
            .join('')}</dl></section>`
        : '';

    const priceLabel = page.basePath.includes('/sleep/')
      ? (m.price ? ui.fromPrice(m.price) : '')
      : (m.priceRangeText || (m.price ? ui.avgPerson(m.price) : ''));

    const leadDescription =
      m.fullDescription && m.fullDescription.trim().length > 0
        ? m.fullDescription.trim()
        : page.description;

    preContent =
      `<div dir="${dir}" style="max-width:880px;margin:32px auto;padding:0 24px;font-family:system-ui,-apple-system,sans-serif;color:#29231F;">` +
      `<nav style="font-size:12px;color:#71685F;margin-bottom:20px;display:flex;flex-wrap:wrap;gap:6px;align-items:center;">` +
      `<a href="${esc(homeUrl)}" style="color:#71685F;text-decoration:none;">${esc(ui.home)}</a> <span>/</span> ` +
      `<a href="${esc(browseUrl || finderUrl)}" style="color:#71685F;text-decoration:none;">${esc(m.category || 'Places')} · ${esc(cityLabel)}</a> <span>/</span> ` +
      `<span style="color:#29231F;font-weight:600;">${esc(page.h1)}</span>` +
      `</nav>` +
      `<header style="margin-bottom:20px;">` +
      `<span style="display:inline-block;padding:3px 10px;border-radius:12px;background:#FAF3EA;color:#C85A32;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:0.1em;margin-bottom:8px;">${esc(m.category || 'Spot')} · ${esc(cityLabel)}</span>` +
      `<h1 style="font-size:32px;font-weight:800;color:#173042;margin:4px 0 10px;line-height:1.2;">${esc(page.h1)}</h1>` +
      `<div style="font-size:14px;color:#71685F;display:flex;flex-wrap:wrap;gap:12px;align-items:center;">` +
      (m.neighborhood ? `<span>📍 ${esc(m.neighborhood)}, ${esc(cityLabel)}</span>` : '') +
      (m.rating ? `<span style="font-weight:700;color:#B45309;">★ ${m.rating}${m.reviewCount ? ` (${m.reviewCount} ${esc(ui.reviewsWord)})` : ''}</span>` : '') +
      (priceLabel ? `<span style="font-weight:700;color:#29231F;">💰 ${esc(priceLabel)}</span>` : '') +
      (m.openingHours ? `<span>🕒 ${esc(m.openingHours)}</span>` : '') +
      `</div>` +
      (m.seasonalHoursNote ? `<p style="margin:8px 0 0;font-size:13px;color:#065F46;">${esc(m.seasonalHoursNote)}</p>` : '') +
      `</header>` +
      `<section style="margin:24px 0;font-size:16px;line-height:1.65;color:#374151;border-top:1px solid #E9D8C8;padding-top:20px;">` +
      `<p style="margin:0 0 16px;">${esc(leadDescription)}</p>` +
      (m.address ? `<p style="font-size:14px;color:#66757D;margin:0 0 16px;"><strong>${esc(ui.addressLabel)}:</strong> ${esc(m.address)}</p>` : '') +
      menuCtaHtml +
      `</section>` +
      storyAndNeighborhoodHtml +
      editorialHtml +
      prosConsHtml +
      worriesHtml +
      roomTypesHtml +
      reviewHighlightsHtml +
      hiddenFeesHtml +
      inlineMenuHtml +
      productsHtml +
      cuisinesHtml +
      bestDishesHtml +
      amenitiesHtml +
      practicalDetailsHtml +
      navStepsHtml +
      nearbyHtml +
      tipHtml +
      sampleReviewsHtml +
      faqHtml +
      cityExploreLinks +
      renderTrustFooter(lang) +
      `</div>`;
  } else if (page.basePath.startsWith('/things/')) {
    const m = page.meta || {};
    const highlightsHtml =
      m.highlights && m.highlights.length > 0
        ? `<div style="margin:24px 0;"><h3 style="font-size:16px;font-weight:700;color:#173042;margin-bottom:12px;">${esc(ui.highlightsHeading)}</h3><ul style="list-style:disc;padding-left:20px;color:#374151;line-height:1.6;">${m.highlights
            .map((h) => `<li style="margin-bottom:6px;">${esc(h)}</li>`)
            .join('')}</ul></div>`
        : '';

    const includedHtml =
      m.includedServices && m.includedServices.length > 0
        ? `<div style="margin:24px 0;"><h3 style="font-size:16px;font-weight:700;color:#173042;margin-bottom:12px;">${esc(ui.includedHeading)}</h3><ul style="list-style:none;padding-left:0;color:#374151;line-height:1.6;">${m.includedServices
            .map((inc) => `<li style="margin-bottom:6px;">✓ ${esc(inc)}</li>`)
            .join('')}</ul></div>`
        : '';

    const requirementsHtml =
      m.requirements && m.requirements.length > 0
        ? `<div style="margin:20px 0;padding:14px 18px;border-radius:12px;background:#FFFDF9;border-left:4px solid #C9A84C;border:1px solid #E9D8C8;"><h4 style="margin:0 0 4px;font-size:13px;font-weight:700;color:#8A6D1F;text-transform:uppercase;">${esc(ui.whatToKnowHeading)}</h4><p style="margin:0;font-size:14px;color:#29231F;line-height:1.5;">${m.requirements.map((r) => esc(r)).join(' • ')}</p></div>`
        : '';

    const thingsSampleReviewsHtml =
      m.sampleReviews && m.sampleReviews.length > 0
        ? `<section style="margin:24px 0;"><h2 style="font-size:20px;font-weight:700;color:#173042;margin:0 0 12px;">${esc(page.h1)} Reviews</h2><div style="display:grid;gap:10px;">${m.sampleReviews
            .map(
              (r) =>
                `<article style="padding:12px 14px;border:1px solid #E9D8C8;border-radius:10px;background:#fff;font-size:13px;">` +
                `<div style="font-weight:700;color:#173042;margin-bottom:4px;">${esc(r.author)} · ★ ${r.rating}</div>` +
                `<p style="margin:0;color:#374151;line-height:1.5;">${esc(r.text)}</p>` +
                `</article>`
            )
            .join('')}</div></section>`
        : '';

    preContent =
      `<div dir="${dir}" style="max-width:880px;margin:32px auto;padding:0 24px;font-family:system-ui,-apple-system,sans-serif;color:#29231F;">` +
      `<nav style="font-size:12px;color:#71685F;margin-bottom:20px;display:flex;flex-wrap:wrap;gap:6px;align-items:center;">` +
      `<a href="${esc(homeUrl)}" style="color:#71685F;text-decoration:none;">${esc(ui.home)}</a> <span>/</span> ` +
      `<a href="${esc(browseUrl || finderUrl)}" style="color:#71685F;text-decoration:none;">${esc(ui.thingsInCity(cityLabel))}</a> <span>/</span> ` +
      `<span style="color:#29231F;font-weight:600;">${esc(page.h1)}</span>` +
      `</nav>` +
      `<header style="margin-bottom:20px;">` +
      `<span style="display:inline-block;padding:3px 10px;border-radius:12px;background:#FAF3EA;color:#C85A32;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:0.1em;margin-bottom:8px;">${esc(m.category || ui.thingsToDo)} · ${esc(cityLabel)}</span>` +
      `<h1 style="font-size:32px;font-weight:800;color:#173042;margin:4px 0 10px;line-height:1.2;">${esc(page.h1)}</h1>` +
      `<div style="font-size:14px;color:#71685F;display:flex;flex-wrap:wrap;gap:12px;align-items:center;">` +
      (m.neighborhood ? `<span>📍 ${esc(m.neighborhood)}, ${esc(cityLabel)}</span>` : '') +
      (m.price !== undefined ? `<span style="font-weight:700;color:#29231F;">💰 ${m.price > 0 ? `${m.price} MAD` : esc(ui.freeEntry)}</span>` : '') +
      (m.durationMinutes ? `<span>⏱️ ~${m.durationMinutes} min</span>` : '') +
      (m.openingHours ? `<span>🕒 ${esc(m.openingHours)}</span>` : '') +
      `</div>` +
      `</header>` +
      `<section style="margin:24px 0;font-size:16px;line-height:1.65;color:#374151;border-top:1px solid #E9D8C8;padding-top:20px;">` +
      `<p style="margin:0 0 16px;font-size:16px;line-height:1.6;">${esc(m.fullDescription || page.description)}</p>` +
      (m.address ? `<p style="font-size:14px;color:#66757D;margin:0 0 16px;"><strong>${esc(ui.addressLabel)}:</strong> ${esc(m.address)}</p>` : '') +
      `</section>` +
      highlightsHtml +
      includedHtml +
      requirementsHtml +
      thingsSampleReviewsHtml +
      faqHtml +
      cityExploreLinks +
      `<footer style="margin-top:36px;padding-top:20px;border-top:1px solid #E9D8C8;display:flex;justify-content:space-between;align-items:center;font-size:12px;color:#71685F;">` +
      `<a href="${esc(homeUrl)}" style="color:#C9A84C;font-weight:700;text-decoration:none;">Moroccan Mate</a>` +
      `<span>© ${new Date().getFullYear()} Moroccan Mate</span>` +
      `</footer>` +
      `</div>`;
  } else if (page.basePath === '/') {
    const homeSeo = HOME_SEO_I18N[lang];
    preContent =
      `<div dir="${dir}" style="max-width:840px;margin:32px auto;padding:0 20px;font-family:system-ui,-apple-system,sans-serif;color:#29231F;">` +
      `<h1 style="font-size:36px;color:#173042;margin:0 0 12px;line-height:1.2;">${esc(homeSeo.h1)}</h1>` +
      `<p style="font-size:18px;line-height:1.5;color:#555;margin:0 0 24px;">${esc(homeSeo.heroSubtitle)}</p>` +
      `<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:16px;margin:32px 0;">` +
      `<div style="padding:16px;border:1px solid #e9e1d4;border-radius:12px;"><h3 style="margin:0 0 8px;color:#C2613C;">${esc(ui.whereToEat)}</h3><p style="margin:0;font-size:14px;color:#666;">${esc(ui.whereToEatDesc)}</p></div>` +
      `<div style="padding:16px;border:1px solid #e9e1d4;border-radius:12px;"><h3 style="margin:0 0 8px;color:#C2613C;">${esc(ui.whereToStay)}</h3><p style="margin:0;font-size:14px;color:#666;">${esc(ui.whereToStayDesc)}</p></div>` +
      `<div style="padding:16px;border:1px solid #e9e1d4;border-radius:12px;"><h3 style="margin:0 0 8px;color:#C2613C;">${esc(ui.thingsToDo)}</h3><p style="margin:0;font-size:14px;color:#666;">${esc(ui.thingsToDoDesc)}</p></div>` +
      `<div style="padding:16px;border:1px solid #e9e1d4;border-radius:12px;"><h3 style="margin:0 0 8px;color:#C2613C;">${esc(ui.shopping)}</h3><p style="margin:0;font-size:14px;color:#666;">${esc(ui.shoppingDesc)}</p></div>` +
      `</div>` +
      `<div style="margin-top:32px;padding-top:20px;border-top:1px solid #e9e1d4;font-size:14px;">` +
      `<a href="${esc(finderUrl)}" style="color:#C9A84C;font-weight:bold;margin-right:16px;">${esc(ui.launchFinder)}</a>` +
      `<a href="${esc(localizePath('/finder/marrakech/food', lang))}" style="color:#71685F;margin-right:16px;">Marrakech</a>` +
      `<a href="${esc(localizePath('/finder/fes/sleep', lang))}" style="color:#71685F;">Fès</a>` +
      `</div>` +
      renderTrustFooter(lang) +
      `</div>`;
  } else if (page.basePath === '/move-around' || page.basePath.startsWith('/move-around/')) {
    const isCityMove = page.basePath !== '/move-around';
    const moveNav = isCityMove
      ? `<p style="font-size:13px;margin:0 0 18px;"><a href="/move-around" style="color:#C85A32;font-weight:600;text-decoration:underline;">← Move Around Morocco (All Cities Hub)</a></p>`
      : `<p style="font-size:13px;margin:0 0 18px;">Live city guides: <a href="/move-around/marrakech" style="color:#C85A32;font-weight:600;text-decoration:underline;">Move Around Marrakech (180+ routes)</a></p>`;
    preContent =
      `<div dir="${dir}" style="max-width:840px;margin:32px auto;padding:0 20px;font-family:system-ui,-apple-system,sans-serif;color:#29231F;">` +
      `<h1 style="font-size:32px;color:#173042;margin:0 0 12px;line-height:1.2;">${esc(page.h1)}</h1>` +
      `<p style="font-size:16px;line-height:1.5;color:#555;margin:0 0 20px;">${esc(page.description)}</p>` +
      moveNav +
      faqHtml +
      `<div style="margin-top:32px;padding-top:20px;border-top:1px solid #e9e1d4;font-size:13px;">` +
      `<a href="${esc(browseUrl || finderUrl)}" style="color:#C9A84C;font-weight:bold;margin-right:16px;">${esc(ui.launchFinder)}</a>` +
      `<a href="${esc(homeUrl)}" style="color:#71685F;">${esc(ui.home)}</a>` +
      `</div>` +
      `</div>`;
  } else {
    preContent =
      `<div dir="${dir}" style="max-width:840px;margin:32px auto;padding:0 20px;font-family:system-ui,-apple-system,sans-serif;color:#29231F;">` +
      `<h1 style="font-size:32px;color:#173042;margin:0 0 12px;line-height:1.2;">${esc(page.h1)}</h1>` +
      `<p style="font-size:16px;line-height:1.5;color:#555;margin:0 0 24px;">${esc(page.description)}</p>` +
      faqHtml +
      `<div style="margin-top:32px;padding-top:20px;border-top:1px solid #e9e1d4;font-size:13px;">` +
      `<a href="${esc(browseUrl || finderUrl)}" style="color:#C9A84C;font-weight:bold;margin-right:16px;">${esc(ui.launchFinder)}</a>` +
      `<a href="${esc(homeUrl)}" style="color:#71685F;">${esc(ui.home)}</a>` +
      `</div>` +
      `</div>`;
  }

  const rootReplacement =
    `<div id="root" style="min-height: 100%;">` +
    `<div class="mm-prerender-seo">${preContent}</div>` +
    `</div>`;

  let html = stripped.replace(/<html\s+lang="[^"]*"/i, `<html lang="${lang}" dir="${dir}"`);
  const markerMatch = /<!--app-root-start-->[\s\S]*?<!--app-root-end-->/i;
  const fallbackRootMatch = /<div id="root"[^>]*>[\s\S]*?(?=\s*<script\b)/i;
  if (markerMatch.test(html)) {
    html = html.replace(markerMatch, rootReplacement);
  } else if (fallbackRootMatch.test(html)) {
    html = html.replace(fallbackRootMatch, rootReplacement);
  } else {
    html = html.replace('<body>', `<body>\n${rootReplacement}`);
  }

  html = html.replace('</head>', `    ${head}\n  </head>`);

  const file = join(dist, page.path.replace(/^\//, ''), 'index.html');
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, html);

  if (page.path !== '/') {
    const flatFile = join(dist, `${page.path.replace(/^\//, '')}.html`);
    mkdirSync(dirname(flatFile), { recursive: true });
    writeFileSync(flatFile, html);
  }
  count++;
}

console.log(`[prerender] wrote ${count} pre-rendered pages into dist/`);

try {
  copyFileSync(resolve(process.cwd(), 'public', 'robots.txt'), resolve(dist, 'robots.txt'));
  copyFileSync(resolve(process.cwd(), 'public', 'sitemap.xml'), resolve(dist, 'sitemap.xml'));
  copyFileSync(resolve(process.cwd(), 'public', 'llms.txt'), resolve(dist, 'llms.txt'));
  copyFileSync(resolve(process.cwd(), 'public', 'sitemap.xsl'), resolve(dist, 'sitemap.xsl'));
} catch (e) {
  console.warn('[prerender] warning syncing robots/sitemap/llms:', e);
}
