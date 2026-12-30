import type { AppLanguage } from '../../utils/localeRouting';
import type {
  ArticleBlock,
  BlogArticle,
  BlogDesk,
  BlogImageKey,
  LocalizedArticleContent,
  PlaceRef,
} from './types';

export type GuideCategoryKey = 'food' | 'sleep' | 'things-to-do' | 'shopping';

export interface TopListItemSpec {
  ref?: PlaceRef;
  name: string;
  neighborhood: string;
  address?: string;
  rating?: number;
  /** Optional practical comparison value shown when no numeric rating exists (e.g. "Closed Mon · Bargain") */
  tableMeta?: string;
  highlight: string;
  bestFor: string;
  tip: string;
}

export interface CityGuideSpec {
  slug: string;
  issueNumber: string;
  cityId: string;
  cityName: string;
  category: GuideCategoryKey;
  desk: BlogDesk;
  heroImageKey: BlogImageKey;
  publishedAt: string;
  readTimeMinutes: number;
  /** Optional verified refresh year appended to EN SEO title/H1 (e.g. "2027") */
  yearTag?: string;
  /** Optional custom EN SEO description override */
  seoDescriptionOverride?: string;
  /** Optional extra cross-links to related blog guides shown in the Explore More section */
  relatedGuides?: Array<{ lead: string; label: string; slug: string }>;
  introSummary: string;
  introContext: string;
  cityTips: Array<{ label: string; value: string; detail: string }>;
  items: TopListItemSpec[];
  extraFaqs?: Array<{ question: string; answer: string }>;
}

const DESK_BY_CATEGORY: Record<GuideCategoryKey, BlogDesk> = {
  food: 'food',
  sleep: 'stays',
  'things-to-do': 'routes',
  shopping: 'craft',
};

const LANG_STRINGS: Record<
  AppLanguage,
  {
    authorName: string;
    authorRole: string;
    catLabel: Record<GuideCategoryKey, string>;
    titleTpl: (n: number, city: string, cat: GuideCategoryKey) => string;
    seoTitleTpl: (n: number, city: string, cat: GuideCategoryKey) => string;
    seoDescTpl: (n: number, city: string, cat: GuideCategoryKey, sampleNames: string) => string;
    deckTpl: (n: number, city: string, cat: GuideCategoryKey, summary: string) => string;
    heroCaptionTpl: (city: string, cat: GuideCategoryKey) => string;
    jumpTitle: string;
    secCompare: string;
    secPicks: (n: number, city: string, cat: GuideCategoryKey) => string;
    secTips: (city: string) => string;
    secNext: (city: string) => string;
    colRank: string;
    colPlace: string;
    colArea: string;
    colBestFor: string;
    colRating: string;
    factArea: string;
    factBestFor: string;
    factRating: string;
    factTip: string;
    ratingUnrated: string;
    ledgerTitle: (city: string, cat: GuideCategoryKey) => string;
    nextLeadBrowse: string;
    nextLeadLinks: string;
    finderLabel: (city: string, cat: GuideCategoryKey) => string;
    faq1Q: (city: string, cat: GuideCategoryKey) => string;
    faq1A: (city: string, cat: GuideCategoryKey, top3: string) => string;
    faq2Q: (city: string, cat: GuideCategoryKey) => string;
    faq2A: (city: string, cat: GuideCategoryKey, neighborhoods: string) => string;
    faq3Q: (city: string, cat: GuideCategoryKey) => string;
    faq3A: (city: string, cat: GuideCategoryKey) => string;
  }
