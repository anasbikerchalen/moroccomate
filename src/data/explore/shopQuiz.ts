/**
 * =========================================================================
 * SHOPPING & ARTISANS — DECISION-TREE QUIZ (4 branches)
 * =========================================================================
 * Step 1 ('shop-intent') routes travelers to what they are looking for:
 *   - shop-branch-crafts    — Crafts & Home Decor (ceramics, rugs, brass, wood)
 *   - shop-branch-gifts     — Gifts, Spices & Argan (spices, oils, souvenirs)
 *   - shop-branch-fashion   — Fashion, Leather & Jewelry (babouches, silver, caftans)
 *   - shop-branch-workshops — Workshops & Market Stroll (live artisans, souks)
 *
 * Every option matches real ShopListing fields (type, category, priceLevel,
 * pricingModel, productCategories, workshopVisitable, isVerified, shipping, tags).
 */

import type { QuizQuestion } from './questions';

import shopCeramics from '../../assets/images/quizzes/shop/shopping_quiz_ceramics.webp';
import shopSouvenirs from '../../assets/images/quizzes/shop/shopping_quiz_souvenirs.webp';
import shopLeather from '../../assets/images/quizzes/shop/shopping_quiz_leather.webp';
import shopSpices from '../../assets/images/quizzes/shop/shopping_quiz_spices.webp';
import shopLifestyleLean from '../../assets/images/quizzes/shop/shopping_lifestyle_lean.webp';
import shopLifestyleBalanced from '../../assets/images/quizzes/shop/shopping_lifestyle_balanced.webp';
import shopLifestylePremium from '../../assets/images/quizzes/shop/shopping_lifestyle_premium.webp';
import shopFallback from '../../assets/images/quizzes/shop/shopping_category_fallback.webp';
import shopCeramicsAlt from '../../assets/images/quizzes/shop/shopping_quiz_ceramics.webp';
import shopLeatherAlt from '../../assets/images/quizzes/shop/shopping_quiz_leather.webp';
import shopSouvenirsAlt from '../../assets/images/quizzes/shop/shop_quiz_souvenirs_1787154837793.webp';
import shopSpicesAlt from '../../assets/images/quizzes/shop/shopping_quiz_spices.webp';
import quizCulture from '../../assets/images/quizzes/shop/shopping_category_fallback.webp';
import quizRelaxed from '../../assets/images/quizzes/shared/quiz_relaxed_1786203315431.webp';
import quizMedina from '../../assets/images/quizzes/shared/quiz_setting_medina_1786376080492.webp';

export const SHOP_TREE_ROOT_ID = 'shop-intent';

export const SHOP_TREE_ROOT_QUESTION: QuizQuestion = {
  id: SHOP_TREE_ROOT_ID,
  question: 'What are you hoping to discover today?',
  weight: 'hard',
  options: [
    {
      id: 'shop-branch-crafts',
      label: 'Crafts & Home Decor',
      tag: 'shop-branch-crafts',
      sub: 'Hand-painted ceramics, Berber rugs, brass lanterns & woodwork',
    },
    {
      id: 'shop-branch-gifts',
      label: 'Gifts, Spices & Argan',
      tag: 'shop-branch-gifts',
      sub: 'Pure argan oil, aromatic spices, cosmetics & easy-to-pack gifts',
    },
    {
      id: 'shop-branch-fashion',
      label: 'Fashion, Leather & Jewelry',
      tag: 'shop-branch-fashion',
      sub: 'Handmade bags, babouches, silver jewelry & modern caftans',
    },
    {
      id: 'shop-branch-workshops',
      label: 'Workshops & Market Stroll',
      tag: 'shop-branch-workshops',
      sub: 'Watch master artisans at work or explore bustling local souks',
    },
  ],
};

const SHARED_PRICING_STYLE: QuizQuestion = {
  id: 'shop-pricing-style',
  question: 'How do you like to shop?',
  weight: 'strong',
  options: [
    { id: 'shop-price-fixed', label: 'Fixed Prices (No Haggling)', tag: 'fixed-price', sub: 'Clear labels, relaxed browsing & zero pressure' },
    { id: 'shop-price-souk', label: 'Classic Souk Bargaining', tag: 'negotiable', sub: 'Traditional market energy & friendly negotiation' },
    { id: 'shop-price-coop', label: 'Verified Cooperatives', tag: 'cooperative', sub: 'Fair-trade artisan guilds & authenticity seals' },
  ],
};

