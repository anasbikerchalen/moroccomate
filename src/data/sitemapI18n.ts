import type { AppLanguage } from '../utils/localeRouting';

export interface SitemapPageCopy {
  seoTitle: string;
  seoDescription: string;
  kicker: string;
  title: string;
  subtitle: string;
  xmlLinkLabel: string;
  stats: {
    cities: string;
    places: string;
    menus: string;
    experiences: string;
    articles: string;
  };
  searchPlaceholder: string;
  allCitiesLabel: string;
  expandAll: string;
  collapseAll: string;
  showingCities: (shown: number, total: number) => string;
  filters: {
    all: string;
    guides: string;
    food: string;
    sleep: string;
    shopping: string;
    things: string;
    blog: string;
  };
  sections: {
    coreTitle: string;
    coreSubtitle: string;
    blogTitle: string;
    citiesTitle: string;
    citiesSubtitle: string;
    browseAndIntents: string;
    foodAndMenus: string;
    staysAndMenus: string;
    shopping: string;
    thingsToDo: string;
  };
  links: {
    home: string;
    nearMe: string;
    blog: string;
    about: string;
    contact: string;
    privacy: string;
    terms: string;
    menuBadge: string;
    translatedBadge: string;
    browseCityPrefix: string;
    nearMePrefix: string;
  };
  emptyState: string;
  resetFilters: string;
  exploreCity: string;
  backToAtlas: string;
  showMore: (remaining: number) => string;
  showAllArticles: (count: number) => string;
  showFewerArticles: string;
  readJournal: string;
  searchResultsTitle: string;
}