> = {
  en: {
    authorName: 'Moroccan Mate Editorial',
    authorRole: 'Local Travel Desk',
    catLabel: {
      food: 'Restaurants',
      sleep: 'Riads & Hotels',
      'things-to-do': 'Things to Do',
      shopping: 'Shopping & Souks',
    },
    titleTpl: (n, city, cat) => {
      if (cat === 'food') return `${n} Best Restaurants in ${city}`;
      if (cat === 'sleep') return `${n} Best Riads & Hotels in ${city}`;
      if (cat === 'things-to-do') return `${n} Best Things to Do in ${city}`;
      return `${n} Best Shops & Souks in ${city}`;
    },
    seoTitleTpl: (n, city, cat) => {
      if (cat === 'food') return `${n} Best Restaurants in ${city}`;
      if (cat === 'sleep') return `${n} Best Stays & Riads in ${city}`;
      if (cat === 'things-to-do') return `${n} Best Things to Do in ${city}`;
      return `${n} Best Shops & Souks in ${city}`;
    },
    seoDescTpl: (n, city, cat, sampleNames) =>
      `Discover the ${n} best ${LANG_STRINGS.en.catLabel[cat].toLowerCase()} in ${city}: ${sampleNames}. Compare areas, ratings, and local tips.`,
    deckTpl: (n, city, cat, summary) =>
      `${n} top-rated picks for ${LANG_STRINGS.en.catLabel[cat].toLowerCase()} in ${city}. ${summary}`,
    heroCaptionTpl: (city, cat) =>
      `${city} — curated guide to the top ${LANG_STRINGS.en.catLabel[cat].toLowerCase()}.`,
    jumpTitle: 'Jump to Section',
    secCompare: 'Quick Comparison Table',
    secPicks: (n, city, cat) => `Top ${n} ${LANG_STRINGS.en.catLabel[cat]} in ${city}`,
    secTips: (city) => `Practical Local Tips for ${city}`,
    secNext: (city) => `Explore More in ${city}`,
    colRank: '#',
    colPlace: 'Place',
    colArea: 'Neighborhood',
    colBestFor: 'Best For',
    colRating: 'Rating',
    factArea: 'Neighborhood',
    factBestFor: 'Best For',
    factRating: 'Guest Score',
    factTip: 'Local Tip',
    ratingUnrated: 'Curated Pick',
    ledgerTitle: (city, cat) => `${city} ${LANG_STRINGS.en.catLabel[cat]} Cheat Sheet`,
    nextLeadBrowse: 'Full Directory',
    nextLeadLinks: 'Compare all verified places, live neighborhoods, and traveler notes in',
    finderLabel: (city, cat) => `${city} ${LANG_STRINGS.en.catLabel[cat]} Finder`,
    faq1Q: (city, cat) => `What are the top ${LANG_STRINGS.en.catLabel[cat].toLowerCase()} in ${city}?`,
    faq1A: (city, cat, top3) =>
      `Standout choices for ${LANG_STRINGS.en.catLabel[cat].toLowerCase()} in ${city} include ${top3}. Each listing links to neighborhood details and traveler notes.`,
    faq2Q: (city, cat) => `Which neighborhoods in ${city} are best for ${LANG_STRINGS.en.catLabel[cat].toLowerCase()}?`,
    faq2A: (city, cat, neighborhoods) =>
      `For ${LANG_STRINGS.en.catLabel[cat].toLowerCase()} in ${city}, travelers most often base themselves around ${neighborhoods} for easy walking access and strong variety.`,
    faq3Q: (city, cat) => `How do I plan and budget for ${LANG_STRINGS.en.catLabel[cat].toLowerCase()} in ${city}?`,
    faq3A: (city, cat) =>
      `Always check opening hours and local pricing in MAD before visiting. Booking ahead helps for popular ${LANG_STRINGS.en.catLabel[cat].toLowerCase()} in ${city}, especially on weekends and holidays.`,
  },
  fr: {
    authorName: 'Rédaction Moroccan Mate',
    authorRole: 'Équipe Voyage Locale',
    catLabel: {
      food: 'Restaurants',
      sleep: 'Riads & Hôtels',
      'things-to-do': 'Choses à Faire',
      shopping: 'Boutiques & Souks',
    },
    titleTpl: (n, city, cat) => {
      if (cat === 'food') return `Les ${n} Meilleurs Restaurants à ${city}`;
      if (cat === 'sleep') return `Les ${n} Meilleurs Riads & Hôtels à ${city}`;
      if (cat === 'things-to-do') return `Top ${n} des Choses à Faire à ${city}`;
      return `Top ${n} des Boutiques & Souks à ${city}`;
    },
    seoTitleTpl: (n, city, cat) => {
      if (cat === 'food') return `Top ${n} Restaurants à ${city}`;
      if (cat === 'sleep') return `Top ${n} Riads & Hôtels à ${city}`;
      if (cat === 'things-to-do') return `Top ${n} Activités à ${city}`;
      return `Top ${n} Boutiques & Souks à ${city}`;
    },
    seoDescTpl: (n, city, cat, sampleNames) =>
      `Découvrez les ${n} meilleurs ${LANG_STRINGS.fr.catLabel[cat].toLowerCase()} à ${city} : ${sampleNames}. Quartiers, notes et conseils locaux.`,
    deckTpl: (n, city, cat, summary) =>
      `${n} meilleures adresses (${LANG_STRINGS.fr.catLabel[cat].toLowerCase()}) à ${city}. ${summary}`,
    heroCaptionTpl: (city, cat) =>
      `${city} — sélection des meilleurs ${LANG_STRINGS.fr.catLabel[cat].toLowerCase()}.`,
    jumpTitle: 'Aller à la section',
    secCompare: 'Tableau comparatif rapide',
    secPicks: (n, city, cat) => `Top ${n} ${LANG_STRINGS.fr.catLabel[cat]} à ${city}`,
    secTips: (city) => `Conseils pratiques à ${city}`,
    secNext: (city) => `Explorer davantage à ${city}`,
    colRank: '#',
    colPlace: 'Lieu',
    colArea: 'Quartier',
    colBestFor: 'Idéal pour',
    colRating: 'Note',
    factArea: 'Quartier',
    factBestFor: 'Idéal pour',
    factRating: 'Note voyageurs',
    factTip: 'Conseil local',
    ratingUnrated: 'Incontournable',
    ledgerTitle: (city, cat) => `Repères rapides — ${city} (${LANG_STRINGS.fr.catLabel[cat]})`,
    nextLeadBrowse: 'Annuaire complet',
    nextLeadLinks: 'Comparez toutes les adresses vérifiées et les quartiers sur',
    finderLabel: (city, cat) => `${LANG_STRINGS.fr.catLabel[cat]} à ${city}`,
    faq1Q: (city, cat) => `Quels sont les meilleurs ${LANG_STRINGS.fr.catLabel[cat].toLowerCase()} à ${city} ?`,
    faq1A: (city, cat, top3) =>
      `Parmi les meilleures options (${LANG_STRINGS.fr.catLabel[cat].toLowerCase()}) à ${city}, on retrouve ${top3}. Chaque fiche détaille le quartier et les conseils pratiques.`,
    faq2Q: (city, cat) => `Quels quartiers de ${city} privilégier pour ${LANG_STRINGS.fr.catLabel[cat].toLowerCase()} ?`,
    faq2A: (city, cat, neighborhoods) =>
      `Pour profiter au mieux de ${city}, les voyageurs choisissent surtout ${neighborhoods}, des zones faciles à parcourir et bien situées.`,
    faq3Q: (city, cat) => `Comment bien préparer son budget à ${city} ?`,
    faq3A: (city) =>
      `Vérifiez toujours les horaires et les prix en MAD à l’avance. Pour les lieux les plus prisés à ${city}, réserver tôt est recommandé le week-end.`,
  },
  es: {
    authorName: 'Redacción Moroccan Mate',
    authorRole: 'Equipo Local de Viajes',
    catLabel: {
      food: 'Restaurantes',
      sleep: 'Riads y Hoteles',
      'things-to-do': 'Qué Hacer',
      shopping: 'Tiendas y Zocos',
    },
    titleTpl: (n, city, cat) => {
      if (cat === 'food') return `Los ${n} Mejores Restaurantes en ${city}`;
      if (cat === 'sleep') return `Los ${n} Mejores Riads y Hoteles en ${city}`;
      if (cat === 'things-to-do') return `Las ${n} Mejores Cosas que Hacer en ${city}`;
      return `Las ${n} Mejores Tiendas y Zocos en ${city}`;
    },
    seoTitleTpl: (n, city, cat) => {
      if (cat === 'food') return `Top ${n} Restaurantes en ${city}`;
      if (cat === 'sleep') return `Top ${n} Hoteles y Riads en ${city}`;
      if (cat === 'things-to-do') return `Top ${n} Qué Hacer en ${city}`;
      return `Top ${n} Tiendas y Zocos en ${city}`;
    },
    seoDescTpl: (n, city, cat, sampleNames) =>
      `Descubre los ${n} mejores ${LANG_STRINGS.es.catLabel[cat].toLowerCase()} en ${city}: ${sampleNames}. Barrios, puntuaciones y consejos.`,
    deckTpl: (n, city, _cat, summary) =>
      `${n} mejores opciones en ${city}. ${summary}`,
    heroCaptionTpl: (city, cat) =>
      `${city} — guía de ${LANG_STRINGS.es.catLabel[cat].toLowerCase()}.`,
    jumpTitle: 'Ir a la sección',
    secCompare: 'Tabla comparativa rápida',
    secPicks: (n, city, cat) => `Top ${n} ${LANG_STRINGS.es.catLabel[cat]} en ${city}`,
    secTips: (city) => `Consejos locales para ${city}`,
    secNext: (city) => `Explorar más en ${city}`,
    colRank: '#',
    colPlace: 'Lugar',
    colArea: 'Barrio',
    colBestFor: 'Ideal para',
    colRating: 'Nota',
    factArea: 'Barrio',
    factBestFor: 'Ideal para',
    factRating: 'Valoración',
    factTip: 'Consejo local',
    ratingUnrated: 'Imprescindible',
    ledgerTitle: (city, cat) => `Resumen práctico — ${city} (${LANG_STRINGS.es.catLabel[cat]})`,
    nextLeadBrowse: 'Directorio completo',
    nextLeadLinks: 'Compara todos los sitios verificados y barrios en',
    finderLabel: (city, cat) => `${LANG_STRINGS.es.catLabel[cat]} en ${city}`,
    faq1Q: (city, cat) => `¿Cuáles son los mejores ${LANG_STRINGS.es.catLabel[cat].toLowerCase()} en ${city}?`,
    faq1A: (city, cat, top3) =>
      `Entre las opciones destacadas en ${city} se encuentran ${top3}. Cada enlace abre la ficha con barrio y consejos.`,
    faq2Q: (city, cat) => `¿Qué barrios de ${city} convienen más?`,
    faq2A: (city, _cat, neighborhoods) =>
      `Las zonas más prácticas en ${city} para moverse a pie y elegir bien son ${neighborhoods}.`,
    faq3Q: (city) => `¿Cómo planificar tu visita y presupuesto en ${city}?`,
    faq3A: (city) =>
      `Consulta los horarios y precios en MAD antes de ir y reserva con antelación los fines de semana en ${city}.`,
  },
  de: {
    authorName: 'Moroccan Mate Redaktion',
    authorRole: 'Lokales Reiseteam',
    catLabel: {
      food: 'Restaurants',
      sleep: 'Riads & Hotels',
      'things-to-do': 'Aktivitäten',
      shopping: 'Shops & Souks',
    },
    titleTpl: (n, city, cat) => {
      if (cat === 'food') return `Die ${n} besten Restaurants in ${city}`;
      if (cat === 'sleep') return `Die ${n} besten Riads & Hotels in ${city}`;
      if (cat === 'things-to-do') return `Top ${n} Aktivitäten in ${city}`;
      return `Top ${n} Shops & Souks in ${city}`;
    },
    seoTitleTpl: (n, city, cat) => {
      if (cat === 'food') return `Top ${n} Restaurants in ${city}`;
      if (cat === 'sleep') return `Top ${n} Hotels & Riads in ${city}`;
      if (cat === 'things-to-do') return `Top ${n} Aktivitäten in ${city}`;
      return `Top ${n} Shops & Souks in ${city}`;
    },
    seoDescTpl: (n, city, cat, sampleNames) =>
      `Die ${n} besten ${LANG_STRINGS.de.catLabel[cat]} in ${city}: ${sampleNames}. Viertel, Bewertungen und lokale Tipps.`,
    deckTpl: (n, city, cat, summary) =>
      `${n} Top-Tipps für ${LANG_STRINGS.de.catLabel[cat]} in ${city}. ${summary}`,
    heroCaptionTpl: (city, cat) =>
      `${city} — Guide zu den besten ${LANG_STRINGS.de.catLabel[cat]}.`,
    jumpTitle: 'Zum Abschnitt springen',
    secCompare: 'Schnellvergleich',
    secPicks: (n, city, cat) => `Top ${n} ${LANG_STRINGS.de.catLabel[cat]} in ${city}`,
    secTips: (city) => `Praktische Tipps für ${city}`,
    secNext: (city) => `Mehr in ${city} entdecken`,
    colRank: '#',
    colPlace: 'Ort',
    colArea: 'Viertel',
    colBestFor: 'Ideal für',
    colRating: 'Wertung',
    factArea: 'Viertel',
    factBestFor: 'Ideal für',
    factRating: 'Bewertung',
    factTip: 'Geheimtipp',
    ratingUnrated: 'Highlight',
    ledgerTitle: (city, cat) => `Kurzübersicht — ${city} (${LANG_STRINGS.de.catLabel[cat]})`,
    nextLeadBrowse: 'Komplettes Verzeichnis',
    nextLeadLinks: 'Alle geprüften Orte und Viertel findest du im',
    finderLabel: (city, cat) => `${city} ${LANG_STRINGS.de.catLabel[cat]} Finder`,
    faq1Q: (city, cat) => `Was sind die besten ${LANG_STRINGS.de.catLabel[cat]} in ${city}?`,
    faq1A: (city, _cat, top3) =>
      `Besonders empfehlenswert in ${city} sind ${top3}. Jeder Eintrag verlinkt direkt auf die Detailseite.`,
    faq2Q: (city) => `Welche Viertel in ${city} sind besonders gut gelegen?`,
    faq2A: (city, _cat, neighborhoods) =>
      `Beliebte Viertel in ${city} mit guter Auswahl und kurzen Wegen sind ${neighborhoods}.`,
    faq3Q: (city) => `Wie plane ich Besuch und Budget in ${city}?`,
    faq3A: (city) =>
      `Prüfe Öffnungszeiten und Preise in MAD vorab und reserviere für beliebte Adressen in ${city} frühzeitig.`,
  },
  ar: {
    authorName: 'فريق Moroccan Mate',
    authorRole: 'دليل السفر المحلي',
    catLabel: {
      food: 'مطاعم',
      sleep: 'رياضات وفنادق',
      'things-to-do': 'أنشطة وتجارب',
      shopping: 'تسوق وأسواق',
    },
    titleTpl: (n, city, cat) => {
      if (cat === 'food') return `أفضل ${n} مطاعم في ${city}`;
      if (cat === 'sleep') return `أفضل ${n} رياضات وفنادق في ${city}`;
      if (cat === 'things-to-do') return `أفضل ${n} أنشطة في ${city}`;
      return `أفضل ${n} أماكن تسوق وأسواق في ${city}`;
    },
    seoTitleTpl: (n, city, cat) => {
      if (cat === 'food') return `أفضل ${n} مطاعم في ${city}`;
      if (cat === 'sleep') return `أفضل ${n} فنادق ورياضات في ${city}`;
      if (cat === 'things-to-do') return `أفضل ${n} أنشطة في ${city}`;
      return `أفضل ${n} متاجر وأسواق في ${city}`;
    },
    seoDescTpl: (n, city, cat, sampleNames) =>
      `اكتشف أفضل ${n} ${LANG_STRINGS.ar.catLabel[cat]} في ${city}: ${sampleNames}. الأحياء والتقييمات ونصائح محلية.`,
    deckTpl: (n, city, _cat, summary) =>
      `أفضل ${n} اختيارات في ${city}. ${summary}`,
    heroCaptionTpl: (city, cat) =>
      `${city} — دليل أفضل ${LANG_STRINGS.ar.catLabel[cat]}.`,
    jumpTitle: 'انتقل إلى القسم',
    secCompare: 'جدول مقارنة سريع',
    secPicks: (n, city, cat) => `أفضل ${n} ${LANG_STRINGS.ar.catLabel[cat]} في ${city}`,
    secTips: (city) => `نصائح عملية في ${city}`,
    secNext: (city) => `استكشف المزيد في ${city}`,
    colRank: '#',
    colPlace: 'المكان',
    colArea: 'الحي',
    colBestFor: 'مناسب لـ',
    colRating: 'التقييم',
    factArea: 'الحي',
    factBestFor: 'مناسب لـ',
    factRating: 'التقييم',
    factTip: 'نصيحة محلية',
    ratingUnrated: 'معلم بارز',
    ledgerTitle: (city, cat) => `ملخص سريع — ${city} (${LANG_STRINGS.ar.catLabel[cat]})`,
    nextLeadBrowse: 'الدليل الكامل',
    nextLeadLinks: 'قارن كل الأماكن الموثقة والأحياء عبر',
    finderLabel: (city, cat) => `دليل ${LANG_STRINGS.ar.catLabel[cat]} في ${city}`,
    faq1Q: (city, cat) => `ما هي أفضل ${LANG_STRINGS.ar.catLabel[cat]} في ${city}؟`,
    faq1A: (city, _cat, top3) =>
      `من أبرز الخيارات في ${city}: ${top3}. كل مكان مرتبط بصفحة معلومات مفصلة.`,
    faq2Q: (city) => `ما هي أفضل الأحياء في ${city}؟`,
    faq2A: (city, _cat, neighborhoods) =>
      `من أفضل المناطق المريحة والقريبة من أهم المعالم في ${city}: ${neighborhoods}.`,
    faq3Q: (city) => `كيف أخطط للميزانية والزيارة في ${city}؟`,
    faq3A: (city) =>
      `تحقق دائماً من أوقات العمل والأسعار بالدرهم المغربي (MAD) مسبقاً، واحجز مبكراً في عطلة نهاية الأسبوع في ${city}.`,
  },
};

