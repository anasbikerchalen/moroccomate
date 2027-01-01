import type { AppLanguage } from '../../../utils/localeRouting';

export interface FilterPanelCopy {
  title: string;
  refinePrefix: (category: string) => string;
  placesMatch: (count: number) => string;
  closeAria: string;
  amenitiesHeading: string;
  typeVibeHeading: string;
  budgetHeading: string;
  travelStyleHeading: string;
  minRatingHeading: string;
  anyRating: string;
  ratingAbove: (score: number) => string;
  anyShort: string;
  resetAll: string;
  showMatches: (count: number) => string;
  budgetFree: string;
  budgetLow: string;
  budgetMid: string;
  budgetHigh: string;
  budgetLowSleep: string;
  budgetMidSleep: string;
  budgetHighSleep: string;
  sleepAmenities: {
    pool: string;
    ac: string;
    workspace: string;
    rooftop: string;
    breakfast: string;
    family: string;
    accessible: string;
    quiet: string;
  };
  sleepVibes: {
    riad: string;
    hotel: string;
    desertCamp: string;
    kasbah: string;
    coastal: string;
    mountain: string;
    luxury: string;
    hiddenGem: string;
  };
}

export const FILTER_PANEL_I18N: Record<AppLanguage, FilterPanelCopy> = {
  en: {
    title: 'Personalize Results',
    refinePrefix: (cat) => `Refine ${cat} selection`,
    placesMatch: (count) => `${count} places match`,
    closeAria: 'Close filters',
    amenitiesHeading: 'Must-Have Amenities',
    typeVibeHeading: 'Property Type & Vibe',
    budgetHeading: 'Budget Tier',
    travelStyleHeading: 'Travel Style',
    minRatingHeading: 'Minimum Rating',
    anyRating: 'Any Rating',
    ratingAbove: (score) => `${score}★ & above`,
    anyShort: 'Any',
    resetAll: 'Reset All',
    showMatches: (count) => `Show ${count} Matches`,
    budgetFree: 'Free Access',
    budgetLow: 'Budget ($)',
    budgetMid: 'Balanced ($$)',
    budgetHigh: 'Luxury ($$$)',
    budgetLowSleep: '< 800 MAD',
    budgetMidSleep: '800–1,800 MAD',
    budgetHighSleep: '> 1,800 MAD',
    sleepAmenities: {
      pool: 'Swimming Pool',
      ac: 'Air Conditioning',
      workspace: 'Workspace / Desk',
      rooftop: 'Rooftop Terrace',
      breakfast: 'Breakfast Included',
      family: 'Family & Kids',
      accessible: 'Step-Free Access',
      quiet: 'Quiet Courtyard',
    },
    sleepVibes: {
      riad: 'Heritage Riad',
      hotel: 'Boutique Hotel',
      desertCamp: 'Desert Camp',
      kasbah: 'Ancient Kasbah',
      coastal: 'Coastal & Beach',
      mountain: 'Mountain Lodge',
      luxury: 'Luxury & 5-Star',
      hiddenGem: 'Hidden Gem',
    },
  },
  fr: {
    title: 'Affiner les résultats',
    refinePrefix: (cat) => `Filtrer ${cat}`,
    placesMatch: (count) => `${count} lieux correspondent`,
    closeAria: 'Fermer les filtres',
    amenitiesHeading: 'Équipements essentiels',
    typeVibeHeading: 'Type et ambiance',
    budgetHeading: 'Budget par nuit',
    travelStyleHeading: 'Style de voyage',
    minRatingHeading: 'Note minimale',
    anyRating: 'Toutes notes',
    ratingAbove: (score) => `${score}★ et plus`,
    anyShort: 'Toutes',
    resetAll: 'Tout réinitialiser',
    showMatches: (count) => `Voir ${count} résultats`,
    budgetFree: 'Gratuit',
    budgetLow: 'Éco ($)',
    budgetMid: 'Équilibré ($$)',
    budgetHigh: 'Luxe ($$$)',
    budgetLowSleep: '< 800 MAD',
    budgetMidSleep: '800–1 800 MAD',
    budgetHighSleep: '> 1 800 MAD',
    sleepAmenities: {
      pool: 'Piscine',
      ac: 'Climatisation',
      workspace: 'Espace de travail',
      rooftop: 'Terrasse sur le toit',
      breakfast: 'Petit-déjeuner inclus',
      family: 'Familles et enfants',
      accessible: 'Accès de plain-pied',
      quiet: 'Patio calme',
    },
    sleepVibes: {
      riad: 'Riad traditionnel',
      hotel: 'Hôtel boutique',
      desertCamp: 'Camp désert',
      kasbah: 'Kasbah historique',
      coastal: 'Côte et plage',
      mountain: 'Lodge montagne',
      luxury: 'Luxe et 5 étoiles',
      hiddenGem: 'Pépite cachée',
    },
  },
  es: {
    title: 'Personalizar resultados',
    refinePrefix: (cat) => `Filtrar ${cat}`,
    placesMatch: (count) => `${count} lugares coinciden`,
    closeAria: 'Cerrar filtros',
    amenitiesHeading: 'Servicios clave',
    typeVibeHeading: 'Tipo y ambiente',
    budgetHeading: 'Presupuesto',
    travelStyleHeading: 'Estilo de viaje',
    minRatingHeading: 'Nota mínima',
    anyRating: 'Cualquier nota',
    ratingAbove: (score) => `${score}★ o más`,
    anyShort: 'Todas',
    resetAll: 'Reiniciar todo',
    showMatches: (count) => `Ver ${count} resultados`,
    budgetFree: 'Entrada gratis',
    budgetLow: 'Económico ($)',
    budgetMid: 'Medio ($$)',
    budgetHigh: 'Lujo ($$$)',
    budgetLowSleep: '< 800 MAD',
    budgetMidSleep: '800–1.800 MAD',
    budgetHighSleep: '> 1.800 MAD',
    sleepAmenities: {
      pool: 'Piscina',
      ac: 'Aire acondicionado',
      workspace: 'Zona de trabajo',
      rooftop: 'Azotea',
      breakfast: 'Desayuno incluido',
      family: 'Familias y niños',
      accessible: 'Sin escalones',
      quiet: 'Patio tranquilo',
    },
    sleepVibes: {
      riad: 'Riad histórico',
      hotel: 'Hotel boutique',
      desertCamp: 'Campamento desierto',
      kasbah: 'Kasbah antigua',
      coastal: 'Costa y playa',
      mountain: 'Refugio montaña',
      luxury: 'Lujo y 5 estrellas',
      hiddenGem: 'Joya oculta',
    },
  },
  de: {
    title: 'Ergebnisse anpassen',
    refinePrefix: (cat) => `${cat} filtern`,
    placesMatch: (count) => `${count} Treffer`,
    closeAria: 'Filter schließen',
    amenitiesHeading: 'Wichtige Ausstattung',
    typeVibeHeading: 'Unterkunft & Stil',
    budgetHeading: 'Budget',
    travelStyleHeading: 'Reisestil',
    minRatingHeading: 'Mindestbewertung',
    anyRating: 'Alle Bewertungen',
    ratingAbove: (score) => `${score}★ und mehr`,
    anyShort: 'Alle',
    resetAll: 'Zurücksetzen',
    showMatches: (count) => `${count} Treffer zeigen`,
    budgetFree: 'Kostenlos',
    budgetLow: 'Günstig ($)',
    budgetMid: 'Mittel ($$)',
    budgetHigh: 'Luxus ($$$)',
    budgetLowSleep: '< 800 MAD',
    budgetMidSleep: '800–1.800 MAD',
    budgetHighSleep: '> 1.800 MAD',
    sleepAmenities: {
      pool: 'Pool',
      ac: 'Klimaanlage',
      workspace: 'Arbeitsplatz',
      rooftop: 'Dachterrasse',
      breakfast: 'Frühstück inkl.',
      family: 'Familien & Kinder',
      accessible: 'Barrierefrei',
      quiet: 'Ruhiger Innenhof',
    },
    sleepVibes: {
      riad: 'Traditionelles Riad',
      hotel: 'Boutique-Hotel',
      desertCamp: 'Wüstencamp',
      kasbah: 'Alte Kasbah',
      coastal: 'Küste & Strand',
      mountain: 'Berglodge',
      luxury: 'Luxus & 5 Sterne',
      hiddenGem: 'Geheimtipp',
    },
  },
  ar: {
    title: 'تخصيص النتائج',
    refinePrefix: (cat) => `تصفية ${cat}`,
    placesMatch: (count) => `${count} مكان مطابق`,
    closeAria: 'إغلاق الفلاتر',
    amenitiesHeading: 'المرافق الأساسية',
    typeVibeHeading: 'نوع الإقامة والأجواء',
    budgetHeading: 'الميزانية',
    travelStyleHeading: 'أسلوب السفر',
    minRatingHeading: 'الحد الأدنى للتقييم',
    anyRating: 'أي تقييم',
    ratingAbove: (score) => `${score}★ فأعلى`,
    anyShort: 'الكل',
    resetAll: 'إعادة ضبط الكل',
    showMatches: (count) => `عرض ${count} نتيجة`,
    budgetFree: 'دخول مجاني',
    budgetLow: 'اقتصادي ($)',
    budgetMid: 'متوسط ($$)',
    budgetHigh: 'فاخر ($$$)',
    budgetLowSleep: 'أقل من 800 درهم',
    budgetMidSleep: '800–1800 درهم',
    budgetHighSleep: 'أكثر من 1800 درهم',
    sleepAmenities: {
      pool: 'مسبح',
      ac: 'تكييف',
      workspace: 'مساحة عمل',
      rooftop: 'سطح بإطلالة',
      breakfast: 'فطور مشمول',
      family: 'عائلي ومناسب للأطفال',
      accessible: 'دخول بدون درج',
      quiet: 'فناء هادئ',
    },
    sleepVibes: {
      riad: 'رياض تقليدي',
      hotel: 'فندق بوتيك',
      desertCamp: 'مخيم صحراوي',
      kasbah: 'قصبة تاريخية',
      coastal: 'قريب من الشاطئ',
      mountain: 'نُزل جبلي',
      luxury: 'فاخر و5 نجوم',
      hiddenGem: 'كنز مخفي',
    },
  },
};
