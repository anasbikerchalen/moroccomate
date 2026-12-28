import React from 'react';
import { ArrowRight, Bank, Coins, Handshake, Wrench } from '@phosphor-icons/react';
import { LocalizedLink } from '../ui/LocalizedLink';
import { TOOL_DEFINITIONS, TOOLS_HUB_META } from '../../data/tools/toolsCatalog';
import { TOOLS_UI_I18N } from '../../data/tools/toolsUiI18n';
import { useLangPath } from '../../utils/localeRouting';
import type { ToolSlug } from '../../data/tools/toolsData';

const STRIP_ICONS: Record<ToolSlug, React.ReactNode> = {
  'dirham-converter': <Bank weight="duotone" className="h-5 w-5 text-[#C85A32]" />,
  'tipping-calculator': <Coins weight="duotone" className="h-5 w-5 text-[#173042]" />,
  'haggle-calculator': <Handshake weight="duotone" className="h-5 w-5 text-[#C85A32]" />,
};

export const HomeToolsStrip: React.FC = () => {
  const { lang } = useLangPath();
  const hub = TOOLS_HUB_META[lang];
  const ui = TOOLS_UI_I18N[lang];

  return (
    <section
      aria-labelledby="home-tools-heading"
      className="pt-8 pb-8 border-t border-[#DFD2BC]"
    >
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-5">
        <div>
          <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.16em] text-[#C85A32]">
            <Wrench weight="duotone" className="w-4 h-4" />
            <span>{hub.kicker}</span>
          </span>
          <h2
            id="home-tools-heading"
            className="mt-1 font-display text-xl sm:text-2xl font-semibold text-[#173042]"
          >
            {hub.title}
          </h2>
          <p className="mt-1 text-sm text-[#5E5448] max-w-2xl">
            {hub.summary}
          </p>
        </div>
        <LocalizedLink
          to="/tools"
          className="min-h-[38px] inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#173042] hover:bg-[#0F2230] text-xs font-semibold text-white transition-colors whitespace-nowrap shrink-0 self-start sm:self-end"
        >
          <span>{ui.exploreTools}</span>
          <ArrowRight weight="bold" className="w-3.5 h-3.5 rtl:rotate-180" />
        </LocalizedLink>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {TOOL_DEFINITIONS.map((tool) => {
          const loc = tool.meta[lang];
          return (
            <LocalizedLink
              key={tool.slug}
              to={tool.path}
              className="group rounded-2xl border border-[#DFD2BC] bg-[#FFFDF9] p-5 hover:border-[#C85A32] transition-colors flex flex-col justify-between gap-4"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[#FDF0EA] border border-[#E5B8A6]">
                    {STRIP_ICONS[tool.slug]}
                  </span>
                  <span className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#8E5B37]">
                    {loc.kicker}
                  </span>
                </div>
                <h3 className="mt-3 font-display text-lg font-semibold leading-snug text-[#173042] group-hover:text-[#C85A32] transition-colors">
                  {loc.shortLabel}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-[#5E5448]">
                  {loc.summary}
                </p>
              </div>
              <span className="inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-[0.1em] text-[#C85A32]">
                <span>{ui.openTool}</span>
                <ArrowRight weight="bold" className="h-3 w-3 rtl:rotate-180" />
              </span>
            </LocalizedLink>
          );
        })}
      </div>
    </section>
  );
};
