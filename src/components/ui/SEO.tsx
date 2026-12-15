import React, { useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import {
  SUPPORTED_LANGS,
  LANG_META,
  extractLangFromPath,
  localizePath,
} from '../../utils/localeRouting';
import {
  BASE_URL,
  DEFAULT_OG_IMAGE_PATH,
  SITE_NAME,
  composeTitle,
  smartDescription,
  resolveGeoMeta,
} from '../../data/seo/seoEngine';

interface BreadcrumbItem {
  name: string;
  item: string;
}

interface SEOProps {
  title?: string;
  description?: string;
  canonical?: string;
  type?: string;
  image?: string;
  breadcrumbs?: BreadcrumbItem[];
  schemaType?: string;
  schemaData?: Record<string, any>;
  faq?: { question: string; answer: string }[];
  disableHreflang?: boolean;
  noIndex?: boolean;
  cityKey?: string;
  cityName?: string;
  publishedTime?: string;
  section?: string;
}

export const SEO: React.FC<SEOProps> = ({
  title,
  description,
  canonical,
  type = 'website',
  image = DEFAULT_OG_IMAGE_PATH,
  breadcrumbs,
  schemaType,
  schemaData,
  faq,
  disableHreflang = false,
  noIndex = false,
  cityKey,
  cityName,
  publishedTime,
  section,
}) => {
  const siteName = SITE_NAME;
  const fullTitle = title
    ? composeTitle(title, siteName, 60)
    : `${siteName} | Morocco Food, Stays & Things to Do`;
  const defaultDescription =
    'Pick your city in Morocco, take a quick quiz, and get curated local picks for restaurants, riads, activities, and authentic shopping.';
  const metaDescription = smartDescription(description || defaultDescription, 155);

  const rawPathname = typeof window !== 'undefined' ? window.location.pathname : '/';
  const { lang, basePath } = extractLangFromPath(rawPathname);
  const effectiveLang = disableHreflang ? 'en' : lang;
  const langMeta = LANG_META[effectiveLang];

  // Resolve basePath (unprefixed path) from canonical prop if provided
  const resolvedBasePath = canonical
    ? canonical.startsWith('http')
      ? extractLangFromPath(new URL(canonical).pathname).basePath
      : extractLangFromPath(canonical).basePath
    : basePath;

  const localizedPath = localizePath(resolvedBasePath, effectiveLang);
  const canonicalUrl =
    canonical && canonical.startsWith('http')
      ? canonical
      : `${BASE_URL}${localizedPath}`;

  const fullImageUrl = image.startsWith('http')
    ? image
    : `${BASE_URL}${image.startsWith('/') ? '' : '/'}${image}`;

  useEffect(() => {
    if (typeof document === 'undefined') return;
    document.title = fullTitle;

    // Clean up static index.html fallback tags and prerendered head tags once Helmet mounts
    // so there are never duplicate canonicals, descriptions, hreflang links, or JSON-LD scripts.
    // Note: Helmet manages its own tags via [data-rh="true"]; we strictly avoid deleting [data-rh="true"].
    const staleHeadNodes = document.head.querySelectorAll(
      '[data-mm-static="true"], [data-mm-prerender="true"]'
    );
    staleHeadNodes.forEach((node) => {
      node.remove();
    });

    const rafId = window.requestAnimationFrame(() => {
      if (document.title !== fullTitle) {
        document.title = fullTitle;
      }
    });
    return () => window.cancelAnimationFrame(rafId);
  }, [fullTitle, metaDescription, canonicalUrl, fullImageUrl]);

  const resolvedSchemaType = schemaType || 'WebSite';
  const organizationRef = {
    '@type': 'Organization',
    '@id': `${BASE_URL}/#organization`,
    name: siteName,
    url: BASE_URL,
    logo: {
      '@type': 'ImageObject',
      url: `${BASE_URL}/logo192.png`,
      width: 192,
      height: 192,
    },
    areaServed: {
      '@type': 'Country',
      name: 'Morocco',
    },
  };

  const baseJsonLd: Record<string, any> = {
    '@context': 'https://schema.org',
    '@type': resolvedSchemaType,
    name: schemaData?.name || (schemaType ? fullTitle : siteName),
    ...(schemaType ? {} : { alternateName: ['MoroccanMate'], publisher: organizationRef }),
    description: metaDescription,
    url: canonicalUrl,
    ...(schemaData || {
      inLanguage: effectiveLang,
    }),
  };

  const breadcrumbJsonLd = breadcrumbs
    ? {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: breadcrumbs.map((b, i) => {
          const itemPath = b.item.startsWith('http')
            ? b.item
            : `${BASE_URL}${localizePath(b.item, effectiveLang)}`;
          return {
            '@type': 'ListItem',
            position: i + 1,
            name: b.name,
            item: itemPath,
          };
        }),
      }
    : null;

  const schemaCoords =
    schemaData?.geo &&
    Number.isFinite(Number(schemaData.geo.latitude)) &&
    Number.isFinite(Number(schemaData.geo.longitude))
      ? { lat: Number(schemaData.geo.latitude), lng: Number(schemaData.geo.longitude) }
      : undefined;

  const geoMeta = resolveGeoMeta({
    coords: schemaCoords,
    cityKey,
    cityName:
      cityName ||
      schemaData?.address?.addressLocality ||
      schemaData?.about?.name,
    path: resolvedBasePath,
  });

  const articlePublishedTime = publishedTime || schemaData?.datePublished;

  return (
    <Helmet htmlAttributes={{ lang: effectiveLang, dir: langMeta.dir }}>
      {/* Basic Meta Tags */}
      <title>{fullTitle}</title>
      <meta name="description" content={metaDescription} />
      {noIndex && <meta name="robots" content="noindex, follow" />}
      <link rel="canonical" href={canonicalUrl} />

      {/* Multilingual Alternate Links (hreflang) */}
      {!disableHreflang &&
        !noIndex &&
        SUPPORTED_LANGS.map((code) => (
          <link
            key={code}
            rel="alternate"
            hrefLang={code}
            href={`${BASE_URL}${localizePath(resolvedBasePath, code)}`}
          />
        ))}
      {!disableHreflang && !noIndex && (
        <link
          rel="alternate"
          hrefLang="x-default"
          href={`${BASE_URL}${localizePath(resolvedBasePath, 'en')}`}
        />
      )}

      {/* Geographic Metadata Tags */}
      <meta name="geo.region" content={geoMeta.region} />
      <meta name="geo.placename" content={geoMeta.placename} />
      <meta name="geo.position" content={`${geoMeta.lat};${geoMeta.lng}`} />
      <meta name="ICBM" content={`${geoMeta.lat}, ${geoMeta.lng}`} />

      {/* JSON-LD Structured Data */}
      <script type="application/ld+json">{JSON.stringify(baseJsonLd)}</script>

      {breadcrumbJsonLd && (
        <script type="application/ld+json">{JSON.stringify(breadcrumbJsonLd)}</script>
      )}

      {faq && faq.length > 0 && (
        <script type="application/ld+json">
          {JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: faq.map((item) => ({
              '@type': 'Question',
              name: item.question,
              acceptedAnswer: {
                '@type': 'Answer',
                text: item.answer,
              },
            })),
          })}
        </script>
      )}

      {/* Open Graph / Facebook */}
      <meta property="og:type" content={type} />
      <meta property="og:site_name" content={siteName} />
      <meta property="og:locale" content={langMeta.ogLocale} />
      {!disableHreflang &&
        SUPPORTED_LANGS.filter((c) => c !== effectiveLang).map((code) => (
          <meta
            key={`og-alt-${code}`}
            property="og:locale:alternate"
            content={LANG_META[code].ogLocale}
          />
        ))}
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={metaDescription} />
      <meta property="og:image" content={fullImageUrl} />
      <meta property="og:url" content={canonicalUrl} />
      {type === 'article' && articlePublishedTime && (
        <meta property="article:published_time" content={String(articlePublishedTime)} />
      )}
      {type === 'article' && section && (
        <meta property="article:section" content={section} />
      )}

      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={metaDescription} />
      <meta name="twitter:image" content={fullImageUrl} />
    </Helmet>
  );
};
