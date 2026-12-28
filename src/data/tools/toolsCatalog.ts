import type { AppLanguage } from '../../utils/localeRouting';
import type { ToolSlug } from './toolsData';

export interface ToolFaqItem {
  question: string;
  answer: string;
}

export interface ToolLocalizedMeta {
  title: string;
  shortLabel: string;
  kicker: string;
  summary: string;
  seoTitle: string;
  seoDescription: string;
  faqs: ToolFaqItem[];
}

export interface ToolRelatedLink {
  to: string;
  localize?: boolean;
  labels: Record<AppLanguage, string>;
}

export interface ToolDefinition {
  slug: ToolSlug;
  path: string;
  lastUpdated: string;
  relatedBlogSlug: string;
  relatedLinks: ToolRelatedLink[];
  meta: Record<AppLanguage, ToolLocalizedMeta>;
}

export const TOOLS_HUB_LAST_UPDATED = '2026-12-27';

export const TOOLS_HUB_META: Record<AppLanguage, ToolLocalizedMeta> = {
  en: {
    title: 'Morocco Money & Shopping Calculators',
    shortLabel: 'Tools',
    kicker: 'Interactive Calculators',
    summary:
      'Dirham exchange & ATM fees, tipping amounts, and fair souk counter-offers.',
    seoTitle: 'Morocco Tools: MAD Converter, Tipping & Haggling Calculator',
    seoDescription:
      'Free interactive calculators for Morocco: Dirham exchange & ATM fee calculator, tipping guide in MAD, and souk haggling counter-offer checker.',
    faqs: [
      {
        question: 'Where do I find Morocco train, bus, and taxi routes?',
        answer:
          'All city taxis and intercity transport (ONCF trains, Al Boraq, CTM buses, and grand taxis) live together inside Move Around Morocco so everything about getting around is in one place.',
      },
      {
        question: 'Where are the Morocco packing, plug, water, and etiquette guides?',
        answer:
          'Reading guides such as power plugs, tap water safety, dress code, SIM/eSIM, hammam etiquette, and Agadir beach weather live inside the Guides section of the Blog.',
      },
    ],
  },
  fr: {
    title: 'Calculateurs Argent & Shopping Maroc',
    shortLabel: 'Outils',
    kicker: 'Calculateurs Interactifs',
    summary:
      'Conversion du dirham et frais DAB, pourboires justes et contre-offres au souk.',
    seoTitle: 'Outils Maroc : Convertisseur MAD, Pourboires & Marchandage',
    seoDescription:
      'Calculateurs interactifs gratuits pour le Maroc : convertisseur dirham et frais DAB, calculateur de pourboires et prix juste au souk.',
    faqs: [
      {
        question: 'Où trouver les trains ONCF, bus CTM et taxis ?',
        answer:
          'Tous les transports (taxis urbains, trains ONCF, Al Boraq, bus CTM et grands taxis) sont regroupés dans Move Around Morocco.',
      },
      {
        question: 'Où lire les guides prises, eau, tenue et météo ?',
        answer:
          'Tous les articles pratiques (prises européennes, eau du robinet, tenue, SIM/eSIM, hammam et météo d’Agadir) se trouvent dans la rubrique Guides du Blog.',
      },
    ],
  },
  es: {
    title: 'Calculadoras de Dinero y Compras en Marruecos',
    shortLabel: 'Herramientas',
    kicker: 'Calculadoras Interactivas',
    summary:
      'Cambio de dírham y comisiones ATM, propinas justas y contraofertas en el zoco.',
    seoTitle: 'Herramientas Marruecos: Dírham, Propinas y Regateo',
    seoDescription:
      'Calculadoras gratuitas para Marruecos: conversor de dírham y cajeros ATM, calculadora de propinas y regateo justo en el zoco.',
    faqs: [
      {
        question: '¿Dónde ver trenes ONCF, buses CTM y taxis?',
        answer:
          'Todo el transporte (taxis urbanos, trenes ONCF, Al Boraq, buses CTM y grand taxi) está reunido en Move Around Morocco.',
      },
      {
        question: '¿Dónde están las guías de enchufes, agua, ropa y clima?',
        answer:
          'Las guías de lectura (enchufes europeos, agua del grifo, ropa, SIM/eSIM, hammam y clima de Agadir) están en la categoría Guías del Blog.',
      },
    ],
  },
  de: {
    title: 'Marokko Geld- & Shopping-Rechner',
    shortLabel: 'Tools',
    kicker: 'Interaktive Rechner',
    summary:
      'Dirham-Kurs & ATM-Gebühren, Trinkgeld-Beträge und faire Gegenangebote im Souk.',
    seoTitle: 'Marokko Tools: Dirham, Trinkgeld & Souk-Rechner',
    seoDescription:
      'Kostenlose interaktive Rechner für Marokko: Dirham-Wechselkurs & ATM-Gebühren, Trinkgeldrechner und Fair-Price-Rechner für den Souk.',
    faqs: [
      {
        question: 'Wo finde ich ONCF-Züge, CTM-Busse und Taxis?',
        answer:
          'Alle Verkehrsinfos (Stadttaxis, ONCF-Züge, Al Boraq, CTM-Busse und Grand Taxis) findest du gebündelt in Move Around Morocco.',
      },
      {
        question: 'Wo stehen die Guides zu Steckdosen, Wasser, Kleidung und Wetter?',
        answer:
          'Alle Text-Guides zu Adaptern, Leitungswasser, Kleidung, SIM/eSIM, Hammam und Agadir-Wetter findest du in der Kategorie Ratgeber im Blog.',
      },
    ],
  },
  ar: {
    title: 'حاسبات المال والتسوق في المغرب',
    shortLabel: 'الأدوات',
    kicker: 'حاسبات تفاعلية',
    summary:
      'تحويل الدرهم ورسوم الصراف الآلي، حساب البقشيش، والسعر العادل في السوق.',
    seoTitle: 'أدوات المغرب: محول الدرهم وحاسبة البقشيش والمساومة',
    seoDescription:
      'حاسبات مجانية للمغرب: محول الدرهم ورسوم السحب من الصراف، حاسبة البقشيش، وحاسبة السعر العادل في السوق التقليدي.',
    faqs: [
      {
        question: 'أين أجد قطارات ONCF وحافلات CTM وسيارات الأجرة؟',
        answer: 'جميع وسائل النقل داخل المدن وبين المدن مجمعة في قسم Move Around Morocco.',
      },
      {
        question: 'أين أقرأ أدلة القوابس والماء والملابس والطقس؟',
        answer: 'جميع الأدلة النصية متوفرة داخل قسم الأدلة في المدونة.',
      },
    ],
  },
};

