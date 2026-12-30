import type { AppLanguage } from '../../utils/localeRouting';
import type { ArticleBlock, BlogImageKey, LocalizedArticleContent, PlaceRef } from './types';
import { AGADIR_FACT_LABELS, buildVenueBlocks, type StructuredVenueInput } from './agadirBlogHelpers';

export const MARRAKECH_BLOG_SLUGS = {
  rooftop: 'best-rooftop-restaurants-in-marrakech',
  vegetarian: 'best-vegetarian-restaurants-in-marrakech',
  italian: 'best-italian-restaurants-in-marrakech',
  traditional: 'best-traditional-moroccan-restaurants-in-marrakech',
  family: 'best-family-restaurants-in-marrakech',
  dinner: 'best-dinner-restaurants-in-marrakech',
  cheap: 'best-cheap-restaurants-in-marrakech',
  courtyard: 'marrakech-courtyard-tables-beyond-jemaa-el-fna',
  airport: 'marrakech-airport-to-city-center',
} as const;

export const MARRAKECH_REFS = {
  nomad: { kind: 'place', city: 'marrakech', category: 'food', slug: 'nomad' } as const satisfies PlaceRef,
  kabana: { kind: 'place', city: 'marrakech', category: 'food', slug: 'kabana' } as const satisfies PlaceRef,
  cafeDesEpices: { kind: 'place', city: 'marrakech', category: 'food', slug: 'cafe-des-epices' } as const satisfies PlaceRef,
  atayCafe: { kind: 'place', city: 'marrakech', category: 'food', slug: 'atay-cafe' } as const satisfies PlaceRef,
  nobu: { kind: 'place', city: 'marrakech', category: 'food', slug: 'nobu-restaurant-rooftop-marrakech' } as const satisfies PlaceRef,
  laFamille: { kind: 'place', city: 'marrakech', category: 'food', slug: 'la-famille' } as const satisfies PlaceRef,
  cafeClock: { kind: 'place', city: 'marrakech', category: 'food', slug: 'cafe-clock' } as const satisfies PlaceRef,
  leJardin: { kind: 'place', city: 'marrakech', category: 'food', slug: 'le-jardin' } as const satisfies PlaceRef,
  limoni: { kind: 'place', city: 'marrakech', category: 'food', slug: 'limoni' } as const satisfies PlaceRef,
  alFassia: { kind: 'place', city: 'marrakech', category: 'food', slug: 'al-fassia-gueliz' } as const satisfies PlaceRef,
  chezLamine: { kind: 'place', city: 'marrakech', category: 'food', slug: 'chez-lamine-hadj-mustapha' } as const satisfies PlaceRef,
  darMoha: { kind: 'place', city: 'marrakech', category: 'food', slug: 'dar-moha' } as const satisfies PlaceRef,
  darYacout: { kind: 'place', city: 'marrakech', category: 'food', slug: 'dar-yacout' } as const satisfies PlaceRef,
  darCherifa: { kind: 'place', city: 'marrakech', category: 'food', slug: 'dar-cherifa' } as const satisfies PlaceRef,
  patisserieDesPrinces: { kind: 'place', city: 'marrakech', category: 'food', slug: 'patisserie-des-princes' } as const satisfies PlaceRef,
  comptoirDarna: { kind: 'place', city: 'marrakech', category: 'food', slug: 'comptoir-darna' } as const satisfies PlaceRef,
  leMarocain: { kind: 'place', city: 'marrakech', category: 'food', slug: 'le-marocain-la-mamounia' } as const satisfies PlaceRef,
  plus61: { kind: 'place', city: 'marrakech', category: 'food', slug: 'plus61' } as const satisfies PlaceRef,
  chezBejgueni: { kind: 'place', city: 'marrakech', category: 'food', slug: 'chez-bejgueni' } as const satisfies PlaceRef,
};