const SHARED_BUDGET: QuizQuestion = {
  id: 'shop-budget',
  question: 'What is your shopping budget tier?',
  weight: 'soft',
  options: [
    { id: 'shop-tier-budget', label: 'Value & Everyday', tag: 'lean', sub: 'Souk bargains & affordable keepsakes' },
    { id: 'shop-tier-mid', label: 'Curated Mid-Range', tag: 'balanced', sub: 'Quality handmade pieces at fair prices' },
    { id: 'shop-tier-premium', label: 'Boutique & Heirloom', tag: 'premium', sub: 'Designer showrooms & collector-grade craft' },
  ],
};

export const SHOP_BRANCH_QUESTIONS: Record<string, QuizQuestion[]> = {
  'shop-branch-crafts': [
    {
      id: 'shop-crafts-focus',
      question: 'Which craft catches your eye most?',
      weight: 'strong',
      options: [
        { id: 'shop-item-ceramics', label: 'Ceramics & Pottery', tag: 'ceramics', sub: 'Zellige, tagines & hand-painted bowls' },
        { id: 'shop-item-rugs', label: 'Rugs & Textiles', tag: 'rugs', sub: 'Beni Ourain, kilims & woven throws' },
        { id: 'shop-item-woodbrass', label: 'Wood, Brass & Antiques', tag: 'antiques', sub: 'Thuya wood boxes, lanterns & treasures' },
      ],
    },
    SHARED_PRICING_STYLE,
    SHARED_BUDGET,
  ],
  'shop-branch-gifts': [
    {
      id: 'shop-gifts-focus',
      question: 'What kind of gifts are you picking up?',
      weight: 'strong',
      options: [
        { id: 'shop-item-argan', label: 'Argan Oil & Beauty', tag: 'argan', sub: 'Cosmetic & culinary oil, black soap & rose water' },
        { id: 'shop-item-spices', label: 'Spices & Herbal Tea', tag: 'spices', sub: 'Ras el hanout, saffron & apothecary blends' },
        { id: 'shop-item-souvenirs', label: 'Mixed Local Souvenirs', tag: 'souvenirs', sub: 'Small handmade keepsakes for friends & family' },
      ],
    },
    SHARED_PRICING_STYLE,
    SHARED_BUDGET,
  ],
  'shop-branch-fashion': [
    {
      id: 'shop-fashion-focus',
      question: 'What are you browsing for?',
      weight: 'strong',
      options: [
        { id: 'shop-item-leather', label: 'Leather & Babouches', tag: 'leather', sub: 'Bags, poufs, belts & handmade slippers' },
        { id: 'shop-item-jewelry', label: 'Silver & Jewelry', tag: 'jewelry', sub: 'Amazigh silver, amber & artisan rings' },
        { id: 'shop-item-apparel', label: 'Fashion & Concept Stores', tag: 'fashion', sub: 'Modern Moroccan design, linen & caftans' },
      ],
    },
    SHARED_PRICING_STYLE,
    SHARED_BUDGET,
  ],
  'shop-branch-workshops': [
    {
      id: 'shop-workshop-vibe',
      question: 'Which experience sounds best?',
      weight: 'strong',
      options: [
        { id: 'shop-exp-live', label: 'Live Artisan Workshops', tag: 'workshop', sub: 'Watch pottery, weaving or carving up close' },
        { id: 'shop-exp-market', label: 'Iconic Local Souks', tag: 'souk', sub: 'Vibrant stalls packed with color & life' },
        { id: 'shop-exp-essentials', label: 'Everyday & Travel Basics', tag: 'essentials', sub: 'Supermarkets, pharmacies & practical stops' },
      ],
    },
    SHARED_PRICING_STYLE,
    SHARED_BUDGET,
  ],
};

export const SHOP_TREE_ALL_QUESTIONS: QuizQuestion[] = [
  SHOP_TREE_ROOT_QUESTION,
  ...Object.values(SHOP_BRANCH_QUESTIONS)
    .flat()
    .filter((q, idx, arr) => arr.findIndex((x) => x.id === q.id) === idx),
];

export const SHOP_TREE_FOLLOW_UP_QUESTION_IDS: string[] = Array.from(
  new Set(Object.values(SHOP_BRANCH_QUESTIONS).flat().map((q) => q.id))
);