const LOCALIZED_CITY_NAMES: Record<string, Record<AppLanguage, string>> = {
  marrakech: { en: 'Marrakech', fr: 'Marrakech', es: 'Marrakech', de: 'Marrakesch', ar: 'مراكش' },
  agadir: { en: 'Agadir', fr: 'Agadir', es: 'Agadir', de: 'Agadir', ar: 'أكادير' },
  fes: { en: 'Fès', fr: 'Fès', es: 'Fez', de: 'Fès', ar: 'فاس' },
  tangier: { en: 'Tangier', fr: 'Tanger', es: 'Tánger', de: 'Tanger', ar: 'طنجة' },
  casablanca: { en: 'Casablanca', fr: 'Casablanca', es: 'Casablanca', de: 'Casablanca', ar: 'الدار البيضاء' },
  essaouira: { en: 'Essaouira', fr: 'Essaouira', es: 'Esauira', de: 'Essaouira', ar: 'الصويرة' },
  chefchaouen: { en: 'Chefchaouen', fr: 'Chefchaouen', es: 'Chefchaouen', de: 'Chefchaouen', ar: 'شفشاون' },
  rabat: { en: 'Rabat', fr: 'Rabat', es: 'Rabat', de: 'Rabat', ar: 'الرباط' },
};

const LOCALIZED_COPY: Record<
  Exclude<AppLanguage, 'en'>,
  {
    seoFallbackTail: string;
    introSummary: (n: number, city: string, cat: GuideCategoryKey) => string;
    introContext: (n: number, city: string, cat: GuideCategoryKey, areas: string) => string;
    itemBestFor: Record<GuideCategoryKey, string>;
    itemHighlight: (
      rank: string,
      name: string,
      city: string,
      area: string,
      cat: GuideCategoryKey,
      rating?: number
    ) => string;
    itemTip: Record<GuideCategoryKey, string>;
    cityTips: (city: string, cat: GuideCategoryKey, areas: string) => Array<{
      label: string;
      value: string;
      detail: string;
    }>;
    seoKeywords: (n: number, city: string, catLabel: string) => string[];
  }
