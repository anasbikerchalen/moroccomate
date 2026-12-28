import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from '@phosphor-icons/react';
import { SEO } from '../components/ui/SEO';
import { LocalizedLink } from '../components/ui/LocalizedLink';
import { ToolPageShell } from '../components/tools/ToolPageShell';
import { TOOL_DEFINITIONS, TOOLS_HUB_META } from '../data/tools/toolsCatalog';
import { TOOLS_UI_I18N } from '../data/tools/toolsUiI18n';
import { BASE_URL, buildToolsHubSeo } from '../data/seo/seoEngine';
import { useLangPath } from '../utils/localeRouting';

export default function ToolsHubPage() {
  const { lang } = useLangPath();
  const ui = TOOLS_UI_I18N[lang];
  const hub = TOOLS_HUB_META[lang];
  const seo = useMemo(() => buildToolsHubSeo(lang), [lang]);

  return (
    <ToolPageShell title={hub.title} summary={hub.summary} isHub faqs={hub.faqs}>
      <SEO
        title={seo.title}
        description={seo.description}
        canonical={`${BASE_URL}${seo.canonical}`}
        breadcrumbs={seo.breadcrumbs}
        schemaType="CollectionPage"
        schemaData={seo.jsonLd || undefined}
        faq={seo.faq}
      />

      <section aria-label={hub.title} className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {TOOL_DEFINITIONS.map((tool) => {
            const loc = tool.meta[lang];
            return (
              <LocalizedLink
                key={tool.slug}
                to={tool.path}
                className="group flex flex-col justify-between rounded-2xl border border-[#DFD2BC] bg-[#FFFDF9] p-5 hover:border-[#C85A32] transition-colors shadow-[0_4px_16px_rgba(80,55,35,0.04)]"
              >
                <div className="space-y-1.5">
                  <span className="block text-[11px] font-bold uppercase tracking-[0.12em] text-[#8E5B37]">
                    {loc.kicker}
                  </span>
                  <h2 className="font-display text-xl font-semibold leading-snug text-[#173042] group-hover:text-[#C85A32] transition-colors">
                    {loc.shortLabel}
                  </h2>
                  <p className="text-sm leading-snug text-[#5E5448]">{loc.summary}</p>
                </div>
                <div className="mt-5 inline-flex items-center gap-1.5 text-xs font-bold text-[#C85A32]">
                  <span>{ui.openTool}</span>
                  <ArrowRight
                    weight="bold"
                    className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 rtl:rotate-180"
                  />
                </div>
              </LocalizedLink>
            );
          })}
        </div>

        <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#6A5E52]">
          <span>{ui.hubCrossLinksPrefix}</span>
          <Link to="/move-around" className="font-semibold text-[#173042] hover:text-[#C85A32] underline underline-offset-4">
            {ui.hubMoveAroundLink}
          </Link>
          <span aria-hidden="true">·</span>
          <LocalizedLink
            to="/blog?desk=guides"
            className="font-semibold text-[#173042] hover:text-[#C85A32] underline underline-offset-4"
          >
            {ui.hubGuidesLink}
          </LocalizedLink>
        </p>
      </section>
    </ToolPageShell>
  );
}
