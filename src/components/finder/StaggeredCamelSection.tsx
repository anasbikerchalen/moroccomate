import React from 'react';
import { cn } from '../../utils/cn';
import {
  getStaggeredGridLayout,
  normalizeGuideBubbleText,
  shouldMirrorGuideCamel,
  type CamelGuideTopic,
  type StaggeredSectionAlign,
} from '../../utils/sectionGuides';
import { CAMEL_GUIDE_IMAGES } from '../../utils/sectionGuideAssets';

export interface StaggeredCamelSectionProps {
  id?: string;
  align: StaggeredSectionAlign;
  topic: CamelGuideTopic;
  guideLabel: string;
  tone?: 'olive' | 'terracotta' | 'navy' | 'gold';
  className?: string;
  children: React.ReactNode;
}

const BUBBLE_ACCENT_CLASSES: Record<
  NonNullable<StaggeredCamelSectionProps['tone']>,
  { border: string; pill: string; text: string }
> = {
  olive: {
    border: 'border-[#C8D4B2]',
    pill: 'bg-[#5E6D3B]',
    text: 'text-[#3F4B25]',
  },
  terracotta: {
    border: 'border-[#E6C3B4]',
    pill: 'bg-[#C85A32]',
    text: 'text-[#8E3C1E]',
  },
  navy: {
    border: 'border-[#B8C6D1]',
    pill: 'bg-[#173042]',
    text: 'text-[#173042]',
  },
  gold: {
    border: 'border-[#E2CBA2]',
    pill: 'bg-[#B77431]',
    text: 'text-[#7A4A17]',
  },
};

/**
 * Alternates dense practical sections slightly right or left while placing
 * a large, transparent-PNG camel mascot pointing toward the section with a guidance bubble.
 */
export const StaggeredCamelSection: React.FC<StaggeredCamelSectionProps> = ({
  id,
  align,
  topic,
  guideLabel,
  tone = 'terracotta',
  className,
  children,
}) => {
  const layout = getStaggeredGridLayout(align);
  const safeGuidance = normalizeGuideBubbleText(guideLabel);
  const camelSrc = CAMEL_GUIDE_IMAGES[topic];
  const mirrorHorizontal = shouldMirrorGuideCamel(topic, align);
  const accent = BUBBLE_ACCENT_CLASSES[tone];

  return (
    <section
      id={id}
      data-staggered-align={align}
      className={cn(
        'grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-8 items-start',
        className
      )}
    >
      {/* Pointing Camel PNG + Guidance Bubble (Top-inline on mobile, sticky side-opposite on desktop) */}
      <div
        className={cn(
          layout.guideColClass,
          'flex flex-row lg:flex-col items-center gap-4 lg:gap-3 select-none lg:sticky lg:top-28 lg:pt-2',
          align === 'right'
            ? 'justify-start lg:justify-center lg:pr-1'
            : 'justify-start lg:justify-center lg:pl-1'
        )}
      >
        <div className="relative w-24 h-24 sm:w-32 sm:h-32 lg:w-48 lg:h-48 xl:w-52 xl:h-52 shrink-0 flex items-center justify-center">
          <img
            src={camelSrc}
            alt={safeGuidance}
            referrerPolicy="no-referrer"
            className={cn(
              'w-full h-full object-contain drop-shadow-[0_12px_20px_rgba(31,36,29,0.14)] transition-transform duration-300',
              mirrorHorizontal && '-scale-x-100'
            )}
          />
        </div>

        {/* Speech / Guidance Bubble */}
        <div
          data-testid="camel-guide-bubble"
          className={cn(
            'relative flex-1 lg:flex-none lg:w-full max-w-[260px] rounded-2xl border bg-[#FFFDF9] px-3.5 py-2.5 shadow-[0_12px_28px_-14px_rgba(44,34,22,0.20)]',
            accent.border
          )}
        >
          {/* Desktop top pointer toward camel */}
          <span
            aria-hidden="true"
            className={cn(
              'hidden lg:block absolute -top-1.5 left-1/2 -translate-x-1/2 w-3 h-3 rotate-45 bg-[#FFFDF9] border-l border-t',
              accent.border
            )}
          />
          {/* Mobile left pointer toward camel */}
          <span
            aria-hidden="true"
            className={cn(
              'lg:hidden absolute top-1/2 -left-1.5 -translate-y-1/2 w-3 h-3 rotate-45 bg-[#FFFDF9] border-l border-b',
              accent.border
            )}
          />

          <div className="relative flex items-start gap-2">
            <span
              aria-hidden="true"
              className={cn('mt-1.5 h-1.5 w-1.5 rounded-full shrink-0', accent.pill)}
            />
            <p
              data-testid="camel-guide-label"
              className="text-xs sm:text-[13px] font-medium text-[#2F2A24] leading-snug text-start"
            >
              {safeGuidance}
            </p>
          </div>
        </div>
      </div>

      {/* Main Practical / Editorial Content Band (Offset right or left) */}
      <div className={cn(layout.contentColClass, 'min-w-0 w-full')}>
        {children}
      </div>
    </section>
  );
};
