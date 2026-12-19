import { ShoppingBag, Leaf, Grid, ArrowRight, HelpCircle, Compass } from 'lucide-react';
import { motion } from 'motion/react';
import { SHOPPING_CATEGORIES } from '../../data/travel/finderCurated';
import { useLangPath, type AppLanguage } from '../../utils/localeRouting';

interface ShoppingCategoryPageProps {
  onSelectCategory: (categoryId: string) => void;
  onSelectSubTag: (tag: string) => void;
  onSelectDomain?: (domain: 'artisan' | 'essentials') => void;
  onSkipToQuiz: () => void;
  isCompact?: boolean;
}

const SHOP_SPLASH_COPY: Record<
  AppLanguage,
  {
    badge: string;
    title: string;
    subtitle: string;
    featuredHeading: string;
    browseHeading: string;
    exploreCraft: string;
    helperTitle: string;
    helperDesc: string;
    helperCta: string;
    artisanCta: string;
    essentialsCta: string;
    sundries: Record<string, { name: string; desc: string }>;
    categories: Record<string, { title: string; desc: string }>;
  }
> = {
  en: {
    badge: 'Souk & Artisan Guide',
    title: 'Shopping & Local Crafts',
    subtitle:
      'Browse by craft or everyday category to reach verified workshops, fixed-price boutiques, and local cooperatives.',
    featuredHeading: 'Featured Specialty Crafts',
    browseHeading: 'Browse All Shopping Categories',
    exploreCraft: 'Explore Craft',
    helperTitle: 'Looking for fair prices or workshops?',
    helperDesc:
      'Our shopping quiz matches you with souk stalls, fixed-price cooperatives, or boutiques based on your comfort level.',
    helperCta: 'Start Shopping Assistant',
    artisanCta: 'Browse Crafts, Souks & Boutiques',
    essentialsCta: 'Everyday Essentials (Pharmacies & Supermarkets)',
    sundries: {
      leather: { name: 'Leather Goods', desc: 'Handcrafted bags, babouches, jackets, and poufs.' },
      spices: { name: 'Spices & Herbs', desc: 'Aromatic cumin, saffron, ras el hanout, and herbal tea.' },
      ceramics: { name: 'Ceramics & Pottery', desc: 'Hand-cut zellige tiles, painted tagines, and bowls.' },
      carpets: { name: 'Carpets & Textiles', desc: 'Hand-woven Berber rugs, wool throws, and caftans.' },
    },
    categories: {
      'food-beverage': { title: 'Spices, Tea & Pantry', desc: 'Local honey, saffron, olive oil, snacks, and supermarkets' },
      'fashion-accessories': { title: 'Fashion, Leather & Jewelry', desc: 'Babouches, leather bags, Amazigh silver, and caftans' },
      'health-beauty': { title: 'Argan, Hammam & Pharmacies', desc: 'Pure argan oil, black soap, rose water, and pharmacies' },
      'electronics-gadgets': { title: 'Everyday & Travel Basics', desc: 'Mall stores, adapters, toiletries, and urban groceries' },
      'home-lifestyle': { title: 'Home, Rugs & Ceramics', desc: 'Berber carpets, lanterns, pottery, and carved wood' },
      'gifts-local': { title: 'Gifts & Souvenirs', desc: 'Carry-on safe keepsakes, artisan studios, and cooperatives' },
    },
  },
  fr: {
    badge: 'Guide Souks & Artisans',
    title: 'Shopping & Artisanat Local',
    subtitle:
      'Parcourez par savoir-faire ou catégorie pour trouver des ateliers vérifiés, des boutiques à prix fixes et des coopératives.',
    featuredHeading: 'Savoir-faire emblématiques',
    browseHeading: 'Toutes les catégories shopping',
    exploreCraft: 'Explorer',
    helperTitle: 'Besoin de repères de prix ou d’ateliers ?',
    helperDesc:
      'Notre assistant vous oriente vers des échoppes de souk, coopératives à prix fixes ou boutiques selon vos envies.',
    helperCta: 'Lancer l’assistant shopping',
    artisanCta: 'Artisanat, souks & boutiques',
    essentialsCta: 'Essentiels du quotidien (Pharmacies & Supermarchés)',
    sundries: {
      leather: { name: 'Maroquinerie', desc: 'Sacs faits main, babouches, vestes et poufs en cuir.' },
      spices: { name: 'Épices & Herbes', desc: 'Cumin, safran, ras el hanout et infusions.' },
      ceramics: { name: 'Céramique & Poterie', desc: 'Zelliges, plats à tajine peints et bols.' },
      carpets: { name: 'Tapis & Textiles', desc: 'Tapis berbères tissés main, plaids et caftans.' },
    },
    categories: {
      'food-beverage': { title: 'Épices, Thé & Épicerie', desc: 'Miel local, safran, huile d’olive, encas et supermarchés' },
      'fashion-accessories': { title: 'Mode, Cuir & Bijoux', desc: 'Babouches, sacs en cuir, argent amazigh et caftans' },
      'health-beauty': { title: 'Argan, Hammam & Pharmacies', desc: 'Huile d’argan pure, savon noir, eau de rose et pharmacies' },
      'electronics-gadgets': { title: 'Essentiels du quotidien', desc: 'Centres commerciaux, adaptateurs et courses pratiques' },
      'home-lifestyle': { title: 'Maison, Tapis & Céramique', desc: 'Tapis berbères, lanternes, poterie et bois sculpté' },
      'gifts-local': { title: 'Cadeaux & Souvenirs', desc: 'Souvenirs faciles à glisser en cabine et coopératives' },
    },
  },
  es: {
    badge: 'Guía de Zocos y Artesanos',
    title: 'Compras y Artesanía Local',
    subtitle:
      'Explora por oficio o categoría para descubrir talleres verificados, tiendas de precio fijo y cooperativas locales.',
    featuredHeading: 'Artesanías destacadas',
    browseHeading: 'Todas las categorías',
    exploreCraft: 'Explorar',
    helperTitle: '¿Buscas precios justos o talleres?',
    helperDesc:
      'Nuestro asistente te conecta con puestos de zoco, cooperativas de precio fijo o boutiques según tu estilo.',
    helperCta: 'Abrir asistente de compras',
    artisanCta: 'Artesanía, zocos y boutiques',
    essentialsCta: 'Básicos diarios (Farmacias y Supermercados)',
    sundries: {
      leather: { name: 'Artículos de cuero', desc: 'Bolsos artesanales, babuchas, chaquetas y pufs.' },
      spices: { name: 'Especias y hierbas', desc: 'Comino aromático, azafrán, ras el hanout y tés.' },
      ceramics: { name: 'Cerámica y alfarería', desc: 'Azulejos zellige, tayines pintados a mano y cuencos.' },
      carpets: { name: 'Alfombras y textiles', desc: 'Alfombras bereberes tejidas a mano y caftanes.' },
    },
    categories: {
      'food-beverage': { title: 'Especias, Té y Despensa', desc: 'Miel local, azafrán, aceite de oliva y supermercados' },
      'fashion-accessories': { title: 'Moda, Cuero y Joyas', desc: 'Babuchas, bolsos de cuero, plata amazigh y caftanes' },
      'health-beauty': { title: 'Argán, Hammam y Farmacias', desc: 'Aceite de argán puro, jabón negro, agua de rosas y farmacias' },
      'electronics-gadgets': { title: 'Básicos de viaje', desc: 'Centros comerciales, adaptadores y compras diarias' },
      'home-lifestyle': { title: 'Hogar, Alfombras y Cerámica', desc: 'Alfombras bereberes, lámparas, cerámica y madera' },
      'gifts-local': { title: 'Regalos y Recuerdos', desc: 'Detalles aptos para equipaje de mano y cooperativas' },
    },
  },
  de: {
    badge: 'Souk- & Handwerksguide',
    title: 'Shopping & Lokales Handwerk',
    subtitle:
      'Stöbere nach Handwerk oder Alltagskategorie, um geprüfte Werkstätten, Festpreis-Boutiquen und Kooperativen zu finden.',
    featuredHeading: 'Ausgewähltes Handwerk',
    browseHeading: 'Alle Shopping-Kategorien',
    exploreCraft: 'Entdecken',
    helperTitle: 'Faire Preise oder Werkstätten gesucht?',
    helperDesc:
      'Unser Assistent verbindet dich je nach Vorliebe mit Souk-Ständen, Festpreis-Kooperativen oder Boutiquen.',
    helperCta: 'Shopping-Assistent starten',
    artisanCta: 'Handwerk, Souks & Boutiquen',
    essentialsCta: 'Täglicher Bedarf (Apotheken & Supermärkte)',
    sundries: {
      leather: { name: 'Lederwaren', desc: 'Handgefertigte Taschen, Babouches, Jacken und Poufs.' },
      spices: { name: 'Gewürze & Kräuter', desc: 'Kreuzkümmel, Safran, Ras el Hanout und Kräutertees.' },
      ceramics: { name: 'Keramik & Töpferei', desc: 'Zellige-Kacheln, bemalte Tajines und Schalen.' },
      carpets: { name: 'Teppiche & Textilien', desc: 'Handgewebte Berberteppiche, Decken und Kaftane.' },
    },
    categories: {
      'food-beverage': { title: 'Gewürze, Tee & Vorrat', desc: 'Honig, Safran, Olivenöl, Snacks und Supermärkte' },
      'fashion-accessories': { title: 'Mode, Leder & Schmuck', desc: 'Babouches, Ledertaschen, Amazigh-Silber und Kaftane' },
      'health-beauty': { title: 'Argan, Hammam & Apotheken', desc: 'Reines Arganöl, schwarze Seife, Rosenwasser und Apotheken' },
      'electronics-gadgets': { title: 'Reise- & Alltagsbedarf', desc: 'Einkaufszentren, Adapter und praktische Besorgungen' },
      'home-lifestyle': { title: 'Wohnen, Teppiche & Keramik', desc: 'Berberteppiche, Laternen, Töpferei und Holzschnitzerei' },
      'gifts-local': { title: 'Geschenke & Souvenirs', desc: 'Handgepäck-taugliche Mitbringsel und Kooperativen' },
    },
  },
  ar: {
    badge: 'دليل الأسواق والحرف',
    title: 'التسوّق والحرف المحلية',
    subtitle:
      'تصفح حسب نوع الحرفة أو الفئة للوصول إلى ورش موثّقة، متاجر بأسعار ثابتة وتعاونيات محلية.',
    featuredHeading: 'حرف تقليدية مميزة',
    browseHeading: 'جميع فئات التسوّق',
    exploreCraft: 'استكشاف',
    helperTitle: 'هل تبحث عن أسعار عادلة أو ورش حية؟',
    helperDesc:
      'يساعدك مساعد التسوّق في اختيار أكشاك السوق أو التعاونيات ذات الأسعار الثابتة حسب تفضيلك.',
    helperCta: 'بدء مساعد التسوّق',
    artisanCta: 'الحرف والأسواق والمتاجر',
    essentialsCta: 'الأساسيات اليومية (الصيدليات والمتاجر الكبرى)',
    sundries: {
      leather: { name: 'مصنوعات جلدية', desc: 'حقائب يدوية، بلغة، سترات ومقاعد جلدية.' },
      spices: { name: 'توابل وأعشاب', desc: 'كمون عطري، زعفران، راس الحانوت وشاي أعشاب.' },
      ceramics: { name: 'خزف وفخار', desc: 'زليج تقليدي وطواجن مرسومة يدويًا.' },
      carpets: { name: 'زرابي ومنسوجات', desc: 'زرابي أمازيغية منسوجة يدويًا وقفاطين.' },
    },
    categories: {
      'food-beverage': { title: 'توابل وشاي ومؤن', desc: 'عسل محلي، زعفران، زيت زيتون ومتاجر كبرى' },
      'fashion-accessories': { title: 'أزياء وجلود ومجوهرات', desc: 'بلغة، حقائب جلدية، فضة أمازيغية وقفاطين' },
      'health-beauty': { title: 'أركان وحمام وصيدليات', desc: 'زيت أركان نقي، صابون بلدي، ماء ورد وصيدليات' },
      'electronics-gadgets': { title: 'احتياجات السفر اليومية', desc: 'مراكز تجارية ومستلزمات عملية' },
      'home-lifestyle': { title: 'ديكور وزرابي وخزف', desc: 'زرابي أمازيغية وفوانيس وفخار وخشب منقوش' },
      'gifts-local': { title: 'هدايا وتذكارات', desc: 'هدايا خفيفة مناسبة لحقيبة السفر وتعاونيات' },
    },
  },
};