> = {
  fr: {
    seoFallbackTail: 'Comparez les quartiers, notes et conseils pratiques sur Moroccan Mate.',
    introSummary: (n, city, cat) => {
      if (cat === 'food') return `Les ${n} tables les plus appréciées à ${city}, des adresses locales aux terrasses panoramiques.`;
      if (cat === 'sleep') return `Les ${n} meilleurs riads et hôtels à ${city}, sélectionnés pour leur emplacement et les avis voyageurs.`;
      if (cat === 'things-to-do') return `Les ${n} visites et expériences incontournables à ${city} pour organiser votre séjour.`;
      return `Les ${n} boutiques, ateliers et souks vérifiés à ${city} pour l’artisanat local.`;
    },
    introContext: (n, city, cat, areas) => {
      const catText = LANG_STRINGS.fr.catLabel[cat].toLowerCase();
      return `Ce guide rassemble les ${n} meilleures adresses (${catText}) à ${city} selon les avis voyageurs et les guides de référence, notamment autour de ${areas}. Utilisez le tableau comparatif ci-dessous pour comparer les quartiers ; les adresses présentes sur notre site incluent un lien vers leur fiche complète.`;
    },
    itemBestFor: {
      food: 'Cuisine locale & ambiance',
      sleep: 'Séjour confortable & bien situé',
      'things-to-do': 'Visite incontournable',
      shopping: 'Artisanat & cadeaux locaux',
    },
    itemHighlight: (rank, name, city, area, cat, rating) => {
      const ratingNote = rating && rating > 0 ? ` avec une note de ${rating.toFixed(1)}/5` : '';
      if (cat === 'food') {
        return `Classé n°${rank} de notre sélection à ${city}, ${name} se trouve dans le secteur de ${area}${ratingNote}. Ouvrez la fiche détaillée pour consulter le menu, l’ambiance et les infos pratiques.`;
      }
      if (cat === 'sleep') {
        return `Classé n°${rank} à ${city}, ${name} est situé à ${area}${ratingNote}. Consultez la fiche complète pour vérifier l’accès, le confort et les tarifs par nuit.`;
      }
      if (cat === 'things-to-do') {
        return `Numéro ${rank} à voir à ${city}, ${name} se situe vers ${area}${ratingNote}. Consultez la fiche pour planifier la durée de visite et le meilleur moment de la journée.`;
      }
      return `Numéro ${rank} de notre sélection shopping à ${city}, ${name} vous attend dans le quartier de ${area}${ratingNote}. Consultez la fiche pour repérer l’adresse exacte avant votre passage.`;
    },
    itemTip: {
      food: 'Arrivez un peu tôt ou réservez le week-end.',
      sleep: 'Vérifiez l’accès taxi ou navette depuis l’aéroport.',
      'things-to-do': 'Privilégiez le matin pour éviter la foule et la chaleur.',
      shopping: 'Gardez un peu de liquide en MAD pour les petits achats.',
    },
    cityTips: (city, cat, areas) => [
      {
        label: 'Meilleurs quartiers',
        value: areas,
        detail: `Des secteurs pratiques à ${city} pour regrouper vos visites à pied.`,
      },
      {
        label: 'Meilleur moment',
        value: cat === 'food' ? 'Déjeuner ou coucher du soleil' : 'Matinée (09h00 – 11h30)',
        detail: 'Moins d’attente et lumière plus agréable.',
      },
      {
        label: 'Budget & paiement',
        value: 'Dirham marocain (MAD)',
        detail: 'Les cartes sont acceptées dans les grands hôtels et restaurants, moins dans les petits souks.',
      },
      {
        label: 'Réservation',
        value: cat === 'sleep' || cat === 'food' ? 'Recommandée le week-end' : 'Vérifiez les horaires avant de partir',
        detail: `Les adresses populaires à ${city} se remplissent vite en haute saison.`,
      },
    ],
    seoKeywords: (n, city, catLabel) => [
      `top ${n} ${catLabel.toLowerCase()} ${city}`,
      `guide voyage ${city}`,
      `${catLabel.toLowerCase()} à ${city}`,
      'voyage Maroc',
    ],
  },
  es: {
    seoFallbackTail: 'Compara barrios, valoraciones y consejos prácticos en Moroccan Mate.',
    introSummary: (n, city, cat) => {
      if (cat === 'food') return `Los ${n} mejores lugares para comer en ${city}, desde cocina tradicional hasta terrazas con vistas.`;
      if (cat === 'sleep') return `Los ${n} mejores riads y hoteles en ${city}, elegidos por su ubicación y opiniones.`;
      if (cat === 'things-to-do') return `Las ${n} visitas y experiencias imprescindibles en ${city} para organizar tu ruta.`;
      return `Las ${n} mejores tiendas, talleres y zocos verificados en ${city} para artesanía local.`;
    },
    introContext: (n, city, cat, areas) => {
      const catText = LANG_STRINGS.es.catLabel[cat].toLowerCase();
      return `Esta guía reúne las ${n} mejores opciones (${catText}) en ${city} según viajeros y guías de referencia, en zonas como ${areas}. Usa la tabla comparativa para elegir barrio; los sitios incluidos en nuestro directorio enlazan a su ficha completa.`;
    },
    itemBestFor: {
      food: 'Cocina local y ambiente',
      sleep: 'Estancia cómoda y céntrica',
      'things-to-do': 'Visita imprescindible',
      shopping: 'Artesanía y recuerdos locales',
    },
    itemHighlight: (rank, name, city, area, cat, rating) => {
      const ratingNote = rating && rating > 0 ? ` con una puntuación de ${rating.toFixed(1)}/5` : '';
      if (cat === 'food') {
        return `En el puesto #${rank} en ${city}, ${name} está en la zona de ${area}${ratingNote}. Abre la ficha para consultar el menú, el horario y los consejos del barrio.`;
      }
      if (cat === 'sleep') {
        return `En el puesto #${rank} en ${city}, ${name} se ubica en ${area}${ratingNote}. Consulta la ficha completa para revisar servicios, ubicación y precios por noche.`;
      }
      if (cat === 'things-to-do') {
        return `Número ${rank} que visitar en ${city}, ${name} se encuentra en ${area}${ratingNote}. Revisa la ficha para planificar cuánto tiempo dedicarle y cómo llegar.`;
      }
      return `Número ${rank} para compras en ${city}, ${name} está en ${area}${ratingNote}. Abre su ficha para ver la dirección exacta antes de ir.`;
    },
    itemTip: {
      food: 'Llega pronto o reserva con antelación los fines de semana.',
      sleep: 'Confirma el punto exacto de llegada en taxi o traslado.',
      'things-to-do': 'Visita por la mañana para evitar calor y colas.',
      shopping: 'Lleva algo de efectivo en MAD para compras pequeñas.',
    },
    cityTips: (city, cat, areas) => [
      {
        label: 'Mejores zonas',
        value: areas,
        detail: `Barrios prácticos en ${city} para moverse a pie entre varios puntos.`,
      },
      {
        label: 'Mejor horario',
        value: cat === 'food' ? 'Mediodía o atardecer' : 'Por la mañana (09:00 – 11:30)',
        detail: 'Más tranquilidad y mejor luz para fotos.',
      },
      {
        label: 'Moneda y pago',
        value: 'Dírham marroquí (MAD)',
        detail: 'Conviene llevar efectivo en zocos y pequeños comercios.',
      },
      {
        label: 'Planificación',
        value: cat === 'sleep' || cat === 'food' ? 'Reserva en temporada alta' : 'Confirma horarios antes de salir',
        detail: `Los lugares más populares de ${city} suelen llenarse rápido.`,
      },
    ],
    seoKeywords: (n, city, catLabel) => [
      `top ${n} ${catLabel.toLowerCase()} ${city}`,
      `guía de viaje ${city}`,
      `qué ver en ${city}`,
      'viajar a Marruecos',
    ],
  },
  de: {
    seoFallbackTail: 'Vergleiche Viertel, Bewertungen und lokale Tipps auf Moroccan Mate.',
    introSummary: (n, city, cat) => {
      if (cat === 'food') return `Die ${n} besten Restaurants in ${city} – von marokkanischer Küche bis zur Dachterrasse.`;
      if (cat === 'sleep') return `Die ${n} besten Riads und Hotels in ${city}, ausgewählt nach Lage und Bewertungen.`;
      if (cat === 'things-to-do') return `Die ${n} wichtigsten Sehenswürdigkeiten und Erlebnisse in ${city} auf einen Blick.`;
      return `Die ${n} besten Shops, Ateliers und Souks in ${city} für echtes Handwerk.`;
    },
    introContext: (n, city, cat, areas) => {
      const catText = LANG_STRINGS.de.catLabel[cat];
      return `Dieser Guide bündelt die ${n} besten Adressen (${catText}) in ${city} laut Reiseempfehlungen und Bewertungen, rund um ${areas}. Nutze die Vergleichstabelle für den schnellen Überblick; gelistete Orte auf unserer Seite sind direkt verlinkt.`;
    },
    itemBestFor: {
      food: 'Lokale Küche & Atmosphäre',
      sleep: 'Komfort & gute Lage',
      'things-to-do': 'Top-Sehenswürdigkeit',
      shopping: 'Handwerk & Mitbringsel',
    },
    itemHighlight: (rank, name, city, area, cat, rating) => {
      const ratingNote = rating && rating > 0 ? ` mit ${rating.toFixed(1)}/5 Punkten` : '';
      if (cat === 'food') {
        return `Platz ${rank} in ${city}: ${name} liegt im Viertel ${area}${ratingNote}. Öffne die Detailseite für Speisekarte, Öffnungszeiten und Hinweise.`;
      }
      if (cat === 'sleep') {
        return `Platz ${rank} in ${city}: ${name} befindet sich in ${area}${ratingNote}. Prüfe auf der Detailseite Lage, Ausstattung und Preise pro Nacht.`;
      }
      if (cat === 'things-to-do') {
        return `Platz ${rank} in ${city}: ${name} liegt im Bereich ${area}${ratingNote}. Auf der Detailseite findest du praktische Tipps zur Besuchszeit.`;
      }
      return `Platz ${rank} zum Einkaufen in ${city}: ${name} findest du in ${area}${ratingNote}. Die Detailseite hilft dir beim Finden der genauen Adresse.`;
    },
    itemTip: {
      food: 'Am Wochenende rechtzeitig kommen oder vorab reservieren.',
      sleep: 'Anfahrt und Treffpunkt für das Taxi vorher klären.',
      'things-to-do': 'Morgens ist es meist ruhiger und angenehmer.',
      shopping: 'Für kleinere Käufe etwas Bargeld in MAD mitnehmen.',
    },
    cityTips: (city, cat, areas) => [
      {
        label: 'Beste Viertel',
        value: areas,
        detail: `Gut gelegene Gegenden in ${city} mit kurzen Wegen.`,
      },
      {
        label: 'Beste Tageszeit',
        value: cat === 'food' ? 'Mittag oder Sonnenuntergang' : 'Vormittag (09:00 – 11:30)',
        detail: 'Weniger Andrang und angenehmes Licht.',
      },
      {
        label: 'Bezahlung',
        value: 'Marokkanischer Dirham (MAD)',
        detail: 'In großen Hotels und Restaurants oft Karte, im Souk meist bar.',
      },
      {
        label: 'Reservierung',
        value: cat === 'sleep' || cat === 'food' ? 'Frühzeitig sinnvoll' : 'Öffnungszeiten vorab prüfen',
        detail: `Beliebte Orte in ${city} sind in der Hauptsaison schnell ausgebucht.`,
      },
    ],
    seoKeywords: (n, city, catLabel) => [
      `top ${n} ${catLabel} ${city}`,
      `Reiseführer ${city}`,
      `${city} Tipps`,
      'Marokko Reise',
    ],
  },
  ar: {
    seoFallbackTail: 'قارن الأحياء والتقييمات والنصائح العملية على Moroccan Mate.',
    introSummary: (n, city, cat) => {
      if (cat === 'food') return `أفضل ${n} مطاعم موثقة في ${city} بين المطبخ المغربي الأصيل والتراسات المطلة.`;
      if (cat === 'sleep') return `أفضل ${n} رياضات وفنادق في ${city} مختارة حسب الموقع وتقييمات المسافرين.`;
      if (cat === 'things-to-do') return `أفضل ${n} أنشطة ومعالم تستحق الزيارة في ${city} لتنظيم رحلتك بسهولة.`;
      return `أفضل ${n} متاجر وأسواق موثقة في ${city} لشراء الحرف التقليدية والهدايا.`;
    },
    introContext: (n, city, cat, areas) => {
      const catText = LANG_STRINGS.ar.catLabel[cat];
      return `يجمع هذا الدليل أفضل ${n} اختيارات (${catText}) في ${city} وفق توصيات المسافرين وأدلة السفر المعروفة، خصوصاً حول ${areas}. استخدم جدول المقارنة لاختيار الحي المناسب، وستجد رابط الصفحة التفصيلية للأماكن المتوفرة في دليلنا.`;
    },
    itemBestFor: {
      food: 'مأكولات محلية وأجواء مميزة',
      sleep: 'إقامة مريحة وموقع مناسب',
      'things-to-do': 'معلم أساسي للزيارة',
      shopping: 'صناعات تقليدية وهدايا',
    },
    itemHighlight: (rank, name, city, area, cat, rating) => {
      const ratingNote = rating && rating > 0 ? ` بتقييم ${rating.toFixed(1)}/5` : '';
      if (cat === 'food') {
        return `في المرتبة ${rank} في ${city}، يقع ${name} في حي ${area}${ratingNote}. افتح الصفحة التفصيلية للاطلاع على القائمة ومعلومات الزيارة.`;
      }
      if (cat === 'sleep') {
        return `في المرتبة ${rank} في ${city}، يقع ${name} في منطقة ${area}${ratingNote}. راجع الصفحة الكاملة للاطلاع على الموقع والأسعار والخدمات.`;
      }
      if (cat === 'things-to-do') {
        return `في المرتبة ${rank} في ${city}، يوجد ${name} بالقرب من ${area}${ratingNote}. راجع التفاصيل لاختيار أفضل وقت للزيارة ومدة الجولة.`;
      }
      return `في المرتبة ${rank} للتسوق في ${city}، ستجد ${name} في حي ${area}${ratingNote}. افتح الصفحة للتعرف على الموقع بدقة قبل الزيارة.`;
    },
    itemTip: {
      food: 'يفضل الحجز المسبق في عطلة نهاية الأسبوع.',
      sleep: 'تحقق من نقطة وصول سيارة الأجرة مسبقاً.',
      'things-to-do': 'الزيارة صباحاً أفضل لتجنب الزحام والحرارة.',
      shopping: 'احتفظ بمبلغ نقدي بالدرهم المغربي للمشتريات الصغيرة.',
    },
    cityTips: (city, cat, areas) => [
      {
        label: 'أفضل الأحياء',
        value: areas,
        detail: `مناطق مريحة في ${city} للتنقل بسهولة بين الأماكن.`,
      },
      {
        label: 'أفضل وقت للزيارة',
        value: cat === 'food' ? 'الغداء أو وقت الغروب' : 'الصباح (09:00 – 11:30)',
        detail: 'ازدحام أقل وإضاءة أجمل.',
      },
      {
        label: 'الدفع والعملة',
        value: 'الدرهم المغربي (MAD)',
        detail: 'البطاقة مقبولة غالباً في الفنادق والمطاعم الكبيرة، والنقد أفضل في الأسواق.',
      },
      {
        label: 'الحجز والتخطيط',
        value: cat === 'sleep' || cat === 'food' ? 'ينصح بالحجز المبكر' : 'تحقق من أوقات العمل مسبقاً',
        detail: `تمتلئ الأماكن الشهيرة في ${city} سريعاً في المواسم السياحية.`,
      },
    ],
    seoKeywords: (n, city, catLabel) => [
      `أفضل ${n} ${catLabel} في ${city}`,
      `دليل السفر إلى ${city}`,
      `السياحة في ${city}`,
      'السفر إلى المغرب',
    ],
  },
};