export const SITEMAP_PAGE_I18N: Record<AppLanguage, SitemapPageCopy> = {
  en: {
    seoTitle: 'Sitemap — All Morocco Cities, Places & Guides',
    seoDescription:
      'Organized directory of every city, restaurant, menu, riad, hotel, shop, experience, and travel guide on Moroccan Mate.',
    kicker: 'Complete Directory',
    title: 'Moroccan Mate Sitemap',
    subtitle:
      'Explore every curated city guide, verified restaurant and menu, riad, boutique stay, artisan shop, and local experience organized cleanly by destination.',
    xmlLinkLabel: 'XML Sitemap (Search Engines)',
    stats: {
      cities: 'Destinations',
      places: 'Verified Places',
      menus: 'Menus',
      experiences: 'Experiences',
      articles: 'Journal Guides',
    },
    searchPlaceholder: 'Search cities, restaurants, stays, menus, or guides...',
    allCitiesLabel: 'All Cities',
    expandAll: 'Expand all cities',
    collapseAll: 'Collapse all',
    showingCities: (shown, total) =>
      shown === total ? `Showing all ${total} destinations` : `Showing ${shown} of ${total} destinations`,
    filters: {
      all: 'All Sections',
      guides: 'Browse & Guides',
      food: 'Eat & Menus',
      sleep: 'Stay & Hotels',
      shopping: 'Shopping',
      things: 'Things To Do',
      blog: 'Core & Blog',
    },
    sections: {
      coreTitle: 'Core Pages & Travel Journal',
      coreSubtitle: 'Main navigation, legal information, and editorial city guides.',
      blogTitle: 'Travel Journal Articles',
      citiesTitle: 'Destinations Across Morocco',
      citiesSubtitle: 'Organized by city, category, and verified on-site menus.',
      browseAndIntents: 'Browse & Popular Guides',
      foodAndMenus: 'Restaurants & Cafés',
      staysAndMenus: 'Riads, Resorts & Stays',
      shopping: 'Artisan Shopping & Souks',
      thingsToDo: 'Things To Do & Experiences',
    },
    links: {
      home: 'Home — Morocco Finder',
      nearMe: 'Places Near Me',
      blog: 'Travel Journal (Blog)',
      about: 'About Moroccan Mate',
      contact: 'Contact & Listing Updates',
      privacy: 'Privacy Policy',
      terms: 'Terms of Use',
      menuBadge: 'Menu',
      translatedBadge: '5 Languages',
      browseCityPrefix: 'Browse',
      nearMePrefix: 'Near Me',
    },
    emptyState: 'No cities, places, or guides matched your current filter.',
    resetFilters: 'Reset filters',
    exploreCity: 'Explore directory',
    backToAtlas: 'All destinations',
    showMore: (remaining) => `Show ${remaining} more`,
    showAllArticles: (count) => `View all ${count} journal guides`,
    showFewerArticles: 'Show fewer guides',
    readJournal: 'Open Travel Journal',
    searchResultsTitle: 'Matching Places & Guides',
  },
  fr: {
    seoTitle: 'Plan du site — Villes, Adresses & Guides au Maroc',
    seoDescription:
      'Répertoire organisé de toutes les villes, restaurants, menus, riads, hôtels, boutiques, activités et guides sur Moroccan Mate.',
    kicker: 'Répertoire Complet',
    title: 'Plan du site Moroccan Mate',
    subtitle:
      'Parcourez chaque guide de ville, restaurant et menu vérifié, riad, hôtel, boutique artisanale et activité locale classés clairement par destination.',
    xmlLinkLabel: 'Sitemap XML (Moteurs de recherche)',
    stats: {
      cities: 'Destinations',
      places: 'Adresses vérifiées',
      menus: 'Menus',
      experiences: 'Expériences',
      articles: 'Articles du journal',
    },
    searchPlaceholder: 'Rechercher une ville, un restaurant, un hôtel, un menu...',
    allCitiesLabel: 'Toutes les villes',
    expandAll: 'Tout développer',
    collapseAll: 'Tout réduire',
    showingCities: (shown, total) =>
      shown === total ? `${total} destinations affichées` : `${shown} sur ${total} destinations`,
    filters: {
      all: 'Toutes les sections',
      guides: 'Guides & Recherche',
      food: 'Restaurants & Menus',
      sleep: 'Hébergements',
      shopping: 'Shopping',
      things: 'Activités',
      blog: 'Pages & Blog',
    },
    sections: {
      coreTitle: 'Pages principales & Journal de voyage',
      coreSubtitle: 'Navigation principale, informations légales et articles éditoriaux.',
      blogTitle: 'Articles du Journal de voyage',
      citiesTitle: 'Destinations au Maroc',
      citiesSubtitle: 'Classées par ville, catégorie et menus vérifiés.',
      browseAndIntents: 'Explorer & Guides populaires',
      foodAndMenus: 'Restaurants & Cafés',
      staysAndMenus: 'Riads, Hôtels & Resorts',
      shopping: 'Shopping & Artisanat',
      thingsToDo: 'Choses à faire & Expériences',
    },
    links: {
      home: 'Accueil — Explorateur Maroc',
      nearMe: 'Adresses à proximité',
      blog: 'Journal de voyage (Blog)',
      about: 'À propos de Moroccan Mate',
      contact: 'Contact & Mises à jour',
      privacy: 'Politique de confidentialité',
      terms: "Conditions d'utilisation",
      menuBadge: 'Menu',
      translatedBadge: '5 Langues',
      browseCityPrefix: 'Explorer',
      nearMePrefix: 'À proximité',
    },
    emptyState: 'Aucune ville, adresse ou guide ne correspond à votre filtre.',
    resetFilters: 'Réinitialiser les filtres',
    exploreCity: 'Explorer la destination',
    backToAtlas: 'Toutes les destinations',
    showMore: (remaining) => `Afficher ${remaining} de plus`,
    showAllArticles: (count) => `Voir les ${count} articles du journal`,
    showFewerArticles: 'Afficher moins',
    readJournal: 'Ouvrir le Journal',
    searchResultsTitle: 'Adresses & Guides correspondants',
  },
  es: {
    seoTitle: 'Mapa del sitio — Ciudades, Lugares y Guías en Marruecos',
    seoDescription:
      'Directorio organizado de todas las ciudades, restaurantes, cartas, riads, hoteles, tiendas, experiencias y guías en Moroccan Mate.',
    kicker: 'Directorio Completo',
    title: 'Mapa del sitio de Moroccan Mate',
    subtitle:
      'Explora cada guía de ciudad, restaurante y carta verificada, riad, hotel, tienda artesanal y experiencia local organizada por destino.',
    xmlLinkLabel: 'Sitemap XML (Buscadores)',
    stats: {
      cities: 'Destinos',
      places: 'Lugares verificados',
      menus: 'Cartas y menús',
      experiences: 'Experiencias',
      articles: 'Guías del blog',
    },
    searchPlaceholder: 'Buscar ciudades, restaurantes, hoteles, cartas o guías...',
    allCitiesLabel: 'Todas las ciudades',
    expandAll: 'Expandir todo',
    collapseAll: 'Contraer todo',
    showingCities: (shown, total) =>
      shown === total ? `Mostrando los ${total} destinos` : `Mostrando ${shown} de ${total} destinos`,
    filters: {
      all: 'Todas las secciones',
      guides: 'Guías y Búsqueda',
      food: 'Comer y Cartas',
      sleep: 'Alojamientos',
      shopping: 'Compras',
      things: 'Qué Hacer',
      blog: 'Páginas y Blog',
    },
    sections: {
      coreTitle: 'Páginas principales y Diario de viaje',
      coreSubtitle: 'Navegación principal, páginas legales y artículos editoriales.',
      blogTitle: 'Artículos del Diario de viaje',
      citiesTitle: 'Destinos por Marruecos',
      citiesSubtitle: 'Organizados por ciudad, categoría y cartas verificadas.',
      browseAndIntents: 'Explorar y Guías populares',
      foodAndMenus: 'Restaurantes y Cafés',
      staysAndMenus: 'Riads, Hoteles y Resorts',
      shopping: 'Compras y Artesanía',
      thingsToDo: 'Qué Hacer y Experiencias',
    },
    links: {
      home: 'Inicio — Buscador Marruecos',
      nearMe: 'Lugares cerca de mí',
      blog: 'Diario de viaje (Blog)',
      about: 'Sobre Moroccan Mate',
      contact: 'Contacto y Actualizaciones',
      privacy: 'Política de privacidad',
      terms: 'Términos de uso',
      menuBadge: 'Carta',
      translatedBadge: '5 Idiomas',
      browseCityPrefix: 'Explorar',
      nearMePrefix: 'Cerca de mí',
    },
    emptyState: 'Ninguna ciudad, lugar o guía coincide con tu filtro actual.',
    resetFilters: 'Restablecer filtros',
    exploreCity: 'Explorar directorio',
    backToAtlas: 'Todos los destinos',
    showMore: (remaining) => `Mostrar ${remaining} más`,
    showAllArticles: (count) => `Ver las ${count} guías del diario`,
    showFewerArticles: 'Mostrar menos',
    readJournal: 'Abrir Diario de Viaje',
    searchResultsTitle: 'Lugares y Guías coincidentes',
  },
  de: {
    seoTitle: 'Sitemap — Alle Städte, Orte & Guides für Marokko',
    seoDescription:
      'Übersichtliches Verzeichnis aller Städte, Restaurants, Speisekarten, Riads, Hotels, Läden, Aktivitäten und Reiseguides auf Moroccan Mate.',
    kicker: 'Gesamtverzeichnis',
    title: 'Moroccan Mate Sitemap',
    subtitle:
      'Entdecke jeden kuratierten Stadtführer, geprüfte Restaurants und Speisekarten, Riads, Hotels, Handwerksläden und Erlebnisse übersichtlich nach Reiseziel sortiert.',
    xmlLinkLabel: 'XML-Sitemap (Suchmaschinen)',
    stats: {
      cities: 'Reiseziele',
      places: 'Geprüfte Orte',
      menus: 'Speisekarten',
      experiences: 'Erlebnisse',
      articles: 'Journal-Guides',
    },
    searchPlaceholder: 'Städte, Restaurants, Hotels, Speisekarten oder Guides filtern...',
    allCitiesLabel: 'Alle Städte',
    expandAll: 'Alle ausklappen',
    collapseAll: 'Alle einklappen',
    showingCities: (shown, total) =>
      shown === total ? `Alle ${total} Reiseziele` : `${shown} von ${total} Reisezielen`,
    filters: {
      all: 'Alle Bereiche',
      guides: 'Guides & Suche',
      food: 'Essen & Menüs',
      sleep: 'Übernachten',
      shopping: 'Shopping',
      things: 'Aktivitäten',
      blog: 'Seiten & Blog',
    },
    sections: {
      coreTitle: 'Hauptseiten & Reisejournal',
      coreSubtitle: 'Hauptnavigation, rechtliche Hinweise und redaktionelle Reiseguides.',
      blogTitle: 'Reisejournal-Artikel',
      citiesTitle: 'Reiseziele in Marokko',
      citiesSubtitle: 'Nach Stadt, Kategorie und geprüften Speisekarten geordnet.',
      browseAndIntents: 'Stöbern & Beliebte Guides',
      foodAndMenus: 'Restaurants & Cafés',
      staysAndMenus: 'Riads, Resorts & Hotels',
      shopping: 'Handwerk & Shopping',
      thingsToDo: 'Aktivitäten & Erlebnisse',
    },
    links: {
      home: 'Startseite — Marokko-Finder',
      nearMe: 'Orte in der Nähe',
      blog: 'Reisejournal (Blog)',
      about: 'Über Moroccan Mate',
      contact: 'Kontakt & Einträge',
      privacy: 'Datenschutz',
      terms: 'Nutzungsbedingungen',
      menuBadge: 'Menü',
      translatedBadge: '5 Sprachen',
      browseCityPrefix: 'Entdecken',
      nearMePrefix: 'In der Nähe',
    },
    emptyState: 'Keine Städte, Orte oder Guides entsprechen diesem Filter.',
    resetFilters: 'Filter zurücksetzen',
    exploreCity: 'Verzeichnis öffnen',
    backToAtlas: 'Alle Reiseziele',
    showMore: (remaining) => `${remaining} weitere anzeigen`,
    showAllArticles: (count) => `Alle ${count} Journal-Guides ansehen`,
    showFewerArticles: 'Weniger anzeigen',
    readJournal: 'Zum Reisejournal',
    searchResultsTitle: 'Passende Orte & Guides',
  },
  ar: {
    seoTitle: 'خريطة الموقع — جميع المدن والأماكن والأدلة بالمغرب',
    seoDescription:
      'دليل منظم لجميع المدن والمطاعم وقوائم الطعام والرياضات والفنادق والمتاجر والتجارب ومقالات السفر على Moroccan Mate.',
    kicker: 'الدليل الكامل',
    title: 'خريطة موقع Moroccan Mate',
    subtitle:
      'تصفح كل أدلة المدن والمطاعم وقوائم الطعام الموثقة والرياضات والفنادق والمتاجر التقليدية والتجارب المحلية مرتبة بوضوح حسب الوجهة.',
    xmlLinkLabel: 'خريطة XML (لمحركات البحث)',
    stats: {
      cities: 'الوجهات',
      places: 'أماكن موثقة',
      menus: 'قوائم الطعام',
      experiences: 'التجارب والأنشطة',
      articles: 'مقالات السفر',
    },
    searchPlaceholder: 'ابحث عن مدينة أو مطعم أو فندق أو قائمة طعام...',
    allCitiesLabel: 'جميع المدن',
    expandAll: 'توسيع الكل',
    collapseAll: 'طي الكل',
    showingCities: (shown, total) =>
      shown === total ? `عرض جميع الوجهات (${total})` : `عرض ${shown} من أصل ${total} وجهة`,
    filters: {
      all: 'جميع الأقسام',
      guides: 'الأدلة والتصفح',
      food: 'المطاعم والقوائم',
      sleep: 'الإقامة والفنادق',
      shopping: 'التسوق والحرف',
      things: 'الأنشطة والتجارب',
      blog: 'الأساسية والمدونة',
    },
    sections: {
      coreTitle: 'الصفحات الرئيسية ومدونة السفر',
      coreSubtitle: 'الروابط الأساسية والمعلومات القانونية وأدلة السفر التحريرية.',
      blogTitle: 'مقالات مدونة السفر',
      citiesTitle: 'الوجهات السياحية في المغرب',
      citiesSubtitle: 'مرتبة حسب المدينة والفئة وقوائم الطعام المتوفرة.',
      browseAndIntents: 'التصفح والأدلة الشائعة',
      foodAndMenus: 'المطاعم والمقاهي',
      staysAndMenus: 'الرياضات والفنادق والمنتجعات',
      shopping: 'التسوق والحرف التقليدية',
      thingsToDo: 'الأنشطة والتجارب',
    },
    links: {
      home: 'الرئيسية — مستكشف المغرب',
      nearMe: 'أماكن قريبة مني',
      blog: 'مدونة السفر',
      about: 'حول Moroccan Mate',
      contact: 'اتصل بنا وتحديث البيانات',
      privacy: 'سياسة الخصوصية',
      terms: 'شروط الاستخدام',
      menuBadge: 'القائمة',
      translatedBadge: '5 لغات',
      browseCityPrefix: 'تصفح',
      nearMePrefix: 'بالقرب مني',
    },
    emptyState: 'لا توجد مدن أو أماكن أو أدلة مطابقة لخيارات البحث الحالية.',
    resetFilters: 'إعادة ضبط الفلاتر',
    exploreCity: 'استكشاف الدليل',
    backToAtlas: 'جميع الوجهات',
    showMore: (remaining) => `عرض ${remaining} إضافية`,
    showAllArticles: (count) => `عرض جميع المقالات (${count})`,
    showFewerArticles: 'عرض أقل',
    readJournal: 'تصفح مدونة السفر',
    searchResultsTitle: 'الأماكن والأدلة المطابقة',
  },
};
