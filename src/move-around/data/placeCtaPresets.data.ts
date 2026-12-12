import type { PlaceCategory, PlaceTransportCtaConfig } from '../schema';

/**
 * PLACE UI CALL-TO-ACTION PRESETS
 * ---------------------------------------------------------------------------
 * Ready-to-customize CTA wording per place category
 * (eats, stays, things-to-do, shops).
 * Left minimal/blank-friendly so copy can be refined anytime.
 */
export const PLACE_TRANSPORT_CTA_PRESETS: Record<PlaceCategory, PlaceTransportCtaConfig> = {
  stays: {
    category: 'stays',
    defaultLabel: 'How to get here',
    alternateLabels: ['How do I get here?', 'Get me here', 'How to go there'],
    subtitleTemplate: '',
  },
  eats: {
    category: 'eats',
    defaultLabel: 'How to go there',
    alternateLabels: ['How to get here', 'Get me here'],
    subtitleTemplate: '',
  },
  'things-to-do': {
    category: 'things-to-do',
    defaultLabel: 'How to get there',
    alternateLabels: ['How to get here', 'Get me here'],
    subtitleTemplate: '',
  },
  shops: {
    category: 'shops',
    defaultLabel: 'Get me here',
    alternateLabels: ['How to get here', 'How to go there'],
    subtitleTemplate: '',
  },
};
