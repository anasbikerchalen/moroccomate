import type { AppLanguage } from '../../utils/localeRouting';
import type { ArticleBlock, InlineSegment, PlaceRef } from './types';

export interface FactLabels {
  cuisine: string;
  mustTry: string;
  price: string;
  locationHours: string;
  vibe: string;
  tip: string;
  jumpTitle: string;
  quickCompareHeading: string;
  criteriaHeading: string;
  tipsHeading: string;
  listingCardNote: string;
}

export const AGADIR_FACT_LABELS: Record<AppLanguage, FactLabels> = {
  en: {
    cuisine: 'Cuisine',
    mustTry: 'Must-Try',
    price: 'Price Range',
    locationHours: 'Location & Hours',
    vibe: 'Best For',
    tip: 'Pro Tip',
    jumpTitle: 'Quick Navigation · Jump to a Section',
    quickCompareHeading: 'Quick Comparison at a Glance',
    criteriaHeading: 'How These Spots Were Selected',
    tipsHeading: 'Practical Notes & Neighborhood Tips',
    listingCardNote: 'Explore menu details, opening hours, map location, and verified guest reviews on Moroccan Mate.',
  },
  fr: {
    cuisine: 'Cuisine',
    mustTry: 'À goûter',
    price: 'Budget',
    locationHours: 'Adresse & Horaires',
    vibe: 'Idéal pour',
    tip: 'Conseil',
    jumpTitle: 'Navigation rapide · Accès direct',
    quickCompareHeading: 'Comparatif rapide',
    criteriaHeading: 'Critères de sélection',
    tipsHeading: 'Repères pratiques & quartiers',
    listingCardNote: 'Consultez la carte, les horaires, la localisation et les avis détaillés sur Moroccan Mate.',
  },
  es: {
    cuisine: 'Cocina',
    mustTry: 'Imprescindible',
    price: 'Precio',
    locationHours: 'Ubicación y Horario',
    vibe: 'Ideal para',
    tip: 'Consejo',
    jumpTitle: 'Navegación rápida · Ir a la sección',
    quickCompareHeading: 'Comparativa rápida',
    criteriaHeading: 'Criterios de selección',
    tipsHeading: 'Consejos prácticos y zonas',
    listingCardNote: 'Consulta la carta, horarios, ubicación exacta y opiniones verificadas en Moroccan Mate.',
  },
  de: {
    cuisine: 'Küche',
    mustTry: 'Empfehlung',
    price: 'Preisniveau',
    locationHours: 'Lage & Zeiten',
    vibe: 'Ideal für',
    tip: 'Tipp',
    jumpTitle: 'Schnellnavigation · Direkt zum Abschnitt',
    quickCompareHeading: 'Schnellvergleich im Überblick',
    criteriaHeading: 'Auswahlkriterien',
    tipsHeading: 'Praxistipps & Viertel-Hinweise',
    listingCardNote: 'Speisekarte, Öffnungszeiten, Lageplan und Gästebewertungen auf Moroccan Mate ansehen.',
  },
  ar: {
    cuisine: 'نوع المطبخ',
    mustTry: 'أطباق لا تُفوّت',
    price: 'متوسط الأسعار',
    locationHours: 'الموقع والأوقات',
    vibe: 'مناسب لـ',
    tip: 'نصيحة',
    jumpTitle: 'تنقل سريع · انتقل مباشرة',
    quickCompareHeading: 'مقارنة سريعة للمطاعم',
    criteriaHeading: 'معايير اختيار هذه القائمة',
    tipsHeading: 'ملاحظات عملية ونصائح الأحياء',
    listingCardNote: 'تصفّح القائمة الكاملة وساعات العمل والخريطة وتقييمات الزوار على Moroccan Mate.',
  },
};

export interface StructuredVenueInput {
  id: string;
  rank?: string;
  name: string;
  angle: string;
  subtitle?: string;
  ref?: PlaceRef;
  review: InlineSegment[];
  cuisine: string;
  mustTry: string;
  price: string;
  locationHours: string;
  tip?: string;
}

export function buildVenueBlocks(
  venue: StructuredVenueInput,
  lang: AppLanguage
): ArticleBlock[] {
  const L = AGADIR_FACT_LABELS[lang];
  const facts: Array<{ label: string; value: string }> = [
    { label: L.cuisine, value: venue.cuisine },
    { label: L.mustTry, value: venue.mustTry },
    { label: L.price, value: venue.price },
    { label: L.locationHours, value: venue.locationHours },
  ];
  if (venue.tip) {
    facts.push({ label: L.tip, value: venue.tip });
  }

  const blocks: ArticleBlock[] = [
    {
      type: 'subheading',
      id: venue.id,
      rank: venue.rank,
      text: `${venue.name} — ${venue.angle}`,
      subtitle: venue.subtitle,
    },
    {
      type: 'paragraph',
      segments: venue.review,
    },
    {
      type: 'quick-facts',
      items: facts,
    },
  ];

  if (venue.ref) {
    blocks.push({
      type: 'place-dispatch',
      note: L.listingCardNote,
      ref: venue.ref,
      compact: true,
    });
  }

  return blocks;
}