function trimToBudget(text: string, maxLen: number): string {
  const clean = text.replace(/\s+/g, ' ').trim();
  if (clean.length <= maxLen) return clean;
  const sliced = clean.slice(0, maxLen);
  const lastSpace = sliced.lastIndexOf(' ');
  const cut = lastSpace > Math.floor(maxLen * 0.6) ? sliced.slice(0, lastSpace) : sliced;
  return cut.replace(/[\s,;:\-–—/|]+$/, '').trim();
}

function buildLocalizedContent(spec: CityGuideSpec, lang: AppLanguage): LocalizedArticleContent {
  const s = LANG_STRINGS[lang];
  const cityLabel = LOCALIZED_CITY_NAMES[spec.cityId]?.[lang] || spec.cityName;
  const count = spec.items.length;
  const sampleNames = spec.items
    .slice(0, 3)
    .map((i) => i.name)
    .join(', ');
  const neighborhoods = Array.from(new Set(spec.items.map((i) => i.neighborhood).filter(Boolean)))
    .slice(0, 4)
    .join(', ');
  const localizedCopy = lang === 'en' ? null : LOCALIZED_COPY[lang];

  const yearSuffix = lang === 'en' && spec.yearTag ? ` (${spec.yearTag})` : '';
  const seoTitle = trimToBudget(`${s.seoTitleTpl(count, cityLabel, spec.category)}${yearSuffix}`, 56);
  const rawSeoDesc =
    lang === 'en' && spec.seoDescriptionOverride
      ? spec.seoDescriptionOverride
      : s.seoDescTpl(count, cityLabel, spec.category, sampleNames);
  const seoFallbackTail =
    localizedCopy?.seoFallbackTail ??
    'Explore maps, hours & real local picks on Moroccan Mate.';
  const seoDescription =
    rawSeoDesc.length < 95
      ? trimToBudget(`${rawSeoDesc} ${seoFallbackTail}`, 152)
      : trimToBudget(rawSeoDesc, 155);

  const introSummary = localizedCopy
    ? localizedCopy.introSummary(count, cityLabel, spec.category)
    : spec.introSummary;
  const introContext = localizedCopy
    ? localizedCopy.introContext(count, cityLabel, spec.category, neighborhoods || cityLabel)
    : spec.introContext;

  const localizedItems = spec.items.map((item, idx) => {
    const rank = String(idx + 1);
    if (!localizedCopy) return item;
    return {
      ...item,
      bestFor: localizedCopy.itemBestFor[spec.category],
      highlight: localizedCopy.itemHighlight(
        rank,
        item.name,
        cityLabel,
        item.neighborhood,
        spec.category,
        item.rating
      ),
      tip: localizedCopy.itemTip[spec.category],
    };
  });

  const blocks: ArticleBlock[] = [
    {
      type: 'paragraph',
      segments: [{ type: 'text', text: introContext }],
    },
    {
      type: 'jump-nav',
      title: s.jumpTitle,
      items: [
        { label: s.secCompare, targetId: 'quick-comparison' },
        { label: s.secPicks(count, cityLabel, spec.category), targetId: 'top-picks' },
        { label: s.secTips(cityLabel), targetId: 'local-tips' },
        { label: s.secNext(cityLabel), targetId: 'explore-more' },
      ],
    },
    {
      type: 'heading',
      id: 'quick-comparison',
      index: '01',
      text: s.secCompare,
    },
    {
      type: 'comparison-table',
      columns: [
        s.colRank,
        s.colPlace,
        s.colArea,
        s.colBestFor,
        localizedItems.every((i) => !i.rating || i.rating <= 0) &&
        localizedItems.some((i) => Boolean(i.tableMeta)) &&
        lang === 'en'
          ? 'Hours & Payment'
          : s.colRating,
      ],
      rows: localizedItems.map((item, idx) => ({
        cells: [
          String(idx + 1),
          { label: item.name, targetId: `pick-${idx + 1}` },
          item.neighborhood,
          item.bestFor,
          item.rating && item.rating > 0
            ? `${item.rating.toFixed(1)}/5`
            : lang === 'en' && item.tableMeta
              ? item.tableMeta
              : s.ratingUnrated,
        ],
      })),
    },
    {
      type: 'heading',
      id: 'top-picks',
      index: '02',
      text: s.secPicks(count, cityLabel, spec.category),
    },
  ];

  localizedItems.forEach((item, idx) => {
    const rank = String(idx + 1);
    const unlinkedMapsUrl = !item.ref
      ? `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
          item.address
            ? `${item.name}, ${item.address}`
            : `${item.name}, ${item.neighborhood}, ${spec.cityName}, Morocco`
        )}`
      : undefined;
    blocks.push({
      type: 'subheading',
      id: `pick-${rank}`,
      rank,
      text: item.name,
      subtitle: `${item.neighborhood} · ${item.bestFor}`,
      ...(item.ref
        ? { ref: item.ref }
        : {
            ...(item.address ? { address: item.address } : {}),
            mapsUrl: unlinkedMapsUrl,
          }),
    });
    blocks.push({
      type: 'paragraph',
      segments: [{ type: 'text', text: item.highlight }],
    });
    blocks.push({
      type: 'quick-facts',
      items: [
        { label: s.factArea, value: item.neighborhood },
        { label: s.factBestFor, value: item.bestFor },
        {
          label:
            item.rating && item.rating > 0
              ? s.factRating
              : lang === 'en' && item.tableMeta
                ? 'Hours & Payment'
                : s.factRating,
          value:
            item.rating && item.rating > 0
              ? `${item.rating.toFixed(1)} / 5`
              : lang === 'en' && item.tableMeta
                ? item.tableMeta
                : s.ratingUnrated,
        },
        { label: s.factTip, value: item.tip },
      ],
    });
    if (item.ref) {
      blocks.push({
        type: 'place-dispatch',
        ref: item.ref,
        note: item.tip,
        compact: true,
      });
    }
  });

  blocks.push({
    type: 'heading',
    id: 'local-tips',
    index: '03',
    text: s.secTips(cityLabel),
  });
  blocks.push({
    type: 'field-ledger',
    title: s.ledgerTitle(cityLabel, spec.category),
    tone: 'neutral',
    rows: localizedCopy
      ? localizedCopy.cityTips(cityLabel, spec.category, neighborhoods || cityLabel)
      : spec.cityTips,
  });

  blocks.push({
    type: 'heading',
    id: 'explore-more',
    index: '04',
    text: s.secNext(cityLabel),
  });
  blocks.push({
    type: 'bullet-list',
    items: [
      ...(['food', 'sleep', 'things-to-do', 'shopping'] as const).map((cat) => ({
        lead: s.catLabel[cat],
        segments: [
          { type: 'text' as const, text: `${s.nextLeadLinks} ` },
          {
            type: 'finder' as const,
            label: s.finderLabel(cityLabel, cat),
            city: spec.cityId,
            category: cat,
          },
          { type: 'text' as const, text: '.' },
        ],
      })),
      ...(lang === 'en' && spec.relatedGuides
        ? spec.relatedGuides.map((g) => ({
            lead: g.lead,
            segments: [{ type: 'blog' as const, label: g.label, slug: g.slug }],
          }))
        : []),
    ],
  });

  const faqs =
    lang === 'en' && spec.extraFaqs && spec.extraFaqs.length >= 3
      ? spec.extraFaqs
      : [
          {
            question: s.faq1Q(cityLabel, spec.category),
            answer: s.faq1A(cityLabel, spec.category, sampleNames),
          },
          {
            question: s.faq2Q(cityLabel, spec.category),
            answer: s.faq2A(cityLabel, spec.category, neighborhoods || cityLabel),
          },
          {
            question: s.faq3Q(cityLabel, spec.category),
            answer: s.faq3A(cityLabel, spec.category),
          },
        ];

  const seoKeywords = localizedCopy
    ? localizedCopy.seoKeywords(count, cityLabel, s.catLabel[spec.category])
    : [
        `best ${spec.category === 'food' ? 'restaurants' : spec.category === 'sleep' ? 'hotels and riads' : spec.category === 'things-to-do' ? 'things to do' : 'shopping'} in ${cityLabel}`,
        `${cityLabel} travel guide`,
        `${cityLabel} top ${count}`,
        'Morocco travel tips',
      ];

  return {
    title:
      lang === 'en' && spec.yearTag
        ? `${s.titleTpl(count, cityLabel, spec.category)} (${spec.yearTag})`
        : s.titleTpl(count, cityLabel, spec.category),
    deck: s.deckTpl(count, cityLabel, spec.category, introSummary),
    seoTitle,
    seoDescription,
    seoKeywords,
    authorName: s.authorName,
    authorRole: s.authorRole,
    kickerCityLabel: cityLabel,
    heroCaption: s.heroCaptionTpl(cityLabel, spec.category),
    blocks,
    faqs,
  };
}

export function buildCityTop10Article(spec: CityGuideSpec): BlogArticle {
  return {
    slug: spec.slug,
    issueNumber: spec.issueNumber,
    desk: spec.desk || DESK_BY_CATEGORY[spec.category],
    cityId: spec.cityId,
    publishedAt: spec.publishedAt,
    readTimeMinutes: spec.readTimeMinutes,
    heroImageKey: spec.heroImageKey,
    featured: spec.cityId === 'marrakech' && spec.category === 'sleep',
    linkedPlaces: spec.items
      .map((item) => item.ref)
      .filter((ref): ref is PlaceRef => Boolean(ref)),
    featuredRestaurants: spec.items.map((item) => item.name),
    translations: {
      en: buildLocalizedContent(spec, 'en'),
      fr: buildLocalizedContent(spec, 'fr'),
      es: buildLocalizedContent(spec, 'es'),
      de: buildLocalizedContent(spec, 'de'),
      ar: buildLocalizedContent(spec, 'ar'),
    },
  };
}
