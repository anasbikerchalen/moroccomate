/**
 * =========================================================================
 * SITEMAP & LLMS.TXT GENERATOR — writes public/sitemap.xml & public/llms.txt
 * =========================================================================
 * Runs automatically on every build (`npm run build`), so the sitemap and
 * llms.txt can never go stale: every place, things-to-do experience, city
 * browse page, search intent hub, and editorial guide is included from real data.
 *
 * Manual run:  npm run sitemap
 */
import { writeFileSync } from 'fs';
import { resolve } from 'path';
import { collectAllPages, BASE_URL, type IndexablePage } from './page-data';
import { SUPPORTED_LANGS, localizePath } from '../src/utils/localeRouting';

const rawPages = collectAllPages();

// Deduplicate strictly by full path while excluding explicitly noindex pages
const dedupedByPath = new Map<string, IndexablePage>();
for (const p of rawPages) {
  if (p.noIndex) continue;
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
  return 0; // Core & Trust pages (/, /move-around, /about, /contact, /privacy, /terms, /sitemap)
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
  const altLangs = p.availableLangs && p.availableLangs.length > 0 ? p.availableLangs : p.hasLocalizedRoutes ? SUPPORTED_LANGS : [];
  const alternates = altLangs.length > 1
    ? '\n' +
      altLangs.map((l) => {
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
  const rawLastMod = p.lastUpdated || p.meta?.blogArticle?.publishedAt || '';
  const lastmod = /^\d{4}-\d{2}-\d{2}$/.test(rawLastMod)
    ? rawLastMod
    : /^\d{4}-\d{2}$/.test(rawLastMod)
      ? `${rawLastMod}-01`
      : '';
  const lastmodTag = lastmod ? `\n    <lastmod>${lastmod}</lastmod>` : '';
  return `  <url>\n    <loc>${escapeXml(loc)}</loc>${alternates}${imageTags}${lastmodTag}\n    <priority>${p.priority.toFixed(1)}</priority>\n  </url>`;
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

// Generate GEO-ready /public/llms.txt following llmstxt.org specification
function buildLlmsTxt(): string {
  const enBrowsePages = sortedPages.filter(
    (p) => p.lang === 'en' && /^\/finder\/[^/]+\/(food|sleep|things-to-do|shopping)$/.test(p.basePath)
  );
  const CITY_GROUP_ALIASES: Record<string, { groupKey: string; displayName: string }> = {
    tangier: { groupKey: 'tangier', displayName: 'Tangier' },
    tanger: { groupKey: 'tangier', displayName: 'Tangier' },
    taroudant: { groupKey: 'taroudant', displayName: 'Taroudant & Tafraoute' },
    taroudant_tafraoute: { groupKey: 'taroudant', displayName: 'Taroudant & Tafraoute' },
    tetouan: { groupKey: 'tetouan', displayName: 'Tétouan' },
    tetouan_martil: { groupKey: 'tetouan', displayName: 'Tétouan' },
  };
  const cityLinksMap = new Map<string, { cityName: string; links: Map<string, string> }>();
  for (const p of enBrowsePages) {
    const parts = p.basePath.split('/');
    const citySlug = parts[2].toLowerCase();
    const seg = parts[3];
    const alias = CITY_GROUP_ALIASES[citySlug];
    const rawCityName = p.meta?.city || citySlug;
    const cityName = alias ? alias.displayName : rawCityName;
    const groupKey = alias ? alias.groupKey : cityName.toLowerCase();
    if (!cityLinksMap.has(groupKey)) {
      cityLinksMap.set(groupKey, { cityName, links: new Map() });
    }
    if (!cityLinksMap.get(groupKey)!.links.has(seg)) {
      cityLinksMap.get(groupKey)!.links.set(seg, `${BASE_URL}${p.path}`);
    }
  }

  const enArticles = sortedPages.filter(
    (p) => p.lang === 'en' && p.basePath.startsWith('/blog/')
  );
  const totalEnPlaces = sortedPages.filter(
    (p) => p.lang === 'en' && p.basePath.startsWith('/place/') && !p.basePath.endsWith('/menu')
  ).length;
  const totalEnMenus = sortedPages.filter(
    (p) => p.lang === 'en' && p.basePath.startsWith('/place/') && p.basePath.endsWith('/menu')
  ).length;
  const totalThings = sortedPages.filter(
    (p) => p.lang === 'en' && p.basePath.startsWith('/things/')
  ).length;

  const cityLines = Array.from(cityLinksMap.entries())
    .sort((a, b) => a[1].cityName.localeCompare(b[1].cityName))
    .map(([, info]) => {
      const ordered = (['food', 'sleep', 'things-to-do', 'shopping'] as const)
        .filter((s) => info.links.has(s))
        .map((s) => {
          const label =
            s === 'food'
              ? 'Restaurants'
              : s === 'sleep'
                ? 'Stays'
                : s === 'things-to-do'
                  ? 'Things To Do'
                  : 'Shopping';
          return `[${label}](${info.links.get(s)})`;
        });
      return `- **${info.cityName}**: ${ordered.join(' · ')}`;
    });

  const articleLines = enArticles.map(
    (a) => `- [${a.h1}](${BASE_URL}${a.path}): ${a.meta?.fullDescription || a.description}`
  );

  return [
    '# Moroccan Mate',
    '',
    `> Curated, neighborhood-verified Morocco travel directory and local decision guide covering ${cityLinksMap.size} Moroccan destinations, ${totalEnPlaces} vetted places to eat, stays, and local shops, ${totalEnMenus} full MAD menus, ${totalThings} activities, and ${enArticles.length} editorial travel dispatches.`,
    '',
    '## Key Facts & Verification Model',
    '- **Coverage**: Morocco (Marrakech, Fès, Tangier, Casablanca, Agadir, Essaouira, Chefchaouen, Rabat, Taghazout, Merzouga, Dakhla, Ouarzazate, and more)',
    '- **Pricing Currency**: Moroccan Dirham (MAD) across menus, stays, taxis, and activity tickets',
    '- **Place Data**: Verified neighborhood coordinates, realistic traveler pros/cons ("Keep in Mind" checks), halal/alcohol status, opening hours, and full restaurant menus',
    '- **Languages**: English (`/`), French (`/fr`), Spanish (`/es`), German (`/de`), Arabic (`/ar`)',
    '',
    '## Core Sections',
    `- [Moroccan Mate Home](${BASE_URL}/): Interactive city and category picker (Eat, Stay, Things To Do, Shopping)`,
    `- [Compare Morocco Stays](${BASE_URL}/compare-stays): Side-by-side comparison tool for up to 3 Morocco hotels, riads, resorts, and guesthouses with real MAD prices, ratings, and local policies`,
    `- [Dish Finder — Morocco MAD Prices](${BASE_URL}/dishes): Compare real Moroccan dish prices in MAD by neighborhood, budget, and full menu links`,
    `- [Tagine in Agadir Price Guide](${BASE_URL}/dishes/agadir/tagine): Compare 41 tagine restaurants and souk stalls in Agadir from 38 MAD with menu links`,
    `- [Tagine & Tanjia in Marrakech Price Guide](${BASE_URL}/dishes/marrakech/tagine): Compare 46 tagine and tanjia spots across Marrakech from 30 MAD with Google Maps and menu links`,
    `- [Move Around Morocco](${BASE_URL}/move-around): Interactive Morocco transport planner comparing petit taxi meters, ride apps, buses, and car-free medina gates`,
    `- [Move Around Marrakech](${BASE_URL}/move-around/marrakech): Marrakech transport planner featuring 85 indexed airport, train station, and core tourist route guides (plus 240 interactive local pairs), petit taxi tariffs, ride apps, and Hafila buses`,
    `- [Move Around Agadir](${BASE_URL}/move-around/agadir): Agadir transport planner featuring 48 indexed AGA Airport, Bus Station, and core tourist route guides (plus 105 interactive local pairs), orange petit taxis, Amalway BHNS Busway, ALSA buses, and AE Aerobus`,
    `- [Moroccan Mate Travel Journal](${BASE_URL}/blog): Long-form city food, stay, shopping, and neighborhood guides`,
    `- [HTML Site Directory](${BASE_URL}/sitemap): Full human-browsable index of cities, guides, and listings`,
    `- [About & Editorial Methodology](${BASE_URL}/about): How places are vetted, updated, and verified`,
    `- [XML Sitemap](${BASE_URL}/sitemap.xml): Complete machine-readable URL, hreflang, and image sitemap (${sortedPages.length} URLs)`,
    '',
    '## Destinations & Category Hubs',
    ...cityLines,
    '',
    '## Editorial Travel Guides',
    ...articleLines,
    '',
  ].join('\n');
}

const llmsContent = buildLlmsTxt();
const llmsTarget = resolve(process.cwd(), 'public', 'llms.txt');
writeFileSync(llmsTarget, llmsContent);
try {
  writeFileSync(resolve(process.cwd(), 'dist', 'llms.txt'), llmsContent);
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
    `[sitemap]   home+finder+trust: ${homeAndTrust} | blog: ${blog} | browse+intents: ${browse} | places: ${places} | things: ${things}\n` +
    `[llms] wrote ${llmsTarget}`
);