export const MARRAKECH_GUIDE_LABELS: Record<AppLanguage, Record<keyof typeof MARRAKECH_BLOG_SLUGS, string>> = {
  en: {
    rooftop: 'Best Rooftop Restaurants in Marrakech',
    vegetarian: '8 Best Vegetarian & Vegan Restaurants in Marrakech (2027)',
    italian: 'Best Italian Restaurants in Marrakech',
    traditional: 'Best Traditional Moroccan Restaurants in Marrakech',
    family: 'Best Family Restaurants in Marrakech',
    dinner: 'Best Dinner Restaurants in Marrakech',
    cheap: 'Best Cheap Restaurants in Marrakech',
    courtyard: 'Beyond Jemaa el-Fna: Quiet Courtyard Tables',
    airport: 'Marrakech Airport to City Center Guide',
  },
  fr: {
    rooftop: 'Meilleurs restaurants rooftop à Marrakech',
    vegetarian: 'Meilleurs restaurants végétariens à Marrakech',
    italian: 'Meilleurs restaurants italiens à Marrakech',
    traditional: 'Meilleurs restaurants marocains traditionnels à Marrakech',
    family: 'Meilleurs restaurants en famille à Marrakech',
    dinner: 'Meilleurs restaurants où dîner à Marrakech',
    cheap: 'Meilleurs restaurants pas chers à Marrakech',
    courtyard: 'Au-delà de Jemaa el-Fna : cours secrètes',
    airport: 'Transfert aéroport de Marrakech vers le centre',
  },
  es: {
    rooftop: 'Mejores restaurantes con terraza en Marrakech',
    vegetarian: 'Mejores restaurantes vegetarianos en Marrakech',
    italian: 'Mejores restaurantes italianos en Marrakech',
    traditional: 'Mejores restaurantes marroquíes tradicionales en Marrakech',
    family: 'Mejores restaurantes familiares en Marrakech',
    dinner: 'Mejores restaurantes para cenar en Marrakech',
    cheap: 'Mejores restaurantes baratos en Marrakech',
    courtyard: 'Más allá de Jemaa el-Fna: patios tranquilos',
    airport: 'Cómo ir del aeropuerto de Marrakech al centro',
  },
  de: {
    rooftop: 'Beste Rooftop-Restaurants in Marrakesch',
    vegetarian: 'Beste vegetarische Restaurants in Marrakesch',
    italian: 'Beste italienische Restaurants in Marrakesch',
    traditional: 'Beste traditionelle marokkanische Restaurants in Marrakesch',
    family: 'Beste Familienrestaurants in Marrakesch',
    dinner: 'Beste Dinner-Restaurants in Marrakesch',
    cheap: 'Beste günstige Restaurants in Marrakesch',
    courtyard: 'Abseits von Jemaa el-Fna: ruhige Innenhöfe',
    airport: 'Vom Flughafen Marrakesch ins Zentrum',
  },
  ar: {
    rooftop: 'أفضل مطاعم الروف توب في مراكش',
    vegetarian: 'أفضل المطاعم النباتية في مراكش',
    italian: 'أفضل المطاعم الإيطالية في مراكش',
    traditional: 'أفضل المطاعم المغربية التقليدية في مراكش',
    family: 'أفضل المطاعم العائلية في مراكش',
    dinner: 'أفضل مطاعم العشاء في مراكش',
    cheap: 'أفضل المطاعم الرخيصة في مراكش',
    courtyard: 'بعيداً عن جامع الفنا: مطاعم الأفنية الهادئة',
    airport: 'دليل الوصول من مطار مراكش إلى وسط المدينة',
  },
};

export const MARRAKECH_FOOTER_COPY: Record<
  AppLanguage,
  {
    lead: string;
    finderLabel: string;
    midSentence: string;
    jumpPrefix: string;
    jumpCriteria: string;
    jumpCompare: string;
    jumpTips: string;
    authorRole: string;
    cityLabel: string;
    tableColumns: [string, string, string, string, string];
    jumpAction: string;
  }
