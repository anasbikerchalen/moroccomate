import React from 'react';
import { Link } from 'react-router-dom';
import * as Accordion from '@radix-ui/react-accordion';
import { ArrowLeft, ArrowRight, CaretDown } from '@phosphor-icons/react';
import { LocalizedLink } from '../ui/LocalizedLink';
import { LanguageSwitcher } from '../ui/LanguageSwitcher';
import { SiteFooter } from '../layout/SiteFooter';
import { useLangPath } from '../../utils/localeRouting';
import { TOOLS_UI_I18N } from '../../data/tools/toolsUiI18n';
import type { ToolFaqItem, ToolRelatedLink } from '../../data/tools/toolsCatalog';
import logoImg from '../../assets/images/logo.png';

interface ToolPageShellProps {
  title: string;
  summary: string;
  isHub?: boolean;
  faqs?: ToolFaqItem[];
  relatedLinks?: ToolRelatedLink[];
  children: React.ReactNode;
}

/**
 * Shared architectural shell for Morocco Money & Shopping Calculators.
 * Matches MoveAroundPage's compact, above-the-fold layout and palette
 * (#FAF6F0, #FFFDF9, #173042, #C85A32, #DFD2BC).
 */
export const ToolPageShell: React.FC<ToolPageShellProps> = ({
  title,
  summary,
  isHub = false,
  faqs = [],
  relatedLinks = [],
  children,
}) => {
  const { lang } = useLangPath();
  const ui = TOOLS_UI_I18N[lang];

  return (
    <div className="min-h-screen bg-[#FAF6F0] text-[#173042] font-sans">
      <header className="sticky top-0 z-40 border-b border-[#E9D8C8] bg-[#FFFDF9]/95 backdrop-blur-md">
        <div className="mx-auto flex h-14 max-w-[1200px] items-center justify-between gap-3 px-4 sm:px-6 lg:px-10">
          <div className="flex items-center gap-2.5 min-w-0">
            <LocalizedLink to="/" className="flex items-center gap-2 whitespace-nowrap shrink-0">
              <img src={logoImg} alt="Moroccan Mate logo" className="h-7 w-7 object-contain" />
              <span className="font-display text-base sm:text-lg font-semibold text-[#173042]">
                Moroccan Mate
              </span>
            </LocalizedLink>
            <span className="hidden sm:inline text-[#D6CEBE]" aria-hidden="true">
              /
            </span>
            <LocalizedLink
              to="/tools"
              className="hidden sm:inline text-xs font-bold uppercase tracking-[0.12em] text-[#C85A32] hover:text-[#9E4222] whitespace-nowrap transition-colors"
            >
              {ui.tools}
            </LocalizedLink>
            {!isHub && (
              <>
                <span className="hidden md:inline text-[#D6CEBE]" aria-hidden="true">
                  /
                </span>
                <span className="hidden md:inline text-xs font-medium text-[#5E5448] truncate max-w-[260px]">
                  {title}
                </span>
              </>
            )}
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <Link
              to="/move-around"
              className="min-h-[34px] hidden sm:inline-flex items-center px-3 py-1 rounded-full border border-[#EADBCE] hover:border-[#C85A32]/50 text-xs font-semibold text-[#29231F] transition-colors whitespace-nowrap"
            >
              {ui.moveAround}
            </Link>
            <LocalizedLink
              to="/blog?desk=guides"
              className="min-h-[34px] hidden md:inline-flex items-center px-3 py-1 rounded-full border border-[#EADBCE] hover:border-[#C85A32]/50 text-xs font-semibold text-[#29231F] transition-colors whitespace-nowrap"
            >
              {ui.guides}
            </LocalizedLink>
            <LanguageSwitcher compact />
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-[1200px] px-4 py-5 sm:px-6 sm:py-6 lg:px-10 space-y-6">
        <section className="pb-4 border-b border-[#DFD2BC] flex flex-col sm:flex-row sm:items-end justify-between gap-2.5">
          <div className="space-y-1 max-w-3xl">
            <h1
              className="font-display text-2xl sm:text-3xl font-semibold text-[#173042] tracking-tight leading-tight"
              style={{ textWrap: 'balance' }}
            >
              {title}
            </h1>
            <p className="text-xs sm:text-sm text-[#5E5448] leading-snug">{summary}</p>
          </div>

          {!isHub && (
            <LocalizedLink
              to="/tools"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#C85A32] hover:text-[#9E4222] transition-colors whitespace-nowrap shrink-0"
            >
              <ArrowLeft weight="bold" className="w-3.5 h-3.5 rtl:rotate-180" />
              <span>{ui.backToTools}</span>
            </LocalizedLink>
          )}
        </section>

        {children}

        {relatedLinks.length > 0 && (
          <section className="border-t border-[#DFD2BC] pt-6">
            <h2 className="font-display text-xl font-semibold text-[#173042] mb-3">
              {ui.relatedHeading}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {relatedLinks.map((link) => {
                const label = link.labels[lang] ?? link.labels.en;
                const className =
                  'group flex items-center justify-between gap-3 rounded-2xl border border-[#DFD2BC] bg-[#FFFDF9] px-4 py-3 hover:border-[#C85A32]/70 transition-colors';
                if (link.localize === false) {
                  return (
                    <Link key={link.to} to={link.to} className={className}>
                      <span className="text-sm font-semibold text-[#173042] group-hover:text-[#C85A32] transition-colors">
                        {label}
                      </span>
                      <ArrowRight
                        weight="bold"
                        className="h-4 w-4 text-[#C85A32] shrink-0 rtl:rotate-180"
                      />
                    </Link>
                  );
                }
                return (
                  <LocalizedLink key={link.to} to={link.to} className={className}>
                    <span className="text-sm font-semibold text-[#173042] group-hover:text-[#C85A32] transition-colors">
                      {label}
                    </span>
                    <ArrowRight
                      weight="bold"
                      className="h-4 w-4 text-[#C85A32] shrink-0 rtl:rotate-180"
                    />
                  </LocalizedLink>
                );
              })}
            </div>
          </section>
        )}

        {faqs.length > 0 && (
          <section aria-labelledby="tool-faq-heading" className="border-t border-[#DFD2BC] pt-6">
            <h2
              id="tool-faq-heading"
              className="font-display text-xl sm:text-2xl font-semibold text-[#173042] mb-3"
            >
              {ui.faqHeading}
            </h2>
            <Accordion.Root
              type="multiple"
              defaultValue={faqs.map((_, i) => `faq-${i}`)}
              className="divide-y divide-[#DFD2BC] rounded-2xl border border-[#DFD2BC] bg-[#FFFDF9]"
            >
              {faqs.map((faq, idx) => (
                <Accordion.Item key={faq.question} value={`faq-${idx}`} className="px-5">
                  <Accordion.Header>
                    <Accordion.Trigger className="group flex w-full items-center justify-between gap-4 py-3.5 text-left font-display text-base font-semibold text-[#173042] hover:text-[#C85A32] transition-colors cursor-pointer">
                      <span>{faq.question}</span>
                      <CaretDown
                        weight="bold"
                        className="h-4 w-4 shrink-0 text-[#8E5B37] transition-transform duration-150 group-data-[state=open]:rotate-180"
                      />
                    </Accordion.Trigger>
                  </Accordion.Header>
                  <Accordion.Content
                    forceMount
                    className="pb-3.5 text-xs sm:text-sm leading-relaxed text-[#5E5448] data-[state=closed]:hidden max-w-3xl"
                  >
                    {faq.answer}
                  </Accordion.Content>
                </Accordion.Item>
              ))}
            </Accordion.Root>
          </section>
        )}

        <SiteFooter variant="editorial" />
      </main>
    </div>
  );
};
