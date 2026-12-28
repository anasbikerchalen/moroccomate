import React, { useState } from 'react';
import * as Accordion from '@radix-ui/react-accordion';
import { CaretDown, Question } from '@phosphor-icons/react';
import { cn } from '../../utils/cn';
import type { FaqEntry } from '../../data/seo/faqEngine';
import { useAppLanguage } from '../../utils/localeRouting';
import { getPlaceUiCopy } from '../../data/placeUiI18n';

interface PlaceFAQSectionProps {
  faqs: FaqEntry[];
  placeName: string;
  subtitle?: string;
  className?: string;
  defaultOpenIndex?: number | null;
}

export const PlaceFAQSection: React.FC<PlaceFAQSectionProps> = ({
  faqs,
  placeName,
  subtitle,
  className,
  defaultOpenIndex = 0,
}) => {
  const lang = useAppLanguage();
  const ui = getPlaceUiCopy(lang);
  const resolvedSubtitle = subtitle || ui.faq.defaultSubtitle;

  const [openValues, setOpenValues] = useState<string[]>(() => {
    if (
      defaultOpenIndex !== null &&
      defaultOpenIndex >= 0 &&
      faqs.length > defaultOpenIndex
    ) {
      return [`faq-${defaultOpenIndex}`];
    }
    return [];
  });

  if (!faqs || faqs.length === 0) return null;

  const allExpanded = openValues.length === faqs.length;
  const toggleAll = () => {
    if (allExpanded) {
      setOpenValues([]);
    } else {
      setOpenValues(faqs.map((_, i) => `faq-${i}`));
    }
  };

  return (
    <section
      aria-labelledby="place-faq-heading"
      className={cn('border-t border-[#E6DCCB] pt-7 space-y-5', className)}
    >
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.16em] text-[#5E6D3B]">
            <Question weight="duotone" className="w-4 h-4 text-[#5E6D3B]" />
            <span>Questions & Answers</span>
          </div>
          <h2
            id="place-faq-heading"
            className="font-serif text-2xl sm:text-3xl font-bold text-[#1F241D] tracking-tight"
          >
            {ui.faq.headingForPlace(placeName)}
          </h2>
          <p className="text-xs sm:text-sm text-[#615B52]">{resolvedSubtitle}</p>
        </div>

        {faqs.length > 1 && (
          <button
            type="button"
            onClick={toggleAll}
            className="self-start sm:self-end py-1 text-xs font-bold uppercase tracking-wider text-[#5E6D3B] hover:text-[#1F241D] border-b border-[#5E6D3B]/40 hover:border-[#1F241D] transition-colors cursor-pointer shrink-0 tabular-nums whitespace-nowrap"
          >
            {allExpanded ? ui.faq.collapseAll : ui.faq.expandAll(faqs.length)}
          </button>
        )}
      </div>

      {/* Tactile Card Accordion */}
      <Accordion.Root
        type="multiple"
        value={openValues}
        onValueChange={setOpenValues}
        className="mm-tactile-card !rounded-2xl px-5 sm:px-6 divide-y divide-[#EFE7DA]"
      >
        {faqs.map((faq, idx) => {
          const itemValue = `faq-${idx}`;
          const numLabel = idx + 1 < 10 ? `0${idx + 1}` : `${idx + 1}`;
          return (
            <Accordion.Item key={`${faq.question}-${idx}`} value={itemValue}>
              <Accordion.Header>
                <Accordion.Trigger className="group flex w-full items-start sm:items-center justify-between gap-4 py-4 text-left transition-colors hover:text-[#5E6D3B] cursor-pointer focus:outline-none">
                  <div className="flex items-baseline gap-3 sm:gap-4 min-w-0">
                    <span className="font-display text-base sm:text-lg font-bold text-[#5E6D3B]/80 leading-none shrink-0 tabular-nums">
                      {numLabel}.{' '}
                    </span>
                    <span className="font-serif text-sm sm:text-base font-semibold text-[#1F241D] group-hover:text-[#5E6D3B] transition-colors">
                      {faq.question}
                    </span>
                  </div>
                  <CaretDown
                    weight="bold"
                    className="h-4 w-4 text-[#615B52] transition-transform duration-200 shrink-0 mt-1 sm:mt-0 group-data-[state=open]:rotate-180 group-data-[state=open]:text-[#5E6D3B]"
                  />
                </Accordion.Trigger>
              </Accordion.Header>

              <Accordion.Content
                forceMount
                className="pl-7 sm:pl-9 pr-4 pb-4 text-xs sm:text-sm text-[#44382C] leading-relaxed data-[state=closed]:hidden"
              >
                <p>{faq.answer}</p>
              </Accordion.Content>
            </Accordion.Item>
          );
        })}
      </Accordion.Root>
    </section>
  );
};

export default PlaceFAQSection;
