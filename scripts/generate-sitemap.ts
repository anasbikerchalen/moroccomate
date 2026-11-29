/**
 * =========================================================================
 * SITEMAP GENERATOR — writes public/sitemap.xml from the REAL listing data
 * =========================================================================
 * Runs automatically on every build (`npm run build`), so the sitemap can
 * never go stale: every place, every things-to-do experience and every
 * city/category browse page is included, for every city with real data.
 *
 * Manual run:  npm run sitemap
 */
import { writeFileSync } from 'fs';
import { resolve } from 'path';
import { collectAllPages, BASE_URL, type IndexablePage } from './page-data';
import { SUPPORTED_LANGS, localizePath } from '../src/utils/localeRouting';

const today = new Date().toISOString().slice(0, 10);
const rawPages = collectAllPages();

// Deduplicate strictly by full path while preserving section priority
const dedupedByPath = new Map<string, IndexablePage>();
for (const p of rawPages) {
  if (!dedupedByPath.has(p.path)) {
    dedupedByPath.set(p.path, p);
  }
}
const pages = Array.from(dedupedByPath.values());

const escapeXml = (s: string) =>
  s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

const LANG_ORDER: Record<string, number> = { en: 0, fr: 1, es: 2, de: 3, ar: 4 };

function getSectionRank(p: IndexablePage): number {
  if (p.basePath === '/blog' || p.basePath.startsWith('/blog/')) return 1;
  if (p.basePath.startsWith('/finder/')) return 2;
  if (p.basePath.startsWith('/place/')) return 3;
  if (p.basePath.startsWith('/things/')) return 4;
  return 0; // Core & Trust pages (/, /about, /contact, /privacy, /terms, /sitemap)
}

function getSectionLabel(p: IndexablePage): string {
  const rank = getSectionRank(p);
  if (rank === 0) return 'Core & Trust Pages';
  if (rank === 1) return 'Travel Journal (Blog)';
  if (rank === 2) {
    const city = p.basePath.split('/')[2] || 'morocco';
    return `Browse & Search Intents — ${city}`;
  }
  if (rank === 3) {
    const parts = p.basePath.split('/');
    const city = parts[2] || 'morocco';
    const cat = parts[3] || 'place';
    return `Places & Menus — ${city} (${cat})`;
  }
  const city = p.basePath.split('/')[2] || 'morocco';
  return `Things To Do — ${city}`;
}

function getCleanBaseSlug(p: IndexablePage): string {
  return p.basePath.replace(/\/menu$/, '');
}

const sortedPages = [...pages].sort((a, b) => {
  const sr = getSectionRank(a) - getSectionRank(b);
  if (sr !== 0) return sr;

  if (getSectionRank(a) === 3) {
    const pa = a.basePath.split('/');
    const pb = b.basePath.split('/');
    const cityCmp = (pa[2] || '').localeCompare(pb[2] || '');
    if (cityCmp !== 0) return cityCmp;
    const catOrder: Record<string, number> = { food: 0, sleep: 1, shopping: 2 };
    const catCmp = (catOrder[pa[3] || ''] ?? 9) - (catOrder[pb[3] || ''] ?? 9);
    if (catCmp !== 0) return catCmp;
    const slugCmp = getCleanBaseSlug(a).localeCompare(getCleanBaseSlug(b));
    if (slugCmp !== 0) return slugCmp;
    const langCmp = (LANG_ORDER[a.lang] ?? 9) - (LANG_ORDER[b.lang] ?? 9);
    if (langCmp !== 0) return langCmp;
    // Place page right before its /menu page
    return a.basePath.length - b.basePath.length;
  }

  const baseCmp = a.basePath.localeCompare(b.basePath);
  if (baseCmp !== 0) return baseCmp;
  return (LANG_ORDER[a.lang] ?? 9) - (LANG_ORDER[b.lang] ?? 9);
});

function renderUrlEntry(p: IndexablePage): string {
  const loc = `${BASE_URL}${p.path}`;
  const alternates = p.hasLocalizedRoutes
    ? '\n' +
      SUPPORTED_LANGS.map((l) => {
        const href = `${BASE_URL}${localizePath(p.basePath, l)}`;
        return `    <xhtml:link rel="alternate" hreflang="${l}" href="${escapeXml(href)}" />`;
      }).join('\n') +
      `\n    <xhtml:link rel="alternate" hreflang="x-default" href="${escapeXml(`${BASE_URL}${localizePath(p.basePath, 'en')}`)}" />`
    : '';
  const imageTags =
    p.images && p.images.length > 0
      ? '\n' +
        p.images
          .map(
            (img) =>
              `    <image:image>\n      <image:loc>${escapeXml(img.loc)}</image:loc>` +
              (img.title ? `\n      <image:title>${escapeXml(img.title)}</image:title>` : '') +
              (img.caption ? `\n      <image:caption>${escapeXml(img.caption)}</image:caption>` : '') +
              `\n    </image:image>`
          )
          .join('\n')
      : '';
  return `  <url>\n    <loc>${escapeXml(loc)}</loc>${alternates}${imageTags}\n    <lastmod>${today}</lastmod>\n    <priority>${p.priority.toFixed(1)}</priority>\n  </url>`;
}

const chunks: string[] = [];
let lastSection = '';
for (const p of sortedPages) {
  const sec = getSectionLabel(p);
  if (sec !== lastSection) {
    chunks.push(`  <!-- ${sec.replace(/--/g, '-')} -->`);
    lastSection = sec;
  }
  chunks.push(renderUrlEntry(p));
}

const xml =
  `<?xml version="1.0" encoding="UTF-8"?>\n` +
  `<?xml-stylesheet type="text/xsl" href="/sitemap.xsl"?>\n` +
  `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n` +
  `${chunks.join('\n')}\n` +
  `</urlset>\n`;

const target = resolve(process.cwd(), 'public', 'sitemap.xml');
writeFileSync(target, xml);
try {
  const distTarget = resolve(process.cwd(), 'dist', 'sitemap.xml');
  writeFileSync(distTarget, xml);
} catch {
  // dist may not exist prior to vite build
}

const places = sortedPages.filter((p) => p.basePath.startsWith('/place/')).length;
const things = sortedPages.filter((p) => p.basePath.startsWith('/things/')).length;
const browse = sortedPages.filter((p) => p.basePath.startsWith('/finder/')).length;
const blog = sortedPages.filter((p) => p.basePath === '/blog' || p.basePath.startsWith('/blog/')).length;
const homeAndTrust = sortedPages.length - places - things - browse - blog;
console.log(
  `[sitemap] ${sortedPages.length} URLs -> ${target}\n` +
    `[sitemap]   home+finder+trust: ${homeAndTrust} | blog: ${blog} | browse+intents: ${browse} | places: ${places} | things: ${things}`
);