> = {
  en: {
    lead: 'Want to filter verified Marrakech tables by neighborhood, budget, rooftop view, or alcohol policy? Open the ',
    finderLabel: 'Marrakech Food Finder',
    midSentence: ', or explore companion Marrakech guides:',
    jumpPrefix: 'Jump to',
    jumpCriteria: 'Selection Criteria',
    jumpCompare: 'Quick Compare',
    jumpTips: 'Practical Tips',
    authorRole: 'Culinary Desk · Marrakech',
    cityLabel: 'Marrakech',
    tableColumns: ['Restaurant', 'Area', 'Best For', 'Price (MAD/person)', 'Details'],
    jumpAction: 'Read review ↓',
  },
  fr: {
    lead: 'Envie de filtrer les tables de Marrakech par quartier, budget, terrasse ou licence alcool ? Ouvrez le ',
    finderLabel: 'Guide des restaurants de Marrakech',
    midSentence: ' ou consultez nos autres guides sur Marrakech :',
    jumpPrefix: 'Accès rapide',
    jumpCriteria: 'Critères',
    jumpCompare: 'Comparatif',
    jumpTips: 'Conseils',
    authorRole: 'Rubrique Table · Marrakech',
    cityLabel: 'Marrakech',
    tableColumns: ['Restaurant', 'Quartier', 'Idéal pour', 'Prix (MAD/pers.)', 'Avis'],
    jumpAction: 'Voir l’avis ↓',
  },
  es: {
    lead: '¿Quieres filtrar restaurantes en Marrakech por barrio, presupuesto, terraza o política de alcohol? Abre el ',
    finderLabel: 'Buscador Gastronómico de Marrakech',
    midSentence: ' o consulta otras guías de Marrakech:',
    jumpPrefix: 'Ir a',
    jumpCriteria: 'Criterios',
    jumpCompare: 'Comparativa',
    jumpTips: 'Consejos',
    authorRole: 'Mesa Gastronómica · Marrakech',
    cityLabel: 'Marrakech',
    tableColumns: ['Restaurante', 'Zona', 'Ideal para', 'Precio (MAD/pers.)', 'Reseña'],
    jumpAction: 'Ver reseña ↓',
  },
  de: {
    lead: 'Möchtest du Marrakesch-Restaurants nach Viertel, Budget, Dachterrasse oder Alkoholausschank filtern? Öffne den ',
    finderLabel: 'Marrakesch Restaurant-Finder',
    midSentence: ' oder entdecke weitere Marrakesch-Guides:',
    jumpPrefix: 'Sprung zu',
    jumpCriteria: 'Kriterien',
    jumpCompare: 'Vergleich',
    jumpTips: 'Praxistipps',
    authorRole: 'Kulinarik-Redaktion · Marrakesch',
    cityLabel: 'Marrakesch',
    tableColumns: ['Restaurant', 'Viertel', 'Ideal für', 'Preis (MAD/Pers.)', 'Details'],
    jumpAction: 'Zur Review ↓',
  },
  ar: {
    lead: 'هل ترغب في تصفية مطاعم مراكش حسب الحي أو الميزانية أو الإطلالة أو سياسة المشروبات؟ افتح ',
    finderLabel: 'دليل مطاعم مراكش التفاعلي',
    midSentence: ' أو تصفّح أدلة مراكش المكملة:',
    jumpPrefix: 'انتقل إلى',
    jumpCriteria: 'المعايير',
    jumpCompare: 'مقارنة سريعة',
    jumpTips: 'نصائح عملية',
    authorRole: 'قسم المطاعم · مراكش',
    cityLabel: 'مراكش',
    tableColumns: ['المطعم', 'الحي', 'مناسب لـ', 'السعر (درهم/شخص)', 'المراجعة'],
    jumpAction: 'اقرأ المراجعة ↓',
  },
};

export interface MarrakechGuideLocaleConfig {
  title: string;
  deck: string;
  seoTitle: string;
  seoDescription: string;
  seoKeywords: string[];
  heroCaption: string;
  intro: string;
  criteriaBullets: Array<{ lead: string; text: string }>;
  groupTitles: [string, string];
  groupSplitIndex: number;
  figCaption: string;
  ledgerTitle: string;
  ledgerRows: Array<{ label: string; value: string; detail: string }>;
  venues: Array<
    StructuredVenueInput & {
      area: string;
      bestFor: string;
      priceShort: string;
    }
  >;
  faqs: Array<{ question: string; answer: string }>;
}