export const SHOP_TREE_OPTION_IDS = new Set<string>(
  SHOP_TREE_ALL_QUESTIONS.flatMap((q) => q.options.map((o) => o.id))
);

export const SHOP_QUIZ_OPTION_IMAGES: Record<string, string> = {
  'shop-branch-crafts': shopCeramics,
  'shop-branch-gifts': shopSpices,
  'shop-branch-fashion': shopLeather,
  'shop-branch-workshops': shopSouvenirs,
  'shop-price-fixed': quizRelaxed,
  'shop-price-souk': quizMedina,
  'shop-price-coop': quizCulture,
  'shop-tier-budget': shopLifestyleLean,
  'shop-tier-mid': shopLifestyleBalanced,
  'shop-tier-premium': shopLifestylePremium,
  'shop-item-ceramics': shopCeramicsAlt,
  'shop-item-rugs': shopFallback,
  'shop-item-woodbrass': shopCeramics,
  'shop-item-argan': shopSpicesAlt,
  'shop-item-spices': shopSpices,
  'shop-item-souvenirs': shopSouvenirsAlt,
  'shop-item-leather': shopLeatherAlt,
  'shop-item-jewelry': shopLifestylePremium,
  'shop-item-apparel': shopLifestyleBalanced,
  'shop-exp-live': quizCulture,
  'shop-exp-market': quizMedina,
  'shop-exp-essentials': shopLifestyleLean,
};

function buildShopHaystack(item: any): string {
  return [
    item?.type,
    item?.category,
    item?.name,
    item?.title,
    item?.description,
    ...(Array.isArray(item?.productCategories) ? item.productCategories : []),
    ...(Array.isArray(item?.tags) ? item.tags : []),
    ...(Array.isArray(item?.vibeTags) ? item.vibeTags : []),
  ]
    .filter(Boolean)
    .map((s) => String(s).toLowerCase())
    .join(' ');
}

export function matchesShopQuizAnswer(item: any, optionId: string): boolean {
  if (!item) return false;
  const type = String(item.type || '').toLowerCase();
  const priceLevel = String(item.priceLevel || '').toLowerCase();
  const pricingModel = String(item.pricingModel || '').toLowerCase();
  const hay = buildShopHaystack(item);

  switch (optionId) {
    // Root branches
    case 'shop-branch-crafts':
      return (
        hay.includes('ceramic') ||
        hay.includes('pottery') ||
        hay.includes('zellige') ||
        hay.includes('rug') ||
        hay.includes('carpet') ||
        hay.includes('textile') ||
        hay.includes('brass') ||
        hay.includes('lantern') ||
        hay.includes('wood') ||
        hay.includes('antique') ||
        hay.includes('artisan')
      );
    case 'shop-branch-gifts':
      return (
        hay.includes('spice') ||
        hay.includes('argan') ||
        hay.includes('cosmetic') ||
        hay.includes('apothecary') ||
        hay.includes('oil') ||
        hay.includes('souvenir') ||
        hay.includes('gift') ||
        hay.includes('herb')
      );
    case 'shop-branch-fashion':
      return (
        hay.includes('leather') ||
        hay.includes('babouche') ||
        hay.includes('shoe') ||
        hay.includes('jewelry') ||
        hay.includes('silver') ||
        hay.includes('fashion') ||
        hay.includes('design') ||
        hay.includes('caftan') ||
        type === 'designer_atelier' ||
        type === 'concept_store'
      );
    case 'shop-branch-workshops':
      return (
        Boolean(item.workshopVisitable) ||
        type === 'souk_stall' ||
        type === 'cooperative' ||
        hay.includes('workshop') ||
        hay.includes('souk') ||
        hay.includes('market') ||
        hay.includes('ensemble artisanal') ||
        type === 'supermarket' ||
        type === 'pharmacy'
      );

    // Pricing style
    case 'shop-price-fixed':
      return pricingModel === 'fixed' || hay.includes('fixed-price') || hay.includes('fixed price') || type === 'concept_store' || type === 'mall_store' || type === 'supermarket';
    case 'shop-price-souk':
      return pricingModel === 'negotiable' || pricingModel === 'mixed' || type === 'souk_stall' || hay.includes('souk');
    case 'shop-price-coop':
      return (
        type === 'cooperative' ||
        (Array.isArray(item.authenticitySeals) && item.authenticitySeals.length > 0) ||
        Boolean(item.isVerified)
      );

    // Budget tier
    case 'shop-tier-budget':
      return priceLevel === 'budget';
    case 'shop-tier-mid':
      return priceLevel === 'mid-range';
    case 'shop-tier-premium':
      return priceLevel === 'premium' || priceLevel === 'luxury';

    // Focus items
    case 'shop-item-ceramics':
      return hay.includes('ceramic') || hay.includes('pottery') || hay.includes('zellige') || hay.includes('clay');
    case 'shop-item-rugs':
      return hay.includes('rug') || hay.includes('carpet') || hay.includes('textile') || hay.includes('weav');
    case 'shop-item-woodbrass':
      return hay.includes('wood') || hay.includes('thuya') || hay.includes('brass') || hay.includes('metal') || hay.includes('lantern') || hay.includes('antique');
    case 'shop-item-argan':
      return hay.includes('argan') || hay.includes('cosmetic') || hay.includes('oil') || hay.includes('soap') || hay.includes('rose');
    case 'shop-item-spices':
      return hay.includes('spice') || hay.includes('apothecary') || hay.includes('herb') || hay.includes('saffron') || hay.includes('tea');
    case 'shop-item-souvenirs':
      return hay.includes('souvenir') || hay.includes('gift') || hay.includes('artisan');
    case 'shop-item-leather':
      return hay.includes('leather') || hay.includes('babouche') || hay.includes('shoe') || hay.includes('tannery') || hay.includes('bag');
    case 'shop-item-jewelry':
      return hay.includes('jewelry') || hay.includes('silver') || hay.includes('gold') || hay.includes('ring') || hay.includes('berber');
    case 'shop-item-apparel':
      return hay.includes('fashion') || hay.includes('design') || hay.includes('caftan') || hay.includes('cloth') || type === 'concept_store' || type === 'designer_atelier';
    case 'shop-exp-live':
      return Boolean(item.workshopVisitable) || hay.includes('workshop') || hay.includes('artisan') || type === 'cooperative';
    case 'shop-exp-market':
      return type === 'souk_stall' || hay.includes('souk') || hay.includes('market');
    case 'shop-exp-essentials':
      return type === 'supermarket' || type === 'pharmacy' || type === 'mall_store' || hay.includes('supermarket') || hay.includes('hypermarket') || hay.includes('sport');

    default:
      return false;
  }
}

