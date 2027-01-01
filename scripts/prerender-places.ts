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
import { readFileSync, writeFileSync, mkdirSync, copyFileSync, readdirSync } from 'fs';
import { resolve, dirname, join } from 'path';
import { collectAllPages, BASE_URL } from './page-data';
import { SUPPORTED_LANGS, LANG_META, localizePath, type AppLanguage } from '../src/utils/localeRouting';
import { HOME_SEO_I18N, PRERENDER_UI_I18N } from '../src/data/seo/i18nSeo';
import { resolveGeoMeta } from '../src/data/seo/seoEngine';
import { TRUST_PAGES_I18N } from '../src/data/trustPagesI18n';
import { CREATOR_PROFILE } from '../src/data/creatorProfile';
import { resolveBlogPlace } from '../src/data/blog/placeResolver';
import { resolveBlogPublicImagePath } from '../src/data/blog/imagePaths';
import { BLOG_UI_I18N } from '../src/data/blog/blogUiI18n';
import { cityMap } from '../src/data/cities';
import { RECOMMENDED_CITY_IDS } from '../src/utils/homeGuides';
import type { ArticleBlock, InlineSegment, PlaceRef } from '../src/data/blog/types';

const dist = resolve(process.cwd(), 'dist');
const template = readFileSync(join(dist, 'index.html'), 'utf8');

const distAssetFiles: string[] = (() => {
  try {
    return readdirSync(join(dist, 'assets'));
  } catch {
    return [];
  }
})();

function resolveDistAsset(prefix: string, exts: string[], fallback = ''): string {
  const match = distAssetFiles.find(
    (name) => name.startsWith(prefix) && exts.some((ext) => name.endsWith(ext))
  );
  return match ? `/assets/${match}` : fallback;
}

const HOME_ASSETS = {
  logo: resolveDistAsset('logo-', ['.png', '.webp'], '/logo192.png'),
  hero: resolveDistAsset('finder_hero_matte_', ['.webp', '.png', '.jpg'], ''),
  food: resolveDistAsset('home_category_food_circle-', ['.webp', '.png'], ''),
  sleep: resolveDistAsset('home_category_sleep_circle-', ['.webp', '.png'], ''),
  things: resolveDistAsset('home_category_things_circle-', ['.webp', '.png'], ''),
  shopping: resolveDistAsset('home_category_shopping_circle-', ['.webp', '.png'], ''),
  camel: resolveDistAsset('camel_guide_comfort-', ['.png', '.webp'], ''),
};

const LOCALE_COPY: Record<AppLanguage, any> = (() => {
  const out = {} as Record<AppLanguage, any>;
  for (const l of SUPPORTED_LANGS) {
    try {
      out[l] = JSON.parse(readFileSync(resolve(process.cwd(), 'src', 'locales', `${l}.json`), 'utf8'));
    } catch {
      out[l] = {};
    }
  }
  return out;
})();

