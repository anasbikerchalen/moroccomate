import React, { useMemo } from 'react';
import { useParams } from 'react-router-dom';
import { SEO } from '../components/ui/SEO';
import { ToolPageShell } from '../components/tools/ToolPageShell';
import { DirhamConverterTool } from '../components/tools/DirhamConverterTool';
import { TippingCalculatorTool } from '../components/tools/TippingCalculatorTool';
import { HaggleCalculatorTool } from '../components/tools/HaggleCalculatorTool';
import { getToolBySlug } from '../data/tools/toolsCatalog';
import { BASE_URL, buildToolPageSeo } from '../data/seo/seoEngine';
import { useLangPath } from '../utils/localeRouting';
import NotFoundPage from './NotFoundPage';

export default function ToolDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const { lang } = useLangPath();

  const tool = useMemo(() => getToolBySlug(slug), [slug]);
  const seo = useMemo(() => (tool ? buildToolPageSeo(tool.slug, lang) : null), [tool, lang]);

  if (!tool || !seo) {
    return <NotFoundPage />;
  }

  const loc = tool.meta[lang];

  const renderToolWidget = () => {
    switch (tool.slug) {
      case 'dirham-converter':
        return <DirhamConverterTool />;
      case 'tipping-calculator':
        return <TippingCalculatorTool />;
      case 'haggle-calculator':
        return <HaggleCalculatorTool />;
    }
  };

  return (
    <ToolPageShell
      title={loc.title}
      summary={loc.summary}
      faqs={loc.faqs}
      relatedLinks={tool.relatedLinks}
    >
      <SEO
        title={seo.title}
        description={seo.description}
        canonical={`${BASE_URL}${seo.canonical}`}
        breadcrumbs={seo.breadcrumbs}
        schemaType="WebApplication"
        schemaData={seo.jsonLd || undefined}
        faq={seo.faq}
      />
      {renderToolWidget()}
    </ToolPageShell>
  );
}
