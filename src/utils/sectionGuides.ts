export type StaggeredSectionAlign = 'right' | 'left';

export type CamelGuideTopic =
  | 'directions'
  | 'hoursCost'
  | 'comfort'
  | 'policies'
  | 'shopping'
  | 'schedule';

export interface StaggeredGridLayout {
  /** Desktop 12-col classes for the main content section */
  contentColClass: string;
  /** Desktop 12-col classes for the camel guide signpost column */
  guideColClass: string;
  /** Desktop horizontal alignment of the signpost block */
  guideAlignClass: string;
}

export const MAX_GUIDE_BUBBLE_CHARS = 140;

/**
 * The natural direction each camel pose points toward in its source PNG:
 * - When align === 'right', the camel sits on the LEFT and should point RIGHT.
 * - When align === 'left', the camel sits on the RIGHT and should point LEFT.
 */
export const NATIVE_GUIDE_POINT_DIRECTION: Record<CamelGuideTopic, StaggeredSectionAlign> = {
  directions: 'right',
  hoursCost: 'left',
  comfort: 'right',
  policies: 'left',
  shopping: 'right',
  schedule: 'left',
};

export function shouldMirrorGuideCamel(
  topic: CamelGuideTopic,
  align: StaggeredSectionAlign
): boolean {
  return NATIVE_GUIDE_POINT_DIRECTION[topic] !== align;
}

export function normalizeGuideBubbleText(text: string): string {
  const normalized = String(text || '').replace(/\s+/g, ' ').trim();
  if (!normalized) return '';
  if (normalized.length <= MAX_GUIDE_BUBBLE_CHARS) return normalized;
  return `${normalized.slice(0, MAX_GUIDE_BUBBLE_CHARS - 1).trimEnd()}…`;
}

export function getStaggeredGridLayout(align: StaggeredSectionAlign): StaggeredGridLayout {
  if (align === 'right') {
    return {
      contentColClass: 'lg:col-span-9 lg:order-2',
      guideColClass: 'lg:col-span-3 lg:order-1',
      guideAlignClass: 'lg:items-center lg:justify-end',
    };
  }

  return {
    contentColClass: 'lg:col-span-9 lg:order-1',
    guideColClass: 'lg:col-span-3 lg:order-2',
    guideAlignClass: 'lg:items-center lg:justify-start',
  };
}