export const TOOL_DEFINITIONS: ToolDefinition[] = [
  {
    slug: 'dirham-converter',
    path: '/tools/dirham-converter',
    lastUpdated: '2026-12-27',
    relatedBlogSlug: 'morocco-money-atm-tipping-souk-bargaining-guide',
    relatedLinks: [
      {
        to: '/tools/tipping-calculator',
        localize: true,
        labels: {
          en: 'Tipping Calculator',
          fr: 'Calculateur de pourboires',
          es: 'Calculadora de propinas',
          de: 'Trinkgeldrechner',
          ar: 'حاسبة البقشيش',
        },
      },
      {
        to: '/tools/haggle-calculator',
        localize: true,
        labels: {
          en: 'Souk Haggling Calculator',
          fr: 'Calculateur de marchandage',
          es: 'Calculadora de regateo',
          de: 'Souk-Handelsrechner',
          ar: 'حاسبة المساومة',
        },
      },
      {
        to: '/blog/morocco-money-atm-tipping-souk-bargaining-guide',
        localize: true,
        labels: {
          en: 'Money & Bargaining Guide',
          fr: 'Guide argent & marchandage',
          es: 'Guía de dinero y regateo',
          de: 'Geld- & Handels-Guide',
          ar: 'دليل المال والمساومة',
        },
      },
    ],
    meta: {
      en: {
        title: 'Morocco Dirham (MAD) Converter & ATM Fee Calculator',
        shortLabel: 'Dirham & ATM',
        kicker: 'Money Calculator',
        summary:
          'Check MAD exchange rates, compare real Moroccan ATM fees, avoid DCC markups, and see where cash vs card works.',
        seoTitle: 'Morocco Dirham Converter & ATM Fee Calculator (MAD)',
        seoDescription:
          'Convert EUR, USD, GBP to Moroccan Dirham (MAD), calculate real ATM withdrawal fees in Morocco, and check cash vs card rules.',
        faqs: [
          {
            question: 'What are typical ATM fees in Morocco for foreign cards?',
            answer:
              'Major Moroccan banks (Attijariwafa, BMCE Bank of Africa, Banque Populaire) usually charge 30–35 MAD per foreign withdrawal (often capped at 2,000 MAD). Always select MAD and decline DCC conversion.',
          },
          {
            question: 'Can I pay by card in Moroccan souks and taxis?',
            answer:
              'No for taxis, street snacks, and most medina stalls—carry small cash bills and coins (5, 10, 20, 50 MAD). Supermarkets, malls, hotels, and modern restaurants accept Visa and Mastercard.',
          },
        ],
      },
      fr: {
        title: 'Convertisseur Dirham Marocain (MAD) & Frais DAB',
        shortLabel: 'Dirham & DAB',
        kicker: 'Calculateur Argent',
        summary:
          'Vérifiez le taux du dirham, calculez les vrais frais de retrait DAB au Maroc et sachez où la carte passe.',
        seoTitle: 'Convertisseur Dirham Maroc (MAD) & Frais DAB',
        seoDescription:
          'Convertissez EUR, USD, GBP en dirhams marocains (MAD), calculez les frais de retrait DAB au Maroc et comparez espèces vs carte.',
        faqs: [
          {
            question: 'Quels sont les frais de retrait DAB au Maroc ?',
            answer:
              'Comptez souvent 30 à 35 MAD par retrait étranger (plafond fréquent de 2 000 MAD). Refusez toujours la conversion en euros et choisissez MAD.',
          },
          {
            question: 'Peut-on payer par carte dans les souks et taxis au Maroc ?',
            answer:
              'Non pour les taxis, snacks et la plupart des échoppes de la médina : gardez des petites coupures et pièces. Les supermarchés, hôtels et restaurants modernes acceptent Visa et Mastercard.',
          },
        ],
      },
      es: {
        title: 'Conversor de Dírham Marroquí (MAD) y Comisiones ATM',
        shortLabel: 'Dírham y ATM',
        kicker: 'Calculadora Dinero',
        summary:
          'Consulta el cambio del dírham, calcula las comisiones reales en cajeros de Marruecos y revisa dónde aceptan tarjeta.',
        seoTitle: 'Conversor Dírham Marroquí (MAD) y Comisiones ATM',
        seoDescription:
          'Convierte EUR, USD y GBP a dírham marroquí (MAD), calcula comisiones de cajeros y revisa pago en efectivo frente a tarjeta.',
        faqs: [
          {
            question: '¿Cuánto cobran los cajeros en Marruecos?',
            answer:
              'Los principales bancos cobran entre 30 y 35 MAD por retirada. Rechaza siempre la conversión dinámica y elige MAD.',
          },
          {
            question: '¿Se puede pagar con tarjeta en zocos y taxis?',
            answer:
              'No en taxis, puestos callejeros y la mayoría de tiendas de la medina: lleva billetes pequeños y monedas. Los supermercados, hoteles y restaurantes modernos sí aceptan tarjeta.',
          },
        ],
      },
      de: {
        title: 'Marokko Dirham-Rechner (MAD) & ATM-Gebühren',
        shortLabel: 'Dirham & ATM',
        kicker: 'Geldrechner',
        summary:
          'Prüfe den Dirham-Kurs, berechne echte ATM-Gebühren in Marokko und sieh auf einen Blick, wo Kartenzahlung klappt.',
        seoTitle: 'Dirham-Rechner Marokko (MAD) & ATM-Gebühren',
        seoDescription:
          'Rechne EUR, USD und GBP in MAD um, berechne echte Geldautomaten-Gebühren in Marokko und prüfe Bargeld vs. Karte.',
        faqs: [
          {
            question: 'Wie hoch sind ATM-Gebühren in Marokko?',
            answer:
              'Große Banken verlangen meist 30–35 MAD pro Abhebung (häufig bis 2.000 MAD Limit). Immer in MAD abrechnen lassen.',
          },
          {
            question: 'Kann man im Souk und Taxi mit Karte zahlen?',
            answer:
              'In Taxis, an Streetfood-Ständen und in den meisten Souk-Läden nein — nimm kleine Scheine und Münzen mit. Supermärkte, Hotels und moderne Restaurants akzeptieren Visa und Mastercard.',
          },
        ],
      },
      ar: {
        title: 'محول الدرهم المغربي (MAD) وحاسبة رسوم الصراف الآلي',
        shortLabel: 'الدرهم والصراف',
        kicker: 'حاسبة المال',
        summary:
          'تحقق من سعر صرف الدرهم، واحسب رسوم السحب من الصرافات المغربية، وقارن الدفع نقداً مقابل البطاقة.',
        seoTitle: 'محول الدرهم المغربي (MAD) وحاسبة رسوم السحب',
        seoDescription:
          'حوّل اليورو والدولار والجنيه إلى الدرهم المغربي واحسب رسوم الصراف الآلي في المغرب.',
        faqs: [
          {
            question: 'كم رسوم السحب من الصراف الآلي في المغرب؟',
            answer:
              'تفرض البنوك الكبرى غالباً 30 إلى 35 درهماً لكل سحب. اختر دائماً السحب بالدرهم المغربي وارفض التحويل الفوري.',
          },
          {
            question: 'هل يمكن الدفع بالبطاقة في الأسواق وسيارات الأجرة؟',
            answer:
              'لا في سيارات الأجرة والأكشاك الصغيرة؛ احتفظ بأوراق نقدية صغيرة وعملات معدنية. تقبل المتاجر الكبرى والفنادق والمطاعم الحديثة البطاقات.',
          },
        ],
      },
    },
  },
  {
    slug: 'tipping-calculator',
    path: '/tools/tipping-calculator',
    lastUpdated: '2026-12-27',
    relatedBlogSlug: 'morocco-money-atm-tipping-souk-bargaining-guide',
    relatedLinks: [
      {
        to: '/tools/dirham-converter',
        localize: true,
        labels: {
          en: 'Dirham & ATM Calculator',
          fr: 'Convertisseur Dirham & DAB',
          es: 'Conversor Dírham y ATM',
          de: 'Dirham- & ATM-Rechner',
          ar: 'محول الدرهم والصراف',
        },
      },
      {
        to: '/tools/haggle-calculator',
        localize: true,
        labels: {
          en: 'Souk Haggling Calculator',
          fr: 'Calculateur de marchandage',
          es: 'Calculadora de regateo',
          de: 'Souk-Handelsrechner',
          ar: 'حاسبة المساومة',
        },
      },
      {
        to: '/blog/morocco-money-atm-tipping-souk-bargaining-guide',
        localize: true,
        labels: {
          en: 'Money & Bargaining Guide',
          fr: 'Guide argent & marchandage',
          es: 'Guía de dinero y regateo',
          de: 'Geld- & Handels-Guide',
          ar: 'دليل المال والمساومة',
        },
      },
    ],
    meta: {
      en: {
        title: 'Morocco Tipping Calculator (Cafés, Riads, Guides & Drivers)',
        shortLabel: 'Tipping',
        kicker: 'Tip Calculator',
        summary:
          'Calculate fair tips in Moroccan Dirhams (MAD) for cafés, restaurants, riad staff, drivers, guides, hammams, and taxis.',
        seoTitle: 'Morocco Tipping Calculator (Cafés, Riads, Guides)',
        seoDescription:
          'Find out how much to tip in Morocco in MAD for cafés, restaurants, riads, licensed guides, drivers, hammams, and porters.',
        faqs: [
          {
            question: 'How much do you tip in Moroccan cafés and restaurants?',
            answer:
              'At casual cafés leave 2–5 MAD in coins. At restaurants leave 8–10% in cash, or 10–15% at fine dining spots when service is not included.',
          },
          {
            question: 'How much should you tip riad staff, guides, and drivers?',
            answer:
              'Typical guidelines are 30–50 MAD per night for riad staff, 150–250 MAD per day for a licensed guide, and 100–150 MAD per day for a private driver.',
          },
        ],
      },
      fr: {
        title: 'Calculateur de Pourboires au Maroc (Cafés, Riads & Guides)',
        shortLabel: 'Pourboires',
        kicker: 'Calculateur',
        summary:
          'Calculez le juste pourboire en dirhams (MAD) pour les cafés, restaurants, riads, guides, chauffeurs, hammams et taxis.',
        seoTitle: 'Calculateur de Pourboires Maroc (MAD)',
        seoDescription:
          'Calculez facilement le pourboire adapté au Maroc : cafés, restaurants, personnel de riad, guides, chauffeurs et hammams.',
        faqs: [
          {
            question: 'Combien donner au café ou au restaurant au Maroc ?',
            answer:
              'Au café, 2 à 5 MAD. Au restaurant, 8 à 10 % en espèces sur la table (ou 10–15 % dans un établissement gastronomique).',
          },
          {
            question: 'Combien donner au personnel d’un riad, à un guide ou un chauffeur ?',
            answer:
              'Comptez en moyenne 30 à 50 MAD par nuit pour le riad, 150 à 250 MAD par jour pour un guide officiel et 100 à 150 MAD par jour pour un chauffeur privé.',
          },
        ],
      },
      es: {
        title: 'Calculadora de Propinas en Marruecos (Cafés, Riads y Guías)',
        shortLabel: 'Propinas',
        kicker: 'Calculadora',
        summary:
          'Calcula cuánto dejar de propina en dírhams (MAD) en cafés, restaurantes, riads, guías, conductores y hammams.',
        seoTitle: 'Calculadora de Propinas en Marruecos (MAD)',
        seoDescription:
          'Descubre cuánto dejar de propina en Marruecos en cafés, restaurantes, riads, guías turísticos, conductores y hammams.',
        faqs: [
          {
            question: '¿Cuánta propina se deja en cafés y restaurantes?',
            answer: '2–5 MAD en cafés y entre el 8% y el 10% en restaurantes (10–15% en alta cocina).',
          },
          {
            question: '¿Cuánto dejar al riad, guía y conductor?',
            answer: 'Lo habitual es 30–50 MAD por noche para el riad, 150–250 MAD al día para un guía oficial y 100–150 MAD al día para un conductor privado.',
          },
        ],
      },
      de: {
        title: 'Marokko Trinkgeldrechner (Cafés, Riads, Guides & Fahrer)',
        shortLabel: 'Trinkgeld',
        kicker: 'Rechner',
        summary:
          'Berechne faires Trinkgeld in Dirham (MAD) für Cafés, Restaurants, Riad-Teams, Guides, Fahrer, Hammams und Taxis.',
        seoTitle: 'Trinkgeldrechner Marokko (MAD)',
        seoDescription:
          'Wie viel Trinkgeld gibt man in Marokko? Finde faire MAD-Beträge für Cafés, Restaurants, Riads, Fahrer und Guides.',
        faqs: [
          {
            question: 'Wie viel Trinkgeld ist in Cafés und Restaurants üblich?',
            answer: 'Im Café 2–5 MAD, im Restaurant 8–10 % in bar (in gehobenen Lokalen 10–15 %).',
          },
          {
            question: 'Wie viel Trinkgeld für Riad-Team, Guide und Fahrer?',
            answer: 'Üblich sind 30–50 MAD pro Nacht im Riad, 150–250 MAD pro Tag für einen lizenzierten Guide und 100–150 MAD pro Tag für einen privaten Fahrer.',
          },
        ],
      },
      ar: {
        title: 'حاسبة البقشيش في المغرب (المقاهي والرياضات والمرشدون)',
        shortLabel: 'البقشيش',
        kicker: 'حاسبة',
        summary:
          'احسب قيمة البقشيش المناسبة بالدرهم في المقاهي والمطاعم والرياضات ومع المرشدين والسائقين والحمام التقليدي.',
        seoTitle: 'حاسبة البقشيش في المغرب (MAD)',
        seoDescription:
          'تعرف على قيمة البقشيش المناسبة بالدرهم في المغرب للمقاهي والمطاعم والرياضات والمرشدين والسائقين.',
        faqs: [
          {
            question: 'كم البقشيش المناسب في المقاهي والمطاعم؟',
            answer: 'في المقاهي 2 إلى 5 دراهم، وفي المطاعم 8% إلى 10% نقداً (10–15% للمطاعم الراقية).',
          },
          {
            question: 'كم يُعطى لطاقم الرياض والمرشد والسائق؟',
            answer: 'عادةً 30–50 درهماً لليلة لطاقم الرياض، و150–250 درهماً لليوم للمرشد المرخص، و100–150 درهماً لليوم للسائق الخاص.',
          },
        ],
      },
    },
  },
  {
    slug: 'haggle-calculator',
    path: '/tools/haggle-calculator',
    lastUpdated: '2026-12-27',
    relatedBlogSlug: 'morocco-money-atm-tipping-souk-bargaining-guide',
    relatedLinks: [
      {
        to: '/things/agadir/souk-el-had',
        localize: false,
        labels: {
          en: 'Souk El Had (Agadir)',
          fr: 'Souk El Had (Agadir)',
          es: 'Souk El Had (Agadir)',
          de: 'Souk El Had (Agadir)',
          ar: 'سوق الأحد (أكادير)',
        },
      },
      {
        to: '/place/agadir/shopping/cooperative-forestiere-tighanimine-argan-souss',
        localize: false,
        labels: {
          en: 'Tighanimine Argan Cooperative',
          fr: 'Coopérative Tighanimine Argan',
          es: 'Cooperativa Tighanimine Argán',
          de: 'Tighanimine Argan-Kooperative',
          ar: 'تعاونية تغانمين للأركان',
        },
      },
      {
        to: '/blog/agadir-taghazout-paradise-valley-argan-oil-guide',
        localize: true,
        labels: {
          en: 'Agadir & Argan Oil Guide',
          fr: 'Guide Agadir & huile d’argan',
          es: 'Guía de Agadir y argán',
          de: 'Agadir- & Arganöl-Guide',
          ar: 'دليل أكادير وزيت الأركان',
        },
      },
    ],
    meta: {
      en: {
        title: 'Moroccan Souk Haggling & Fair Price Calculator',
        shortLabel: 'Souk Haggling',
        kicker: 'Price Calculator',
        summary:
          'Enter a seller’s asking price and item type to calculate a polite opening counter-offer, fair final band, and real argan oil checks.',
        seoTitle: 'Moroccan Souk Haggling & Fair Price Calculator',
        seoDescription:
          'Calculate fair counter-offers for leather, ceramics, rugs, spices, and real argan oil prices in Moroccan souks.',
        faqs: [
          {
            question: 'What is a fair starting offer in a Moroccan souk?',
            answer:
              'In tourist medina souks, opening around 35–50% of the first asking price on crafts and meeting around 50–65% is common. Stay friendly and smile.',
          },
          {
            question: 'What is the real price of pure argan oil in Agadir?',
            answer:
              'Certified cooperatives usually charge 90–160 MAD per 100 ml for pure cosmetic oil and 130–220 MAD per 250 ml for roasted culinary oil.',
          },
        ],
      },
      fr: {
        title: 'Calculateur de Marchandage au Souk & Prix Juste',
        shortLabel: 'Marchandage',
        kicker: 'Calculateur Prix',
        summary:
          'Entrez le prix annoncé pour obtenir une contre-offre respectueuse, une fourchette juste et les repères de l’huile d’argan.',
        seoTitle: 'Calculateur Prix Juste & Marchandage au Souk Maroc',
        seoDescription:
          'Calculez des contre-offres justes pour babouches, tapis, céramique, épices et huile d’argan au Maroc.',
        faqs: [
          {
            question: 'Quelle contre-offre proposer au souk ?',
            answer:
              'Dans les souks touristiques, commencez vers 35–50 % du prix annoncé et concluez autour de 50–65 %.',
          },
          {
            question: 'Quel est le vrai prix de l’huile d’argan pure à Agadir ?',
            answer:
              'Les coopératives certifiées vendent l’huile cosmétique pure environ 90–160 MAD les 100 ml et l’huile alimentaire torréfiée 130–220 MAD les 250 ml.',
          },
        ],
      },
      es: {
        title: 'Calculadora de Regateo y Precio Justo en el Zoco',
        shortLabel: 'Regateo',
        kicker: 'Calculadora Precio',
        summary:
          'Introduce el precio que te piden para calcular una contraoferta amable, el rango justo y precios reales de argán.',
        seoTitle: 'Calculadora de Regateo en Marruecos (Precio Justo)',
        seoDescription:
          'Calcula contraofertas justas para cuero, cerámica, alfombras, especias y aceite de argán auténtico en Marruecos.',
        faqs: [
          {
            question: '¿Cómo empezar a regatear en el zoco?',
            answer: 'Ofrece un 35–50% del primer precio en zonas turísticas para cerrar cerca del 50–65%.',
          },
          {
            question: '¿Cuál es el precio real del aceite de argán puro en Agadir?',
            answer: 'En cooperativas certificadas cuesta unos 90–160 MAD por 100 ml (cosmético) y 130–220 MAD por 250 ml (culinario tostado).',
          },
        ],
      },
      de: {
        title: 'Souk-Handelsrechner & Fair-Price-Check Marokko',
        shortLabel: 'Handeln',
        kicker: 'Preisrechner',
        summary:
          'Gib den genannten Preis ein für ein freundliches Gegenangebot, realistische Zielpreise und Arganöl-Richtwerte.',
        seoTitle: 'Souk-Handelsrechner Marokko: Faire Preise berechnen',
        seoDescription:
          'Berechne faire Gegenangebote für Leder, Keramik, Teppiche, Gewürze und echtes Arganöl in Marokko.',
        faqs: [
          {
            question: 'Wie hoch sollte das erste Gegenangebot sein?',
            answer: 'In touristischen Souks oft 35–50 % des ersten Preises; realistischer Abschluss meist bei 50–65 %.',
          },
          {
            question: 'Was kostet echtes Arganöl in Agadir?',
            answer: 'Zertifizierte Kooperativen verlangen rund 90–160 MAD für 100 ml Kosmetiköl und 130–220 MAD für 250 ml geröstetes Speiseöl.',
          },
        ],
      },
      ar: {
        title: 'حاسبة المساومة والسعر العادل في السوق المغربي',
        shortLabel: 'المساومة',
        kicker: 'حاسبة السعر',
        summary:
          'أدخل السعر المطلوب لتحصل على عرض مقابل مناسب ونطاق سعر عادل مع فحص سعر زيت الأركان الحقيقي.',
        seoTitle: 'حاسبة المساومة والسعر العادل في السوق المغربي',
        seoDescription:
          'احسب السعر العادل للبلغة والخزف والزرابي والتوابل وزيت الأركان الأصلي في المغرب.',
        faqs: [
          {
            question: 'ما العرض الأول المناسب عند المساومة؟',
            answer: 'في الأسواق السياحية يبدأ كثيرون بنسبة 35%–50% للوصول إلى سعر نهائي يقارب 50%–65%.',
          },
          {
            question: 'كم سعر زيت الأركان الأصلي في أكادير؟',
            answer: 'تبيعه التعاونيات المعتمدة غالباً بسعر 90–160 درهماً لـ 100 مل للتجميل، و130–220 درهماً لـ 250 مل للأكل.',
          },
        ],
      },
    },
  },
];

export function getToolBySlug(slug: string | undefined | null): ToolDefinition | undefined {
  if (!slug) return undefined;
  const clean = slug.toLowerCase().trim();
  return TOOL_DEFINITIONS.find((t) => t.slug === clean);
}