export type ShopQuizTranslationTable = Record<
  string,
  Record<'fr' | 'es' | 'de' | 'ar', { question: string; options: Record<string, { label: string; sub?: string }> }>
>;

export const SHOP_QUIZ_TRANSLATIONS: ShopQuizTranslationTable = {
  'shop-intent': {
    fr: {
      question: 'Que souhaitez-vous découvrir aujourd’hui ?',
      options: {
        'shop-branch-crafts': { label: 'Artisanat & Déco', sub: 'Céramiques, tapis berbères, lanternes et bois' },
        'shop-branch-gifts': { label: 'Cadeaux, Épices & Argan', sub: 'Huile d’argan, épices et souvenirs faciles à glisser' },
        'shop-branch-fashion': { label: 'Mode, Cuir & Bijoux', sub: 'Sacs, babouches, bijoux en argent et caftans' },
        'shop-branch-workshops': { label: 'Ateliers & Souks', sub: 'Observer les artisans ou flâner dans les souks' },
      },
    },
    es: {
      question: '¿Qué te gustaría descubrir hoy?',
      options: {
        'shop-branch-crafts': { label: 'Artesanía y Decoración', sub: 'Cerámica, alfombras bereberes, latón y madera' },
        'shop-branch-gifts': { label: 'Regalos, Especias y Argán', sub: 'Aceite de argán, especias y recuerdos prácticos' },
        'shop-branch-fashion': { label: 'Moda, Cuero y Joyas', sub: 'Bolsos, babuchas, plata y caftanes modernos' },
        'shop-branch-workshops': { label: 'Talleres y Zocos', sub: 'Ver artesanos en vivo o pasear por el mercado' },
      },
    },
    de: {
      question: 'Was möchtest du heute entdecken?',
      options: {
        'shop-branch-crafts': { label: 'Handwerk & Wohnkultur', sub: 'Keramik, Berberteppiche, Laternen & Holz' },
        'shop-branch-gifts': { label: 'Geschenke, Gewürze & Argan', sub: 'Arganöl, Gewürze & kompakte Mitbringsel' },
        'shop-branch-fashion': { label: 'Mode, Leder & Schmuck', sub: 'Taschen, Babouches, Silberschmuck & Kaftane' },
        'shop-branch-workshops': { label: 'Werkstätten & Souks', sub: 'Meistern zusehen oder durch Märkte bummeln' },
      },
    },
    ar: {
      question: 'ماذا ترغب في اكتشافه اليوم؟',
      options: {
        'shop-branch-crafts': { label: 'حرف يدوية وديكور', sub: 'خزف مرسوم، زرابي أمازيغية، نحاس وخشب' },
        'shop-branch-gifts': { label: 'هدايا وتوابل وأركان', sub: 'زيت أركان أصلي، توابل وهدايا خفيفة' },
        'shop-branch-fashion': { label: 'أزياء وجلد ومجوهرات', sub: 'حقائب، بلغة، فضة وقفاطين عصرية' },
        'shop-branch-workshops': { label: 'ورش عمل وجولة بالأسواق', sub: 'شاهد الحرفيين أو تجوّل في الأسواق المحلية' },
      },
    },
  },
  'shop-pricing-style': {
    fr: {
      question: 'Comment aimez-vous faire vos achats ?',
      options: {
        'shop-price-fixed': { label: 'Prix fixes (sans marchander)', sub: 'Étiquettes claires et aucune pression' },
        'shop-price-souk': { label: 'Ambiance souk classique', sub: 'Marché traditionnel et négociation conviviale' },
        'shop-price-coop': { label: 'Coopératives vérifiées', sub: 'Commerce équitable et labels d’authenticité' },
      },
    },
    es: {
      question: '¿Cómo prefieres comprar?',
      options: {
        'shop-price-fixed': { label: 'Precios fijos (sin regateo)', sub: 'Etiquetas claras y compra relajada' },
        'shop-price-souk': { label: 'Regateo clásico de zoco', sub: 'Energía tradicional del mercado' },
        'shop-price-coop': { label: 'Cooperativas verificadas', sub: 'Comercio justo y sellos de autenticidad' },
      },
    },
    de: {
      question: 'Wie kaufst du am liebsten ein?',
      options: {
        'shop-price-fixed': { label: 'Festpreise (ohne Handeln)', sub: 'Klare Preise & entspanntes Stöbern' },
        'shop-price-souk': { label: 'Klassischer Souk', sub: 'Traditionelles Marktgefühl & Verhandeln' },
        'shop-price-coop': { label: 'Geprüfte Kooperativen', sub: 'Fairer Handel & Echtheitssiegel' },
      },
    },
    ar: {
      question: 'كيف تفضل التسوّق؟',
      options: {
        'shop-price-fixed': { label: 'أسعار ثابتة دون مساومة', sub: 'أسعار واضحة وتسوّق مريح' },
        'shop-price-souk': { label: 'أجواء السوق التقليدي', sub: 'حيوية الأسواق والمساومة الودّية' },
        'shop-price-coop': { label: 'تعاونيات موثّقة', sub: 'تجارة عادلة وشهادات أصالة' },
      },
    },
  },
  'shop-budget': {
    fr: {
      question: 'Quelle gamme de prix visez-vous ?',
      options: {
        'shop-tier-budget': { label: 'Malin & Accessible', sub: 'Bonnes affaires et petits souvenirs' },
        'shop-tier-mid': { label: 'Milieu de gamme', sub: 'Pièces faites main de qualité à prix juste' },
        'shop-tier-premium': { label: 'Boutique & Collection', sub: 'Créateurs et pièces d’exception' },
      },
    },
    es: {
      question: '¿Qué rango de presupuesto buscas?',
      options: {
        'shop-tier-budget': { label: 'Económico', sub: 'Hallazgos de zoco y recuerdos asequibles' },
        'shop-tier-mid': { label: 'Gama media', sub: 'Artesanía de calidad a precio justo' },
        'shop-tier-premium': { label: 'Boutique y Colección', sub: 'Diseñadores y piezas únicas' },
      },
    },
    de: {
      question: 'Welche Preisklasse passt zu dir?',
      options: {
        'shop-tier-budget': { label: 'Günstig & Alltag', sub: 'Souk-Funde & kleine Andenken' },
        'shop-tier-mid': { label: 'Kuratiertes Mittelfeld', sub: 'Gute Handarbeit zu fairen Preisen' },
        'shop-tier-premium': { label: 'Boutique & Sammlerstücke', sub: 'Designer-Studios & Erbstücke' },
      },
    },
    ar: {
      question: 'ما الفئة السعرية التي تناسبك؟',
      options: {
        'shop-tier-budget': { label: 'اقتصادي ويومي', sub: 'صفقات السوق وتذكارات بأسعار مناسبة' },
        'shop-tier-mid': { label: 'متوسط ومنتقى', sub: 'قطع يدوية عالية الجودة بسعر عادل' },
        'shop-tier-premium': { label: 'بوتيك وقطع فاخرة', sub: 'معارض مصممين وقطع نادرة' },
      },
    },
  },
  'shop-crafts-focus': {
    fr: {
      question: 'Quel artisanat vous attire le plus ?',
      options: {
        'shop-item-ceramics': { label: 'Céramique & Poterie', sub: 'Zelliges, tajines et bols peints' },
        'shop-item-rugs': { label: 'Tapis & Textiles', sub: 'Béni Ouarain, kilims et plaids' },
        'shop-item-woodbrass': { label: 'Bois, Laiton & Antiquités', sub: 'Thuya, lanternes et objets rares' },
      },
    },
    es: {
      question: '¿Qué artesanía te llama más la atención?',
      options: {
        'shop-item-ceramics': { label: 'Cerámica y Alfarería', sub: 'Azulejos, tayines y cuencos' },
        'shop-item-rugs': { label: 'Alfombras y Textiles', sub: 'Beni Ourain, kilims y mantas' },
        'shop-item-woodbrass': { label: 'Madera, Latón y Antigüedades', sub: 'Madera de tuya y lámparas' },
      },
    },
    de: {
      question: 'Welches Handwerk spricht dich am meisten an?',
      options: {
        'shop-item-ceramics': { label: 'Keramik & Töpferei', sub: 'Zellige, Tajines & Schalen' },
        'shop-item-rugs': { label: 'Teppiche & Textilien', sub: 'Beni Ourain, Kelims & Decken' },
        'shop-item-woodbrass': { label: 'Holz, Messing & Antik', sub: 'Thujaholz, Laternen & Schätze' },
      },
    },
    ar: {
      question: 'أي حرفة تجذبك أكثر؟',
      options: {
        'shop-item-ceramics': { label: 'خزف وفخار', sub: 'زليج وطواجن وأوانٍ مزخرفة' },
        'shop-item-rugs': { label: 'زرابي ومنسوجات', sub: 'بني وارين وكليم وأغطية منسوجة' },
        'shop-item-woodbrass': { label: 'خشب ونحاس وتحف', sub: 'خشب العرعار وفوانيس وقطع أثرية' },
      },
    },
  },
  'shop-gifts-focus': {
    fr: {
      question: 'Quel type de cadeaux recherchez-vous ?',
      options: {
        'shop-item-argan': { label: 'Huile d’argan & Beauté', sub: 'Savon noir, eau de rose et cosmétiques' },
        'shop-item-spices': { label: 'Épices & Thés', sub: 'Ras el hanout, safran et herbes' },
        'shop-item-souvenirs': { label: 'Souvenirs variés', sub: 'Petits objets artisanaux pour vos proches' },
      },
    },
    es: {
      question: '¿Qué tipo de regalos buscas?',
      options: {
        'shop-item-argan': { label: 'Aceite de argán y belleza', sub: 'Jabón negro y agua de rosas' },
        'shop-item-spices': { label: 'Especias y té', sub: 'Ras el hanout y azafrán' },
        'shop-item-souvenirs': { label: 'Recuerdos variados', sub: 'Pequeños detalles artesanales' },
      },
    },
    de: {
      question: 'Welche Geschenke möchtest du mitnehmen?',
      options: {
        'shop-item-argan': { label: 'Arganöl & Pflege', sub: 'Schwarze Seife & Rosenwasser' },
        'shop-item-spices': { label: 'Gewürze & Tee', sub: 'Ras el Hanout & Safran' },
        'shop-item-souvenirs': { label: 'Gemischte Souvenirs', sub: 'Kleine handgemachte Andenken' },
      },
    },
    ar: {
      question: 'ما نوع الهدايا التي تبحث عنها؟',
      options: {
        'shop-item-argan': { label: 'زيت أركان وتجميل', sub: 'صابون بلدي وماء ورد ومستحضرات طبيعية' },
        'shop-item-spices': { label: 'توابل وشاي أعشاب', sub: 'راس الحانوت وزعفران وخلطات عطرية' },
        'shop-item-souvenirs': { label: 'تذكارات محلية متنوعة', sub: 'هدايا يدوية صغيرة للأهل والأصدقاء' },
      },
    },
  },
  'shop-fashion-focus': {
    fr: {
      question: 'Que recherchez-vous en priorité ?',
      options: {
        'shop-item-leather': { label: 'Cuir & Babouches', sub: 'Sacs, poufs, ceintures et chaussons' },
        'shop-item-jewelry': { label: 'Argent & Bijoux', sub: 'Argent amazigh et créations artisanales' },
        'shop-item-apparel': { label: 'Mode & Concept stores', sub: 'Design marocain, lin et caftans' },
      },
    },
    es: {
      question: '¿Qué estás buscando?',
      options: {
        'shop-item-leather': { label: 'Cuero y Babuchas', sub: 'Bolsos, pufs y calzado artesanal' },
        'shop-item-jewelry': { label: 'Plata y Joyería', sub: 'Plata amazigh y piezas hechas a mano' },
        'shop-item-apparel': { label: 'Moda y Concept Stores', sub: 'Diseño marroquí moderno y caftanes' },
      },
    },
    de: {
      question: 'Wonach suchst du?',
      options: {
        'shop-item-leather': { label: 'Leder & Babouches', sub: 'Taschen, Poufs & Pantoffeln' },
        'shop-item-jewelry': { label: 'Silber & Schmuck', sub: 'Amazigh-Silber & handgefertigte Ringe' },
        'shop-item-apparel': { label: 'Mode & Concept Stores', sub: 'Modernes Design, Leinen & Kaftane' },
      },
    },
    ar: {
      question: 'عمّ تبحث تحديدًا؟',
      options: {
        'shop-item-leather': { label: 'جلود وبلغة', sub: 'حقائب ومقاعد جلدية وأحذية تقليدية' },
        'shop-item-jewelry': { label: 'فضة ومجوهرات', sub: 'فضة أمازيغية وخواتم يدوية' },
        'shop-item-apparel': { label: 'أزياء ومتاجر تصميم', sub: 'تصاميم مغربية عصرية وقفاطين' },
      },
    },
  },
  'shop-workshop-vibe': {
    fr: {
      question: 'Quelle expérience vous tente le plus ?',
      options: {
        'shop-exp-live': { label: 'Ateliers d’artisans en direct', sub: 'Poterie, tissage ou sculpture sur place' },
        'shop-exp-market': { label: 'Souks locaux emblématiques', sub: 'Échoppes animées et colorées' },
        'shop-exp-essentials': { label: 'Essentiels du quotidien', sub: 'Supermarchés, pharmacies et pratique' },
      },
    },
    es: {
      question: '¿Qué experiencia te atrae más?',
      options: {
        'shop-exp-live': { label: 'Talleres en vivo', sub: 'Ver cerámica, tejido o tallado de cerca' },
        'shop-exp-market': { label: 'Zocos emblemáticos', sub: 'Puestos llenos de color y vida' },
        'shop-exp-essentials': { label: 'Básicos de viaje', sub: 'Supermercados y farmacias' },
      },
    },
    de: {
      question: 'Welches Erlebnis klingt am besten?',
      options: {
        'shop-exp-live': { label: 'Offene Werkstätten', sub: 'Töpfern, Weben oder Schnitzen hautnah' },
        'shop-exp-market': { label: 'Bekannte Souks', sub: 'Lebhafte, farbenfrohe Marktstände' },
        'shop-exp-essentials': { label: 'Reise- & Alltagsbedarf', sub: 'Supermärkte & Apotheken' },
      },
    },
    ar: {
      question: 'أي تجربة تبدو الأفضل لك؟',
      options: {
        'shop-exp-live': { label: 'ورش حرفيين مباشرة', sub: 'شاهد الفخار والنسيج والنقش عن قرب' },
        'shop-exp-market': { label: 'أسواق محلية شهيرة', sub: 'أكشاك نابضة بالألوان والحياة' },
        'shop-exp-essentials': { label: 'احتياجات يومية وسفر', sub: 'متاجر كبرى وصيدليات عملية' },
      },
    },
  },
};