const SPECIFIC_SUNDRIES = [
  { id: 'leather', tag: 'leather', icon: ShoppingBag, color: 'text-amber-700 bg-amber-50 border-amber-100' },
  { id: 'spices', tag: 'spices', icon: Leaf, color: 'text-emerald-700 bg-emerald-50 border-emerald-100' },
  { id: 'ceramics', tag: 'pottery', icon: Grid, color: 'text-blue-700 bg-blue-50 border-blue-100' },
  { id: 'carpets', tag: 'carpet', icon: Compass, color: 'text-rose-700 bg-rose-50 border-rose-100' },
];

export default function ShoppingCategoryPage({
  onSelectCategory,
  onSelectSubTag,
  onSelectDomain,
  onSkipToQuiz,
  isCompact = false,
}: ShoppingCategoryPageProps) {
  const { lang } = useLangPath();
  const copy = SHOP_SPLASH_COPY[lang] || SHOP_SPLASH_COPY.en;

  return (
    <div className="space-y-12 py-4">
      {/* Header section */}
      <div className="text-center max-w-2xl mx-auto space-y-4">
        <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#C9A84C]/10 border border-[#C9A84C]/20 rounded-full text-xs font-black uppercase tracking-widest text-[#8C6218]">
          <ShoppingBag className="w-3.5 h-3.5" /> {copy.badge}
        </div>
        <h2 className="text-4xl md:text-5xl font-display uppercase tracking-tight text-stone-900">
          {copy.title}
        </h2>
        <p className="text-stone-500 font-serif italic text-lg">{copy.subtitle}</p>
        {onSelectDomain && (
          <div className="pt-2 flex flex-wrap items-center justify-center gap-2.5">
            <button
              type="button"
              onClick={() => onSelectDomain('artisan')}
              className="px-4 py-2 rounded-xl bg-[#173042] hover:bg-[#0F2331] text-white text-xs font-bold transition-colors cursor-pointer"
            >
              {copy.artisanCta}
            </button>
            <button
              type="button"
              onClick={() => onSelectDomain('essentials')}
              className="px-4 py-2 rounded-xl bg-[#F5EFE6] hover:bg-[#EAE0CE] border border-[#DFD3C1] text-[#173042] text-xs font-bold transition-colors cursor-pointer"
            >
              {copy.essentialsCta}
            </button>
          </div>
        )}
      </div>

      {/* Featured Artisan Crafts */}
      <div className="space-y-6">
        <h3 className="text-xs uppercase font-mono tracking-widest text-stone-400 font-black text-center">
          ─── {copy.featuredHeading} ───
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {SPECIFIC_SUNDRIES.map((craft, idx) => {
            const IconComponent = craft.icon;
            const craftText = copy.sundries[craft.id];
            return (
              <motion.div
                key={craft.id}
                initial={false}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.08 }}
                onClick={() => onSelectSubTag(craft.tag)}
                className="group border border-stone-200/60 bg-white rounded-[28px] p-5 hover:shadow-xl hover:border-[#C9A84C]/30 transition-all duration-300 flex flex-col justify-between cursor-pointer"
              >
                <div className="space-y-4">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center border ${craft.color}`}>
                    <IconComponent className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-stone-900 group-hover:text-[#8C6218] transition-colors">
                      {craftText.name}
                    </h4>
                    <p className="text-xs text-stone-500 mt-2 leading-relaxed">{craftText.desc}</p>
                  </div>
                </div>

                <div className="mt-4 flex items-center gap-1.5 text-[10px] font-black uppercase tracking-widest text-[#8C6218] group-hover:text-stone-950 transition-colors pt-3 border-t border-stone-50">
                  {copy.exploreCraft}{' '}
                  <ArrowRight className="w-3 h-3 rtl:rotate-180 group-hover:translate-x-1 rtl:group-hover:-translate-x-1 transition-transform" />
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Main Categories Grid */}
      <div className="space-y-6">
        <h3 className="text-xs uppercase font-mono tracking-widest text-stone-400 font-black text-center">
          ─── {copy.browseHeading} ───
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SHOPPING_CATEGORIES.map((cat, idx) => {
            const catText = copy.categories[cat.id] || { title: cat.title, desc: cat.desc };
            return (
              <motion.div
                key={cat.id}
                initial={false}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.05 + 0.2 }}
                onClick={() => onSelectCategory(cat.id)}
                className="border border-stone-100 bg-white p-5 rounded-[24px] hover:shadow-lg hover:border-stone-200 transition-all cursor-pointer flex gap-4 items-start group"
              >
                <span className="text-2xl p-3 bg-stone-50 rounded-xl group-hover:bg-[#C9A84C]/10 transition-colors shrink-0">
                  {cat.icon}
                </span>
                <div className="space-y-1">
                  <h4 className="font-bold text-stone-950 text-sm group-hover:text-[#8C6218] transition-colors">
                    {catText.title}
                  </h4>
                  <p className="text-xs text-stone-500 leading-relaxed font-sans">{catText.desc}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Alternative helper card */}
      {!isCompact && (
        <div className="max-w-xl mx-auto bg-stone-50 border border-stone-100 rounded-[32px] p-8 text-center space-y-4">
          <HelpCircle className="w-8 h-8 text-[#C9A84C] mx-auto" />
          <h3 className="font-bold text-stone-900 text-lg">{copy.helperTitle}</h3>
          <p className="text-xs text-stone-500 leading-relaxed max-w-sm mx-auto">{copy.helperDesc}</p>
          <button
            type="button"
            onClick={onSkipToQuiz}
            className="px-6 py-3 bg-[#C9A84C]/15 hover:bg-[#C9A84C]/25 text-[#7A5410] rounded-2xl text-xs font-black uppercase tracking-widest transition-colors inline-flex items-center justify-center gap-2 mx-auto cursor-pointer whitespace-nowrap"
          >
            <Compass className="w-4 h-4" /> {copy.helperCta}
          </button>
        </div>
      )}
    </div>
  );
}