export function buildMarrakechGuideTranslation(
  lang: AppLanguage,
  imageKey: BlogImageKey,
  companionKeys: Array<keyof typeof MARRAKECH_BLOG_SLUGS>,
  cfg: MarrakechGuideLocaleConfig
): LocalizedArticleContent {
  const L = AGADIR_FACT_LABELS[lang];
  const F = MARRAKECH_FOOTER_COPY[lang];
  const titles = MARRAKECH_GUIDE_LABELS[lang];
  const group1 = cfg.venues.slice(0, cfg.groupSplitIndex);
  const group2 = cfg.venues.slice(cfg.groupSplitIndex);

  const jumpItems: Array<{ label: string; targetId: string }> = [
    { label: F.jumpCriteria, targetId: 'criteria' },
    { label: F.jumpCompare, targetId: 'quick-compare' },
    { label: cfg.groupTitles[0].split(':')[0].slice(0, 32), targetId: 'picks-primary' },
    { label: cfg.groupTitles[1].split(':')[0].slice(0, 32), targetId: 'picks-secondary' },
    { label: F.jumpTips, targetId: 'practical-tips' },
  ];

  const blocks: ArticleBlock[] = [
    {
      type: 'paragraph',
      segments: [{ type: 'text', text: cfg.intro }],
    },
    {
      type: 'jump-nav',
      title: L.jumpTitle,
      items: jumpItems,
    },
    {
      type: 'heading',
      id: 'criteria',
      index: '01',
      text: L.criteriaHeading,
    },
    {
      type: 'bullet-list',
      items: cfg.criteriaBullets.map((b) => ({
        lead: b.lead,
        segments: [{ type: 'text', text: b.text }],
      })),
    },
    {
      type: 'heading',
      id: 'quick-compare',
      index: '02',
      text: L.quickCompareHeading,
    },
    {
      type: 'comparison-table',
      columns: F.tableColumns,
      rows: cfg.venues.map((v) => ({
        cells: [
          { label: v.name, targetId: v.id },
          v.area,
          v.bestFor,
          v.priceShort,
          { label: F.jumpAction, targetId: v.id },
        ],
      })),
    },
    {
      type: 'heading',
      id: 'picks-primary',
      index: '03',
      text: cfg.groupTitles[0],
    },
    ...group1.flatMap((venue) => buildVenueBlocks(venue, lang)),
    {
      type: 'figure',
      imageKey,
      figNumber: '01',
      caption: cfg.figCaption,
    },
    {
      type: 'heading',
      id: 'picks-secondary',
      index: '04',
      text: cfg.groupTitles[1],
    },
    ...group2.flatMap((venue) => buildVenueBlocks(venue, lang)),
    {
      type: 'heading',
      id: 'practical-tips',
      index: '05',
      text: L.tipsHeading,
    },
    {
      type: 'field-ledger',
      title: cfg.ledgerTitle,
      tone: 'neutral',
      rows: cfg.ledgerRows,
    },
    {
      type: 'paragraph',
      segments: [
        { type: 'text', text: F.lead },
        { type: 'finder', label: F.finderLabel, city: 'marrakech', category: 'food' },
        { type: 'text', text: F.midSentence },
      ],
    },
    {
      type: 'bullet-list',
      items: companionKeys.map((key) => ({
        segments: [
          {
            type: 'blog',
            label: titles[key],
            slug: MARRAKECH_BLOG_SLUGS[key],
          },
        ],
      })),
    },
  ];

  return {
    title: cfg.title,
    deck: cfg.deck,
    seoTitle: cfg.seoTitle,
    seoDescription: cfg.seoDescription,
    seoKeywords: cfg.seoKeywords,
    authorName: 'Anas',
    authorRole: F.authorRole,
    kickerCityLabel: F.cityLabel,
    heroCaption: cfg.heroCaption,
    blocks,
    faqs: cfg.faqs,
  };
}