// Strip the generic head tags — each page gets its own
const stripped = template
  .replace(/<title>[\s\S]*?<\/title>/i, '')
  .replace(/<meta\s+name="description"[^>]*>/gi, '')
  .replace(/<link\s+rel="canonical"[^>]*>/gi, '')
  .replace(/<meta\s+property="og:[^>]*>/gi, '')
  .replace(/<meta\s+name="twitter:[^>]*>/gi, '');

// Save the clean Vite splash shell BEFORE pre-rendering overwrites dist/index.html
// so non-prerendered routes show a calm branded splash instead of flashing the homepage.
const appShellHtml = stripped.replace(
  '</head>',
  `    <title>Moroccan Mate</title>\n` +
    `    <meta name="description" content="Discover the best places to eat, stays, local shops, and things to do across Morocco." />\n` +
    `  </head>`
);
mkdirSync(dist, { recursive: true });
writeFileSync(join(dist, 'app-shell.html'), appShellHtml);

const esc = (s: string) =>
  String(s)
    .replace(/&/g, '\u0026amp;')
    .replace(/</g, '\u0026lt;')
    .replace(/>/g, '\u0026gt;')
    .replace(/"/g, '\u0026quot;');
const jsonEsc = (s: string) => s.replace(/</g, '\\u003c').replace(/>/g, '\\u003e').replace(/&/g, '\\u0026');

function renderPlaceLink(
  ref: PlaceRef,
  label: string,
  lang: AppLanguage,
  safeHref: (rawPath: string) => string = (p) => localizePath(p, lang)
): string {
  const resolved = resolveBlogPlace(ref, lang);
  const href = safeHref(resolved.url);
  return `<a href="${esc(href)}" style="color:#C85A32;text-decoration:underline;">${esc(label)}</a>`;
}

function renderInlineSegments(
  segments: InlineSegment[],
  lang: AppLanguage,
  safeHref: (rawPath: string) => string = (p) => localizePath(p, lang)
): string {
  return segments
    .map((seg) => {
      switch (seg.type) {
        case 'text':
          return esc(seg.text);
        case 'strong':
          return `<strong style="color:#173042;">${esc(seg.text)}</strong>`;
        case 'place':
          return renderPlaceLink(seg.ref, seg.label, lang, safeHref);
        case 'blog':
          return `<a href="${esc(safeHref(`/blog/${seg.slug}`))}" style="color:#C85A32;text-decoration:underline;">${esc(seg.label)}</a>`;
        case 'link':
          return `<a href="${esc(safeHref(seg.to))}" style="color:#5E6D3B;font-weight:600;text-decoration:underline;">${esc(seg.label)}</a>`;
        case 'finder':
          return `<a href="${esc(safeHref(`/finder/${seg.city}/${seg.category}`))}" style="color:#C85A32;text-decoration:underline;">${esc(seg.label)}</a>`;
        default:
          return '';
      }
    })
    .join('');
}

function renderArticleBlock(
  block: ArticleBlock,
  lang: AppLanguage,
  safeHref: (rawPath: string) => string = (p) => localizePath(p, lang)
): string {
  switch (block.type) {
    case 'paragraph':
      return `<p style="font-size:16px;line-height:1.75;color:#29231F;margin:0 0 18px;">${renderInlineSegments(block.segments, lang, safeHref)}</p>`;
    case 'heading':
      return `<h2 id="${esc(block.id)}" style="font-size:24px;font-weight:700;color:#173042;margin:34px 0 12px;line-height:1.25;">${block.index ? `<span style="color:#C85A32;margin-inline-end:8px;font-size:14px;">${esc(block.index)}</span>` : ''}${esc(block.text)}</h2>`;
    case 'subheading': {
      const ui = BLOG_UI_I18N[lang];
      const titleHtml = block.ref
        ? renderPlaceLink(block.ref, block.text, lang, safeHref)
        : esc(block.text);
      const locationHtml =
        !block.ref && (block.address || block.mapsUrl)
          ? `<p style="font-size:13px;color:#574F46;margin:4px 0 12px;">` +
            (block.address
              ? `<strong style="color:#173042;">${esc(ui.addressLabel)}:</strong> ${esc(block.address)}`
              : '') +
            (block.address && block.mapsUrl ? ' · ' : '') +
            (block.mapsUrl
              ? `<a href="${esc(block.mapsUrl)}" target="_blank" rel="noopener noreferrer" style="color:#C85A32;font-weight:600;text-decoration:underline;">${esc(ui.googleMapsDirections)}</a>`
              : '') +
            `</p>`
          : '';
      return (
        `<h3 id="${esc(block.id)}" style="font-size:19px;font-weight:700;color:#173042;margin:26px 0 6px;line-height:1.3;">` +
        `${block.rank ? `<span style="color:#8A6D1F;margin-inline-end:6px;">${esc(block.rank)}</span>` : ''}${titleHtml}` +
        `</h3>` +
        (block.subtitle
          ? `<p style="font-size:13px;color:#71685F;margin:0 0 8px;">${esc(block.subtitle)}</p>`
          : '') +
        locationHtml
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
                    return `<td style="padding:10px 12px;border-bottom:1px solid #F3ECE1;font-weight:600;">${renderPlaceLink(cell.ref, cell.label, lang, safeHref)}</td>`;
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
              `<li style="margin-bottom:8px;">${item.lead ? `<strong style="color:#173042;">${esc(item.lead)} </strong>` : ''}${renderInlineSegments(item.segments, lang, safeHref)}</li>`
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
      const href = safeHref(resolved.url);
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
  const sitemapLabel =
    lang === 'fr' ? 'Plan du site' : lang === 'es' ? 'Mapa del sitio' : lang === 'de' ? 'Übersicht' : lang === 'ar' ? 'خريطة الموقع' : 'Sitemap';
  return (
    `<footer style="margin-top:40px;padding-top:20px;border-top:1px solid #E9D8C8;display:flex;flex-wrap:wrap;justify-content:space-between;gap:12px;align-items:center;font-size:12px;color:#71685F;">` +
    `<div style="display:flex;flex-wrap:wrap;gap:14px;">` +
    `<a href="${esc(localizePath('/', lang))}" style="color:#173042;font-weight:700;text-decoration:none;">Moroccan Mate</a>` +
    `<a href="${esc(localizePath('/blog', lang))}" style="color:#71685F;text-decoration:none;">Blog</a>` +
    `<a href="${esc(localizePath('/sitemap', lang))}" style="color:#71685F;text-decoration:none;">${esc(sitemapLabel)}</a>` +
    `<a href="${esc(localizePath('/about', lang))}" style="color:#71685F;text-decoration:none;">${esc(f.about)}</a>` +
    `<a href="${esc(localizePath('/contact', lang))}" style="color:#71685F;text-decoration:none;">${esc(f.contact)}</a>` +
    `<a href="${esc(localizePath('/privacy', lang))}" style="color:#71685F;text-decoration:none;">${esc(f.privacy)}</a>` +
    `<a href="${esc(localizePath('/terms', lang))}" style="color:#71685F;text-decoration:none;">${esc(f.terms)}</a>` +
    `</div>` +
    `<span>© ${new Date().getFullYear()} Moroccan Mate</span>` +
    `</footer>`
  );
}

const HOME_PRERENDER_CSS = `<style data-mm-prerender="true">
.mm-ph{min-height:100vh;background:#F5EFE6;color:#1F241D;font-family:'Plus Jakarta Sans','DM Sans','Inter',system-ui,-apple-system,sans-serif;}
.mm-ph[dir="rtl"]{font-family:'Noto Sans Arabic','Plus Jakarta Sans',system-ui,sans-serif;}
.mm-ph-serif{font-family:'Playfair Display',Georgia,serif;}
.mm-ph[dir="rtl"] .mm-ph-serif{font-family:'Noto Sans Arabic','Playfair Display',Georgia,serif;}
.mm-ph-hdr{position:relative;z-index:40;max-width:1400px;margin:0 auto;padding:16px 16px 0;display:flex;align-items:center;justify-content:space-between;gap:8px;box-sizing:border-box;}
.mm-ph-brand{display:flex;align-items:center;gap:10px;min-width:0;text-decoration:none;color:inherit;}
.mm-ph-tile{background:#FFFDF9;border:1px solid #E6DCCB;border-radius:16px;box-shadow:0 6px 16px -4px rgba(68,52,34,.09),inset 0 1px 0 rgba(255,255,255,.92);display:inline-flex;align-items:center;justify-content:center;color:#1F241D;text-decoration:none;white-space:nowrap;flex-shrink:0;}
.mm-ph-logo-box{width:36px;height:36px;padding:6px;box-sizing:border-box;}
.mm-ph-logo-txt{font-size:16px;font-weight:600;line-height:1;margin:0;color:#1F241D;white-space:nowrap;}
.mm-ph-tagline{display:none;font-size:9px;font-weight:700;text-transform:uppercase;letter-spacing:.22em;color:#615B52;margin:4px 0 0;}
.mm-ph-nav{display:flex;align-items:center;gap:6px;flex-shrink:0;}
.mm-ph-guide{display:none;font-size:12px;color:#615B52;margin-inline-end:4px;white-space:nowrap;}
.mm-ph-nav-btn{gap:6px;padding:8px 10px;font-size:12px;font-weight:600;}
.mm-ph-nav-label{display:none;}
.mm-ph-hero{position:relative;overflow-x:clip;}
.mm-ph-hero-bg{position:absolute;inset:0;pointer-events:none;overflow:hidden;}
.mm-ph-hero-bg img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;display:block;}
.mm-ph-hero-scrim{position:absolute;inset:0;background:linear-gradient(to bottom,rgba(245,239,230,.8),rgba(245,239,230,.4),#F5EFE6);}
.mm-ph-inner{position:relative;z-index:20;max-width:1400px;margin:0 auto;padding:16px 16px 24px;display:flex;flex-direction:column;align-items:center;text-align:center;box-sizing:border-box;}
.mm-ph-h1{margin:0;font-weight:500;font-size:26px;line-height:1.08;letter-spacing:-.02em;max-width:680px;color:#1F241D;text-wrap:balance;}
.mm-ph-br{display:none;}
.mm-ph-search{margin:16px auto 0;width:100%;max-width:600px;background:#FFFDF9;border:1px solid #E6DCCB;border-radius:9999px;padding:12px 18px;display:flex;align-items:center;gap:10px;box-shadow:0 12px 28px -10px rgba(68,52,34,.1),inset 0 1px 0 rgba(255,255,255,.95);box-sizing:border-box;color:#7E766B;font-size:13px;text-align:start;}
.mm-ph-citybar-wrap{margin-top:12px;width:100%;max-width:980px;}
.mm-ph-citybar{background:#FFFDF9;border:1px solid #E6DCCB;border-radius:16px;padding:6px 12px;display:flex;align-items:center;justify-content:center;gap:4px;flex-wrap:wrap;box-shadow:0 10px 28px -8px rgba(68,52,34,.09),inset 0 1px 0 rgba(255,255,255,.9);}
.mm-ph-dest-lbl{font-size:10px;font-weight:700;text-transform:uppercase;letter-spacing:.14em;color:#615B52;margin-inline-end:2px;white-space:nowrap;}
.mm-ph-city{padding:4px 10px;border-radius:12px;font-size:12px;font-weight:500;color:#1F241D;text-decoration:none;white-space:nowrap;}
.mm-ph-city-more{display:inline-flex;align-items:center;gap:4px;padding:4px 10px;border-radius:12px;font-size:12px;font-weight:600;color:#1F241D;background:#EFE7DA;border:1px solid #E6DCCB;white-space:nowrap;text-decoration:none;}
.mm-ph-grid-wrap{position:relative;margin-top:12px;width:100%;max-width:1200px;}
.mm-ph-camel{display:flex;justify-content:flex-end;align-items:flex-end;margin-bottom:-4px;position:relative;z-index:20;pointer-events:none;}
.mm-ph-camel-in{display:flex;flex-direction:row;align-items:center;gap:8px;}
.mm-ph-bubble{position:relative;max-width:195px;border-radius:16px;border:2px solid #C9A84C;background:rgba(255,253,249,.95);padding:6px 12px;text-align:start;box-shadow:0 8px 22px -6px rgba(68,52,34,.2);font-size:11px;font-weight:600;line-height:1.35;color:#1F241D;}
.mm-ph-camel img{width:102px;max-height:104px;height:auto;object-fit:contain;filter:drop-shadow(0 8px 16px rgba(68,52,34,.18));}
.mm-ph[dir="rtl"] .mm-ph-camel img{transform:scaleX(-1);}
.mm-ph-grid{display:grid;grid-template-columns:1fr;gap:14px;position:relative;z-index:20;}
.mm-ph-card{position:relative;background:#FFFDF9;border:1px solid #E6DCCB;border-radius:24px;overflow:hidden;box-shadow:0 14px 32px -10px rgba(68,52,34,.1),inset 0 1px 0 rgba(255,255,255,.92);display:flex;flex-direction:column;justify-content:space-between;text-decoration:none;color:inherit;text-align:start;}
.mm-ph-card-body{padding:14px;display:flex;gap:14px;align-items:center;flex:1;}
.mm-ph-circle{width:74px;height:74px;border-radius:9999px;object-fit:cover;box-shadow:0 0 0 4px #F5EFE6;flex-shrink:0;display:block;background:#EFE7DA;}
.mm-ph-kicker{margin:0;font-size:10px;font-weight:700;text-transform:uppercase;letter-spacing:.18em;color:#B77431;}
.mm-ph-card-h2{margin:2px 0 0;font-size:16px;font-weight:600;color:#1F241D;line-height:1.25;}
.mm-ph-card-p{margin:4px 0 0;font-size:12px;line-height:1.35;color:#615B52;}
.mm-ph-stub{position:relative;padding:10px 16px;border-top:1px dashed #E6DCCB;background:rgba(250,244,233,.85);display:flex;align-items:center;justify-content:center;gap:6px;font-size:12px;font-weight:600;color:#5E6D3B;}
.mm-ph-notch-l,.mm-ph-notch-r{position:absolute;top:-8px;width:16px;height:16px;border-radius:9999px;background:#F5EFE6;}
.mm-ph-notch-l{left:-8px;border-right:1px solid #E6DCCB;}
.mm-ph-notch-r{right:-8px;border-left:1px solid #E6DCCB;}
.mm-ph-below{max-width:1200px;margin:0 auto;padding:0 24px 40px;box-sizing:border-box;}
.mm-ph-trust-h{margin:8px 0 16px;font-size:22px;font-weight:600;color:#1F241D;text-align:center;}
.mm-ph-trust-grid{display:grid;grid-template-columns:1fr;gap:14px;}
.mm-ph-trust-card{background:#FFFDF9;border:1px solid #E6DCCB;border-radius:20px;padding:18px;box-shadow:0 10px 26px -10px rgba(68,52,34,.08);}
.mm-ph-sub{max-width:760px;margin:24px auto 0;text-align:center;font-size:14px;line-height:1.6;color:#615B52;}
@media (min-width:640px){
  .mm-ph-hdr{padding:16px 24px 0;gap:12px;}
  .mm-ph-logo-box{width:40px;height:40px;}
  .mm-ph-logo-txt{font-size:18px;}
  .mm-ph-tagline{display:block;}
  .mm-ph-nav{gap:10px;}
  .mm-ph-nav-btn{padding:8px 14px;}
  .mm-ph-nav-label{display:inline;}
  .mm-ph-inner{padding:24px 24px 32px;}
  .mm-ph-h1{font-size:34px;}
  .mm-ph-br{display:inline;}
  .mm-ph-search{margin-top:20px;}
  .mm-ph-citybar-wrap{margin-top:14px;}
  .mm-ph-citybar{padding:8px 16px;gap:6px;}
  .mm-ph-dest-lbl{font-size:11px;margin-inline-end:4px;}
  .mm-ph-city,.mm-ph-city-more{padding:4px 12px;}
  .mm-ph-grid-wrap{margin-top:16px;}
  .mm-ph-grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:16px;}
  .mm-ph-card{text-align:center;}
  .mm-ph-card-body{padding:16px;flex-direction:column;gap:12px;align-items:stretch;}
  .mm-ph-circle{width:118px;height:118px;margin:0 auto;}
  .mm-ph-card-h2{font-size:18px;}
  .mm-ph-trust-grid{grid-template-columns:repeat(3,minmax(0,1fr));}
}
@media (min-width:768px){
  .mm-ph-hdr{padding:20px 40px 0;}
  .mm-ph-logo-txt{font-size:20px;}
  .mm-ph-inner{padding:28px 40px 32px;}
  .mm-ph-h1{font-size:40px;line-height:1.05;}
  .mm-ph-grid{gap:20px;}
  .mm-ph-card-body{padding:20px;}
  .mm-ph-circle{width:132px;height:132px;}
  .mm-ph-card-h2{font-size:19px;}
}
@media (min-width:1024px){
  .mm-ph-guide{display:inline-flex;}
  .mm-ph-citybar{border-radius:9999px;width:fit-content;margin:0 auto;flex-wrap:nowrap;}
  .mm-ph-city,.mm-ph-city-more{border-radius:9999px;}
  .mm-ph-grid{grid-template-columns:repeat(4,minmax(0,1fr));}
  .mm-ph-circle{width:140px;height:140px;}
}
@media (min-width:1180px){
  .mm-ph-grid-wrap{margin-top:24px;}
  .mm-ph-camel{position:absolute;bottom:calc(100% - 10px);inset-inline-end:-24px;margin-bottom:0;}
  .mm-ph-camel-in{flex-direction:column;align-items:flex-start;gap:4px;}
  .mm-ph-bubble{max-width:215px;font-size:12px;padding:8px 14px;}
  .mm-ph-camel img{width:162px;max-height:164px;}
}
</style>`;

const INNER_PRERENDER_CSS = `<style data-mm-prerender="true">
html,body{background:#F5EFE6;color:#1F241D;margin:0;}
.mm-pi{min-height:100vh;background:#F5EFE6;color:#1F241D;font-family:'Plus Jakarta Sans','DM Sans','Inter',system-ui,-apple-system,sans-serif;-webkit-font-smoothing:antialiased;}
.mm-pi[dir="rtl"]{font-family:'Noto Sans Arabic','Plus Jakarta Sans',system-ui,sans-serif;}
.mm-pi-hdr{position:relative;z-index:20;max-width:1280px;margin:0 auto;padding:14px 16px;display:flex;align-items:center;justify-content:space-between;gap:12px;border-bottom:1px solid #E6DCCB;background:rgba(245,239,230,.94);box-sizing:border-box;}
.mm-pi-brand{display:flex;align-items:center;gap:10px;min-width:0;text-decoration:none;color:#1F241D;}
.mm-pi-logo{width:36px;height:36px;border-radius:12px;background:#FFFDF9;border:1px solid #E6DCCB;box-shadow:0 4px 12px -4px rgba(68,52,34,.12);padding:5px;box-sizing:border-box;display:inline-flex;align-items:center;justify-content:center;flex-shrink:0;}
.mm-pi-logo img{width:100%;height:100%;object-fit:contain;display:block;}
.mm-pi-word{font-family:'Playfair Display',Georgia,serif;font-size:17px;font-weight:700;line-height:1;color:#1F241D;white-space:nowrap;}
.mm-pi[dir="rtl"] .mm-pi-word{font-family:'Noto Sans Arabic','Playfair Display',Georgia,serif;}
.mm-pi-nav{display:flex;align-items:center;gap:6px;flex-shrink:0;}
.mm-pi-nav a{display:inline-flex;align-items:center;gap:5px;padding:7px 11px;border-radius:12px;background:#FFFDF9;border:1px solid #E6DCCB;box-shadow:0 3px 10px -4px rgba(68,52,34,.1);font-size:12px;font-weight:600;color:#1F241D;text-decoration:none;white-space:nowrap;}
.mm-pi-nav a:hover{border-color:#C85A32;color:#C85A32;}
.mm-pi-nav-opt{display:none;}
.mm-pi-body{max-width:1020px;margin:20px auto 48px;padding:0 16px;box-sizing:border-box;}
.mm-pi-body > main,.mm-pi-body > article,.mm-pi-body > div{max-width:100% !important;margin:0 auto !important;background:#FFFDF9;border:1px solid #E6DCCB;border-radius:20px;padding:22px 18px !important;box-shadow:0 14px 36px -14px rgba(68,52,34,.12);box-sizing:border-box;}
.mm-pi-body h1{font-family:'Playfair Display','Source Serif 4',Georgia,serif !important;color:#173042 !important;letter-spacing:-.015em;line-height:1.18 !important;}
.mm-pi-body h2,.mm-pi-body h3{font-family:'Playfair Display','Source Serif 4',Georgia,serif !important;color:#173042 !important;}
.mm-pi[dir="rtl"] .mm-pi-body h1,.mm-pi[dir="rtl"] .mm-pi-body h2,.mm-pi[dir="rtl"] .mm-pi-body h3{font-family:'Noto Sans Arabic',system-ui,sans-serif !important;}
.mm-pi-body a{color:#C85A32;}
.mm-pi-body img{max-width:100%;height:auto;border-radius:14px;}
.mm-pi-body table{border-collapse:collapse;width:100%;}
.mm-pi-body nav{font-size:12px;color:#615B52;}
.mm-pi-body nav a{color:#615B52;text-decoration:none;}
.mm-pi-body nav a:hover{text-decoration:underline;}
.mm-pi-body footer{border-top-color:#E6DCCB !important;}
@media (min-width:640px){
  .mm-pi-hdr{padding:16px 28px;}
  .mm-pi-logo{width:40px;height:40px;}
  .mm-pi-word{font-size:19px;}
  .mm-pi-nav{gap:8px;}
  .mm-pi-nav a{padding:8px 13px;font-size:13px;}
  .mm-pi-nav-opt{display:inline-flex;}
  .mm-pi-body{margin:28px auto 56px;padding:0 24px;}
  .mm-pi-body > main,.mm-pi-body > article,.mm-pi-body > div{padding:32px 34px !important;border-radius:24px;}
}
</style>`;

function renderInnerPrerenderHeader(
  lang: AppLanguage,
  dir: 'ltr' | 'rtl',
  safeHref: (rawPath: string) => string = (p) => localizePath(p, lang)
): string {
  const ui = PRERENDER_UI_I18N[lang];
  const blogLabel =
    lang === 'fr' ? 'Guides' : lang === 'es' ? 'Guías' : lang === 'de' ? 'Guides' : lang === 'ar' ? 'الأدلة' : 'Guides';
  const dishesLabel =
    lang === 'fr' ? 'Plats' : lang === 'es' ? 'Platos' : lang === 'de' ? 'Gerichte' : lang === 'ar' ? 'الأطباق' : 'Dishes';
  const toolsLabel =
    lang === 'fr' ? 'Outils' : lang === 'es' ? 'Herramientas' : lang === 'de' ? 'Tools' : lang === 'ar' ? 'الأدوات' : 'Tools';
  return (
    `<header class="mm-pi-hdr" dir="${dir}">` +
    `<a class="mm-pi-brand" href="${esc(safeHref('/'))}">` +
    `<span class="mm-pi-logo"><img src="${esc(HOME_ASSETS.logo)}" alt="Moroccan Mate" /></span>` +
    `<span class="mm-pi-word">Moroccan Mate</span>` +
    `</a>` +
    `<nav class="mm-pi-nav" aria-label="Primary">` +
    `<a href="${esc(safeHref('/blog'))}">${esc(blogLabel)}</a>` +
    `<a class="mm-pi-nav-opt" href="${esc(safeHref('/dishes'))}">${esc(dishesLabel)}</a>` +
    `<a class="mm-pi-nav-opt" href="${esc(safeHref('/tools'))}">${esc(toolsLabel)}</a>` +
    `<a href="${esc(safeHref('/'))}">${esc(ui.home)}</a>` +
    `</nav>` +
    `</header>`
  );
}

function renderHomePrerender(
  lang: AppLanguage,
  dir: 'ltr' | 'rtl',
  homeSeo: { h1: string; heroSubtitle: string },
  homepageGuides: Array<{ title: string; deck: string; cityLabel: string; readTimeMinutes: number; publishedAt: string; url: string }> = [],
  homepageCities: Array<{ cityKey: string; cityLabel: string; links: Array<{ label: string; url: string }> }> = [],
  safeHref: (rawPath: string) => string = (p) => localizePath(p, lang)
): string {
  const loc = LOCALE_COPY[lang] || LOCALE_COPY.en || {};
  const home = loc.home || {};
  const common = loc.common || {};
  const cats = home.categories || {};

  const topCities = RECOMMENDED_CITY_IDS.map((id) => ({
    id,
    slug: id === 'tanger' ? 'tangier' : id,
    name: (cityMap as Record<string, { name?: string }>)[id]?.name || id,
  }));

  const categoryCards: Array<{ id: 'food' | 'sleep' | 'things-to-do' | 'shopping'; img: string }> = [
    { id: 'food', img: HOME_ASSETS.food },
    { id: 'sleep', img: HOME_ASSETS.sleep },
    { id: 'things-to-do', img: HOME_ASSETS.things },
    { id: 'shopping', img: HOME_ASSETS.shopping },
  ];

  const langCode = lang.toUpperCase();
  const blogHref = localizePath('/blog', lang);
  const nearMeHref = '/eat/marrakech/near-me';

  const cityLinksHtml = topCities
    .map(
      (c) =>
        `<a class="mm-ph-city" href="${esc(safeHref(`/finder/${c.slug}/food`))}">${esc(c.name)}</a>`
    )
    .join('');

  const cardsHtml = categoryCards
    .map((c) => {
      const copy = cats[c.id] || {};
      const href = safeHref(`/finder/marrakech/${c.id}`);
      const title = copy.title || c.id;
      const small = copy.smallLabel || title;
      const desc = copy.description || '';
      const imgHtml = c.img
        ? `<img class="mm-ph-circle" src="${esc(c.img)}" alt="${esc(title)}" loading="eager" decoding="async" />`
        : `<div class="mm-ph-circle" aria-hidden="true"></div>`;
      return (
        `<a class="mm-ph-card" href="${esc(href)}">` +
        `<div class="mm-ph-card-body">${imgHtml}` +
        `<div style="flex:1;min-width:0;">` +
        `<p class="mm-ph-kicker">${esc(small)}</p>` +
        `<h2 class="mm-ph-serif mm-ph-card-h2">${esc(title)}</h2>` +
        `<p class="mm-ph-card-p">${esc(desc)}</p>` +
        `</div></div>` +
        `<div class="mm-ph-stub">` +
        `<span class="mm-ph-notch-l" aria-hidden="true"></span>` +
        `<span class="mm-ph-notch-r" aria-hidden="true"></span>` +
        `<span>${esc(common.explore || 'Explore')} ${dir === 'rtl' ? '←' : '→'}</span>` +
        `</div></a>`
      );
    })
    .join('');

  const trustItems: Array<{ kicker?: string; title?: string; body?: string }> =
    Array.isArray(home.trustStrip?.items) ? home.trustStrip.items : [];
  const trustHtml = trustItems.length
    ? `<section aria-labelledby="mm-ph-trust-h" style="margin-top:16px;">` +
      `<h2 id="mm-ph-trust-h" class="mm-ph-serif mm-ph-trust-h">${esc(home.trustStrip?.heading || '')}</h2>` +
      `<div class="mm-ph-trust-grid">` +
      trustItems
        .map(
          (item) =>
            `<div class="mm-ph-trust-card">` +
            `<p class="mm-ph-kicker">${esc(item.kicker || '')}</p>` +
            `<h3 class="mm-ph-serif" style="margin:4px 0 6px;font-size:16px;font-weight:600;color:#1F241D;">${esc(item.title || '')}</h3>` +
            `<p style="margin:0;font-size:13px;line-height:1.5;color:#615B52;">${esc(item.body || '')}</p>` +
            `</div>`
        )
        .join('') +
      `</div></section>`
    : '';

  const camelHtml = HOME_ASSETS.camel
    ? `<div class="mm-ph-camel" aria-hidden="true">` +
      `<div class="mm-ph-camel-in">` +
      `<div class="mm-ph-bubble">${esc(home.camelGuideDefault || '')}</div>` +
      `<img src="${esc(HOME_ASSETS.camel)}" alt="" loading="eager" />` +
      `</div></div>`
    : '';

  const heroBgHtml = HOME_ASSETS.hero
    ? `<div class="mm-ph-hero-bg" aria-hidden="true">` +
      `<img src="${esc(HOME_ASSETS.hero)}" alt="" loading="eager" fetchpriority="high" />` +
      `<div class="mm-ph-hero-scrim"></div></div>`
    : '';

  const svgBook = `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#B77431" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>`;
  const svgCompass = `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#5E6D3B" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/></svg>`;
  const svgNav = `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#5E6D3B" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="3 11 22 2 13 21 11 13 3 11"/></svg>`;
  const svgHeart = `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#615B52" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>`;
  const svgSearch = `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#5E6D3B" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>`;
  const svgPin = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#5E6D3B" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>`;

  return (
    `<div class="mm-ph" dir="${dir}">` +
    `<header class="mm-ph-hdr">` +
    `<a class="mm-ph-brand" href="${esc(localizePath('/', lang))}">` +
    `<div class="mm-ph-tile mm-ph-logo-box"><img src="${esc(HOME_ASSETS.logo)}" alt="Moroccan Mate" style="width:100%;height:100%;object-fit:contain;display:block;" /></div>` +
    `<div style="min-width:0;">` +
    `<p class="mm-ph-serif mm-ph-logo-txt">Moroccan Mate</p>` +
    `<p class="mm-ph-tagline">${esc(home.brandTagline || '')}</p>` +
    `</div></a>` +
    `<nav class="mm-ph-nav" aria-label="Main">` +
    `<span class="mm-ph-guide">${esc(home.personalGuide || '')}</span>` +
    `<span class="mm-ph-tile mm-ph-nav-btn" aria-hidden="true">${esc(langCode)}</span>` +
    `<a class="mm-ph-tile mm-ph-nav-btn" href="${esc(blogHref)}">${svgBook}<span class="mm-ph-nav-label">${esc(common.blog || 'Blog')}</span></a>` +
    `<a class="mm-ph-tile mm-ph-nav-btn" href="${esc(nearMeHref)}">${svgCompass}<span class="mm-ph-nav-label">${esc(common.nearMe || 'Near Me')}</span></a>` +
    `<a class="mm-ph-tile mm-ph-nav-btn" href="/move-around">${svgNav}<span class="mm-ph-nav-label">Move Around</span></a>` +
    `<span class="mm-ph-tile mm-ph-nav-btn" aria-hidden="true">${svgHeart}<span class="mm-ph-nav-label">${esc(common.saved || 'Saved')}</span></span>` +
    `</nav></header>` +
    `<section class="mm-ph-hero">` +
    heroBgHtml +
    `<div class="mm-ph-inner">` +
    `<h1 class="mm-ph-serif mm-ph-h1">${esc(home.heroTitleLine1 || homeSeo.h1)}<br class="mm-ph-br" /> ${esc(home.heroTitleLine2 || '')}</h1>` +
    `<div class="mm-ph-search" aria-hidden="true">${svgSearch}<span>${esc(home.searchPlaceholder || '')}</span></div>` +
    `<div class="mm-ph-citybar-wrap">` +
    `<div class="mm-ph-citybar">` +
    `${svgPin}<span class="mm-ph-dest-lbl">${esc(home.destinationLabel || '')}</span>` +
    cityLinksHtml +
    `<a class="mm-ph-city-more" href="${esc(safeHref('/finder/marrakech/sleep'))}">${esc(home.moreCities || '')}</a>` +
    `</div></div>` +
    `<div class="mm-ph-grid-wrap">` +
    camelHtml +
    `<div class="mm-ph-grid">${cardsHtml}</div>` +
    `</div></div></section>` +
    `<div class="mm-ph-below">` +
    trustHtml +
    (homepageGuides.length > 0
      ? `<section aria-labelledby="mm-ph-guides-h" style="margin-top:34px;">` +
        `<div style="display:flex;justify-content:space-between;align-items:baseline;gap:12px;margin-bottom:16px;flex-wrap:wrap;">` +
        `<h2 id="mm-ph-guides-h" class="mm-ph-serif" style="margin:0;font-size:24px;font-weight:600;color:#1F241D;">${esc(
          lang === 'fr'
            ? 'Guides de voyage récents'
            : lang === 'es'
              ? 'Guías de viaje recientes'
              : lang === 'de'
                ? 'Aktuelle Reiseführer'
                : lang === 'ar'
                  ? 'أحدث أدلة السفر'
                  : 'Featured Morocco Travel Guides'
        )}</h2>` +
        `<a href="${esc(blogHref)}" style="font-size:13px;font-weight:600;color:#B77431;text-decoration:underline;">${esc(
          lang === 'fr'
            ? 'Voir tous les guides'
            : lang === 'es'
              ? 'Ver todas las guías'
              : lang === 'de'
                ? 'Alle Reiseführer ansehen'
                : lang === 'ar'
                  ? 'عرض جميع الأدلة'
                  : 'View all 21 guides'
        )}</a>` +
        `</div>` +
        `<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:16px;">` +
        homepageGuides
          .slice(0, 6)
          .map(
            (g) =>
              `<article class="mm-ph-trust-card" style="display:flex;flex-direction:column;gap:8px;">` +
              `<p class="mm-ph-kicker">${esc(g.cityLabel)} · ${g.readTimeMinutes} min</p>` +
              `<h3 class="mm-ph-serif" style="margin:0;font-size:18px;font-weight:600;line-height:1.3;"><a href="${esc(g.url)}" style="color:#1F241D;text-decoration:none;">${esc(g.title)}</a></h3>` +
              `<p style="margin:0;font-size:13px;line-height:1.55;color:#615B52;">${esc(g.deck)}</p>` +
              `</article>`
          )
          .join('') +
        `</div></section>`
      : '') +
    (homepageCities.length > 0
      ? `<section aria-labelledby="mm-ph-cities-h" style="margin-top:34px;">` +
        `<h2 id="mm-ph-cities-h" class="mm-ph-serif" style="margin:0 0 14px;font-size:22px;font-weight:600;color:#1F241D;">${esc(
          lang === 'fr'
            ? 'Explorer par ville au Maroc'
            : lang === 'es'
              ? 'Explorar por ciudad en Marruecos'
              : lang === 'de'
                ? 'Nach Stadt in Marokko entdecken'
                : lang === 'ar'
                  ? 'استكشف مدن المغرب'
                  : 'Explore Morocco by Destination'
        )}</h2>` +
        `<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:12px;">` +
        homepageCities
          .map(
            (c) =>
              `<div class="mm-ph-trust-card" style="padding:14px 16px;">` +
              `<h3 class="mm-ph-serif" style="margin:0 0 8px;font-size:16px;font-weight:600;color:#1F241D;">${esc(c.cityLabel)}</h3>` +
              `<div style="display:flex;flex-wrap:wrap;gap:8px;font-size:12px;">` +
              c.links
                .map(
                  (lnk) =>
                    `<a href="${esc(safeHref(lnk.url))}" style="color:#5E6D3B;text-decoration:underline;font-weight:500;">${esc(lnk.label)}</a>`
                )
                .join('') +
              `</div></div>`
          )
          .join('') +
        `</div>` +
        `<p style="margin:16px 0 0;font-size:13px;color:#615B52;">` +
        `<a href="${esc(localizePath('/sitemap', lang))}" style="color:#B77431;font-weight:600;text-decoration:underline;">${esc(
          lang === 'fr'
            ? 'Parcourir l’index complet des 31 destinations'
            : lang === 'es'
              ? 'Ver el directorio completo de 31 destinos'
              : lang === 'de'
                ? 'Alle 31 Reiseziele im Verzeichnis ansehen'
                : lang === 'ar'
                  ? 'تصفح دليل جميع الوجهات (31 مدينة)'
                  : 'Browse the full HTML directory of all 31 destinations'
        )}</a></p>` +
        `</section>`
      : '') +
    `<p class="mm-ph-sub">${esc(homeSeo.heroSubtitle)}</p>` +
    `<section style="margin-top:24px;padding:18px 20px;border:1px solid #E6DCCB;border-radius:16px;background:#FFFDF9;font-size:14px;line-height:1.65;color:#4D463D;">` +
    `<h2 class="mm-ph-serif" style="margin:0 0 8px;font-size:18px;color:#1F241D;">${esc(
      lang === 'fr'
        ? 'Comment Moroccan Mate vérifie ses guides'
        : lang === 'es'
          ? 'Cómo verificamos nuestras guías'
          : lang === 'de'
            ? 'So prüfen wir unsere Empfehlungen'
            : lang === 'ar'
              ? 'كيف يراجع موقع Moroccan Mate أدلته'
              : 'How Moroccan Mate Researches Places & Prices'
    )}</h2>` +
    `<p style="margin:0;">${esc(
      lang === 'fr'
        ? 'Chaque sélection indique des fourchettes de prix réelles en dirhams marocains (MAD), le quartier exact, les horaires saisonniers et les points pratiques à connaître avant de réserver. Moroccan Mate est un guide indépendant financé par la publicité et des liens affiliés clairement signalés, sans classement payant.'
        : lang === 'es'
          ? 'Cada ficha incluye precios orientativos en dírhams marroquíes (MAD), el barrio exacto, horarios de temporada y avisos honestos para viajeros. Moroccan Mate es una guía independiente financiada por publicidad y enlaces de afiliados declarados, sin posiciones pagadas.'
          : lang === 'de'
            ? 'Jeder Eintrag nennt echte Richtpreise in marokkanischen Dirham (MAD), das konkrete Viertel, Saisonzeiten und ehrliche Hinweise für Reisende. Moroccan Mate ist ein unabhängiger Reiseführer ohne bezahlte Platzierungen.'
            : lang === 'ar'
              ? 'يعرض كل دليل أسعاراً واقعية بالدرهم المغربي، والحي الدقيق، والمواعيد الموسمية، ونصائح عملية صريحة للمسافرين قبل الحجز. موقع Moroccan Mate دليل مستقل لا يبيع الترتيبات المدفوعة.'
              : 'Every guide and listing documents realistic Moroccan Dirham (MAD) price ranges, exact neighborhoods, seasonal hours, and honest traveler tips before you book or visit. Moroccan Mate is an independent travel publication: places never pay for higher rankings.'
    )}</p>` +
    `</section>` +
    renderTrustFooter(lang) +
    `</div></div>`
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
const existingPaths = new Set(pages.map((p) => p.path));
const resolveSafeHref = (rawPath: string, lang: AppLanguage): string => {
  if (lang === 'en') return rawPath;
  if (existingPaths.has(rawPath)) return rawPath;
  const stripped = rawPath.replace(new RegExp(`^/${lang}(?=/|$)`), '') || '/';
  if (stripped !== rawPath) {
    return existingPaths.has(stripped) ? stripped : rawPath;
  }
  const candidate = localizePath(rawPath, lang);
  return existingPaths.has(candidate) ? candidate : rawPath;
};

let count = 0;
for (const page of pages) {
  const lang = page.lang || 'en';
  const dir = LANG_META[lang].dir;
  const ui = PRERENDER_UI_I18N[lang];
  const homeUrl = localizePath('/', lang);
  const finderUrl = homeUrl;
  const url = `${BASE_URL}${page.path === '/' ? '/' : page.path}`;
  const safeHref = (rawPath: string) => resolveSafeHref(rawPath, lang);

  const altLangs =
    page.availableLangs && page.availableLangs.length > 0
      ? page.availableLangs
      : page.hasLocalizedRoutes
        ? SUPPORTED_LANGS
        : [];

  const hreflangLinks =
    altLangs.length > 1
      ? [
          ...altLangs.map(
            (l) => `<link rel="alternate" hreflang="${l}" href="${esc(`${BASE_URL}${localizePath(page.basePath, l)}`)}" data-mm-prerender="true" />`
          ),
          `<link rel="alternate" hreflang="x-default" href="${esc(`${BASE_URL}${localizePath(page.basePath, 'en')}`)}" data-mm-prerender="true" />`,
        ]
      : [];

  const ogLocaleAlternates =
    altLangs.length > 1
      ? altLangs
          .filter((l) => l !== lang)
          .map(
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

  const isArticlePage = page.basePath.startsWith('/blog/');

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
    ...(page.noIndex
      ? [`<meta name="robots" content="noindex, follow" data-mm-prerender="true" />`]
      : []),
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
    ...(page.basePath === '/'
      ? [
          ...(HOME_ASSETS.hero
            ? [`<link rel="preload" as="image" href="${esc(HOME_ASSETS.hero)}" fetchpriority="high" data-mm-prerender="true" />`]
            : []),
          HOME_PRERENDER_CSS,
        ]
      : [INNER_PRERENDER_CSS]),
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
    rawBrowseUrl = parts[4] ? `/finder/${parts[2]}/${parts[3]}` : `/`;
  }
  const browseUrl = rawBrowseUrl && existingPaths.has(rawBrowseUrl) ? safeHref(rawBrowseUrl) : null;

  const faqHtml =
    page.faq && page.faq.length > 0
      ? `<div style="margin-top:24px;border-top:1px solid #ddd;padding-top:16px;"><h2>${esc(ui.faqHeading)}</h2>${page.faq
          .map((f) => `<h3>${esc(f.question)}</h3><p>${esc(f.answer)}</p>`)
          .join('')}</div>`
      : '';

  const citySlug = esc((page.meta?.citySlug || page.meta?.city || 'marrakech').toLowerCase().replace(/\s+/g, '_'));
  const cityLabel = page.meta?.city || 'Morocco';

  const cityExploreCandidates = [
    { path: `/finder/${citySlug}/food`, label: `🍽️ ${ui.foodInCity(cityLabel)}` },
    { path: `/finder/${citySlug}/sleep`, label: `🛏️ ${ui.staysInCity(cityLabel)}` },
    { path: `/finder/${citySlug}/things-to-do`, label: `✨ ${ui.thingsInCity(cityLabel)}` },
    { path: `/finder/${citySlug}/shopping`, label: `🛍️ ${ui.shoppingInCity(cityLabel)}` },
  ].filter((c) => existingPaths.has(c.path));

  const cityExploreLinks =
    cityExploreCandidates.length > 0
      ? `<section style="margin-top:36px;padding-top:24px;border-top:1px solid #E9D8C8;">` +
        `<h3 style="font-size:13px;font-weight:700;text-transform:uppercase;letter-spacing:0.08em;color:#71685F;margin-bottom:12px;">${esc(ui.exploreMoreIn)} ${esc(cityLabel)}</h3>` +
        `<div style="display:flex;flex-wrap:wrap;gap:10px;">` +
        cityExploreCandidates
          .map(
            (c) =>
              `<a href="${esc(safeHref(c.path))}" style="padding:6px 14px;border-radius:20px;background:#FAF7F2;border:1px solid #E9D8C8;color:#29231F;font-size:12px;font-weight:600;text-decoration:none;">${esc(c.label)}</a>`
          )
          .join('') +
        `</div>` +
        `</section>`
      : '';

  let preContent = '';
  if (page.basePath.startsWith('/blog/')) {
    const m = page.meta || {};
    const art = m.blogArticle;
    const bodyHtml =
      art && art.blocks.length > 0
        ? `<div style="margin:24px 0;">${art.blocks.map((b) => renderArticleBlock(b, lang, safeHref)).join('')}</div>`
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
                `<a href="${esc(safeHref(p.url))}" style="color:#173042;font-weight:700;font-size:15px;text-decoration:none;">${esc(p.name)}</a>` +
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
        ? `<p style="font-size:13px;color:#71685F;margin:0;"><a href="${esc(localizePath('/about', lang))}" style="color:#173042;font-weight:600;text-decoration:underline;">${esc(art.authorName)}</a> · ${esc(art.authorRole)} · <time datetime="${esc(art.publishedAt)}">${esc(art.publishedAt)}</time> · ${art.readTimeMinutes} min</p>`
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
      const creatorHtml =
        `<section style="margin-bottom:24px;padding:20px;border:1px solid #E9D8C8;border-radius:12px;background:#FFFDF9;">` +
        `<p style="margin:0 0 6px;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:0.12em;color:#C85A32;">${esc(c.creatorHeading)}</p>` +
        `<h2 style="margin:0 0 4px;font-size:24px;font-weight:700;color:#173042;">${esc(CREATOR_PROFILE.name)}</h2>` +
        `<p style="margin:0 0 12px;font-size:13px;color:#71685F;">${esc(c.creatorRole)}</p>` +
        `<p style="margin:0 0 14px;font-size:15px;line-height:1.75;color:#29231F;">${esc(c.creatorBio)}</p>` +
        `<div style="display:flex;flex-wrap:wrap;gap:14px;font-size:13px;font-weight:600;">` +
        `<a href="${esc(CREATOR_PROFILE.instagramUrl)}" target="_blank" rel="noopener noreferrer" style="color:#C85A32;text-decoration:underline;">${esc(c.instagramLabel)} (${esc(CREATOR_PROFILE.instagramHandle)})</a>` +
        (CREATOR_PROFILE.publicEmail
          ? `<a href="mailto:${esc(CREATOR_PROFILE.publicEmail)}" style="color:#173042;text-decoration:underline;">${esc(c.emailLabel)}: ${esc(CREATOR_PROFILE.publicEmail)}</a>`
          : '') +
        `</div></section>`;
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
      bodyHtml = creatorHtml + principlesHtml + renderSections(c.sections) + ctaHtml;
    } else if (key === 'contact') {
      const c = trustBundle.contact;
      kicker = c.kicker;
      title = c.title;
      subtitle = c.subtitle;
      metaLine = c.metaLine;
      const directChannelsHtml =
        `<section style="padding:20px 0;border-bottom:1px solid #E9D8C8;">` +
        `<h2 style="font-size:20px;font-weight:700;color:#173042;margin:0 0 10px;">${esc(c.directChannelsHeading)}</h2>` +
        `<ul style="margin:0;padding-inline-start:20px;font-size:15px;line-height:1.8;color:#29231F;">` +
        `<li><strong>${esc(c.instagramLabel)}:</strong> <a href="${esc(CREATOR_PROFILE.instagramUrl)}" target="_blank" rel="noopener noreferrer" style="color:#C85A32;text-decoration:underline;">${esc(CREATOR_PROFILE.instagramHandle)}</a></li>` +
        (CREATOR_PROFILE.publicEmail
          ? `<li><strong>${esc(c.emailLabel)}:</strong> <a href="mailto:${esc(CREATOR_PROFILE.publicEmail)}" style="color:#173042;text-decoration:underline;">${esc(CREATOR_PROFILE.publicEmail)}</a></li>`
          : '') +
        `</ul></section>`;
      bodyHtml =
        directChannelsHtml +
        `<section style="padding:24px 0;border-bottom:1px solid #E9D8C8;">` +
        `<h2 style="font-size:20px;font-weight:700;color:#173042;margin:0 0 14px;">${esc(c.form.submitLabel)}</h2>` +
        `<form action="/api/contact" method="post" style="display:grid;gap:14px;max-width:640px;padding:18px;border:1px solid #E9D8C8;border-radius:12px;background:#FFFDF9;">` +
        `<label style="display:grid;gap:4px;font-size:13px;font-weight:600;color:#173042;">${esc(c.form.nameLabel)}<input type="text" name="name" required placeholder="${esc(c.form.namePlaceholder)}" style="padding:10px 12px;border:1px solid #D8CBB8;border-radius:8px;font-size:14px;" /></label>` +
        `<label style="display:grid;gap:4px;font-size:13px;font-weight:600;color:#173042;">${esc(c.form.emailLabel)}<input type="email" name="email" required placeholder="${esc(c.form.emailPlaceholder)}" style="padding:10px 12px;border:1px solid #D8CBB8;border-radius:8px;font-size:14px;" /></label>` +
        `<label style="display:grid;gap:4px;font-size:13px;font-weight:600;color:#173042;">${esc(c.form.topicLabel)}<select name="topic" style="padding:10px 12px;border:1px solid #D8CBB8;border-radius:8px;font-size:14px;background:#fff;">${c.form.topics.map((t) => `<option value="${esc(t)}">${esc(t)}</option>`).join('')}</select></label>` +
        `<label style="display:grid;gap:4px;font-size:13px;font-weight:600;color:#173042;">${esc(c.form.messageLabel)}<textarea name="message" rows="5" required placeholder="${esc(c.form.messagePlaceholder)}" style="padding:10px 12px;border:1px solid #D8CBB8;border-radius:8px;font-size:14px;"></textarea></label>` +
        `<button type="submit" style="width:fit-content;padding:10px 18px;border:none;border-radius:8px;background:#29231F;color:#fff;font-size:14px;font-weight:600;cursor:pointer;">${esc(c.form.submitLabel)}</button>` +
        `</form>` +
        `<p style="margin-top:12px;font-size:13px;color:#71685F;">${esc(c.privacyNotice)} <a href="${esc(localizePath('/privacy', lang))}" style="color:#C85A32;text-decoration:underline;">${esc(c.privacyLinkLabel)}</a>.</p>` +
        `</section>` +
        `<section style="padding:24px 0;">` +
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
        `</dl></section>`;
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
    const intentCategory = page.meta?.category;
    const formatIntentPrice = (p: { price?: number; priceRangeText?: string; isFree?: boolean }) => {
      if (intentCategory === 'shopping') return '';
      if (intentCategory === 'sleep') {
        return typeof p.price === 'number' && p.price > 0 ? ui.fromPrice(p.price) : '';
      }
      if (intentCategory === 'food') {
        if (p.priceRangeText) return ui.rangePerson(p.priceRangeText);
        return typeof p.price === 'number' && p.price > 0 ? ui.avgPerson(p.price) : '';
      }
      if (intentCategory === 'things-to-do') {
        if (p.isFree) return ui.freeEntry;
        return typeof p.price === 'number' && p.price > 0 ? `${p.price} MAD` : '';
      }
      return '';
    };
    const hasAnyPrice =
      intentCategory !== 'shopping' && matched.some((p) => Boolean(formatIntentPrice(p)));
    const hasTableDetails = matched.some((p) => p.neighborhood || p.rating || (hasAnyPrice && Boolean(formatIntentPrice(p))) || (p.matchedTraits && p.matchedTraits.length > 0));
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
            (p) => {
              const tablePrice = formatIntentPrice(p);
              return (
                `<tr>` +
                `<td style="padding:9px 12px;border-bottom:1px solid #F3ECE2;font-weight:600;"><a href="${esc(safeHref(p.url))}" style="color:#173042;text-decoration:none;">${esc(p.name)}</a></td>` +
                `<td style="padding:9px 12px;border-bottom:1px solid #F3ECE2;color:#66757D;">${esc(p.neighborhood || cityLabel)}</td>` +
                `<td style="padding:9px 12px;border-bottom:1px solid #F3ECE2;color:#B45309;font-weight:600;">${p.rating ? `★ ${p.rating}` : '—'}</td>` +
                (hasAnyPrice ? `<td style="padding:9px 12px;border-bottom:1px solid #F3ECE2;color:#29231F;">${tablePrice ? esc(tablePrice) : '—'}</td>` : '') +
                `</tr>`
              );
            }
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
        const formattedPrice = formatIntentPrice(p);
        return (
          `<li style="margin-bottom:16px;padding:16px;border:1px solid #e9e1d4;border-radius:12px;background:#fff;">` +
          `<h3 style="margin:0 0 6px;font-size:18px;"><a href="${esc(safeHref(p.url))}" style="color:#173042;text-decoration:none;">${esc(p.name)}</a></h3>` +
          `<p style="margin:0;font-size:13px;color:#66757D;">${p.neighborhood ? esc(p.neighborhood) + ' · ' : ''}${p.rating ? '★ ' + p.rating + (p.reviewCount ? ` (${p.reviewCount})` : '') : ''}${formattedPrice ? ' · ' + esc(formattedPrice) : ''}</p>` +
          (p.summary ? `<p style="margin:8px 0 0;font-size:14px;line-height:1.55;color:#29231F;">${esc(p.summary)}</p>` : '') +
          prosHtml +
          traitsHtml +
          `<p style="margin:10px 0 0;"><a href="${esc(safeHref(p.url))}" style="color:#C9A84C;font-weight:bold;font-size:13px;">${esc(ui.viewDetails)} &rarr;</a></p>` +
          `</li>`
        );
      })
      .join('');

    const relatedList = (page.meta?.relatedLinks || []).filter((lnk) => {
      const clean = lnk.url.replace(/^\/(fr|es|de|ar)(?=\/|$)/, '') || '/';
      return existingPaths.has(lnk.url) || existingPaths.has(clean);
    });
    const relatedIntentLinks = relatedList.filter((l) => l.kind === 'intent');
    const relatedBlogLinks = relatedList.filter((l) => l.kind === 'blog');
    const relatedHeading =
      lang === 'fr'
        ? 'Recherches populaires & guides locaux'
        : lang === 'es'
          ? 'Búsquedas populares y guías locales'
          : lang === 'de'
            ? 'Beliebte Filter & lokale Guides'
            : lang === 'ar'
              ? 'عمليات بحث شائعة وأدلة محلية'
              : 'Popular Searches & Local Guides';
    const relatedLinksHtml =
      relatedList.length > 0
        ? `<section style="margin-top:28px;padding:18px 20px;border:1px solid #E9D8C8;border-radius:12px;background:#FFFDF9;">` +
          `<h2 style="margin:0 0 12px;font-size:18px;color:#173042;">${esc(relatedHeading)}</h2>` +
          (relatedIntentLinks.length > 0
            ? `<div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:${relatedBlogLinks.length > 0 ? '14px' : '0'};">` +
              relatedIntentLinks
                .map(
                  (lnk) =>
                    `<a href="${esc(safeHref(lnk.url))}" style="padding:6px 12px;border-radius:10px;background:#FAF3EA;border:1px solid #E9D8C8;color:#173042;font-size:12px;font-weight:600;text-decoration:none;">${esc(lnk.label)}</a>`
                )
                .join('') +
              `</div>`
            : '') +
          (relatedBlogLinks.length > 0
            ? `<ul style="margin:0;padding-inline-start:18px;font-size:14px;line-height:1.7;">` +
              relatedBlogLinks
                .map(
                  (lnk) =>
                    `<li><a href="${esc(safeHref(lnk.url))}" style="color:#C85A32;font-weight:600;text-decoration:underline;">${esc(lnk.label)}</a></li>`
                )
                .join('') +
              `</ul>`
            : '') +
          `</section>`
        : '';

    preContent =
      `<div dir="${dir}" style="max-width:860px;margin:32px auto;padding:0 20px;font-family:system-ui,-apple-system,sans-serif;color:#29231F;">` +
      `<nav style="font-size:12px;color:#71685F;margin-bottom:16px;">` +
      `<a href="${esc(homeUrl)}" style="color:#71685F;">${esc(ui.home)}</a> / <a href="${esc(browseUrl || finderUrl)}" style="color:#71685F;">${esc(cityLabel)}</a> / <span>${esc(page.h1)}</span>` +
      `</nav>` +
      `<h1 style="font-size:32px;color:#173042;margin:0 0 12px;line-height:1.2;">${esc(page.h1)}</h1>` +
      `<p style="font-size:16px;line-height:1.6;color:#44382C;margin:0 0 20px;">${esc(introParagraph)}</p>` +
      comparisonTableHtml +
      `<ul style="list-style:none;padding:0;margin:0;">${itemsHtml}</ul>` +
      relatedLinksHtml +
      faqHtml +
      `<div style="margin-top:32px;padding-top:20px;border-top:1px solid #e9e1d4;font-size:13px;">` +
      `<a href="${esc(browseUrl || finderUrl)}" style="color:#C9A84C;font-weight:bold;margin-right:16px;">${esc(ui.exploreMoreIn)} ${esc(cityLabel)}</a>` +
      `<a href="${esc(homeUrl)}" style="color:#71685F;">Moroccan Mate</a>` +
      `</div>` +
      renderTrustFooter(lang) +
      `</div>`;
  } else if (page.basePath.startsWith('/place/') && page.basePath.endsWith('/menu')) {
    const m = page.meta || {};
    const estTag =
      lang === 'fr' ? 'estimé' : lang === 'es' ? 'estimado' : lang === 'de' ? 'ca.' : lang === 'ar' ? 'تقديري' : 'est.';
    const highlightsHtml = (() => {
      const bNote = m.branchNote
        ? `<div style="margin:16px 0;padding:12px 16px;border-radius:10px;background:#FFFBEB;border:1px solid #F3D999;font-size:13px;color:#5A4110;"><strong>${esc(lang === 'fr' ? 'Note d’emplacement' : lang === 'es' ? 'Nota de ubicación' : lang === 'de' ? 'Standort-Hinweis' : lang === 'ar' ? 'ملاحظة الموقع' : 'Location Note')}:</strong> ${esc(m.branchNote)}</div>`
        : '';
      const qFacts =
        m.quickFacts && m.quickFacts.length > 0
          ? `<section style="margin:18px 0;padding:14px 16px;border:1px solid #E9D8C8;border-radius:12px;background:#FFFDF9;"><h2 style="font-size:16px;font-weight:700;color:#173042;margin:0 0 10px;">${esc(lang === 'fr' ? 'En bref : Prix, Tenue & Règles' : lang === 'es' ? 'En resumen: Precios, Vestimenta y Normas' : lang === 'de' ? 'Auf einen Blick: Preise, Dresscode & Regeln' : lang === 'ar' ? 'نظرة سريعة: الأسعار والزي وشروط الدخول' : 'At a Glance: Prices, Dress Code & Rules')}</h2><dl style="margin:0;display:grid;grid-template-columns:repeat(auto-fit,minmax(190px,1fr));gap:10px;">${m.quickFacts
              .map(
                (f) =>
                  `<div style="padding:8px 10px;border-radius:8px;background:#FAF7F2;border:1px solid #EFE7DA;"><dt style="font-size:11px;font-weight:700;text-transform:uppercase;color:#8A6D1F;">${esc(f.label)}</dt><dd style="margin:3px 0 0;font-size:13px;color:#1F241D;line-height:1.45;">${esc(f.value)}</dd></div>`
              )
              .join('')}</dl></section>`
          : '';
      const cSched =
        m.culturalSchedule && m.culturalSchedule.length > 0
          ? `<section style="margin:18px 0;padding:14px 16px;border:1px solid #E9D8C8;border-radius:12px;background:#FFFDF9;"><h2 style="font-size:16px;font-weight:700;color:#173042;margin:0 0 10px;">${esc(lang === 'fr' ? 'Programme Culturel & Musique Live' : lang === 'es' ? 'Agenda Cultural y Música en Vivo' : lang === 'de' ? 'Kultur- & Live-Musik-Programm' : lang === 'ar' ? 'البرنامج الثقافي والموسيقى الحية' : 'Weekly Cultural & Live Music Schedule')}</h2><div style="overflow-x:auto;"><table style="width:100%;border-collapse:collapse;font-size:13px;"><thead><tr style="border-bottom:1px solid #E9D8C8;text-align:left;font-size:11px;text-transform:uppercase;color:#71685F;"><th style="padding:6px 8px;">Day</th><th style="padding:6px 8px;">Time</th><th style="padding:6px 8px;">Event</th><th style="padding:6px 8px;">Entry</th><th style="padding:6px 8px;">Language</th></tr></thead><tbody>${m.culturalSchedule
              .map(
                (row) =>
                  `<tr style="border-bottom:1px solid #F3ECE1;"><td style="padding:7px 8px;font-weight:700;color:#173042;">${esc(row.day)}</td><td style="padding:7px 8px;color:#5E6D3B;">${esc(row.time)}</td><td style="padding:7px 8px;"><strong>${esc(row.event)}</strong>${row.note ? `<div style="font-size:11px;color:#66757D;">${esc(row.note)}</div>` : ''}</td><td style="padding:7px 8px;color:#8A6D1F;font-weight:600;">${esc(row.price || '—')}</td><td style="padding:7px 8px;">${esc(row.language || '—')}</td></tr>`
              )
              .join('')}</tbody></table></div></section>`
          : '';
      return bNote + qFacts + cSched;
    })();
    const verifiedDateLine = m.lastUpdatedDisplay
      ? `<p style="margin:6px 0 12px;font-size:12px;font-weight:700;color:#065F46;">${esc(
          lang === 'fr'
            ? `Prix et horaires vérifiés : ${m.lastUpdatedDisplay}`
            : lang === 'es'
              ? `Precios y horarios verificados: ${m.lastUpdatedDisplay}`
              : lang === 'de'
                ? `Preise & Zeiten geprüft: ${m.lastUpdatedDisplay}`
                : lang === 'ar'
                  ? `تم التحقق من الأسعار والمواعيد: ${m.lastUpdatedDisplay}`
                  : `Prices & hours verified: ${m.lastUpdatedDisplay}`
        )}</p>`
      : '';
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
                      `<strong style="color:#8A6D1F;white-space:nowrap;">${it.price > 0 ? `${it.price} MAD${it.isEstimated ? ` <span style="font-size:11px;font-weight:600;color:#92400E;">(${esc(estTag)})</span>` : ''}` : ''}</strong>` +
                      `</li>`
                  )
                  .join('') +
                `</ul></section>`
            )
            .join('')
        : '';

    const menuPhotosLabel =
      lang === 'fr'
        ? `Photos de la carte (${m.menuPhotos?.length || 0})`
        : lang === 'es'
          ? `Fotos de la carta (${m.menuPhotos?.length || 0})`
          : lang === 'de'
            ? `Speisekarten-Fotos (${m.menuPhotos?.length || 0})`
            : lang === 'ar'
              ? `صور القائمة (${m.menuPhotos?.length || 0})`
              : `Printed Menu Photos (${m.menuPhotos?.length || 0})`;
    const menuPhotosHtml =
      m.menuPhotos && m.menuPhotos.length > 0
        ? `<section style="margin:28px 0;" aria-label="${esc(menuPhotosLabel)}"><h2 style="font-size:18px;font-weight:700;color:#173042;margin:0 0 12px;">${esc(menuPhotosLabel)}</h2><div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:16px;">${m.menuPhotos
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
      `</div>${verifiedDateLine}</header>` +
      `<p style="font-size:16px;line-height:1.65;color:#374151;border-top:1px solid #E9D8C8;padding-top:16px;">${esc(page.description)}</p>` +
      highlightsHtml +
      (m.menuSummary && m.menuSummary.dishCount > 0
        ? `<p style="font-size:14px;line-height:1.65;color:#44382C;margin:0 0 18px;padding:12px 16px;border-radius:10px;background:#FFFDF9;border:1px solid #E9D8C8;">${esc(
            lang === 'fr'
              ? `Cette carte répertorie ${m.menuSummary.dishCount} plats répartis en ${m.menuSummary.sectionCount} rubriques${m.menuSummary.minPrice && m.menuSummary.maxPrice ? `, avec des prix indicatifs de ${m.menuSummary.minPrice} à ${m.menuSummary.maxPrice} MAD` : ''}. Les tarifs et disponibilités peuvent évoluer selon la saison.`
              : lang === 'es'
                ? `Esta carta reúne ${m.menuSummary.dishCount} platos en ${m.menuSummary.sectionCount} secciones${m.menuSummary.minPrice && m.menuSummary.maxPrice ? `, con precios de ${m.menuSummary.minPrice} a ${m.menuSummary.maxPrice} MAD` : ''}. Los precios pueden variar según la temporada.`
                : lang === 'de'
                  ? `Diese Speisekarte listet ${m.menuSummary.dishCount} Gerichte in ${m.menuSummary.sectionCount} Kategorien${m.menuSummary.minPrice && m.menuSummary.maxPrice ? ` mit Preisen von ${m.menuSummary.minPrice} bis ${m.menuSummary.maxPrice} MAD` : ''}. Preise können sich saisonal ändern.`
                  : lang === 'ar'
                    ? `تعرض هذه القائمة ${m.menuSummary.dishCount} أطباق موزعة على ${m.menuSummary.sectionCount} أقسام${m.menuSummary.minPrice && m.menuSummary.maxPrice ? ` بأسعار تتراوح بين ${m.menuSummary.minPrice} و${m.menuSummary.maxPrice} درهم` : ''}. قد تتغير الأسعار حسب الموسم.`
                    : `This verified menu lists ${m.menuSummary.dishCount} dishes across ${m.menuSummary.sectionCount} sections${m.menuSummary.minPrice && m.menuSummary.maxPrice ? `, with individual items ranging from ${m.menuSummary.minPrice} to ${m.menuSummary.maxPrice} MAD` : ''}. Prices and seasonal specials can change at the venue, so confirm with staff before ordering.`
          )}</p>`
        : '') +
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

    const inlineMenuPhotosLabel =
      lang === 'fr'
        ? `Photos originales de la carte (${m.menuPhotos?.length || 0})`
        : lang === 'es'
          ? `Fotos originales de la carta (${m.menuPhotos?.length || 0})`
          : lang === 'de'
            ? `Original-Speisekarten-Fotos (${m.menuPhotos?.length || 0})`
            : lang === 'ar'
              ? `صور القائمة الأصلية (${m.menuPhotos?.length || 0})`
              : `Original Menu Photos (${m.menuPhotos?.length || 0})`;
    const inlineMenuPhotosHtml =
      m.menuPhotos && m.menuPhotos.length > 0
        ? `<section style="margin:24px 0;" aria-label="${esc(inlineMenuPhotosLabel)}"><h3 style="font-size:16px;font-weight:700;color:#173042;margin:0 0 10px;">${esc(inlineMenuPhotosLabel)}</h3><div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(180px,1fr));gap:12px;">${m.menuPhotos
            .map(
              (p) =>
                `<figure style="margin:0;border:1px solid #E9D8C8;border-radius:10px;overflow:hidden;background:#fff;">` +
                `<img src="${esc(p.url)}" alt="${esc(p.alt)}"${p.title ? ` title="${esc(p.title)}"` : ''}${p.width ? ` width="${p.width}"` : ''}${p.height ? ` height="${p.height}"` : ''} loading="lazy" style="width:100%;height:auto;display:block;" />` +
                (p.caption ? `<figcaption style="padding:6px 10px;font-size:11px;color:#555;border-top:1px solid #F3ECE1;">${esc(p.caption)}</figcaption>` : '') +
                `</figure>`
            )
            .join('')}</div></section>`
        : '';

    const estPlaceTag =
      lang === 'fr' ? 'estimé' : lang === 'es' ? 'estimado' : lang === 'de' ? 'ca.' : lang === 'ar' ? 'تقديري' : 'est.';
    const placeHighlightsHtml = (() => {
      const bNote = m.branchNote
        ? `<div style="margin:18px 0;padding:12px 16px;border-radius:10px;background:#FFFBEB;border:1px solid #F3D999;font-size:13px;color:#5A4110;"><strong>${esc(lang === 'fr' ? 'Note d’emplacement' : lang === 'es' ? 'Nota de ubicación' : lang === 'de' ? 'Standort-Hinweis' : lang === 'ar' ? 'ملاحظة الموقع' : 'Location Note')}:</strong> ${esc(m.branchNote)}</div>`
        : '';
      const qFacts =
        m.quickFacts && m.quickFacts.length > 0
          ? `<section style="margin:22px 0;padding:16px 18px;border:1px solid #E9D8C8;border-radius:12px;background:#FFFDF9;"><h2 style="font-size:17px;font-weight:700;color:#173042;margin:0 0 12px;">${esc(lang === 'fr' ? 'En bref : Prix, Tenue & Règles' : lang === 'es' ? 'En resumen: Precios, Vestimenta y Normas' : lang === 'de' ? 'Auf einen Blick: Preise, Dresscode & Regeln' : lang === 'ar' ? 'نظرة سريعة: الأسعار والزي وشروط الدخول' : 'At a Glance: Prices, Dress Code & Rules')}</h2><dl style="margin:0;display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:10px;">${m.quickFacts
              .map(
                (f) =>
                  `<div style="padding:10px 12px;border-radius:8px;background:#FAF7F2;border:1px solid #EFE7DA;"><dt style="font-size:11px;font-weight:700;text-transform:uppercase;color:#8A6D1F;">${esc(f.label)}</dt><dd style="margin:3px 0 0;font-size:13px;color:#1F241D;line-height:1.45;">${esc(f.value)}</dd></div>`
              )
              .join('')}</dl></section>`
          : '';
      const schedCols =
        lang === 'fr'
          ? ['Jour', 'Horaire', 'Événement', 'Entrée', 'Langue']
          : lang === 'es'
            ? ['Día', 'Horario', 'Evento', 'Entrada', 'Idioma']
            : lang === 'de'
              ? ['Tag', 'Zeit', 'Programm', 'Eintritt', 'Sprache']
              : lang === 'ar'
                ? ['اليوم', 'الوقت', 'الفعالية', 'الدخول', 'اللغة']
                : ['Day', 'Time', 'Event', 'Entry', 'Language'];
      const cSched =
        m.culturalSchedule && m.culturalSchedule.length > 0
          ? `<section style="margin:22px 0;padding:16px 18px;border:1px solid #E9D8C8;border-radius:12px;background:#FFFDF9;"><h2 style="font-size:17px;font-weight:700;color:#173042;margin:0 0 12px;">${esc(lang === 'fr' ? 'Programme Culturel & Musique Live' : lang === 'es' ? 'Agenda Cultural y Música en Vivo' : lang === 'de' ? 'Kultur- & Live-Musik-Programm' : lang === 'ar' ? 'البرنامج الثقافي والموسيقى الحية' : 'Weekly Cultural & Live Music Schedule')}</h2><div style="overflow-x:auto;"><table style="width:100%;border-collapse:collapse;font-size:13px;"><thead><tr style="border-bottom:1px solid #E9D8C8;text-align:left;font-size:11px;text-transform:uppercase;color:#71685F;">${schedCols.map((col) => `<th style="padding:6px 8px;">${esc(col)}</th>`).join('')}</tr></thead><tbody>${m.culturalSchedule
              .map(
                (row) =>
                  `<tr style="border-bottom:1px solid #F3ECE1;"><td style="padding:8px;font-weight:700;color:#173042;">${esc(row.day)}</td><td style="padding:8px;color:#5E6D3B;">${esc(row.time)}</td><td style="padding:8px;"><strong>${esc(row.event)}</strong>${row.note ? `<div style="font-size:11px;color:#66757D;">${esc(row.note)}</div>` : ''}</td><td style="padding:8px;color:#8A6D1F;font-weight:600;">${esc(row.price || '—')}</td><td style="padding:8px;">${esc(row.language || '—')}</td></tr>`
              )
              .join('')}</tbody></table></div></section>`
          : '';
      return bNote + qFacts + cSched;
    })();
    const inlineMenuHtml =
      (m.menuSections && m.menuSections.length > 0) || inlineMenuPhotosHtml
        ? placeHighlightsHtml +
          `<section style="margin:28px 0;"><h2 style="font-size:22px;font-weight:700;color:#173042;margin:0 0 8px;">${esc(ui.menuHeading)}</h2>` +
          (m.lastUpdatedDisplay
            ? `<p style="margin:0 0 12px;font-size:12px;font-weight:700;color:#065F46;">${esc(
                lang === 'fr'
                  ? `Prix et horaires vérifiés : ${m.lastUpdatedDisplay}`
                  : lang === 'es'
                    ? `Precios y horarios verificados: ${m.lastUpdatedDisplay}`
                    : lang === 'de'
                      ? `Preise & Zeiten geprüft: ${m.lastUpdatedDisplay}`
                      : lang === 'ar'
                        ? `تم التحقق من الأسعار والمواعيد: ${m.lastUpdatedDisplay}`
                        : `Prices & hours verified: ${m.lastUpdatedDisplay}`
              )}</p>`
            : '') +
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
                      `<strong style="color:#8A6D1F;white-space:nowrap;">${it.price > 0 ? `${it.price} MAD${it.isEstimated ? ` <span style="font-size:11px;font-weight:600;color:#92400E;">(${esc(estPlaceTag)})</span>` : ''}` : ''}</strong>` +
                      `</li>`
                  )
                  .join('') +
                `</ul></details>`
            )
            .join('') +
          inlineMenuPhotosHtml +
          `</section>`
        : placeHighlightsHtml;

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

    const reviewsHeading =
      lang === 'fr'
        ? `Avis sur ${page.h1}`
        : lang === 'es'
          ? `Reseñas de ${page.h1}`
          : lang === 'de'
            ? `Bewertungen zu ${page.h1}`
            : lang === 'ar'
              ? `تقييمات ${page.h1}`
              : `${page.h1} Reviews`;
    const sampleReviewsHtml =
      m.sampleReviews && m.sampleReviews.length > 0
        ? `<section style="margin:24px 0;"><h2 style="font-size:20px;font-weight:700;color:#173042;margin:0 0 12px;">${esc(reviewsHeading)}</h2><div style="display:grid;gap:10px;">${m.sampleReviews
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
      : page.basePath.includes('/food/')
        ? (m.priceRangeText || (m.price ? ui.avgPerson(m.price) : ''))
        : '';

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
      `<section style="margin:24px 0 0;padding:14px 18px;border:1px solid #E9D8C8;border-radius:12px;background:#FFFDF9;font-size:13px;color:#574F46;display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:10px;">` +
      `<span>${esc(
        m.lastUpdatedDisplay
          ? lang === 'fr'
            ? `Dernière mise à jour vérifiée : ${m.lastUpdatedDisplay}`
            : lang === 'es'
              ? `Última actualización verificada: ${m.lastUpdatedDisplay}`
              : lang === 'de'
                ? `Zuletzt geprüft: ${m.lastUpdatedDisplay}`
                : lang === 'ar'
                  ? `آخر تحديث موثق: ${m.lastUpdatedDisplay}`
                  : `Last updated: ${m.lastUpdatedDisplay}`
          : lang === 'fr'
            ? 'Guide éditorial indépendant Moroccan Mate'
            : lang === 'es'
              ? 'Guía editorial independiente de Moroccan Mate'
              : lang === 'de'
                ? 'Unabhängiger Reiseführer von Moroccan Mate'
                : lang === 'ar'
                  ? 'دليل تحريري مستقل من Moroccan Mate'
                  : 'Independent Moroccan Mate editorial listing'
      )}</span>` +
      `<a href="${esc(localizePath('/contact', lang))}" style="color:#C85A32;font-weight:600;text-decoration:underline;">${esc(
        lang === 'fr'
          ? 'Signaler une mise à jour ou erreur'
          : lang === 'es'
            ? 'Reportar un cambio o error'
            : lang === 'de'
              ? 'Änderung oder Fehler melden'
              : lang === 'ar'
                ? 'الإبلاغ عن تحديث أو خطأ'
                : 'Report an update or correction'
      )}</a>` +
      `</section>` +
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

    const thingsReviewsHeading =
      lang === 'fr'
        ? `Avis sur ${page.h1}`
        : lang === 'es'
          ? `Reseñas de ${page.h1}`
          : lang === 'de'
            ? `Bewertungen zu ${page.h1}`
            : lang === 'ar'
              ? `تقييمات ${page.h1}`
              : `${page.h1} Reviews`;
    const thingsSampleReviewsHtml =
      m.sampleReviews && m.sampleReviews.length > 0
        ? `<section style="margin:24px 0;"><h2 style="font-size:20px;font-weight:700;color:#173042;margin:0 0 12px;">${esc(thingsReviewsHeading)}</h2><div style="display:grid;gap:10px;">${m.sampleReviews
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
    preContent = renderHomePrerender(
      lang,
      dir,
      homeSeo,
      page.meta?.homepageGuides || [],
      page.meta?.homepageCities || [],
      safeHref
    );
  } else if (page.basePath === '/tools' && page.meta?.toolsHub) {
    const th = page.meta.toolsHub;
    const cardsHtml = th.tools
      .map(
        (t) =>
          `<li style="padding:16px;border:1px solid #E6DCCB;border-radius:14px;background:#FFFDF9;">` +
          `<div style="font-size:11px;font-weight:700;color:#B77431;margin-bottom:4px;">${esc(t.kicker)}</div>` +
          `<a href="${esc(t.url)}" style="font-size:18px;font-weight:700;color:#1F241D;text-decoration:none;">${esc(t.title)}</a>` +
          `<p style="margin:6px 0 0;font-size:14px;color:#615B52;line-height:1.5;">${esc(t.summary)}</p></li>`
      )
      .join('');
    const faqHtml = (page.faq || [])
      .map((f) => `<div style="padding:12px 0;border-bottom:1px solid #E6DCCB;"><h3 style="margin:0;font-size:16px;color:#1F241D;">${esc(f.question)}</h3><p style="margin:6px 0 0;font-size:14px;color:#615B52;line-height:1.55;">${esc(f.answer)}</p></div>`)
      .join('');
    preContent =
      `<main dir="${dir}" style="max-width:960px;margin:32px auto;padding:0 20px 48px;font-family:system-ui,-apple-system,sans-serif;color:#1F241D;">` +
      `<h1 style="font-size:32px;margin:0 0 10px;">${esc(page.h1)}</h1>` +
      `<p style="font-size:16px;color:#615B52;line-height:1.6;margin:0 0 24px;">${esc(th.summary)}</p>` +
      `<ul style="list-style:none;padding:0;margin:0;display:grid;gap:14px;">${cardsHtml}</ul>` +
      (faqHtml ? `<section style="margin-top:32px;"><h2 style="font-size:22px;margin:0 0 12px;">FAQ</h2>${faqHtml}</section>` : '') +
      renderTrustFooter(lang) +
      `</main>`;
  } else if (page.basePath === '/compare-stays' && page.meta?.compareStaysHub) {
    const ch = page.meta.compareStaysHub;
    const rowsHtml = ch.sampleRows
      .map(
        (r) =>
          `<tr>` +
          `<th scope="row" style="text-align:start;padding:10px 12px;border-bottom:1px solid #EFE7DA;font-size:13px;color:#615B52;font-weight:600;">${esc(r.label)}</th>` +
          `<td style="text-align:start;padding:10px 12px;border-bottom:1px solid #EFE7DA;font-size:14px;color:#1F241D;font-weight:700;">${esc(r.left)}</td>` +
          `<td style="text-align:start;padding:10px 12px;border-bottom:1px solid #EFE7DA;font-size:14px;color:#1F241D;font-weight:700;">${esc(r.right)}</td>` +
          `</tr>`
      )
      .join('');
    const guidesHtml = ch.guideCards
      .map(
        (g) =>
          `<article style="padding:18px;border:1.5px solid #DFD2BC;border-radius:16px;background:#FFFDF9;">` +
          `<div style="font-size:11px;font-weight:800;text-transform:uppercase;letter-spacing:0.12em;color:#5E6D3B;margin-bottom:6px;">${esc(g.kicker)}</div>` +
          `<h3 style="margin:0 0 6px;font-size:18px;color:#1F241D;">${esc(g.title)}</h3>` +
          `<p style="margin:0;font-size:14px;color:#4A433A;line-height:1.55;">${esc(g.body)}</p></article>`
      )
      .join('');
    const faqHtml = (page.faq || [])
      .map(
        (f) =>
          `<div style="padding:14px 0;border-bottom:1px solid #EFE7DA;">` +
          `<h3 style="margin:0;font-size:16px;color:#1F241D;">${esc(f.question)}</h3>` +
          `<p style="margin:6px 0 0;font-size:14px;color:#4A433A;line-height:1.55;">${esc(f.answer)}</p></div>`
      )
      .join('');
    preContent =
      `<main dir="${dir}" class="mm-pi-main" style="max-width:1120px;margin:28px auto;padding:0 20px 48px;color:#1F241D;">` +
      `<h1 style="font-family:'Playfair Display',Georgia,serif;font-size:34px;margin:0 0 10px;line-height:1.15;">${esc(page.h1)}</h1>` +
      `<p style="font-size:16px;color:#4A433A;line-height:1.6;margin:0 0 24px;max-width:700px;">${esc(ch.subtitle)}</p>` +
      (rowsHtml
        ? `<section style="margin-bottom:32px;border:1.5px solid #D9CCB7;border-radius:16px;background:#FFFDF9;padding:18px;box-shadow:0 14px 32px -10px rgba(45,36,24,0.12);overflow-x:auto;">` +
          `<p style="margin:0 0 12px;font-size:12px;font-weight:700;text-transform:uppercase;letter-spacing:0.12em;color:#5E6D3B;">${esc(ch.sampleCaption)}</p>` +
          `<table style="width:100%;border-collapse:collapse;"><thead><tr>` +
          `<th style="text-align:start;padding:10px 12px;border-bottom:1.5px solid #D9CCB7;font-size:12px;color:#615B52;"></th>` +
          `<th style="text-align:start;padding:10px 12px;border-bottom:1.5px solid #D9CCB7;font-size:16px;color:#1F241D;">${esc(ch.sampleColumns[0])}</th>` +
          `<th style="text-align:start;padding:10px 12px;border-bottom:1.5px solid #D9CCB7;font-size:16px;color:#1F241D;">${esc(ch.sampleColumns[1])}</th>` +
          `</tr></thead><tbody>${rowsHtml}</tbody></table>` +
          `<p style="margin:12px 0 0;font-size:13px;color:#615B52;">${esc(ch.sampleNote)}</p></section>`
        : '') +
      `<section style="margin-bottom:32px;"><h2 style="font-family:'Playfair Display',Georgia,serif;font-size:24px;margin:0 0 14px;">${esc(ch.guideHeading)}</h2>` +
      `<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:14px;">${guidesHtml}</div></section>` +
      (faqHtml ? `<section style="margin-top:28px;border:1.5px solid #DFD2BC;border-radius:16px;background:#FFFDF9;padding:20px;"><h2 style="font-family:'Playfair Display',Georgia,serif;font-size:22px;margin:0 0 10px;">FAQ</h2>${faqHtml}</section>` : '') +
      renderTrustFooter(lang) +
      `</main>`;
  } else if (page.basePath.startsWith('/tools/') && page.meta?.travelTool) {
    const tt = page.meta.travelTool;
    const linksHtml = tt.relatedLinks
      .map((l) => `<a href="${esc(l.url)}" style="color:#5E6D3B;font-weight:600;text-decoration:underline;margin-right:16px;">${esc(l.label)}</a>`)
      .join('');
    const tablesHtml = (tt.referenceTables || [])
      .map((tbl) => {
        const thead = `<tr>${tbl.headers.map((h) => `<th style="text-align:start;padding:8px 10px;border-bottom:1px solid #DFD2BC;background:#FAF3EA;font-size:12px;color:#8E5B37;">${esc(h)}</th>`).join('')}</tr>`;
        const tbody = tbl.rows
          .map(
            (r) =>
              `<tr>${r.map((cell) => `<td style="padding:8px 10px;border-bottom:1px solid #EFE7D9;font-size:13px;color:#173042;vertical-align:top;">${esc(cell)}</td>`).join('')}</tr>`
          )
          .join('');
        return `<section style="margin:24px 0;"><h2 style="font-size:20px;margin:0 0 10px;color:#173042;">${esc(tbl.title)}</h2><div style="overflow-x:auto;border:1px solid #DFD2BC;border-radius:12px;background:#FFFDF9;"><table style="width:100%;border-collapse:collapse;"><thead>${thead}</thead><tbody>${tbody}</tbody></table></div></section>`;
      })
      .join('');
    const faqHtml = (page.faq || [])
      .map((f) => `<div style="padding:12px 0;border-bottom:1px solid #E6DCCB;"><h3 style="margin:0;font-size:16px;color:#1F241D;">${esc(f.question)}</h3><p style="margin:6px 0 0;font-size:14px;color:#615B52;line-height:1.55;">${esc(f.answer)}</p></div>`)
      .join('');
    preContent =
      `<main dir="${dir}" style="max-width:920px;margin:32px auto;padding:0 20px 48px;font-family:system-ui,-apple-system,sans-serif;color:#1F241D;">` +
      `<p style="font-size:12px;font-weight:700;color:#B77431;margin:0 0 6px;">${esc(tt.kicker)}</p>` +
      `<h1 style="font-size:32px;margin:0 0 12px;">${esc(page.h1)}</h1>` +
      `<p style="font-size:16px;color:#615B52;line-height:1.6;margin:0 0 20px;">${esc(tt.summary)}</p>` +
      (linksHtml ? `<nav style="margin:18px 0 24px;">${linksHtml}</nav>` : '') +
      tablesHtml +
      (faqHtml ? `<section style="margin-top:28px;"><h2 style="font-size:22px;margin:0 0 12px;">FAQ</h2>${faqHtml}</section>` : '') +
      renderTrustFooter(lang) +
      `</main>`;
  } else if (page.basePath === '/sitemap' && page.meta?.sitemapData) {
    const sd = page.meta.sitemapData;
    const guidesHtml = sd.guides
      .map(
        (g) =>
          `<li style="margin-bottom:8px;"><a href="${esc(g.url)}" style="color:#173042;font-weight:600;text-decoration:underline;">${esc(g.title)}</a> <span style="color:#71685F;font-size:12px;">(${esc(g.cityLabel)})</span></li>`
      )
      .join('');
    const citiesHtml = sd.cities
      .map((c) => {
        const links: string[] = [];
        if (c.foodUrl) links.push(`<a href="${esc(safeHref(c.foodUrl))}" style="color:#5E6D3B;text-decoration:underline;">Food (${c.foodCount})</a>`);
        if (c.sleepUrl) links.push(`<a href="${esc(safeHref(c.sleepUrl))}" style="color:#5E6D3B;text-decoration:underline;">Stays (${c.sleepCount})</a>`);
        if (c.thingsUrl) links.push(`<a href="${esc(safeHref(c.thingsUrl))}" style="color:#5E6D3B;text-decoration:underline;">Things To Do (${c.thingsCount})</a>`);
        if (c.shoppingUrl) links.push(`<a href="${esc(safeHref(c.shoppingUrl))}" style="color:#5E6D3B;text-decoration:underline;">Shopping (${c.shoppingCount})</a>`);
        return `<li style="padding:12px 14px;border:1px solid #E9D8C8;border-radius:10px;background:#FFFDF9;"><strong style="display:block;margin-bottom:6px;color:#173042;">${esc(c.cityLabel)}</strong><div style="display:flex;flex-wrap:wrap;gap:10px;font-size:13px;">${links.join('')}</div></li>`;
      })
      .join('');
    preContent =
      `<main dir="${dir}" style="max-width:920px;margin:32px auto;padding:0 20px 48px;font-family:system-ui,-apple-system,sans-serif;color:#29231F;">` +
      `<nav style="font-size:12px;color:#71685F;margin-bottom:16px;"><a href="${esc(homeUrl)}" style="color:#71685F;">${esc(ui.home)}</a> / <span>Sitemap</span></nav>` +
      `<h1 style="font-size:32px;color:#173042;margin:0 0 12px;line-height:1.2;">${esc(page.h1)}</h1>` +
      `<p style="font-size:16px;line-height:1.6;color:#555;margin:0 0 28px;">${esc(page.description)}</p>` +
      `<section style="margin-bottom:32px;"><h2 style="font-size:20px;color:#173042;margin:0 0 12px;">Editorial Travel Guides (${sd.guides.length})</h2><ul style="margin:0;padding-inline-start:20px;line-height:1.6;">${guidesHtml}</ul></section>` +
      `<section style="margin-bottom:32px;"><h2 style="font-size:20px;color:#173042;margin:0 0 12px;">Destinations &amp; Categories (${sd.cities.length})</h2><ul style="list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:12px;">${citiesHtml}</ul></section>` +
      `<section style="margin-bottom:24px;"><h2 style="font-size:18px;color:#173042;margin:0 0 10px;">Core Pages</h2><p style="font-size:14px;display:flex;flex-wrap:wrap;gap:14px;">` +
      `<a href="${esc(homeUrl)}" style="color:#C85A32;text-decoration:underline;">Home</a>` +
      `<a href="/dishes" style="color:#C85A32;text-decoration:underline;">Dish Finder</a>` +
      `<a href="/dishes/agadir/tagine" style="color:#C85A32;text-decoration:underline;">Tagine in Agadir</a>` +
      `<a href="/dishes/marrakech/tagine" style="color:#C85A32;text-decoration:underline;">Tagine &amp; Tanjia in Marrakech</a>` +
      `<a href="${esc(localizePath('/blog', lang))}" style="color:#C85A32;text-decoration:underline;">Blog</a>` +
      `<a href="/move-around" style="color:#C85A32;text-decoration:underline;">Move Around Morocco</a>` +
      `<a href="/move-around/marrakech" style="color:#C85A32;text-decoration:underline;">Move Around Marrakech</a>` +
      `<a href="/move-around/agadir" style="color:#C85A32;text-decoration:underline;">Move Around Agadir</a>` +
      `<a href="${esc(localizePath('/about', lang))}" style="color:#C85A32;text-decoration:underline;">About</a>` +
      `<a href="${esc(localizePath('/contact', lang))}" style="color:#C85A32;text-decoration:underline;">Contact</a>` +
      `<a href="${esc(localizePath('/privacy', lang))}" style="color:#C85A32;text-decoration:underline;">Privacy Policy</a>` +
      `<a href="${esc(localizePath('/terms', lang))}" style="color:#C85A32;text-decoration:underline;">Terms of Use</a>` +
      `<a href="/sitemap.xml" style="color:#71685F;text-decoration:underline;">XML Sitemap</a>` +
      `</p></section>` +
      renderTrustFooter(lang) +
      `</main>`;
  } else if ((page.basePath === '/dishes' || page.basePath.startsWith('/dishes/')) && page.meta?.dishFinder) {
    const df = page.meta.dishFinder;
    const spotsHtml = df.spots
      .map(
        (s) =>
          `<article style="padding:14px 16px;border:1px solid #E6DCCB;border-radius:14px;background:#FFFDF9;">` +
          `<div style="display:flex;justify-content:space-between;gap:12px;align-items:baseline;flex-wrap:wrap;">` +
          `<h3 style="margin:0;font-size:17px;color:#1F241D;">${esc(s.name)}</h3>` +
          `<strong style="color:#C2613C;font-size:15px;">${esc(s.headlinePriceText)}</strong>` +
          `</div>` +
          `<p style="margin:4px 0 6px;font-size:13px;color:#615B52;">${esc(s.neighborhood)} · ${esc(s.address)}${s.timingNote ? ` · ${esc(s.timingNote)}` : ''}</p>` +
          `<ul style="margin:6px 0 0;padding-inline-start:18px;font-size:13px;color:#29231F;line-height:1.5;">` +
          s.items.map((it) => `<li>${esc(it.label)}: <strong>${esc(it.priceText)}</strong></li>`).join('') +
          `</ul>` +
          (s.googleMapsUrl || s.placeUrl
            ? `<p style="margin:8px 0 0;font-size:13px;display:flex;gap:12px;flex-wrap:wrap;">` +
              (s.googleMapsUrl ? `<a href="${esc(s.googleMapsUrl)}" target="_blank" rel="noopener noreferrer" style="color:#1F241D;font-weight:700;text-decoration:underline;">Google Maps</a>` : '') +
              (s.placeUrl ? `<a href="${esc(s.placeUrl)}" style="color:#5E6D3B;font-weight:700;text-decoration:underline;">Place Guide</a>` : '') +
              (s.menuUrl ? `<a href="${esc(s.menuUrl)}" style="color:#C2613C;font-weight:700;text-decoration:underline;">Full Menu</a>` : '') +
              `</p>`
            : '') +
          `</article>`
      )
      .join('');
    const citySlugDf = page.meta.citySlug === 'marrakech' ? 'marrakech' : 'agadir';
    const cityNameDf = citySlugDf === 'marrakech' ? 'Marrakech' : 'Agadir';
    const crumbLabelDf = citySlugDf === 'marrakech' ? 'Tagine & Tanjia in Marrakech' : 'Tagine in Agadir';
    preContent =
      `<main dir="${dir}" style="max-width:960px;margin:32px auto;padding:0 20px 48px;font-family:system-ui,-apple-system,sans-serif;color:#1F241D;">` +
      `<nav style="font-size:12px;color:#615B52;margin-bottom:14px;"><a href="/" style="color:#615B52;">Home</a> / ` +
      (df.isHub
        ? `<span>Dish Finder</span>`
        : `<a href="/dishes" style="color:#615B52;">Dish Finder</a> / <span>${esc(crumbLabelDf)}</span>`) +
      `</nav>` +
      `<h1 style="font-size:32px;margin:0 0 10px;line-height:1.2;">${esc(page.h1)}</h1>` +
      `<p style="font-size:16px;color:#615B52;line-height:1.6;margin:0 0 16px;">${esc(df.intro)}</p>` +
      `<p style="margin:0 0 20px;font-size:14px;display:flex;flex-wrap:wrap;gap:14px;">` +
      (df.isHub
        ? `<a href="/dishes/agadir/tagine" style="color:#C2613C;font-weight:700;text-decoration:underline;">Tagine in Agadir (41 spots)</a>` +
          `<a href="/dishes/marrakech/tagine" style="color:#C2613C;font-weight:700;text-decoration:underline;">Tagine &amp; Tanjia in Marrakech (46 spots)</a>`
        : `<a href="/dishes" style="color:#C2613C;font-weight:700;text-decoration:underline;">All Dish Guides</a>` +
          (citySlugDf === 'marrakech'
            ? `<a href="/dishes/agadir/tagine" style="color:#C2613C;font-weight:700;text-decoration:underline;">Tagine in Agadir (41 spots)</a>`
            : `<a href="/dishes/marrakech/tagine" style="color:#C2613C;font-weight:700;text-decoration:underline;">Tagine &amp; Tanjia in Marrakech (46 spots)</a>`)) +
      `<a href="/finder/${citySlugDf}/food" style="color:#5E6D3B;font-weight:700;text-decoration:underline;">Browse All ${cityNameDf} Restaurants</a>` +
      `</p>` +
      `<section style="display:grid;grid-template-columns:repeat(auto-fit,minmax(180px,1fr));gap:12px;margin-bottom:24px;">` +
      `<div style="padding:12px 14px;border:1px solid #D4DFC2;border-radius:12px;background:#EEF2E6;"><div style="font-size:11px;font-weight:700;color:#4B582E;">Lowest Price</div><div style="font-size:20px;font-weight:800;">${df.benchmark.lowestMad ? `${Number.isInteger(df.benchmark.lowestMad) ? df.benchmark.lowestMad : df.benchmark.lowestMad.toFixed(2)} MAD` : '—'}</div></div>` +
      `<div style="padding:12px 14px;border:1px solid #EAD4B8;border-radius:12px;background:#FAF1E4;"><div style="font-size:11px;font-weight:700;color:#9E411E;">Avg. Tagine</div><div style="font-size:20px;font-weight:800;">${df.benchmark.averageMad ? `~${df.benchmark.averageMad} MAD` : '—'}</div></div>` +
      `</section>` +
      `<section style="display:grid;gap:12px;">${spotsHtml}</section>` +
      faqHtml +
      renderTrustFooter(lang) +
      `</main>`;
  } else if (page.basePath === '/move-around' || page.basePath.startsWith('/move-around/')) {
    const routeData = page.meta?.moveAroundRoute;
    const hubData = page.meta?.moveAroundHub;
    if (routeData) {
      const statsHtml = routeData.quickStats
        .map(
          (s) =>
            `<div style="padding:12px 14px;border:1px solid #E5D9C5;border-radius:10px;background:#FFFDF9;">` +
            `<div style="font-size:11px;text-transform:uppercase;letter-spacing:0.08em;color:#8E5B37;font-weight:700;">${esc(s.label)}</div>` +
            `<div style="font-size:15px;font-weight:700;color:#173042;margin-top:4px;">${esc(s.value)}</div></div>`
        )
        .join('');
      const rowsHtml = routeData.comparisonRows
        .map(
          (row) =>
            `<tr>` +
            `<td style="padding:10px 12px;border-bottom:1px solid #EFE7D9;"><strong>${esc(row.label)}</strong>${row.tag ? ` <span style="font-size:11px;color:#C85A32;font-weight:600;">(${esc(row.tag)})</span>` : ''}${row.info ? `<div style="font-size:12px;color:#5E5448;margin-top:3px;">${esc(row.info)}</div>` : ''}</td>` +
            `<td style="padding:10px 12px;border-bottom:1px solid #EFE7D9;white-space:nowrap;"><strong>${esc(row.dayPriceText)}</strong></td>` +
            `<td style="padding:10px 12px;border-bottom:1px solid #EFE7D9;white-space:nowrap;">${esc(row.nightPriceText)}</td>` +
            `<td style="padding:10px 12px;border-bottom:1px solid #EFE7D9;white-space:nowrap;">${esc(row.durationText)}</td>` +
            `<td style="padding:10px 12px;border-bottom:1px solid #EFE7D9;">${esc(row.luggageText)} · ${esc(row.maxPassengersText)}</td>` +
            `</tr>`
        )
        .join('');
      const fareCheckHtml = routeData.taxiFareCheck
        ? `<section style="margin-top:24px;padding:16px;border:1px solid #E5D9C5;border-radius:12px;background:#FFFDF9;">` +
          `<h2 style="font-size:20px;color:#173042;margin:0 0 8px;">Fair Taxi Price Check (${esc(routeData.shortFrom)} to ${esc(routeData.shortTo)})</h2>` +
          `<p style="font-size:14px;color:#29231F;margin:0 0 6px;">Day (06:00–20:00): <strong>${routeData.taxiFareCheck.dayFairMinMad}–${routeData.taxiFareCheck.dayFairMaxMad} MAD</strong> · Night (after 20:00): <strong>${routeData.taxiFareCheck.nightFairMinMad}–${routeData.taxiFareCheck.nightFairMaxMad} MAD</strong></p>` +
          (routeData.taxiFareCheck.overchargeDayMad
            ? `<p style="font-size:13px;color:#8E2B14;margin:0 0 6px;">Likely overpriced above <strong>${routeData.taxiFareCheck.overchargeDayMad} MAD</strong> day / <strong>${routeData.taxiFareCheck.overchargeNightMad ?? ''} MAD</strong> night.</p>`
            : '') +
          (routeData.taxiFareCheck.note ? `<p style="font-size:13px;color:#5E5448;margin:0;">${esc(routeData.taxiFareCheck.note)}</p>` : '') +
          `</section>`
        : '';
      const driverCardHtml = routeData.driverCard
        ? `<section style="margin-top:20px;padding:16px;border:1px solid #DFD2BC;border-radius:12px;background:#FAF3EA;">` +
          `<h2 style="font-size:20px;color:#173042;margin:0 0 8px;">Show to Your Taxi Driver (French &amp; Moroccan Darija)</h2>` +
          `<p style="font-size:15px;margin:0 0 4px;"><strong>French:</strong> ${esc(routeData.driverCard.destinationFrench)}</p>` +
          `<p dir="rtl" style="font-size:17px;margin:0 0 4px;text-align:right;"><strong>${esc(routeData.driverCard.destinationArabic)}</strong></p>` +
          (routeData.driverCard.destinationPhonetic
            ? `<p style="font-size:13px;color:#5E5448;margin:0 0 6px;">Say: ${esc(routeData.driverCard.destinationPhonetic)}</p>`
            : '') +
          (routeData.driverCard.meterPhraseFrench
            ? `<p style="font-size:13px;color:#173042;margin:0;"><strong>Meter phrase:</strong> "${esc(routeData.driverCard.meterPhraseFrench)}" / "${esc(routeData.driverCard.meterPhraseArabic || '')}"</p>`
            : '') +
          `</section>`
        : '';
      const guidesHtml = routeData.guides.length
        ? `<section style="margin-top:24px;"><h2 style="font-size:20px;color:#173042;margin:0 0 10px;">Step-by-Step: How to Go from ${esc(routeData.shortFrom)} to ${esc(routeData.shortTo)}</h2><ol style="margin:0;padding-left:20px;line-height:1.65;">` +
          routeData.guides
            .map((g) => `<li style="margin-bottom:8px;"><strong>${esc(g.title)}:</strong> ${esc(g.description)}</li>`)
            .join('') +
          `</ol></section>`
        : '';
      const advicesHtml = routeData.advices.length
        ? `<section style="margin-top:24px;"><h2 style="font-size:20px;color:#173042;margin:0 0 10px;">Local Tips &amp; Warnings</h2><ul style="margin:0;padding-left:20px;line-height:1.6;">` +
          routeData.advices
            .map((a) => `<li style="margin-bottom:8px;"><strong>${esc(a.title)}:</strong> ${esc(a.message)}</li>`)
            .join('') +
          `</ul></section>`
        : '';
      const categoryNotesHtml = routeData.categoryNotes
        ? `<section style="margin-top:24px;"><h2 style="font-size:20px;color:#173042;margin:0 0 10px;">Tips by Place Type</h2><ul style="margin:0;padding-left:20px;line-height:1.6;">` +
          (routeData.categoryNotes.stays ? `<li><strong>Stays:</strong> ${esc(routeData.categoryNotes.stays)}</li>` : '') +
          (routeData.categoryNotes.eats ? `<li><strong>Places to Eat:</strong> ${esc(routeData.categoryNotes.eats)}</li>` : '') +
          (routeData.categoryNotes['things-to-do'] ? `<li><strong>Attractions / Activities:</strong> ${esc(routeData.categoryNotes['things-to-do'])}</li>` : '') +
          (routeData.categoryNotes.shops ? `<li><strong>Shops / Souks:</strong> ${esc(routeData.categoryNotes.shops)}</li>` : '') +
          `</ul></section>`
        : '';
      const relatedHtml = routeData.relatedRoutes.length
        ? `<section style="margin-top:26px;padding-top:18px;border-top:1px solid #E5D9C5;"><h2 style="font-size:20px;color:#173042;margin:0 0 10px;">Related ${esc(routeData.cityName)} Routes</h2><ul style="list-style:none;padding:0;margin:0;display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:8px;">` +
          routeData.relatedRoutes
            .map(
              (r) =>
                `<li><a href="${esc(r.path)}" style="color:#C85A32;text-decoration:underline;font-size:14px;">${esc(r.label)}</a>${r.distanceText ? ` <span style="color:#6A5E52;font-size:12px;">(${esc(r.distanceText)})</span>` : ''}</li>`
            )
            .join('') +
          `</ul></section>`
        : '';
      const cityPath = `/move-around/${esc((page.meta?.citySlug || 'marrakech').toLowerCase())}`;
      preContent =
        `<main dir="${dir}" style="max-width:920px;margin:32px auto;padding:0 20px 48px;font-family:system-ui,-apple-system,sans-serif;color:#29231F;">` +
        `<nav style="font-size:12px;color:#71685F;margin-bottom:16px;"><a href="/" style="color:#71685F;">Home</a> / <a href="/move-around" style="color:#71685F;">Move Around Morocco</a> / <a href="${cityPath}" style="color:#71685F;">${esc(routeData.cityName)}</a> / <span>${esc(routeData.shortFrom)} to ${esc(routeData.shortTo)}</span></nav>` +
        `<h1 style="font-size:32px;color:#173042;margin:0 0 12px;line-height:1.2;">${esc(routeData.h1)}</h1>` +
        `<p style="font-size:16px;line-height:1.6;color:#4C4339;margin:0 0 20px;">${esc(routeData.summary)}</p>` +
        `<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:10px;margin-bottom:24px;">${statsHtml}</div>` +
        `<section><h2 style="font-size:22px;color:#173042;margin:0 0 10px;">Transport Options &amp; Prices</h2><div style="overflow-x:auto;"><table style="width:100%;border-collapse:collapse;font-size:14px;border:1px solid #DFD2BC;background:#FFFDF9;"><thead><tr style="background:#FAF3EA;text-align:left;"><th style="padding:10px 12px;border-bottom:1px solid #E5D9C5;">Option</th><th style="padding:10px 12px;border-bottom:1px solid #E5D9C5;">Day</th><th style="padding:10px 12px;border-bottom:1px solid #E5D9C5;">Night</th><th style="padding:10px 12px;border-bottom:1px solid #E5D9C5;">Time</th><th style="padding:10px 12px;border-bottom:1px solid #E5D9C5;">Luggage / Pax</th></tr></thead><tbody>${rowsHtml}</tbody></table></div></section>` +
        fareCheckHtml +
        driverCardHtml +
        guidesHtml +
        advicesHtml +
        categoryNotesHtml +
        faqHtml +
        relatedHtml +
        `<div style="margin-top:28px;padding-top:16px;border-top:1px solid #e9e1d4;font-size:13px;"><a href="${cityPath}" style="color:#C85A32;font-weight:700;margin-right:16px;">← All ${esc(routeData.cityName)} Routes</a><a href="/move-around" style="color:#71685F;">Move Around Morocco</a></div>` +
        `</main>`;
    } else if (hubData?.isCity) {
      const renderLinkGrid = (items?: Array<{ label: string; path: string; distanceText: string }>) =>
        items && items.length
          ? `<ul style="list-style:none;padding:0;margin:0;display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:6px 14px;">` +
            items
              .map(
                (i) =>
                  `<li><a href="${esc(i.path)}" style="color:#173042;text-decoration:underline;font-size:13px;">${esc(i.label)}</a>${i.distanceText ? ` <span style="color:#6A5E52;font-size:11px;">(${esc(i.distanceText)})</span>` : ''}</li>`
              )
              .join('') +
            `</ul>`
          : '';
      const cityRulesHtml =
        `<section style="margin:22px 0;padding:18px;border:1px solid #E5D9C5;border-radius:12px;background:#FFFDF9;">` +
        `<h2 style="font-size:20px;color:#173042;margin:0 0 10px;">${esc(hubData.cityName || '')} Transport Basics</h2>` +
        (hubData.petitTaxiNotes ? `<p style="font-size:14px;line-height:1.6;margin:0 0 10px;"><strong>Petit Taxis:</strong> ${esc(hubData.petitTaxiNotes)}</p>` : '') +
        (hubData.rideAppsNote ? `<p style="font-size:14px;line-height:1.6;margin:0 0 10px;"><strong>Ride Apps (${esc((hubData.rideAppsList || []).join(', '))}):</strong> ${esc(hubData.rideAppsNote)}</p>` : '') +
        (hubData.publicTransitNotes ? `<p style="font-size:14px;line-height:1.6;margin:0;"><strong>City Buses:</strong> ${esc(hubData.publicTransitNotes)}</p>` : '') +
        `</section>`;
      const hubsHtml = hubData.hubs?.length
        ? `<section style="margin:22px 0;"><h2 style="font-size:20px;color:#173042;margin:0 0 10px;">Main Transit Hubs</h2><ul style="margin:0;padding-left:20px;line-height:1.6;">` +
          hubData.hubs.map((h) => `<li><strong>${esc(h.name)}:</strong> ${esc(h.info || '')}</li>`).join('') +
          `</ul></section>`
        : '';
      const guidesHtml = hubData.generalGuides?.length
        ? `<section style="margin:22px 0;"><h2 style="font-size:20px;color:#173042;margin:0 0 10px;">How to Move Around Step by Step</h2><ol style="margin:0;padding-left:20px;line-height:1.6;">` +
          hubData.generalGuides.map((g) => `<li><strong>${esc(g.title)}:</strong> ${esc(g.description)}</li>`).join('') +
          `</ol></section>`
        : '';
      preContent =
        `<main dir="${dir}" style="max-width:960px;margin:32px auto;padding:0 20px 48px;font-family:system-ui,-apple-system,sans-serif;color:#29231F;">` +
        `<nav style="font-size:12px;color:#71685F;margin-bottom:16px;"><a href="/" style="color:#71685F;">Home</a> / <a href="/move-around" style="color:#71685F;">Move Around Morocco</a> / <span>${esc(hubData.cityName || '')}</span></nav>` +
        `<h1 style="font-size:32px;color:#173042;margin:0 0 12px;line-height:1.2;">${esc(page.h1)}</h1>` +
        `<p style="font-size:16px;line-height:1.6;color:#555;margin:0 0 18px;">${esc(page.description)}</p>` +
        cityRulesHtml +
        hubsHtml +
        guidesHtml +
        (hubData.hubRoutes?.length
          ? `<section style="margin:26px 0;"><h2 style="font-size:22px;color:#173042;margin:0 0 12px;">Airport &amp; Station Transfers (${hubData.hubRoutes.length})</h2>${renderLinkGrid(hubData.hubRoutes)}</section>`
          : '') +
        (hubData.popularRoutes?.length
          ? `<section style="margin:26px 0;"><h2 style="font-size:22px;color:#173042;margin:0 0 12px;">Popular ${esc(hubData.cityName || '')} Tourist Routes (${hubData.popularRoutes.length})</h2>${renderLinkGrid(hubData.popularRoutes)}</section>`
          : '') +
        (hubData.neighborhoodRoutes?.length
          ? `<details style="margin:26px 0;padding:14px 16px;border:1px solid #DFD2BC;border-radius:12px;background:#FFFDF9;"><summary style="font-size:16px;font-weight:700;color:#173042;cursor:pointer;">More Local Neighborhood Pairs (${hubData.neighborhoodRoutes.length})</summary><div style="margin-top:12px;">${renderLinkGrid(hubData.neighborhoodRoutes)}</div></details>`
          : '') +
        faqHtml +
        `<div style="margin-top:32px;padding-top:20px;border-top:1px solid #e9e1d4;font-size:13px;"><a href="/move-around" style="color:#C85A32;font-weight:bold;margin-right:16px;">← Move Around Morocco</a><a href="${esc(homeUrl)}" style="color:#71685F;">${esc(ui.home)}</a></div>` +
        `</main>`;
    } else {
      const liveLinks = hubData?.liveCities?.length
        ? `<ul style="margin:0 0 20px;padding-left:20px;line-height:1.7;">` +
          hubData.liveCities
            .map(
              (c) =>
                `<li><a href="${esc(c.path)}" style="color:#C85A32;font-weight:700;text-decoration:underline;">Move Around ${esc(c.cityName)} (${c.routeCount} route guides)</a></li>`
            )
            .join('') +
          `</ul>`
        : `<p style="font-size:14px;margin:0 0 18px;">Live city guides: <a href="/move-around/marrakech" style="color:#C85A32;font-weight:600;text-decoration:underline;">Move Around Marrakech (325 routes)</a> · <a href="/move-around/agadir" style="color:#C85A32;font-weight:600;text-decoration:underline;">Move Around Agadir (153 routes)</a></p>`;
      const upcomingHtml = hubData?.upcomingCities?.length
        ? `<section style="margin:20px 0;"><h2 style="font-size:20px;color:#173042;margin:0 0 10px;">Expanding Next Across Morocco</h2><ul style="margin:0;padding-left:20px;line-height:1.6;">` +
          hubData.upcomingCities.map((u) => `<li><strong>${esc(u.cityName)}:</strong> ${esc(u.transitHighlight)}</li>`).join('') +
          `</ul></section>`
        : '';
      const intercityHtml = hubData?.intercityRoutes?.length
        ? `<section style="margin:28px 0;"><h2 style="font-size:22px;color:#173042;margin:0 0 10px;">Between Cities: ONCF Trains, Al Boraq, CTM &amp; Supratours (${hubData.intercityRoutes.length} Corridors)</h2>` +
          `<p style="font-size:14px;color:#5E5448;margin:0 0 12px;">Estimated typical fares in Moroccan Dirhams (MAD). Always verify live departure times on <a href="https://www.oncf-voyages.ma/" style="color:#1F4B34;">oncf-voyages.ma</a>, <a href="https://ctm.ma/" style="color:#C85A32;">ctm.ma</a>, or <a href="https://www.supratours.ma/" style="color:#173042;">supratours.ma</a>.</p>` +
          `<div style="overflow-x:auto;border:1px solid #DFD2BC;border-radius:12px;background:#FFFDF9;"><table style="width:100%;border-collapse:collapse;font-size:13px;text-align:left;">` +
          `<thead><tr style="background:#FAF3EA;border-bottom:1px solid #DFD2BC;"><th style="padding:10px 12px;">Corridor</th><th style="padding:10px 12px;">Mode</th><th style="padding:10px 12px;">Stations</th><th style="padding:10px 12px;">Duration</th><th style="padding:10px 12px;">Estimated Fare</th></tr></thead><tbody>` +
          hubData.intercityRoutes
            .map(
              (r) =>
                `<tr style="border-bottom:1px solid #EFE7D9;"><td style="padding:10px 12px;font-weight:600;color:#173042;">${esc(r.from)} ↔ ${esc(r.to)}</td><td style="padding:10px 12px;">${esc(r.modeLabel)}</td><td style="padding:10px 12px;color:#5E5448;">${esc(r.stations)}</td><td style="padding:10px 12px;white-space:nowrap;">${esc(r.duration)}</td><td style="padding:10px 12px;font-weight:700;color:#C85A32;white-space:nowrap;">${esc(r.priceMad)}</td></tr>`
            )
            .join('') +
          `</tbody></table></div></section>`
        : '';
      const taxiRulesHtml = hubData?.petitVsGrandTaxi
        ? `<section style="margin:24px 0;"><h2 style="font-size:20px;color:#173042;margin:0 0 10px;">Petit Taxi vs Grand Taxi Rules</h2>` +
          `<h3 style="font-size:15px;color:#C85A32;margin:8px 0 6px;">Petit Taxi (Inside City Limits)</h3><ul style="margin:0 0 12px;padding-left:20px;line-height:1.6;">` +
          hubData.petitVsGrandTaxi.petit.map((l) => `<li>${esc(l)}</li>`).join('') +
          `</ul><h3 style="font-size:15px;color:#8E5B37;margin:8px 0 6px;">Grand Taxi (Between Towns &amp; Airports)</h3><ul style="margin:0;padding-left:20px;line-height:1.6;">` +
          hubData.petitVsGrandTaxi.grand.map((l) => `<li>${esc(l)}</li>`).join('') +
          `</ul></section>`
        : '';
      const intercityGuidesHtml =
        `<section style="margin:24px 0;padding-top:16px;border-top:1px solid #DFD2BC;font-size:14px;line-height:1.7;">` +
        `<h2 style="font-size:18px;color:#173042;margin:0 0 8px;">Related Transport Guides</h2>` +
        `<ul style="margin:0;padding-left:20px;">` +
        `<li><a href="/blog/oncf-train-ctm-bus-taxi-guide-morocco" style="color:#C85A32;font-weight:600;text-decoration:underline;">ONCF Trains, CTM Buses &amp; Taxis in Morocco: How to Get Around</a></li>` +
        `<li><a href="/blog/merzouga-vs-zagora-marrakech-day-trips" style="color:#C85A32;font-weight:600;text-decoration:underline;">Merzouga vs Zagora Desert Tours &amp; Best Day Trips from Marrakech</a></li>` +
        `</ul></section>`;
      preContent =
        `<main dir="${dir}" style="max-width:960px;margin:32px auto;padding:0 20px 48px;font-family:system-ui,-apple-system,sans-serif;color:#29231F;">` +
        `<h1 style="font-size:32px;color:#173042;margin:0 0 12px;line-height:1.2;">${esc(page.h1)}</h1>` +
        `<p style="font-size:16px;line-height:1.6;color:#555;margin:0 0 20px;">${esc(page.description)}</p>` +
        `<h2 style="font-size:20px;color:#173042;margin:0 0 10px;">Live City Transport Planners</h2>` +
        liveLinks +
        intercityHtml +
        taxiRulesHtml +
        upcomingHtml +
        intercityGuidesHtml +
        faqHtml +
        `<div style="margin-top:32px;padding-top:20px;border-top:1px solid #e9e1d4;font-size:13px;"><a href="${esc(homeUrl)}" style="color:#71685F;">${esc(ui.home)}</a></div>` +
        `</main>`;
    }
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
    page.basePath === '/'
      ? `<div id="root" style="min-height: 100%;">` +
        `<div class="mm-prerender-seo">${preContent}</div>` +
        `</div>`
      : `<div id="root" style="min-height: 100%;">` +
        `<div class="mm-prerender-seo mm-pi" dir="${dir}">` +
        renderInnerPrerenderHeader(lang, dir, safeHref) +
        `<div class="mm-pi-body">${preContent}</div>` +
        `</div>` +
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

// Lightweight noindex fallback for the header "Near Me" link so bots never get the homepage shell
try {
  const nearMeHtml = stripped
    .replace(/<html\s+lang="[^"]*"/i, '<html lang="en" dir="ltr"')
    .replace(
      '</head>',
      `    <title>Nearby Restaurants in Marrakech | Moroccan Mate</title>\n` +
        `    <meta name="robots" content="noindex, follow" />\n` +
        `    <meta name="description" content="Explore nearby restaurants, cafés, and local food picks in Marrakech with interactive distance filters." />\n` +
        `  </head>`
    )
    .replace(
      /<!--app-root-start-->[\s\S]*?<!--app-root-end-->/i,
      `<div id="root" style="min-height:100%;"><main style="max-width:760px;margin:32px auto;padding:0 20px;font-family:system-ui,sans-serif;color:#29231F;">` +
        `<h1 style="font-size:28px;color:#173042;">Explore Marrakech Restaurants Near You</h1>` +
        `<p style="font-size:15px;line-height:1.6;">Allow location access when the interactive finder loads, or browse our curated Marrakech food guides below:</p>` +
        `<ul><li><a href="/finder/marrakech/food">All Marrakech Restaurants</a></li>` +
        `<li><a href="/finder/marrakech/sleep">Marrakech Riads &amp; Stays</a></li>` +
        `<li><a href="/finder/marrakech/things-to-do">Things to Do in Marrakech</a></li>` +
        `<li><a href="/blog/best-cheap-restaurants-in-marrakech">Best Cheap Restaurants in Marrakech</a></li></ul>` +
        renderTrustFooter('en') +
        `</main></div>`
    );
  const nearMeDir = join(dist, 'eat', 'marrakech', 'near-me');
  mkdirSync(nearMeDir, { recursive: true });
  writeFileSync(join(nearMeDir, 'index.html'), nearMeHtml);
  writeFileSync(join(dist, 'eat', 'marrakech', 'near-me.html'), nearMeHtml);
} catch (e) {
  console.warn('[prerender] warning writing near-me fallback:', e);
}

try {
  copyFileSync(resolve(process.cwd(), 'public', 'robots.txt'), resolve(dist, 'robots.txt'));
  copyFileSync(resolve(process.cwd(), 'public', 'sitemap.xml'), resolve(dist, 'sitemap.xml'));
  copyFileSync(resolve(process.cwd(), 'public', 'llms.txt'), resolve(dist, 'llms.txt'));
  copyFileSync(resolve(process.cwd(), 'public', 'sitemap.xsl'), resolve(dist, 'sitemap.xsl'));
} catch (e) {
  console.warn('[prerender] warning syncing robots/sitemap/llms:', e);
}
